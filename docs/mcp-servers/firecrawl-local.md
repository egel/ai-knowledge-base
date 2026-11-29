---
sidebar_position: 3
title: Firecrawl (local)
---

# Firecrawl MCP (local)

Local variant of the [Firecrawl](https://firecrawl.dev) MCP server: gives the
AI client web scraping and crawling tools — single-page scrape, whole-site
crawl, site search, extraction — without depending on the hosted API.

This page documents two things:

1. **Running the Firecrawl backend locally on macOS** (Docker Compose, pinned release).
2. **Wiring the MCP server** to that local backend.

Verified setup: macOS + Docker 29, Firecrawl `v2.11.830`, API at `http://localhost:3002`.

:::caution Don't use the docs' pinned release
The official self-hosting guide pins `v2.11.162`, but that tag **fails to build**:
its Rust native crate has no `Cargo.lock`, and fresh `cargo` resolution now picks
a conflicting `kuchikiki` version (`failed to select a version for 'kuchikiki'`,
[firecrawl#5974](https://github.com/firecrawl/firecrawl/issues/5974)). The fix
landed in newer releases (kuchikiki → `0.8.9-speedreader`, `Cargo.lock` added),
so pin **`v2.11.830`** or later.
:::

## Part 1 — Run the Firecrawl backend locally on Mac

### Prerequisites

- [Docker Desktop](https://docs.docker.com/desktop/install/mac-install/) installed **and running** (the stack runs several containers — give it a few GB of RAM/disk).
- `git` and `curl` (both ship with macOS dev tools).
- Port **3002** free.

### 1. Clone and pin a release

```bash
git clone https://github.com/firecrawl/firecrawl.git
cd firecrawl
git checkout v2.11.830
```

:::note
Pinning matters: the `docker-compose.yaml` contract (services, env variables)
can change between releases. The commands below were verified against `v2.11.830`
(see the caution above about why not `v2.11.162`).
:::

### 2. Create a minimal `.env` in the repo root

```bash
cat > .env <<'EOF'
USE_DB_AUTHENTICATION=false
POSTGRES_USER=postgres
POSTGRES_PASSWORD=<at-least-32-random-characters>
POSTGRES_DB=postgres
EOF
```

- `USE_DB_AUTHENTICATION=false` → local mode, no API key needed on requests.
- Keep `POSTGRES_DB=postgres` (the bundled `pg_cron` config targets it).
- Leave `NUQ_BACKEND` and `BULL_AUTH_KEY` unset — simplest baseline.
- Don't commit `.env`.

### 3. Build and start

```bash
docker compose up --build -d
docker compose ps --all
```

The stack runs the **Firecrawl API + workers**, a **Playwright** scraping
service, **Redis**, **RabbitMQ**, and **PostgreSQL** (queue). Only the API is
published to the host: **http://localhost:3002**.

:::warning
The first build is slow (compiles the API image). Warnings about unset
optional variables are expected for this baseline.
:::

### 4. Verify

```bash
# Heartbeat
curl --fail --silent --max-time 5 http://localhost:3002/health/readiness
# → {"status":"ok"}
```

The heartbeat alone isn't enough — run one real scrape:

```bash
curl --fail-with-body --silent --max-time 75 -X POST http://localhost:3002/v2/scrape \
  -H 'Content-Type: application/json' \
  -d '{"url":"https://example.com","formats":["markdown"],"timeout":60000}'
```

A response with `"success": true` and a `markdown` field means the whole
pipeline (API → scraping engine → outbound network) works end to end.

### 5. Stop / restart

:::warning
I had problem with default code start of the project with `docker compose up -d` and had to remove

```Dockerfile
RUN --mount=type=cache,id=pnpm,target=/pnpm/store \                                                               │
    --mount=type=cache,target=/usr/local/cargo/registry \                                                         │
    --mount=type=cache,target=/app/native/target \                                                                │
    pnpm install --frozen-lockfile
```

:::

```bash
docker compose down      # stop
docker compose up -d     # start again (no --build needed after first run)
```

### Local limitations vs Firecrawl Cloud

| Capability                           | Local stack                                                   |
| ------------------------------------ | ------------------------------------------------------------- |
| Scrape / crawl / map / search        | ✅ works out of the box                                       |
| LLM extraction, screenshots, actions | ❌ need Fire-engine / an OpenAI-compatible provider or Ollama |

### Troubleshooting quick hits

- **API image build fails with `failed to select a version for 'kuchikiki'`** → you're on a release before the fix; switch to `v2.11.830`+ (see the caution at the top).
- **Only `playwright-service` / `nuq-postgres` images built** → the `api` image build failed; re-run `docker compose build api` to see the real error.
- **Port 3002 taken** → stop the other process or change the published port consistently in the Compose file.
- **`/health/readiness` ok but scrape fails** → check `docker compose logs --tail=200 api playwright-service`.
- **Redis connection errors** → keep the default `redis://redis:6379` (inside the Compose network); don't override with `localhost`.

Full guide: [Firecrawl self-hosting docs](https://docs.firecrawl.dev/contributing/self-host).

## Part 2 — Wire up the MCP server

### Install

```bash
pnpm add -g firecrawl-mcp
```

### Configuration

Point it at the locally running Firecrawl service with `FIRECRAWL_API_URL`
(no API key needed for the local backend):

```json
{
  "mcp": {
    "firecrawl": {
      "type": "local",
      "command": ["npx", "-y", "firecrawl-mcp"],
      "environment": {
        "FIRECRAWL_API_URL": "http://localhost:3002"
      }
    }
  }
}
```

## Typical uses

- Turning docs sites into clean Markdown for the model's context.
- Crawling a whole documentation section before asking questions about it.
- Structured extraction from semi-structured pages.

## Gotchas

- The MCP server needs the **backend running** (Part 1) or requests fail — start Docker first.
- The plain (non-local) server expects `FIRECRAWL_API_KEY` for the hosted API instead.
- Respect target sites' terms of service and rate limits when crawling.

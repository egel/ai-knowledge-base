---
sidebar_position: 2
title: Playwright MCP
---

# Playwright MCP

Official MCP server from Microsoft exposing [Playwright](https://playwright.dev) browser automation: clicking, filling forms, taking snapshots and screenshots, running accessibility checks — all described in natural language to the model.

## Install

No separate install — run via `npx`:

```bash
npx -y @playwright/mcp@latest
```

## Configuration

Example for OpenCode (`~/.config/opencode/opencode.json`):

```json
{
  "mcp": {
    "playwright": {
      "type": "local",
      "command": ["npx", "-y", "@playwright/mcp@latest"]
    }
  }
}
```

## Typical uses

- Driving a browser end-to-end to reproduce bugs or verify fixes.
- Form filling and multi-step flows that pure HTTP requests can't cover.
- Testing across Chromium/Firefox/WebKit (`--browser` flag).

## Gotchas

- It works on **accessibility snapshots**, not raw pixels — fast and token-efficient, but select elements by their refs from the latest snapshot.
- First run may download browsers (`npx playwright install chromium`).

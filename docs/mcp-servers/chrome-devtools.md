---
sidebar_position: 1
title: Chrome DevTools MCP
---

# Chrome DevTools MCP

Official MCP server exposing Chrome DevTools capabilities: navigate pages, evaluate JavaScript, take screenshots, inspect performance traces and network activity.

## Install

No separate install — run via `npx`:

```bash
npx -y chrome-devtools-mcp@latest
```

## Configuration

Example for OpenCode (`~/.config/opencode/opencode.json`):

```json
{
  "mcp": {
    "chrome-devtools": {
      "type": "local",
      "command": ["npx", "-y", "chrome-devtools-mcp@latest"]
    }
  }
}
```

## Typical uses

- Debugging a running web app: inspect console output, network requests.
- Automated screenshots and pixel-perfect UI checks.
- Performance analysis (traces, Core Web Vitals).

## Gotchas

- Launches its own Chrome instance by default; use `--browserUrl` to attach to an already-running Chrome with remote debugging enabled.
- Requires Chrome installed locally.

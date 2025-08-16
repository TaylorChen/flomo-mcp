# flomo-mcp

An MCP (Model Context Protocol) server to quickly post text notes to flomo.

## Features
- `write_note` tool: publish plain text as a flomo memo
- Example resources/prompts: sample notes resources, `summarize_notes` prompt

## Install & Build
1. Clone the repo
2. Install deps: `npm install`
3. Build: `npm run build`

## Configuration
- Provide the Flomo webhook via env or CLI arg:
  - Env var: `FLOMO_API_URL="https://flomoapp.com/iwh/xxx/yyy/"`
  - CLI arg: `--flomo_api_url=https://flomoapp.com/iwh/xxx/yyy/`

## Use in Cursor
1. Edit `~/.cursor/mcp.json` and add:
```json
{
  "mcpServers": {
    "flomo-mcp": {
      "command": "/absolute/path/to/node",
      "args": ["/absolute/path/to/flomo-mcp/build/index.js"],
      "env": {
        "FLOMO_API_URL": "https://flomoapp.com/iwh/xxx/yyy/"
      }
    }
  }
}
```
2. Enable `flomo-mcp` in Cursor MCP panel
3. Call the `write_note` tool with:
```json
{ "content": "Built an MCP server today, excited to log it." }
```

## Local test (optional)
- Run inspector: `npm run inspector`
- Try resources/prompts/tools interactively

## License
- MIT License, see `LICENSE`

## Contributing
- PRs/Issues welcome. Before submitting:
  - Ensure `npm run build` passes
  - Do not commit `build/`, `node_modules/`, or secrets

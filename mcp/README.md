# UseWan MCP server

Generate videos, check task status, and inspect credits from Claude Desktop, Cursor, or another MCP client. UseWan is an independent third-party platform and is not affiliated with Alibaba.

- [UseWan homepage](https://usewan.com/)
- [MCP server and API documentation](https://usewan.com/mcp)

Requires Node.js 20 or later and an API key from [UseWan API Keys](https://usewan.com/settings/apikeys). Calls use the same credits as the web app.

Add this to Claude Desktop's `claude_desktop_config.json` or Cursor's `.cursor/mcp.json`:

```json
{
  "mcpServers": {
    "usewan": {
      "command": "npx",
      "args": ["-y", "@usewan/mcp"],
      "env": { "USEWAN_API_KEY": "YOUR_KEY" }
    }
  }
}
```

Verify the key with:

```sh
curl -H "Authorization: Bearer $USEWAN_API_KEY" https://usewan.com/api/v1/me
```

Tools: `generate_video`, `get_video_status`, and `get_credits`. See the [MCP documentation](https://usewan.com/mcp) and [source repository](https://github.com/jasonliu119/use-happy-wan).

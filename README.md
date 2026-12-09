# UseWan video for AI agents

UseWan provides a video generation API and an MCP server for Claude Desktop, Cursor, and other MCP clients. API calls use the same account credits as the UseWan web app, including eligible daily free credits. Sign in at [usewan.com](https://usewan.com) and create a key in Settings → API Keys.

UseWan is an independent third-party platform and is not affiliated with Alibaba.

## Remote MCP endpoint

Use `https://usewan.com/api/mcp` with a Streamable HTTP MCP client that supports a custom `Authorization: Bearer YOUR_KEY` header. For example:

```json
{
  "mcpServers": {
    "usewan": {
      "url": "https://usewan.com/api/mcp",
      "headers": { "Authorization": "Bearer YOUR_KEY" }
    }
  }
}
```

The endpoint validates the key on each request. Some clients require OAuth or only accept a URL without custom headers; those clients cannot connect with this Bearer-key setup.

## Local stdio MCP server

Requires Node.js 20 or later. To run directly from this checkout:

```sh
cd mcp
npm install
USEWAN_API_KEY=your_key node index.mjs
```

For Claude Desktop (`claude_desktop_config.json`) or Cursor (`.cursor/mcp.json`), configure an absolute path to the checked-out server:

```json
{
  "mcpServers": {
    "usewan": {
      "command": "node",
      "args": ["/absolute/path/to/usewan-public/mcp/index.mjs"],
      "env": { "USEWAN_API_KEY": "YOUR_KEY" }
    }
  }
}
```

The server exposes `generate_video`, `get_video_status`, and `get_credits`. See the [API reference](docs/video-api.md) and [agent skill](skills/usewan-video/SKILL.md). Never commit a real API key.

## REST example

```sh
curl https://usewan.com/api/v1/me \
  -H "Authorization: Bearer $USEWAN_API_KEY"
```

The API and hosted MCP download require the corresponding UseWan website release to be deployed. See [usewan.com/mcp](https://usewan.com/mcp) for current availability and pricing.

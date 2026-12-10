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

For Claude Desktop (`claude_desktop_config.json`) or Cursor (`.cursor/mcp.json`), use the published npm package:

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

The server exposes `generate_video`, `get_video_status`, and `get_credits`. See the [API reference](docs/video-api.md) and [agent skill](skills/usewan-video/SKILL.md). Never commit a real API key.

## Credits, permissions, and privacy

- `generate_video` is a chargeable operation: it consumes account credits, including eligible daily free credits. Failed generations return the charged credits. There is no separate MCP or API call fee. See [current rates and limits](https://usewan.com/mcp).
- Eligible users can claim up to 60 free credits per UTC day, expiring at the next 00:00 UTC without rollover. Email verification and eligibility checks apply, and the daily pool can run out. See the [free credits page](https://usewan.com/happywan-free) for current conditions. At the documented 480p rate, 60 credits cover one 3-second generation without a reference video.
- The current published npm `latest` version is `@usewan/mcp@0.1.1`. Node.js 20 or later is required.
- A UseWan user API key authenticates requests as its account. The available MCP tools create video jobs, query their status, and read the account credit balance; no per-tool scopes are documented. Protect the key as an account credential. Delete it under [Settings → API Keys](https://usewan.com/settings/apikeys) to revoke it immediately; the key is shown only once when created.
- The [privacy policy](https://usewan.com/privacy-policy) states that prompts, uploaded images, and generated videos are processed, and that prompts and uploaded images are shared with relevant service providers to process requests. It does not specify fixed retention periods for these categories or provider copies; contact support@usewan.com for retention and deletion questions. Do not assume a fixed deletion schedule.
- The npm package metadata declares MIT. This repository does not currently contain a root LICENSE file, so repository-wide licensing and any rights beyond the package metadata have not been separately specified.

## REST example

```sh
curl https://usewan.com/api/v1/me \
  -H "Authorization: Bearer $USEWAN_API_KEY"
```

The API and hosted MCP download require the corresponding UseWan website release to be deployed. See [usewan.com/mcp](https://usewan.com/mcp) for current availability and pricing.

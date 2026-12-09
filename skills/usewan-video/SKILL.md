---
name: usewan-video
description: Generate videos with UseWan, check task status, and inspect available credits.
---

# UseWan video

Use this skill when the user asks to generate a video, check a video task, or check UseWan credits. This is an unofficial community skill for usewan.com.

Use the configured UseWan MCP server and its tools:

- `generate_video`: requires `prompt` (1–2000 characters); optional `resolution` (`480p`, `720p`, `1080p`), `duration` (integer 2–45), `aspect_ratio` (`16:9`, `9:16`, `1:1`), `first_frame_url`. Returns `taskId`, `status`, `creditsCharged`, `creditsBalance`. Defaults are 480p, 3 seconds, 16:9.
- `get_video_status`: pass `taskId`. Returns `status` (`queued`, `processing`, `ready`, `failed`), `videoUrl`, `error`, and possibly `warning`. The video URL on usewan.com requires the Bearer key to download. A temporary external URL should be downloaded promptly without forwarding the key.
- `get_credits`: no parameters. Returns `creditsBalance` and `dailyFreeExpiresAt` (ISO timestamp or null).

Example: call `generate_video` with `{ "prompt": "A bird flying over a forest" }`; then call `get_video_status` with its `taskId` until ready.

401: replace the key; 402: top up or wait for eligible free credits; 403: stop and report the error; do not retry these automatically. 409: wait for the active task. 429: wait for `retryAfter`. For 500, retry with exponential backoff at most twice only when it is safe to do so. A connection failure during generation has an unknown outcome: inspect the dashboard before retrying to avoid a duplicate charge. Do not expose the API key.

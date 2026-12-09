# UseWan video API

Sign in and create a key at `/settings/apikeys`. Save it immediately: new keys are shown only once. API generation uses the same credit balance and pricing as the website. Only one HappyWan video can be in progress per account.

Create a video:

```sh
curl -X POST https://usewan.com/api/v1/videos \
  -H "Authorization: Bearer $USEWAN_API_KEY" \
  -H 'Content-Type: application/json' \
  -d '{"prompt":"A bird flying over a forest","resolution":"480p","duration":3,"aspect_ratio":"16:9"}'
```

The response has `taskId`, `status`, `creditsCharged`, and `creditsBalance`. Poll the task using the same key:

```sh
curl https://usewan.com/api/v1/videos/TASK_ID \
  -H "Authorization: Bearer $USEWAN_API_KEY"
```

Statuses are `queued`, `processing`, `ready`, or `failed`. When ready, use the Bearer header to download a usewan.com `videoUrl`. Do not send the key to an external temporary URL. If `warning` is present, the URL is temporary and should be downloaded promptly. Failed generation returns the charged credits.

Parameters: `prompt` is required (up to 2,000 characters); `resolution` is `480p` (default), `720p`, or `1080p`; `duration` is an integer from 2 to 45 seconds (default 3); `aspect_ratio` is `16:9` (default), `9:16`, or `1:1`; `first_frame_url` is optional. Generation rates are shown on the UseWan MCP page. Audio is enabled.

A 401 means the key is invalid or revoked; 402 means insufficient credits; 409 means a video is already in progress; 429 includes a `Retry-After` header. Creation requests have a best-effort per-key minimum interval of two seconds per server instance. Avoid rapid polling and retry only after the indicated delay.

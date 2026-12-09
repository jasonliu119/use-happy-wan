#!/usr/bin/env node
import { fromJsonSchema, McpServer } from '@modelcontextprotocol/server';
import { serveStdio } from '@modelcontextprotocol/server/stdio';

const apiKey = process.env.USEWAN_API_KEY;
if (!apiKey) {
  console.error('Set USEWAN_API_KEY to a key created in UseWan settings.');
  process.exit(1);
}
const base = new URL(process.env.USEWAN_API_URL || 'https://usewan.com');
if (base.protocol !== 'https:' && !(base.protocol === 'http:' && ['localhost', '127.0.0.1', '::1'].includes(base.hostname))) {
  console.error('USEWAN_API_URL must use HTTPS (HTTP is allowed for localhost).');
  process.exit(1);
}

async function call(path, body) {
  try {
    const response = await fetch(new URL(path, base), {
      method: body ? 'POST' : 'GET',
      headers: { Authorization: `Bearer ${apiKey}`, ...(body ? { 'Content-Type': 'application/json' } : {}) },
      ...(body ? { body: JSON.stringify(body) } : {}),
      redirect: 'error', signal: AbortSignal.timeout(120000),
    });
    const data = await response.json().catch(() => ({ error: 'invalid_response', message: 'The service returned an invalid response.' }));
    if (!response.ok) {
      const retryAfter = response.headers.get('retry-after');
      return { isError: true, content: [{ type: 'text', text: JSON.stringify({ status: response.status, ...data, ...(retryAfter ? { retryAfter: Number(retryAfter) } : {}) }) }] };
    }
    return { content: [{ type: 'text', text: JSON.stringify(data) }], structuredContent: data };
  } catch {
    return { isError: true, content: [{ type: 'text', text: JSON.stringify({ error: 'connection_error', message: 'Connection failed. A generation request may have succeeded; check your dashboard before retrying.' }) }] };
  }
}

const server = new McpServer({ name: 'usewan-video', version: '0.1.1' });
server.registerTool('generate_video', {
  description: 'Start a video using account credits. One video may be in progress per account.',
  inputSchema: fromJsonSchema({ type: 'object', additionalProperties: false, required: ['prompt'], properties: {
    prompt: { type: 'string', minLength: 1, maxLength: 2000 },
    resolution: { type: 'string', enum: ['480p', '720p', '1080p'] },
    duration: { type: 'integer', minimum: 2, maximum: 45 },
    aspect_ratio: { type: 'string', enum: ['16:9', '9:16', '1:1'] },
    first_frame_url: { type: 'string', format: 'uri' },
  } }),
}, async input => call('/api/v1/videos', input));
server.registerTool('get_video_status', {
  description: 'Check a video task and obtain its video URL when ready.',
  inputSchema: fromJsonSchema({ type: 'object', additionalProperties: false, required: ['taskId'], properties: { taskId: { type: 'string', minLength: 1, maxLength: 200 } } }),
  annotations: { readOnlyHint: true },
}, async ({ taskId }) => call(`/api/v1/videos/${encodeURIComponent(taskId)}`));
server.registerTool('get_credits', {
  description: 'Get the current credit balance and daily free credit expiration.',
  inputSchema: fromJsonSchema({ type: 'object', additionalProperties: false, properties: {} }),
  annotations: { readOnlyHint: true },
}, async () => call('/api/v1/me'));
serveStdio(async () => server, { onerror: () => console.error('MCP connection error.') });

import { createServer } from 'node:http';
import { readFile, stat } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const root = path.dirname(fileURLToPath(import.meta.url));
const maxBodyBytes = 128 * 1024;
const maxMessages = 24;
const maxMessageChars = 12_000;
const maxConversationChars = 40_000;
const requestTimeoutMs = 90_000;
const modelCacheMs = 30_000;
let modelCache = { expiresAt: 0, models: [] };

const mimeTypes = {
  '.html': 'text/html; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.js': 'text/javascript; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
  '.svg': 'image/svg+xml',
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.jpeg': 'image/jpeg',
  '.ico': 'image/x-icon',
};

class HttpError extends Error {
  constructor(status, code, message) {
    super(message);
    this.status = status;
    this.code = code;
  }
}

function sendJson(response, status, payload) {
  response.writeHead(status, {
    'Content-Type': 'application/json; charset=utf-8',
    'Cache-Control': 'no-store',
    'X-Content-Type-Options': 'nosniff',
  });
  response.end(JSON.stringify(payload));
}

function getManusCredentials() {
  const baseUrl = process.env.MANUS_API_URL?.replace(/\/+$/, '');
  const apiKey = process.env.MANUS_API_KEY;
  if (!baseUrl || !apiKey) {
    throw new HttpError(503, 'AI_NOT_CONFIGURED', 'Manus AI is not available in this server runtime.');
  }
  return { baseUrl, apiKey };
}

async function readJsonBody(request) {
  const contentType = String(request.headers['content-type'] || '').toLowerCase();
  if (!contentType.startsWith('application/json')) {
    throw new HttpError(415, 'JSON_REQUIRED', 'Send the request as application/json.');
  }
  const declaredLength = Number(request.headers['content-length'] || 0);
  if (declaredLength > maxBodyBytes) {
    throw new HttpError(413, 'REQUEST_TOO_LARGE', 'The request body is too large.');
  }
  const chunks = [];
  let total = 0;
  for await (const chunk of request) {
    total += chunk.length;
    if (total > maxBodyBytes) {
      throw new HttpError(413, 'REQUEST_TOO_LARGE', 'The request body is too large.');
    }
    chunks.push(chunk);
  }
  try {
    return JSON.parse(Buffer.concat(chunks).toString('utf8'));
  } catch {
    throw new HttpError(400, 'INVALID_JSON', 'The request body is not valid JSON.');
  }
}

function upstreamError(status, upstreamPayload) {
  const providerMessage = typeof upstreamPayload?.error?.message === 'string'
    ? upstreamPayload.error.message.slice(0, 500)
    : '';
  if (status === 401 || status === 403) {
    return new HttpError(502, 'PROVIDER_AUTH_ERROR', 'Manus AI authentication failed. Check the server-side project configuration.');
  }
  if (status === 429) {
    return new HttpError(429, 'RATE_LIMITED', 'The AI service is rate-limited or its available usage is exhausted. Wait and retry; no other provider was used.');
  }
  if (status >= 500) {
    return new HttpError(502, 'PROVIDER_UNAVAILABLE', 'The AI service is temporarily unavailable. Please retry later.');
  }
  return new HttpError(502, 'PROVIDER_REQUEST_FAILED', providerMessage || 'The AI service rejected this request. Check the selected model and message format.');
}

async function fetchUpstream(url, apiKey, options = {}) {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), requestTimeoutMs);
  try {
    const response = await fetch(url, {
      ...options,
      signal: controller.signal,
      headers: {
        Authorization: `Bearer ${apiKey}`,
        Accept: 'application/json',
        ...(options.body ? { 'Content-Type': 'application/json' } : {}),
        ...options.headers,
      },
    });
    const text = await response.text();
    let payload;
    try { payload = text ? JSON.parse(text) : {}; }
    catch { payload = {}; }
    if (!response.ok || payload?.error) {
      throw upstreamError(response.status, payload);
    }
    return payload;
  } catch (error) {
    if (error instanceof HttpError) throw error;
    if (error?.name === 'AbortError') {
      throw new HttpError(504, 'PROVIDER_TIMEOUT', 'The AI service took too long to respond. Your request is still available to retry.');
    }
    throw new HttpError(502, 'PROVIDER_NETWORK_ERROR', 'Could not reach the AI service. Check the connection and retry.');
  } finally {
    clearTimeout(timer);
  }
}

function normalizeProvider(model) {
  const candidate = typeof model.provider === 'string' ? model.provider.trim()
    : typeof model.owned_by === 'string' ? model.owned_by.trim() : '';
  return /^[A-Za-z][A-Za-z0-9 ._-]{0,79}$/.test(candidate) ? candidate : '';
}

function normalizeModels(payload) {
  const list = Array.isArray(payload?.data) ? payload.data : Array.isArray(payload?.models) ? payload.models : [];
  return list.filter((model) => model && typeof model.id === 'string' && model.id.length > 0 && model.id.length <= 200)
    .map((model) => ({
      id: model.id,
      name: typeof model.name === 'string' && model.name.length <= 200 ? model.name : model.id,
      provider: normalizeProvider(model),
    }));
}

async function getModels(forceRefresh = false) {
  if (!forceRefresh && modelCache.expiresAt > Date.now() && modelCache.models.length) return modelCache.models;
  const { baseUrl, apiKey } = getManusCredentials();
  const payload = await fetchUpstream(`${baseUrl}/v1/models`, apiKey);
  const models = normalizeModels(payload);
  if (!models.length) throw new HttpError(502, 'MODEL_CATALOG_EMPTY', 'The AI service returned no selectable models.');
  modelCache = { expiresAt: Date.now() + modelCacheMs, models };
  return models;
}

function validateChatPayload(payload) {
  if (!payload || typeof payload !== 'object' || Array.isArray(payload)) {
    throw new HttpError(400, 'INVALID_REQUEST', 'Send a JSON object containing model and messages.');
  }
  if (typeof payload.model !== 'string' || !payload.model.trim() || payload.model.length > 200) {
    throw new HttpError(400, 'MODEL_REQUIRED', 'Choose a model from the current model list.');
  }
  if (!Array.isArray(payload.messages) || payload.messages.length < 1 || payload.messages.length > maxMessages) {
    throw new HttpError(400, 'INVALID_MESSAGES', `Send between 1 and ${maxMessages} messages.`);
  }
  let totalChars = 0;
  const messages = payload.messages.map((message) => {
    if (!message || !['user', 'assistant'].includes(message.role) || typeof message.content !== 'string') {
      throw new HttpError(400, 'INVALID_MESSAGES', 'Only user and assistant text messages are accepted.');
    }
    const content = message.content;
    if (!content.trim() || content.length > maxMessageChars) {
      throw new HttpError(400, 'INVALID_MESSAGES', `Each message must be non-empty and no longer than ${maxMessageChars} characters.`);
    }
    totalChars += content.length;
    if (totalChars > maxConversationChars) {
      throw new HttpError(413, 'CONVERSATION_TOO_LARGE', `The conversation must stay under ${maxConversationChars} characters.`);
    }
    return { role: message.role, content };
  });
  if (messages[messages.length - 1].role !== 'user') {
    throw new HttpError(400, 'INVALID_MESSAGES', 'The last message must be from the user.');
  }
  return { model: payload.model.trim(), messages };
}

async function handleModels(response) {
  try {
    const models = await getModels(true);
    sendJson(response, 200, { models });
  } catch (error) {
    const status = error instanceof HttpError ? error.status : 502;
    sendJson(response, status, { error: { code: error.code || 'MODEL_LIST_FAILED', message: error.message || 'Could not load the model list.' } });
  }
}

async function handleChat(request, response) {
  try {
    const body = await readJsonBody(request);
    const { model, messages } = validateChatPayload(body);
    const models = await getModels();
    if (!models.some((item) => item.id === model)) {
      throw new HttpError(400, 'MODEL_UNAVAILABLE', 'The selected model is not in the current model list. Refresh the list and choose an available model.');
    }
    const { baseUrl, apiKey } = getManusCredentials();
    const payload = await fetchUpstream(`${baseUrl}/v1/chat/completions`, apiKey, {
      method: 'POST',
      body: JSON.stringify({
        model,
        messages: [
          {
            role: 'system',
            content: 'あなたはSparkDeskのAIアシスタントです。ユーザーの依頼に日本語で明確に答え、事実・推測・未確認事項を区別してください。ライブ検索が提供されていない場合、WebやSNSを実際に調べたふりをしたり、確認していない出典URLや最新仕様を作ったりしないでください。利用者が共有した情報は、明示された範囲でのみ使ってください。',
          },
          ...messages,
        ],
      }),
    });
    const content = payload?.choices?.[0]?.message?.content;
    const text = typeof content === 'string'
      ? content
      : Array.isArray(content)
        ? content.filter((part) => part?.type === 'text' && typeof part.text === 'string').map((part) => part.text).join('')
        : '';
    if (!text.trim()) {
      throw new HttpError(502, 'EMPTY_RESPONSE', 'The selected model returned no text. Keep your prompt and try again or choose another available model.');
    }
    const rawUsage = payload?.usage || {};
    const usage = {
      prompt_tokens: Number.isFinite(rawUsage.prompt_tokens) ? rawUsage.prompt_tokens : null,
      completion_tokens: Number.isFinite(rawUsage.completion_tokens) ? rawUsage.completion_tokens : null,
    };
    sendJson(response, 200, { text, model, usage });
  } catch (error) {
    const status = error instanceof HttpError ? error.status : 502;
    sendJson(response, status, { error: { code: error.code || 'CHAT_FAILED', message: error.message || 'AI response failed. Retry the same request.' } });
  }
}

async function serveStatic(request, response, pathname) {
  let decodedPath;
  try { decodedPath = decodeURIComponent(pathname); }
  catch {
    response.writeHead(400, { 'Content-Type': 'text/plain; charset=utf-8', 'Cache-Control': 'no-store' }).end('Bad path');
    return;
  }
  const requestedPath = decodedPath === '/' ? '/index.html' : decodedPath;
  const filePath = path.resolve(root, `.${requestedPath}`);
  if (filePath !== root && !filePath.startsWith(`${root}${path.sep}`)) {
    response.writeHead(403, { 'Cache-Control': 'no-store' }).end('Forbidden');
    return;
  }
  try {
    const fileStat = await stat(filePath);
    if (!fileStat.isFile()) {
      response.writeHead(404, { 'Cache-Control': 'no-store' }).end('Not found');
      return;
    }
    const data = await readFile(filePath);
    response.writeHead(200, {
      'Content-Type': mimeTypes[path.extname(filePath)] || 'application/octet-stream',
      'Cache-Control': 'no-cache',
      'X-Content-Type-Options': 'nosniff',
    });
    response.end(data);
  } catch {
    response.writeHead(404, { 'Content-Type': 'text/plain; charset=utf-8', 'Cache-Control': 'no-store' }).end('Not found');
  }
}

const server = createServer(async (request, response) => {
  const url = new URL(request.url || '/', 'http://localhost');
  if (url.pathname === '/api/health') {
    if (request.method !== 'GET') {
      sendJson(response, 405, { error: { code: 'METHOD_NOT_ALLOWED', message: 'Use GET for the health check.' } });
      return;
    }
    sendJson(response, 200, { ok: true, service: 'sparkdesk' });
    return;
  }
  if (url.pathname === '/api/models') {
    if (request.method !== 'GET') {
      sendJson(response, 405, { error: { code: 'METHOD_NOT_ALLOWED', message: 'Use GET to load models.' } });
      return;
    }
    await handleModels(response);
    return;
  }
  if (url.pathname === '/api/chat') {
    if (request.method !== 'POST') {
      sendJson(response, 405, { error: { code: 'METHOD_NOT_ALLOWED', message: 'Use POST to send a chat request.' } });
      return;
    }
    await handleChat(request, response);
    return;
  }
  if (url.pathname.startsWith('/api/')) {
    sendJson(response, 404, { error: { code: 'NOT_FOUND', message: 'API route not found.' } });
    return;
  }
  await serveStatic(request, response, url.pathname);
});

server.listen(Number(process.env.PORT) || 3000, '0.0.0.0', () => {
  console.log(`SparkDesk is listening on ${Number(process.env.PORT) || 3000}`);
});

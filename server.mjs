import http from 'node:http';
import crypto from 'node:crypto';
import { WebSocketServer } from 'ws';
import { newRoom, action, view, botDelay, chooseBotSelect, chooseBotPose } from './game.mjs';
import { HTML } from './ui.mjs';
import { AVATARS } from './avatars.mjs';

const PORT = Number(process.env.PORT) || 3000;
const HOST = '0.0.0.0';
const DAY = 86_400_000;
const MAX_BODY_BYTES = 2048;
const MAX_WS_MESSAGE_BYTES = 256;
const MAX_WS_PER_ROOM = 32;
const ROOM_CODE_RE = /^[A-HJ-NP-Z2-9]{8}$/;
const AVATAR_PATH_RE = /^\/avatars-v15\/(zeros|crew|champions|elements|heros)\.webp$/;
const CODE_ALPHABET = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';

// Omit X-Frame-Options: DENY so the app can render inside the preview iframe.
const BASE_HEADERS = {
  'Cache-Control': 'no-store',
  'X-Content-Type-Options': 'nosniff',
  'Referrer-Policy': 'no-referrer',
};

const avatarBuffers = new Map(
  Object.entries(AVATARS).map(([key, b64]) => [key, Buffer.from(b64, 'base64')])
);

// In-memory replacement for Cloudflare Durable Object (ROOMS / Room).
// State is ephemeral and cleared when the container sleeps or after 24h TTL.
const rooms = new Map();

function generateCode() {
  const bytes = new Uint8Array(8);
  crypto.getRandomValues(bytes);
  return Array.from(bytes, (n) => CODE_ALPHABET[n % 32]).join('');
}

function getLiveRoom(roomCode) {
  const entry = rooms.get(roomCode);
  if (!entry) return null;
  if (!entry.state || Date.now() - entry.state.updated > DAY) {
    closeRoomSockets(entry, 1008, 'Salon expiré');
    rooms.delete(roomCode);
    return null;
  }
  return entry;
}

function clearRoomTimer(entry) {
  if (entry?.botTimer) {
    clearTimeout(entry.botTimer);
    entry.botTimer = null;
  }
}

function closeRoomSockets(entry, code, reason) {
  clearRoomTimer(entry);
  for (const ws of entry.sockets) {
    try {
      ws.close(code, reason);
    } catch {
      // Ignore already closed sockets.
    }
  }
  entry.sockets.clear();
}

function sweepExpiredRooms() {
  const now = Date.now();
  for (const [roomCode, entry] of rooms) {
    if (!entry.state || now - entry.state.updated > DAY) {
      closeRoomSockets(entry, 1008, 'Salon expiré');
      rooms.delete(roomCode);
    }
  }
}

setInterval(sweepExpiredRooms, 10 * 60_000).unref();

function broadcast(entry) {
  if (!entry.state) return;
  for (const ws of entry.sockets) {
    if (ws.readyState !== 1 || !ws._capzeroToken) continue;
    try {
      const payload = JSON.stringify({ state: view(entry.state, ws._capzeroToken) });
      ws.send(payload);
    } catch {
      try {
        ws.close(1011, 'Reconnexion');
      } catch {
        // Ignore close errors.
      }
    }
  }
}

function scheduleBotTurn(roomCode, entry) {
  clearRoomTimer(entry);
  const s = entry.state;
  if (!s || s.phase !== 'play') return;
  const active = s.players[s.turn];
  if (!active || !active.bot) return;

  const phaseTurn = s.phaseTurn;
  if (phaseTurn !== 'select' && phaseTurn !== 'confirm') return;

  const nextStatus = phaseTurn === 'confirm' ? 'posing' : 'thinking';
  if (active.botStatus !== nextStatus) {
    active.botStatus = nextStatus;
    s.version++;
    broadcast(entry);
  }
  const expectedVersion = s.version;

  const delay = botDelay(phaseTurn, Math.random, s.botSpeed || 'normal');
  entry.botTimer = setTimeout(() => {
    entry.botTimer = null;
    const liveEntry = getLiveRoom(roomCode);
    if (!liveEntry || liveEntry !== entry) return;
    const st = liveEntry.state;
    if (!st || st.phase !== 'play' || st.version !== expectedVersion) return;
    const bot = st.players[st.turn];
    if (!bot || !bot.bot) return;
    try {
      const botAction =
        st.phaseTurn === 'confirm' ? chooseBotPose(st, st.turn) : chooseBotSelect(st, st.turn);
      action(st, { ...botAction, token: bot.token, version: st.version });
      st.version++;
      st.updated = Date.now();
      broadcast(liveEntry);
      scheduleBotTurn(roomCode, liveEntry);
    } catch (err) {
      console.warn('[bot] turn error:', err?.message || err);
    }
  }, delay);
  entry.botTimer.unref?.();
}

function perform(roomCode, payload) {
  let entry = getLiveRoom(roomCode);
  let cmd = payload;
  if (cmd.type === 'create') {
    if (entry) return { error: 'Code indisponible.', collision: true };
    entry = { state: newRoom(), sockets: new Set(), botTimer: null };
    rooms.set(roomCode, entry);
    cmd = { ...cmd, type: 'join' };
  } else if (!entry) {
    return { error: 'Salon introuvable ou expiré.' };
  }

  const s = entry.state;
  const createdNew = payload.type === 'create';
  try {
    const result = action(s, cmd);
    if (cmd.type !== 'state') {
      if (cmd.type !== 'react') s.version++;
      s.updated = Date.now();
      broadcast(entry);
      if (cmd.type !== 'react') scheduleBotTurn(roomCode, entry);
    }
    if (
      cmd.type === 'state' &&
      cmd.knownVersion === s.version &&
      (cmd.knownReaction === undefined || cmd.knownReaction === (s.reaction?.seq || 0))
    ) {
      return { unchanged: true };
    }
    return { ...result, state: view(s, result.token || cmd.token) };
  } catch (err) {
    if (createdNew) rooms.delete(roomCode);
    return { error: err?.message || 'Action impossible.' };
  }
}

function getAllowedHosts(req) {
  const hosts = new Set();
  for (const raw of [req.headers.host, req.headers['x-forwarded-host']]) {
    if (typeof raw !== 'string') continue;
    for (const part of raw.split(',')) {
      const h = part.trim().toLowerCase();
      if (h) hosts.add(h);
    }
  }
  return hosts;
}

function isAllowedOrigin(req, requireOrigin = false) {
  const origin = req.headers.origin;
  if (!origin) return !requireOrigin;
  try {
    const originHost = new URL(origin).host.toLowerCase();
    return getAllowedHosts(req).has(originHost);
  } catch {
    return false;
  }
}

function sendJson(res, value, status = 200) {
  const body = JSON.stringify(value);
  res.writeHead(status, {
    ...BASE_HEADERS,
    'Content-Type': 'application/json;charset=utf-8',
    'Content-Length': Buffer.byteLength(body),
  });
  res.end(body);
}

function sendText(res, text, status = 200, contentType = 'text/plain;charset=utf-8') {
  const body = Buffer.from(text, 'utf8');
  res.writeHead(status, {
    ...BASE_HEADERS,
    'Content-Type': contentType,
    'Content-Length': body.length,
  });
  res.end(body);
}

function readBody(req, maxBytes) {
  return new Promise((resolve, reject) => {
    const chunks = [];
    let total = 0;
    let settled = false;
    req.on('data', (chunk) => {
      if (settled) return;
      total += chunk.length;
      if (total > maxBytes) {
        settled = true;
        reject(Object.assign(new Error('Requête trop longue.'), { statusCode: 413 }));
        req.destroy();
        return;
      }
      chunks.push(chunk);
    });
    req.on('end', () => {
      if (settled) return;
      settled = true;
      resolve(Buffer.concat(chunks).toString('utf8'));
    });
    req.on('error', (err) => {
      if (settled) return;
      settled = true;
      reject(err);
    });
  });
}

const wss = new WebSocketServer({ noServer: true, maxPayload: MAX_WS_MESSAGE_BYTES });

wss.on('connection', (ws, _req, roomCode) => {
  const entry = getLiveRoom(roomCode);
  if (!entry) {
    ws.close(1008, 'Salon introuvable');
    return;
  }
  entry.sockets.add(ws);
  ws._capzeroToken = null;

  ws.on('message', (data, isBinary) => {
    if (isBinary) {
      ws.close(1008, 'Message invalide');
      return;
    }
    const text = data.toString('utf8');
    if (text === 'ping') {
      try {
        ws.send('pong');
      } catch {
        // Ignore send errors.
      }
      return;
    }
    try {
      if (text.length > MAX_WS_MESSAGE_BYTES) throw Error('Message invalide');
      const msg = JSON.parse(text);
      const current = getLiveRoom(roomCode);
      if (!msg || msg.type !== 'auth' || typeof msg.token !== 'string' || ws._capzeroToken) {
        throw Error('Message invalide');
      }
      if (!current) throw Error('Salon expiré');
      const state = view(current.state, msg.token);
      ws._capzeroToken = msg.token;
      ws.send(JSON.stringify({ state }));
    } catch {
      try {
        ws.close(1008, 'Session inconnue ou expirée');
      } catch {
        // Ignore close errors.
      }
    }
  });

  ws.on('close', () => {
    entry.sockets.delete(ws);
  });

  ws.on('error', () => {
    entry.sockets.delete(ws);
    try {
      ws.close(1011, 'Connexion interrompue');
    } catch {
      // Ignore close errors.
    }
  });
});

const server = http.createServer(async (req, res) => {
  const reqUrl = new URL(req.url || '/', 'http://localhost');

  if ((req.method === 'GET' || req.method === 'HEAD') && reqUrl.pathname === '/') {
    const body = Buffer.from(HTML, 'utf8');
    res.writeHead(200, {
      ...BASE_HEADERS,
      'Content-Type': 'text/html;charset=utf-8',
      'Content-Length': body.length,
    });
    res.end(req.method === 'HEAD' ? undefined : body);
    return;
  }

  if ((req.method === 'GET' || req.method === 'HEAD') && AVATAR_PATH_RE.test(reqUrl.pathname)) {
    const key = reqUrl.pathname.split('/').at(-1).split('.')[0];
    const buf = avatarBuffers.get(key);
    if (!buf) {
      sendJson(res, { error: 'Introuvable.' }, 404);
      return;
    }
    res.writeHead(200, {
      ...BASE_HEADERS,
      'Cache-Control': 'public, max-age=31536000, immutable',
      'Content-Type': 'image/webp',
      'Content-Length': buf.length,
    });
    res.end(req.method === 'HEAD' ? undefined : buf);
    return;
  }

  if (req.method === 'GET' && reqUrl.pathname === '/live') {
    sendText(res, 'WebSocket attendu', 426);
    return;
  }

  if (req.method !== 'POST' || reqUrl.pathname !== '/api') {
    sendJson(res, { error: 'Introuvable.' }, 404);
    return;
  }

  if (!isAllowedOrigin(req, false)) {
    sendJson(res, { error: 'Origine refusée.' }, 403);
    return;
  }

  try {
    const raw = await readBody(req, MAX_BODY_BYTES);
    const payload = JSON.parse(raw);
    if (!payload || typeof payload !== 'object' || Array.isArray(payload)) {
      sendJson(res, { error: 'Requête invalide.' }, 400);
      return;
    }

    if (payload.type === 'create') {
      for (let attempt = 0; attempt < 3; attempt++) {
        const roomCode = generateCode();
        const result = perform(roomCode, payload);
        if (!result.collision) {
          sendJson(res, { ...result, code: roomCode }, result.error ? 400 : 200);
          return;
        }
      }
      sendJson(res, { error: 'Réessaie.' }, 503);
      return;
    }

    const roomCode = String(payload.code || '').toUpperCase();
    if (!ROOM_CODE_RE.test(roomCode)) {
      sendJson(res, { error: 'Code de salon invalide.' }, 400);
      return;
    }

    const result = perform(roomCode, payload);
    sendJson(res, result, result.error ? 400 : 200);
  } catch (err) {
    if (err?.statusCode === 413) {
      sendJson(res, { error: 'Requête trop longue.' }, 413);
      return;
    }
    sendJson(res, { error: 'Erreur de connexion. Réessaie.' }, 500);
  }
});

function writeUpgradeError(socket, status, body) {
  const payload = JSON.stringify({ error: body });
  socket.write(
    `HTTP/1.1 ${status}\r\n` +
      'Content-Type: application/json;charset=utf-8\r\n' +
      `Content-Length: ${Buffer.byteLength(payload)}\r\n` +
      'Connection: close\r\n\r\n' +
      payload
  );
  socket.destroy();
}

server.on('upgrade', (req, socket, head) => {
  const reqUrl = new URL(req.url || '/', 'http://localhost');
  if (reqUrl.pathname !== '/live') {
    writeUpgradeError(socket, '404 Not Found', 'Introuvable.');
    return;
  }
  if (!isAllowedOrigin(req, true)) {
    writeUpgradeError(socket, '403 Forbidden', 'Origine refusée.');
    return;
  }
  const roomCode = (reqUrl.searchParams.get('code') || '').toUpperCase();
  if (!ROOM_CODE_RE.test(roomCode)) {
    writeUpgradeError(socket, '400 Bad Request', 'Code invalide.');
    return;
  }
  const entry = getLiveRoom(roomCode);
  if (!entry) {
    writeUpgradeError(socket, '404 Not Found', 'Salon introuvable');
    return;
  }
  if (entry.sockets.size >= MAX_WS_PER_ROOM) {
    writeUpgradeError(socket, '429 Too Many Requests', 'Connexions nombreuses');
    return;
  }

  wss.handleUpgrade(req, socket, head, (ws) => {
    wss.emit('connection', ws, req, roomCode);
  });
});

function shutdown() {
  for (const entry of rooms.values()) {
    closeRoomSockets(entry, 1001, 'Arrêt du serveur');
  }
  server.close(() => process.exit(0));
  setTimeout(() => process.exit(0), 2000).unref();
}

process.on('SIGTERM', shutdown);
process.on('SIGINT', shutdown);

server.listen(PORT, HOST, () => {
  console.log(`Ninezero (Cap Zéro) server listening on http://${HOST}:${PORT}`);
});

// Networked arena server: static hosting for the built client + WebSocket
// gameplay endpoint at /ws backed by the authoritative ArenaRoom.
import http from 'node:http';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { WebSocketServer } from 'ws';
import { ArenaRoom } from './arena_room.js';

const THIS_FILE = fileURLToPath(import.meta.url);
const ROOT_DIR = path.resolve(path.dirname(THIS_FILE), '..');

const MIME = {
  '.html': 'text/html; charset=utf-8',
  '.js': 'text/javascript; charset=utf-8',
  '.mjs': 'text/javascript; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
  '.svg': 'image/svg+xml',
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.jpeg': 'image/jpeg',
  '.gif': 'image/gif',
  '.webp': 'image/webp',
  '.ico': 'image/x-icon',
  '.woff': 'font/woff',
  '.woff2': 'font/woff2',
  '.ttf': 'font/ttf',
  '.wasm': 'application/wasm',
  '.map': 'application/json; charset=utf-8',
};

function serveStatic(req, res, distDir, room) {
  let pathname = '/';
  try {
    pathname = decodeURIComponent(new URL(req.url, 'http://localhost').pathname);
  } catch (e) {
    res.writeHead(400); res.end('Bad request'); return;
  }
  if (pathname === '/health' || pathname === '/api/status') {
    const body = JSON.stringify({
      ok: true,
      game: 'neon-foundry',
      state: room.state,
      players: room.players.size,
      humans: [...room.players.values()].filter((p) => !p.bot).length,
      bots: [...room.players.values()].filter((p) => p.bot).length,
      fragLimit: room.config.fragLimit,
    });
    res.writeHead(200, { 'Content-Type': 'application/json', 'Cache-Control': 'no-store' });
    res.end(body);
    return;
  }
  if (req.method !== 'GET' && req.method !== 'HEAD') {
    res.writeHead(405); res.end('Method not allowed'); return;
  }
  if (!fs.existsSync(distDir)) {
    res.writeHead(200, { 'Content-Type': 'text/html; charset=utf-8' });
    res.end(`<!doctype html><meta charset="utf-8"><title>NEON FOUNDRY</title>
      <body style="background:#070611;color:#eef1ff;font-family:sans-serif;padding:40px">
      <h1>NEON FOUNDRY SERVER</h1>
      <p>WebSocket endpoint: <code>/ws</code></p>
      <p>No production build found in <code>dist/</code>. Run <code>npm run build</code> then restart,
      or run <code>npm run dev</code> (Vite proxies <code>/ws</code> to this server on port 8080).</p>
      </body>`);
    return;
  }
  let rel = pathname;
  if (rel.endsWith('/')) rel += 'index.html';
  let filePath = path.resolve(distDir, '.' + rel);
  if (!filePath.startsWith(distDir + path.sep) && filePath !== distDir) {
    res.writeHead(403); res.end('Forbidden'); return;
  }
  if (!fs.existsSync(filePath) || fs.statSync(filePath).isDirectory()) {
    // SPA fallback only for extension-less routes.
    if (path.extname(rel)) { res.writeHead(404); res.end('Not found'); return; }
    filePath = path.join(distDir, 'index.html');
    if (!fs.existsSync(filePath)) { res.writeHead(404); res.end('Not found'); return; }
  }
  const stat = fs.statSync(filePath);
  const type = MIME[path.extname(filePath).toLowerCase()] || 'application/octet-stream';
  res.writeHead(200, {
    'Content-Type': type,
    'Content-Length': stat.size,
    'Cache-Control': path.basename(filePath) === 'index.html' ? 'no-store' : 'public, max-age=3600',
  });
  if (req.method === 'HEAD') { res.end(); return; }
  fs.createReadStream(filePath).pipe(res);
}

export function createArenaServer(opts = {}) {
  const distDir = opts.distDir ?? path.join(ROOT_DIR, 'dist');
  const minBots = opts.minBots ?? 3;
  const tickMs = opts.tickMs ?? 50;
  const room = new ArenaRoom({ ...(opts.room || {}) });
  const wss = new WebSocketServer({ noServer: true });
  let tickTimer = null;

  const server = http.createServer((req, res) => serveStatic(req, res, distDir, room));

  server.on('upgrade', (req, socket, head) => {
    let pathname = '/';
    try {
      pathname = new URL(req.url, 'http://localhost').pathname;
    } catch (e) {
      socket.destroy(); return;
    }
    if (pathname !== '/ws') { socket.destroy(); return; }
    wss.handleUpgrade(req, socket, head, (ws) => wss.emit('connection', ws, req));
  });

  function dispatch(list) {
    for (const { ws, data } of list) {
      if (!ws || ws.readyState !== 1) continue;
      try { ws.send(data); } catch (e) { /* client vanished mid-send */ }
    }
  }

  function flush() {
    dispatch(room.drainMessages());
  }

  function ensureBots() {
    let botCount = 0;
    for (const p of room.players.values()) if (p.bot) botCount++;
    while (botCount < minBots && room.players.size < room.config.maxPlayers) {
      const bot = room.addBot();
      if (!bot) break;
      botCount++;
    }
  }

  wss.on('connection', (ws) => {
    const player = room.handleOpen(ws);
    ws.on('message', (raw) => {
      let msg = null;
      try { msg = JSON.parse(raw.toString()); } catch (e) { return; }
      if (!msg || typeof msg !== 'object') return;
      room.handleMessage(player, msg);
      if (msg.t === 'join') ensureBots();
      flush();
    });
    ws.on('close', () => {
      room.handleClose(player);
      flush();
    });
    ws.on('error', () => { /* close handler cleans up */ });
  });

  function startTicker() {
    if (tickTimer) return;
    tickTimer = setInterval(() => {
      // tick() drains and returns the messages generated during the step;
      // anything queued afterwards (if any) goes out through flush().
      dispatch(room.tick(tickMs));
      flush();
    }, tickMs);
    if (typeof tickTimer.unref === 'function') tickTimer.unref();
  }

  function listen(port = 8080, host = '0.0.0.0') {
    return new Promise((resolve, reject) => {
      server.once('error', reject);
      server.listen(port, host, () => {
        server.off('error', reject);
        startTicker();
        resolve(server.address());
      });
    });
  }

  function close() {
    if (tickTimer) { clearInterval(tickTimer); tickTimer = null; }
    for (const ws of wss.clients) {
      try { ws.terminate(); } catch (e) { /* ignore */ }
    }
    return new Promise((resolve) => {
      wss.close(() => {
        if (server.listening) server.close(() => resolve());
        else resolve();
      });
    });
  }

  return { server, wss, room, ensureBots, flush, listen, close, config: { minBots, tickMs } };
}

// CLI entry point
if (process.argv[1] && path.resolve(process.argv[1]) === THIS_FILE) {
  const port = Number(process.env.PORT) || 8080;
  const fragLimit = Number(process.env.FRAG_LIMIT) || 25;
  const timeLimitMin = Number(process.env.TIME_LIMIT_MIN) || 5;
  const bots = process.env.BOTS !== undefined ? Number(process.env.BOTS) : 3;
  const app = createArenaServer({
    minBots: Number.isFinite(bots) ? Math.max(0, Math.min(4, bots)) : 3,
    room: { fragLimit, timeLimitMs: Math.max(30, timeLimitMin * 60) * 1000 },
  });
  app.listen(port).then((addr) => {
    console.log(`[NEON FOUNDRY] Arena server listening on http://localhost:${addr.port}`);
    console.log(`[NEON FOUNDRY] WebSocket endpoint ws://localhost:${addr.port}/ws  (frag limit ${fragLimit}, ${timeLimitMin}m, bots ${app.config.minBots})`);
  }).catch((err) => {
    console.error('[NEON FOUNDRY] Failed to start:', err);
    process.exit(1);
  });
}

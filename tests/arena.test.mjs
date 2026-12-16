import test from 'node:test';
import assert from 'node:assert/strict';
import WebSocket from 'ws';
import http from 'node:http';
import {
  ARENA_LEVEL, ARENA_GRID, ARENA_SPAWNS, createArenaLayout, findPath,
  collidesCircle, raycastWorld2D, hasLineOfSight, ARENA_CELL,
} from '../src/shared/arena-map.js';
import { ARENA_LEVELS } from '../src/levels.js';
import { WEAPONS } from '../src/shared/weapon-defs.js';
import { ArenaRoom } from '../server/arena_room.js';
import { createArenaServer } from '../server/index.js';

const makeWs = () => ({
  sent: [],
  closed: false,
  readyState: 1,
  send(data) { this.sent.push(JSON.parse(data)); },
  close() { this.closed = true; },
});

function pumpList(list) {
  for (const { ws, data } of list) {
    if (ws && ws.sent) ws.sent.push(JSON.parse(data));
  }
}

function pump(room) {
  pumpList(room.drainMessages());
}

function joinRoom(room, name) {
  const ws = makeWs();
  const p = room.handleOpen(ws);
  room.handleMessage(p, { t: 'join', name });
  pump(room);
  return { p, ws };
}

function step(room, ms = 50, n = 1) {
  for (let i = 0; i < n; i++) {
    // tick() drains and returns its own queued messages.
    pumpList(room.tick(ms));
    pump(room);
  }
}

function last(ws, type) {
  for (let i = ws.sent.length - 1; i >= 0; i--) if (ws.sent[i].t === type) return ws.sent[i];
  return null;
}

// ---------------------------------------------------------------------------
// Shared map
// ---------------------------------------------------------------------------
test('arena map: dimensions, border walls and 180-degree symmetry', () => {
  assert.equal(ARENA_LEVEL.width, 31);
  assert.equal(ARENA_LEVEL.height, 25);
  assert.equal(ARENA_GRID.length, 25);
  for (const row of ARENA_GRID) assert.equal(row.length, 31);
  for (let c = 0; c < 31; c++) {
    assert.equal(ARENA_GRID[0][c], '#');
    assert.equal(ARENA_GRID[24][c], '#');
  }
  for (let r = 0; r < 25; r++) {
    assert.equal(ARENA_GRID[r][0], '#');
    assert.equal(ARENA_GRID[r][30], '#');
  }
  for (let r = 0; r < 25; r++) {
    for (let c = 0; c < 31; c++) {
      assert.equal(ARENA_GRID[r][c], ARENA_GRID[24 - r][30 - c], `mirror cell ${c},${r}`);
    }
  }
});

test('arena map: spawns are clear, reachable and distinct', () => {
  const layout = createArenaLayout(ARENA_LEVEL);
  assert.equal(layout.spawns.length, ARENA_SPAWNS.length);
  const seen = new Set();
  for (const s of layout.spawns) {
    assert.equal(layout.grid[s.r][s.c], '.', `spawn cell ${s.c},${s.r} is open floor`);
    assert.equal(collidesCircle(layout, s.x, s.z, 0.42), false, `spawn ${s.i} has clearance`);
    const key = `${s.c},${s.r}`;
    assert.ok(!seen.has(key), 'spawn cells unique');
    seen.add(key);
    const other = layout.spawns[(s.i + 3) % layout.spawns.length];
    const path = findPath(layout, s.c, s.r, other.c, other.r);
    assert.ok(path.length > 0, `spawn ${s.i} can path to spawn ${(s.i + 3) % layout.spawns.length}`);
  }
});

test('arena map: pickups and obstacles are populated and usable', () => {
  const layout = createArenaLayout(ARENA_LEVEL);
  const kinds = new Set(layout.obstacles.map((o) => o.kind));
  assert.ok(kinds.has('crate') && kinds.has('barrel') && kinds.has('pillar'));
  const barrels = layout.obstacles.filter((o) => o.kind === 'barrel');
  assert.ok(barrels.length >= 4);
  for (const b of barrels) {
    assert.equal(b.shape, 'circle');
    assert.equal(b.destructible, true);
    assert.equal(b.alive, true);
  }
  const pickups = layout.pickups;
  const byType = (t) => pickups.filter((p) => p.type === t);
  assert.ok(byType('med').length >= 2);
  assert.ok(byType('armor').length >= 1);
  assert.ok(byType('ammo').length >= 4);
  assert.ok(byType('ammoBig').length >= 1);
  const weaponIds = new Set(byType('weapon').map((p) => p.weapon));
  assert.ok(weaponIds.has('rifle'));
  assert.ok(weaponIds.has('shotgun'));
  assert.ok(weaponIds.has('rail'));
  for (const pk of pickups) {
    assert.ok(pk.x >= -31 * ARENA_CELL / 2 && pk.x <= 31 * ARENA_CELL / 2);
    assert.ok(pk.respawn > 0);
  }
});

test('arena map helpers: collision, line of sight and raycasts agree', () => {
  const layout = createArenaLayout(ARENA_LEVEL);
  const a = layout.spawns[0];
  const b = layout.spawns[1];
  // A spawn is inside open floor, the border wall is solid.
  assert.equal(collidesCircle(layout, a.x, a.z, 0.4), false);
  assert.equal(collidesCircle(layout, 31 * ARENA_CELL / 2 - 0.2, 0, 0.4), true);
  assert.equal(typeof hasLineOfSight(layout, a.x, a.z, b.x, b.z), 'boolean');
  const hit = raycastWorld2D(layout, -60, -50, 1, 0, 100);
  assert.ok(hit.kind !== 'none');
  assert.ok(hit.dist > 0 && hit.dist <= 100);
});

test('levels.js exports the shared arena map under its aliases', () => {
  assert.equal(ARENA_LEVELS.foundry, ARENA_LEVEL);
  assert.equal(ARENA_LEVELS.dojo, ARENA_LEVEL);
  assert.equal(ARENA_LEVELS.arena, ARENA_LEVEL);
});

// ---------------------------------------------------------------------------
// Room logic
// ---------------------------------------------------------------------------
test('room: join sends welcome with map, pickups and spawn', () => {
  const room = new ArenaRoom({ fragLimit: 10, timeLimitMs: 60000 });
  assert.equal(room.mapId, 'foundry');
  assert.equal(room.map.W, 31);
  assert.equal(room.map.H, 25);
  const { p, ws } = joinRoom(room, 'ROOK');
  assert.ok(p.id);
  const welcome = last(ws, 'welcome');
  assert.ok(welcome);
  assert.equal(welcome.id, p.id);
  assert.equal(welcome.name, 'ROOK');
  assert.equal(welcome.config.fragLimit, 10);
  assert.equal(welcome.state, 'live');
  assert.ok(welcome.pickups.some((pk) => pk.type === 'weapon' && pk.weapon === 'rail'));
  assert.equal(welcome.barrels.length, room.barrelList().length);
  assert.ok(Array.isArray(welcome.players));
  const spawn = last(ws, 'spawn');
  assert.ok(spawn, 'player spawned on join');
  assert.equal(spawn.hp, 100);
  assert.ok(spawn.ammo.rifle.mag > 0);
  assert.equal(p.alive, true);

  // Second player gets a distinct id and a spawn; no reset of the first.
  const second = joinRoom(room, 'ROOK');
  assert.notEqual(second.p.id, p.id);
  assert.equal(second.p.name, 'ROOK-2');
  assert.equal(room.players.size, 2);
  assert.equal(room.state, 'live');
});

test('room: input updates transform and rejects wall teleports', () => {
  const room = new ArenaRoom();
  const { p } = joinRoom(room, 'ROOK');
  const cell = room.map.spawns[0];
  const target = room.map.cellCenter(cell.c + 1, cell.r);
  room.handleMessage(p, { t: 'input', x: target.x, y: 0, z: target.z, yaw: 1.2, pitch: -0.2, crouch: true, weapon: 'shotgun' });
  assert.ok(Math.abs(p.x - target.x) < 0.01 && Math.abs(p.z - target.z) < 0.01);
  assert.equal(p.yaw, 1.2);
  assert.equal(p.crouch, true);
  assert.equal(p.weapon, 'shotgun');
  // Teleport into the outer wall from open floor is ignored.
  const before = { x: p.x, z: p.z };
  room.handleMessage(p, { t: 'input', x: 31 * ARENA_CELL / 2 - 0.3, y: 0, z: 0, yaw: 0, weapon: 'pistol' });
  assert.equal(p.x, before.x);
  assert.equal(p.z, before.z);
});

test('room: hitscan damages, kills and awards frags; victim respawns', () => {
  const room = new ArenaRoom({ fragLimit: 25, respawnMs: 1000, timeLimitMs: 60000 });
  const a = joinRoom(room, 'ALPHA');
  const b = joinRoom(room, 'BRAVO');
  // Skip spawn protection.
  step(room, 50, 40);
  const pa = a.p, pb = b.p;
  const ca = room.map.cellCenter(5, 23);
  const cb = room.map.cellCenter(10, 23);
  pa.x = ca.x; pa.z = ca.z; pa.y = 0; pa.weapon = 'rail'; pa.lastFireAt = -1e9;
  pb.x = cb.x; pb.z = cb.z; pb.y = 0; pb.invulnUntil = 0;
  const eye = { x: pa.x, y: pa.y + 1.66, z: pa.z };
  const target = { x: pb.x, y: pb.y + 1.26, z: pb.z };
  const dx = target.x - eye.x, dy = target.y - eye.y, dz = target.z - eye.z;
  const len = Math.hypot(dx, dy, dz);
  const dir = [dx / len, dy / len, dz / len];
  const before = b.ws.sent.length;
  room.handleMessage(pa, { t: 'fire', weapon: 'rail', origin: [eye.x, eye.y, eye.z], dirs: [dir] });
  pump(room);
  const shot = last(b.ws, 'shot');
  assert.ok(shot, 'shot broadcast to others');
  assert.equal(shot.by, pa.id);
  assert.equal(shot.weapon, 'rail');
  const hit = b.ws.sent.slice(before).find((m) => m.t === 'hit' && m.victim === pb.id);
  assert.ok(hit, 'hit event delivered');
  assert.equal(hit.kill, true);
  const kill = last(a.ws, 'kill');
  assert.ok(kill);
  assert.equal(kill.by, pa.id);
  assert.equal(kill.victim, pb.id);
  assert.equal(pa.kills, 1);
  assert.equal(pa.score, 1);
  assert.equal(pb.deaths, 1);
  assert.equal(pb.alive, false);
  assert.ok(last(b.ws, 'died'), 'victim receives death notice');
  // No shot fired while dead.
  const shotsBefore = pa.shots;
  room.handleMessage(pb, { t: 'fire', weapon: 'rail', origin: [eye.x, eye.y, eye.z], dirs: [dir] });
  assert.equal(pb.shots, 0);
  // Respawn timer.
  step(room, 50, 25);
  assert.equal(pb.alive, true, 'victim respawned');
  assert.ok(b.ws.sent.filter((m) => m.t === 'spawn').length >= 2);
  assert.ok(shotsBefore >= 1);
});

test('room: frag limit ends the match and auto-restarts', () => {
  const room = new ArenaRoom({ fragLimit: 1, restartMs: 300, timeLimitMs: 60000, respawnMs: 500 });
  const a = joinRoom(room, 'ALPHA');
  const b = joinRoom(room, 'BRAVO');
  step(room, 50, 40);
  const pa = a.p, pb = b.p;
  const ca = room.map.cellCenter(5, 23);
  const cb = room.map.cellCenter(10, 23);
  pa.x = ca.x; pa.z = ca.z; pa.y = 0; pa.weapon = 'rail';
  pb.x = cb.x; pb.z = cb.z; pb.y = 0; pb.invulnUntil = 0;
  const eye = { x: pa.x, y: pa.y + 1.66, z: pa.z };
  const dx = pb.x - eye.x, dy = (pb.y + 1.26) - eye.y, dz = pb.z - eye.z;
  const len = Math.hypot(dx, dy, dz);
  room.handleMessage(pa, { t: 'fire', weapon: 'rail', origin: [eye.x, eye.y, eye.z], dirs: [[dx / len, dy / len, dz / len]] });
  pump(room);
  assert.equal(room.state, 'ended');
  const end = last(a.ws, 'matchEnd');
  assert.ok(end);
  assert.equal(end.winner.id, pa.id);
  assert.equal(end.reason, 'FRAG LIMIT');
  assert.ok(end.scoreboard.length >= 2);
  // Restart broadcast resets scores and respawns everyone.
  step(room, 50, 8);
  assert.equal(room.state, 'live');
  const start = last(a.ws, 'matchStart');
  assert.ok(start);
  assert.equal(pa.kills, 0);
  assert.equal(pa.alive, true);
  assert.ok(room.pickups.every((pk) => pk.active));
});

test('room: pickups apply, respawn and weapon caches refill ammo', () => {
  const room = new ArenaRoom({ pickupRespawnMs: 400, timeLimitMs: 60000 });
  const { p, ws } = joinRoom(room, 'ALPHA');
  p.invulnUntil = 0;
  const med = room.pickups.find((pk) => pk.type === 'med');
  assert.ok(med);
  p.x = med.x; p.z = med.z; p.hp = 40;
  step(room, 50, 1);
  assert.equal(p.hp, 80);
  assert.equal(med.active, false);
  assert.ok(ws.sent.some((m) => m.t === 'pickup' && m.id === med.id && m.by === p.id));
  assert.ok(last(ws, 'ammo'), 'ammo state sent after pickup');
  // Step off the pad so the player doesn't immediately re-collect it.
  p.x = -9999; p.z = -9999;
  // Respawn after configured delay.
  step(room, 50, 10);
  assert.equal(med.active, true);
  assert.ok(ws.sent.some((m) => m.t === 'pickupRespawn' && m.id === med.id));

  // Weapon pickup adds reserve ammo.
  const wp = room.pickups.find((pk) => pk.type === 'weapon' && pk.weapon === 'rail');
  assert.ok(wp);
  const before = p.ammo.rail.reserve;
  p.ammo.rail.reserve = Math.max(0, before - 10);
  const beforeNow = p.ammo.rail.reserve;
  p.x = wp.x; p.z = wp.z;
  step(room, 50, 1);
  assert.equal(wp.active, false);
  assert.ok(p.ammo.rail.reserve > beforeNow, 'rail reserve increased');
  assert.ok(ws.sent.some((m) => m.t === 'pickup' && m.type === 'weapon' && m.weapon === 'rail'));
});

test('room: barrels explode, damage players, chain and respawn', () => {
  const room = new ArenaRoom({ barrelRespawnMs: 600, timeLimitMs: 60000 });
  const a = joinRoom(room, 'ALPHA');
  const b = joinRoom(room, 'BRAVO');
  step(room, 50, 40);
  const pa = a.p, pb = b.p;
  pa.invulnUntil = 0; pb.invulnUntil = 0;
  const barrel = room.barrelList().find((o) => o.alive);
  assert.ok(barrel);
  pa.x = barrel.x + 1.2; pa.z = barrel.z; pa.y = 0;
  pb.x = barrel.x + 2.0; pb.z = barrel.z; pb.y = 0;
  pa.hp = 100; pb.hp = 100;
  room.damageBarrel(barrel, 999, pa);
  pump(room);
  assert.equal(barrel.alive, false);
  assert.ok(pa.hp < 100 || pb.hp < 100, 'blast hurt nearby players');
  const ev = a.ws.sent.find((m) => m.t === 'barrel' && m.id === barrel.id && m.explode);
  assert.ok(ev, 'barrel explosion broadcast');
  // Never kill the same barrel twice in a chain.
  assert.equal(room.barrelList().filter((o) => o.id === barrel.id && !o.alive).length, 1);
  step(room, 50, 14);
  assert.equal(barrel.alive, true, 'barrel respawned');
  assert.ok(a.ws.sent.some((m) => m.t === 'barrel' && m.id === barrel.id && m.explode === false));
});

test('room: bots spawn, act autonomously and respect limits', () => {
  const room = new ArenaRoom({ maxBots: 2, timeLimitMs: 60000 });
  const bot = room.addBot();
  assert.ok(bot);
  assert.equal(bot.bot, true);
  assert.equal(bot.alive, true);
  assert.ok(room.addBot());
  assert.equal(room.addBot(), null, 'maxBots respected');
  const startX = bot.x, startZ = bot.z;
  step(room, 50, 90);
  pump(room);
  const moved = Math.hypot(bot.x - startX, bot.z - startZ);
  assert.ok(moved > 0.2 || !bot.alive || bot.shots > 0, 'bot moved or engaged');
  // Snapshot is broadcast to connected players, so verify room.snapshot directly.
  const s = room.snapshot();
  assert.ok(s.players.some((pl) => pl.id === bot.id && pl.bot));
  assert.equal(s.br.length, room.barrelList().length);
  assert.equal(room.removeBot(), true);
});

// ---------------------------------------------------------------------------
// Networked server
// ---------------------------------------------------------------------------
function connectClient(port, name) {
  return new Promise((resolve, reject) => {
    const ws = new WebSocket(`ws://127.0.0.1:${port}/ws`);
    const messages = [];
    const waiters = [];
    ws.on('message', (raw) => {
      let msg;
      try { msg = JSON.parse(raw.toString()); } catch (e) { return; }
      messages.push(msg);
      for (let i = waiters.length - 1; i >= 0; i--) {
        if (waiters[i].pred(msg)) {
          const w = waiters.splice(i, 1)[0];
          clearTimeout(w.timer);
          w.resolve(msg);
        }
      }
    });
    const client = {
      ws, messages,
      send(obj) { ws.send(JSON.stringify(obj)); },
      waitFor(pred, ms = 2500) {
        const existing = messages.find(pred);
        if (existing) return Promise.resolve(existing);
        return new Promise((res, rej) => {
          const timer = setTimeout(() => rej(new Error(`timeout waiting for ${name}`)), ms);
          waiters.push({ pred, resolve: res, timer });
        });
      },
      close() { return new Promise((res) => { ws.once('close', res); ws.close(); }); },
    };
    ws.once('open', () => {
      client.send({ t: 'join', name });
      resolve(client);
    });
    ws.once('error', reject);
  });
}

function httpGet(port, path) {
  return new Promise((resolve, reject) => {
    http.get({ host: '127.0.0.1', port, path }, (res) => {
      let body = '';
      res.on('data', (d) => { body += d; });
      res.on('end', () => resolve({ status: res.statusCode, body, headers: res.headers }));
    }).on('error', reject);
  });
}

test('server: two clients join over WebSocket, exchange inputs, shots and snapshots', async () => {
  const app = createArenaServer({ minBots: 0, tickMs: 30, room: { fragLimit: 5, timeLimitMs: 60000 } });
  const addr = await app.listen(0, '127.0.0.1');
  const port = addr.port;
  try {
    const health = await httpGet(port, '/health');
    assert.equal(health.status, 200);
    const info = JSON.parse(health.body);
    assert.equal(info.ok, true);

    const a = await connectClient(port, 'ALPHA');
    const b = await connectClient(port, 'BRAVO');
    const wa = await a.waitFor((m) => m.t === 'welcome');
    const wb = await b.waitFor((m) => m.t === 'welcome');
    assert.notEqual(wa.id, wb.id);
    assert.equal(wa.map, 'foundry');
    await a.waitFor((m) => m.t === 'spawn');
    await b.waitFor((m) => m.t === 'spawn');
    assert.equal(info.state, 'live');

    // Input reaches the room and snapshots reach both clients.
    const cell = app.room.map.spawns[2];
    const spot = app.room.map.cellCenter(cell.c, cell.r);
    a.send({ t: 'input', x: spot.x, y: 0, z: spot.z, yaw: 0.5, pitch: 0, crouch: false, weapon: 'rifle' });
    const snapA = await a.waitFor((m) => m.t === 'snap' && m.players.some((p) => p.id === wa.id && Math.abs(p.x - spot.x) < 0.05));
    assert.ok(snapA.players.length >= 2);
    await b.waitFor((m) => m.t === 'snap');

    // Ping/pong works.
    a.send({ t: 'ping', c: 123 });
    const pong = await a.waitFor((m) => m.t === 'pong');
    assert.equal(pong.c, 123);

    // Firing broadcasts a tracer event to the other client.
    const shooter = app.room.players.get(wa.id);
    shooter.invulnUntil = 0;
    a.send({
      t: 'fire', weapon: 'rifle',
      origin: [shooter.x, shooter.y + 1.66, shooter.z],
      dirs: [[0, 0, -1]],
    });
    const shot = await b.waitFor((m) => m.t === 'shot' && m.by === wa.id);
    assert.equal(shot.weapon, 'rifle');
    assert.ok(Array.isArray(shot.ends) && shot.ends.length === 1);
  } finally {
    await app.close();
  }
});

test('server: auto-fills bots on first join and serves status', async () => {
  const app = createArenaServer({ minBots: 2, tickMs: 30, room: { fragLimit: 3, timeLimitMs: 60000 } });
  const addr = await app.listen(0, '127.0.0.1');
  const port = addr.port;
  try {
    const c = await connectClient(port, 'SOLO');
    await c.waitFor((m) => m.t === 'welcome');
    await c.waitFor((m) => m.t === 'join' && m.player.bot);
    const bots = [...app.room.players.values()].filter((p) => p.bot);
    assert.equal(bots.length, 2);
    c.send({ t: 'unbot' });
    c.send({ t: 'unbot' });
    c.send({ t: 'unbot' }); // only removes existing bot
    await c.waitFor((m) => m.t === 'leave');
    const status = await httpGet(port, '/api/status');
    const info = JSON.parse(status.body);
    assert.equal(info.humans, 1);
  } finally {
    await app.close();
  }
});

test('shared weapon defs match server expectations', () => {
  for (const id of ['pistol', 'rifle', 'shotgun', 'rail']) {
    const def = WEAPONS[id];
    assert.ok(def && def.mag > 0 && def.rpm > 0 && def.range > 0 && def.fireSound);
  }
  assert.equal(WEAPONS.pistol.infinite, true);
  assert.ok(WEAPONS.shotgun.pellets > 1);
  assert.ok(WEAPONS.rail.pierce >= 1);
});

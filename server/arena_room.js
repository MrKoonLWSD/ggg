// Authoritative arena room: match state, hitscan combat, pickups and bots.
// Pure logic with no network dependencies so it can be unit-tested directly.
import { ARENA_LEVELS, CELL } from '../src/levels.js';
import { WEAPONS, WEAPON_ORDER } from '../src/shared/weapon-defs.js';
import { createArenaLayout, BARREL_RESPAWN } from '../src/shared/arena-map.js';
import { ServerMap, raySphere } from './map.js';

const BOT_NAMES = ['KAI-07', 'TSUBAKI', 'YUREI', 'HACHI', 'KARASU', 'ONI-3', 'SUZUME', 'RAIJIN'];
const PLAYER_COLORS = [0x35f2ff, 0xff2f8e, 0xffd166, 0x8b5cff, 0x59d98c, 0xff8a3d, 0x7af7ff, 0xff5c7a];

const clamp = (v, a, b) => Math.max(a, Math.min(b, v));
const round2 = (v) => Math.round(v * 100) / 100;
const round3 = (v) => Math.round(v * 1000) / 1000;

function makeAmmo() {
  const ammo = {};
  for (const id of WEAPON_ORDER) {
    const def = WEAPONS[id];
    ammo[id] = {
      mag: def.mag,
      reserve: def.infinite ? 0 : Math.min(def.maxReserve, def.startReserve * 3),
    };
  }
  return ammo;
}

function sanitizeName(raw) {
  let s = String(raw == null ? '' : raw).replace(/[\u0000-\u001f<>]/g, '').trim();
  if (!s) s = 'ROOK';
  if (s.length > 14) s = s.slice(0, 14);
  return s;
}

function forwardOf(yaw, pitch) {
  const cp = Math.cos(pitch), sp = Math.sin(pitch);
  const cy = Math.cos(yaw), sy = Math.sin(yaw);
  return { x: -sy * cp, y: sp, z: -cy * cp };
}

function norm3(x, y, z) {
  const l = Math.hypot(x, y, z);
  if (!(l > 1e-6)) return null;
  return { x: x / l, y: y / l, z: z / l };
}

export class ArenaRoom {
  constructor(opts = {}) {
    this.mapId = opts.mapId || 'foundry';
    this.level = ARENA_LEVELS[this.mapId] || ARENA_LEVELS.foundry || ARENA_LEVELS.dojo;
    this.layout = createArenaLayout(this.level);
    this.map = new ServerMap(this.layout);
    this.config = {
      fragLimit: opts.fragLimit ?? 25,
      timeLimitMs: opts.timeLimitMs ?? 5 * 60 * 1000,
      respawnMs: opts.respawnMs ?? 3500,
      // 0 = use the per-pickup respawn times from shared/arena-map.js
      pickupRespawnMs: opts.pickupRespawnMs ?? 0,
      barrelRespawnMs: opts.barrelRespawnMs ?? BARREL_RESPAWN * 1000,
      maxPlayers: opts.maxPlayers ?? 8,
      maxBots: opts.maxBots ?? 4,
      restartMs: opts.restartMs ?? 10000,
    };
    this.clock = 0;
    this.players = new Map();
    this.nextId = 1;
    this.bots = [];
    this.pickups = this.layout.pickups.map((pk) => ({
      id: pk.id, type: pk.type, weapon: pk.weapon || null,
      x: pk.x, z: pk.z, c: pk.c, r: pk.r,
      respawnMs: (pk.respawn || 15) * 1000,
      active: true, respawnAt: 0,
    }));
    this.state = 'live';
    this.matchEndsAt = this.config.timeLimitMs;
    this.restartAt = 0;
    this.winner = null;
    this.endReason = null;
    this.snapAcc = 0;
    this._msgQueue = [];
  }

  // -------------------------------------------------------------------------
  // Connections
  // -------------------------------------------------------------------------
  attach(ws) {
    const p = {
      id: `p${this.nextId++}`, name: '', bot: false, ws,
      color: 0,
      x: 0, y: 0, z: 0, yaw: 0, pitch: 0, crouch: false, onGround: true, weapon: 'rifle',
      hp: 100, armor: 0, alive: false, respawnAt: 0, invulnUntil: 0,
      score: 0, kills: 0, deaths: 0, shots: 0, hits: 0,
      ammo: makeAmmo(), lastFireAt: -1e9, lastReloadAt: -1e9, lastInputAt: 0,
      joinedAt: this.clock, botState: null,
    };
    return p;
  }

  handleOpen(ws) {
    const p = this.attach(ws);
    ws._arenaPlayer = p;
    return p;
  }

  pickupInfo(pk) {
    return {
      id: pk.id, type: pk.type, weapon: pk.weapon || null,
      x: round2(pk.x), z: round2(pk.z), active: !!pk.active,
    };
  }

  barrelList() {
    return this.map.obstacles.filter((o) => o.kind === 'barrel');
  }

  barrelStates() {
    return this.barrelList().map((o) => ({ id: o.id, x: round2(o.x), z: round2(o.z), alive: !!o.alive }));
  }

  handleJoin(p, msg) {
    if (this.players.has(p.id)) return;
    if (this.players.size >= this.config.maxPlayers) {
      this.send(p, { t: 'error', msg: 'SERVER FULL' });
      try { p.ws.close(4001, 'full'); } catch (e) { /* ignore */ }
      return;
    }
    const hadHumans = [...this.players.values()].some((q) => !q.bot);
    const base = sanitizeName(msg && msg.name);
    let name = base, n = 2;
    const taken = new Set([...this.players.values()].map((q) => q.name));
    while (taken.has(name)) name = `${base.slice(0, 11)}-${n++}`;
    p.name = name;
    p.color = PLAYER_COLORS[(this.nextId - 2) % PLAYER_COLORS.length];
    this.players.set(p.id, p);
    // Fresh match whenever the first human arrives into an empty room (or a
    // room that only had bots running around in it).
    if (!hadHumans) {
      this._resetMatchState();
      for (const q of this.players.values()) if (q !== p && q.bot) this.spawnPlayer(q);
    }
    this.send(p, {
      t: 'welcome',
      id: p.id, name: p.name, color: p.color,
      map: this.mapId,
      config: { ...this.config },
      state: this.state,
      match: this.matchInfo(),
      players: [...this.players.values()].map((q) => this.publicPlayer(q)),
      pickups: this.pickups.map((q) => this.pickupInfo(q)),
      barrels: this.barrelStates(),
      scoreboard: this.scoreboard(),
    });
    this.broadcast({ t: 'join', player: this.publicPlayer(p) }, p);
    if (this.state === 'ended') {
      this.send(p, {
        t: 'matchEnd', winner: this.winner, reason: this.endReason || 'MATCH OVER',
        scoreboard: this.scoreboard(),
        restartIn: Math.max(0, Math.round((this.restartAt - this.clock) / 100) / 10),
      });
    } else if (this.state === 'live') {
      this.spawnPlayer(p);
    }
  }

  handleClose(p) {
    if (!p || !this.players.has(p.id)) return;
    this.players.delete(p.id);
    if (p.bot) this.bots = this.bots.filter((b) => b !== p);
    this.broadcast({ t: 'leave', id: p.id, name: p.name });
  }

  // -------------------------------------------------------------------------
  // Bots
  // -------------------------------------------------------------------------
  addBot() {
    const botCount = [...this.players.values()].filter((p) => p.bot).length;
    if (botCount >= this.config.maxBots) return null;
    if (this.players.size >= this.config.maxPlayers) return null;
    const taken = new Set([...this.players.values()].map((q) => q.name));
    let name = BOT_NAMES.find((n) => !taken.has(n));
    if (!name) {
      let i = 2;
      while (taken.has(`BOT-${i}`)) i++;
      name = `BOT-${i}`;
    }
    const p = this.attach(null);
    p.bot = true;
    p.name = name;
    p.color = PLAYER_COLORS[(this.nextId - 2) % PLAYER_COLORS.length];
    p.botState = {
      targetId: null, nextThinkAt: 0, nextFireAt: 0, reactionUntil: 0,
      path: [], pathIdx: 0, repathAt: 0, roamGoal: null,
      strafeDir: Math.random() < 0.5 ? -1 : 1, strafeUntil: 0,
      skill: 0.72 + Math.random() * 0.22, reloadUntil: 0,
    };
    this.players.set(p.id, p);
    this.bots.push(p);
    this.broadcast({ t: 'join', player: this.publicPlayer(p) });
    if (this.state === 'live') this.spawnPlayer(p);
    return p;
  }

  removeBot() {
    const bot = this.bots[this.bots.length - 1];
    if (!bot) return false;
    this.handleClose(bot);
    return true;
  }

  // -------------------------------------------------------------------------
  // Messaging
  // -------------------------------------------------------------------------
  send(p, obj) {
    if (!p || !p.ws) return;
    this._msgQueue.push({ ws: p.ws, data: JSON.stringify(obj) });
  }

  broadcast(obj, except = null) {
    const data = JSON.stringify(obj);
    for (const p of this.players.values()) {
      if (p === except || !p.ws) continue;
      this._msgQueue.push({ ws: p.ws, data });
    }
  }

  // Server drains this queue after each tick / message batch.
  drainMessages() {
    const out = this._msgQueue;
    this._msgQueue = [];
    return out;
  }

  // -------------------------------------------------------------------------
  // Incoming messages
  // -------------------------------------------------------------------------
  handleMessage(p, msg) {
    if (!p || !msg || typeof msg !== 'object') return;
    switch (msg.t) {
      case 'join': this.handleJoin(p, msg); break;
      case 'input': this.onInput(p, msg); break;
      case 'fire': this.onFire(p, msg); break;
      case 'reload': this.onReload(p, msg); break;
      case 'bot': this.addBot(); break;
      case 'unbot': this.removeBot(); break;
      case 'ping': this.send(p, { t: 'pong', c: msg.c }); break;
      case 'leave': this.handleClose(p); break;
      default: break;
    }
  }

  onInput(p, msg) {
    if (!this.players.has(p.id)) return;
    const x = +msg.x, y = +msg.y, z = +msg.z;
    if (!Number.isFinite(x) || !Number.isFinite(z) || !Number.isFinite(y)) return;
    const limX = (this.map.W * CELL) / 2 - 0.6;
    const limZ = (this.map.H * CELL) / 2 - 0.6;
    const nx = clamp(x, -limX, limX), nz = clamp(z, -limZ, limZ), ny = clamp(y, 0, 8);
    // Reject teleports into solid geometry while allowing normal sliding.
    if (p.alive && this.map.collidesCircle(nx, nz, 0.12) && !this.map.collidesCircle(p.x, p.z, 0.12)) return;
    p.x = nx; p.y = ny; p.z = nz;
    p.yaw = Number.isFinite(+msg.yaw) ? +msg.yaw : p.yaw;
    p.pitch = Number.isFinite(+msg.pitch) ? clamp(+msg.pitch, -1.5, 1.5) : p.pitch;
    p.crouch = !!msg.crouch;
    p.onGround = msg.onGround !== false;
    if (typeof msg.weapon === 'string' && WEAPONS[msg.weapon]) p.weapon = msg.weapon;
    p.lastInputAt = this.clock;
  }

  onReload(p, msg) {
    if (this.state !== 'live' || !p.alive) return;
    const wid = WEAPONS[msg.weapon] ? msg.weapon : p.weapon;
    const def = WEAPONS[wid];
    const ammo = p.ammo[wid];
    if (!def || !ammo) return;
    p.weapon = wid;
    const need = def.mag - ammo.mag;
    if (need <= 0) return;
    if (def.infinite) ammo.mag = def.mag;
    else {
      const take = Math.min(need, ammo.reserve);
      ammo.mag += take;
      ammo.reserve -= take;
    }
    p.lastReloadAt = this.clock;
    this.sendAmmo(p);
  }

  sendAmmo(p) {
    if (!p || p.bot) return;
    this.send(p, { t: 'ammo', weapon: p.weapon, ammo: p.ammo });
  }

  onFire(p, msg) {
    if (this.state !== 'live' || !p.alive) return;
    const wid = WEAPONS[msg.weapon] && p.ammo[msg.weapon] ? msg.weapon : p.weapon;
    const def = WEAPONS[wid];
    if (!def) return;
    const now = this.clock;
    const minInterval = (60000 / def.rpm) * 0.8;
    if (now - p.lastFireAt < minInterval) return;
    const ammo = p.ammo[wid];
    if (ammo.mag <= 0) {
      if (def.infinite) ammo.mag = def.mag;
      else { this.sendAmmo(p); return; }
    }
    const eye = {
      x: p.x,
      y: p.y + (p.crouch ? 1.12 : 1.66),
      z: p.z,
    };
    let origin = eye;
    const rawOrigin = msg.origin;
    if (Array.isArray(rawOrigin) && rawOrigin.length >= 3 &&
        Number.isFinite(+rawOrigin[0]) && Number.isFinite(+rawOrigin[1]) && Number.isFinite(+rawOrigin[2])) {
      origin = { x: +rawOrigin[0], y: +rawOrigin[1], z: +rawOrigin[2] };
    } else if (rawOrigin && typeof rawOrigin === 'object' &&
        Number.isFinite(+rawOrigin.x) && Number.isFinite(+rawOrigin.y) && Number.isFinite(+rawOrigin.z)) {
      origin = { x: +rawOrigin.x, y: +rawOrigin.y, z: +rawOrigin.z };
    }
    // Keep the claimed origin near the authoritative player position.
    if (Math.hypot(origin.x - eye.x, origin.z - eye.z) > 1.2 || Math.abs(origin.y - eye.y) > 1.0) origin = eye;

    const rawDirs = Array.isArray(msg.dirs) ? msg.dirs.slice(0, 12) : [];
    const dirs = [];
    for (const d of rawDirs) {
      if (!d || !Number.isFinite(+d[0]) || !Number.isFinite(+d[1]) || !Number.isFinite(+d[2])) continue;
      const n = norm3(+d[0], +d[1], +d[2]);
      if (n) dirs.push(n);
    }
    if (!dirs.length) {
      const f = forwardOf(p.yaw, p.pitch);
      dirs.push(f);
    }
    p.lastFireAt = now;
    if (!def.infinite) ammo.mag = Math.max(0, ammo.mag - 1);
    p.weapon = wid;
    p.shots++;
    this.resolveShot(p, wid, origin, dirs);
    this.sendAmmo(p);
  }

  // -------------------------------------------------------------------------
  // Hitscan resolution
  // -------------------------------------------------------------------------
  resolveShot(shooter, weapon, origin, dirs) {
    const def = WEAPONS[weapon];
    const ends = [];
    let anyHit = false, anyHead = false, anyKill = false;
    for (const dir of dirs) {
      const hl = Math.hypot(dir.x, dir.z) || 1e-4;
      const maxS = def.range * Math.max(hl, 0.3);
      const wHit = this.map.raycast(origin.x, origin.z, dir.x / hl, dir.z / hl, maxS);
      let bestS = wHit.dist;
      let bestVictim = null, bestMult = 1, bestHead = false;
      const pierced = new Set();
      for (const other of this.players.values()) {
        if (other === shooter || !other.alive || pierced.has(other)) continue;
        const spheres = this.hitSpheres(other);
        for (const sp of spheres) {
          const t = raySphere(origin, dir, sp, sp.r);
          if (t > 0) {
            const s = t * hl;
            if (s < bestS) { bestS = s; bestVictim = other; bestMult = sp.mult; bestHead = sp.name === 'head'; }
          }
        }
      }
      // rail pierce: loop to find additional victims behind the first
      const hits = [];
      if (bestVictim) hits.push({ victim: bestVictim, mult: bestMult, head: bestHead });
      if (bestVictim && def.pierce) {
        let guard = 0;
        while (guard++ < def.pierce - 1) {
          const last = hits[hits.length - 1];
          for (const h of hits) pierced.add(h.victim);
          let next = null, nextS = bestS + 0.05, nextMult = 1, nextHead = false;
          for (const other of this.players.values()) {
            if (other === shooter || !other.alive || pierced.has(other)) continue;
            for (const sp of this.hitSpheres(other)) {
              const t = raySphere(origin, dir, sp, sp.r);
              if (t > 0) {
                const s = t * hl;
                if (s > bestS + 0.05 && s < Math.min(wHit.dist, bestS + 40) && s < nextS + 1e-6) {
                  next = other; nextS = s; nextMult = sp.mult; nextHead = sp.name === 'head';
                }
              }
            }
          }
          if (!next) break;
          bestS = nextS;
          hits.push({ victim: next, mult: nextMult, head: nextHead });
          if (!last) break;
        }
      }
      const point = {
        x: origin.x + dir.x * (bestS / hl),
        y: origin.y + dir.y * (bestS / hl),
        z: origin.z + dir.z * (bestS / hl),
      };
      ends.push([round2(point.x), round2(point.y), round2(point.z)]);
      if (!hits.length && wHit.kind === 'barrel' && wHit.obstacle && wHit.obstacle.alive) {
        this.damageBarrel(wHit.obstacle, def.damage * (weapon === 'shotgun' ? 0.45 : 1), shooter);
      }
      for (const h of hits) {
        let dmg = def.damage * h.mult;
        if (weapon === 'shotgun') dmg *= clamp(1.12 - (bestS / def.range) * 0.7, 0.35, 1);
        if (shooter.bot) dmg *= 0.8;
        const result = this.applyDamage(shooter, h.victim, dmg, { head: h.head, weapon, point });
        if (result.hit) anyHit = true;
        if (result.killed) anyKill = true;
        if (result.head) anyHead = true;
      }
    }
    if (shooter.hits !== undefined && anyHit) shooter.hits++;
    this.broadcast({
      t: 'shot', by: shooter.id, weapon, origin: [round2(origin.x), round2(origin.y), round2(origin.z)], ends,
    }, shooter);
    return { hit: anyHit, head: anyHead, kill: anyKill };
  }

  hitSpheres(p) {
    const crouch = p.crouch ? 0.55 : 0;
    return [
      { name: 'head', x: p.x, y: p.y + 1.86 - crouch, z: p.z, r: 0.31, mult: 2.0 },
      { name: 'body', x: p.x, y: p.y + 1.26 - crouch * 0.7, z: p.z, r: 0.45, mult: 1.0 },
      { name: 'legs', x: p.x, y: p.y + 0.55, z: p.z, r: 0.4, mult: 0.78 },
    ];
  }

  applyDamage(shooter, victim, amount, info) {
    if (this.state !== 'live' || !victim.alive) return { hit: false };
    if (victim.invulnUntil > this.clock) return { hit: false };
    let dmg = Math.max(0, amount);
    if (victim.armor > 0) {
      const absorbed = Math.min(victim.armor, dmg * 0.6);
      victim.armor -= absorbed;
      dmg -= absorbed;
    }
    victim.hp -= dmg;
    const point = info.point ? [round2(info.point.x), round2(info.point.y), round2(info.point.z)] : null;
    let killed = false;
    if (victim.hp <= 0) {
      victim.hp = 0;
      killed = true;
    }
    this.broadcast({
      t: 'hit', by: shooter ? shooter.id : null, victim: victim.id, dmg: Math.round(amount), hp: round2(victim.hp), armor: round2(victim.armor),
      head: !!info.head, weapon: info.weapon, point, kill: killed,
    });
    if (killed) this.killPlayer(shooter, victim, info);
    return { hit: true, killed, head: !!info.head };
  }

  killPlayer(shooter, victim, info) {
    if (!victim.alive) return;
    victim.alive = false;
    victim.deaths++;
    victim.respawnAt = this.clock + this.config.respawnMs;
    if (shooter && shooter !== victim) {
      shooter.kills++;
      shooter.score = shooter.kills;
    }
    const point = info.point ? [round2(info.point.x), round2(info.point.y), round2(info.point.z)] : [round2(victim.x), 1.2, round2(victim.z)];
    this.broadcast({
      t: 'kill', by: shooter ? shooter.id : null, byName: shooter ? shooter.name : 'WORLD',
      victim: victim.id, victimName: victim.name, weapon: info.weapon, head: !!info.head,
      point, score: shooter ? shooter.score : 0, reason: 'frag',
    });
    if (victim.ws) {
      this.send(victim, {
        t: 'died', by: shooter ? shooter.id : null, byName: shooter ? shooter.name : 'WORLD',
        weapon: info.weapon, head: !!info.head, respawnMs: this.config.respawnMs,
      });
    }
    if (this.state === 'live' && shooter && shooter !== victim && shooter.kills >= this.config.fragLimit) {
      this.endMatch(shooter, 'FRAG LIMIT');
    }
  }

  // -------------------------------------------------------------------------
  // Destructible barrels
  // -------------------------------------------------------------------------
  damageBarrel(ob, amount, attacker) {
    if (!ob || ob.kind !== 'barrel' || !ob.alive) return;
    ob.hp -= Math.max(0, amount);
    if (ob.hp <= 0) this.explodeBarrel(ob, attacker);
  }

  explodeBarrel(ob, attacker) {
    if (!ob.alive) return;
    ob.alive = false;
    ob.hp = 0;
    ob.respawnAt = this.clock + this.config.barrelRespawnMs;
    this.broadcast({ t: 'barrel', id: ob.id, x: round2(ob.x), z: round2(ob.z), explode: true, by: attacker ? attacker.id : null });
    // Collect chain victims before damaging so recursion can't loop.
    const chain = [];
    for (const other of this.barrelList()) {
      if (other === ob || !other.alive) continue;
      const d = Math.hypot(other.x - ob.x, other.z - ob.z);
      if (d < 5.0) chain.push(other);
    }
    for (const p of [...this.players.values()]) {
      if (!p.alive) continue;
      const d = Math.hypot(p.x - ob.x, p.z - ob.z);
      if (d < 6.4) {
        const dmg = 175 * (1 - d / 8.2);
        this.applyDamage(attacker, p, dmg, { head: false, weapon: 'barrel', point: { x: p.x, y: 1.2, z: p.z } });
      }
    }
    for (const other of chain) {
      if (other.alive) this.explodeBarrel(other, attacker);
    }
  }

  updateBarrels() {
    for (const ob of this.barrelList()) {
      if (ob.alive) continue;
      if (ob.respawnAt && this.clock >= ob.respawnAt) {
        ob.alive = true;
        ob.hp = ob.maxHp;
        ob.respawnAt = 0;
        this.broadcast({ t: 'barrel', id: ob.id, x: round2(ob.x), z: round2(ob.z), explode: false });
      }
    }
  }

  // -------------------------------------------------------------------------
  // Spawning / match flow
  // -------------------------------------------------------------------------
  pickSpawn(p) {
    const spawns = this.map.spawns;
    if (!spawns.length) return { x: 0, z: 0 };
    const enemies = [...this.players.values()].filter((q) => q !== p && q.alive);
    let best = [], bestScore = -Infinity;
    for (const s of spawns) {
      let minD = 999;
      for (const e of enemies) minD = Math.min(minD, Math.hypot(e.x - s.x, e.z - s.z));
      const score = minD + Math.random() * 8;
      if (score > bestScore + 0.01) { bestScore = score; best = [s]; }
      else if (Math.abs(score - bestScore) <= 0.01) best.push(s);
    }
    const s = best[Math.floor(Math.random() * best.length)];
    return s;
  }

  spawnPlayer(p) {
    const s = this.pickSpawn(p);
    p.x = s.x; p.z = s.z; p.y = 0;
    p.yaw = Math.atan2(-(0 - s.x), -(0 - s.z));
    p.pitch = 0;
    p.crouch = false;
    p.onGround = true;
    p.hp = 100; p.armor = 0;
    p.alive = true;
    p.respawnAt = 0;
    p.invulnUntil = this.clock + 1500;
    p.weapon = p.bot ? (Math.random() < 0.3 ? 'shotgun' : 'rifle') : 'rifle';
    p.ammo = makeAmmo();
    p.lastFireAt = -1e9;
    if (p.bot && p.botState) {
      p.botState.path = []; p.botState.pathIdx = 0; p.botState.repathAt = 0;
      p.botState.targetId = null; p.botState.nextFireAt = this.clock + 600;
      p.botState.reactionUntil = 0; p.botState.reloadUntil = 0;
    }
    if (p.ws) {
      this.send(p, {
        t: 'spawn', x: round2(p.x), y: 0, z: round2(p.z), yaw: round3(p.yaw), pitch: 0,
        hp: p.hp, armor: p.armor, weapon: p.weapon, ammo: p.ammo,
      });
    }
    this.broadcast({ t: 'spawnFx', id: p.id, x: round2(p.x), z: round2(p.z) });
  }

  endMatch(winner, reason) {
    if (this.state !== 'live') return;
    this.state = 'ended';
    this.endReason = reason;
    this.winner = { id: winner.id, name: winner.name, score: winner.kills };
    this.restartAt = this.clock + this.config.restartMs;
    for (const p of this.players.values()) p.alive = false;
    this.broadcast({
      t: 'matchEnd', winner: this.winner, reason,
      scoreboard: this.scoreboard(),
      restartIn: Math.round(this.config.restartMs / 100) / 10,
    });
  }

  _resetMatchState() {
    this.state = 'live';
    this.winner = null;
    this.endReason = null;
    this.restartAt = 0;
    this.matchEndsAt = this.clock + this.config.timeLimitMs;
    for (const pk of this.pickups) { pk.active = true; pk.respawnAt = 0; }
    for (const ob of this.barrelList()) { ob.alive = true; ob.hp = ob.maxHp; ob.respawnAt = 0; }
    for (const p of this.players.values()) {
      p.kills = 0; p.deaths = 0; p.score = 0; p.shots = 0; p.hits = 0;
      p.alive = false; p.respawnAt = 0; p.hp = 100; p.armor = 0;
    }
  }

  startMatch() {
    this._resetMatchState();
    this.broadcast({
      t: 'matchStart', match: this.matchInfo(),
      pickups: this.pickups.map((q) => this.pickupInfo(q)),
      barrels: this.barrelStates(),
    });
    for (const p of this.players.values()) this.spawnPlayer(p);
  }

  // -------------------------------------------------------------------------
  // Tick
  // -------------------------------------------------------------------------
  tick(dtMs = 50) {
    this.clock += dtMs;
    if (this.state === 'ended') {
      if (this.restartAt && this.clock >= this.restartAt) this.startMatch();
    } else {
      // respawns
      for (const p of this.players.values()) {
        if (!p.alive && p.bot && p.respawnAt && this.clock >= p.respawnAt) this.spawnPlayer(p);
        if (!p.alive && !p.bot && p.respawnAt && this.clock >= p.respawnAt) this.spawnPlayer(p);
      }
      // bots
      for (const b of this.bots) if (b.alive) this.updateBot(b, dtMs);
      // barrels + pickups
      this.updateBarrels();
      this.updatePickups();
      // time limit
      if (this.clock >= this.matchEndsAt) {
        const list = [...this.players.values()].sort((a, b) => b.kills - a.kills || a.deaths - b.deaths);
        const top = list[0];
        if (top) this.endMatch(top, 'TIME LIMIT');
        else { this.matchEndsAt = this.clock + 1000; }
      }
    }
    // snapshots at 15 Hz
    this.snapAcc += dtMs;
    if (this.snapAcc >= 66) {
      this.snapAcc = 0;
      this.broadcast(this.snapshot());
    }
    return this.drainMessages();
  }

  updatePickups() {
    const now = this.clock;
    for (const pk of this.pickups) {
      if (!pk.active) {
        if (now >= pk.respawnAt) {
          pk.active = true;
          pk.respawnAt = 0;
          this.broadcast({ t: 'pickupRespawn', id: pk.id });
        }
        continue;
      }
      for (const p of this.players.values()) {
        if (!p.alive) continue;
        const rad = pk.type === 'weapon' ? 1.7 : 1.4;
        if (Math.hypot(p.x - pk.x, p.z - pk.z) > rad) continue;
        if (!this.applyPickup(p, pk)) continue;
        pk.active = false;
        pk.respawnAt = now + (this.config.pickupRespawnMs || pk.respawnMs || 15000);
        this.broadcast({ t: 'pickup', id: pk.id, by: p.id, name: p.name, type: pk.type, weapon: pk.weapon || null });
        if (p.ws) this.sendAmmo(p);
        break;
      }
    }
  }

  applyPickup(p, pk) {
    if (pk.type === 'weapon') {
      const def = WEAPONS[pk.weapon];
      const a = p.ammo[pk.weapon];
      if (!def || !a || def.infinite) return false;
      const add = Math.min(def.maxReserve - a.reserve, def.ammoPerPickup * 3);
      if (add <= 0) return false;
      a.reserve += add;
      return true;
    }
    if (pk.type === 'med') {
      if (p.hp >= 99.5) return false;
      p.hp = Math.min(100, p.hp + 40);
      return true;
    }
    if (pk.type === 'armor') {
      if (p.armor >= 99.5) return false;
      p.armor = Math.min(100, p.armor + 50);
      return true;
    }
    if (pk.type === 'ammo' || pk.type === 'ammoBig') {
      const big = pk.type === 'ammoBig';
      const amounts = { rifle: big ? 75 : 30, shotgun: big ? 18 : 8, rail: big ? 7 : 3 };
      let gained = 0;
      for (const id of ['rifle', 'shotgun', 'rail']) {
        const def = WEAPONS[id];
        const a = p.ammo[id];
        const add = Math.min(def.maxReserve - a.reserve, amounts[id]);
        if (add > 0) { a.reserve += add; gained += add; }
      }
      return gained > 0;
    }
    return false;
  }

  // -------------------------------------------------------------------------
  // Bot AI
  // -------------------------------------------------------------------------
  updateBot(b, dtMs) {
    const bs = b.botState;
    const now = this.clock;
    const dt = dtMs / 1000;
    let def = WEAPONS[b.weapon];
    let ammo = b.ammo[b.weapon];

    // finish reload
    if (bs.reloadUntil && now >= bs.reloadUntil) {
      bs.reloadUntil = 0;
      const need = def.mag - ammo.mag;
      if (need > 0) {
        if (def.infinite) ammo.mag = def.mag;
        else { const take = Math.min(need, ammo.reserve); ammo.mag += take; ammo.reserve -= take; }
      }
      if (!def.infinite && ammo.mag <= 0 && ammo.reserve <= 0) {
        b.weapon = 'pistol';
        def = WEAPONS.pistol;
        ammo = b.ammo.pistol;
      }
    }
    if (ammo.mag <= 0 && !bs.reloadUntil) bs.reloadUntil = now + Math.max(700, def.reload * 1000);

    // choose target
    let target = null, bestD = Infinity;
    for (const q of this.players.values()) {
      if (q === b || !q.alive) continue;
      const d = Math.hypot(q.x - b.x, q.z - b.z);
      if (d < bestD && d < 65) { target = q; bestD = d; }
    }
    let los = false;
    if (target) los = this.map.hasLineOfSight(b.x, b.z, target.x, target.z);
    if (!los) target = null;
    if (target && bs.targetId !== target.id) {
      bs.targetId = target.id;
      bs.reactionUntil = now + 220 + Math.random() * 220;
    }
    if (!target) bs.targetId = null;

    if (target) {
      const dx = target.x - b.x, dz = target.z - b.z;
      const eyeY = b.y + 1.66;
      const ty = target.y + (target.crouch ? 1.15 : 1.35);
      const hd = Math.hypot(dx, dz);
      const desiredYaw = Math.atan2(-dx, -dz);
      const desiredPitch = Math.atan2(ty - eyeY, hd);
      // turn toward target
      let dyaw = desiredYaw - b.yaw;
      while (dyaw > Math.PI) dyaw -= Math.PI * 2;
      while (dyaw < -Math.PI) dyaw += Math.PI * 2;
      const turn = Math.min(1, dt * 9);
      b.yaw += dyaw * turn;
      b.pitch += (desiredPitch - b.pitch) * turn;

      // weapon choice by distance
      if (hd < 9 && b.ammo.shotgun.reserve + b.ammo.shotgun.mag > 0) {
        if (b.weapon !== 'shotgun' && ammo.mag > 0) { b.weapon = 'shotgun'; bs.reloadUntil = 0; }
      } else if (b.weapon === 'shotgun' && hd > 15) {
        b.weapon = 'rifle';
      }
      // movement: strafe / maintain range
      if (now >= bs.strafeUntil) {
        bs.strafeDir = Math.random() < 0.5 ? -1 : 1;
        bs.strafeUntil = now + 900 + Math.random() * 1400;
      }
      const nx = dx / (hd || 1), nz = dz / (hd || 1);
      const px = -nz * bs.strafeDir, pz = nx * bs.strafeDir;
      let mvx = px, mvz = pz;
      if (hd > 22) { mvx += nx * 0.9; mvz += nz * 0.9; }
      else if (hd < 7) { mvx -= nx * 0.9; mvz -= nz * 0.9; }
      const ml = Math.hypot(mvx, mvz) || 1;
      const speed = b.weapon === 'shotgun' ? 5.4 : 4.9;
      const pos = { x: b.x, z: b.z };
      this.map.moveCircle(pos, (mvx / ml) * speed * dt, (mvz / ml) * speed * dt, 0.42);
      b.x = pos.x; b.z = pos.z;

      // fire
      const wdef = WEAPONS[b.weapon];
      const wammo = b.ammo[b.weapon];
      const interval = 60000 / wdef.rpm;
      if (!bs.reloadUntil && wammo.mag > 0 && now >= bs.nextFireAt && now >= bs.reactionUntil) {
        bs.nextFireAt = now + interval * (1.15 + Math.random() * 0.55);
        const ws = bs.skill;
        const err = (b.weapon === 'shotgun' ? 0.07 : 0.04) * (1.35 - ws);
        const aimYaw = b.yaw + (Math.random() - 0.5) * 2 * err;
        const aimPitch = b.pitch + (Math.random() - 0.5) * 2 * err * 0.6;
        const origin = { x: b.x, y: eyeY, z: b.z };
        const dirs = [];
        if (b.weapon === 'shotgun') {
          for (let i = 0; i < wdef.pellets; i++) {
            const a = Math.random() * Math.PI * 2;
            const r = Math.sqrt(Math.random()) * 0.06;
            const f = forwardOf(aimYaw, aimPitch);
            const right = { x: Math.cos(aimYaw), y: 0, z: -Math.sin(aimYaw) };
            const up = { x: -Math.sin(aimYaw) * Math.sin(aimPitch), y: Math.cos(aimPitch), z: -Math.cos(aimYaw) * Math.sin(aimPitch) };
            const d = norm3(f.x + right.x * Math.cos(a) * r + up.x * Math.sin(a) * r, f.y + right.y * Math.cos(a) * r + up.y * Math.sin(a) * r, f.z + right.z * Math.cos(a) * r + up.z * Math.sin(a) * r);
            if (d) dirs.push(d);
          }
        } else {
          dirs.push(forwardOf(aimYaw, aimPitch));
        }
        wammo.mag = Math.max(0, wammo.mag - 1);
        b.lastFireAt = now;
        this.resolveShot(b, b.weapon, origin, dirs);
        if (wammo.mag <= 0) bs.reloadUntil = now + Math.max(700, wdef.reload * 1000);
      }
      return;
    }

    // No visible target: roam along a path.
    if (bs.reloadUntil) return;
    if (now >= bs.repathAt || !bs.path.length || bs.pathIdx >= bs.path.length) {
      const cand = this.map.openCells[Math.floor(Math.random() * this.map.openCells.length)];
      const here = this.map.cellOf(b.x, b.z);
      const goal = this.map.nearestOpenCell(cand.c, cand.r);
      bs.path = this.map.findPath(here.c, here.r, goal.c, goal.r);
      bs.pathIdx = 0;
      bs.repathAt = now + 2500 + Math.random() * 2500;
    }
    const wp = bs.path[bs.pathIdx];
    if (wp) {
      const dx = wp.x - b.x, dz = wp.z - b.z;
      const d = Math.hypot(dx, dz);
      if (d < 1.0) {
        bs.pathIdx++;
      } else {
        const nx = dx / d, nz = dz / d;
        const pos = { x: b.x, z: b.z };
        this.map.moveCircle(pos, nx * 5.0 * dt, nz * 5.0 * dt, 0.42);
        const moved = Math.hypot(pos.x - b.x, pos.z - b.z);
        b.x = pos.x; b.z = pos.z;
        const yaw = Math.atan2(-nx, -nz);
        let dyaw = yaw - b.yaw;
        while (dyaw > Math.PI) dyaw -= Math.PI * 2;
        while (dyaw < -Math.PI) dyaw += Math.PI * 2;
        b.yaw += dyaw * Math.min(1, dt * 7);
        b.pitch += (0 - b.pitch) * Math.min(1, dt * 5);
        if (moved < 0.02) bs.pathIdx++;
      }
    }
  }

  // -------------------------------------------------------------------------
  // Serialization
  // -------------------------------------------------------------------------
  publicPlayer(p) {
    return {
      id: p.id, name: p.name, bot: !!p.bot, color: p.color,
      x: round2(p.x), y: round2(p.y), z: round2(p.z),
      yaw: round3(p.yaw), pitch: round3(p.pitch),
      hp: Math.round(p.hp), armor: Math.round(p.armor), alive: !!p.alive,
      score: p.score, kills: p.kills, deaths: p.deaths, weapon: p.weapon,
      crouch: !!p.crouch,
    };
  }

  snapshot() {
    return {
      t: 'snap', clock: Math.round(this.clock), state: this.state,
      timeLeft: Math.max(0, Math.ceil((this.matchEndsAt - this.clock) / 1000)),
      players: [...this.players.values()].map((p) => this.publicPlayer(p)),
      pk: this.pickups.map((p) => (p.active ? 1 : 0)),
      br: this.barrelList().map((o) => (o.alive ? 1 : 0)),
    };
  }

  scoreboard() {
    return [...this.players.values()]
      .map((p) => ({
        id: p.id, name: p.name, bot: !!p.bot, color: p.color,
        kills: p.kills, deaths: p.deaths, score: p.score,
        alive: !!p.alive, hp: Math.round(p.hp),
      }))
      .sort((a, b) => b.kills - a.kills || a.deaths - b.deaths || a.name.localeCompare(b.name));
  }

  matchInfo() {
    const list = [...this.players.values()].sort((a, b) => b.kills - a.kills || a.deaths - b.deaths);
    const top = list[0];
    return {
      state: this.state,
      timeLeft: Math.max(0, Math.ceil((this.matchEndsAt - this.clock) / 1000)),
      fragLimit: this.config.fragLimit,
      leader: top ? { id: top.id, name: top.name, score: top.kills } : null,
      winner: this.winner,
    };
  }
}

export { sanitizeName };

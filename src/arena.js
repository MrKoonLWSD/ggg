// Client-side multiplayer arena session: WebSocket transport, remote player
// avatars, server-driven pickups/barrels, and local shot prediction.
import * as THREE from 'three';
import { WEAPONS, WEAPON_ORDER, WEAPON_GLOW } from './shared/weapon-defs.js';
import { ARENA_LEVEL, createArenaLayout, raycastWorld2D } from './shared/arena-map.js';
import { Pickup } from './pickups.js';
import { buildTrooper } from './enemy_models.js';
import { OUTLINE_MAT, clamp, lerp } from './gfx.js';
import {
  aimBasis, currentSpread, eyePos, fireFeedback, startReload, switchWeapon,
} from './combat.js';

const _fwd = new THREE.Vector3();
const _right = new THREE.Vector3();
const _up = new THREE.Vector3();
const _dir = new THREE.Vector3();
const _muzzle = new THREE.Vector3();
const _origin = new THREE.Vector3();

const cssColor = (n) => '#' + (n >>> 0).toString(16).padStart(6, '0').slice(-6);

function makeNameSprite(name, color) {
  const c = document.createElement('canvas');
  c.width = 512; c.height = 128;
  const ctx = c.getContext('2d');
  ctx.clearRect(0, 0, c.width, c.height);
  const col = cssColor(color);
  ctx.fillStyle = 'rgba(6,5,18,0.78)';
  ctx.beginPath();
  ctx.moveTo(28, 24); ctx.lineTo(490, 24); ctx.lineTo(466, 104); ctx.lineTo(22, 104); ctx.closePath();
  ctx.fill();
  ctx.strokeStyle = col; ctx.lineWidth = 6; ctx.stroke();
  ctx.fillStyle = col;
  ctx.font = '700 54px "Rajdhani", "Arial Narrow", sans-serif';
  ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
  ctx.fillText(String(name).slice(0, 16), 256, 66);
  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  const mat = new THREE.SpriteMaterial({ map: tex, transparent: true, depthWrite: false });
  const sprite = new THREE.Sprite(mat);
  sprite.scale.set(2.5, 0.625, 1);
  return sprite;
}

class RemotePlayer {
  constructor(scene, info) {
    this.scene = scene;
    this.id = info.id;
    this.name = info.name || 'OPERATIVE';
    this.color = info.color || 0x35f2ff;
    const built = buildTrooper(this.color, 0x1b2140);
    this.model = built;
    this.root = built.root;
    this.rig = built.rig;
    this.parts = built.parts;
    this.label = makeNameSprite(this.name, this.color);
    this.label.position.set(0, 2.95, 0);
    this.root.add(this.label);
    this.cur = { x: info.x || 0, y: info.y || 0, z: info.z || 0, yaw: info.yaw || 0 };
    this.target = { x: this.cur.x, y: this.cur.y, z: this.cur.z, yaw: this.cur.yaw, crouch: !!info.crouch, pitch: info.pitch || 0 };
    this.alive = info.alive !== false;
    this.root.position.set(this.cur.x, this.cur.y, this.cur.z);
    this.root.rotation.y = this.cur.yaw;
    this.root.visible = this.alive;
    this._lastX = this.cur.x;
    this._lastZ = this.cur.z;
    this.walk = Math.random() * 6;
    this.crouchAmt = 0;
    scene.add(this.root);
  }

  setInfo(info) {
    const wasAlive = this.alive;
    if (Number.isFinite(info.x)) this.target.x = info.x;
    if (Number.isFinite(info.y)) this.target.y = info.y;
    if (Number.isFinite(info.z)) this.target.z = info.z;
    if (Number.isFinite(info.yaw)) this.target.yaw = info.yaw;
    if (Number.isFinite(info.pitch)) this.target.pitch = info.pitch;
    this.target.crouch = !!info.crouch;
    this.alive = info.alive !== false;
    if (info.name) this.name = info.name;
    if (this.alive && !wasAlive) this.snap();
  }

  snap() {
    this.cur.x = this.target.x; this.cur.y = this.target.y; this.cur.z = this.target.z; this.cur.yaw = this.target.yaw;
    this._lastX = this.cur.x; this._lastZ = this.cur.z;
    this.root.position.set(this.cur.x, this.cur.y, this.cur.z);
    this.root.rotation.y = this.cur.yaw;
  }

  update(dt, camera) {
    if (!this.alive) { this.root.visible = false; return; }
    this.root.visible = true;
    const k = Math.min(1, dt * 14);
    this.cur.x = lerp(this.cur.x, this.target.x, k);
    this.cur.y = lerp(this.cur.y, this.target.y, k);
    this.cur.z = lerp(this.cur.z, this.target.z, k);
    let dy = this.target.yaw - this.cur.yaw;
    while (dy > Math.PI) dy -= Math.PI * 2;
    while (dy < -Math.PI) dy += Math.PI * 2;
    this.cur.yaw += dy * Math.min(1, dt * 14);
    this.root.position.set(this.cur.x, this.cur.y, this.cur.z);
    this.root.rotation.y = this.cur.yaw;
    this.crouchAmt = lerp(this.crouchAmt, this.target.crouch ? 1 : 0, Math.min(1, dt * 10));
    this.rig.position.y = -0.42 * this.crouchAmt;
    this.rig.rotation.x = 0.16 * this.crouchAmt;
    const moved = Math.hypot(this.cur.x - this._lastX, this.cur.z - this._lastZ) / Math.max(dt, 1e-4);
    this._lastX = this.cur.x; this._lastZ = this.cur.z;
    const moving = clamp(moved / 4.5, 0, 1);
    if (moving > 0.05) this.walk += dt * (6 + moving * 7);
    const sw = Math.sin(this.walk) * 0.55 * moving;
    if (this.parts.legL) this.parts.legL.rotation.x = sw;
    if (this.parts.legR) this.parts.legR.rotation.x = -sw;
    if (camera) this.label.visible = true;
  }

  dispose() {
    this.scene.remove(this.root);
    const mats = new Set();
    this.root.traverse((o) => {
      if (o.geometry) o.geometry.dispose();
      const list = Array.isArray(o.material) ? o.material : o.material ? [o.material] : [];
      for (const m of list) {
        if (!m || m === OUTLINE_MAT || mats.has(m)) continue;
        mats.add(m);
        if (m.map) m.map.dispose();
        m.dispose();
      }
    });
  }
}

export class ArenaClient {
  constructor(game) {
    this.game = game;
    this.ws = null;
    this.status = 'idle';
    this.url = '';
    this.name = '';
    this.myId = null;
    this.color = 0x35f2ff;
    this.players = new Map();
    this.remotes = new Map();
    this.pickups = [];
    this.barrelObstacles = [];
    this.layout = null;
    this.config = { fragLimit: 25, respawnMs: 3500 };
    this.fragLimit = 25;
    this.match = { state: 'live', timeLeft: 0 };
    this.state = 'live';
    this.timeLeft = 0;
    this.scoreboard = [];
    this.ping = 0;
    this.pingSent = 0;
    this.pingAcc = 0;
    this.inputAcc = 0;
    this.boardAcc = 1;
    this.deathInfo = null;
    this.deathUntil = 0;
    this.ended = false;
    this.frozen = false;
    this.result = null;
    this.resultAt = 0;
    this._closedByUs = false;
    this._errorNotified = false;
  }

  // -------------------------------------------------------------------------
  // Connection
  // -------------------------------------------------------------------------
  connect(url, name) {
    this.dispose(false);
    this._closedByUs = false;
    this._errorNotified = false;
    this.players.clear();
    this.status = 'connecting';
    this.url = url;
    this.name = name;
    let ws;
    try {
      ws = new WebSocket(url);
    } catch (e) {
      this.status = 'closed';
      this.game.onArenaError('INVALID ARENA SERVER ADDRESS');
      return;
    }
    this.ws = ws;
    const mine = ws;
    ws.onopen = () => {
      if (this.ws !== mine) return;
      this.status = 'joining';
      this.send({ t: 'join', name: this.name });
    };
    ws.onmessage = (ev) => {
      if (this.ws !== mine) return;
      let msg = null;
      try { msg = JSON.parse(ev.data); } catch (e) { return; }
      if (!msg || typeof msg !== 'object') return;
      this.handle(msg);
    };
    ws.onerror = () => {
      if (this._errorNotified) return;
      this._errorNotified = true;
      if (this.status === 'connecting' || this.status === 'joining') {
        this.game.onArenaError('CONNECTION FAILED — START THE ARENA SERVER (npm run server)');
      }
    };
    ws.onclose = () => {
      if (this.ws !== mine) return;
      this.ws = null;
      const prev = this.status;
      this.status = 'closed';
      if (this._closedByUs) return;
      if (prev === 'joined') this.game.onArenaDisconnected('CONNECTION LOST');
      else if (!this._errorNotified) this.game.onArenaError('COULD NOT CONNECT TO ARENA SERVER');
    };
  }

  dispose(closeSocket = true) {
    this._closedByUs = true;
    if (this.ws) {
      try { this.ws.onclose = null; this.ws.onerror = null; this.ws.onmessage = null; this.ws.close(); } catch (e) { /* ignore */ }
      this.ws = null;
    }
    this.disposeRemotes();
    this.status = 'closed';
  }

  disposeRemotes() {
    for (const rp of this.remotes.values()) rp.dispose();
    this.remotes.clear();
  }

  send(obj) {
    if (!this.ws || this.ws.readyState !== 1) return false;
    try { this.ws.send(JSON.stringify(obj)); return true; } catch (e) { return false; }
  }

  // -------------------------------------------------------------------------
  // World setup (called from Game.startArenaMatch)
  // -------------------------------------------------------------------------
  setupMatch(msg) {
    this.disposeRemotes();
    this.players.clear();
    this.fragLimit = msg.config?.fragLimit ?? 25;
    this.config = { fragLimit: this.fragLimit, respawnMs: msg.config?.respawnMs ?? 3500 };
    this.state = msg.state || 'live';
    this.match = { ...(msg.match || {}) };
    this.timeLeft = msg.match?.timeLeft ?? 0;
    this.scoreboard = msg.scoreboard || [];
    this.ended = this.state === 'ended';
    this.frozen = this.ended;
    this.result = null;
    this.deathInfo = null;
    this.layout = createArenaLayout(ARENA_LEVEL);

    for (const pl of msg.players || []) {
      this.players.set(pl.id, { ...pl });
      if (pl.id !== this.myId) this.ensureRemote(pl);
    }
    this.pickups = [];
    for (const spec of msg.pickups || []) {
      const obj = new Pickup(this.game, { type: spec.type, weapon: spec.weapon, x: spec.x, z: spec.z });
      if (!spec.active) obj.collect();
      const item = {
        id: spec.id, type: spec.type, weapon: spec.weapon || null,
        x: spec.x, z: spec.z, active: !!spec.active, obj,
      };
      this.pickups.push(item);
      this.game.pickups.push(obj);
    }
    this.barrelObstacles = this.game.world.obstacles.filter((o) => o.kind === 'barrel');
    if (Array.isArray(msg.barrels)) this.applyBarrelStates(msg.barrels);
    this.boardAcc = 1;
  }

  ensureRemote(info) {
    let rp = this.remotes.get(info.id);
    if (!rp) {
      rp = new RemotePlayer(this.game.scene, info);
      this.remotes.set(info.id, rp);
    } else {
      rp.setInfo(info);
    }
    return rp;
  }

  applyBarrelStates(list) {
    if (!Array.isArray(list)) return;
    const byId = new Map(this.game.world.obstacles.map((o) => [o.id, o]));
    for (const b of list) {
      const ob = byId.get(b.id);
      if (!ob) continue;
      const alive = typeof b === 'object' ? !!b.alive : !!b;
      ob.alive = alive;
      if (alive) ob.hp = ob.maxHp;
      if (ob.mesh) ob.mesh.visible = alive;
    }
  }

  // -------------------------------------------------------------------------
  // Server message handling
  // -------------------------------------------------------------------------
  handle(msg) {
    const game = this.game;
    switch (msg.t) {
      case 'welcome': {
        this.myId = msg.id;
        this.name = msg.name;
        this.color = msg.color;
        this.status = 'joined';
        game.startArenaMatch(this, msg);
        break;
      }
      case 'join': {
        const pl = msg.player;
        if (!pl) break;
        this.players.set(pl.id, { ...pl });
        if (pl.id !== this.myId && game.world) this.ensureRemote(pl);
        if (game.ui) game.ui.toast(`${pl.name} JOINED`, 'weapon', pl.color || 0x35f2ff);
        break;
      }
      case 'leave': {
        this.players.delete(msg.id);
        const rp = this.remotes.get(msg.id);
        if (rp) { rp.dispose(); this.remotes.delete(msg.id); }
        break;
      }
      case 'snap': this.onSnapshot(msg); break;
      case 'shot': this.onShot(msg); break;
      case 'hit': this.onHit(msg); break;
      case 'kill': this.onKill(msg); break;
      case 'died': {
        this.onLocalDeath({
          by: msg.by, byName: msg.byName, weapon: msg.weapon, head: msg.head,
          respawnMs: msg.respawnMs ?? this.config.respawnMs,
        });
        break;
      }
      case 'spawn': this.onSpawn(msg); break;
      case 'spawnFx': this.onSpawnFx(msg); break;
      case 'ammo': this.syncAmmo(msg.ammo); break;
      case 'pickup': this.onPickup(msg); break;
      case 'pickupRespawn': this.onPickupRespawn(msg); break;
      case 'barrel': this.onBarrel(msg); break;
      case 'matchStart': this.onMatchStart(msg); break;
      case 'matchEnd': this.onMatchEnd(msg); break;
      case 'pong': {
        if (this.pingSent) this.ping = Math.max(0, Math.round(performance.now() - this.pingSent));
        break;
      }
      case 'error': game.onArenaError(msg.msg || 'SERVER ERROR'); break;
      default: break;
    }
  }

  onSnapshot(msg) {
    this.state = msg.state || this.state;
    if (Number.isFinite(msg.timeLeft)) this.timeLeft = msg.timeLeft;
    for (const pl of msg.players || []) {
      const prev = this.players.get(pl.id) || {};
      this.players.set(pl.id, { ...prev, ...pl });
      if (pl.id === this.myId) {
        const p = this.game.player;
        if (p) {
          if (Number.isFinite(pl.hp)) p.hp = pl.hp;
          if (Number.isFinite(pl.armor)) p.armor = pl.armor;
          // Server trusts input for position; only hard-correct huge desyncs.
          if (!p.dead && Number.isFinite(pl.x) && Math.hypot(p.pos.x - pl.x, p.pos.z - pl.z) > 6) {
            p.pos.x = pl.x; p.pos.z = pl.z;
          }
        }
      } else {
        const rp = this.remotes.get(pl.id) || this.ensureRemote(pl);
        rp.setInfo(pl);
      }
    }
    // Pickup availability
    if (Array.isArray(msg.pk)) {
      for (const item of this.pickups) {
        const active = !!msg.pk[item.id];
        if (item.active === active) continue;
        item.active = active;
        if (active) {
          item.obj.taken = false;
          item.obj.root.visible = true;
        } else {
          item.obj.collect();
        }
      }
    }
    // Barrel availability
    if (Array.isArray(msg.br)) {
      for (let i = 0; i < this.barrelObstacles.length && i < msg.br.length; i++) {
        const ob = this.barrelObstacles[i];
        const alive = !!msg.br[i];
        if (ob.alive === alive) continue;
        ob.alive = alive;
        if (alive) ob.hp = ob.maxHp;
        if (ob.mesh) ob.mesh.visible = alive;
      }
    }
  }

  onShot(msg) {
    if (!msg || msg.by === this.myId) return;
    const game = this.game;
    const def = WEAPONS[msg.weapon];
    if (!def || !Array.isArray(msg.origin) || !Array.isArray(msg.ends)) return;
    const from = new THREE.Vector3(msg.origin[0], msg.origin[1], msg.origin[2]);
    const color = WEAPON_GLOW[msg.weapon] ?? 0xffffff;
    const width = msg.weapon === 'rail' ? 0.075 : 0.026;
    const life = msg.weapon === 'rail' ? 0.16 : 0.07;
    for (const end of msg.ends) {
      if (!Array.isArray(end)) continue;
      const to = new THREE.Vector3(end[0], end[1], end[2]);
      game.tracers.spawn(from, to, color, width, life);
    }
    game.particles.emit({ pos: from, count: 2, color, color2: 0xffffff, speedMin: 0.5, speedMax: 2.5, life: 0.14, size: 0.32, jitter: 0.04, drag: 2 });
    const dist = Math.hypot(from.x - game.camera.position.x, from.y - game.camera.position.y, from.z - game.camera.position.z);
    const vol = clamp(1.05 - dist / 55, 0.1, 0.7);
    game.audio.play(def.fireSound, { vol, rate: 0.94 + Math.random() * 0.12 });
  }

  onHit(msg) {
    const game = this.game;
    if (msg.point && Array.isArray(msg.point)) {
      game.particles.emit({
        pos: { x: msg.point[0], y: msg.point[1], z: msg.point[2] },
        count: 4, color: 0xfff0c0, color2: 0x9fd8ff,
        speedMin: 1, speedMax: 4.5, life: 0.28, size: 0.19, jitter: 0.05, gravity: 5,
      });
    }
    if (msg.victim === this.myId) {
      const p = game.player;
      if (p) {
        if (Number.isFinite(msg.hp)) p.hp = msg.hp;
        if (Number.isFinite(msg.armor)) p.armor = msg.armor;
        if (msg.by !== this.myId && !msg.kill) {
          p.hurtT = 0.5;
          p.invuln = 0.08;
          game.shake = Math.min(1.4, game.shake + 0.35);
          game.ui.damageFlash(Math.min(1, (msg.dmg || 10) / 28));
          game.audio.play(p.armor > 0 ? 'armorHit' : 'hurt', { vol: 0.9 });
        }
      }
    }
    if (msg.by === this.myId && msg.victim !== this.myId) {
      const p = game.player;
      if (p) p.hitT = 0.24;
      game.ui.hitMarker(msg.kill ? 'kill' : msg.head ? 'head' : 'hit');
      game.audio.play(msg.kill ? 'kill' : msg.head ? 'headshot' : 'hit');
    }
  }

  onKill(msg) {
    const game = this.game;
    const weaponName = WEAPONS[msg.weapon]?.name || (msg.weapon === 'barrel' ? 'BARREL' : 'ARENA');
    if (game.ui) {
      game.ui.arenaKillFeed(
        msg.byName || 'WORLD', msg.victimName || 'OPERATIVE', weaponName,
        !!msg.head, msg.by === this.myId, msg.victim === this.myId,
      );
    }
    if (msg.victim === this.myId) {
      this.onLocalDeath({
        by: msg.by, byName: msg.byName || 'WORLD', weapon: msg.weapon, head: msg.head,
        respawnMs: this.config.respawnMs,
      });
    } else {
      const rp = this.remotes.get(msg.victim);
      if (rp) { rp.alive = false; rp.root.visible = false; }
      const pl = this.players.get(msg.victim);
      if (pl) pl.alive = false;
    }
  }

  onLocalDeath(info) {
    const game = this.game;
    const p = game.player;
    if (!p) return;
    if (p.dead && this.deathInfo) return;
    p.dead = true;
    p.hp = 0;
    game.deathT = 0;
    game.input.fire = false; game.input.ads = false; game.input.firePressed = false; game.input.keys = {};
    this.inputAcc = 0;
    this.deathInfo = { ...info };
    this.deathUntil = performance.now() + (info.respawnMs ?? 3500);
    game.audio.play('death');
    if (game.ui) game.ui.showArenaDeath(this.deathInfo);
  }

  onSpawn(msg) {
    const game = this.game;
    const p = game.player;
    if (!p) return;
    p.dead = false;
    p.pos.set(msg.x ?? 0, 0, msg.z ?? 0);
    p.y = msg.y || 0;
    p.vy = 0;
    p.onGround = true;
    p.vel.x = 0; p.vel.z = 0; p.speed2d = 0;
    p.yaw = Number.isFinite(msg.yaw) ? msg.yaw : 0;
    p.pitch = Number.isFinite(msg.pitch) ? msg.pitch : 0;
    p.recoilYaw = 0; p.recoilPitch = 0;
    p.hp = msg.hp ?? 100;
    p.armor = msg.armor ?? 0;
    p.hurtT = 0; p.invuln = 0; p.landDip = 0; p.kickPos = 0; p.kickVel = 0; p.kickRot = 0;
    p.reloadT = 0; p.reloadActive = false; p.fireCD = 0; p.switchT = 0; p.pendingFinal = 0;
    p.bloom = 0; p.adsT = 0; p.crouching = false; p.crouchAmt = 0; p.sprinting = false; p.sprintAmt = 0;
    p.lastShotT = -10; p.autoReloaded = false;
    if (msg.ammo) this.syncAmmo(msg.ammo);
    if (msg.weapon && WEAPONS[msg.weapon] && game.inv[msg.weapon]) {
      game.inv[msg.weapon].owned = true;
      switchWeapon(game, msg.weapon, true);
      p.switchT = 0;
    }
    game.deathT = 0;
    game.input.fire = false; game.input.ads = false; game.input.firePressed = false;
    game.input.jumpPressed = false; game.input.keys = {};
    this.deathInfo = null;
    this.frozen = false;
    this.ended = false;
    if (game.ui) {
      game.ui.hideArenaDeath();
      game.ui.hideArenaResult();
    }
    game.fx.ring({ x: p.pos.x, z: p.pos.z }, 2.2, this.color || 0x35f2ff, 0.45);
    this.sendInput(game);
    this.boardAcc = 1;
  }

  onSpawnFx(msg) {
    const game = this.game;
    const fx = { x: msg.x || 0, z: msg.z || 0 };
    const pl = this.players.get(msg.id);
    game.fx.ring(fx, 2.0, pl ? pl.color : 0x35f2ff, 0.45);
    if (msg.id !== this.myId) {
      const rp = this.remotes.get(msg.id);
      if (rp) {
        rp.target.x = fx.x; rp.target.z = fx.z; rp.target.y = 0;
        rp.alive = true; rp.root.visible = true; rp.snap();
      }
      if (pl) { pl.alive = true; pl.x = fx.x; pl.z = fx.z; }
    }
  }

  syncAmmo(ammo) {
    if (!ammo) return;
    const inv = this.game.inv;
    for (const id of WEAPON_ORDER) {
      const a = ammo[id];
      if (!a || !inv[id]) continue;
      inv[id].owned = true;
      inv[id].mag = a.mag;
      inv[id].reserve = a.reserve;
    }
  }

  onPickup(msg) {
    const game = this.game;
    const item = this.pickups.find((i) => i.id === msg.id);
    if (item) {
      item.active = false;
      item.obj.collect();
    }
    const px = item ? item.x : msg.x, pz = item ? item.z : msg.z;
    if (Number.isFinite(px) && Number.isFinite(pz)) game.fx.ring({ x: px, z: pz }, 1.8, 0x35f2ff, 0.4);
    if (msg.by === this.myId) {
      let label = 'AMMO', color = 0xffd45c;
      if (msg.type === 'weapon') {
        const def = WEAPONS[msg.weapon];
        label = def ? `${def.name} AMMO` : 'WEAPON';
        color = def ? def.glow : 0x35f2ff;
      } else if (msg.type === 'med') { label = 'MEDKIT'; color = 0x7dffb2; }
      else if (msg.type === 'armor') { label = 'ARMOR PLATE'; color = 0x6fe8ff; }
      else if (msg.type === 'ammoBig') { label = 'AMMO CACHE'; color = 0xffb347; }
      game.ui.toast(`+ ${label}`, 'ammo', color);
      game.audio.play(msg.type === 'med' || msg.type === 'armor' ? 'heal' : 'pickup');
    }
  }

  onPickupRespawn(msg) {
    const game = this.game;
    const item = this.pickups.find((i) => i.id === msg.id);
    if (item) {
      item.active = true;
      item.obj.taken = false;
      item.obj.root.visible = true;
      game.fx.ring({ x: item.x, z: item.z }, 1.4, item.obj.color || 0x35f2ff, 0.35);
    }
  }

  onBarrel(msg) {
    const game = this.game;
    const ob = this.game.world.obstacles.find((o) => o.id === msg.id) || this.barrelObstacles.find((o) => o.id === msg.id);
    if (!ob) return;
    if (msg.explode) {
      if (!ob.alive) return;
      ob.alive = false;
      ob.hp = 0;
      if (ob.mesh) ob.mesh.visible = false;
      const pos = { x: ob.x, y: 0.9, z: ob.z };
      game.fx.explosion(new THREE.Vector3(ob.x, 0.85, ob.z), 2.3, 0xffe27a, 0xff4f2a);
      game.fx.ring({ x: ob.x, z: ob.z }, 7.5, 0xffa63d, 0.55);
      game.particles.emit({
        pos: { x: ob.x, y: 0.9, z: ob.z }, count: 26, color: 0xffd166, color2: 0xff4a2a,
        speedMin: 2, speedMax: 11, up: 3.5, life: 0.8, size: 0.85, gravity: 5, jitter: 0.5, drag: 1.3, vary: 0.25,
      });
      game.particles.emit({
        pos: { x: ob.x, y: 1.6, z: ob.z }, count: 16, color: 0x8a7a9c, color2: 0x2a2038,
        speedMin: 1, speedMax: 4.5, up: 4.2, life: 2.0, size: 2.0, gravity: -1.6, jitter: 0.8, drag: 0.6, vary: 0.35,
      });
      const pd = Math.hypot(game.player.pos.x - pos.x, game.player.pos.z - pos.z);
      game.audio.play('explosion', { vol: clamp(1.05 - pd / 55, 0.3, 1) });
      game.shake = Math.min(1.2, game.shake + clamp(0.8 - pd / 30, 0.05, 0.8));
    } else {
      ob.alive = true;
      ob.hp = ob.maxHp;
      if (ob.mesh) ob.mesh.visible = true;
      game.fx.ring({ x: ob.x, z: ob.z }, 1.6, 0xffa63d, 0.35);
    }
  }

  onMatchStart(msg) {
    const game = this.game;
    this.ended = false;
    this.frozen = true; // unfrozen by the spawn message that follows
    this.result = null;
    this.deathInfo = null;
    this.state = 'live';
    this.match = { ...(msg.match || {}) };
    this.timeLeft = msg.match?.timeLeft ?? 0;
    const p = game.player;
    if (p) {
      p.dead = false; p.hp = 100; p.armor = 0;
      p.reloadT = 0; p.reloadActive = false;
    }
    game.deathT = 0;
    game.input.fire = false; game.input.ads = false; game.input.keys = {}; game.input.firePressed = false;
    if (Array.isArray(msg.pickups)) {
      for (const spec of msg.pickups) {
        const item = this.pickups.find((i) => i.id === spec.id);
        if (!item) continue;
        const active = spec.active !== false;
        item.active = active;
        if (active) { item.obj.taken = false; item.obj.root.visible = true; }
        else item.obj.collect();
      }
    }
    if (Array.isArray(msg.barrels)) this.applyBarrelStates(msg.barrels);
    for (const rp of this.remotes.values()) { rp.alive = true; rp.root.visible = true; }
    if (game.ui) {
      game.ui.hideArenaResult();
      game.ui.hideArenaDeath();
      game.ui.toast('MATCH START', 'weapon', 0x35f2ff);
    }
    game.audio.play('confirm');
    this.boardAcc = 1;
  }

  onMatchEnd(msg) {
    const game = this.game;
    this.ended = true;
    this.frozen = true;
    this.state = 'ended';
    this.timeLeft = 0;
    this.scoreboard = msg.scoreboard || [];
    this.result = {
      winner: msg.winner || null,
      reason: msg.reason || 'MATCH OVER',
      scoreboard: this.scoreboard,
      restartIn: msg.restartIn ?? 10,
    };
    this.resultAt = performance.now();
    game.input.fire = false; game.input.ads = false; game.input.keys = {}; game.input.firePressed = false;
    if (game.ui) game.ui.showArenaResult(this.result);
    game.audio.play('confirm');
  }

  // -------------------------------------------------------------------------
  // Local simulation hooks
  // -------------------------------------------------------------------------
  sendInput(game) {
    const p = game.player;
    if (!p) return;
    this.send({
      t: 'input',
      x: p.pos.x, y: p.y, z: p.pos.z,
      yaw: p.yaw, pitch: p.pitch,
      crouch: !!p.crouching, onGround: !!p.onGround,
      weapon: p.weapon,
    });
  }

  fire(game) {
    const p = game.player;
    if (!p || p.dead || this.ended || this.frozen) return false;
    const def = WEAPONS[p.weapon], inv = game.inv[p.weapon];
    if (!def || !inv) return false;
    if (p.fireCD > 0 || p.reloadT > 0 || p.switchT > 0 || p.pendingFinal > 0) return false;
    if (inv.mag <= 0) {
      if (!startReload(game)) {
        if (p.fireCD <= 0) { game.audio.play('empty'); p.fireCD = 0.22; }
      }
      return false;
    }
    inv.mag--;
    p.fireCD = 60 / def.rpm;
    p.lastShotT = game.time;
    game.stats.shots++;
    p.flashT = 0.055;
    p.flashSeed = Math.random();

    const o = eyePos(p, _origin);
    aimBasis(p, _fwd, _right, _up);
    const spread = currentSpread(game);
    p.bloom = Math.min(0.022, p.bloom + 0.0038);
    const muzzleBase = _muzzle.copy(o).addScaledVector(_fwd, 0.85).addScaledVector(_right, 0.17).addScaledVector(_up, -0.13).clone();
    const tracerColor = WEAPON_GLOW[p.weapon] ?? 0xffffff;
    const dirs = [];
    const tracerCount = def.pellets > 1 ? 3 : 1;
    for (let pellet = 0; pellet < def.pellets; pellet++) {
      const ang = Math.random() * Math.PI * 2;
      const rad = Math.sqrt(Math.random()) * spread;
      _dir.copy(_fwd).addScaledVector(_right, Math.cos(ang) * rad).addScaledVector(_up, Math.sin(ang) * rad).normalize();
      const dx = _dir.x, dy = _dir.y, dz = _dir.z;
      dirs.push([dx, dy, dz]);
      if (pellet < tracerCount) {
        const hl = Math.hypot(dx, dz) || 1e-4;
        const ux = dx / hl, uz = dz / hl;
        const maxS = def.range * Math.max(hl, 0.3);
        const hit = this.layout ? raycastWorld2D(this.layout, o.x, o.z, ux, uz, maxS) : { dist: maxS };
        const point = new THREE.Vector3().copy(o).addScaledVector(_dir, hit.dist / hl);
        game.tracers.spawn(
          p.weapon === 'rail' ? muzzleBase.clone() : (pellet === 0 ? muzzleBase.clone() : muzzleBase.clone().addScaledVector(_right, (pellet - 1) * 0.08)),
          point, tracerColor, p.weapon === 'rail' ? 0.075 : 0.028, p.weapon === 'rail' ? 0.16 : 0.07,
        );
      }
    }
    // Make sure the server has our latest transform before resolving the shot.
    this.sendInput(game);
    this.send({ t: 'fire', weapon: p.weapon, origin: [o.x, o.y, o.z], dirs });
    fireFeedback(game, p, def);
    return true;
  }

  onLocalReloadFinished(game) {
    const p = game.player;
    if (!p || !p.weapon) return;
    this.send({ t: 'reload', weapon: p.weapon });
  }

  // -------------------------------------------------------------------------
  // Per-frame update
  // -------------------------------------------------------------------------
  update(dt) {
    const game = this.game;
    if (!game || !game.player || !game.world) return;
    if (this.ws && this.ws.readyState === 1 && !this.ended) {
      this.inputAcc += dt;
      if (this.inputAcc >= 0.05) {
        this.inputAcc = 0;
        this.sendInput(game);
      }
      this.pingAcc += dt;
      if (this.pingAcc >= 2) {
        this.pingAcc = 0;
        this.pingSent = performance.now();
        this.send({ t: 'ping', c: this.pingSent });
      }
    }
    for (const rp of this.remotes.values()) rp.update(dt, game.camera);
    for (const item of this.pickups) {
      if (item.active) item.obj.update(dt, game.time, game.camera);
    }
    this.boardAcc += dt;
    if (this.boardAcc >= 0.2) {
      this.boardAcc = 0;
      this.refreshBoard();
    }
    if (this.deathInfo && game.player.dead) {
      const remain = Math.max(0, (this.deathUntil - performance.now()) / 1000);
      game.ui.updateArenaDeath(remain);
    }
    if (this.ended && this.result) {
      const remain = Math.max(0, (this.result.restartIn || 0) - (performance.now() - this.resultAt) / 1000);
      game.ui.updateArenaResult(remain);
    }
  }

  refreshBoard() {
    if (!this.game.ui) return;
    const list = [...this.players.values()].sort((a, b) =>
      (b.kills || 0) - (a.kills || 0) || (a.deaths || 0) - (b.deaths || 0) || String(a.name).localeCompare(String(b.name)));
    const leader = list[0];
    this.game.ui.updateArenaBoard({
      players: list, myId: this.myId, fragLimit: this.fragLimit,
      timeLeft: this.timeLeft, state: this.state, ping: this.ping,
    });
    const obj = `DEATHMATCH · FIRST TO ${this.fragLimit}` +
      (leader ? ` · LEADER ${leader.name} ${leader.kills || 0}` : '');
    this.game.ui.setObjective(obj);
  }
}

import * as THREE from 'three';
import { WEAPONS, WEAPON_ORDER, WEAPON_GLOW } from './weapons.js';
import { clamp, lerp, easeOutCubic, smoothstep } from './gfx.js';

// Player weapon handling, projectiles, pickups and damage.
// All functions take the Game instance as their first argument.

const _fwd = new THREE.Vector3();
const _right = new THREE.Vector3();
const _up = new THREE.Vector3();
const _dir = new THREE.Vector3();
const _pt = new THREE.Vector3();
const _muzzle = new THREE.Vector3();

function raySphere(o, d, c, r) {
  const ox = o.x - c.x, oy = o.y - c.y, oz = o.z - c.z;
  const b = ox * d.x + oy * d.y + oz * d.z;
  const cc = ox * ox + oy * oy + oz * oz - r * r;
  const disc = b * b - cc;
  if (disc < 0) return -1;
  const sq = Math.sqrt(disc);
  let t = -b - sq;
  if (t < 0.02) {
    if (cc < 0) return 0.02;
    t = -b + sq;
    if (t < 0.02) return -1;
  }
  return t;
}

export function aimBasis(p, outFwd, outRight, outUp) {
  const yaw = p.yaw + p.recoilYaw;
  const pitch = clamp(p.pitch + p.recoilPitch, -1.5, 1.5);
  const cp = Math.cos(pitch), sp = Math.sin(pitch);
  const cy = Math.cos(yaw), sy = Math.sin(yaw);
  outFwd.set(-sy * cp, sp, -cy * cp);
  outRight.set(cy, 0, -sy);
  outUp.crossVectors(outRight, outFwd).normalize();
  return { yaw, pitch };
}

export function eyePos(p, out) {
  out.x = p.pos.x; out.y = p.y + 1.66 - 0.56 * p.crouchAmt - p.landDip * 0.6 + p.jumpBob; out.z = p.pos.z;
  return out;
}

// ---------------------------------------------------------------------------
// Weapons
// ---------------------------------------------------------------------------
export function giveWeapon(game, id, opts = {}) {
  const inv = game.inv[id], def = WEAPONS[id];
  if (!inv.owned) {
    inv.owned = true;
    inv.mag = def.mag;
    inv.reserve = def.startReserve;
    if (!opts.silent) {
      game.ui.toast(`ACQUIRED · ${def.name}`, 'weapon', def.glow);
      game.audio.play('weaponPickup');
      game.stats.pickups++;
    }
    if (opts.select || !game.player.weapon) switchWeapon(game, id, true);
    return true;
  }
  return false;
}

export function switchWeapon(game, id, instant = false) {
  const p = game.player, inv = game.inv[id];
  if (!inv || !inv.owned) return false;
  if (p.weapon === id && !instant) return false;
  p.weapon = id;
  p.reloadT = 0;
  p.reloadActive = false;
  p.pumpT = 0;
  p.switchT = instant ? 0 : 0.36;
  p.switchDur = 0.36;
  p.switchFromDown = true;
  p.adsT = 0;
  p.kickPos = 0; p.kickVel = 0; p.kickRot = 0;
  if (!instant) game.audio.play('switch');
  // show the right viewmodel
  for (const wid of WEAPON_ORDER) {
    if (game.viewmodels.models[wid]) game.viewmodels.models[wid].group.visible = wid === id;
  }
  game.ui && game.ui.setActiveSlot && game.ui.setActiveSlot(id);
  return true;
}

export function cycleWeapon(game, dir) {
  const p = game.player;
  const owned = WEAPON_ORDER.filter((id) => game.inv[id].owned);
  if (owned.length < 2) return;
  const idx = owned.indexOf(p.weapon);
  const next = owned[(idx + dir + owned.length) % owned.length];
  switchWeapon(game, next);
}

export function startReload(game) {
  const p = game.player, def = WEAPONS[p.weapon], inv = game.inv[p.weapon];
  if (!inv || p.reloadT > 0 || p.switchT > 0.15 || p.dead) return false;
  if (inv.mag >= def.mag) return false;
  if (!def.infinite && inv.reserve <= 0) return false;
  p.reloadT = def.reload;
  p.reloadDur = def.reload;
  p.reloadActive = true;
  game.audio.play('reloadStart');
  return true;
}

function finishReload(game) {
  const p = game.player, def = WEAPONS[p.weapon], inv = game.inv[p.weapon];
  const need = def.mag - inv.mag;
  if (need <= 0) return;
  if (def.infinite) inv.mag = def.mag;
  else {
    const take = Math.min(need, inv.reserve);
    inv.mag += take;
    inv.reserve -= take;
  }
  game.audio.play('reloadEnd');
  p.reloadT = 0; p.reloadActive = false;
  if (game.mode === 'arena' && game.arena) game.arena.onLocalReloadFinished(game);
}

export function currentSpread(game) {
  const p = game.player, def = WEAPONS[p.weapon];
  let spread = lerp(def.spread, def.adsSpread, p.adsT);
  spread += p.bloom;
  if (p.speed2d > 1.2) spread += 0.011 * (p.sprinting ? 1.7 : 1);
  if (!p.onGround) spread += 0.02;
  spread *= (1 - 0.3 * p.crouchAmt);
  return spread;
}

export function tryFire(game) {
  const p = game.player;
  if (!p || p.dead || game.state !== 'playing') return false;
  if (game.mode === 'arena' && game.arena) return game.arena.fire(game);
  const def = WEAPONS[p.weapon], inv = game.inv[p.weapon];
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

  // basis
  const o = eyePos(p, new THREE.Vector3());
  aimBasis(p, _fwd, _right, _up);
  const spread = currentSpread(game);
  p.bloom = Math.min(0.022, p.bloom + 0.0038);
  const muzzleBase = _muzzle.copy(o).addScaledVector(_fwd, 0.85).addScaledVector(_right, 0.17).addScaledVector(_up, -0.13).clone();

  const tracerColor = WEAPON_GLOW[p.weapon];
  let anyHit = false, anyHead = false, anyKill = false;
  const pierced = new Set();
  const tracerCount = def.pellets > 1 ? 3 : 1;
  for (let pellet = 0; pellet < def.pellets; pellet++) {
    const ang = Math.random() * Math.PI * 2;
    const rad = Math.sqrt(Math.random()) * spread;
    _dir.copy(_fwd).addScaledVector(_right, Math.cos(ang) * rad).addScaledVector(_up, Math.sin(ang) * rad).normalize();
    const hl = Math.hypot(_dir.x, _dir.z) || 1e-4;
    const ux = _dir.x / hl, uz = _dir.z / hl;
    const maxS = def.range * Math.max(hl, 0.3);
    const wHit = game.world.raycast({ x: o.x, z: o.z }, { x: ux, z: uz }, maxS);
    let bestS = wHit.dist;
    let bestKind = wHit.kind;
    let bestOb = wHit.obstacle;
    let bestEnemy = null, bestSphere = null;
    for (const e of game.enemies) {
      if (e.dead || pierced.has(e)) continue;
      const spheres = e.getHitSpheres();
      for (const sp of spheres) {
        const t = raySphere(o, _dir, sp, sp.r);
        if (t > 0) {
          const s = t * hl;
          if (s < bestS) { bestS = s; bestKind = 'enemy'; bestEnemy = e; bestSphere = sp; bestOb = null; }
        }
      }
    }
    const point = new THREE.Vector3().copy(o).addScaledVector(_dir, bestS / hl);
    if (pellet < tracerCount) {
      game.tracers.spawn(p.weapon === 'rail' ? muzzleBase.clone() : (pellet === 0 ? muzzleBase.clone() : muzzleBase.clone().addScaledVector(_right, (pellet - 1) * 0.08)), point, tracerColor, p.weapon === 'rail' ? 0.075 : 0.028, p.weapon === 'rail' ? 0.16 : 0.07);
    }
    if (bestKind === 'enemy' && bestEnemy) {
      let dmg = def.damage * bestSphere.mult;
      if (p.weapon === 'shotgun') dmg *= clamp(1.12 - (bestS / def.range) * 0.7, 0.35, 1);
      const head = bestSphere.mult >= 1.4;
      const killed = bestEnemy.takeDamage(dmg, { weapon: p.weapon, head, point: point.clone() });
      anyHit = true;
      if (head) anyHead = true;
      if (killed) anyKill = true;
      game.particles.emit({ pos: point, count: 5, color: bestEnemy.accentHex || 0xffffff, color2: 0xffffff, speedMin: 1, speedMax: 4.5, life: 0.3, size: 0.24, jitter: 0.08, gravity: 4 });
      if (def.pierce) { pierced.add(bestEnemy); }
      else break;
    } else if (bestKind === 'barrel' && bestOb) {
      bestOb.hp -= def.damage * (p.weapon === 'shotgun' ? 0.45 : 1);
      game.particles.emit({ pos: point, count: 6, color: 0xffd27a, color2: 0xffffff, speedMin: 1, speedMax: 5.5, life: 0.3, size: 0.2, jitter: 0.05, gravity: 6 });
      if (bestOb.hp <= 0) explodeBarrel(game, bestOb);
      else if (Math.random() < 0.4) game.audio.play('hit', { vol: 0.5, rate: 0.7 });
    } else if (bestKind !== 'none') {
      game.particles.emit({ pos: point, count: 4, color: 0xfff0c0, color2: 0x9fd8ff, speedMin: 1, speedMax: 4.5, life: 0.28, size: 0.19, jitter: 0.05, gravity: 5 });
    }
  }
  if (anyHit) {
    game.stats.hits++;
    p.hitT = 0.24;
    game.ui.hitMarker(anyKill ? 'kill' : anyHead ? 'head' : 'hit');
    game.audio.play(anyKill ? 'kill' : anyHead ? 'headshot' : 'hit');
  }

  fireFeedback(game, p, def);
  return true;
}

// Recoil, viewmodel kick, muzzle audio/flash — shared by campaign and arena.
export function fireFeedback(game, p, def) {
  const adsK = 0.62 + 0.38 * (1 - p.adsT);
  p.recoilPitch += def.recoil * (0.7 + Math.random() * 0.3) * adsK;
  p.recoilYaw += (Math.random() - 0.5) * def.recoil * 0.65 * adsK;
  p.kickVel += def.kick * 12;
  p.kickRot = Math.min(0.35, p.kickRot + def.kick * 0.045);
  game.shake = Math.min(0.5, game.shake + def.kick * 0.035);
  if (p.weapon === 'shotgun') { p.pumpT = 0.46; setTimeoutSfx(game, 'pump', 0.2); }
  if (p.weapon === 'rail') { game.tracerGlow = 0.4; }
  game.audio.play(def.fireSound, { vol: 0.9, rate: 0.97 + Math.random() * 0.06 });
  if (game.vmLight) game.vmLight.intensity = 2.3;
}

function setTimeoutSfx(game, name, delay, opts) {
  game.timers.push({ t: delay, fn: () => game.audio.play(name, opts) });
}

export function updateWeapons(game, dt) {
  const p = game.player, inp = game.input;
  if (!p) return;
  // timers
  p.fireCD = Math.max(0, p.fireCD - dt);
  p.switchT = Math.max(0, p.switchT - dt);
  p.pumpT = Math.max(0, p.pumpT - dt);
  p.flashT = Math.max(0, p.flashT - dt);
  p.hitT = Math.max(0, p.hitT - dt);
  p.bloom = Math.max(0, p.bloom - dt * 0.032);
  p.kickRot = Math.max(0, p.kickRot - dt * 1.9);
  if (p.reloadT > 0) {
    p.reloadT -= dt;
    if (p.reloadT <= 0) finishReload(game);
  }
  // recoil recovery
  const rec = Math.min(1, dt * 7.5);
  p.recoilPitch = lerp(p.recoilPitch, 0, rec);
  p.recoilYaw = lerp(p.recoilYaw, 0, rec);

  const def = WEAPONS[p.weapon], inv = game.inv[p.weapon];
  // ADS
  const wantAds = inp.ads && p.switchT <= 0 && p.reloadT <= 0 && p.pendingFinal <= 0;
  p.adsT = clamp(p.adsT + (wantAds ? 1 : -1) * dt * 7.5, 0, 1);
  // ADS slows you
  // firing
  if (p.pendingFinal <= 0) {
    if (inp.firePressed) {
      inp.firePressed = false;
      if (p.pendingFinal <= 0) tryFire(game);
    }
    if (inp.fire && def.auto && p.pendingFinal <= 0) tryFire(game);
  } else {
    inp.firePressed = false;
  }
  // interact & reload are handled in game.js for key edges
  if (inv.mag <= 0 && p.reloadT <= 0 && p.fireCD <= 0 && (def.infinite || inv.reserve > 0) && p.lastShotT > 0 && game.time - p.lastShotT > 0.35 && game.time - p.lastShotT < 0.7 && !p.autoReloaded) {
    p.autoReloaded = true;
    startReload(game);
  }
  if (inv.mag > 0) p.autoReloaded = false;
}

export function updateViewModel(game, dt) {
  const p = game.player, vm = game.viewmodels;
  if (!p) return;
  const t = game.time;
  const def = WEAPONS[p.weapon];
  const m = vm.models[p.weapon];
  if (!m) return;
  for (const wid of WEAPON_ORDER) {
    const mm = vm.models[wid];
    if (mm) mm.group.visible = (wid === p.weapon) && vm.root.visible && !(wid === 'rail' && p.adsT > 0.72);
  }
  const g = m.group;
  const ads = easeOutCubic(clamp(p.adsT, 0, 1));
  // The rifle's opaque holo pane blocks the center of the screen while aiming;
  // fade it out so the sight housing frames a clear view.
  if (m.holo) {
    const fade = 1 - smoothstep(0.25, 0.6, ads);
    m.holo.visible = fade > 0.02;
    m.holo.traverse((o) => { if (o.isMesh) o.material.opacity = fade; });
  }
  const hip = def.hip, ad = def.ads;
  let x = lerp(hip[0], ad[0], ads);
  let y = lerp(hip[1], ad[1], ads);
  let z = lerp(hip[2], ad[2], ads);
  // bob
  const bobS = (1 - ads * 0.82) * p.bobAmt;
  x += Math.sin(p.bobPhase) * 0.016 * bobS;
  y += Math.abs(Math.cos(p.bobPhase)) * 0.014 * bobS - 0.006 * bobS;
  // breathing
  y += Math.sin(t * 1.5) * 0.0035 * (1 - ads * 0.7);
  x += Math.sin(t * 0.8) * 0.0025 * (1 - ads * 0.7);
  // sprint pose
  const sp = p.sprintAmt || 0;
  x -= 0.055 * sp * (1 - ads); y -= 0.045 * sp * (1 - ads); z += 0.03 * sp;
  // kick spring
  p.kickVel += (-p.kickPos * 150 - p.kickVel * 17) * dt;
  p.kickPos += p.kickVel * dt;
  z += p.kickPos * 0.048;
  // reload dip/tilt
  let rx = p.kickPos * 0.04 + p.kickRot * 0.6, ry = 0.025 * (1 - ads) + p.kickRot * 0.12, rz = 0;
  if (p.reloadT > 0) {
    const rp = clamp(1 - p.reloadT / p.reloadDur, 0, 1);
    const env = Math.sin(clamp(rp, 0, 1) * Math.PI);
    y -= env * 0.16; x += env * 0.02; z -= env * 0.02;
    rx += env * 0.42; ry += env * 0.3; rz += env * 0.28;
  }
  // switch dip
  if (p.switchT > 0) {
    const st = clamp(p.switchT / p.switchDur, 0, 1);
    const dip = st * st;
    y -= dip * 0.3; rx -= dip * 0.55; rz += dip * 0.2;
  }
  rz += sp * 0.2 - p.kickPos * 0.012;
  rx += Math.sin(t * 1.3) * 0.004 * (1 - ads);
  g.position.set(x, y, z);
  g.rotation.set(rx, lerp(0.03, 0, ads) + ry + sp * 0.24, rz);
  // shotgun pump
  if (m.pump) {
    const pk = p.pumpT > 0 ? Math.sin((1 - p.pumpT / 0.46) * Math.PI) : 0;
    m.pump.position.z = -0.43 + pk * 0.17;
  }
  // muzzle flash
  const flash = game.muzzleFlash;
  if (flash) {
    flash.visible = p.flashT > 0;
    if (flash.visible) {
      const k = p.flashT / 0.055;
      const fs = (def.kick > 1.5 ? 1.8 : def.kick > 1 ? 1.35 : 1.0) * (0.7 + (p.flashSeed || 0.5) * 0.7);
      flash.position.set(x + 0.0, y + 0.1, z - 0.78);
      flash.scale.setScalar(fs * (0.7 + 0.5 * k));
      flash.rotation.z = (p.flashSeed || 0) * 6.28 + t * 30;
    }
  }
  if (game.vmLight) game.vmLight.intensity = lerp(game.vmLight.intensity, 0.5, Math.min(1, dt * 14));
}

// ---------------------------------------------------------------------------
// Pickups
// ---------------------------------------------------------------------------
export function updatePickups(game, dt, t) {
  const p = game.player;
  for (const pk of game.pickups) {
    if (pk.taken) continue;
    pk.update(dt, t, game.camera);
    if (!p || p.dead) continue;
    const dx = p.pos.x - pk.x, dz = p.pos.z - pk.z;
    const d2 = dx * dx + dz * dz;
    const rad = pk.type === 'weapon' ? 1.7 : 1.4;
    if (d2 < rad * rad) collectPickup(game, pk);
  }
}

export function collectPickup(game, pk) {
  if (pk.taken) return false;
  const p = game.player;
  if (pk.type === 'weapon') {
    const id = pk.weaponId, inv = game.inv[id], def = WEAPONS[id];
    if (!inv.owned) {
      giveWeapon(game, id, { select: true });
      pk.collect();
      return true;
    }
    const add = def.ammoPerPickup * 2;
    if (inv.reserve >= def.maxReserve) {
      pickDeny(game, 'RESERVE FULL');
      return false;
    }
    inv.reserve = Math.min(def.maxReserve, inv.reserve + add);
    pk.collect();
    game.audio.play('pickup');
    game.stats.pickups++;
    game.ui.toast(`+${add} ${def.name} AMMO`, 'ammo', def.glow);
    return true;
  }
  if (pk.type === 'ammo' || pk.type === 'ammoBig') {
    const big = pk.type === 'ammoBig';
    const amounts = { rifle: big ? 75 : 30, shotgun: big ? 18 : 8, rail: big ? 7 : 3 };
    let gained = 0; const parts = [];
    for (const id of ['rifle', 'shotgun', 'rail']) {
      const inv = game.inv[id];
      if (!inv.owned) continue;
      const def = WEAPONS[id];
      const add = Math.min(def.maxReserve - inv.reserve, amounts[id]);
      if (add > 0) { inv.reserve += add; gained += add; parts.push(`${def.name.split('-')[0]} +${add}`); }
    }
    if (gained <= 0) { pickDeny(game, 'AMMO FULL'); return false; }
    pk.collect();
    game.audio.play('pickup');
    game.stats.pickups++;
    game.ui.toast(big ? `AMMO CACHE · ${parts.join('  ')}` : `AMMO · ${parts.join('  ')}`, 'ammo', 0xffd45c);
    return true;
  }
  if (pk.type === 'med') {
    if (p.hp >= p.maxHp - 0.5) { pickDeny(game, 'HEALTH FULL'); return false; }
    const heal = Math.min(40, p.maxHp - p.hp);
    p.hp += heal;
    pk.collect();
    game.audio.play('heal');
    game.stats.pickups++;
    game.ui.toast(`+${Math.round(heal)} HEALTH`, 'heal', 0x7dffb2);
    return true;
  }
  if (pk.type === 'armor') {
    if (p.armor >= p.maxArmor - 0.5) { pickDeny(game, 'PLATES FULL'); return false; }
    const add = Math.min(50, p.maxArmor - p.armor);
    p.armor += add;
    pk.collect();
    game.audio.play('heal', { rate: 0.8 });
    game.stats.pickups++;
    game.ui.toast(`+${Math.round(add)} ARMOR`, 'armor', 0x6fe8ff);
    return true;
  }
  return false;
}

function pickDeny(game, msg) {
  if (game.time - (game._lastDenyT || -10) < 1.4) return;
  game._lastDenyT = game.time;
  game.ui.toast(msg, 'deny', 0x9aa0b8);
  game.audio.play('deny', { vol: 0.4 });
}

// ---------------------------------------------------------------------------
// Damage & explosions
// ---------------------------------------------------------------------------
export function damagePlayer(game, amount, source = 'enemy') {
  const p = game.player;
  if (!p || p.dead || game.godMode || p.invuln > 0) return;
  let dmg = amount;
  if (p.armor > 0) {
    const absorbed = Math.min(p.armor, dmg * 0.6);
    p.armor -= absorbed;
    dmg -= absorbed;
  }
  p.hp -= dmg;
  p.hurtT = 0.5;
  p.invuln = 0.08;
  game.shake = Math.min(1.4, game.shake + 0.35);
  game.ui.damageFlash(Math.min(1, amount / 28));
  game.audio.play(p.armor > 0 && amount > 12 ? 'armorHit' : 'hurt', { vol: 0.9 });
  if (p.hp <= 0) {
    p.hp = 0;
    playerDie(game, source);
  }
}

export function playerDie(game, source) {
  const p = game.player;
  if (p.dead) return;
  p.dead = true;
  game.audio.play('death');
  game.onPlayerDeath(source);
}

export function explodeBarrel(game, ob) {
  if (!ob.alive) return;
  ob.alive = false;
  if (ob.mesh) ob.mesh.visible = false;
  game.stats.barrels++;
  const pos = new THREE.Vector3(ob.x, 0.85, ob.z);
  game.fx.explosion(pos, 2.3, 0xffe27a, 0xff4f2a);
  game.fx.ring({ x: ob.x, z: ob.z }, 7.5, 0xffa63d, 0.55);
  const pd = Math.hypot(game.player.pos.x - ob.x, game.player.pos.z - ob.z);
  game.audio.play('explosion', { vol: clamp(1.05 - pd / 55, 0.35, 1) });
  game.particles.emit({ pos: { x: ob.x, y: 0.9, z: ob.z }, count: 26, color: 0xffd166, color2: 0xff4a2a, speedMin: 2, speedMax: 11, up: 3.5, life: 0.8, size: 0.85, gravity: 5, jitter: 0.5, drag: 1.3, vary: 0.25 });
  game.particles.emit({ pos: { x: ob.x, y: 1.6, z: ob.z }, count: 16, color: 0x8a7a9c, color2: 0x2a2038, speedMin: 1, speedMax: 4.5, up: 4.2, life: 2.0, size: 2.0, gravity: -1.6, jitter: 0.8, drag: 0.6, vary: 0.35 });
  game.shake = Math.min(1.2, game.shake + clamp(0.8 - pd / 30, 0.1, 0.8));
  // chain other barrels
  for (const other of game.world.obstacles) {
    if (other.alive && other.kind === 'barrel' && other !== ob) {
      const d = Math.hypot(other.x - ob.x, other.z - ob.z);
      if (d < 5.0) game.pendingBarrels.push({ ob: other, t: 0.12 + d * 0.035 });
    }
  }
  // shred nearby enemies
  const enemies = game.enemies.slice();
  for (const e of enemies) {
    if (e.dead) continue;
    const d = Math.hypot(e.x - ob.x, e.z - ob.z);
    if (d < 6.4) {
      const dmg = 175 * (1 - d / 8.2);
      e.takeDamage(dmg, { weapon: 'barrel', head: false });
    }
  }
  // player splash
  const p = game.player;
  if (!p.dead && pd < 5.2) {
    const dmg = 48 * (game.diff.enemyDmg) * (1 - pd / 6.4);
    damagePlayer(game, dmg, 'barrel');
  }
}

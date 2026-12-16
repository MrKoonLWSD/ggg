import * as THREE from 'three';
import { buildTrooper, buildDrone, buildWarden } from './enemy_models.js';

export const ENEMY_DEFS = {
  grunt: {
    name: 'Kurogane Grunt', hp: 70, speed: 3.0, radius: 0.46, sight: 24, attackRange: 25,
    keepDist: 9, burst: 3, burstGap: 0.115, fireGap: 1.9, damage: 8, hitChance: 0.42, score: 100,
    dropAmmo: 0.32, dropMed: 0.16,
  },
  breacher: {
    name: 'Kurogane Breacher', hp: 210, speed: 2.05, radius: 0.68, sight: 23, attackRange: 17,
    keepDist: 6, burst: 4, burstGap: 0.13, fireGap: 2.4, damage: 9, hitChance: 0.38, score: 250,
    dropAmmo: 0.8, dropMed: 0.4,
  },
  drone: {
    name: 'Wasp Drone', hp: 46, speed: 4.2, radius: 0.5, sight: 26, attackRange: 25,
    keepDist: 10.5, burst: 2, burstGap: 0.2, fireGap: 1.65, damage: 6, hitChance: 0.38, score: 75,
    flying: true, hoverY: 2.55, dropAmmo: 0.2, dropMed: 0.08,
  },
  boss: {
    name: 'WARDEN', hp: 1500, speed: 1.85, radius: 1.15, sight: 100, attackRange: 90,
    keepDist: 10, burst: 5, burstGap: 0.095, fireGap: 2.3, damage: 9, hitChance: 0.34, score: 1500,
    dropAmmo: 0, dropMed: 0,
  },
};

const _muzzle = new THREE.Vector3();

export class Enemy {
  constructor(game, type, x, z, opts = {}) {
    this.game = game;
    this.world = game.world;
    this.def = ENEMY_DEFS[type];
    this.type = type;
    this.isBoss = type === 'boss';
    this.x = x; this.z = z;
    this.radius = this.def.radius;
    this.flying = !!this.def.flying;
    this.time = 0;
    this.phase = Math.random() * Math.PI * 2;

    // spawn position may be nudged out of props/walls
    if (this.world.collidesCircle(this.x, this.z, this.radius)) {
      const cell = this.world.cellOf(this.x, this.z);
      const free = this.world.nearestFreeCell(cell.c, cell.r, true);
      const p = this.world.cellCenter(free.c, free.r);
      this.x = p.x; this.z = p.z;
    }

    const theme = this.world.theme;
    let built;
    if (this.isBoss) built = buildWarden();
    else if (type === 'drone') built = buildDrone(theme.neon[(theme.neon.length > 1 ? 1 : 0)], theme.enemyDark);
    else if (type === 'breacher') built = buildTrooper(theme.key === 'heaven' ? 0xffc65c : 0xff8a3d, 0x241a34, { bulky: true });
    else built = buildTrooper(theme.enemyColor, theme.enemyDark);

    this.root = built.root;
    this.rig = built.rig;
    this.parts = built.parts;
    this.flashMats = built.flashMats;
    this.scale = built.scale;
    this.spheres = built.spheres;
    this.accentHex = built.accentHex;
    this.isDrone = built.isDrone;
    this.baseYaw = opts.yaw ?? Math.atan2(-(game.world.playerStart.x - x), -(game.world.playerStart.z - z));
    if (opts.yaw === undefined) this.baseYaw += (Math.random() - 0.5) * 0.8;
    this.root.rotation.y = this.baseYaw;
    this.root.position.set(this.x, this.def.hoverY ?? 0, this.z);
    this.world.root.add(this.root);

    this.maxHp = Math.round(this.def.hp * game.diff.enemyHp * (opts.hpMult ?? 1));
    if (this.isBoss && opts.hp) this.maxHp = opts.hp;
    this.hp = this.maxHp;
    this.alive = true;
    this.dead = false;
    this.alerted = !!opts.alerted;
    this.stagger = 0;
    this.flash = 0;
    this.deathT = 0;
    this.idleT = Math.random() * 4;
    this.path = [];
    this.pathTimer = Math.random() * 0.3;
    this.fireTimer = 0.7 + Math.random() * 0.8;
    this.burstLeft = 0;
    this.burstTimer = 0;
    this.walkPhase = Math.random() * 6;
    this.moveAmt = 0;
    this.recoil = 0;
    this.stuckT = 0;
    this.strafeDir = Math.random() < 0.5 ? 1 : -1;
    this.strafeTimer = 1.2 + Math.random() * 1.8;
    this.shotIndex = 0;
    this.fallSide = opts.fallSide ?? 1;

    if (this.isBoss) {
      this.bossPhase = 1;
      this.rocketTimer = 4.8;
      this.rocketBurst = 0;
      this.rocketGap = 0;
      this.stompTimer = 3.8;
      this.root.scale.setScalar(1.0);
    }
    // spawn-in pop
    this.spawnT = 0;
  }

  getHitSpheres() {
    const cos = Math.cos(this.root.rotation.y), sin = Math.sin(this.root.rotation.y);
    const s = this.scale, baseY = this.root.position.y;
    const out = [];
    for (const sp of this.spheres) {
      const ox = sp.o[0] * s, oy = sp.o[1] * s, oz = sp.o[2] * s;
      out.push({
        name: sp.name, r: sp.r * s, mult: sp.mult,
        x: this.x + ox * cos + oz * sin,
        y: baseY + oy,
        z: this.z - ox * sin + oz * cos,
      });
    }
    return out;
  }

  getMuzzleWorld(side = 0) {
    this.root.updateMatrixWorld(true);
    let obj = this.parts.muzzle;
    if (this.isBoss) obj = this.parts.cannons[Math.abs(side) % this.parts.cannons.length];
    return obj.getWorldPosition(_muzzle).clone();
  }

  alert() {
    if (this.alerted || this.dead) return;
    this.alerted = true;
    this.pathTimer = 0;
    this.fireTimer = 0.55 + Math.random() * 0.55;
  }

  faceTowards(dx, dz, dt, speed) {
    const target = Math.atan2(-dx, -dz);
    let d = target - this.root.rotation.y;
    d = Math.atan2(Math.sin(d), Math.cos(d));
    this.root.rotation.y += d * Math.min(1, dt * speed);
  }

  applyFlash() {
    const v = this.flash > 0 ? Math.min(1, this.flash / 0.11) : 0;
    for (const m of this.flashMats) {
      m.emissive.setRGB(1, 1, 1);
      m.emissiveIntensity = v * 2.6;
    }
  }

  takeDamage(amount, info = {}) {
    if (this.dead) return false;
    this.hp -= amount;
    this.flash = 0.11;
    if (!this.alerted) this.alert();
    if (this.hp <= 0) {
      this.hp = 0;
      this.die(info);
      return true;
    }
    if (!this.isBoss && this.type !== 'breacher') this.stagger = Math.max(this.stagger, 0.15);
    return false;
  }

  die(info = {}) {
    if (this.dead) return;
    this.dead = true;
    this.alive = false;
    this.deathT = 0;
    this.game.onEnemyKilled(this, info);
  }

  update(dt) {
    this.time += dt;
    if (this.spawnT < 1) this.spawnT = Math.min(1, this.spawnT + dt * 3);
    if (this.dead) { this.updateDeath(dt); return; }
    if (this.flash > 0) this.flash = Math.max(0, this.flash - dt);
    this.applyFlash();
    if (this.isBoss) { this.updateBoss(dt); return; }
    if (this.stagger > 0) {
      this.stagger -= dt;
      this.updateVisual(dt, false);
      return;
    }

    const g = this.game, p = g.player, world = this.world;
    const dx = p.pos.x - this.x, dz = p.pos.z - this.z;
    const dist = Math.hypot(dx, dz) || 0.001;

    if (!this.alerted) {
      const canSee = !p.dead && dist < this.def.sight && world.hasLineOfSight(this.x, this.z, p.pos.x, p.pos.z);
      if (!p.dead && (canSee || (dist < 5.2 && g.state === 'playing'))) this.alert();
      if (!this.alerted) {
        this.idleT += dt;
        this.root.rotation.y = this.baseYaw + Math.sin(this.idleT * 0.55 + this.phase) * 0.55;
        this.updateVisual(dt, false);
        return;
      }
    }
    if (p.dead) { this.updateVisual(dt, false); return; }

    this.faceTowards(dx, dz, dt, 7.0);
    const los = world.hasLineOfSight(this.x, this.z, p.pos.x, p.pos.z);
    const keep = this.def.keepDist;
    this.pathTimer -= dt;
    if (this.pathTimer <= 0) {
      const c = world.cellOf(this.x, this.z), pc = world.cellOf(p.pos.x, p.pos.z);
      this.path = world.findPath(c.c, c.r, pc.c, pc.r);
      this.pathTimer = 0.5 + Math.random() * 0.3;
    }

    let wantMove = false, sp = this.def.speed * g.diff.enemySpeed, mx = 0, mz = 0;
    if (!los || dist > keep + 1.8) {
      while (this.path.length && Math.hypot(this.path[0].x - this.x, this.path[0].z - this.z) < 0.78) this.path.shift();
      if (this.path.length) { mx = this.path[0].x - this.x; mz = this.path[0].z - this.z; }
      else { mx = dx; mz = dz; }
      const l = Math.hypot(mx, mz) || 1; mx /= l; mz /= l;
      if (this.isDrone && los) {
        // drift sideways while closing in
        mx += (-dz / dist) * this.strafeDir * 0.42; mz += (dx / dist) * this.strafeDir * 0.42;
        const l2 = Math.hypot(mx, mz) || 1; mx /= l2; mz /= l2;
        sp *= 0.85;
      } else if (los) sp *= 0.8;
      wantMove = true;
    } else if (this.isDrone) {
      this.strafeTimer -= dt;
      if (this.strafeTimer <= 0) { this.strafeDir *= -1; this.strafeTimer = 1.2 + Math.random() * 1.8; }
      if (dist < keep - 3.2) { mx = -dx / dist; mz = -dz / dist; sp *= 0.7; }
      else { mx = (-dz / dist) * this.strafeDir; mz = (dx / dist) * this.strafeDir; sp *= 0.65; }
      wantMove = true;
    } else if (dist < keep - 3) {
      mx = -dx / dist * 0.6; mz = -dz / dist * 0.6; sp *= 0.45; wantMove = true;
    }

    // very light separation so squads fan out
    if (wantMove) {
      for (const o of g.enemies) {
        if (o === this || o.dead || !o.alerted) continue;
        const ox = this.x - o.x, oz = this.z - o.z, od = Math.hypot(ox, oz);
        if (od > 0.01 && od < 1.4) { mx += (ox / od) * (1.4 - od) * 1.2; mz += (oz / od) * (1.4 - od) * 1.2; }
      }
    }

    let moved = false;
    if (wantMove) {
      const bx = this.x, bz = this.z;
      world.moveCircle(this, mx * sp * dt, mz * sp * dt, this.radius);
      moved = Math.hypot(this.x - bx, this.z - bz) > 0.004;
      if (!moved) {
        this.stuckT += dt;
        if (this.stuckT > 0.35) { this.pathTimer = 0; if (this.path.length > 1) this.path.shift(); this.stuckT = 0; }
      } else this.stuckT = 0;
    }
    this.root.position.x = this.x;
    this.root.position.z = this.z;
    this.updateVisual(dt, moved);

    // shooting
    if (los && dist < this.def.attackRange) {
      if (this.burstLeft > 0) {
        this.burstTimer -= dt;
        while (this.burstLeft > 0 && this.burstTimer <= 0) {
          this.burstTimer += this.def.burstGap;
          this.burstLeft--;
          g.enemyShoot(this, dx, dz, dist, los);
          this.recoil = 1;
        }
      } else {
        this.fireTimer -= dt;
        if (this.fireTimer <= 0) {
          this.burstLeft = this.def.burst;
          this.burstTimer = 0;
          this.fireTimer = this.def.fireGap * (0.85 + Math.random() * 0.3);
        }
      }
    } else {
      this.fireTimer = Math.max(this.fireTimer, 0.4);
    }
  }

  updateVisual(dt, moved) {
    this.recoil = Math.max(0, this.recoil - dt * 6.5);
    const targetAmt = moved ? 1 : 0;
    this.moveAmt += (targetAmt - this.moveAmt) * Math.min(1, dt * 8);
    if (this.isBoss) { this._visualBoss(dt, moved); return; }
    if (this.isDrone) {
      this.rig.position.y = Math.sin(this.time * 2.5 + this.phase) * 0.14;
      this.rig.rotation.z = -this.strafeDir * 0.2 * this.moveAmt + Math.sin(this.time * 1.7 + this.phase) * 0.045;
      this.rig.rotation.x = 0.1 * this.moveAmt + this.recoil * 0.09;
      this.rig.position.z = this.recoil * 0.16;
      return;
    }
    this.walkPhase += dt * (moved ? this.def.speed * 2.9 : 1.3);
    const swing = Math.sin(this.walkPhase);
    const p = this.parts;
    p.legL.rotation.x = swing * 0.72 * this.moveAmt;
    p.legR.rotation.x = -swing * 0.72 * this.moveAmt;
    p.armL.rotation.x = 1.22 + swing * 0.05 * this.moveAmt;
    p.armR.rotation.x = 1.08 - this.recoil * 0.12;
    this.rig.position.y = Math.abs(Math.cos(this.walkPhase)) * 0.055 * this.moveAmt + Math.sin(this.time * 2.1 + this.phase) * 0.018;
    this.rig.position.z = this.recoil * 0.085;
    this.rig.rotation.x = 0.045 * this.moveAmt;
  }

  _visualBoss(dt, moved) {
    const p = this.parts;
    this.walkPhase += dt * (moved ? 2.8 : 0.9);
    const swing = Math.sin(this.walkPhase);
    p.legs[0].rotation.x = swing * 0.46 * this.moveAmt;
    p.legs[1].rotation.x = -swing * 0.46 * this.moveAmt;
    this.rig.position.y = Math.abs(Math.cos(this.walkPhase)) * 0.07 * this.moveAmt + Math.sin(this.time * 1.6 + this.phase) * 0.035;
    this.rig.position.z = this.recoil * 0.11;
    this.rig.rotation.x = 0.045 * this.moveAmt;
    this.rig.rotation.z = swing * 0.03 * this.moveAmt;
    if (this.bossPhase >= 3) this.rig.position.x = Math.sin(this.time * 46) * 0.014; else this.rig.position.x = 0;
    const pulse = 1 + 0.1 * Math.sin(this.time * (this.bossPhase >= 3 ? 10 : 5.5));
    p.core.scale.setScalar(pulse);
    p.coreMat.color.setHex(this.bossPhase === 3 ? 0xff3529 : this.bossPhase === 2 ? 0xff8a3a : 0xffb347);
    p.eyeMat.color.setHex(this.bossPhase >= 2 ? 0xff2a2a : 0xff5a4a);
  }

  updateBoss(dt) {
    const g = this.game, p = g.player, world = this.world;
    const ratio = this.hp / this.maxHp;
    const newPhase = ratio < 0.32 ? 3 : ratio < 0.62 ? 2 : 1;
    if (newPhase !== this.bossPhase) {
      this.bossPhase = newPhase;
      this.rocketTimer = Math.min(this.rocketTimer, 2.0);
      g.onBossPhase(this, newPhase);
    }
    const dx = p.pos.x - this.x, dz = p.pos.z - this.z;
    const dist = Math.hypot(dx, dz) || 0.001;
    this.faceTowards(dx, dz, dt, 2.6);
    const los = world.hasLineOfSight(this.x, this.z, p.pos.x, p.pos.z);
    this.pathTimer -= dt;
    if (this.pathTimer <= 0) {
      const c = world.cellOf(this.x, this.z), pc = world.cellOf(p.pos.x, p.pos.z);
      this.path = world.findPath(c.c, c.r, pc.c, pc.r);
      this.pathTimer = 0.9 + Math.random() * 0.3;
    }
    let wantMove = false, sp = this.def.speed * g.diff.enemySpeed * (this.bossPhase === 3 ? 1.25 : 1), mx = 0, mz = 0;
    if (!los || dist > 11) {
      while (this.path.length && Math.hypot(this.path[0].x - this.x, this.path[0].z - this.z) < 1.0) this.path.shift();
      if (this.path.length) { mx = this.path[0].x - this.x; mz = this.path[0].z - this.z; }
      else { mx = dx; mz = dz; }
      const l = Math.hypot(mx, mz) || 1; mx /= l; mz /= l; wantMove = true;
    }
    let moved = false;
    if (wantMove) {
      const bx = this.x, bz = this.z;
      world.moveCircle(this, mx * sp * dt, mz * sp * dt, this.radius);
      moved = Math.hypot(this.x - bx, this.z - bz) > 0.005;
      if (!moved) { this.pathTimer = 0; if (this.path.length > 1) this.path.shift(); }
    }
    this.root.position.x = this.x; this.root.position.z = this.z;
    this.updateVisual(dt, moved);

    if (p.dead) return;

    // rocket barrage (phases 2 + 3)
    if (this.rocketBurst > 0) {
      this.rocketGap -= dt;
      while (this.rocketBurst > 0 && this.rocketGap <= 0) {
        this.rocketGap += 0.3;
        const k = this.rocketBurst - 1;
        this.rocketBurst--;
        const ang = k * 2.2 + this.time;
        const off = k === 0 ? 0 : 2.6;
        g.spawnRocket(p.pos.x + Math.cos(ang) * off, p.pos.z + Math.sin(ang) * off);
      }
    }
    if (this.bossPhase >= 2) {
      this.rocketTimer -= dt;
      if (this.rocketTimer <= 0) {
        this.rocketBurst = this.bossPhase === 3 ? 4 : 3;
        this.rocketGap = 0;
        this.rocketTimer = this.bossPhase === 3 ? 4.3 : 5.8;
      }
    }
    // close-range shockwave stomp
    this.stompTimer -= dt;
    if (this.bossPhase >= 2 && this.stompTimer <= 0 && dist < 6.2) {
      this.stompTimer = 4.2;
      g.bossStomp(this);
    }

    // cannon bursts
    if (los && dist < 90) {
      if (this.burstLeft > 0) {
        this.burstTimer -= dt;
        while (this.burstLeft > 0 && this.burstTimer <= 0) {
          this.burstTimer += this.def.burstGap * (this.bossPhase === 3 ? 0.78 : 1);
          this.burstLeft--;
          g.enemyShoot(this, dx, dz, dist, los);
          this.recoil = 1;
        }
      } else {
        this.fireTimer -= dt;
        if (this.fireTimer <= 0) {
          this.burstLeft = this.bossPhase === 3 ? 7 : 5;
          this.burstTimer = 0;
          this.fireTimer = this.bossPhase === 3 ? 1.4 : this.bossPhase === 2 ? 1.8 : 2.3;
        }
      }
    } else {
      this.fireTimer = Math.max(this.fireTimer, 0.3);
    }
  }

  updateDeath(dt) {
    this.deathT += dt;
    const t = this.deathT;
    if (this.isDrone) {
      this.root.position.y -= dt * (1.2 + t * 7);
      this.rig.rotation.x += dt * 3.2;
      this.rig.rotation.z += dt * 6.5;
      this.rig.rotation.y += dt * 4.2;
      if (t > 1.5) this.root.visible = false;
    } else {
      const k = 1 - Math.pow(1 - Math.min(1, t / (this.isBoss ? 0.9 : 0.55)), 2);
      this.rig.rotation.x = -k * 1.45 * this.fallSide;
      this.rig.rotation.z = k * 0.14;
      this.root.position.y = -k * 0.16;
      if (t > (this.isBoss ? 3.0 : 2.2)) this.root.visible = false;
    }
  }
}

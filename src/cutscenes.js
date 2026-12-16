import * as THREE from 'three';
import { OUTLINE_MAT, lerp, clamp, easeOutCubic, easeInOutCubic } from './gfx.js';
import {
  buildHeli, buildMaglev, buildTrack, buildVtol, buildHydrofoil, buildWake, buildDropship,
  buildFigure, buildHoloMira, buildMissileModel,
} from './cutscene_models.js';
import { buildWarden } from './enemy_models.js';

const _v = new THREE.Vector3();

function disposeObj(root) {
  const mats = new Set();
  root.traverse((o) => {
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

// ---------------------------------------------------------------------------
// Base class: timeline of lines + events, camera keyframes, FX helpers
// ---------------------------------------------------------------------------
class Cutscene {
  constructor(game, kind, spec) {
    this.game = game;
    this.kind = kind;
    this.spec = spec;
    this.t = 0;
    this.duration = spec.duration;
    this.lines = spec.lines || [];
    this.lineIdx = 0;
    this.root = new THREE.Group();
    this.root.name = 'cutscene-' + kind;
    game.scene.add(this.root);
    this.camKeys = [];
    this.events = [];
    this.eventIdx = 0;
    this.shakeAmt = 0;
    this.shakeT = 0;
    this.pos = new THREE.Vector3();
    this.look = new THREE.Vector3();
    this.fov = 68;
    this._smokeAcc = 0;
    this.build();
    this.events.sort((a, b) => a.t - b.t);
  }

  at(t, fn) { this.events.push({ t, fn }); }
  setCam(t, pos, look, fov = 68) {
    this.camKeys.push({ t, pos: new THREE.Vector3(...pos), look: new THREE.Vector3(...look), fov });
  }
  kick(amount, decay = 2.6) { this.shakeAmt = Math.max(this.shakeAmt, amount); this.shakeDecay = decay; }
  sfx(name, opts) { this.game.audio.play(name, opts); }
  boom(pos, scale = 2, colorA = 0xffe27a, colorB = 0xff5b3d) {
    this.game.fx.explosion(new THREE.Vector3(pos.x, pos.y, pos.z), scale, colorA, colorB);
  }
  ring(pos, scale = 4, color = 0x7af7ff, life = 0.6) {
    this.game.fx.ring({ x: pos.x, z: pos.z }, scale, color, life);
  }
  fireAt(pos, scale = 1, withSmoke = true) {
    const p = this.game.particles;
    p.emit({
      pos: { x: pos.x + (Math.random() - 0.5) * 0.8 * scale, y: pos.y, z: pos.z + (Math.random() - 0.5) * 0.8 * scale },
      count: 7, color: 0xffd166, color2: 0xff4a2a, speedMin: 0.8, speedMax: 3.4 * scale, up: 2.0 * scale,
      life: 0.65, size: 0.85 * scale, gravity: -1.4, jitter: 0.5 * scale, drag: 1.3, vary: 0.25,
    });
    if (withSmoke) p.emit({
      pos: { x: pos.x, y: pos.y + 0.9 * scale, z: pos.z },
      count: 4, color: 0x6a5f82, color2: 0x1c1630, speedMin: 0.3, speedMax: 1.2 * scale, up: 2.4 * scale,
      life: 2.2, size: 1.9 * scale, gravity: -1.5, jitter: 0.8 * scale, drag: 0.6, vary: 0.35,
    });
  }
  sparks(pos, color = 0xffd166, count = 14, speed = 6) {
    this.game.particles.emit({ pos, count, color, color2: 0xffffff, speedMin: speed * 0.3, speedMax: speed, life: 0.5, size: 0.32, gravity: 9, jitter: 0.2, drag: 0.8, vary: 0.2 });
  }
  splash(pos, scale = 1, color = 0x9fe8ff) {
    this.game.particles.emit({ pos, count: 22, color, color2: 0xffffff, speedMin: 2, speedMax: 8 * scale, up: 7 * scale, life: 0.9, size: 0.55 * scale, gravity: 12, jitter: 0.6, drag: 0.4, vary: 0.2 });
  }

  update(dt, camera) {
    this.t += dt;
    while (this.lineIdx < this.lines.length && this.t >= this.lines[this.lineIdx].t) {
      const l = this.lines[this.lineIdx++];
      this.game.showSubtitle({ s: l.s, text: l.text, dur: l.dur });
    }
    while (this.eventIdx < this.events.length && this.t >= this.events[this.eventIdx].t) {
      const ev = this.events[this.eventIdx++];
      try { ev.fn(); } catch (e) { console.error('cutscene event', e); }
    }
    this.updateScene(dt);
    this.updateCamera(camera, dt);
    return this.t >= this.duration;
  }

  _camBase(camPos, camLook) {
    const keys = this.camKeys;
    if (!keys.length) return 68;
    if (this.t <= keys[0].t) { camPos.copy(keys[0].pos); camLook.copy(keys[0].look); return keys[0].fov; }
    for (let i = 0; i < keys.length - 1; i++) {
      const a = keys[i], b = keys[i + 1];
      if (this.t <= b.t) {
        let u = (this.t - a.t) / Math.max(1e-4, b.t - a.t);
        u = u * u * (3 - 2 * u);
        camPos.lerpVectors(a.pos, b.pos, u);
        camLook.lerpVectors(a.look, b.look, u);
        return lerp(a.fov, b.fov, u);
      }
    }
    const last = keys[keys.length - 1];
    camPos.copy(last.pos); camLook.copy(last.look);
    return last.fov;
  }

  updateCamera(camera, dt) {
    this.updateCam(dt);
    const t = this.t;
    this.pos.x += Math.sin(t * 0.7) * 0.04;
    this.pos.y += Math.sin(t * 1.1 + 1.3) * 0.03;
    if (this.shakeAmt > 0.001) {
      this.shakeT += dt;
      const s = this.shakeAmt;
      this.pos.x += Math.sin(this.shakeT * 61) * 0.16 * s;
      this.pos.y += Math.sin(this.shakeT * 73 + 1.2) * 0.13 * s;
      this.pos.z += Math.cos(this.shakeT * 57) * 0.14 * s;
      this.look.x += Math.sin(this.shakeT * 67 + 0.5) * 0.3 * s;
      this.look.y += Math.cos(this.shakeT * 71) * 0.24 * s;
      this.shakeAmt = Math.max(0, this.shakeAmt - dt * (this.shakeDecay || 2.6));
    }
    camera.position.copy(this.pos);
    camera.lookAt(this.look);
    if (this.shakeAmt > 0.001) camera.rotateZ(Math.sin(this.shakeT * 49) * 0.02 * this.shakeAmt);
    if (Math.abs(camera.fov - this.fov) > 0.01) { camera.fov = this.fov; camera.updateProjectionMatrix(); }
    camera.updateMatrixWorld();
  }

  updateCam() {
    this.fov = this._camBase(this.pos, this.look);
  }

  dispose() {
    this.game.scene.remove(this.root);
    disposeObj(this.root);
  }
}

// ===========================================================================
// 1. COLD OPEN — Kingfisher is shot down over Pier 9
// ===========================================================================
class ChopperCutscene extends Cutscene {
  build() {
    const { ex, ez } = this.game.pad();
    this.ex = ex; this.ez = ez;
    this.accent = this.game.level.theme.cutscene.accent;
    this.heli = buildHeli(0x35f2ff);
    this.root.add(this.heli.group);
    this.hitT = 5.1;
    this.crashT = 6.35;
    this.hover = new THREE.Vector3(ex, 8.5, ez - 1.3);
    this.start = new THREE.Vector3(ex - 15, 27, ez - 30);
    this.crashed = false;
    this.wreckPos = new THREE.Vector3(ex + 2.3, 0, ez + 2.4);
    this.heli.group.position.copy(this.start);

    // incoming missile
    this.missile = buildMissileModel(0xfff0c0);
    this.missile.visible = false;
    this.root.add(this.missile);
    this.missileStart = new THREE.Vector3(ex + 42, 15, ez - 55);
    this.missileT = -1;
    this.trailAcc = 0;

    // burning wreck (shown after crash) — reuse heli model, just darker tilt
    this.fireAcc = 0;
    this.spinV = new THREE.Vector3(7.5, 1.5, 6.5);
    this.crashPos = new THREE.Vector3(ex + 2.3, 1.9, ez + 2.4);

    // camera
    this.setCam(0, [ex - 11.2, 2.2, ez + 0.2], [ex - 12, 12, ez - 20], 64);
    this.setCam(2.2, [ex - 11.0, 2.3, ez + 0.4], [this.hover.x, this.hover.y - 0.4, this.hover.z], 60);
    this.setCam(4.4, [ex - 10.8, 2.3, ez + 0.6], [this.hover.x, this.hover.y - 0.6, this.hover.z], 58);
    this.setCam(5.25, [ex - 11.4, 2.5, ez + 1.0], [ex + 2.5, 6.2, ez + 1.8], 60);
    this.setCam(6.4, [ex - 11.6, 2.4, ez + 1.2], [this.wreckPos.x, 1.8, this.wreckPos.z], 60);
    this.setCam(9.2, [ex - 11.2, 2.2, ez + 1.6], [this.wreckPos.x, 1.6, this.wreckPos.z], 58);
    this.setCam(this.duration, [ex - 11.0, 2.2, ez + 1.8], [this.wreckPos.x, 1.8, this.wreckPos.z], 60);

    this.at(2.6, () => this.sfx('rotor', { vol: 0.7 }));
    this.at(3.7, () => this.sfx('missile', { vol: 0.9 }));
    this.at(4.05, () => {
      this.missile.visible = true;
      this.missileT = 0;
      this.sfx('alarm', { vol: 0.35 });
    });
    this.at(this.hitT, () => {
      const hp = this.heli.group.position.clone();
      this.boom(hp, 2.6, 0xfff0a0, 0xff5b3d);
      this.boom(hp.clone().add(new THREE.Vector3(1.6, 0.8, 0.4)), 1.6, 0xffd166, 0xff3b2a);
      this.sparks(hp, 0xffd166, 26, 11);
      this.sfx('explosion', { vol: 1 });
      this.kick(1.0, 2.2);
      this.missile.visible = false;
      // knock the heli into a death spiral
      const dir = new THREE.Vector3().subVectors(this.crashPos, hp);
      this.spinStart = hp.clone();
      this.spinT = 0;
      this.spinDur = this.crashT - this.hitT;
      this.spinAxis = new THREE.Vector3(Math.cos(0.3), Math.sin(0.4), Math.sin(0.3)).normalize();
      this.hit = true;
    });
    this.at(this.crashT, () => {
      this.crashed = true;
      const wp = this.crashPos.clone();
      this.boom(wp, 3.0, 0xffe27a, 0xff4a2a);
      this.boom(wp.clone().add(new THREE.Vector3(-1.6, 0, -1.0)), 1.8, 0xffd166, 0xff3b2a);
      this.ring(wp, 8, 0xff7a3d, 0.7);
      this.sparks(wp.clone().add(new THREE.Vector3(0, 0.6, 0)), 0xffc45c, 34, 13);
      this.sfx('explosion', { vol: 1 });
      this.sfx('farBoom', { vol: 0.7 });
      this.kick(1.15, 1.9);
      this.heli.beam.visible = false;
      this.heli.spot.intensity = 20;
    });
    this.at(8.2, () => { this.sfx('fireCrackle', { vol: 0.5 }); });
  }

  updateScene(dt) {
    const t = this.t, ex = this.ex, ez = this.ez;
    const h = this.heli;
    if (!this.hit) {
      // approach then hover
      const u = clamp(t / 3.9, 0, 1);
      const e = easeOutCubic(u);
      h.group.position.lerpVectors(this.start, this.hover, e);
      if (u >= 1) {
        h.group.position.x = this.hover.x + Math.sin(t * 1.2) * 0.35;
        h.group.position.y = this.hover.y + Math.sin(t * 2.1) * 0.22;
      }
      h.group.rotation.z = Math.sin(t * 1.4) * 0.045 - (1 - e) * 0.12;
      h.group.rotation.x = 0.16 * (1 - e) + Math.sin(t * 1.7) * 0.025;
      h.group.rotation.y = (1 - e) * -0.25;
      h.rotor.rotation.y += dt * 26;
      h.tailRotor.rotation.x += dt * 34;
      h.beam.rotation.z = Math.sin(t * 0.9) * 0.18;
      h.beam.material.opacity = 0.12 + 0.06 * Math.sin(t * 5);
    } else if (!this.crashed) {
      this.spinT += dt;
      const u = clamp(this.spinT / this.spinDur, 0, 1);
      const fall = u * u;
      h.group.position.x = lerp(this.spinStart.x, this.crashPos.x, easeOutCubic(u)) + Math.sin(this.spinT * 8) * 0.25;
      h.group.position.z = lerp(this.spinStart.z, this.crashPos.z, easeOutCubic(u));
      h.group.position.y = lerp(this.spinStart.y, this.crashPos.y, fall);
      h.group.rotateOnAxis(this.spinAxis, dt * (5.5 * (1 - u * 0.5)));
      h.rotor.rotation.y += dt * (20 * (1 - u) + 2);
      h.tailRotor.rotation.x += dt * 8 * (1 - u);
      h.spot.intensity = 50;
      this._smokeAcc += dt;
      if (this._smokeAcc > 0.035) {
        this._smokeAcc = 0;
        this.fireAt(h.group.position, 1.25);
      }
    } else {
      // burning wreck rests on the pad
      h.group.position.copy(this.crashPos);
      h.group.rotation.set(0.5, 0.7, -0.95);
      h.rotor.rotation.y += dt * 0.5;
      this.fireAcc += dt;
      if (this.fireAcc > 0.07) {
        this.fireAcc = 0;
        this.fireAt(new THREE.Vector3(this.wreckPos.x + (Math.random() - 0.5) * 2.2, 2.0, this.wreckPos.z + (Math.random() - 0.5) * 2.2), 1.35);
      }
    }
    // missile flight
    if (this.missileT >= 0 && this.missileT < 1) {
      this.missileT += dt / 0.62;
      const target = h.group.position;
      const u = clamp(this.missileT, 0, 1);
      const e = u * u;
      this.missile.position.lerpVectors(this.missileStart, target, e);
      this.missile.lookAt(target);
      this.missile.rotateZ(this.t * 12);
      this.trailAcc += dt;
      if (this.trailAcc > 0.018) {
        this.trailAcc = 0;
        this.game.particles.emit({
          pos: { x: this.missile.position.x, y: this.missile.position.y, z: this.missile.position.z },
          count: 2, color: 0xffc45c, color2: 0xff5533, speedMin: 0.2, speedMax: 1.2, life: 0.55, size: 0.62, jitter: 0.15, drag: 1.8,
        });
      }
    }
    // pad lights get tinted by flames
    if (this.crashed && this.game.world.extractionPad) {
      // pulse handled by world
    }
  }
}

// ===========================================================================
// 2. DEAD LINE — Vanta blows the maglev
// ===========================================================================
class TrainCutscene extends Cutscene {
  build() {
    const { ex, ez } = this.game.pad();
    this.ex = ex; this.ez = ez;
    this.theme = this.game.level.theme;
    this.accent = this.theme.cutscene.accent;
    this.trackZ = ez - 4.5;
    const track = buildTrack(200, this.accent);
    track.position.set(ex, 0, this.trackZ);
    this.root.add(track);

    // boarding jet-bridge from the pad to the train door
    const bridge = new THREE.Group();
    const bMat = new THREE.MeshToonMaterial ? null : null;
    this.bridge = bridge;
    // simple bridge deck built with plain meshes
    const deckMat = new THREE.MeshBasicMaterial({ color: 0x2a1f3d });
    const deck = new THREE.Mesh(new THREE.BoxGeometry(2.0, 0.16, 3.4), deckMat);
    deck.position.set(ex, 2.85, ez - 2.4); deck.rotation.x = 0.04;
    this.root.add(deck);
    const lightStrip = new THREE.Mesh(new THREE.BoxGeometry(1.9, 0.05, 0.16), new THREE.MeshBasicMaterial({ color: 0xffd27a, fog: false }));
    lightStrip.position.set(ex, 2.97, ez - 3.9); this.root.add(lightStrip);
    this.deckMat = deckMat;

    this.train = buildMaglev(this.accent);
    this.train.group.position.set(ex + 86, 3.42, this.trackZ);
    this.root.add(this.train.group);
    this.stopX = ex - 1.6;
    this.trainStopped = false;
    this.trainX = ex + 86;

    // Vanta on a signal watchtower near the north wall
    const towerX = ex + 8.2, towerZ = ez - 7.6;
    this.towerX = towerX; this.towerZ = towerZ; this.towerTop = 8.35;
    this.root.add(this._tower(towerX, towerZ, 8.3));
    this.vanta = buildFigure({ coat: 0x2b2748, pants: 0x191627, accent: 0xffb347, visor: 0xff3b3b, armRx: -0.3 });
    this.vanta.group.position.set(towerX, 8.4, towerZ);
    this.vanta.group.rotation.y = Math.PI + 0.55; // facing south-west toward the train/pad
    this.vanta.group.scale.setScalar(1.35);
    this.root.add(this.vanta.group);
    // Vanta's launcher tube
    const launcher = new THREE.Group();
    launcher.position.set(0.46, 1.3, -0.4);
    launcher.rotation.x = -1.2;
    const tube = new THREE.Mesh(new THREE.CylinderGeometry(0.13, 0.13, 1.9, 8), new THREE.MeshBasicMaterial({ color: 0x22203a }));
    tube.rotation.x = Math.PI / 2;
    launcher.add(tube);
    const tubeTip = new THREE.Mesh(new THREE.CylinderGeometry(0.16, 0.16, 0.2, 8), new THREE.MeshBasicMaterial({ color: 0xffb347 }));
    tubeTip.rotation.x = Math.PI / 2; tubeTip.position.z = -0.9; launcher.add(tubeTip);
    this.vanta.rig.add(launcher);
    this.launcher = launcher;
    this.vantaMuzzle = new THREE.Vector3();
    this.laser = new THREE.Line(
      new THREE.BufferGeometry().setFromPoints([new THREE.Vector3(), new THREE.Vector3(1, 1, 1)]),
      new THREE.LineBasicMaterial({ color: 0xff3344, transparent: true, opacity: 0.85, fog: false })
    );
    this.laser.visible = false; this.root.add(this.laser);
    // Vanta's own firing origin (separate from the train, he fires a rocket)
    this.missile = buildMissileModel(0xffd0a0);
    this.missile.visible = false; this.root.add(this.missile);
    this.missileT = -1;
    this.trailAcc = 0;

    this.boomT = 0; // null until impact
    this.boomT = -1;
    this.carStates = this.train.cars.map((c, i) => ({ baseX: -i * 10.25, vx: 0, vy: 0, vz: 0, rx: 0, rz: 0, rvx: 0, rvz: 0, y: 0, z: 0, x: 0, settled: false }));
    this.fireAcc = 0;

    // camera
    this.setCam(0, [ex - 3.4, 2.8, ez + 8.8], [ex + 30, 6.4, ez - 6], 64);
    this.setCam(1.3, [ex - 2.8, 2.7, ez + 8.4], [ex + 12, 5.6, ez - 4.5], 62);
    this.setCam(2.9, [ex - 2.0, 2.5, ez + 7.6], [ex + 1.5, 5.5, ez - 4.2], 60);
    this.setCam(4.6, [ex - 1.2, 2.5, ez + 7.0], [ex + 2.6, 5.4, ez - 4.3], 58);
    this.setCam(5.15, [ex - 1.2, 2.5, ez + 7.0], [this.towerX, 10.2, this.towerZ], 54);
    this.setCam(5.7, [ex - 2.6, 2.8, ez + 8.6], [ex + 3.0, 5.8, ez - 4.4], 64);
    this.setCam(6.6, [ex - 3.2, 3.0, ez + 9.4], [ex + 4.5, 4.2, ez - 4.3], 66);
    this.setCam(this.duration, [ex - 3.8, 2.9, ez + 9.2], [ex + 6.0, 3.6, ez - 4.0], 64);

    this.at(0.1, () => this.sfx('rotor', { vol: 0.55 }));
    this.at(2.1, () => this.sfx('trainBrake', { vol: 0.7 }));
    this.at(3.05, () => {
      const door = this.train.cars[0].door;
      this.doorOpen = 0; this.doorMesh = door;
      this.sfx('pickup', { vol: 0.4, rate: 0.6 });
    });
    this.at(4.75, () => {
      this.laser.visible = true;
      this.sfx('deny', { vol: 0.25 });
    });
    this.at(5.15, () => {
      // Vanta fires
      this.launcher.getWorldPosition(this.vantaMuzzle);
      this.missile.visible = true;
      this.missileT = 0;
      this.laser.visible = false;
      this.missileFrom = this.vantaMuzzle.clone();
      this.missileTo = new THREE.Vector3(this.stopX - 3.2, 5.2, this.trackZ + 1.2);
      this.sfx('rocket', { vol: 0.9 });
    });
    this.at(5.62, () => this._impact());
    this.at(6.05, () => {
      const c2 = this.worldCarPos(2);
      this.boom(c2, 2.6, 0xffe27a, 0xff5b3d);
      this.sfx('explosion', { vol: 0.8 });
      this.kick(0.7, 2.6);
    });
    this.at(6.7, () => {
      const c1 = this.worldCarPos(1);
      this.boom(c1, 2.9, 0xffd166, 0xff4a2a);
      this.sfx('explosion', { vol: 0.9 });
      this.kick(0.8, 2.4);
    });
  }

  _tower(x, z, h) {
    const g = new THREE.Group();
    const dark = new THREE.MeshToonMaterial({ color: 0x241a3d });
    const trim = new THREE.MeshBasicMaterial({ color: 0x4a3a66 });
    const legs = [[-1.2, -1.2], [1.2, -1.2], [-1.2, 1.2], [1.2, 1.2]];
    for (const [lx, lz] of legs) {
      const leg = new THREE.Mesh(new THREE.BoxGeometry(0.24, h, 0.24), dark);
      leg.position.set(x + lx * 0.8, h / 2, z + lz * 0.8); g.add(leg);
    }
    const deck = new THREE.Mesh(new THREE.BoxGeometry(3.4, 0.26, 3.4), dark);
    deck.position.set(x, h, z); g.add(deck);
    const railMat = new THREE.MeshBasicMaterial({ color: 0xffb347 });
    for (const sx of [-1.65, 1.65]) {
      const rail = new THREE.Mesh(new THREE.BoxGeometry(0.1, 1.0, 3.4), railMat);
      rail.position.set(x + sx, h + 0.55, z); g.add(rail);
    }
    const railB = new THREE.Mesh(new THREE.BoxGeometry(3.4, 1.0, 0.1), dark);
    railB.position.set(x, h + 0.55, z - 1.65); g.add(railB);
    // cross braces
    for (let i = 0; i < 3; i++) {
      const brace = new THREE.Mesh(new THREE.BoxGeometry(2.8, 0.16, 0.16), trim);
      brace.position.set(x, 2.4 + i * 2.3, z - 1.0); brace.rotation.z = i % 2 ? 0.5 : -0.5; g.add(brace);
      const brace2 = brace.clone(); brace2.position.z = z + 1.0; g.add(brace2);
    }
    // antenna
    const mast = new THREE.Mesh(new THREE.BoxGeometry(0.16, 3.6, 0.16), dark);
    mast.position.set(x + 1.3, h + 2.0, z - 1.3); g.add(mast);
    const beacon = new THREE.Mesh(new THREE.SphereGeometry(0.2, 8, 6), railMat);
    beacon.position.set(x + 1.3, h + 3.9, z - 1.3); g.add(beacon);
    g.userData.beacon = beacon;
    this.beacon = beacon;
    return g;
  }

  worldCarPos(i) {
    const st = this.carStates[i];
    return new THREE.Vector3(this.trainX + st.baseX + st.x, 3.42 + st.y + 1.3, this.trackZ + st.z);
  }

  _impact() {
    this.missile.visible = false;
    this.boomT = 0;
    const p = new THREE.Vector3(this.stopX - 1.2, 5.6, this.trackZ + 1.3);
    this.boom(p, 3.8, 0xfff0a0, 0xff5b3d);
    this.boom(p.clone().add(new THREE.Vector3(2.2, -1.0, 0.5)), 2.4, 0xffd166, 0xff3b2a);
    this.sparks(p, 0xffd166, 30, 13);
    this.sfx('explosion', { vol: 1 });
    this.sfx('farBoom', { vol: 0.6 });
    this.kick(1.15, 2.0);
    // derail the cars
    const cs = this.carStates;
    cs[0].rvz = 1.5; cs[0].vx = -4.0; cs[0].vz = 5.5; cs[0].vy = 2.4; cs[0].rvx = -0.5;
    cs[1].rvz = -2.4; cs[1].vx = -1.0; cs[1].vz = 6.5; cs[1].vy = 5.2; cs[1].rvx = 0.8;
    cs[2].rvz = 1.8; cs[2].vx = 2.0; cs[2].vz = 4.2; cs[2].vy = 3.0; cs[2].rvx = -0.4;
    cs[3].rvz = -1.2; cs[3].vx = 3.5; cs[3].vz = 3.0; cs[3].vy = 1.0; cs[3].rvx = 0.2;
  }

  updateScene(dt) {
    const t = this.t, ex = this.ex, ez = this.ez;
    // train arrival
    if (this.boomT < 0) {
      const u = clamp((t - 0.15) / 2.75, 0, 1);
      const e = easeOutCubic(u);
      this.trainX = lerp(ex + 86, this.stopX, e);
      this.train.group.position.x = this.trainX;
      this.train.group.position.y = 3.42 + Math.sin(t * 22) * 0.015 * (1 - u);
    } else {
      this.boomT += dt;
      const bt = this.boomT;
      // lead car is blown upward & jack-knifes
      for (let i = 0; i < 4; i++) {
        const s = this.carStates[i], car = this.train.cars[i].car;
        if (bt < 3.2) {
          s.vy -= 15 * dt;
          s.vx *= (1 - 1.1 * dt); s.vz *= (1 - 1.4 * dt);
          s.x += s.vx * dt; s.y += s.vy * dt; s.z += s.vz * dt;
          s.rvz *= (1 - 0.6 * dt); s.rvx *= (1 - 0.6 * dt);
          s.rz += s.rvz * dt; s.rx += s.rvx * dt;
          const floor = -2.8; // relative to train origin; lets cars lie on their sides on the ground
          const minY = i === 1 ? floor - 0.5 : floor;
          if (s.y < minY) {
            s.y = minY;
            if (s.vy < -2.5) { s.vy = -s.vy * 0.22; s.vx *= 0.6; s.vz *= 0.6; s.rvz *= 0.5; s.rvx *= 0.5; }
            else { s.vy = 0; }
          }
          car.position.set(s.baseX + s.x, s.y, s.z);
          car.rotation.set(s.rx, 0, s.rz);
        }
      }
      // death throes of the cars
      this.fireAcc += dt;
      if (this.fireAcc > 0.085) {
        this.fireAcc = 0;
        const idx = [0, 1, 2, 2, 1, 0][Math.floor(Math.random() * 6)];
        const p = this.worldCarPos(idx);
        this.fireAt(new THREE.Vector3(p.x + (Math.random() - 0.5) * 5, Math.max(0.8, p.y - 0.6), p.z + (Math.random() - 0.5) * 2.2), 1.25 + Math.random() * 0.5);
      }
    }
    // sliding door
    if (this.doorMesh) {
      this.doorOpen = Math.min(1, (this.doorOpen || 0) + dt * 1.6);
      this.doorMesh.position.x = 2.0 + this.doorOpen * 1.42;
    }
    // Vanta laser sight
    if (this.laser.visible) {
      const from = this.vantaMuzzle.lengthSq() ? this.vantaMuzzle.clone() : new THREE.Vector3(this.towerX, 10, this.towerZ);
      this.launcher.getWorldPosition(from);
      const to = new THREE.Vector3(this.trainX + 2.0, 5.4, this.trackZ + 1.45);
      const jitter = new THREE.Vector3(Math.sin(t * 23) * 0.25, Math.cos(t * 19) * 0.2, 0);
      this.laser.geometry.setFromPoints([from, to.clone().add(jitter)]);
    }
    // missile flight
    if (this.missileT >= 0 && this.missileT < 1) {
      this.missileT += dt / 0.46;
      const u = clamp(this.missileT, 0, 1);
      this.missile.position.lerpVectors(this.missileFrom, this.missileTo, u * u);
      this.missile.lookAt(this.missileTo);
      this.trailAcc += dt;
      if (this.trailAcc > 0.016) {
        this.trailAcc = 0;
        const p = this.missile.position;
        this.game.particles.emit({ pos: { x: p.x, y: p.y, z: p.z }, count: 3, color: 0xffc45c, color2: 0xff5533, speedMin: 0.2, speedMax: 1.4, life: 0.5, size: 0.6, jitter: 0.16, drag: 1.8 });
      }
    }
    // blinking beacons
    if (this.beacon) this.beacon.scale.setScalar(0.8 + 0.3 * Math.sin(t * 6));
    // Vanta's arm drops after firing
    if (t > 5.15) this.vanta.armR.rotation.x = lerp(this.vanta.armR.rotation.x, 0.25, Math.min(1, dt * 8));
  }
}

// ===========================================================================
// 3. GLASSHOUSE — sniper kills the Kestrel VTOL
// ===========================================================================
class VtolCutscene extends Cutscene {
  build() {
    const { ex, ez } = this.game.pad();
    this.ex = ex; this.ez = ez;
    this.vtol = buildVtol(0x3df2ff);
    this.root.add(this.vtol.group);
    this.start = new THREE.Vector3(ex - 3, 33, ez - 26);
    this.hover = new THREE.Vector3(ex, 4.5, ez + 0.2);
    this.vtol.group.position.copy(this.start);
    this.vtol.group.rotation.y = Math.PI; // nose (+Z after rotation) toward camera
    this.vtol.group.rotation.y = Math.PI * 2; // nose -Z? keep nose toward +Z (camera is south)
    this.vtol.group.rotation.y = Math.PI;

    // sniper tracer origin
    this.sniperFrom = new THREE.Vector3(ex + 66, 22, ez - 46);
    // red laser designator
    this.designator = new THREE.Mesh(new THREE.SphereGeometry(0.11, 8, 6), new THREE.MeshBasicMaterial({ color: 0xff3344, fog: false }));
    this.designator.visible = false; this.root.add(this.designator);
    const dGeo = new THREE.BufferGeometry().setFromPoints([new THREE.Vector3(), new THREE.Vector3(0, 0, -1)]);
    this.designatorLine = new THREE.Line(dGeo, new THREE.LineBasicMaterial({ color: 0xff3344, transparent: true, opacity: 0.4, fog: false }));
    this.designatorLine.visible = false; this.root.add(this.designatorLine);

    this.hit = false; this.crashed = false;
    this.hitT = 5.55;
    this.crashT = 6.45;
    this.crashPos = new THREE.Vector3(ex + 4.6, 1.4, ez + 2.4);
    this.fallStart = new THREE.Vector3();
    this.fallT = 0;
    this.fireAcc = 0;

    this.setCam(0, [ex - 4.8, 2.2, ez + 8.0], [ex - 4, 20, ez - 10], 66);
    this.setCam(1.8, [ex - 4.6, 2.2, ez + 7.8], [ex - 0.5, 9.5, ez - 6], 62);
    this.setCam(3.4, [ex - 4.4, 2.2, ez + 7.4], [this.hover.x, this.hover.y + 0.4, this.hover.z], 58);
    this.setCam(5.2, [ex - 4.0, 2.2, ez + 6.6], [this.hover.x, this.hover.y + 0.4, this.hover.z], 54);
    this.setCam(5.7, [ex - 4.0, 2.3, ez + 6.6], [ex + 0.6, 5.2, ez - 0.4], 58);
    this.setCam(6.6, [ex - 3.4, 2.4, ez + 8.2], [this.crashPos.x, 2.2, this.crashPos.z], 64);
    this.setCam(8.4, [ex - 3.8, 2.5, ez + 8.8], [this.crashPos.x, 2.0, this.crashPos.z], 62);
    this.setCam(this.duration, [ex - 4.0, 2.6, ez + 8.6], [this.crashPos.x - 1.0, 2.4, this.crashPos.z - 0.6], 60);

    this.at(0.4, () => this.sfx('rotor', { vol: 0.65 }));
    this.at(1.2, () => this.sfx('rotor', { vol: 0.65 }));
    this.at(4.95, () => {
      this.designator.visible = true;
      this.designatorLine.visible = true;
      this.sfx('deny', { vol: 0.2, rate: 1.6 });
    });
    this.at(this.hitT - 0.06, () => {
      // sniper round
      const hp = this.vtol.group.position.clone();
      const to = hp.clone().add(new THREE.Vector3(0, 0.5, 0.6));
      this.game.tracers.spawn(this.sniperFrom, to, 0xff5b7a, 0.16, 0.3);
      this.game.tracers.spawn(this.sniperFrom.clone().add(new THREE.Vector3(0, -0.5, 0)), to, 0xffffff, 0.06, 0.24);
      this.sfx('sniper', { vol: 1 });
      this.sparks(to, 0x9ff4ff, 26, 12);
      this.sparks(to, 0xffd166, 16, 9);
      this.kick(0.55, 5);
    });
    this.at(this.hitT, () => {
      const hp = this.vtol.group.position.clone().add(new THREE.Vector3(0, 0.5, 0.3));
      this.boom(hp, 1.9, 0xfff0a0, 0xff5b3d);
      this.sparks(hp, 0xffd166, 22, 10);
      this.sfx('explosion', { vol: 0.9 });
      this.kick(0.9, 2.3);
      this.hit = true;
      this.fallStart.copy(this.vtol.group.position);
      this.designator.visible = false; this.designatorLine.visible = false;
    });
    this.at(this.crashT, () => {
      this.crashed = true;
      const wp = this.crashPos.clone();
      this.boom(wp, 4.0, 0xfff0a0, 0xff4a2a);
      this.boom(wp.clone().add(new THREE.Vector3(-1.4, 0.4, 0.8)), 2.2, 0xffd166, 0xff3b2a);
      this.ring(wp, 8, 0x7af7ff, 0.7);
      this.sparks(wp.clone().add(new THREE.Vector3(0, 0.5, 0)), 0xffc45c, 34, 13);
      this.sfx('explosion', { vol: 1 });
      this.sfx('farBoom', { vol: 0.7 });
      this.kick(1.15, 1.9);
      this.vtol.under.visible = false;
    });
  }

  updateScene(dt) {
    const t = this.t, ex = this.ex, ez = this.ez, v = this.vtol;
    for (const r of v.rotors) r.rotation.y += dt * 30;
    v.pl.intensity = 36 + 8 * Math.sin(t * 9);
    if (!this.hit) {
      const u = clamp(t / 3.3, 0, 1);
      const e = easeOutCubic(u);
      v.group.position.lerpVectors(this.start, this.hover, e);
      if (u >= 1) {
        v.group.position.y = this.hover.y + Math.sin(t * 1.9) * 0.16;
        v.group.position.x = this.hover.x + Math.sin(t * 1.1) * 0.25;
      }
      v.group.rotation.z = Math.sin(t * 1.5) * 0.035 * e;
      v.group.rotation.x = 0.1 * (1 - e);
      v.group.rotation.y = Math.PI + (1 - e) * 0.3 + Math.sin(t * 0.8) * 0.05 * e;
      v.under.material.opacity = 0.12 + 0.05 * Math.sin(t * 6);
    } else if (!this.crashed) {
      this.fallT += dt;
      const u = clamp(this.fallT / (this.crashT - this.hitT), 0, 1);
      const fall = u * u;
      v.group.position.x = lerp(this.fallStart.x, this.crashPos.x, easeOutCubic(u));
      v.group.position.z = lerp(this.fallStart.z, this.crashPos.z, easeOutCubic(u));
      v.group.position.y = lerp(this.fallStart.y, this.crashPos.y, fall);
      v.group.rotation.z = easeOutCubic(u) * 1.75;
      v.group.rotation.x = easeOutCubic(u) * 0.62;
      v.group.rotation.y = Math.PI + u * 1.1;
      this._smokeAcc = (this._smokeAcc || 0) + dt;
      if (this._smokeAcc > 0.04) {
        this._smokeAcc = 0;
        this.fireAt(v.group.position.clone().add(new THREE.Vector3(0, 0.6, 0)), 1.2);
      }
    } else {
      v.group.position.copy(this.crashPos);
      v.group.rotation.set(0.62, Math.PI + 1.1, 1.75);
      this.fireAcc += dt;
      if (this.fireAcc > 0.07) {
        this.fireAcc = 0;
        this.fireAt(new THREE.Vector3(this.crashPos.x + (Math.random() - 0.5) * 2.6, 1.8, this.crashPos.z + (Math.random() - 0.5) * 2.2), 1.3);
      }
    }
    // laser designator sits on the cockpit and drifts
    if (this.designator.visible) {
      const p = new THREE.Vector3(
        v.group.position.x + Math.sin(t * 9) * 0.5,
        v.group.position.y + 0.45 + Math.cos(t * 7) * 0.16,
        v.group.position.z + 2.9,
      );
      this.designator.position.copy(p);
      this.designatorLine.geometry.setFromPoints([this.sniperFrom, p]);
    }
  }
}

// ===========================================================================
// 4. UNDERTOW — Gekko's boat explodes, fake Mira hologram
// ===========================================================================
class BoatCutscene extends Cutscene {
  build() {
    const { ex, ez } = this.game.pad();
    this.ex = ex; this.ez = ez;
    this.theme = this.game.level.theme;
    this.accent = this.theme.cutscene.accent;

    // canal water plane + reflections
    const water = new THREE.Group();
    const wMat = new THREE.MeshBasicMaterial({ color: 0x0c0b2e });
    const plane = new THREE.Mesh(new THREE.PlaneGeometry(17.5, 15.5), wMat);
    plane.rotation.x = -Math.PI / 2;
    plane.position.set(ex - 9.2, 0.22, ez + 2.4);
    water.add(plane);
    this.root.add(water);
    // additive neon reflections
    this.reflects = [];
    const cols = this.theme.neon;
    for (let i = 0; i < 12; i++) {
      const col = cols[i % cols.length];
      const m = new THREE.Mesh(new THREE.PlaneGeometry(0.5 + Math.random() * 0.9, 3.5 + Math.random() * 5), new THREE.MeshBasicMaterial({
        color: col, transparent: true, opacity: 0.16 + Math.random() * 0.12, blending: THREE.AdditiveBlending, depthWrite: false, fog: false,
      }));
      m.rotation.x = -Math.PI / 2;
      const rx = ex - 16 + Math.random() * 15, rz = ez - 4 + Math.random() * 12;
      m.position.set(rx, 0.25 + i * 0.002, rz);
      water.add(m);
      this.reflects.push({ m, baseX: rx, ph: Math.random() * 6 });
    }
    // basin edge docks
    const dockMat = new THREE.MeshBasicMaterial({ color: 0x1c1032 });
    for (const [dx, dz, w, d] of [[-8.6, 5.3, 17, 1.2], [-8.6, -5.2, 17, 1.2]]) {
      const dock = new THREE.Mesh(new THREE.BoxGeometry(w, 0.5, d), dockMat);
      dock.position.set(ex + dx, 0.3, ez + dz); water.add(dock);
    }
    // dock lanterns
    this.lanterns = [];
    for (let i = 0; i < 4; i++) {
      const lx = ex - 15 + i * 4.2, lz = ez - 5.2;
      const post = new THREE.Mesh(new THREE.BoxGeometry(0.16, 2.6, 0.16), dockMat);
      post.position.set(lx, 1.6, lz); water.add(post);
      const lantern = new THREE.Mesh(new THREE.SphereGeometry(0.3, 10, 8), new THREE.MeshBasicMaterial({ color: cols[(i + 1) % cols.length], fog: false }));
      lantern.position.set(lx, 3.0, lz); water.add(lantern);
      const pl = new THREE.PointLight(cols[(i + 1) % cols.length], 16, 12, 2);
      pl.position.set(lx, 2.8, lz + 0.5); water.add(pl);
      this.lanterns.push(lantern);
    }

    // Gekko's hydrofoil
    this.boat = buildHydrofoil(this.accent);
    this.restPos = new THREE.Vector3(ex - 6.6, 0.28, ez + 0.7);
    this.startPos = new THREE.Vector3(ex - 13.5, 0.28, ez + 3.2);
    this.boat.group.position.copy(this.startPos);
    this.boat.group.rotation.y = 0.62;
    this.root.add(this.boat.group);
    this.wake = buildWake(0x8ff4ff);
    this.wake.group.position.copy(this.startPos);
    this.root.add(this.wake.group);

    // Gekko himself, waving from the stern
    this.gekko = buildFigure({ coat: 0x1f8f8a, pants: 0x161c2e, accent: 0xffd447, skin: 0xd9a074, hat: true, armRx: -2.4, armLx: -0.4 });
    this.gekko.group.position.set(0.15, 1.62, 2.15);
    this.gekko.group.scale.setScalar(0.95);
    this.gekko.group.rotation.y = -0.35;
    this.boat.group.add(this.gekko.group);

    // incoming rocket + trail
    this.missile = buildMissileModel(0xfff0c0);
    this.missile.visible = false; this.root.add(this.missile);
    this.missileT = -1;
    this.missileFrom = new THREE.Vector3(ex + 34, 10, ez - 16);
    this.missileTo = new THREE.Vector3(this.restPos.x, 1.25, this.restPos.z + 0.4);
    this.trailAcc = 0;
    // searchlight beams that snap onto the boat
    this.spotMat = new THREE.MeshBasicMaterial({ color: 0xff4455, transparent: true, opacity: 0.0, blending: THREE.AdditiveBlending, depthWrite: false, side: THREE.DoubleSide, fog: false });
    this.searchBeam = new THREE.Mesh(new THREE.ConeGeometry(2.4, 26, 16, 1, true), this.spotMat);
    this.searchBeam.position.set(ex + 10, 13, ez - 11);
    this.searchBeam.lookAt(this.restPos.x, 1.2, this.restPos.z);
    this.searchBeam.rotateX(-Math.PI / 2);
    this.root.add(this.searchBeam);
    // fix orientation: ConeGeometry apex along +Y; lookAt points +Z; rotate so apex at origin pointing to target
    this.searchBeam.geometry.translate(0, -13, 0);

    // hologram Mira
    this.holo = buildHoloMira(0x3df2ff);
    this.holoPos = new THREE.Vector3(ex - 5.0, 0.35, ez + 1.3);
    this.holo.group.position.copy(this.holoPos);
    this.holo.group.visible = false;
    this.holo.group.rotation.y = 0.32;
    this.holo.group.scale.setScalar(0.01);
    this.root.add(this.holo.group);
    this.holoOn = false;

    this.boomT = -1;
    this.sunk = false;
    this.fireAcc = 0;

    // camera
    this.setCam(0, [ex - 10.8, 2.5, ez - 8.8], [ex - 12.5, 1.5, ez + 3.0], 60);
    this.setCam(2.4, [ex - 10.5, 2.4, ez - 8.4], [this.restPos.x, 1.6, this.restPos.z], 58);
    this.setCam(4.6, [ex - 10.3, 2.4, ez - 8.0], [this.restPos.x, 1.7, this.restPos.z], 56);
    this.setCam(5.5, [ex - 10.0, 2.4, ez - 8.0], [this.restPos.x + 0.5, 2.3, this.restPos.z], 58);
    this.setCam(6.25, [ex - 9.9, 2.6, ez - 8.4], [this.restPos.x, 3.2, this.restPos.z + 0.6], 62);
    this.setCam(7.7, [ex - 9.6, 2.8, ez - 8.8], [this.holoPos.x, 3.4, this.holoPos.z], 62);
    this.setCam(10.2, [ex - 9.8, 2.9, ez - 9.2], [this.holoPos.x, 3.2, this.holoPos.z], 58);
    this.setCam(13.0, [ex - 10.2, 2.8, ez - 8.8], [this.holoPos.x + 0.2, 3.3, this.holoPos.z], 58);
    this.setCam(this.duration, [ex - 10.8, 2.7, ez - 8.6], [this.holoPos.x + 0.3, 3.2, this.holoPos.z], 60);

    this.at(0.2, () => this.sfx('boatEngine', { vol: 0.6 }));
    this.at(0.9, () => this.sfx('ui', { vol: 0.5 }));
    this.at(4.85, () => {
      this.sfx('alarm', { vol: 0.22 });
      this.spotOn = 0; this.spotOnAt = 4.85;
    });
    this.at(5.25, () => {
      this.missile.visible = true;
      this.missileT = 0;
      this.sfx('rocket', { vol: 0.9 });
    });
    this.at(5.82, () => this._impact());
    this.at(6.35, () => {
      const p = new THREE.Vector3(this.restPos.x + 0.6, 1.2, this.restPos.z + 1.0);
      this.boom(p, 2.2, 0xffe27a, 0xff5b3d);
      this.sfx('explosion', { vol: 0.7 });
      this.kick(0.6, 2.6);
    });
    this.at(7.35, () => {
      this.holo.group.visible = true;
      this.holoOn = true;
      this.sfx('hologram', { vol: 0.9 });
      this.kick(0.35, 3);
    });
  }

  _impact() {
    this.missile.visible = false;
    this.boomT = 0;
    const p = new THREE.Vector3(this.restPos.x, 1.3, this.restPos.z + 0.3);
    this.boom(p, 4.0, 0xfff0a0, 0xff5b3d);
    this.boom(p.clone().add(new THREE.Vector3(1.0, 0.5, 0.8)), 2.3, 0xffd166, 0xff3b2a);
    this.splash(new THREE.Vector3(this.restPos.x, 0.4, this.restPos.z), 1.2, 0x9fe8ff);
    this.sparks(p, 0xffd166, 32, 13);
    this.sfx('explosion', { vol: 1 });
    this.sfx('farBoom', { vol: 0.7 });
    this.kick(1.15, 1.9);
    this.gekko.group.visible = false;
    this.sunk = true;
    this.sinkT = 0;
    this.sinkStartY = this.boat.group.position.y;
  }

  updateScene(dt) {
    const t = this.t, ex = this.ex, ez = this.ez;
    // boat glides in, then bobs
    if (!this.sunk) {
      const u = clamp(t / 1.9, 0, 1);
      const e = easeOutCubic(u);
      this.boat.group.position.x = lerp(this.startPos.x, this.restPos.x, e);
      this.boat.group.position.z = lerp(this.startPos.z, this.restPos.z, e);
      this.boat.group.position.y = 0.28 + Math.sin(t * 2.1) * 0.07;
      this.boat.group.rotation.z = Math.sin(t * 1.8) * 0.035;
      this.boat.group.rotation.x = Math.sin(t * 1.4 + 1) * 0.025 - (1 - e) * 0.06;
      this.wake.group.position.copy(this.boat.group.position);
      this.wake.group.rotation.y = this.boat.group.rotation.y;
      for (let i = 0; i < 3; i++) {
        const ph = (t * 0.55 + i / 3) % 1;
        const r = 1.2 + ph * 5.2;
        this.wake.rings[i].scale.set(r, r, 1);
        this.wake.rings[i].material.opacity = 0.5 * (1 - ph) * (1 - u * 0.75);
      }
      // Gekko waves then gestures "come aboard"
      this.gekko.armR.rotation.x = -2.4 + Math.sin(t * 7) * 0.25;
    } else {
      this.sinkT += dt;
      const u = clamp(this.sinkT / 5.0, 0, 1);
      this.boat.group.position.y = this.sinkStartY - u * 1.5 + Math.sin(this.sinkT * 3) * 0.1 * (1 - u);
      this.boat.group.rotation.z += dt * 0.42 * (1 - u * 0.6);
      this.boat.group.rotation.x -= dt * 0.2 * (1 - u);
      this.boat.group.position.x += dt * 0.35 * (1 - u);
      // debris & flame
      this.fireAcc += dt;
      if (this.fireAcc > 0.075) {
        this.fireAcc = 0;
        const bp = this.boat.group.position;
        this.fireAt(new THREE.Vector3(bp.x + (Math.random() - 0.5) * 3.4, Math.max(0.7, bp.y + 0.8), bp.z + (Math.random() - 0.5) * 2.2), 1.3);
      }
    }
    // water reflections shimmer
    for (const r of this.reflects) {
      r.m.material.opacity = 0.13 + 0.08 * Math.sin(t * 1.8 + r.ph);
      r.m.position.x = r.baseX + Math.sin(t * 0.9 + r.ph) * 0.35;
    }
    // searchlight snaps on and finds the boat
    if (this.spotOnAt && t > this.spotOnAt) {
      const k = clamp((t - this.spotOnAt) / 0.35, 0, 1);
      this.spotMat.opacity = (t < 6.2 ? 0.1 : 0.0) * k;
    }
    // missile flight
    if (this.missileT >= 0 && this.missileT < 1) {
      this.missileT += dt / 0.56;
      const u = clamp(this.missileT, 0, 1);
      const from = this.missileFrom.clone();
      // arc slightly downward
      this.missile.position.lerpVectors(from, this.missileTo, u * u);
      this.missile.position.y -= Math.sin(u * Math.PI) * 2.2;
      this.missile.lookAt(this.missileTo);
      this.trailAcc += dt;
      if (this.trailAcc > 0.016) {
        this.trailAcc = 0;
        const p = this.missile.position;
        this.game.particles.emit({ pos: { x: p.x, y: p.y, z: p.z }, count: 3, color: 0xffc45c, color2: 0xff5533, speedMin: 0.2, speedMax: 1.4, life: 0.5, size: 0.6, jitter: 0.16, drag: 1.8 });
      }
    }
    // hologram
    if (this.holoOn) {
      const ht = t - 7.35;
      const grow = easeOutCubic(clamp(ht / 0.7, 0, 1));
      // glitch bursts at line changes
      const glitch = (ht > 2.8 && ht < 3.0) || (ht > 5.9 && ht < 6.05) || (ht > 8.6 && ht < 8.75) || (ht > 11.5 && ht < 12.0);
      const jx = glitch ? (Math.random() - 0.5) * 0.9 : Math.sin(t * 2.3) * 0.06;
      const jy = Math.sin(t * 1.7) * 0.12 + (glitch ? (Math.random() - 0.5) * 0.25 : 0);
      this.holo.group.position.set(this.holoPos.x + jx, this.holoPos.y + 0.35 * grow + jy, this.holoPos.z);
      this.holo.group.scale.set(grow * (glitch ? 1.04 : 1), grow * (glitch ? 0.94 : 1), grow);
      this.holo.fig.position.y = Math.sin(t * 1.5) * 0.09;
      this.holo.fig.rotation.y = Math.sin(t * 0.7) * 0.22;
      this.holo.panel.position.y = 3.75 + Math.sin(t * 1.2) * 0.08;
      const flick = glitch ? 0.4 + Math.random() * 0.6 : 0.78 + 0.12 * Math.sin(t * 14);
      this.holo.matA.opacity = 0.72 * flick * grow;
      this.holo.matB.opacity = 0.62 * flick * grow;
      this.holo.panel.material.opacity = (0.8 + 0.2 * flick) * grow;
      for (let i = 0; i < this.holo.scans.length; i++) {
        const ph = (t * 0.5 + i / 4) % 1;
        const r = 0.6 + ph * 2.7;
        this.holo.scans[i].scale.set(r, r, 1);
        this.holo.scans[i].position.y = 0.1 + ph * 3.6;
        this.holo.scans[i].material.opacity = 0.55 * (1 - ph) * grow;
      }
      this.holo.frame.rotation.z = t * 0.5;
      this.holo.frame2.rotation.z = -t * 0.8;
      this.holo.pl.intensity = (38 + 18 * Math.sin(t * 9)) * grow * (glitch ? 0.6 : 1);
      // rising holo motes
      if (Math.random() < 0.5) {
        this.game.particles.emit({
          pos: { x: this.holoPos.x + (Math.random() - 0.5) * 4, y: 0.4, z: this.holoPos.z + (Math.random() - 0.5) * 3 },
          count: 1, color: 0x7af7ff, color2: 0xff4f9a, speedMin: 0.2, speedMax: 0.8, up: 1.6, life: 1.8, size: 0.18, gravity: -0.4, drag: 0.6,
        });
      }
    }
    for (let i = 0; i < this.lanterns.length; i++) {
      this.lanterns[i].scale.setScalar(0.9 + 0.15 * Math.sin(t * 2 + i * 1.7));
    }
  }
}

// ===========================================================================
// 5. HEAVEN'S GATE — the dropship delivers WARDEN
// ===========================================================================
class BossRevealCutscene extends Cutscene {
  build() {
    const { ex, ez } = this.game.pad();
    this.ex = ex; this.ez = ez;
    this.accent = 0xffd166;
    this.ship = buildDropship(this.accent);
    this.shipStart = new THREE.Vector3(ex + 20, 40, ez + 42);
    this.shipHover = new THREE.Vector3(ex + 3.6, 11.6, ez + 10.4);
    this.ship.group.position.copy(this.shipStart);
    this.ship.group.rotation.y = Math.PI; // nose south, ramp facing the camera (north)
    this.root.add(this.ship.group);

    // WARDEN (shadow figure until dropped)
    this.warden = buildWarden();
    this.warden.root.visible = false;
    this.warden.root.scale.setScalar(1.04);
    this.root.add(this.warden.root);
    this.landPos = new THREE.Vector3(ex, 0, ez + 8.6);
    this.wardenStart = new THREE.Vector3(ex + 4.5, 10.0, ez + 10.0);
    this.landed = false;
    this.fallT = 0;
    this.fireAcc = 0;

    // landing crater marker
    this.crater = new THREE.Mesh(new THREE.CircleGeometry(3.6, 28), new THREE.MeshBasicMaterial({ color: 0x1a0c14, transparent: true, opacity: 0, fog: false }));
    this.crater.rotation.x = -Math.PI / 2; this.crater.position.set(this.landPos.x, 0.045, this.landPos.z);
    this.root.add(this.crater);

    // camera
    this.setCam(0, [ex - 2.8, 2.2, ez - 1.7], [ex + 12, 26, ez + 32], 66);
    this.setCam(1.6, [ex - 2.8, 2.2, ez - 1.7], [this.shipHover.x, 17, this.shipHover.z + 5], 62);
    this.setCam(3.1, [ex - 2.8, 2.2, ez - 1.8], [this.shipHover.x, 10.8, this.shipHover.z], 58);
    this.setCam(3.9, [ex - 2.6, 2.1, ez - 1.8], [this.shipHover.x - 2, 8.6, this.shipHover.z - 1.0], 56);
    this.setCam(4.75, [ex - 2.3, 1.9, ez - 1.5], [this.landPos.x, 2.6, this.landPos.z], 58);
    this.setCam(6.2, [ex - 3.0, 2.3, ez - 2.8], [this.landPos.x, 3.1, this.landPos.z], 56);
    this.setCam(8.8, [ex - 3.6, 2.4, ez - 3.8], [this.landPos.x, 3.1, this.landPos.z], 54);
    this.setCam(this.duration, [ex - 3.9, 2.3, ez - 4.2], [this.landPos.x, 3.2, this.landPos.z], 56);

    this.at(0.3, () => this.sfx('rotor', { vol: 0.75 }));
    this.at(1.4, () => this.sfx('rotor', { vol: 0.75 }));
    this.at(3.35, () => {
      this.warden.root.visible = true;
      this.warden.root.position.copy(this.wardenStart);
      this.warden.root.rotation.y = 0.25;
      this.sfx('rocket', { vol: 0.45, rate: 0.5 });
    });
    this.at(4.45, () => {
      this.landed = true;
      this.warden.root.position.set(this.landPos.x, 0, this.landPos.z);
      this.warden.root.rotation.y = 0;
      this.ring(this.landPos, 11, 0xffd166, 0.8);
      this.ring(this.landPos, 7, 0xff7a3d, 0.55);
      this.boom(new THREE.Vector3(this.landPos.x, 0.5, this.landPos.z), 2.0, 0xffd166, 0xff7a3d);
      for (let i = 0; i < 3; i++) {
        this.game.particles.emit({
          pos: { x: this.landPos.x + (Math.random() - 0.5) * 2, y: 0.3, z: this.landPos.z + (Math.random() - 0.5) * 2 },
          count: 22, color: 0xd6b49a, color2: 0x6a4a5a, speedMin: 2.5, speedMax: 9, up: 2.2, life: 1.5, size: 1.2, gravity: 1.2, jitter: 1.2, drag: 1.8, vary: 0.35,
        });
      }
      this.kick(1.3, 1.9);
      this.sfx('stomp', { vol: 1 });
      this.sfx('bossRoar', { vol: 0.9 });
      this.craterT = 0;
    });
    this.at(5.1, () => { this.sfx('bossShoot', { vol: 0.25 }); });
  }

  updateScene(dt) {
    const t = this.t, ex = this.ex, ez = this.ez;
    const s = this.ship;
    for (const r of s.rotors) r.rotation.y += dt * 24;
    s.pl.intensity = 44 + 10 * Math.sin(t * 8);
    if (t < 3.3) {
      const u = clamp(t / 3.1, 0, 1);
      const e = easeOutCubic(u);
      s.group.position.lerpVectors(this.shipStart, this.shipHover, e);
      if (u >= 1) s.group.position.y = this.shipHover.y + Math.sin(t * 1.7) * 0.18;
      s.group.rotation.z = Math.sin(t * 1.3) * 0.035 * e;
      s.group.rotation.x = 0.22 * (1 - e);
      s.ramp.rotation.x = lerp(0.95, 0.35, e);
    } else {
      // peel away up and south-east
      const u = clamp((t - 7.6) / 3.2, 0, 1);
      const e = u * u;
      s.group.position.x = this.shipHover.x + e * 16 + Math.sin(Math.max(0, t - 3.3) * 1.4) * 0.25 * (1 - u);
      s.group.position.y = this.shipHover.y + Math.sin(Math.max(0, t - 3.3) * 1.7) * 0.18 * (1 - u) + e * 22;
      s.group.position.z = this.shipHover.z + e * 26;
      s.group.rotation.x = -0.28 * u;
      s.group.rotation.z = -0.3 * u;
      s.ramp.rotation.x = 0.95 - Math.min(1, Math.max(0, (t - 3.3) / 0.6)) * 0.6;
      // hold light dims as ramp closes
      const holdK = 1 - clamp((t - 3.4) / 0.7, 0, 1);
      s.hold.material.color.setRGB(1 * holdK + 0.15, 0.83 * holdK + 0.1, 0.57 * holdK + 0.08);
      s.holdL.intensity = 40 * holdK;
    }
    // WARDEN drop
    const w = this.warden;
    if (w.root.visible && !this.landed) {
      this.fallT += dt;
      const u = clamp(this.fallT / 1.05, 0, 1);
      const e = u * u;
      w.root.position.x = lerp(this.wardenStart.x, this.landPos.x, easeOutCubic(u));
      w.root.position.z = lerp(this.wardenStart.z, this.landPos.z, easeOutCubic(u));
      w.root.position.y = lerp(this.wardenStart.y, 0, e);
      w.root.rotation.y = lerp(0.25, 0, easeOutCubic(u));
      w.rig.rotation.x = -0.35 * (1 - u);
      w.rig.rotation.z = Math.sin(u * 20) * 0.06 * (1 - u);
      w.arms && (w.parts.arms[0].rotation.x = 0.36 - u * 0.9);
      w.parts.arms[1].rotation.x = 0.36 - u * 0.9;
    } else if (this.landed) {
      const lt = t - 4.45;
      // titan idle: slow settle, core pulse, head sweep
      w.rig.position.y = Math.sin(lt * 1.7) * 0.035 - 0.1 * Math.max(0, 1 - lt * 3.5);
      w.rig.rotation.x = 0.04 + Math.sin(lt * 1.2) * 0.012;
      w.rig.rotation.z = Math.sin(lt * 0.9) * 0.014;
      w.parts.arms[0].rotation.x = 0.36 + Math.sin(lt * 1.4) * 0.05;
      w.parts.arms[1].rotation.x = 0.36 - Math.sin(lt * 1.4 + 0.6) * 0.05;
      const pulse = 1 + 0.12 * Math.sin(lt * 6);
      w.parts.core.scale.setScalar(pulse);
      w.parts.coreMat.color.setHex(lt > 1.8 ? 0xff7a3a : 0xffb347);
      w.root.rotation.y = Math.sin(lt * 0.35) * 0.06;
      this.craterT = (this.craterT || 0) + dt;
      this.crater.material.opacity = 0.55 * clamp(1 - this.craterT / 2.5, 0, 1);
      this.fireAcc += dt;
      if (this.fireAcc > 0.12 && lt < 3.4) {
        this.fireAcc = 0;
        this.fireAt(new THREE.Vector3(this.landPos.x + (Math.random() - 0.5) * 4, 0.4, this.landPos.z + (Math.random() - 0.5) * 4), 0.8, false);
      }
    }
  }
}

// ===========================================================================
// 6. Final escape — steal the Aurora and climb into the sunrise
// ===========================================================================
class FinalCutscene extends Cutscene {
  build() {
    const { ex, ez } = this.game.pad();
    this.ex = ex; this.ez = ez;
    this.accent = 0xffd166;
    this.ship = buildDropship(this.accent);
    this.root.add(this.ship.group);
    this.shipFrom = new THREE.Vector3(ex + 24, 32, ez + 40);
    this.shipHover = new THREE.Vector3(ex + 1.2, 8.4, ez + 6.0);
    this.ship.group.position.copy(this.shipFrom);
    this.ship.group.rotation.y = Math.PI + 0.4;
    this.ship.ramp.rotation.x = 0.95;
    this.hoverT = 2.6;
    this.flyT = 4.0;
    this.fireAcc = 0;
    this.explosions = [
      { t: 4.45, x: ex - 12, z: ez + 14, s: 3.2 },
      { t: 5.5, x: ex + 15, z: ez - 6, s: 2.8 },
      { t: 6.6, x: ex - 2, z: ex + 30, s: 3.6 },
      { t: 7.8, x: ex - 12, z: ez - 26, s: 3.0 },
    ];
    for (const e of this.explosions) {
      this.at(e.t, () => {
        const p = new THREE.Vector3(e.x, 2.5, e.z);
        const d = p.distanceTo(this.ship.group.position);
        const sc = e.s * clamp(d / 34, 0.45, 1.15);
        this.boom(p, sc, 0xffe27a, 0xff5b3d);
        this.sparks(p, 0xffc45c, 16, sc * 3.5);
        this.sfx('farBoom', { vol: 0.85 });
        this.kick(clamp(1.0 - d / 70, 0.25, 0.8), 2.0);
      });
    }
    this.setCam(0, [ex - 4.6, 2.5, ez - 6.0], [ex + 14, 24, ez + 26], 66);
    this.setCam(1.6, [ex - 4.6, 2.5, ez - 6.0], [this.shipHover.x, 10, this.shipHover.z + 2], 62);
    this.setCam(3.0, [ex - 4.2, 2.5, ez - 5.6], [this.shipHover.x, 8.8, this.shipHover.z], 60);
    // camera switches into a flying chase rig after this.flyT (handled in updateCam)
  }

  shipPosAt(t) {
    const s = this.shipHover.clone();
    if (t <= this.hoverT) {
      const u = clamp(t / (this.hoverT - 0.2), 0, 1);
      const e = easeOutCubic(u);
      return new THREE.Vector3().lerpVectors(this.shipFrom, this.shipHover, e);
    }
    const u = clamp((t - this.flyT) / (this.duration - this.flyT), 0, 1);
    const e = u * u * (1.4 - 0.4 * u);
    s.y += e * 44;
    s.z -= e * 118;
    s.x -= e * 3 + Math.sin(u * Math.PI) * 4;
    // hover bob before departure
    if (t < this.flyT) s.y += Math.sin(t * 1.8) * 0.16 * (1 - clamp((t - this.flyT + 0.5) / 0.5, 0, 1));
    return s;
  }

  updateScene(dt) {
    const t = this.t, ex = this.ex, ez = this.ez;
    const s = this.ship;
    for (const r of s.rotors) r.rotation.y += dt * 26;
    s.pl.intensity = 46 + 10 * Math.sin(t * 8);
    const pos = this.shipPosAt(t);
    s.group.position.copy(pos);
    // rotation: arrives nose-south-ish, swings to face north (sunrise) for the climb
    const arrive = clamp(t / 2.6, 0, 1);
    const swing = clamp((t - this.flyT + 0.8) / 2.2, 0, 1);
    const sw = swing * swing * (3 - 2 * swing);
    s.group.rotation.y = lerp(Math.PI + 0.4, 0.06, Math.max(clamp((t - 1.2) / 2.0, 0, 1) * 0.75, sw));
    s.group.rotation.x = -0.22 * sw + 0.16 * (1 - arrive);
    s.group.rotation.z = Math.sin(t * 1.4) * 0.03 * (1 - sw) - Math.sin(sw * Math.PI) * 0.22;
    // ramp opens as it settles, closes for flight
    const rampOpen = clamp((t - 1.9) / 0.5, 0, 1) * (1 - clamp((t - 3.6) / 0.5, 0, 1));
    s.ramp.rotation.x = lerp(0.95, 0.28, rampOpen);
    s.hold.material.color.setRGB(1, 0.83, 0.57);
    // ground explosions / rising smoke while climbing
    this.fireAcc += dt;
    if (t > 3.8 && this.fireAcc > 0.09) {
      this.fireAcc = 0;
      const bp = s.group.position;
      this.game.particles.emit({
        pos: { x: bp.x + Math.sin(t * 13) * 1.4 + (Math.random() - 0.5) * 2, y: bp.y - 2, z: bp.z + 3.6 },
        count: 2, color: 0xffc45c, color2: 0xff5b3d, speedMin: 0.4, speedMax: 2.0, life: 0.5, size: 1.1, jitter: 0.4, drag: 1.6, vary: 0.3,
      });
    }
  }

  updateCam(dt) {
    // Before flyT: use the keyframed arena camera. After: chase rig attached to the ship.
    if (this.t <= this.flyT) { this.fov = this._camBase(this.pos, this.look); return; }
    const t = this.t;
    const u = clamp((t - this.flyT) / (this.duration - this.flyT), 0, 1);
    const e = u * u * (1.4 - 0.4 * u);
    const ship = this.ship.group.position;
    // blend from last arena keyframe to chase offset
    const blend = smooth01(clamp((t - this.flyT) / 1.7, 0, 1));
    const arenaPos = new THREE.Vector3(this.ex - 4.2, 2.5, this.ez - 5.6);
    const arenaLook = new THREE.Vector3(this.shipHover.x, 8.8, this.shipHover.z);
    const chasePos = new THREE.Vector3(ship.x + 6.5, ship.y + 3.4, ship.z + 15.5);
    const chaseLook = new THREE.Vector3(ship.x - 1.5, ship.y + 1.2, ship.z - 26);
    this.pos.lerpVectors(arenaPos, chasePos, blend);
    this.look.lerpVectors(arenaLook, chaseLook, blend);
    this.look.y += Math.sin(t * 1.1) * 0.15;
    this.fov = lerp(60, 68, blend);
    this._lastShip = ship.clone();
  }
}
function smooth01(u) { u = clamp(u, 0, 1); return u * u * (3 - 2 * u); }

// ---------------------------------------------------------------------------
export function createCutscene(game, kind, spec) {
  switch (kind) {
    case 'chopper': return new ChopperCutscene(game, kind, spec);
    case 'train': return new TrainCutscene(game, kind, spec);
    case 'vtol': return new VtolCutscene(game, kind, spec);
    case 'boat': return new BoatCutscene(game, kind, spec);
    case 'boss': return new BossRevealCutscene(game, kind, spec);
    case 'final': return new FinalCutscene(game, kind, spec);
    default: return null;
  }
}

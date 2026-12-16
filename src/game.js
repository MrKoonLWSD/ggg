import * as THREE from 'three';
import { EffectComposer } from 'three/addons/postprocessing/EffectComposer.js';
import { RenderPass } from 'three/addons/postprocessing/RenderPass.js';
import { UnrealBloomPass } from 'three/addons/postprocessing/UnrealBloomPass.js';
import { OutputPass } from 'three/addons/postprocessing/OutputPass.js';
import { ShaderPass } from 'three/addons/postprocessing/ShaderPass.js';

import { LEVELS, TITLE_CAM, CELL, ARENA_LEVEL } from './levels.js';
import { World } from './world.js';
import { Enemy } from './enemies.js';
import { Pickup } from './pickups.js';
import { AudioSys } from './audio.js';
import { Particles, Tracers, FXList, OUTLINE_MAT, clamp, lerp, easeOutCubic, basic } from './gfx.js';
import { WEAPONS, WEAPON_ORDER, createViewmodels } from './weapons.js';
import { createCutscene } from './cutscenes.js';
import { buildMissileModel } from './cutscene_models.js';
import { ArenaClient } from './arena.js';
import {
  giveWeapon, switchWeapon, cycleWeapon, startReload, tryFire, updateWeapons,
  updateViewModel, updatePickups, eyePos, damagePlayer, explodeBarrel,
} from './combat.js';

// ---------------------------------------------------------------------------
// Difficulty presets
// ---------------------------------------------------------------------------
export const DIFFS = {
  recruit: {
    id: 'recruit', name: 'RECRUIT', tag: 'STORY FIRST',
    enemyHp: 0.78, enemySpeed: 0.86, enemyDmg: 0.6, scoreMult: 0.75,
    desc: 'Lighter resistance and softer bullets. For operatives who just want to see the exits.',
  },
  agent: {
    id: 'agent', name: 'AGENT', tag: 'INTENDED',
    enemyHp: 1.0, enemySpeed: 1.0, enemyDmg: 1.0, scoreMult: 1.0,
    desc: 'The night as it was written. Every extraction goes wrong. Every bullet counts.',
  },
  nightmare: {
    id: 'nightmare', name: 'NIGHTMARE', tag: 'NO BRAKES',
    enemyHp: 1.32, enemySpeed: 1.1, enemyDmg: 1.45, scoreMult: 1.5,
    desc: 'Faster, meaner, hungrier. Bring ammunition. Bring several.',
  },
};

const SAVE_KEYS = {
  unlocked: 'ggo_unlocked_v1',
  cleared: 'ggo_cleared_v1',
  diff: 'ggo_diff_v1',
  muted: 'ggo_muted_v1',
};

const SPEAKER_COLORS = {
  MIRA: '#5de8ff', ROOK: '#ffd166', VANTA: '#ff8a4c', GEKKO: '#7dffb2', WARDEN: '#ff5c6c', COMMS: '#b9c6e6',
};

// ---------------------------------------------------------------------------
// Final display-space grade: speed lines, damage rim, grain, scope mask.
// ---------------------------------------------------------------------------
const FinalShader = {
  uniforms: {
    tDiffuse: { value: null },
    uTime: { value: 0 },
    uDamage: { value: 0 },
    uLow: { value: 0 },
    uSpeed: { value: 0 },
    uScope: { value: 0 },
    uAspect: { value: 16 / 9 },
    uFlash: { value: 0 },
  },
  vertexShader: /* glsl */`
    varying vec2 vUv;
    void main() {
      vUv = uv;
      gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
    }
  `,
  fragmentShader: /* glsl */`
    uniform sampler2D tDiffuse;
    uniform float uTime, uDamage, uLow, uSpeed, uScope, uAspect, uFlash;
    varying vec2 vUv;
    float hash(vec2 p) {
      p = fract(p * vec2(123.34, 456.21));
      p += dot(p, p + 45.32);
      return fract(p.x * p.y);
    }
    void main() {
      vec2 c = vUv - 0.5;
      vec2 uv = vUv;
      vec2 ca = c * vec2(uAspect * 0.8, 1.0);
      float r2 = length(ca);
      vec4 col = texture2D(tDiffuse, uv);
      // chromatic split when hurt
      if (uDamage > 0.001) {
        vec2 off = c * uDamage * 0.016;
        col.r = mix(col.r, texture2D(tDiffuse, uv + off).r, 0.8);
        col.b = mix(col.b, texture2D(tDiffuse, uv - off).b, 0.8);
      }
      // saturation pop for the cel look
      float lum = dot(col.rgb, vec3(0.299, 0.587, 0.114));
      col.rgb = mix(vec3(lum), col.rgb, 1.1);
      col.rgb = clamp((col.rgb - 0.5) * 1.04 + 0.5, 0.0, 1.6);
      // radial anime speed lines at screen edges while sprinting
      if (uSpeed > 0.01) {
        vec2 sc = c * vec2(uAspect, 1.0);
        float ang = atan(sc.y, sc.x);
        float rad = length(sc);
        float wobble = sin(rad * 26.0 - uTime * 7.0) * 0.55;
        float seg = floor(ang * 24.0 / 3.14159 + wobble + 0.5);
        float n = hash(vec2(seg, floor(uTime * 22.0) * 0.37 + seg * 0.13));
        float streak = smoothstep(0.84, 0.99, n) * smoothstep(0.33, 0.74, rad);
        float fadeEdge = smoothstep(0.5, 0.98, rad);
        col.rgb += vec3(0.78, 0.92, 1.0) * streak * fadeEdge * uSpeed * 0.5;
      }
      // damage + low health red rim
      float edge = smoothstep(0.3, 0.86, r2);
      float pulse = 0.72 + 0.28 * sin(uTime * 6.0);
      col.rgb = mix(col.rgb, vec3(0.94, 0.07, 0.15), edge * uDamage * 0.62);
      col.rgb = mix(col.rgb, vec3(0.78, 0.02, 0.1), edge * uLow * 0.42 * pulse);
      // muzzle flash lift
      col.rgb += vec3(1.0, 0.9, 0.7) * uFlash * (0.2 + 0.55 * edge);
      // vignette
      col.rgb *= 1.0 - 0.32 * smoothstep(0.42, 1.05, r2);
      // film grain
      col.rgb += (hash(uv * vec2(1733.0, 977.0) + fract(uTime) * 61.0) - 0.5) * 0.026;
      // rail scope mask
      if (uScope > 0.001) {
        vec2 q = (vUv - 0.5) * vec2(uAspect, 1.0);
        float d = length(q);
        float mask = smoothstep(0.33, 0.345, d);
        float ring = smoothstep(0.358, 0.35, d) * smoothstep(0.338, 0.345, d);
        col.rgb = mix(col.rgb, col.rgb * 0.16 + vec3(0.02, 0.03, 0.08), mask * uScope);
        col.rgb = mix(col.rgb, vec3(0.72, 0.52, 1.0), ring * 0.85 * uScope);
        col.rgb *= 1.0 - 0.22 * smoothstep(0.18, 0.33, d) * uScope;
      }
      gl_FragColor = vec4(col.rgb, 1.0);
    }
  `,
};

const _v1 = new THREE.Vector3();
const _v2 = new THREE.Vector3();

function disposeObject(root) {
  if (!root) return;
  root.parent?.remove(root);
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

function newPlayer(x, z, yaw) {
  return {
    pos: new THREE.Vector3(x, 0, z), y: 0, vy: 0, onGround: true,
    vel: { x: 0, z: 0 }, speed2d: 0,
    yaw, pitch: 0, recoilYaw: 0, recoilPitch: 0,
    hp: 100, maxHp: 100, armor: 0, maxArmor: 100, dead: false,
    weapon: null, fireCD: 0, lastShotT: -10, bloom: 0, adsT: 0,
    reloadT: 0, reloadDur: 0, reloadActive: false, autoReloaded: false,
    pumpT: 0, switchT: 0, switchDur: 0.36, switchFromDown: true, pendingFinal: 0,
    kickPos: 0, kickVel: 0, kickRot: 0, flashT: 0, flashSeed: 0, hitT: 0,
    crouching: false, crouchAmt: 0, sprinting: false, sprintAmt: 0,
    bobPhase: 0, bobAmt: 0, landDip: 0, jumpBob: 0, stepAcc: 0,
    invuln: 0, hurtT: 0,
  };
}

export class Game {
  constructor(canvas, ui) {
    this.canvas = canvas;
    this.ui = ui || null;
    if (this.ui) this.ui.game = this;

    // ---- renderer ----
    this.renderer = new THREE.WebGLRenderer({ canvas, antialias: false, powerPreference: 'high-performance', stencil: false });
    this.renderer.outputColorSpace = THREE.SRGBColorSpace;
    this.renderer.toneMapping = THREE.NoToneMapping;
    this.renderer.shadowMap.enabled = true;
    this.renderer.shadowMap.type = THREE.PCFShadowMap;
    this.maxAniso = Math.min(8, this.renderer.capabilities.getMaxAnisotropy());

    this.scene = new THREE.Scene();
    this.scene.userData.maxAniso = this.maxAniso;
    this.camera = new THREE.PerspectiveCamera(78, 16 / 9, 0.05, 420);
    this.camera.rotation.order = 'YXZ';
    this.scene.add(this.camera);

    // ---- FX systems ----
    this.particles = new Particles(this.scene, 640);
    this.tracers = new Tracers(this.scene);
    this.fx = new FXList(this.scene);
    this.audio = new AudioSys();

    // ---- viewmodels ----
    this.viewmodels = createViewmodels();
    this.viewmodels.root.visible = false;
    this.camera.add(this.viewmodels.root);
    this.vmLight = new THREE.PointLight(0xd6e4ff, 0.5, 7, 2);
    this.vmLight.position.set(0.12, 0.18, 0.15);
    this.camera.add(this.vmLight);
    this.muzzleFlash = this._buildMuzzleFlash();
    this.camera.add(this.muzzleFlash);

    // ---- post-processing ----
    this.composer = new EffectComposer(this.renderer);
    this.renderPass = new RenderPass(this.scene, this.camera);
    this.composer.addPass(this.renderPass);
    this.bloomPass = new UnrealBloomPass(new THREE.Vector2(1280, 720), 0.42, 0.55, 0.82);
    this.composer.addPass(this.bloomPass);
    this.composer.addPass(new OutputPass());
    this.postPass = new ShaderPass(FinalShader);
    this.composer.addPass(this.postPass);

    // ---- persistent state ----
    this.state = 'boot';
    this.mode = 'campaign';
    this.arena = null;
    this.time = 0;
    this.levelIndex = 0;
    this.level = null;
    this.world = null;
    this.enemies = [];
    this.pickups = [];
    this.rockets = [];
    this.pendingBarrels = [];
    this.timers = [];
    this.boss = null;
    this.bossFight = false;
    this.bossSpawned = false;
    this.bossCheckpoint = false;
    this.bossDropped = new Set();
    this.bossBarksShown = new Set();
    this.cutscene = null;
    this.cutsceneKind = null;
    this.cutsceneDone = null;
    this.triggers = [];
    this.shake = 0;
    this.tracerGlow = 0;
    this.time2 = 0;
    this.deathT = 0;
    this.victoryT = 0;
    this.hadLock = false;
    this.lastWheel = 0;
    this.titleIdx = 0;
    this.titleFirst = true;
    this.dialogue = [];
    this.dialogueCur = null;
    this.dialogueGap = 0;
    this.inv = {};
    this.player = newPlayer(0, 0, 0);
    this.stats = this.freshStats();
    this.godMode = false;
    this.diffId = 'agent';
    this.diff = DIFFS.agent;
    this.unlocked = 1;
    this.cleared = new Set();
    this.bypassLock = false;
    this.lookEnabled = true;
    this._load();

    this.input = {
      keys: {}, fire: false, firePressed: false, ads: false, jumpPressed: false, interactPressed: false,
    };

    this._bindEvents();
    this.resize();
  }

  // -------------------------------------------------------------------------
  // Setup helpers
  // -------------------------------------------------------------------------
  _buildMuzzleFlash() {
    const g = new THREE.Group();
    const matA = new THREE.MeshBasicMaterial({ color: 0xfff3b8, transparent: true, opacity: 0.88, blending: THREE.AdditiveBlending, depthWrite: false, depthTest: false, fog: false, side: THREE.DoubleSide });
    const matB = new THREE.MeshBasicMaterial({ color: 0xffa53d, transparent: true, opacity: 0.85, blending: THREE.AdditiveBlending, depthWrite: false, depthTest: false, fog: false, side: THREE.DoubleSide });
    for (const rot of [0, Math.PI / 4, -Math.PI / 4]) {
      const q = new THREE.Mesh(new THREE.PlaneGeometry(0.25, 0.25), rot === 0 ? matA : matB);
      q.rotation.z = rot;
      g.add(q);
    }
    const cone = new THREE.Mesh(new THREE.ConeGeometry(0.055, 0.3, 6), matA);
    cone.rotation.x = -Math.PI / 2;
    cone.position.z = -0.14;
    g.add(cone);
    for (const c of g.children) c.renderOrder = 9;
    g.visible = false;
    return g;
  }

  freshStats() {
    return { time: 0, kills: 0, headshots: 0, shots: 0, hits: 0, score: 0, pickups: 0, barrels: 0 };
  }

  _load() {
    try {
      const u = parseInt(localStorage.getItem(SAVE_KEYS.unlocked) || '1', 10);
      this.unlocked = clamp(Number.isFinite(u) ? u : 1, 1, LEVELS.length);
      const c = JSON.parse(localStorage.getItem(SAVE_KEYS.cleared) || '[]');
      if (Array.isArray(c)) this.cleared = new Set(c);
      const d = localStorage.getItem(SAVE_KEYS.diff);
      if (d && DIFFS[d]) this.diffId = d;
      const muted = localStorage.getItem(SAVE_KEYS.muted) === '1';
      this.audio.setMuted(muted);
    } catch (e) { /* storage unavailable */ }
    this.diff = DIFFS[this.diffId] || DIFFS.agent;
  }

  _save() {
    try {
      localStorage.setItem(SAVE_KEYS.unlocked, String(this.unlocked));
      localStorage.setItem(SAVE_KEYS.cleared, JSON.stringify([...this.cleared]));
      localStorage.setItem(SAVE_KEYS.diff, this.diffId);
      localStorage.setItem(SAVE_KEYS.muted, this.audio.muted ? '1' : '0');
    } catch (e) { /* ignore */ }
  }

  setDifficulty(id) {
    if (!DIFFS[id]) return;
    this.diffId = id;
    this.diff = DIFFS[id];
    this._save();
  }

  toggleMute() {
    this.audio.setMuted(!this.audio.muted);
    this._save();
    if (this.ui) this.ui.syncMute();
  }

  // -------------------------------------------------------------------------
  // Events / input
  // -------------------------------------------------------------------------
  _bindEvents() {
    window.addEventListener('resize', () => this.resize());
    window.addEventListener('keydown', (e) => this._onKeyDown(e));
    window.addEventListener('keyup', (e) => { this.input.keys[e.code] = false; });
    window.addEventListener('blur', () => { this.input.keys = {}; this.input.fire = false; this.input.ads = false; });
    document.addEventListener('mousemove', (e) => this._onMouseMove(e));
    document.addEventListener('mousedown', (e) => this._onMouseDown(e));
    document.addEventListener('mouseup', (e) => this._onMouseUp(e));
    document.addEventListener('contextmenu', (e) => { if (e.target === this.canvas) e.preventDefault(); });
    document.addEventListener('wheel', (e) => {
      if (this.state !== 'playing' || !this._canLook()) return;
      const now = performance.now();
      if (now - this.lastWheel < 130) return;
      this.lastWheel = now;
      cycleWeapon(this, e.deltaY > 0 ? 1 : -1);
    }, { passive: true });
    document.addEventListener('pointerlockchange', () => {
      const locked = document.pointerLockElement === this.canvas;
      if (locked) {
        this.hadLock = true;
        this.ui && this.ui.setLockHint(false);
      } else {
        if (this.hadLock && this.state === 'playing' && !this.bypassLock) {
          this.pause();
        }
        this.hadLock = false;
      }
    });
  }

  _canLook() {
    return this.bypassLock || document.pointerLockElement === this.canvas;
  }

  requestLock() {
    if (this.bypassLock) { this.ui && this.ui.setLockHint(false); return; }
    try {
      const r = this.canvas.requestPointerLock();
      if (r && r.catch) r.catch(() => {});
    } catch (e) { /* ignore */ }
  }

  setBypassLock(v) {
    this.bypassLock = !!v;
    if (this.bypassLock) { this.hadLock = false; this.ui && this.ui.setLockHint(false); }
  }

  _onMouseMove(e) {
    if (this.state !== 'playing' || !this.lookEnabled || !this._canLook()) return;
    const p = this.player;
    if (!p) return;
    const def = WEAPONS[p.weapon] || WEAPONS.pistol;
    const ads = easeOutCubic(clamp(p.adsT, 0, 1));
    let sens = 0.00215;
    if (def.scope) sens *= lerp(1, 0.42, ads);
    else sens *= lerp(1, 0.72, ads);
    p.yaw -= (e.movementX || 0) * sens;
    p.pitch -= (e.movementY || 0) * sens;
    p.pitch = clamp(p.pitch, -1.45, 1.45);
    if (p.yaw > Math.PI * 2) p.yaw -= Math.PI * 2;
    if (p.yaw < -Math.PI * 2) p.yaw += Math.PI * 2;
  }

  _onMouseDown(e) {
    if (this.state === 'playing') {
      const onCanvas = e.target === this.canvas || (this.ui && this.ui.isHudTarget(e.target));
      if (!this._canLook()) {
        if (onCanvas) this.requestLock();
        return;
      }
      if (e.button === 0) { this.input.fire = true; this.input.firePressed = true; }
      if (e.button === 2) this.input.ads = true;
    } else if (this.state === 'title' || this.state === 'select' || this.state === 'briefing') {
      this.audio.init();
    }
  }

  _onMouseUp(e) {
    if (e.button === 0) { this.input.fire = false; }
    if (e.button === 2) this.input.ads = false;
  }

  _onKeyDown(e) {
    const code = e.code;
    // unlock audio on first gesture
    if (['Space', 'Enter', 'ArrowUp', 'ArrowDown', 'Tab'].includes(code) && e.target && e.target.tagName === 'BUTTON') {
      // let buttons handle their own activation
    } else if (code === 'Space' || code.startsWith('Arrow')) e.preventDefault();

    if (code === 'Escape') {
      if (this.state === 'playing') { this.pause(); return; }
      if (this.state === 'paused') { this.resume(); return; }
      if (this.state === 'select' || this.state === 'briefing' || this.state === 'arena_lobby') { this.showTitle(); return; }
    }
    if (this.state === 'cutscene') {
      if ((code === 'Space' || code === 'Enter') && !e.repeat) { e.preventDefault(); this.finishCutscene(); }
      return;
    }
    if (this.state === 'paused') {
      if (code === 'KeyM') this.toggleMute();
      return;
    }
    if (this.state !== 'playing') return;
    const p = this.player;
    this.input.keys[code] = true;
    if (e.repeat) return;
    switch (code) {
      case 'Space': this.input.jumpPressed = true; break;
      case 'KeyE': this.input.interactPressed = true; break;
      case 'KeyR': startReload(this); break;
      case 'KeyQ': cycleWeapon(this, 1); break;
      case 'Digit1': case 'Digit2': case 'Digit3': case 'Digit4': {
        const id = WEAPON_ORDER[Number(code.slice(-1)) - 1];
        if (this.inv[id] && this.inv[id].owned) switchWeapon(this, id);
        break;
      }
      case 'KeyM': this.toggleMute(); break;
      default: break;
    }
    if (p.dead) this.input.keys = {};
  }

  // -------------------------------------------------------------------------
  // Sizing / render
  // -------------------------------------------------------------------------
  resize() {
    const w = window.innerWidth, h = window.innerHeight;
    this.width = w; this.height = h;
    this.renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.75));
    this.renderer.setSize(w, h, false);
    this.camera.aspect = w / h;
    this.camera.updateProjectionMatrix();
    this.composer.setSize(w, h);
    this.bloomPass.setSize(w, h);
    if (this.postPass) this.postPass.uniforms.uAspect.value = w / h;
  }

  render() {
    this.composer.render();
  }

  // -------------------------------------------------------------------------
  // World lifecycle
  // -------------------------------------------------------------------------
  _clearScene() {
    if (this.cutscene) {
      try { this.cutscene.dispose(); } catch (e) { /* ignore */ }
      this.cutscene = null;
    }
    for (const r of this.rockets) {
      if (r.mesh) { this.scene.remove(r.mesh); disposeObject(r.mesh); }
      if (r.ring) { this.scene.remove(r.ring); r.ring.geometry.dispose(); r.ring.material.dispose(); }
    }
    this.rockets = [];
    this.pendingBarrels = [];
    for (const e of this.enemies) disposeObject(e.root);
    this.enemies = [];
    this.pickups = [];
    this.boss = null;
    this.timers = [];
    if (this.world) {
      try { this.world.dispose(); } catch (e) { /* ignore */ }
      this.world = null;
    }
    this.fx.clear();
    this.tracers.clear();
    this.shake = 0;
    this.dialogue = [];
    this.dialogueCur = null;
    this.dialogueGap = 0;
    if (this.ui) { this.ui.setBossBar(null); this.ui.prompt(null); this.ui.setLockHint(false); }
  }

  // -------------------------------------------------------------------------
  // Title / menus
  // -------------------------------------------------------------------------
  init() {
    this.showTitle(true);
    return this;
  }

  showTitle(first = false) {
    if (this.mode === 'arena' || this.arena || this.state === 'arena_lobby') this._teardownArena();
    this.audio.stopMusic();
    this._clearScene();
    if (this.ui) { this.ui.hideHud(); this.ui.letterbox(false); this.ui.setSubtitle(null); }
    if (this.titleFirst) { this.titleIdx = 0; this.titleFirst = false; }
    else if (!first) this.titleIdx = (this.titleIdx + 1) % LEVELS.length;
    this.level = LEVELS[this.titleIdx];
    this.levelIndex = this.titleIdx;
    this.world = new World(this.scene, this.level, { titleOnly: false });
    this.state = 'title';
    this.viewmodels.root.visible = false;
    this.muzzleFlash.visible = false;
    this.camera.fov = 56;
    this.camera.updateProjectionMatrix();
    this._titleCamera(0);
    if (this.ui) this.ui.showTitle();
    if (document.pointerLockElement === this.canvas) document.exitPointerLock();
  }

  _titleCamera(t) {
    const [px, py, pz] = TITLE_CAM.pos;
    const drift = Math.sin(t * 0.11) * 2.4;
    this.camera.position.set(px + drift, py + Math.sin(t * 0.19) * 0.5, pz + Math.cos(t * 0.11) * 1.0);
    this.camera.lookAt(TITLE_CAM.look[0] + drift * 0.25, TITLE_CAM.look[1] + Math.sin(t * 0.13) * 0.3, TITLE_CAM.look[2]);
  }

  openSelect() {
    if (this.state !== 'title' && this.state !== 'select') return;
    this.audio.init();
    this.audio.play('confirm');
    this.state = 'select';
    if (this.ui) this.ui.showSelect();
  }

  backToTitle() {
    this.audio.play('ui');
    this.showTitle();
  }

  openBriefing(index) {
    if (index < 0 || index >= LEVELS.length) return;
    if (index >= this.unlocked) { this.audio.play('deny'); return; }
    this.audio.init();
    this.audio.play('select');
    this.levelIndex = index;
    this.state = 'briefing';
    if (this.ui) this.ui.showBriefing(index);
  }

  // -------------------------------------------------------------------------
  // Multiplayer arena
  // -------------------------------------------------------------------------
  _teardownArena() {
    if (this.arena) {
      try { this.arena.dispose(); } catch (e) { /* ignore */ }
      this.arena = null;
    }
    this.mode = 'campaign';
    this.pickups = [];
    this.deathT = 0;
    if (this.ui && this.ui.hideArenaOverlays) this.ui.hideArenaOverlays();
  }

  _showArenaLobby(status, kind) {
    this._clearScene();
    this.mode = 'campaign';
    this.level = ARENA_LEVEL;
    this.levelIndex = 0;
    this.world = new World(this.scene, this.level, { arena: true });
    this.state = 'arena_lobby';
    this.viewmodels.root.visible = false;
    this.muzzleFlash.visible = false;
    this.camera.fov = 62;
    this.camera.updateProjectionMatrix();
    this._arenaCamera(0);
    if (this.ui) {
      this.ui.showArenaLobby();
      if (status) this.ui.setArenaStatus(status, kind || '');
    }
    if (document.pointerLockElement === this.canvas) document.exitPointerLock();
  }

  openArena() {
    if (this.state !== 'title' && this.state !== 'arena_lobby') return;
    this.audio.init();
    this.audio.play('confirm');
    this._teardownArena();
    this._showArenaLobby();
  }

  connectArena(url, name) {
    this.audio.init();
    if (!this.arena) this.arena = new ArenaClient(this);
    if (this.ui) this.ui.setArenaStatus('CONNECTING TO ARENA…');
    this.arena.connect(url, name);
  }

  onArenaError(msg) {
    if (!this.ui) return;
    if (this.state === 'arena_lobby') this.ui.setArenaStatus(String(msg), 'error');
    else this.ui.toast(String(msg), 'warn', 0xff5c5c);
  }

  onArenaDisconnected() {
    this._teardownArena();
    this._showArenaLobby('DISCONNECTED FROM ARENA', 'error');
  }

  startArenaMatch(arena, welcome) {
    this.arena = arena;
    this.mode = 'arena';
    if (arena) arena.disposeRemotes();
    this._clearScene();
    this.level = ARENA_LEVEL;
    this.levelIndex = 0;
    this.world = new World(this.scene, this.level, { arena: true });
    this.enemies = [];
    this.boss = null;
    this.bossFight = false;
    this.bossSpawned = false;
    this.bossCheckpoint = false;
    this.triggers = [];
    this.timers = [];
    this.stats = this.freshStats();
    this.deathT = 0;
    this.victoryT = 0;
    this.shake = 0;
    this.dialogue = [];
    this.dialogueCur = null;
    const p = this.player = newPlayer(0, 0, 0);
    this.inv = {};
    for (const id of WEAPON_ORDER) {
      const def = WEAPONS[id];
      this.inv[id] = { owned: true, mag: def.mag, reserve: def.infinite ? 0 : def.startReserve };
    }
    p.weapon = null;
    switchWeapon(this, 'rifle', true);
    p.dead = false;
    this.input.fire = false; this.input.ads = false; this.input.firePressed = false;
    this.input.jumpPressed = false; this.input.interactPressed = false; this.input.keys = {};
    this.camera.fov = 78;
    this.camera.updateProjectionMatrix();
    this.viewmodels.root.visible = true;
    this.muzzleFlash.visible = false;
    this.postPass.uniforms.uScope.value = 0;
    this.state = 'playing';
    arena.setupMatch(welcome);
    if (this.ui) this.ui.startArenaHud(this.level, { fragLimit: arena.fragLimit });
    this.audio.startMusic(this.level.theme.music, 'normal');
    this.requestLock();
  }

  _arenaCamera(t) {
    const r = 30;
    const ang = t * 0.07;
    this.camera.position.set(Math.cos(ang) * r, 16 + Math.sin(t * 0.13) * 1.5, Math.sin(ang) * r);
    this.camera.lookAt(0, 1.5, 0);
  }

  _updateArenaPlaying(dt) {
    const a = this.arena, p = this.player;
    if (!a || !p) return;
    this.stats.time += dt;
    if (!a.frozen && !a.ended) {
      if (!p.dead) {
        this._updatePlayer(dt);
        updateWeapons(this, dt);
      } else {
        this.deathT += dt;
        this.input.firePressed = false;
      }
    } else {
      this.input.firePressed = false;
      this.input.fire = false;
      this.input.ads = false;
    }
    updateViewModel(this, dt);
    a.update(dt);
    this.shake = Math.max(0, this.shake - dt * 2.5);
    this.tracerGlow = Math.max(0, this.tracerGlow - dt * 1.4);
    this._updateCameraPlaying(dt);
  }

  // -------------------------------------------------------------------------
  // Level start / restart
  // -------------------------------------------------------------------------
  startLevel(index, opts = {}) {
    this.audio.init();
    this._clearScene();
    if (this.ui) { this.ui.hideScreens(); this.ui.letterbox(false); }
    this.levelIndex = clamp(index, 0, LEVELS.length - 1);
    const level = this.level = LEVELS[this.levelIndex];
    const world = this.world = new World(this.scene, level);

    // enemies
    for (const sp of world.enemySpawns) {
      this.enemies.push(new Enemy(this, sp.type, sp.x, sp.z));
    }
    // pickups
    for (const sp of world.pickupSpawns) {
      this.pickups.push(new Pickup(this, { type: sp.type, weapon: sp.weapon, x: sp.x, z: sp.z }));
    }
    this.triggers = level.triggers.map((t) => ({ ...t, fired: false }));
    this.stats = this.freshStats();
    this.bossFight = false; this.bossSpawned = false; this.bossCheckpoint = false;
    this.bossDropped = new Set(); this.bossBarksShown = new Set();
    this.victoryT = 0; this.deathT = 0;
    this.cutsceneDone = null; this.cutsceneKind = null;

    // player
    const start = world.playerStart;
    const ex = world.extractionPos;
    const yaw0 = Math.atan2(-(ex.x - start.x), -(ex.z - start.z));
    const p = this.player = newPlayer(start.x, start.z, yaw0);
    this.inv = {};
    for (const id of WEAPON_ORDER) this.inv[id] = { owned: false, mag: 0, reserve: 0 };
    for (const id of level.startWeapons) giveWeapon(this, id, { silent: true });
    p.weapon = null;
    switchWeapon(this, level.startWeapons[level.startWeapons.length - 1], true);
    this.input.fire = false; this.input.ads = false; this.input.firePressed = false; this.input.jumpPressed = false; this.input.interactPressed = false; this.input.keys = {};

    this.camera.fov = 78;
    this.camera.updateProjectionMatrix();
    this.viewmodels.root.visible = true;
    this.muzzleFlash.visible = false;
    this.postPass.uniforms.uScope.value = 0;

    this.state = 'playing';
    if (this.ui) {
      this.ui.startHud(level);
    }
    this.audio.startMusic(level.theme.music, 'normal');

    if (opts.checkpoint === 'boss' && level.boss) {
      this._setupBossCheckpoint();
    } else {
      // intro chatter
      level.intro.forEach((l, i) => this.showSubtitle({ s: l.s, text: l.t, dur: Math.max(2.6, Math.min(5.2, l.t.length * 0.052)), delay: 1.9 + i * 0.5 }));
    }
    this.requestLock();
  }

  restartLevel() {
    this.audio.play('confirm');
    this.startLevel(this.levelIndex);
  }

  _setupBossCheckpoint() {
    const level = this.level;
    // clear the approach enemies, keep the arena clean for the rematch
    for (const e of this.enemies) disposeObject(e.root);
    this.enemies = [];
    const p = this.player;
    const at = this.world.cellCenter(12, 7);
    p.pos.set(at.x, 0, at.z);
    p.hp = p.maxHp; p.armor = 50;
    p.yaw = Math.atan2(-(this.world.cellCenter(12, 4).x - at.x), -(this.world.cellCenter(12, 4).z - at.z));
    p.pitch = 0.02;
    for (const id of WEAPON_ORDER) {
      if (!this.inv[id].owned) giveWeapon(this, id, { silent: true });
      const def = WEAPONS[id];
      this.inv[id].mag = def.mag;
      if (!def.infinite) this.inv[id].reserve = Math.max(this.inv[id].reserve, def.startReserve);
    }
    switchWeapon(this, 'rifle', true);
    // drop straight back into the WARDEN fight with a fresh boss
    this.beginBossFight(true);
  }

  // -------------------------------------------------------------------------
  // Pause / resume / quit
  // -------------------------------------------------------------------------
  pause() {
    if (this.state !== 'playing') return;
    this.state = 'paused';
    this.input.keys = {}; this.input.fire = false; this.input.ads = false;
    this.audio.play('ui');
    if (this.ui) this.ui.showPause();
    if (document.pointerLockElement === this.canvas) document.exitPointerLock();
  }

  resume() {
    if (this.state !== 'paused') return;
    this.state = 'playing';
    this.audio.play('confirm');
    if (this.ui) this.ui.hideScreens();
    this.requestLock();
  }

  quitToTitle() {
    this.audio.stopMusic();
    if (this.mode === 'arena' || this.arena || this.state === 'arena_lobby') this._teardownArena();
    this.showTitle();
  }

  // -------------------------------------------------------------------------
  // Death
  // -------------------------------------------------------------------------
  onPlayerDeath(source) {
    if (this.state !== 'playing') return;
    this.state = 'dead';
    this.deathT = 0;
    this.input.fire = false; this.input.ads = false; this.input.keys = {};
    this.audio.stopMusic();
    this.audio.play('death');
    if (this.ui) {
      this.ui.prompt(null);
      this.ui.setBossBar(this.boss && !this.boss.dead ? { ratio: this.boss.hp / this.boss.maxHp, phase: this.boss.bossPhase } : null);
    }
    if (document.pointerLockElement === this.canvas) document.exitPointerLock();
    const canBossRetry = this.bossCheckpoint && this.boss && !this.boss.dead;
    if (this.ui) this.ui.showDead(canBossRetry);
  }

  retryBossCheckpoint() {
    this.audio.play('confirm');
    this.startLevel(this.levelIndex, { checkpoint: 'boss' });
  }

  // -------------------------------------------------------------------------
  // Combat callbacks (called from Enemy / combat)
  // -------------------------------------------------------------------------
  pad() {
    const ex = this.world.extractionPos.x, ez = this.world.extractionPos.z;
    return { ex, ez };
  }

  enemyShoot(enemy, dx, dz, dist, los) {
    const p = this.player;
    if (!p || p.dead) return;
    const def = enemy.def;
    const side = enemy.isBoss ? (enemy.shotIndex++ % 2) : 0;
    const muzzle = enemy.getMuzzleWorld(side).clone();
    const eye = eyePos(p, _v1).clone();
    const chest = eye.clone(); chest.y -= 0.5 + (Math.random() - 0.5) * 0.25;
    // hit chance model
    let chance = def.hitChance * clamp(1.18 - dist / 62, 0.42, 1.05);
    if (p.crouching) chance *= 0.8;
    if (p.sprinting) chance *= 0.72;
    if (p.speed2d > 4) chance *= 0.86;
    chance *= this.diff.enemyHit ?? 1;
    const hit = Math.random() < chance;

    const target = chest.clone();
    if (!hit) {
      // miss: offset perpendicular to the line of fire, slightly behind the player
      const nx = dx / (dist || 1), nz = dz / (dist || 1);
      const px = -nz, pz = nx;
      const sideOff = (Math.random() < 0.5 ? -1 : 1) * (0.75 + Math.random() * 1.9);
      const back = 0.4 + Math.random() * 4.5;
      target.x += px * sideOff + nx * back;
      target.z += pz * sideOff + nz * back;
      target.y += (Math.random() - 0.5) * 2.2 + 0.2;
    }
    // clamp tracer against walls
    const tx = target.x - muzzle.x, tz = target.z - muzzle.z;
    const tl = Math.hypot(tx, tz) || 1;
    const wall = this.world.raycastWalls2D(muzzle.x, muzzle.z, tx / tl, tz / tl, tl);
    const len = Math.min(tl, wall + 0.05);
    target.x = muzzle.x + (tx / tl) * len;
    target.z = muzzle.z + (tz / tl) * len;

    const color = enemy.isBoss ? 0xffd166 : (enemy.accentHex || 0xff6070);
    this.tracers.spawn(muzzle, target, color, enemy.isBoss ? 0.06 : 0.032, enemy.isBoss ? 0.09 : 0.06);
    this.particles.emit({ pos: muzzle, count: enemy.isBoss ? 5 : 3, color, color2: 0xffffff, speedMin: 0.6, speedMax: 3.5, life: 0.16, size: 0.35, jitter: 0.05, drag: 2 });

    const vol = clamp(1.05 - dist / 42, 0.22, 0.85);
    if (enemy.isBoss) this.audio.play('bossShoot', { vol: vol * 0.95, rate: 0.9 + Math.random() * 0.08 });
    else this.audio.play('enemyShoot', { vol: vol * 0.8, rate: 0.92 + Math.random() * 0.16 });

    if (hit) {
      let dmg = def.damage * this.diff.enemyDmg * (0.85 + Math.random() * 0.3);
      if (enemy.isBoss && enemy.bossPhase >= 3) dmg *= 1.15;
      damagePlayer(this, dmg, 'enemy');
    }
  }

  onEnemyKilled(enemy, info = {}) {
    const def = enemy.def;
    this.stats.kills++;
    let score = def.score;
    if (info.head) { this.stats.headshots++; score += 25; }
    score = Math.round(score * (this.diff.scoreMult || 1));
    this.stats.score += score;
    if (info.weapon !== 'debug' && this.ui) {
      const label = enemy.isBoss ? 'WARDEN DESTROYED' : info.head ? `HEADSHOT · ${def.name}` : def.name;
      this.ui.killFeed(label, `+${score}`, info.head);
    }
    if (this.ui) this.ui.bumpKill && this.ui.bumpKill();

    if (enemy.isBoss) { this.onBossDeath(enemy); return; }

    // drop supplies
    if (Math.random() < def.dropAmmo) this._spawnDrop(enemy.x, enemy.z, Math.random() < 0.18 ? 'ammoBig' : 'ammo');
    if (Math.random() < def.dropMed) this._spawnDrop(enemy.x + 0.4, enemy.z + 0.3, 'med');

    // wake up nearby friends
    for (const o of this.enemies) {
      if (o === enemy || o.dead || o.alerted) continue;
      const d = Math.hypot(o.x - enemy.x, o.z - enemy.z);
      if (d < 13) o.alert();
    }
  }

  _spawnDrop(x, z, type) {
    if (!this.world) return;
    let px = x, pz = z;
    if (this.world.collidesCircle(px, pz, 0.25, true)) {
      const cell = this.world.cellOf(px, pz);
      const free = this.world.nearestFreeCell(cell.c, cell.r, false);
      const c = this.world.cellCenter(free.c, free.r);
      px = c.x; pz = c.z;
    }
    const pk = new Pickup(this, { type, x: px, z: pz });
    this.pickups.push(pk);
    this.fx.ring({ x: px, z: pz }, 1.6, pk.color, 0.45);
  }

  onBossPhase(boss, phase) {
    if (this.ui) {
      this.ui.toast(`WARDEN // PHASE ${phase}`, 'boss', 0xffd166);
      this.ui.bossPhasePulse && this.ui.bossPhasePulse(phase);
    }
    this.audio.play('bossRoar', { vol: 0.6 });
    this.shake = Math.min(1.2, this.shake + 0.5);
  }

  onBossDeath(boss) {
    if (this.state !== 'playing') return;
    this.state = 'victory';
    this.victoryT = 2.6;
    this.player.invuln = 999;
    this.eventT = 0;
    this.input.fire = false; this.input.ads = false; this.input.keys = {};
    this.fx.explosion(new THREE.Vector3(boss.x, 2.2, boss.z), 3.2, 0xffe27a, 0xff5b3d);
    this.fx.ring({ x: boss.x, z: boss.z }, 12, 0xffd166, 0.7);
    this.particles.emit({ pos: { x: boss.x, y: 2.2, z: boss.z }, count: 40, color: 0xffd166, color2: 0xff4a2a, speedMin: 2, speedMax: 12, up: 4, life: 0.9, size: 0.9, gravity: 4, jitter: 0.8, drag: 1.2 });
    this.audio.play('explosion', { vol: 1 });
    this.audio.play('farBoom', { vol: 0.7 });
    this.audio.stopMusic();
    this.shake = 1.1;
    // remaining guards power down
    for (const e of this.enemies) {
      if (!e.dead && e !== boss) e.takeDamage(99999, { weapon: 'debug' });
    }
    this.timers.push({ t: 0.55, fn: () => { this.fx.explosion(new THREE.Vector3(boss.x + 1.2, 3.0, boss.z - 0.6), 2.2, 0xffe27a, 0xff5b3d); this.audio.play('explosion', { vol: 0.85 }); this.shake = 0.9; } });
    this.timers.push({ t: 1.2, fn: () => { this.fx.explosion(new THREE.Vector3(boss.x - 1.0, 1.6, boss.z + 0.8), 2.4, 0xffd166, 0xff4a2a); this.audio.play('explosion', { vol: 0.8 }); this.shake = 0.7; } });
    if (this.ui) {
      this.ui.setBossBar(null);
      this.ui.prompt(null);
      this.ui.setObjective('EXITS: CHANGED');
      this.ui.toast('WARDEN DESTROYED', 'boss', 0xffd166);
    }
  }

  spawnRocket(x, z) {
    if (!this.world || !this.boss) return;
    const p = this.player;
    let tx = x, tz = z;
    if (this.world.collidesCircle(tx, tz, 0.4, true) || Math.hypot(tx - this.boss.x, tz - this.boss.z) > 34) {
      const cell = this.world.cellOf(tx, tz);
      const free = this.world.nearestFreeCell(cell.c, cell.r, false);
      const c = this.world.cellCenter(free.c, free.r);
      tx = c.x; tz = c.z;
    }
    // don't drop it right on the boss
    const bd = Math.hypot(tx - this.boss.x, tz - this.boss.z);
    if (bd < 3.5) { const k = 3.5 / (bd || 1); tx = this.boss.x + (tx - this.boss.x || 1) * k; tz = this.boss.z + (tz - this.boss.z) * k; }

    const boss = this.boss;
    const from = new THREE.Vector3(boss.x, 5.4, boss.z);
    const mesh = buildMissileModel(0xffd0a0);
    mesh.scale.setScalar(1.7);
    this.scene.add(mesh);
    const ringMat = new THREE.MeshBasicMaterial({ color: 0xff4d3d, transparent: true, opacity: 0.55, blending: THREE.AdditiveBlending, depthWrite: false, side: THREE.DoubleSide, fog: false });
    const ring = new THREE.Mesh(new THREE.RingGeometry(4.3, 4.75, 40), ringMat);
    ring.rotation.x = -Math.PI / 2;
    ring.position.set(tx, 0.09, tz);
    this.scene.add(ring);
    this.rockets.push({ tx, tz, from, t: 0, dur: 1.45, mesh, ring, ringMat });
    this.audio.play('rocket', { vol: 0.6, rate: 1.15 });
    if (this.ui) this.ui.toast('INCOMING', 'warn', 0xff5c5c);
  }

  _updateRockets(dt) {
    for (let i = this.rockets.length - 1; i >= 0; i--) {
      const r = this.rockets[i];
      r.t += dt;
      const u = clamp(r.t / r.dur, 0, 1);
      const bx = lerp(r.from.x, r.tx, u), bz = lerp(r.from.z, r.tz, u);
      const by = lerp(r.from.y, 0.55, u) + Math.sin(Math.PI * u) * 11;
      r.mesh.position.set(bx, by, bz);
      _v1.set(r.tx, 0.5, r.tz);
      r.mesh.lookAt(_v1);
      r.mesh.rotateZ(r.t * 14);
      // exhaust
      this.particles.emit({ pos: { x: bx, y: by, z: bz }, count: 1, color: 0xffc45c, color2: 0xff5533, speedMin: 0.4, speedMax: 1.4, life: 0.45, size: 0.95, jitter: 0.2, drag: 1.5 });
      const pulse = 0.5 + 0.5 * Math.sin(this.time * 22);
      r.ringMat.opacity = 0.35 + 0.4 * pulse * (0.4 + u * 0.6);
      r.ring.scale.setScalar(0.92 + 0.1 * pulse + 0.08 * u);
      if (u >= 1) {
        // impact
        this.scene.remove(r.mesh); disposeObject(r.mesh);
        this.scene.remove(r.ring); r.ring.geometry.dispose(); r.ringMat.dispose();
        this.rockets.splice(i, 1);
        this._explodeRocket(r);
      }
    }
  }

  _explodeRocket(r) {
    const pos = new THREE.Vector3(r.tx, 0.6, r.tz);
    this.fx.explosion(pos, 2.7, 0xffe27a, 0xff4a2a);
    this.fx.ring({ x: r.tx, z: r.tz }, 11, 0xff8a3d, 0.6);
    this.particles.emit({ pos: { x: r.tx, y: 0.8, z: r.tz }, count: 32, color: 0xffd166, color2: 0xff4a2a, speedMin: 2, speedMax: 12, up: 4, life: 0.85, size: 0.9, gravity: 5, jitter: 0.6, drag: 1.3, vary: 0.25 });
    this.particles.emit({ pos: { x: r.tx, y: 1.6, z: r.tz }, count: 18, color: 0x7a6a90, color2: 0x20162e, speedMin: 1, speedMax: 5, up: 4.5, life: 2.1, size: 2.2, gravity: -1.5, jitter: 0.9, drag: 0.6, vary: 0.35 });
    const p = this.player;
    const pd = Math.hypot(p.pos.x - r.tx, p.pos.z - r.tz);
    this.audio.play('explosion', { vol: clamp(1.05 - pd / 52, 0.4, 1) });
    this.shake = Math.min(1.4, this.shake + 0.9);
    for (const ob of this.world.obstacles) {
      if (ob.alive && ob.kind === 'barrel' && ob !== null) {
        const d = Math.hypot(ob.x - r.tx, ob.z - r.tz);
        if (d < 4.6) this.pendingBarrels.push({ ob, t: 0.1 + d * 0.04 });
      }
    }
    if (!p.dead && pd < 5.6) {
      const dmg = 40 * this.diff.enemyDmg * clamp(1 - pd / 6.6, 0, 1) + 6 * this.diff.enemyDmg;
      damagePlayer(this, dmg, 'rocket');
    }
  }

  bossStomp(boss) {
    const pos = { x: boss.x, z: boss.z };
    this.fx.ring(pos, 13, 0xffc65c, 0.65);
    this.fx.ring(pos, 7.5, 0xff5c4a, 0.45);
    for (let i = 0; i < 3; i++) {
      this.particles.emit({
        pos: { x: boss.x + (Math.random() - 0.5) * 3, y: 0.25, z: boss.z + (Math.random() - 0.5) * 3 },
        count: 18, color: 0xe8c8a8, color2: 0x7a5868, speedMin: 2.5, speedMax: 8.5, up: 1.8, life: 1.25, size: 1.1, gravity: 1.4, jitter: 0.9, drag: 1.9, vary: 0.35,
      });
    }
    this.audio.play('stomp', { vol: 0.95 });
    const p = this.player;
    const dx = p.pos.x - boss.x, dz = p.pos.z - boss.z;
    const dist = Math.hypot(dx, dz) || 0.001;
    this.shake = Math.min(1.4, this.shake + 0.85);
    if (dist < 7.4 && !p.dead) {
      const dmg = 26 * this.diff.enemyDmg * clamp(1.15 - dist / 9.5, 0.35, 1);
      damagePlayer(this, dmg, 'stomp');
      // knock the player back
      const k = 2.3 / dist;
      this.world.moveCircle(p.pos, dx * k, dz * k, 0.42);
    }
  }

  // -------------------------------------------------------------------------
  // Boss fight / cutscenes / level finish
  // -------------------------------------------------------------------------
  spawnBoss() {
    if (!this.level.boss) return null;
    if (this.boss && !this.boss.dead) return this.boss;
    const c = this.world.cellCenter(this.level.boss.spawn[0], this.level.boss.spawn[1]);
    const boss = new Enemy(this, 'boss', c.x, c.z, { alerted: true, yaw: 0 });
    this.enemies.push(boss);
    this.boss = boss;
    this.bossSpawned = true;
    return boss;
  }

  beginBossFight(silent = false) {
    this.cutscene = null; this.cutsceneDone = null;
    if (this.ui) { this.ui.letterbox(false); this.ui.hideScreens(); this.ui.showHud(); }
    this.viewmodels.root.visible = true;
    this.state = 'playing';
    this.bossFight = true;
    this.bossCheckpoint = true;
    this.bossDropped = new Set();
    this.bossBarksShown = new Set();
    this.input.fire = false; this.input.ads = false;
    this.audio.startMusic(this.level.theme.music, 'boss');
    this.audio.play('alarm', { vol: 0.35 });
    if (this.ui && this.ui.hideTitleCard) this.ui.hideTitleCard(true);
    this.spawnBoss();
    if (this.player) { this.player.invuln = 0.6; this.player.dead = false; }
    if (this.ui) {
      this.ui.setObjective('DESTROY WARDEN');
      this.ui.setBossBar({ name: this.level.boss.name, title: this.level.boss.title, ratio: 1, phase: 1 });
      this.ui.toast(this.level.boss.name + ' DEPLOYED', 'boss', 0xff5c6c);
      this.ui.fadePulse && this.ui.fadePulse();
    }
    if (!silent) this.showSubtitle({ s: 'MIRA', text: 'Kill him, WARDEN. Bring the box back in one piece.', dur: 3.2, delay: 1.4 });
    this.requestLock();
  }

  startCutscene(kind, spec, onDone) {
    this.state = 'cutscene';
    this.cutsceneKind = kind;
    this.cutsceneDone = onDone;
    this.cutscene = createCutscene(this, kind, spec);
    this.input.fire = false; this.input.ads = false; this.input.keys = {};
    this.viewmodels.root.visible = false;
    this.muzzleFlash.visible = false;
    this.dialogue = []; this.dialogueCur = null;
    this.audio.stopMusic();
    if (this.ui) {
      this.ui.prompt(null);
      this.ui.setLockHint(false);
      this.ui.setSubtitle(null);
      this.ui.letterbox(true, true);
      this.ui.showSkipHint(true);
    }
    if (!this.cutscene) {
      // unknown kind — bail out gracefully
      console.error('Unknown cutscene', kind);
      this.finishCutscene();
    }
  }

  finishCutscene() {
    if (this.state !== 'cutscene') return;
    const kind = this.cutsceneKind;
    if (this.cutscene) {
      try { this.cutscene.dispose(); } catch (e) { /* ignore */ }
      this.cutscene = null;
    }
    this.cutsceneKind = null;
    this.dialogue = []; this.dialogueCur = null;
    if (this.ui) {
      this.ui.setSubtitle(null);
      this.ui.showSkipHint(false);
      this.ui.letterbox(false, true);
    }
    this.camera.fov = 78;
    this.camera.updateProjectionMatrix();
    const done = this.cutsceneDone;
    this.cutsceneDone = null;
    this.state = 'playing';
    if (done) done(kind);
  }

  beginExtraction() {
    if (this.state !== 'playing' || this.bossFight) return;
    const ex = this.level.extraction;
    this.stats.time = Math.round(this.stats.time * 10) / 10;
    this.startCutscene(ex.type, ex, () => this._onExtractionDone());
  }

  _onExtractionDone() {
    if (this.level.extraction.type === 'boss') {
      this.beginBossFight(false);
    } else {
      this.finishLevel(false);
    }
  }

  finishLevel(isFinal) {
    this.state = isFinal ? 'ending' : 'results';
    this.viewmodels.root.visible = false;
    this.muzzleFlash.visible = false;
    this.audio.stopMusic();
    if (this.ui) {
      this.ui.hideHud();
      this.ui.letterbox(false);
      this.ui.setSubtitle(null);
      this.ui.setBossBar(null);
    }
    if (document.pointerLockElement === this.canvas) document.exitPointerLock();
    const level = this.level;
    this.cleared.add(level.id);
    this.unlocked = Math.max(this.unlocked, Math.min(LEVELS.length, this.levelIndex + 2));
    this._save();
    if (isFinal) {
      this.audio.startMusic(level.theme.music, 'ending');
      if (this.ui) this.ui.showEnding(level, this.stats);
    } else {
      if (this.ui) this.ui.showResults(level, this.stats);
    }
    this.requestLock && this.bypassLock && (this.hadLock = false);
  }

  nextMission() {
    if (this.levelIndex + 1 < LEVELS.length) {
      this.openBriefing(this.levelIndex + 1);
    } else {
      this.showTitle();
    }
  }

  // -------------------------------------------------------------------------
  // Dialogue queue
  // -------------------------------------------------------------------------
  showSubtitle(line) {
    if (!line) return;
    const text = line.text ?? line.t ?? '';
    if (!text) return;
    const dur = line.dur ?? clamp(text.length * 0.052, 2.2, 5.2);
    this.dialogue.push({ s: line.s || 'COMMS', text, dur, delay: line.delay ?? 0 });
  }

  _updateDialogue(dt) {
    if (this.ui) {
      if (this.dialogueCur) {
        this.dialogueCur.remain -= dt;
        if (this.dialogueCur.remain <= 0) {
          this.dialogueCur = null;
          this.dialogueGap = 0.3;
          this.ui.setSubtitle(null);
        }
      } else if (this.dialogue.length) {
        if (this.dialogueGap > 0) this.dialogueGap -= dt;
        else {
          this.dialogue[0].delay -= dt;
          if (this.dialogue[0].delay <= 0) {
            const l = this.dialogue.shift();
            this.dialogueCur = { s: l.s, text: l.text, remain: l.dur };
            this.ui.setSubtitle({ s: l.s, text: l.text, color: SPEAKER_COLORS[l.s] || '#dbe4ff' });
            this.audio.play('radio', { vol: 0.5 });
          }
        }
      }
    } else if (this.dialogueCur) {
      this.dialogueCur.remain -= dt;
      if (this.dialogueCur.remain <= 0) this.dialogueCur = null;
    }
  }

  _clearDialogue() {
    this.dialogue = []; this.dialogueCur = null; this.dialogueGap = 0;
    if (this.ui) this.ui.setSubtitle(null);
  }

  // -------------------------------------------------------------------------
  // Per-frame update: playing
  // -------------------------------------------------------------------------
  _updateTimers(dt) {
    for (let i = this.timers.length - 1; i >= 0; i--) {
      const tm = this.timers[i];
      tm.t -= dt;
      if (tm.t <= 0) { this.timers.splice(i, 1); try { tm.fn(); } catch (e) { console.error(e); } }
    }
  }

  _updatePlayer(dt) {
    const p = this.player, inp = this.input, keys = inp.keys;
    const fwd = ((keys.KeyW || keys.ArrowUp) ? 1 : 0) - ((keys.KeyS || keys.ArrowDown) ? 1 : 0);
    const strafe = ((keys.KeyD || keys.ArrowRight) ? 1 : 0) - ((keys.KeyA || keys.ArrowLeft) ? 1 : 0);
    p.crouching = !!(keys.ControlLeft || keys.ControlRight || keys.KeyC);
    const wantsSprint = !!(keys.ShiftLeft || keys.ShiftRight) && fwd > 0 && !inp.ads && !p.crouching && p.onGround;
    p.sprinting = wantsSprint;
    p.sprintAmt = lerp(p.sprintAmt, p.sprinting ? 1 : 0, Math.min(1, dt * 8));
    const adsSlow = 1 - 0.42 * p.adsT;
    let speed = p.sprinting ? 9.2 : 6.2;
    if (p.crouching) speed = 3.2;
    speed *= adsSlow;
    const sy = Math.sin(p.yaw), cy = Math.cos(p.yaw);
    let wx = -sy * fwd + cy * strafe, wz = -cy * fwd - sy * strafe;
    const wl = Math.hypot(wx, wz);
    if (wl > 0) { wx /= wl; wz /= wl; }
    const accel = p.onGround ? 13 : 4.5;
    const k = Math.min(1, dt * accel);
    p.vel.x = lerp(p.vel.x, wx * speed, k);
    p.vel.z = lerp(p.vel.z, wz * speed, k);
    if (wl > 0) this.world.moveCircle(p.pos, p.vel.x * dt, p.vel.z * dt, 0.42);
    p.speed2d = Math.hypot(p.vel.x, p.vel.z);

    // jump / gravity
    if (inp.jumpPressed) {
      inp.jumpPressed = false;
      if (p.onGround) { p.vy = 7.4; p.onGround = false; this.audio.play('jump', { vol: 0.7 }); }
    }
    if (!p.onGround) {
      p.vy -= 21 * dt;
      p.y += p.vy * dt;
      if (p.y <= 0) {
        p.y = 0; p.onGround = true;
        const impact = Math.max(0, -p.vy);
        p.vy = 0;
        p.landDip = Math.min(0.13, impact * 0.012);
        this.audio.play('land', { vol: clamp(impact / 12, 0.3, 0.9) });
      }
    }
    p.landDip = lerp(p.landDip, 0, Math.min(1, dt * 9));
    p.crouchAmt = lerp(p.crouchAmt, p.crouching ? 1 : 0, Math.min(1, dt * 11));
    p.invuln = Math.max(0, p.invuln - dt);
    p.hurtT = Math.max(0, p.hurtT - dt);

    // head-bob & steps
    const moving = p.speed2d > 0.8 && p.onGround;
    if (moving) {
      p.bobPhase += dt * (p.sprinting ? 12.5 : 9.6) * clamp(p.speed2d / 6.2, 0.4, 1.25);
      p.stepAcc += p.speed2d * dt;
      const stride = p.crouching ? 1.8 : p.sprinting ? 2.75 : 2.25;
      if (p.stepAcc > stride) {
        p.stepAcc = 0;
        this.audio.play('step', { vol: p.crouching ? 0.3 : p.sprinting ? 0.75 : 0.5, rate: 0.88 + Math.random() * 0.24 });
      }
    }
    p.bobAmt = lerp(p.bobAmt, moving ? clamp(p.speed2d / 6.2, 0, 1.35) : 0, Math.min(1, dt * 7));
  }

  _updateCameraPlaying(dt) {
    const p = this.player, cam = this.camera, def = WEAPONS[p.weapon] || WEAPONS.pistol;
    const eyeY = p.y + 1.66 - 0.56 * p.crouchAmt - p.landDip * 0.6;
    const bobY = Math.abs(Math.sin(p.bobPhase)) * 0.034 * p.bobAmt * (1 - p.adsT * 0.72);
    const sh = this.shake, t = this.time;
    cam.position.set(
      p.pos.x + Math.sin(t * 61) * 0.035 * sh,
      eyeY + bobY + Math.sin(t * 73) * 0.03 * sh,
      p.pos.z + Math.cos(t * 53) * 0.035 * sh,
    );
    if (p.dead) {
      // slump to the floor
      const k = clamp(this.deathT / 0.9, 0, 1);
      cam.position.y = lerp(eyeY, 0.5, easeOutCubic(k));
      cam.rotation.set(lerp(p.pitch, -0.25, k), p.yaw, lerp(0, 0.85, easeOutCubic(k)));
    } else {
      const roll = Math.sin(t * 50) * 0.012 * sh + Math.sin(p.bobPhase * 0.5) * 0.006 * p.bobAmt * (1 - p.adsT);
      cam.rotation.set(p.pitch + p.recoilPitch + Math.cos(t * 67) * 0.01 * sh, p.yaw + p.recoilYaw, roll);
    }
    // FOV
    let targetFov = 78;
    if (p.adsT > 0.001) targetFov = lerp(78, def.adsFov, easeOutCubic(clamp(p.adsT, 0, 1)));
    if (p.sprinting) targetFov += 2.5 * p.sprintAmt;
    cam.fov = Math.abs(cam.fov - targetFov) < 0.03 ? targetFov : lerp(cam.fov, targetFov, Math.min(1, dt * 13));
    cam.updateProjectionMatrix();
  }

  _updateTriggers() {
    if (this.bossFight || !this.level || !this.level.triggers) return;
    const p = this.player;
    for (const trig of this.triggers) {
      if (trig.fired) continue;
      const pos = this.world.cellCenter(trig.at[0], trig.at[1]);
      const d = Math.hypot(p.pos.x - pos.x, p.pos.z - pos.z);
      if (d < trig.r * CELL) {
        trig.fired = true;
        for (const l of trig.lines) this.showSubtitle({ s: l.s, text: l.t, dur: clamp(l.t.length * 0.052, 2.4, 4.6) });
      }
    }
  }

  _updateBossSupplies() {
    if (!this.boss || this.boss.dead || !this.level.boss) return;
    const ratio = this.boss.hp / this.boss.maxHp;
    const supplies = this.level.boss.supplies || [];
    for (let i = 0; i < supplies.length; i++) {
      const s = supplies[i];
      if (this.bossDropped.has(i) || ratio > s.threshold) continue;
      this.bossDropped.add(i);
      const c = this.world.cellCenter(s.at[0], s.at[1]);
      let px = c.x, pz = c.z;
      if (this.world.collidesCircle(px, pz, 0.3, true)) {
        const free = this.world.nearestFreeCell(s.at[0], s.at[1], false);
        const cc = this.world.cellCenter(free.c, free.r);
        px = cc.x; pz = cc.z;
      }
      const pk = new Pickup(this, { type: s.type, x: px, z: pz });
      this.pickups.push(pk);
      this.fx.ring({ x: px, z: pz }, 3.2, pk.color, 0.6);
      this.particles.emit({ pos: { x: px, y: 0.3, z: pz }, count: 14, color: pk.color, color2: 0xffffff, speedMin: 1.5, speedMax: 5, up: 3.5, life: 0.6, size: 0.4, gravity: 3, jitter: 0.5, drag: 1.4 });
      this.audio.play('pickup', { vol: 0.5, rate: 0.7 });
      if (this.ui) this.ui.toast(`SUPPLY DROP · ${s.type === 'ammo' ? 'AMMO' : s.type === 'med' ? 'MEDKIT' : 'ARMOR'}`, 'ammo', pk.color);
    }
    const barks = this.level.boss.barks || [];
    for (let i = 0; i < barks.length; i++) {
      const b = barks[i];
      if (this.bossBarksShown.has(i) || ratio > b.h) continue;
      this.bossBarksShown.add(i);
      this.showSubtitle({ s: b.s, text: b.text, dur: 2.8 });
    }
  }

  _updatePlaying(dt) {
    const p = this.player;
    this.stats.time += dt;

    if (!p.dead) {
      this._updatePlayer(dt);
      updateWeapons(this, dt);
      this._updateTriggers();
      this._updateBossSupplies();
    } else {
      // weapon input off
      this.input.firePressed = false;
    }
    updateViewModel(this, dt);
    updatePickups(this, dt, this.time);

    // enemies
    for (let i = this.enemies.length - 1; i >= 0; i--) {
      const e = this.enemies[i];
      e.update(dt);
      if (e.dead && e.deathT > (e.isBoss ? 3.4 : 2.6)) {
        disposeObject(e.root);
        this.enemies.splice(i, 1);
      }
    }

    this._updateRockets(dt);

    // chained barrel explosions
    for (let i = this.pendingBarrels.length - 1; i >= 0; i--) {
      const b = this.pendingBarrels[i];
      b.t -= dt;
      if (b.t <= 0) {
        this.pendingBarrels.splice(i, 1);
        if (b.ob.alive) explodeBarrel(this, b.ob);
      }
    }

    // interaction (extraction pad)
    if (!p.dead && !this.bossFight) {
      const ex = this.world.extractionPos;
      const d = Math.hypot(p.pos.x - ex.x, p.pos.z - ex.z);
      const near = d < 3.1;
      if (this.ui) this.ui.prompt(near ? this.level.extractPrompt : null);
      if (near && this.input.interactPressed) {
        this.input.interactPressed = false;
        this.beginExtraction();
        return;
      }
    } else if (this.ui) {
      this.ui.prompt(null);
    }
    this.input.interactPressed = false;

    this.shake = Math.max(0, this.shake - dt * 2.5);
    this.tracerGlow = Math.max(0, this.tracerGlow - dt * 1.4);
    this._updateDialogue(dt);
    this._updateCameraPlaying(dt);
  }

  _updateWorldAmbient(dt) {
    if (this.world) this.world.update(dt, this.time);
    this.particles.update(dt);
    this.tracers.update(dt);
    this.fx.update(dt);
  }

  _updatePostFx() {
    const u = this.postPass.uniforms;
    const p = this.player;
    u.uTime.value = this.time;
    if (this.state === 'playing' || this.state === 'victory' || this.state === 'dead' || this.state === 'paused') {
      const def = WEAPONS[p.weapon] || WEAPONS.pistol;
      const dmg = clamp(p.hurtT / 0.5, 0, 1);
      const low = p.hp < 35 ? clamp(1 - p.hp / 35, 0, 1) : 0;
      const speed = p.sprinting ? p.sprintAmt * clamp((p.speed2d - 5) / 3.2, 0, 1) : 0;
      u.uDamage.value = dmg;
      u.uLow.value = low;
      u.uSpeed.value = speed;
      const scoped = def.scope ? clamp((p.adsT - 0.55) / 0.35, 0, 1) : 0;
      u.uScope.value = this.state === 'playing' && !p.dead ? scoped : 0;
      u.uFlash.value = this.state === 'playing' && p.flashT > 0 ? clamp(p.flashT / 0.055, 0, 1) * (def.kick > 1.2 ? 0.2 : 0.05) : 0;
    } else {
      u.uDamage.value = 0; u.uLow.value = 0; u.uSpeed.value = 0; u.uScope.value = 0; u.uFlash.value = 0;
    }
  }

  // -------------------------------------------------------------------------
  // Master frame
  // -------------------------------------------------------------------------
  frame(dt) {
    this.time += dt;
    const st = this.state;
    const ui = this.ui;

    if (st === 'title' || st === 'select' || st === 'briefing' || st === 'arena_lobby') {
      this._updateWorldAmbient(dt);
      if (st === 'arena_lobby') this._arenaCamera(this.time);
      else this._titleCamera(this.time);
      if (ui && ui.updateTitle) ui.updateTitle(dt);
      this._updatePostFx();
      return;
    }

    if (st === 'cutscene') {
      this._updateDialogue(dt);
      if (this.cutscene) {
        const done = this.cutscene.update(dt, this.camera);
        if (done) { this.finishCutscene(); }
      }
      this._updateWorldAmbient(dt);
      this._updateTimers(dt);
      this._updatePostFx();
      return;
    }

    if (st === 'playing' || st === 'victory') {
      this._updateTimers(dt);
      if (st === 'playing') {
        if (this.mode === 'arena' && this.arena) {
          this._updateArenaPlaying(dt);
          this._updateWorldAmbient(dt);
          if (ui && ui.updateHud) ui.updateHud(dt);
          this._updatePostFx();
          return;
        }
        this._updatePlaying(dt);
        if (this.state !== 'playing') { // extraction may have switched state
          this._updatePostFx();
          return;
        }
      } else {
        // victory pause before the final cutscene
        this.victoryT -= dt;
        this.shake = Math.max(0, this.shake - dt * 2.5);
        for (let i = this.enemies.length - 1; i >= 0; i--) {
          const e = this.enemies[i];
          e.update(dt);
        }
        this._updateDialogue(dt);
        this._updateCameraPlaying(dt);
        if (this.ui) this.ui.prompt(null);
        if (this.victoryT <= 0) {
          const spec = { duration: this.level.extractionEnd.duration, lines: this.level.extractionEnd.lines };
          this.startCutscene('final', spec, () => this.finishLevel(true));
          this._updatePostFx();
          return;
        }
      }
      this._updateWorldAmbient(dt);
      if (ui && ui.updateHud) ui.updateHud(dt);
      this._updatePostFx();
      return;
    }

    if (st === 'dead') {
      this.deathT += dt;
      this._updateTimers(dt);
      for (const e of this.enemies) e.update(dt * 0.3);
      this._updateCameraPlaying(dt);
      this.shake = Math.max(0, this.shake - dt * 2.5);
      this._updateWorldAmbient(dt * 0.4);
      if (ui && ui.updateHud) ui.updateHud(dt);
      this._updatePostFx();
      return;
    }

    if (st === 'paused') {
      if (ui && ui.updateHud) ui.updateHud(0);
      this._updatePostFx();
      return;
    }

    if (st === 'results' || st === 'ending') {
      this._updateWorldAmbient(dt);
      if (this.fx) this.fx.update(dt);
      this._updatePostFx();
      // slow cinematic orbit over the pad after results
      if (this.world) {
        const ex = this.world.extractionPos.x, ez = this.world.extractionPos.z;
        const t = this.time * 0.12;
        this.camera.position.set(ex + Math.cos(t) * 15, 7.5 + Math.sin(t * 0.7) * 1.2, ez + Math.sin(t) * 15 + 4);
        this.camera.lookAt(ex, 2.4, ez);
        this.camera.fov = 58; this.camera.updateProjectionMatrix();
      }
      return;
    }
  }

  // -------------------------------------------------------------------------
  // Debug / test API
  // -------------------------------------------------------------------------
  debugState() {
    const p = this.player;
    return {
      state: this.state, level: this.levelIndex, levelId: this.level && this.level.id,
      hp: p ? p.hp : 0, armor: p ? p.armor : 0, dead: !!(p && p.dead),
      weapon: p ? p.weapon : null,
      pos: p ? { x: +p.pos.x.toFixed(2), z: +p.pos.z.toFixed(2), yaw: +p.yaw.toFixed(3) } : null,
      enemiesAlive: this.enemies.filter((e) => !e.dead).length,
      enemiesTotal: this.enemies.length,
      boss: this.boss ? { hp: this.boss.hp, maxHp: this.boss.maxHp, phase: this.boss.bossPhase, dead: this.boss.dead } : null,
      bossFight: this.bossFight, cutscene: this.cutsceneKind,
      pickups: this.pickups.filter((pk) => !pk.taken).length,
      stats: { ...this.stats },
      unlocked: this.unlocked, diff: this.diffId, bypassLock: this.bypassLock,
      mode: this.mode,
      arena: this.arena ? {
        status: this.arena.status, myId: this.arena.myId, state: this.arena.state,
        ended: this.arena.ended, frozen: this.arena.frozen,
        players: this.arena.players.size,
        kills: (this.arena.players.get(this.arena.myId) || {}).kills || 0,
        deaths: (this.arena.players.get(this.arena.myId) || {}).deaths || 0,
        timeLeft: this.arena.timeLeft, ping: this.arena.ping,
      } : null,
    };
  }

  debugTeleport(x, z) {
    if (!this.player) return;
    this.player.pos.set(x, 0, z);
    this.player.vel.x = 0; this.player.vel.z = 0;
  }

  debugTeleportCell(c, r) {
    if (!this.world) return;
    const p = this.world.cellCenter(c, r);
    this.debugTeleport(p.x, p.z);
  }

  debugGoToExtraction() {
    if (!this.world) return;
    const free = this.world.nearestFreeCell(this.world.extractionCell.c, this.world.extractionCell.r, false);
    const p = this.world.cellCenter(free.c, free.r);
    this.debugTeleport(p.x, p.z);
    const ex = this.world.extractionPos;
    this.player.yaw = Math.atan2(-(ex.x - p.x), -(ex.z - p.z));
  }

  debugAim(yaw, pitch) {
    if (!this.player) return;
    this.player.yaw = yaw; this.player.pitch = pitch;
  }

  debugLookAt(x, y, z) {
    const p = this.player;
    const dx = x - p.pos.x, dz = z - p.pos.z;
    const dy = (y ?? 1.6) - (p.y + 1.66 - 0.56 * p.crouchAmt);
    p.yaw = Math.atan2(-dx, -dz);
    p.pitch = Math.atan2(dy, Math.hypot(dx, dz));
  }

  debugFire() {
    this.input.firePressed = true;
    return tryFire(this);
  }

  debugReload() { return startReload(this); }

  debugKillAll() {
    for (const e of this.enemies.slice()) if (!e.dead) e.takeDamage(999999, { weapon: 'debug', head: false });
  }

  debugDamageBoss(amount) {
    if (this.boss && !this.boss.dead) this.boss.takeDamage(amount, { weapon: 'debug', head: false });
  }

  debugSpawnBoss() {
    if (this.state === 'title' || !this.world) return;
    this.beginBossFight(true);
  }

  debugTriggerExtraction() {
    if (this.state !== 'playing') return false;
    this.beginExtraction();
    return true;
  }

  debugFinishCutscene() {
    this.finishCutscene();
  }

  debugSkipToBossPhase(phase) {
    if (!this.boss) return;
    const fracs = { 2: 0.5, 3: 0.2 };
    const f = fracs[phase] ?? 0.5;
    this.boss.hp = Math.max(1, Math.round(this.boss.maxHp * f));
  }

  debugGiveAll() {
    for (const id of WEAPON_ORDER) {
      giveWeapon(this, id, { silent: true });
      const def = WEAPONS[id];
      this.inv[id].mag = def.mag;
      if (!def.infinite) this.inv[id].reserve = def.maxReserve;
    }
  }

  debugSetUnlocked(n) {
    this.unlocked = clamp(n, 1, LEVELS.length);
    this._save();
  }

  debugForceFinish() {
    if (this.state === 'playing' && this.levelIndex < LEVELS.length - 1) this.finishLevel(false);
  }
}

export function createDebugApi(game) {
  return {
    game,
    startLevel: (i, opts) => { game.startLevel(i, opts); return game.debugState(); },
    title: () => { game.showTitle(); return game.debugState(); },
    select: () => { game.openSelect(); return game.state; },
    briefing: (i) => { game.openBriefing(i); return game.state; },
    state: () => game.debugState(),
    teleport: (x, z) => game.debugTeleport(x, z),
    teleportCell: (c, r) => game.debugTeleportCell(c, r),
    goToExtraction: () => game.debugGoToExtraction(),
    aim: (yaw, pitch) => game.debugAim(yaw, pitch),
    lookAt: (x, y, z) => game.debugLookAt(x, y, z),
    fire: () => game.debugFire(),
    reload: () => game.debugReload(),
    killAll: () => game.debugKillAll(),
    damageBoss: (n) => game.debugDamageBoss(n),
    spawnBoss: () => game.debugSpawnBoss(),
    bossPhase: (p) => game.debugSkipToBossPhase(p),
    triggerExtraction: () => game.debugTriggerExtraction(),
    finishCutscene: () => game.debugFinishCutscene(),
    giveAll: () => game.debugGiveAll(),
    god: (v = true) => { game.godMode = !!v; },
    bypassLock: (v = true) => { game.setBypassLock(!!v); return game.bypassLock; },
    manual: (v = true) => { window.__GGO_MANUAL__ = !!v; return !!window.__GGO_MANUAL__; },
    unlock: (n) => game.debugSetUnlocked(n),
    setDiff: (id) => { game.setDifficulty(id); return game.diffId; },
    nextMission: () => { game.nextMission(); return game.state; },
    pause: () => { game.pause(); return game.state; },
    resume: () => { game.resume(); return game.state; },
    quit: () => { game.quitToTitle(); return game.state; },
    openArena: () => { game.openArena(); return game.state; },
    connectArena: (url, name) => { game.connectArena(url, name); return game.state; },
    arenaState: () => game.debugState().arena,
    leaveArena: () => { game.quitToTitle(); return game.state; },
    forceFinish: () => { game.debugForceFinish(); return game.state; },
    key: (code, down = true) => { game.input.keys[code] = down; },
    press: (code) => { game._onKeyDown({ code, repeat: false, preventDefault() {} }); },
    look: (dx, dy) => {
      game.player.yaw -= dx * 0.00215;
      game.player.pitch = clamp(game.player.pitch - dy * 0.00215, -1.45, 1.45);
    },
    setInput: (obj) => { Object.assign(game.input, obj); },
    step: (dt = 1 / 60, n = 1) => {
      for (let i = 0; i < n; i++) game.frame(dt);
      game.render();
      return game.debugState();
    },
    hurt: (n = 20) => { damagePlayer(game, n, 'debug'); return game.debugState(); },
    heal: () => { game.player.hp = game.player.maxHp; game.player.armor = game.player.maxArmor; return game.debugState(); },
    enemies: () => game.enemies.map((e) => ({ type: e.type, x: +e.x.toFixed(2), z: +e.z.toFixed(2), hp: Math.round(e.hp), dead: e.dead, alerted: e.alerted, phase: e.bossPhase })),
    pad: () => game.pad(),
  };
}

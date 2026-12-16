import * as THREE from 'three';

// ---------------------------------------------------------------------------
// Cel-shading toolkit: toon materials, gradient ramp, ink outlines and
// small primitive builders shared by weapons, characters, props and cutscenes.
// ---------------------------------------------------------------------------

let _gradient = null;
export function getGradientMap() {
  if (_gradient) return _gradient;
  const steps = [64, 140, 212, 255];
  const data = new Uint8Array(steps.length * 4);
  steps.forEach((v, i) => {
    data[i * 4] = v; data[i * 4 + 1] = v; data[i * 4 + 2] = v; data[i * 4 + 3] = 255;
  });
  _gradient = new THREE.DataTexture(data, steps.length, 1, THREE.RGBAFormat);
  _gradient.minFilter = THREE.NearestFilter;
  _gradient.magFilter = THREE.NearestFilter;
  _gradient.generateMipmaps = false;
  _gradient.needsUpdate = true;
  return _gradient;
}

export function toon(color, opts = {}) {
  const m = new THREE.MeshToonMaterial({
    color,
    gradientMap: getGradientMap(),
    emissive: opts.emissive ?? 0x000000,
    emissiveIntensity: opts.emissiveIntensity ?? 1,
    transparent: !!opts.transparent,
    opacity: opts.opacity ?? 1,
    side: opts.side ?? THREE.FrontSide,
  });
  return m;
}

export function basic(color, opts = {}) {
  return new THREE.MeshBasicMaterial({
    color,
    transparent: !!opts.transparent,
    opacity: opts.opacity ?? 1,
    side: opts.side ?? THREE.FrontSide,
    blending: opts.additive ? THREE.AdditiveBlending : THREE.NormalBlending,
    depthWrite: opts.depthWrite ?? true,
    fog: opts.fog ?? true,
    toneMapped: opts.toneMapped ?? true,
  });
}

export const OUTLINE_MAT = new THREE.MeshBasicMaterial({
  color: 0x090513,
  side: THREE.BackSide,
  fog: false,
});

export const INK = 0x090513;

// ---- primitive builders (return THREE.Group with pivot at local origin) ----

export function meshBox(w, h, d, mat, o = {}) {
  const g = new THREE.Group();
  const geo = new THREE.BoxGeometry(w, h, d);
  const m = new THREE.Mesh(geo, mat);
  m.castShadow = o.shadow ?? true;
  g.add(m);
  const t = o.outline ?? 0.045;
  if (t > 0) {
    const og = new THREE.BoxGeometry(w + t * 2, h + t * 2, d + t * 2);
    g.add(new THREE.Mesh(og, OUTLINE_MAT));
  }
  if (o.pos) g.position.set(...o.pos);
  if (o.rot) g.rotation.set(...o.rot);
  return g;
}

export function meshCyl(rt, rb, h, mat, o = {}) {
  const g = new THREE.Group();
  const seg = o.seg ?? 10;
  const geo = new THREE.CylinderGeometry(rt, rb, h, seg);
  const m = new THREE.Mesh(geo, mat);
  m.castShadow = o.shadow ?? true;
  g.add(m);
  const t = o.outline ?? 0.045;
  if (t > 0) {
    const og = new THREE.CylinderGeometry(rt + t, rb + t, h + t * 2, seg);
    g.add(new THREE.Mesh(og, OUTLINE_MAT));
  }
  if (o.pos) g.position.set(...o.pos);
  if (o.rot) g.rotation.set(...o.rot);
  return g;
}

export function meshSphere(r, mat, o = {}) {
  const g = new THREE.Group();
  const seg = o.seg ?? 12;
  const geo = new THREE.SphereGeometry(r, seg, Math.max(6, Math.round(seg * 0.7)));
  const m = new THREE.Mesh(geo, mat);
  m.castShadow = o.shadow ?? true;
  g.add(m);
  const t = o.outline ?? 0.04;
  if (t > 0) {
    const og = new THREE.SphereGeometry(r + t, seg, Math.max(6, Math.round(seg * 0.7)));
    g.add(new THREE.Mesh(og, OUTLINE_MAT));
  }
  if (o.scale) g.scale.set(...o.scale);
  if (o.pos) g.position.set(...o.pos);
  if (o.rot) g.rotation.set(...o.rot);
  return g;
}

export function meshCone(r, h, mat, o = {}) {
  const g = new THREE.Group();
  const seg = o.seg ?? 8;
  const geo = new THREE.ConeGeometry(r, h, seg);
  const m = new THREE.Mesh(geo, mat);
  m.castShadow = o.shadow ?? true;
  g.add(m);
  const t = o.outline ?? 0.04;
  if (t > 0) {
    const og = new THREE.ConeGeometry(r + t, h + t * 2, seg);
    g.add(new THREE.Mesh(og, OUTLINE_MAT));
  }
  if (o.pos) g.position.set(...o.pos);
  if (o.rot) g.rotation.set(...o.rot);
  return g;
}

export function meshTorus(r, tube, mat, o = {}) {
  const g = new THREE.Group();
  const geo = new THREE.TorusGeometry(r, tube, 6, o.seg ?? 18, o.arc ?? Math.PI * 2);
  const m = new THREE.Mesh(geo, mat);
  m.castShadow = o.shadow ?? false;
  g.add(m);
  if (o.outline) {
    const og = new THREE.TorusGeometry(r, tube + o.outline, 6, o.seg ?? 18, o.arc ?? Math.PI * 2);
    g.add(new THREE.Mesh(og, OUTLINE_MAT));
  }
  if (o.pos) g.position.set(...o.pos);
  if (o.rot) g.rotation.set(...o.rot);
  return g;
}

export function meshPlane(w, h, mat, o = {}) {
  const g = new THREE.Group();
  const mesh = new THREE.Mesh(new THREE.PlaneGeometry(w, h), mat);
  g.add(mesh);
  if (o.pos) g.position.set(...o.pos);
  if (o.rot) g.rotation.set(...o.rot);
  return g;
}

// Linear interpolation helpers
export const lerp = (a, b, t) => a + (b - a) * t;
export const clamp = (v, a, b) => Math.max(a, Math.min(b, v));
export const smoothstep = (a, b, x) => {
  const t = clamp((x - a) / (b - a), 0, 1);
  return t * t * (3 - 2 * t);
};
export const easeOutCubic = (t) => 1 - Math.pow(1 - t, 3);
export const easeInOutCubic = (t) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2);
export const easeOutBack = (t) => {
  const c1 = 1.70158, c3 = c1 + 1;
  return 1 + c3 * Math.pow(t - 1, 3) + c1 * Math.pow(t - 1, 2);
};

// ---- particle system (GPU points, hard anime-ish spark shapes) ----

const PARTICLE_VERT = /* glsl */ `
  attribute float aSize;
  attribute float aAlpha;
  attribute vec3 aColor;
  varying vec3 vColor;
  varying float vAlpha;
  void main() {
    vColor = aColor;
    vAlpha = aAlpha;
    vec4 mv = modelViewMatrix * vec4(position, 1.0);
    gl_PointSize = aSize * (340.0 / max(1.0, -mv.z));
    gl_Position = projectionMatrix * mv;
  }
`;
const PARTICLE_FRAG = /* glsl */ `
  varying vec3 vColor;
  varying float vAlpha;
  void main() {
    vec2 p = gl_PointCoord - 0.5;
    float d = length(p);
    if (d > 0.5) discard;
    float edge = smoothstep(0.5, 0.34, d);
    gl_FragColor = vec4(vColor, vAlpha * edge);
  }
`;

export class Particles {
  constructor(scene, capacity = 520) {
    this.capacity = capacity;
    this.cursor = 0;
    this.pos = new Float32Array(capacity * 3);
    this.col = new Float32Array(capacity * 3);
    this.size = new Float32Array(capacity);
    this.alpha = new Float32Array(capacity);
    this.vel = new Float32Array(capacity * 3);
    this.life = new Float32Array(capacity);
    this.maxLife = new Float32Array(capacity);
    this.baseSize = new Float32Array(capacity);
    this.gravity = new Float32Array(capacity);
    this.drag = new Float32Array(capacity);
    for (let i = 0; i < capacity; i++) { this.pos[i * 3 + 1] = -999; this.alpha[i] = 0; }
    const geo = new THREE.BufferGeometry();
    geo.setAttribute('position', new THREE.BufferAttribute(this.pos, 3));
    geo.setAttribute('aColor', new THREE.BufferAttribute(this.col, 3));
    geo.setAttribute('aSize', new THREE.BufferAttribute(this.size, 1));
    geo.setAttribute('aAlpha', new THREE.BufferAttribute(this.alpha, 1));
    const mat = new THREE.ShaderMaterial({
      vertexShader: PARTICLE_VERT,
      fragmentShader: PARTICLE_FRAG,
      transparent: true,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
    });
    this.points = new THREE.Points(geo, mat);
    this.points.frustumCulled = false;
    this.points.renderOrder = 6;
    scene.add(this.points);
    this._c = new THREE.Color();
  }

  emit(o) {
    const count = o.count ?? 8;
    const color = this._c.set(o.color ?? 0xffffff);
    const c = o.color2 !== undefined ? new THREE.Color(o.color2) : null;
    const origin = o.pos;
    const dir = o.dir ?? null;
    const spread = o.spread ?? 1;
    const speedMin = o.speedMin ?? 0.4;
    const speedMax = o.speedMax ?? (o.speed ?? 3);
    for (let n = 0; n < count; n++) {
      const i = this.cursor;
      this.cursor = (this.cursor + 1) % this.capacity;
      const i3 = i * 3;
      this.pos[i3] = origin.x + (o.jitter ?? 0.08) * (Math.random() - 0.5);
      this.pos[i3 + 1] = origin.y + (o.jitter ?? 0.08) * (Math.random() - 0.5) + (o.yOffset ?? 0);
      this.pos[i3 + 2] = origin.z + (o.jitter ?? 0.08) * (Math.random() - 0.5);
      // random unit vector biased along dir if provided
      let vx = (Math.random() - 0.5) * 2, vy = (Math.random() - 0.5) * 2, vz = (Math.random() - 0.5) * 2;
      const l = Math.hypot(vx, vy, vz) || 1;
      vx /= l; vy /= l; vz /= l;
      if (dir) {
        vx = dir.x + vx * spread; vy = dir.y + vy * spread; vz = dir.z + vz * spread;
        const dl = Math.hypot(vx, vy, vz) || 1; vx /= dl; vy /= dl; vz /= dl;
      }
      const sp = speedMin + Math.random() * Math.max(0.01, speedMax - speedMin);
      this.vel[i3] = vx * sp;
      this.vel[i3 + 1] = vy * sp + (o.up ?? 0);
      this.vel[i3 + 2] = vz * sp;
      const col = c || color;
      let r = col.r, g = col.g, b = col.b;
      if (o.color2 !== undefined) {
        const m = Math.random();
        const c2 = this._c.set(o.color2);
        r = r + (c2.r - r) * m; g = g + (c2.g - g) * m; b = b + (c2.b - b) * m;
      }
      if (o.vary) { const v = 1 - o.vary * Math.random(); r *= v; g *= v; b *= v; }
      this.col[i3] = r; this.col[i3 + 1] = g; this.col[i3 + 2] = b;
      const ml = (o.life ?? 0.6) * (0.6 + Math.random() * 0.8);
      this.life[i] = ml; this.maxLife[i] = ml;
      this.baseSize[i] = (o.size ?? 0.16) * (0.6 + Math.random() * 0.9);
      this.size[i] = this.baseSize[i];
      this.alpha[i] = 1;
      this.gravity[i] = o.gravity ?? 0;
      this.drag[i] = o.drag ?? 1.6;
    }
  }

  update(dt) {
    const { pos, vel, life, maxLife, alpha, size, baseSize, gravity, drag, capacity } = this;
    for (let i = 0; i < capacity; i++) {
      if (life[i] <= 0) { if (alpha[i] !== 0) alpha[i] = 0; continue; }
      life[i] -= dt;
      const i3 = i * 3;
      if (life[i] <= 0) { alpha[i] = 0; pos[i3 + 1] = -999; continue; }
      const d = Math.max(0, 1 - drag[i] * dt);
      vel[i3] *= d; vel[i3 + 1] = vel[i3 + 1] * d - gravity[i] * dt; vel[i3 + 2] *= d;
      pos[i3] += vel[i3] * dt; pos[i3 + 1] += vel[i3 + 1] * dt; pos[i3 + 2] += vel[i3 + 2] * dt;
      const f = life[i] / maxLife[i];
      alpha[i] = Math.min(1, f * 1.6);
      size[i] = baseSize[i] * (0.4 + 0.6 * f);
    }
    const g = this.points.geometry;
    g.attributes.position.needsUpdate = true;
    g.attributes.aColor.needsUpdate = true;
    g.attributes.aSize.needsUpdate = true;
    g.attributes.aAlpha.needsUpdate = true;
  }

  dispose() {
    this.points.geometry.dispose();
    this.points.material.dispose();
    this.points.parent?.remove(this.points);
  }
}

// ---- bullet tracers ----

export class Tracers {
  constructor(scene) {
    this.scene = scene;
    this.list = [];
    this.geo = new THREE.BoxGeometry(1, 1, 1);
    this.geo.translate(0, 0, 0.5);
  }
  spawn(from, to, color = 0xffe27a, width = 0.035, life = 0.07) {
    const mat = new THREE.MeshBasicMaterial({ color, transparent: true, opacity: 0.95, blending: THREE.AdditiveBlending, depthWrite: false, fog: false });
    const mesh = new THREE.Mesh(this.geo, mat);
    mesh.position.copy(from);
    mesh.lookAt(to);
    mesh.scale.set(width, width, Math.max(0.1, from.distanceTo(to)));
    mesh.renderOrder = 5;
    this.scene.add(mesh);
    this.list.push({ mesh, mat, life, maxLife: life });
  }
  update(dt) {
    for (let i = this.list.length - 1; i >= 0; i--) {
      const t = this.list[i];
      t.life -= dt;
      if (t.life <= 0) {
        this.scene.remove(t.mesh);
        t.mat.dispose();
        this.list.splice(i, 1);
      } else {
        t.mat.opacity = 0.95 * (t.life / t.maxLife);
      }
    }
  }
  clear() {
    for (const t of this.list) { this.scene.remove(t.mesh); t.mat.dispose(); }
    this.list.length = 0;
  }
}

// ---- floating explosion / shockwave FX list ----

export class FXList {
  constructor(scene) {
    this.scene = scene;
    this.items = [];
    this.sphereGeo = new THREE.IcosahedronGeometry(1, 1);
    this.ringGeo = new THREE.RingGeometry(0.82, 1, 28);
    this.ringGeo.rotateX(-Math.PI / 2);
  }
  // Stylised cel explosion: core flash + expanding fireball + ground shockwave.
  explosion(pos, scale = 1, colorA = 0xffe27a, colorB = 0xff5b3d) {
    const group = new THREE.Group();
    group.position.copy(pos);
    const coreMat = new THREE.MeshBasicMaterial({ color: 0xfff6cf, transparent: true, opacity: 1, fog: false });
    const core = new THREE.Mesh(this.sphereGeo, coreMat);
    core.scale.setScalar(scale * 1.15);
    group.add(core);
    const fireMat = new THREE.MeshBasicMaterial({ color: colorB, transparent: true, opacity: 0.95, fog: false });
    const fire = new THREE.Mesh(this.sphereGeo, fireMat);
    fire.scale.setScalar(scale * 1.6);
    group.add(fire);
    const ringMat = new THREE.MeshBasicMaterial({ color: colorA, transparent: true, opacity: 0.9, side: THREE.DoubleSide, depthWrite: false, blending: THREE.AdditiveBlending, fog: false });
    const ring = new THREE.Mesh(this.ringGeo, ringMat);
    ring.position.y = -pos.y + 0.12;
    ring.scale.setScalar(scale * 1.5);
    group.add(ring);
    const shellMat = new THREE.MeshBasicMaterial({ color: 0x0a0616, side: THREE.BackSide, transparent: true, opacity: 0.85, fog: false });
    const shell = new THREE.Mesh(this.sphereGeo, shellMat);
    shell.scale.setScalar(scale * 1.72);
    group.add(shell);
    const light = new THREE.PointLight(colorA, 40 * scale, 12 * scale, 2);
    light.position.y += 0.5;
    group.add(light);
    this.scene.add(group);
    this.items.push({ group, core, fire, shell, ring, coreMat, fireMat, shellMat, ringMat, light, t: 0, life: 0.55, scale, kind: 'explosion' });
  }
  // Expanding ground ring, used for shockwaves, pickups and telegraphs.
  ring(pos, scale = 2, color = 0x7af7ff, life = 0.5) {
    const mat = new THREE.MeshBasicMaterial({ color, transparent: true, opacity: 0.9, side: THREE.DoubleSide, depthWrite: false, blending: THREE.AdditiveBlending, fog: false });
    const mesh = new THREE.Mesh(this.ringGeo, mat);
    mesh.position.set(pos.x, 0.06, pos.z);
    mesh.scale.setScalar(0.2);
    this.scene.add(mesh);
    this.items.push({ mesh, mat, t: 0, life, scale, kind: 'ring' });
  }
  update(dt) {
    for (let i = this.items.length - 1; i >= 0; i--) {
      const it = this.items[i];
      it.t += dt;
      const p = it.t / it.life;
      if (p >= 1) {
        this.scene.remove(it.group || it.mesh);
        if (it.kind === 'explosion') {
          it.coreMat.dispose(); it.fireMat.dispose(); it.shellMat.dispose(); it.ringMat.dispose();
        } else it.mat.dispose();
        this.items.splice(i, 1);
        continue;
      }
      if (it.kind === 'explosion') {
        const e = 1 - Math.pow(1 - p, 3);
        it.core.scale.setScalar(it.scale * (0.6 + e * 1.4) * (1 - p * p));
        it.fire.scale.setScalar(it.scale * (0.8 + e * 2.6));
        it.shell.scale.setScalar(it.scale * (0.8 + e * 2.9));
        it.ring.scale.setScalar(it.scale * (1.5 + e * 5.5));
        it.coreMat.opacity = Math.max(0, 1 - p * 2.4);
        it.fireMat.opacity = Math.max(0, 0.95 * (1 - p * 1.25));
        it.shellMat.opacity = Math.max(0, 0.85 * (1 - p));
        it.ringMat.opacity = Math.max(0, 0.9 * (1 - p));
        it.light.intensity = 40 * it.scale * Math.max(0, 1 - p * 1.6);
      } else {
        const e = 1 - Math.pow(1 - p, 2);
        it.mesh.scale.setScalar(it.scale * (0.2 + e));
        it.mat.opacity = 0.9 * (1 - p);
      }
    }
  }
  clear() {
    for (const it of this.items) this.scene.remove(it.group || it.mesh);
    this.items.length = 0;
  }
}

// Build a canvas texture containing a neon sign (used on walls and billboards).
export function makeSignTexture(text, opts = {}) {
  const vertical = !!opts.vertical;
  const chars = [...text];
  const fontSize = vertical ? 96 : 110;
  const pad = 38;
  const c = document.createElement('canvas');
  const ctx = c.getContext('2d');
  const font = `900 ${fontSize}px "Noto Sans JP", "Rajdhani", sans-serif`;
  ctx.font = font;
  let cw, ch;
  if (vertical) {
    cw = fontSize + pad * 2;
    ch = chars.length * fontSize * 1.06 + pad * 2;
  } else {
    let w = 0; for (const chr of chars) w += ctx.measureText(chr).width;
    cw = Math.ceil(w + pad * 2 + chars.length * 6);
    ch = fontSize + pad * 2;
  }
  c.width = Math.ceil(cw);
  c.height = Math.ceil(ch);
  const g = ctx.createLinearGradient(0, 0, c.width, c.height);
  g.addColorStop(0, opts.bg || '#120b2d');
  g.addColorStop(1, opts.bg2 || '#080617');
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, c.width, c.height);
  // panel border
  ctx.strokeStyle = opts.color || '#35f2ff';
  ctx.lineWidth = 8;
  ctx.globalAlpha = 0.9;
  ctx.strokeRect(6, 6, c.width - 12, c.height - 12);
  ctx.globalAlpha = 1;
  // scanline pips
  ctx.fillStyle = opts.color || '#35f2ff';
  ctx.globalAlpha = 0.22;
  for (let y = 16; y < c.height - 10; y += 14) ctx.fillRect(12, y, c.width - 24, 2);
  ctx.globalAlpha = 1;
  // glowing text
  ctx.font = font;
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.shadowColor = opts.color || '#35f2ff';
  ctx.shadowBlur = 26;
  ctx.fillStyle = '#ffffff';
  ctx.fillText(text, -9999, -9999); // warm-up glyph pass, kept fully offscreen
  ctx.fillStyle = opts.color || '#35f2ff';
  if (vertical) {
    chars.forEach((chr, i) => {
      const y = pad + fontSize * 0.54 + i * fontSize * 1.06;
      ctx.fillText(chr, c.width / 2, y);
      ctx.shadowBlur = 0;
      ctx.fillStyle = '#ffffff';
      ctx.globalAlpha = 0.28;
      ctx.fillText(chr, c.width / 2, y);
      ctx.globalAlpha = 1;
      ctx.fillStyle = opts.color || '#35f2ff';
      ctx.shadowBlur = 22;
    });
  } else {
    ctx.fillText(text, c.width / 2, c.height / 2 + fontSize * 0.04);
    ctx.shadowBlur = 0;
    ctx.fillStyle = '#ffffff';
    ctx.globalAlpha = 0.25;
    ctx.fillText(text, c.width / 2, c.height / 2 + fontSize * 0.04);
    ctx.globalAlpha = 1;
  }
  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = 4;
  tex.userData = { aspect: c.width / c.height };
  return tex;
}

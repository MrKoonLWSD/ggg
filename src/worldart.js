import * as THREE from 'three';
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js';
import { CELL } from './levels.js';
import { basic, meshBox, meshCyl, meshSphere, meshTorus, toon } from './gfx.js';

export function makeRng(seed) {
  let a = seed >>> 0;
  return () => {
    a |= 0; a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

const css = (r, g, b, a = 1) => `rgba(${r | 0},${g | 0},${b | 0},${a})`;

// ---------------------------------------------------------------------------
// Stylised painted floor. One texture tile covers 2 x 2 map cells.
// ---------------------------------------------------------------------------
export function makeFloorTexture(theme, W, H, maxAniso = 4) {
  const S = 512, HALF = 256;
  const c = document.createElement('canvas');
  c.width = c.height = S;
  const ctx = c.getContext('2d');
  const f = theme.floor;
  const rnd = makeRng(theme.key.length * 7919 + 31);
  const tileCols = [f.base, f.base2, f.base, f.base2];
  for (let ty = 0; ty < 2; ty++) for (let tx = 0; tx < 2; tx++) {
    const x0 = tx * HALF, y0 = ty * HALF, idx = ty * 2 + tx;
    ctx.save();
    ctx.beginPath(); ctx.rect(x0, y0, HALF, HALF); ctx.clip();
    ctx.fillStyle = tileCols[idx];
    ctx.fillRect(x0, y0, HALF, HALF);
    if (f.kind === 'docks') {
      // metal deck plates + rivets + puddles
      ctx.fillStyle = 'rgba(255,255,255,0.035)';
      for (let i = 0; i < 4; i++) ctx.fillRect(x0 + 10, y0 + 14 + i * 62, HALF - 20, 30);
      ctx.strokeStyle = f.line; ctx.globalAlpha = 0.5; ctx.lineWidth = 2;
      for (let i = 0; i < 4; i++) {
        const y = y0 + 30 + i * 62;
        ctx.beginPath(); ctx.moveTo(x0, y); ctx.lineTo(x0 + HALF, y); ctx.stroke();
      }
      ctx.globalAlpha = 0.7; ctx.fillStyle = f.line;
      for (let i = 0; i < 4; i++) for (let j = 0; j < 4; j++) {
        ctx.beginPath(); ctx.arc(x0 + 22 + j * 70, y0 + 16 + i * 62, 3.2, 0, 7); ctx.fill();
      }
      ctx.globalAlpha = 1;
      // puddle
      ctx.fillStyle = 'rgba(10,14,46,0.55)';
      ctx.beginPath(); ctx.ellipse(x0 + 90 + rnd() * 110, y0 + 80 + rnd() * 110, 42, 20, rnd() * 1.2, 0, 7); ctx.fill();
      ctx.strokeStyle = 'rgba(140,190,255,0.35)'; ctx.lineWidth = 2; ctx.stroke();
      // hazard accents on edge
      if (idx % 2 === 0) {
        ctx.save(); ctx.translate(x0 + 200, y0 + 12); ctx.fillStyle = f.accent; ctx.globalAlpha = 0.75;
        for (let i = 0; i < 5; i++) { ctx.beginPath(); ctx.moveTo(i * 11, 0); ctx.lineTo(i * 11 + 6, 0); ctx.lineTo(i * 11 - 4, 11); ctx.lineTo(i * 11 - 10, 11); ctx.fill(); }
        ctx.restore();
      }
    } else if (f.kind === 'rail') {
      // ballast speckle, sleepers, steel rails
      for (let i = 0; i < 240; i++) {
        const x = x0 + rnd() * HALF, y = y0 + rnd() * HALF, s = 1.5 + rnd() * 3.5;
        ctx.fillStyle = rnd() < 0.5 ? 'rgba(255,200,170,0.10)' : 'rgba(0,0,0,0.18)';
        ctx.fillRect(x, y, s, s);
      }
      ctx.fillStyle = 'rgba(20,10,28,0.55)';
      for (let i = 0; i < 8; i++) ctx.fillRect(x0 + 12, y0 + 10 + i * 32, HALF - 24, 13);
      ctx.fillStyle = 'rgba(255,190,130,0.25)';
      for (const rx of [78, 178]) {
        ctx.fillRect(x0 + rx, y0, 10, HALF);
        ctx.fillStyle = 'rgba(10,8,18,0.55)'; ctx.fillRect(x0 + rx - 3, y0, 3, HALF); ctx.fillRect(x0 + rx + 10, y0, 3, HALF);
        ctx.fillStyle = 'rgba(255,190,130,0.25)';
      }
      if (idx === 3) {
        ctx.fillStyle = f.accent; ctx.globalAlpha = 0.65;
        for (let i = 0; i < 7; i++) { ctx.beginPath(); ctx.moveTo(x0 + 20 + i * 32, y0 + 230); ctx.lineTo(x0 + 38 + i * 32, y0 + 230); ctx.lineTo(x0 + 46 + i * 32, y0 + 248); ctx.lineTo(x0 + 28 + i * 32, y0 + 248); ctx.fill(); }
        ctx.globalAlpha = 1;
      }
    } else if (f.kind === 'spire') {
      // polished tile with gold inlay
      ctx.strokeStyle = f.line; ctx.globalAlpha = 0.5; ctx.lineWidth = 2;
      for (let i = 0; i < 8; i++) {
        ctx.beginPath(); ctx.moveTo(x0, y0 + 32 * i); ctx.lineTo(x0 + HALF, y0 + 32 * i); ctx.stroke();
        ctx.beginPath(); ctx.moveTo(x0 + 32 * i, y0); ctx.lineTo(x0 + 32 * i, y0 + HALF); ctx.stroke();
      }
      ctx.globalAlpha = 0.25; ctx.fillStyle = 'rgba(150,230,255,0.8)';
      ctx.beginPath(); ctx.moveTo(x0 + 40, y0 + 200); ctx.lineTo(x0 + 150, y0 + 20); ctx.lineTo(x0 + 190, y0 + 20); ctx.lineTo(x0 + 80, y0 + 200); ctx.fill();
      ctx.globalAlpha = 1;
      ctx.strokeStyle = f.accent; ctx.lineWidth = 4; ctx.globalAlpha = 0.72;
      ctx.strokeRect(x0 + 32, y0 + 32, HALF - 64, HALF - 64);
      ctx.globalAlpha = 0.5; ctx.lineWidth = 2;
      ctx.strokeRect(x0 + 48, y0 + 48, HALF - 96, HALF - 96);
      ctx.globalAlpha = 1;
    } else if (f.kind === 'bazaar') {
      // wet cobbles and neon reflections
      for (let gy = 0; gy < 5; gy++) for (let gx = 0; gx < 4; gx++) {
        const w = 58 + rnd() * 10, h = 46 + rnd() * 8;
        const px = x0 + gx * 64 + (gy % 2) * 22 + rnd() * 6, py = y0 + 8 + gy * 50 + rnd() * 4;
        ctx.fillStyle = rnd() < 0.5 ? 'rgba(90,50,140,0.28)' : 'rgba(20,10,42,0.42)';
        ctx.fillRect(px, py, w, h);
        ctx.strokeStyle = 'rgba(10,5,25,0.6)'; ctx.lineWidth = 2; ctx.strokeRect(px, py, w, h);
      }
      ctx.globalCompositeOperation = 'lighter';
      for (let i = 0; i < 3; i++) {
        const gx = x0 + 40 + rnd() * 180, gw = 14 + rnd() * 26;
        const grd = ctx.createLinearGradient(gx, y0, gx + gw, y0 + HALF);
        const col = i === 0 ? '61,242,255' : i === 1 ? '255,61,154' : '255,212,71';
        grd.addColorStop(0, `rgba(${col},0)`); grd.addColorStop(0.5, `rgba(${col},0.16)`); grd.addColorStop(1, `rgba(${col},0)`);
        ctx.fillStyle = grd; ctx.fillRect(gx, y0, gw, HALF);
      }
      ctx.globalCompositeOperation = 'source-over';
    } else {
      // pale temple stone with crimson + gold inlays
      ctx.fillStyle = 'rgba(255,255,255,0.22)';
      ctx.fillRect(x0 + 8, y0 + 8, HALF - 16, HALF - 16);
      ctx.strokeStyle = f.line; ctx.lineWidth = 3; ctx.globalAlpha = 0.6;
      ctx.strokeRect(x0 + 8, y0 + 8, HALF - 16, HALF - 16);
      ctx.globalAlpha = 1;
      ctx.strokeStyle = f.accent; ctx.lineWidth = 5; ctx.globalAlpha = 0.75;
      const m = 46;
      ctx.beginPath(); ctx.moveTo(x0 + m, y0 + HALF / 2); ctx.lineTo(x0 + HALF / 2, y0 + m); ctx.lineTo(x0 + HALF - m, y0 + HALF / 2); ctx.lineTo(x0 + HALF / 2, y0 + HALF - m); ctx.closePath(); ctx.stroke();
      ctx.globalAlpha = 0.5; ctx.fillStyle = 'rgba(217,47,72,0.35)';
      ctx.beginPath(); ctx.arc(x0 + HALF / 2, y0 + HALF / 2, 16, 0, 7); ctx.fill();
      ctx.globalAlpha = 1;
      // petals
      for (let i = 0; i < 12; i++) {
        ctx.fillStyle = rnd() < 0.5 ? 'rgba(255,150,170,0.5)' : 'rgba(255,210,170,0.55)';
        ctx.beginPath(); ctx.ellipse(x0 + 16 + rnd() * (HALF - 32), y0 + 16 + rnd() * (HALF - 32), 4, 2, rnd() * 3, 0, 7); ctx.fill();
      }
    }
    ctx.restore();
  }
  // cell borders
  ctx.strokeStyle = f.line; ctx.globalAlpha = 0.55; ctx.lineWidth = 4;
  for (let i = 0; i <= 2; i++) {
    ctx.beginPath(); ctx.moveTo(i * HALF, 0); ctx.lineTo(i * HALF, S); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(0, i * HALF); ctx.lineTo(S, i * HALF); ctx.stroke();
  }
  ctx.globalAlpha = 1;
  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.wrapS = tex.wrapT = THREE.RepeatWrapping;
  tex.repeat.set(W / 2, H / 2);
  tex.anisotropy = maxAniso;
  return tex;
}

// ---------------------------------------------------------------------------
// Cel-shaded anime sky dome
// ---------------------------------------------------------------------------
const SKY_VERT = /* glsl */ `
  varying vec3 vDir;
  void main() {
    vDir = normalize(position);
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  }
`;
const SKY_FRAG = /* glsl */ `
  precision highp float;
  varying vec3 vDir;
  uniform vec3 uTop, uMid, uHorizon, uBottom, uSunColor, uSunGlow, uCloudColor, uSunDir;
  uniform float uSunSize, uCloudAmount, uStars, uTime;
  float hash12(vec2 p) { vec3 p3 = fract(vec3(p.xyx) * 0.1031); p3 += dot(p3, p3.yzx + 33.33); return fract((p3.x + p3.y) * p3.z); }
  float hash13(vec3 p) { p = fract(p * 0.1031); p += dot(p, p.yzx + 33.33); return fract((p.x + p.y) * p.z); }
  float noise(vec2 p) {
    vec2 i = floor(p), f = fract(p); f = f * f * (3.0 - 2.0 * f);
    return mix(mix(hash12(i), hash12(i + vec2(1, 0)), f.x), mix(hash12(i + vec2(0, 1)), hash12(i + vec2(1, 1)), f.x), f.y);
  }
  float fbm(vec2 p) {
    float s = 0.0, a = 0.5;
    for (int i = 0; i < 4; i++) { s += a * noise(p); p = p * 2.03 + vec2(13.1, 7.7); a *= 0.5; }
    return s;
  }
  void main() {
    vec3 d = normalize(vDir);
    float h = d.y;
    vec3 col = mix(uHorizon, uMid, smoothstep(-0.02, 0.20, h));
    col = mix(col, uTop, smoothstep(0.14, 0.62, h));
    col = mix(col, uBottom, smoothstep(0.0, -0.25, h));
    // stars (hard cel dots)
    vec3 sp = floor(d * 300.0);
    float sh = hash13(sp);
    float star = step(0.9970, sh) * smoothstep(0.02, 0.28, h) * (1.0 - smoothstep(0.55, 0.85, h));
    col += vec3(0.85, 0.92, 1.0) * star * uStars * (0.55 + 0.45 * sin(uTime * 1.8 + sh * 120.0));
    // anime cloud banks: flat values with crisp highlights
    vec2 cuv = d.xz / (abs(d.y) + 0.24) * 0.85;
    cuv.x += uTime * 0.006;
    float n = fbm(cuv * 1.3 + vec2(3.2, 1.7));
    float band = smoothstep(0.0, 0.10, h) * (1.0 - smoothstep(0.42, 0.8, h));
    float thr = 0.70 - uCloudAmount * 0.24;
    float cloud = smoothstep(thr, thr + 0.055, n + (1.0 - abs(h - 0.2)) * 0.1) * band;
    float cloudHi = smoothstep(thr + 0.05, thr + 0.12, n) * band;
    col = mix(col, uCloudColor, cloud * 0.8);
    col = mix(col, uCloudColor * 1.3 + vec3(0.04, 0.03, 0.05), cloudHi * 0.35);
    // sun / moon disc + halo
    vec3 sd = normalize(uSunDir);
    float ang = acos(clamp(dot(d, sd), -1.0, 1.0));
    float halo = exp(-max(0.0, ang - uSunSize) * 6.5) * 0.55;
    col += uSunGlow * halo * (0.55 + 0.45 * (1.0 - cloud));
    float disc = 1.0 - smoothstep(uSunSize * 0.98, uSunSize * 1.02, ang);
    float ring = smoothstep(uSunSize * 1.25, uSunSize * 1.29, ang) * (1.0 - smoothstep(uSunSize * 1.32, uSunSize * 1.36, ang));
    col = mix(col, uSunColor, (disc + ring * 0.5) * (1.0 - cloud * 0.65));
    gl_FragColor = vec4(col, 1.0);
  }
`;

export function createSky(theme) {
  const s = theme.sky;
  const mat = new THREE.ShaderMaterial({
    side: THREE.BackSide, depthWrite: false, fog: false,
    vertexShader: SKY_VERT, fragmentShader: SKY_FRAG,
    uniforms: {
      uTop: { value: new THREE.Color(s.top) }, uMid: { value: new THREE.Color(s.mid) },
      uHorizon: { value: new THREE.Color(s.horizon) }, uBottom: { value: new THREE.Color(s.bottom) },
      uSunColor: { value: new THREE.Color(s.sunColor) }, uSunGlow: { value: new THREE.Color(s.sunGlow) },
      uCloudColor: { value: new THREE.Color(s.cloudColor) }, uSunDir: { value: new THREE.Vector3(...s.sunDir).normalize() },
      uSunSize: { value: s.sunSize }, uCloudAmount: { value: s.cloudAmount }, uStars: { value: s.stars }, uTime: { value: 0 },
    },
  });
  const mesh = new THREE.Mesh(new THREE.SphereGeometry(380, 32, 20), mat);
  mesh.renderOrder = -10;
  mesh.frustumCulled = false;
  return { mesh, mat, update: (t) => { mat.uniforms.uTime.value = t; } };
}

// ---------------------------------------------------------------------------
// Far skyline silhouettes + a landmark for each location
// ---------------------------------------------------------------------------
function bucketAdd(buckets, color, geo) {
  if (!buckets[color]) buckets[color] = [];
  buckets[color].push(geo);
}

export function buildSkyline(theme, rnd) {
  const group = new THREE.Group();
  const buckets = {};
  const box = (color, w, h, d, x, y, z, ry = 0) => {
    const g = new THREE.BoxGeometry(w, h, d);
    if (ry) g.rotateY(ry);
    g.translate(x, y, z);
    bucketAdd(buckets, color, g);
  };
  const shade = (hex, k) => {
    const c = new THREE.Color(hex);
    c.multiplyScalar(k);
    return c.getHex();
  };
  // ring of towers
  const count = 34;
  for (let i = 0; i < count; i++) {
    const ang = (i / count) * Math.PI * 2 + rnd() * 0.12;
    const radius = 64 + rnd() * 38;
    const x = Math.cos(ang) * radius, z = Math.sin(ang) * radius;
    const w = 9 + rnd() * 12, d = 9 + rnd() * 12, h = 16 + rnd() * 34 + (theme.key === 'bazaar' ? -6 : 0);
    const col = shade(theme.skyline, 0.72 + rnd() * 0.5);
    box(col, w, h, d, x, h / 2 - 0.5, z, -ang);
    // roof antenna / stacked tier
    if (rnd() < 0.45) box(col, w * 0.45, h * 0.25, d * 0.45, x, h + h * 0.12 - 0.5, z, -ang);
    if (rnd() < 0.35) box(shade(theme.skyline, 0.55), 0.7, 8 + rnd() * 8, 0.7, x, h + 5, z);
    // sparse lit windows on the inward face
    const nx = -Math.cos(ang), nz = -Math.sin(ang);
    const cols = Math.max(1, Math.floor(w / 4)), rows = Math.floor(h / 5.5);
    for (let r = 0; r < rows; r++) for (let cc = 0; cc < cols; cc++) {
      if (rnd() > 0.34) continue;
      const wc = theme.windows[Math.floor(rnd() * theme.windows.length)];
      const lx = (cc - (cols - 1) / 2) * (w / cols) * 0.85;
      const sideX = -Math.sin(ang), sideZ = Math.cos(ang);
      const wx = x + nx * (w / 2 + 0.15) * 0.94 + sideX * lx;
      const wz = z + nz * (d / 2 + 0.15) * 0.94 + sideZ * lx;
      box(shade(wc, 0.62), 1.6, 1.25, 0.25, wx, 3 + r * 5.2, wz, -ang + Math.PI / 2);
    }
  }

  // Landmarks behind the extraction pad (north = -Z)
  if (theme.key === 'spire') {
    const cA = 0x142b41, cB = 0x0c1d30, gold = 0xf0b44a, cyan = 0x3df2ff;
    box(cA, 18, 110, 18, 0, 55, -96);
    box(cB, 12, 30, 12, 0, 125, -96);
    box(cB, 7, 22, 7, 0, 150, -96);
    box(gold, 3, 20, 3, 0, 170, -96);
    for (const y of [34, 62, 92, 112]) box(gold, 20, 1.8, 20, 0, y, -96);
    for (let i = 0; i < 5; i++) box(cyan, 15, 0.6, 0.7, 0, 22 + i * 15, -86.8);
    // flanking towers
    box(cB, 16, 70, 16, -34, 35, -84); box(cB, 14, 88, 14, 32, 44, -90);
    box(cyan, 2, 50, 0.6, -34, 40, -75.8); box(gold, 2, 60, 0.6, 32, 50, -82.8);
    box(cB, 22, 38, 18, -58, 19, -52); box(cB, 20, 52, 18, 60, 26, -44);
    const spireGlow = meshSphere(3.2, basic(0xffdf8a), { outline: 0, shadow: false, pos: [0, 182, -96] });
    group.add(spireGlow);
    const halo = meshTorus(10, 0.4, basic(gold), { outline: 0, pos: [0, 150, -96], rot: [Math.PI / 2, 0, 0] });
    group.add(halo);
  } else if (theme.key === 'heaven') {
    const body = 0x3a1c48, gold = 0xffd166, rose = 0xff8a7a, deep = 0x24102f;
    // Orbital elevator rising into the sunrise
    box(deep, 30, 12, 30, 0, 6, -108);
    box(body, 11, 190, 11, 0, 100, -108);
    box(deep, 5, 180, 5, -12, 95, -108);
    box(deep, 5, 180, 5, 12, 95, -108);
    box(gold, 1.4, 170, 1.4, -15, 95, -108);
    box(gold, 1.4, 170, 1.4, 15, 95, -108);
    for (let i = 0; i < 6; i++) {
      box(gold, 22, 2.2, 22, 0, 26 + i * 28, -108);
      box(rose, 16, 0.9, 16, 0, 38 + i * 28, -108);
    }
    box(gold, 34, 3, 34, 0, 18, -108);
    // temple-ish flanking towers
    box(body, 20, 46, 20, -46, 23, -92); box(body, 18, 60, 18, 44, 30, -98);
    for (let i = 0; i < 3; i++) {
      box(gold, 26 - i * 3, 1.6, 24 - i * 3, -46, 47 + i * 2.5, -92);
      box(gold, 24 - i * 3, 1.6, 22 - i * 3, 44, 61 + i * 2.5, -98);
    }
    group.add(meshTorus(17, 1.0, basic(gold), { outline: 0, pos: [0, 150, -108], rot: [Math.PI / 2, 0, 0], seg: 28 }));
    group.add(meshTorus(26, 0.6, basic(rose), { outline: 0, pos: [0, 120, -108], rot: [Math.PI / 2, 0, 0], seg: 28 }));
  } else if (theme.key === 'docks') {
    const steel = 0x2a2360, dark = 0x16123f, pink = 0xff4f9a, cyan = 0x35f2ff;
    for (const [cx, cz, s, flip] of [[-38, -88, 1, 1], [40, -96, 1.2, -1]]) {
      const col = new THREE.Group();
      // gantry crane silhouette
      for (const lx of [-14, 14]) {
        box(steel, 2.4, 44, 2.4, cx + lx * s, 22, cz);
        box(dark, 2.4, 44, 2.4, cx + lx * s * 0.55, 22, cz + 8);
      }
      box(steel, 36 * s, 3.2, 3.2, cx, 44, cz);
      box(steel, 24 * s, 2.6, 2.6, cx, 40, cz + 8);
      box(steel, 54 * s, 2.4, 3.4, cx + flip * 8, 51, cz);
      box(steel, 6, 16, 6, cx + flip * 20, 43, cz);
      box(pink, 1.0, 8, 1.0, cx + flip * 42, 42, cz);
      box(cyan, 20, 1.0, 1.0, cx + flip * 2, 47, cz + 1.2);
      group.add(col);
    }
    // low warehouses
    box(0x1c1a52, 26, 16, 34, -66, 8, 22); box(0x1c1a52, 30, 20, 30, 64, 10, 6);
    box(dark, 34, 22, 26, 18, 11, -68);
    box(cyan, 30, 0.8, 0.8, 18, 16, -54.8); box(pink, 26, 0.8, 0.8, -66, 12, 4.9);
    // cargo ship silhouette far left
    box(0x131044, 70, 8, 20, -70, 4, 78); box(0x1d1852, 14, 16, 16, -92, 14, 78);
    box(pink, 1.2, 10, 1.2, -92, 26, 78);
  } else if (theme.key === 'rail') {
    const steel = 0x4b2147, dark = 0x2b1434, gold = 0xffb347, teal = 0x5ef2e6;
    // water tower + signal gantries
    box(steel, 16, 10, 16, -44, 38, -84); box(steel, 18, 2.4, 18, -44, 44, -84); box(steel, 14, 2.4, 14, -44, 33.5, -84);
    for (const [lx, lz] of [[-6, -6], [6, -6], [-6, 6], [6, 6]]) box(dark, 1.5, 34, 1.5, -44 + lx, 17, -84 + lz);
    for (const gx of [26, 52]) {
      box(steel, 3, 30, 3, gx, 15, -82); box(steel, 28, 2.2, 2.2, gx, 28, -82);
      box(gold, 3.2, 7, 1.4, gx - 12, 24, -80.6); box(teal, 3.2, 7, 1.4, gx + 12, 24, -80.6);
    }
    // big shed
    box(0x2c163c, 46, 18, 26, -2, 9, -92); box(0x1f0f2d, 50, 3, 28, -2, 19.5, -92);
    box(gold, 38, 1.0, 0.8, -2, 14, -78.6);
    // long train silhouette on elevated track
    box(dark, 120, 2, 5, 0, 12, -66); box(dark, 120, 6, 2, 0, 7, -66);
    for (let i = 0; i < 5; i++) box(i % 2 ? 0x5c2b52 : 0x3d1c40, 17, 5.5, 4.6, -42 + i * 20, 15.6, -66);
    for (let i = 0; i < 12; i++) box(gold, 2.6, 2, 0.4, -48 + i * 8.4, 16.2, -63.7);
  } else if (theme.key === 'bazaar') {
    const deep = 0x1c0b3c, mid = 0x34145c, pink = 0xff3d9a, cyan = 0x3df2ff, yellow = 0xffd447;
    // stacked tenements with hanging neon
    for (const [x, z, w, h] of [[-46, -86, 20, 46], [40, -92, 22, 56], [-66, -40, 18, 34], [68, -30, 20, 40], [10, -98, 26, 38]]) {
      box(deep, w, h, w, x, h / 2, z);
      box(mid, w + 2, 2.2, w + 2, x, h + 1, z);
      box(mid, w * 0.45, 10, w * 0.45, x, h + 6, z);
      for (let i = 0; i < 4; i++) box([pink, cyan, yellow][i % 3], 1.2, 8 + (i % 2) * 5, 1.2, x - w / 2 + 3 + i * (w - 6) / 3, h - 8 - (i % 2) * 6, z + w / 2 + 0.2);
    }
    // big pagoda
    const px = -20, pz = -102;
    for (let i = 0; i < 5; i++) {
      box(i % 2 ? mid : deep, 30 - i * 5, 7, 24 - i * 4, px, 4 + i * 8, pz);
      box(pink, 34 - i * 5, 1.4, 28 - i * 4, px, 8 + i * 8, pz);
    }
    box(mid, 2.4, 12, 2.4, px, 50, pz);
    group.add(meshSphere(2.0, basic(cyan), { outline: 0, pos: [px, 58, pz] }));
    // neon rings
    group.add(meshTorus(24, 0.8, basic(cyan), { outline: 0, pos: [40, 68, -92], rot: [Math.PI / 2, 0, 0], seg: 28 }));
    // lantern lights
    for (let i = 0; i < 5; i++) group.add(meshSphere(1.1, basic([pink, yellow, cyan][i % 3]), { outline: 0, pos: [-36 + i * 17, 22 + (i % 2) * 5, -74] }));
  }

  for (const [color, geos] of Object.entries(buckets)) {
    const merged = mergeGeometries(geos, false);
    for (const g of geos) g.dispose();
    const mat = new THREE.MeshBasicMaterial({ color: Number(color), fog: true });
    const mesh = new THREE.Mesh(merged, mat);
    mesh.frustumCulled = false;
    group.add(mesh);
  }
  return group;
}

// ---------------------------------------------------------------------------
// Weather particles (rain, embers, petals)
// ---------------------------------------------------------------------------
export function createWeather(theme, W, H) {
  const cfg = theme.weather;
  const count = cfg.count;
  const rnd = makeRng(1337 + theme.key.length * 17);
  const spanX = W * CELL, spanZ = H * CELL;
  const pos = new Float32Array(count * 3);
  const phase = new Float32Array(count);
  for (let i = 0; i < count; i++) {
    pos[i * 3] = (rnd() - 0.5) * spanX;
    pos[i * 3 + 1] = rnd() * 22;
    pos[i * 3 + 2] = (rnd() - 0.5) * spanZ;
    phase[i] = rnd() * Math.PI * 2;
  }
  const geo = new THREE.BufferGeometry();
  geo.setAttribute('position', new THREE.BufferAttribute(pos, 3));
  const isRain = cfg.type === 'rain';
  const mat = new THREE.PointsMaterial({
    color: cfg.color, size: isRain ? 0.12 : cfg.type === 'petals' ? 0.34 : 0.16,
    transparent: true, opacity: cfg.opacity, depthWrite: false,
    blending: isRain || cfg.type === 'embers' ? THREE.AdditiveBlending : THREE.NormalBlending,
    sizeAttenuation: true, fog: false,
  });
  const points = new THREE.Points(geo, mat);
  points.frustumCulled = false;
  points.renderOrder = 4;
  let time = 0;
  function update(dt) {
    time += dt;
    for (let i = 0; i < count; i++) {
      const i3 = i * 3;
      const ph = phase[i];
      if (isRain) {
        pos[i3 + 1] -= cfg.speed * dt;
        pos[i3] += cfg.wind * dt;
        if (pos[i3 + 1] < 0) { pos[i3 + 1] = 20 + rnd() * 5; pos[i3] = (rnd() - 0.5) * spanX; pos[i3 + 2] = (rnd() - 0.5) * spanZ; }
      } else {
        pos[i3] += (cfg.wind + Math.sin(time * 0.8 + ph) * 1.2) * dt;
        pos[i3 + 1] -= cfg.speed * dt * (0.55 + 0.45 * Math.sin(time * 1.3 + ph));
        pos[i3 + 2] += Math.cos(time * 0.6 + ph) * 0.7 * dt;
        if (pos[i3 + 1] < 0.05) { pos[i3 + 1] = 18 + rnd() * 6; pos[i3] = (rnd() - 0.5) * spanX; pos[i3 + 2] = (rnd() - 0.5) * spanZ; }
      }
      // wrap horizontally
      if (pos[i3] > spanX / 2) pos[i3] -= spanX; else if (pos[i3] < -spanX / 2) pos[i3] += spanX;
      if (pos[i3 + 2] > spanZ / 2) pos[i3 + 2] -= spanZ; else if (pos[i3 + 2] < -spanZ / 2) pos[i3 + 2] += spanZ;
    }
    geo.attributes.position.needsUpdate = true;
  }
  return { points, update };
}

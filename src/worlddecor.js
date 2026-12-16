import * as THREE from 'three';
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js';
import { CELL } from './levels.js';
import {
  toon, basic, meshBox, meshCyl, meshSphere, meshTorus, makeSignTexture,
} from './gfx.js';
import { makeSignGroup } from './worldprops.js';

// ---------------------------------------------------------------------------
// Japanese torii gate (Heaven's Gate set dressing, non-colliding).
// ---------------------------------------------------------------------------
export function buildTorii(scale = 1) {
  const g = new THREE.Group();
  const crimson = toon(0xd23a4e), deep = toon(0x8f2038), gold = toon(0xffc65c), dark = toon(0x1b0d24);
  for (const sx of [-1, 1]) {
    g.add(meshCyl(0.72, 0.86, 0.75, dark, { pos: [sx * 3.7, 0.375, 0], seg: 10, outline: 0.055 }));
    g.add(meshCyl(0.36, 0.46, 6.3, crimson, { pos: [sx * 3.7, 3.65, 0], rot: [0, 0, -sx * 0.028], seg: 10, outline: 0.055 }));
    g.add(meshCyl(0.56, 0.56, 0.3, gold, { pos: [sx * 3.7, 1.02, 0], seg: 10, outline: 0.04 }));
  }
  // nuki tie beam
  g.add(meshBox(9.4, 0.44, 0.5, deep, { pos: [0, 5.15, 0], outline: 0.055 }));
  // shimaki + kasagi (curved top lintel)
  g.add(meshBox(10.2, 0.34, 0.72, crimson, { pos: [0, 6.42, 0], outline: 0.055 }));
  g.add(meshBox(11.6, 0.46, 0.9, crimson, { pos: [0, 6.82, 0], outline: 0.06 }));
  for (const sx of [-1, 1]) {
    g.add(meshBox(1.7, 0.5, 0.94, crimson, { pos: [sx * 6.1, 6.98, 0], rot: [0, 0, sx * 0.24], outline: 0.055 }));
    g.add(meshBox(1.5, 0.16, 1.0, gold, { pos: [sx * 6.1, 7.27, 0], rot: [0, 0, sx * 0.24], outline: 0.04 }));
  }
  g.add(meshBox(10.4, 0.14, 0.96, gold, { pos: [0, 7.1, 0], outline: 0.035 }));
  // central tablet
  g.add(meshBox(1.1, 1.25, 0.26, dark, { pos: [0, 5.82, 0.05], outline: 0.045 }));
  g.add(meshBox(0.84, 0.98, 0.3, gold, { pos: [0, 5.82, 0.08], outline: 0.035 }));
  g.add(meshBox(0.52, 0.08, 0.32, basic(0xff7a52), { pos: [0, 5.82, 0.1], rot: [0, 0, 0.78], outline: 0, shadow: false }));
  const glow = new THREE.PointLight(0xffb45c, 24 * scale, 16 * scale, 2);
  glow.position.set(0, 5.2, 1.2);
  g.add(glow);
  g.scale.setScalar(scale);
  return g;
}

// ---------------------------------------------------------------------------
// Extraction pad + holographic beacon.
// ---------------------------------------------------------------------------
export function buildExtractionPad(theme, pos, zoneText) {
  const g = new THREE.Group();
  g.position.set(pos.x, 0, pos.z);
  const accentHex = theme.cutscene.accent;
  const accentCss = '#' + accentHex.toString(16).padStart(6, '0');
  const dark = toon(0x131226), trim = toon(theme.walls.trim);
  const accent = basic(accentHex);
  // landing pad rings
  g.add(meshCyl(2.55, 2.7, 0.14, dark, { pos: [0, 0.07, 0], seg: 24, outline: 0.055 }));
  g.add(meshTorus(2.22, 0.085, accent, { outline: 0, pos: [0, 0.17, 0], rot: [Math.PI / 2, 0, 0], seg: 32 }));
  g.add(meshTorus(1.32, 0.06, trim, { outline: 0, pos: [0, 0.17, 0], rot: [Math.PI / 2, 0, 0], seg: 24 }));
  // corner beacon posts
  for (const sx of [-1, 1]) for (const sz of [-1, 1]) {
    g.add(meshBox(0.2, 0.9, 0.2, dark, { pos: [sx * 1.9, 0.45, sz * 1.9], outline: 0.04 }));
    g.add(meshBox(0.26, 0.22, 0.26, accent, { pos: [sx * 1.9, 1.0, sz * 1.9], outline: 0, shadow: false }));
  }
  // holo rings
  const ringMat = new THREE.MeshBasicMaterial({ color: accentHex, transparent: true, opacity: 0.9, blending: THREE.AdditiveBlending, depthWrite: false, fog: false });
  const ringA = new THREE.Mesh(new THREE.TorusGeometry(1.7, 0.045, 6, 32), ringMat);
  ringA.position.y = 3.3; ringA.rotation.x = Math.PI / 2;
  g.add(ringA);
  const ringB = new THREE.Mesh(new THREE.TorusGeometry(1.28, 0.035, 6, 28), ringMat.clone());
  ringB.position.y = 3.9; ringB.rotation.x = Math.PI / 2;
  g.add(ringB);
  // light columns
  const beamMat = new THREE.MeshBasicMaterial({ color: accentHex, transparent: true, opacity: 0.12, blending: THREE.AdditiveBlending, depthWrite: false, side: THREE.DoubleSide, fog: false });
  const beam = new THREE.Mesh(new THREE.CylinderGeometry(0.46, 0.56, 10, 14, 1, true), beamMat);
  beam.position.y = 5.1; g.add(beam);
  const beamMat2 = new THREE.MeshBasicMaterial({ color: 0xffffff, transparent: true, opacity: 0.14, blending: THREE.AdditiveBlending, depthWrite: false, side: THREE.DoubleSide, fog: false });
  const beam2 = new THREE.Mesh(new THREE.CylinderGeometry(0.15, 0.19, 10, 10, 1, true), beamMat2);
  beam2.position.y = 5.1; g.add(beam2);
  // floating holo sign
  const sign = makeSignGroup({ text: zoneText || 'EXTRACTION', color: accentCss, bg: '#0c0b1e' }, 5.4, 1.5);
  sign.position.set(0, 6.1, 0);
  g.add(sign);
  const light = new THREE.PointLight(accentHex, 14, 15, 2);
  light.position.set(0, 3.6, 0);
  g.add(light);
  const update = (t) => {
    ringA.rotation.z = t * 0.7;
    ringB.rotation.z = -t * 1.1;
    ringA.position.y = 3.3 + Math.sin(t * 1.4) * 0.12;
    ringB.position.y = 3.9 + Math.cos(t * 1.1) * 0.1;
    sign.position.y = 6.1 + Math.sin(t * 1.2) * 0.14;
    const pulse = 0.75 + 0.25 * Math.sin(t * 2.4);
    beamMat.opacity = 0.08 + 0.055 * pulse;
    beam2.opacity = 0.09 + 0.06 * pulse;
    light.intensity = 11 + 5 * pulse;
  };
  return { group: g, update };
}

// ---------------------------------------------------------------------------
// Bazaar lantern strings: catenary of bright paper lanterns over the alleys.
// ---------------------------------------------------------------------------
export function buildLanternStrings(group, world, rnd) {
  const { openCells, W, H, theme } = world;
  if (!openCells.length) return;
  const colors = theme.neon.slice(0, 5);
  const buckets = {};
  const wireMat = new THREE.LineBasicMaterial({ color: 0x120a22, transparent: true, opacity: 0.9 });
  const capGeos = [];
  let placed = 0, tries = 0;
  const lights = [];
  const floorAt = (c, r) => c >= 0 && r >= 0 && c < W && r < H && world.grid[r][c] !== '#';
  while (placed < 14 && tries < 200) {
    tries++;
    const start = openCells[Math.floor(rnd() * openCells.length)];
    const horiz = rnd() < 0.5;
    const len = 2 + Math.floor(rnd() * 2);
    const c1 = start.c + (horiz ? len : 0), r1 = start.r + (horiz ? 0 : len);
    if (!floorAt(c1, r1)) continue;
    let ok = true;
    for (let i = 1; i <= len; i++) if (!floorAt(start.c + (horiz ? i : 0), start.r + (horiz ? 0 : i))) { ok = false; break; }
    if (!ok) continue;
    const a = world.cellCenter(start.c, start.r), b = world.cellCenter(c1, r1);
    // trim ends so strings hang within the open cells
    const sx = a.x + (b.x - a.x) * 0.12, sz = a.z + (b.z - a.z) * 0.12;
    const ex = a.x + (b.x - a.x) * 0.88, ez = a.z + (b.z - a.z) * 0.88;
    const baseY = 5.15 + rnd() * 0.75, sag = 0.45 + rnd() * 0.55;
    const pts = [];
    const segs = 14;
    for (let i = 0; i <= segs; i++) {
      const t = i / segs;
      pts.push(new THREE.Vector3(sx + (ex - sx) * t, baseY - Math.sin(Math.PI * t) * sag, sz + (ez - sz) * t));
    }
    const lineGeo = new THREE.BufferGeometry().setFromPoints(pts);
    group.add(new THREE.Line(lineGeo, wireMat));
    const nL = Math.max(4, Math.round(len * CELL / 1.35));
    for (let i = 0; i < nL; i++) {
      const t = (i + 0.5) / nL;
      const lx = sx + (ex - sx) * t, lz = sz + (ez - sz) * t;
      const ly = baseY - Math.sin(Math.PI * t) * sag - 0.36;
      const ci = Math.floor(rnd() * colors.length);
      const rad = 0.25 + rnd() * 0.08;
      const sg = new THREE.IcosahedronGeometry(rad, 1);
      sg.scale(1, 1.28, 1); sg.translate(lx, ly, lz);
      (buckets[ci] ||= []).push(sg);
      for (const dy of [0.32, -0.32]) {
        const cg = new THREE.CylinderGeometry(rad * 0.42, rad * 0.42, 0.1, 8);
        cg.translate(lx, ly + dy, lz);
        capGeos.push(cg);
      }
    }
    if (placed % 4 === 0) lights.push({ x: (sx + ex) / 2, y: baseY - sag - 1.6, z: (sz + ez) / 2, color: colors[placed % colors.length] });
    placed++;
  }
  for (const [ci, geos] of Object.entries(buckets)) {
    const merged = mergeGeometries(geos, false);
    for (const g of geos) g.dispose();
    const mesh = new THREE.Mesh(merged, new THREE.MeshBasicMaterial({ color: colors[Number(ci)] }));
    group.add(mesh);
  }
  if (capGeos.length) {
    const merged = mergeGeometries(capGeos, false);
    for (const g of capGeos) g.dispose();
    group.add(new THREE.Mesh(merged, basic(0x171126)));
  }
  for (const l of lights) {
    const pl = new THREE.PointLight(l.color, 20, 15, 2);
    pl.position.set(l.x, l.y, l.z);
    group.add(pl);
  }
}

// Floating holo-billboards for the Spire.
export function buildHoloPanels(group, world, rnd) {
  const { theme, W, H } = world;
  if (theme.key !== 'spire') return () => {};
  const panels = [];
  const slots = [[-13, 10.5, 6, 0.28], [15, 12.2, -6, -0.34], [1, 14.0, 16, 0.05]];
  for (let i = 0; i < slots.length; i++) {
    const [x, y, z, ry] = slots[i];
    const sign = theme.signs[i % theme.signs.length];
    const grp = makeSignGroup(sign, 5.6, 3.0);
    grp.position.set(x, y, z);
    grp.rotation.y = ry;
    grp.scale.setScalar(1.0);
    group.add(grp);
    panels.push({ grp, y, phase: i * 1.7, ry });
  }
  return (t) => {
    for (const p of panels) {
      p.grp.position.y = p.y + Math.sin(t * 0.8 + p.phase) * 0.25;
      p.grp.rotation.y = p.ry + Math.sin(t * 0.35 + p.phase) * 0.08;
    }
  };
}

// Coloured practical lights so toon walls pick up neon from the environment.
export function addAccentLights(group, theme, world, rnd) {
  const spanX = world.W * CELL, spanZ = world.H * CELL;
  const spots = [[-0.3, 0.26], [0.3, -0.2], [-0.26, -0.28], [0.28, 0.28]];
  spots.forEach(([fx, fz], i) => {
    const l = new THREE.PointLight(theme.neon[i % theme.neon.length], 20, 26, 2);
    l.position.set(fx * spanX, 4.8, fz * spanZ);
    group.add(l);
  });
}

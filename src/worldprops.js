import * as THREE from 'three';
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js';
import { CELL, cellToWorld } from './levels.js';
import {
  toon, basic, meshBox, meshCyl, meshSphere, meshCone, meshTorus, makeSignTexture,
} from './gfx.js';

const NEON_HEX = ['#35f2ff', '#ff4f9a', '#ffe066', '#b388ff'];

// Build a framed neon sign plane from theme sign metadata. Faces +Z before rotation.
export function makeSignGroup(sign, maxLong = 3.3, maxTall = 3.2) {
  const tex = makeSignTexture(sign.text, { color: sign.color, bg: sign.bg, vertical: sign.vertical });
  const aspect = tex.userData.aspect;
  let w, h;
  if (sign.vertical) { h = Math.min(maxTall, maxLong * 1.25); w = h * aspect; }
  else { w = Math.min(maxLong, maxTall * aspect); h = w / aspect; }
  const g = new THREE.Group();
  const backMat = toon(0x100c20);
  const back = meshBox(w + 0.16, h + 0.16, 0.12, backMat, { outline: 0.04 });
  back.position.z = -0.08;
  g.add(back);
  const mat = new THREE.MeshBasicMaterial({ map: tex });
  const plane = new THREE.Mesh(new THREE.PlaneGeometry(w, h), mat);
  plane.position.z = 0.0;
  g.add(plane);
  // neon edge strips
  const edgeMat = basic(new THREE.Color(sign.color).getHex());
  const t = 0.055;
  const top = meshBox(w + 0.2, t, t, edgeMat, { outline: 0, shadow: false, pos: [0, h / 2 + 0.1, 0.01] });
  const bot = meshBox(w + 0.2, t, t, edgeMat, { outline: 0, shadow: false, pos: [0, -h / 2 - 0.1, 0.01] });
  g.add(top, bot);
  g.userData = { tex, w, h };
  return g;
}

function addGeo(buckets, tag, geo) {
  if (!buckets[tag]) buckets[tag] = [];
  buckets[tag].push(geo);
}

// Solid perimeter/buildings from '#' cells, with cel line art, panels, windows and neon.
export function buildWalls(group, world, rnd) {
  const { theme, grid, W, H } = world;
  const w = theme.walls;
  const buckets = {};
  const wallMats = {
    baseA: toon(w.base), baseB: toon(w.base2), cap: toon(w.cap), trim: toon(w.trim), dark: toon(w.dark),
  };
  const winMats = theme.windows.map((c) => new THREE.MeshBasicMaterial({ color: new THREE.Color(c).multiplyScalar(0.82) }));
  const neonMats = theme.neon.map((c) => new THREE.MeshBasicMaterial({ color: c }));
  const dirs = [[1, 0], [-1, 0], [0, 1], [0, -1]];
  const solidAt = (c, r) => c < 0 || r < 0 || c >= W || r >= H || grid[r][c] === '#';

  for (let r = 0; r < H; r++) for (let c = 0; c < W; c++) {
    if (grid[r][c] !== '#') continue;
    const { x, z } = cellToWorld(c, r, W, H);
    const edge = c === 0 || r === 0 || c === W - 1 || r === H - 1;
    const h = Math.round((w.hMin + rnd() * (w.hMax - w.hMin) + (edge ? 1.8 : 0)) * 4) / 4;
    const baseTag = rnd() < 0.42 ? 'baseB' : 'baseA';
    const b = new THREE.BoxGeometry(CELL, h, CELL); b.translate(x, h / 2, z);
    addGeo(buckets, baseTag, b);
    // roof cap + top trim
    const cap = new THREE.BoxGeometry(CELL + 0.18, 0.3, CELL + 0.18); cap.translate(x, h + 0.15, z);
    addGeo(buckets, 'cap', cap);
    const cap2 = new THREE.BoxGeometry(CELL + 0.34, 0.1, CELL + 0.34); cap2.translate(x, h + 0.35, z);
    addGeo(buckets, 'dark', cap2);

    for (const [dx, dz] of dirs) {
      const nc = c + dx, nr = r + dz;
      if (solidAt(nc, nr)) continue;
      // exposed face: baseboard slab
      const fx = x + dx * (CELL / 2 + 0.045), fz = z + dz * (CELL / 2 + 0.045);
      const slab = dx !== 0 ? new THREE.BoxGeometry(0.1, 0.95, CELL) : new THREE.BoxGeometry(CELL, 0.95, 0.1);
      slab.translate(fx, 0.48, fz); addGeo(buckets, 'dark', slab);
      // thin belt trim near roof
      const band = dx !== 0 ? new THREE.BoxGeometry(0.09, 0.2, CELL) : new THREE.BoxGeometry(CELL, 0.2, 0.09);
      band.translate(fx, h - 0.85, fz); addGeo(buckets, 'trim', band);
      // neon strip
      if (rnd() < 0.17) {
        const idx = Math.floor(rnd() * neonMats.length);
        const off = (rnd() < 0.5 ? -1 : 1) * (CELL / 2 - 0.45);
        const strip = dx !== 0 ? new THREE.BoxGeometry(0.12, h * 0.5, 0.16) : new THREE.BoxGeometry(0.16, h * 0.5, 0.12);
        strip.translate(x + dx * (CELL / 2 + 0.08) + (dz !== 0 ? off : 0), h * 0.55, z + dz * (CELL / 2 + 0.08) + (dx !== 0 ? off : 0));
        addGeo(buckets, 'neon' + idx, strip);
      }
      // windows
      const nWins = rnd() < 0.38 ? (rnd() < 0.3 ? 2 : 1) : 0;
      for (let k = 0; k < nWins; k++) {
        const idx = Math.floor(rnd() * winMats.length);
        const wy = k === 0 ? 2.75 + rnd() * 0.35 : 4.4 + rnd() * 0.3;
        if (wy > h - 1.4) continue;
        const alongOff = (rnd() - 0.5) * 1.5;
        const ww = 1.5, wh = 0.85;
        const win = dx !== 0 ? new THREE.BoxGeometry(0.1, wh, ww) : new THREE.BoxGeometry(ww, wh, 0.1);
        win.translate(x + dx * (CELL / 2 + 0.07) + (dz !== 0 ? alongOff : 0), wy, z + dz * (CELL / 2 + 0.07) + (dx !== 0 ? alongOff : 0));
        addGeo(buckets, 'win' + idx, win);
        // mullion
        const mull = dx !== 0 ? new THREE.BoxGeometry(0.14, wh + 0.12, 0.09) : new THREE.BoxGeometry(0.09, wh + 0.12, 0.14);
        // (use dark frame around window: top + bottom)
        const ft = dx !== 0 ? new THREE.BoxGeometry(0.14, 0.09, ww + 0.18) : new THREE.BoxGeometry(ww + 0.18, 0.09, 0.14);
        const fb = dx !== 0 ? new THREE.BoxGeometry(0.14, 0.09, ww + 0.18) : new THREE.BoxGeometry(ww + 0.18, 0.09, 0.14);
        ft.translate(x + dx * (CELL / 2 + 0.08) + (dz !== 0 ? alongOff : 0), wy + wh / 2 + 0.06, z + dz * (CELL / 2 + 0.08) + (dx !== 0 ? alongOff : 0));
        fb.translate(x + dx * (CELL / 2 + 0.08) + (dz !== 0 ? alongOff : 0), wy - wh / 2 - 0.06, z + dz * (CELL / 2 + 0.08) + (dx !== 0 ? alongOff : 0));
        addGeo(buckets, 'dark', ft); addGeo(buckets, 'dark', fb);
      }
    }
  }

  const lineMat = new THREE.LineBasicMaterial({ color: 0x070512, transparent: true, opacity: 0.8 });
  for (const [tag, geos] of Object.entries(buckets)) {
    const merged = mergeGeometries(geos, false);
    for (const g of geos) g.dispose();
    let mat;
    if (tag.startsWith('win')) mat = winMats[Number(tag.slice(3))];
    else if (tag.startsWith('neon')) mat = neonMats[Number(tag.slice(4))];
    else mat = wallMats[tag];
    const mesh = new THREE.Mesh(merged, mat);
    const isWallBody = tag === 'baseA' || tag === 'baseB' || tag === 'cap' || tag === 'trim' || tag === 'dark';
    mesh.castShadow = isWallBody;
    mesh.receiveShadow = isWallBody;
    group.add(mesh);
    if (tag === 'baseA' || tag === 'baseB') {
      const edges = new THREE.EdgesGeometry(merged, 30);
      const lines = new THREE.LineSegments(edges, lineMat);
      lines.renderOrder = 1;
      group.add(lines);
    }
  }
}

// Place decorative neon signs on exposed wall faces.
export function addWallSigns(group, world, rnd) {
  const { theme, grid, W, H } = world;
  const faces = [];
  const dirs = [[1, 0], [-1, 0], [0, 1], [0, -1]];
  for (let r = 1; r < H - 1; r++) for (let c = 1; c < W - 1; c++) {
    if (grid[r][c] !== '#') continue;
    for (const [dx, dz] of dirs) {
      if (grid[r + dz][c + dx] === '#') continue;
      // both tangent neighbours must not be walls, so the sign has breathing room
      const t1 = grid[r + dx][c + dz], t2 = grid[r - dx][c - dz];
      if (t1 === '#' || t2 === '#') continue;
      faces.push({ c, r, dx, dz });
    }
  }
  const used = new Set();
  let placed = 0;
  let tries = 0;
  while (placed < 5 && tries < 120 && faces.length) {
    tries++;
    const f = faces[Math.floor(rnd() * faces.length)];
    const key = `${f.c},${f.r},${f.dx},${f.dz}`;
    if (used.has(key)) continue;
    used.add(key);
    const { x, z } = cellToWorld(f.c, f.r, W, H);
    const sign = theme.signs[(placed + 1) % theme.signs.length];
    const grp = makeSignGroup(sign, sign.vertical ? 1.8 : 3.1, sign.vertical ? 3.3 : 2.1);
    // avoid covering extraction pad / player spawn cells with a huge sign
    const ex = world.extractionPos, ps = world.playerStart;
    const px = x + f.dx * (CELL / 2 + 0.12), pz = z + f.dz * (CELL / 2 + 0.12);
    if (Math.hypot(px - ex.x, pz - ex.z) < 5 || Math.hypot(px - ps.x, pz - ps.z) < 5) continue;
    grp.position.set(px, 3.2 + rnd() * 0.9, pz);
    grp.rotation.y = Math.atan2(f.dx, f.dz);
    group.add(grp);
    placed++;
  }
}

// ---- pillars ('p') and neon terminals ('n') ----
export function buildPillar(theme, rnd) {
  const g = new THREE.Group();
  const w = theme.walls;
  const dark = toon(w.dark), trim = toon(w.trim), light = toon(0xf2ecff);
  const neon = [0x35f2ff, 0xff4f9a, 0xffe066, 0xff7a3d];
  const col = theme.neon[Math.floor(rnd() * theme.neon.length)];
  if (theme.key === 'docks') {
    g.add(meshBox(1.25, 0.45, 1.25, dark, { pos: [0, 0.225, 0], outline: 0.05 }));
    g.add(meshCyl(0.36, 0.46, 4.4, trim, { pos: [0, 2.65, 0], seg: 10, outline: 0.055 }));
    g.add(meshBox(1.05, 0.26, 1.05, dark, { pos: [0, 4.95, 0], outline: 0.05 }));
    g.add(meshBox(0.82, 0.16, 0.82, basic(col), { pos: [0, 2.7, 0], outline: 0, shadow: false }));
    g.add(meshBox(0.6, 0.22, 0.6, basic(col), { pos: [0, 5.2, 0], outline: 0, shadow: false }));
  } else if (theme.key === 'rail') {
    g.add(meshBox(1.1, 0.5, 1.1, dark, { pos: [0, 0.25, 0], outline: 0.05 }));
    g.add(meshCyl(0.2, 0.3, 5.6, trim, { pos: [0, 3.3, 0], seg: 8, outline: 0.05 }));
    g.add(meshBox(1.5, 0.22, 0.3, dark, { pos: [0, 5.0, 0], outline: 0.045 }));
    g.add(meshBox(0.85, 0.6, 0.45, dark, { pos: [0, 5.55, 0], outline: 0.05 }));
    [0xff4f5e, 0xffd166, 0x5ef2e6].forEach((c, i) => g.add(meshSphere(0.12, basic(c), { outline: 0, shadow: false, pos: [-0.25 + i * 0.25, 5.6, 0.25] })));
    g.add(meshBox(0.75, 0.12, 0.75, basic(col), { pos: [0, 1.2, 0], outline: 0, shadow: false }));
  } else if (theme.key === 'spire') {
    g.add(meshCyl(0.85, 1.0, 0.6, toon(w.cap), { pos: [0, 0.3, 0], seg: 8, outline: 0.055 }));
    g.add(meshCyl(0.34, 0.4, 5.2, light, { pos: [0, 3.2, 0], seg: 10, outline: 0.055 }));
    g.add(meshCyl(0.44, 0.44, 0.22, trim, { pos: [0, 1.15, 0], seg: 10, outline: 0.045 }));
    g.add(meshCyl(0.44, 0.44, 0.22, trim, { pos: [0, 5.65, 0], seg: 10, outline: 0.045 }));
    g.add(meshSphere(0.36, basic(col), { outline: 0.035, pos: [0, 6.05, 0] }));
    g.add(meshBox(0.1, 3.4, 0.11, basic(col), { pos: [0.36, 3.2, 0], outline: 0, shadow: false }));
  } else if (theme.key === 'bazaar') {
    g.add(meshBox(1.0, 0.45, 1.0, dark, { pos: [0, 0.225, 0], outline: 0.05 }));
    g.add(meshCyl(0.15, 0.22, 5.3, trim, { pos: [0, 2.9, 0], seg: 8, outline: 0.05 }));
    g.add(meshBox(2.2, 0.16, 0.16, dark, { pos: [0, 5.1, 0], outline: 0.045 }));
    const cols = [0xff3d9a, 0xffd447, 0x3df2ff];
    for (let i = 0; i < 3; i++) {
      const lx = -0.8 + i * 0.8;
      g.add(meshCyl(0.015, 0.015, 0.5, dark, { pos: [lx, 4.8, 0], seg: 5, outline: 0 }));
      g.add(meshSphere(0.27, basic(cols[i]), { outline: 0.035, pos: [lx, 4.38, 0], scale: [1, 1.25, 1] }));
    }
    g.add(meshBox(0.3, 2.4, 0.18, basic(0xff3d9a), { pos: [0, 3.0, 0.2], outline: 0.03 }));
  } else {
    g.add(meshBox(1.3, 0.55, 1.3, toon(w.cap), { pos: [0, 0.275, 0], outline: 0.055 }));
    g.add(meshCyl(0.36, 0.44, 5.2, toon(0x7a2c3d), { pos: [0, 3.1, 0], seg: 10, outline: 0.055 }));
    for (const y of [1.1, 4.8]) g.add(meshCyl(0.48, 0.48, 0.24, trim, { pos: [0, y, 0], seg: 10, outline: 0.045 }));
    g.add(meshBox(0.95, 0.24, 0.95, trim, { pos: [0, 5.75, 0], outline: 0.05 }));
    g.add(meshSphere(0.3, basic(0xffd166), { outline: 0.035, pos: [0, 6.2, 0] }));
    g.add(meshBox(0.1, 3.2, 0.12, basic(0xffd166), { pos: [0, 3.05, 0.42], outline: 0, shadow: false }));
  }
  return g;
}

export function buildTerminal(theme, sign, rnd) {
  const g = new THREE.Group();
  const w = theme.walls;
  const dark = toon(w.dark), trim = toon(w.trim), accent = basic(new THREE.Color(sign.color).getHex());
  g.add(meshBox(1.45, 0.5, 1.25, dark, { pos: [0, 0.25, 0], outline: 0.055 }));
  g.add(meshBox(1.05, 0.2, 0.9, trim, { pos: [0, 0.6, 0], outline: 0.04 }));
  g.add(meshBox(0.34, 3.0, 0.34, trim, { pos: [0, 2.1, 0], outline: 0.05 }));
  g.add(meshBox(0.5, 0.18, 0.4, accent, { pos: [0, 1.0, 0.05], outline: 0, shadow: false }));
  g.add(meshTorus(0.62, 0.05, accent, { outline: 0, pos: [0, 0.08, 0], rot: [Math.PI / 2, 0, 0] }));
  const board = makeSignGroup(sign, 2.6, 2.3);
  board.position.set(0, 3.55, 0.2);
  g.add(board);
  // little scanning bar
  g.add(meshBox(2.4 * 0.7, 0.04, 0.05, basic(0xffffff), { pos: [0, 2.25, 0.3], outline: 0, shadow: false }));
  return g;
}

// ---- crates ('C') and explosive barrels ('B') ----
export function buildCrate(theme, rnd) {
  const g = new THREE.Group();
  const color = theme.crates[Math.floor(rnd() * theme.crates.length)];
  const wcols = theme.walls;
  const dark = toon(wcols.dark), trim = toon(wcols.trim), body = toon(color), white = toon(0xf0ecff);
  const accent = basic(theme.neon[Math.floor(rnd() * theme.neon.length)]);
  const yaw = rnd() < 0.5 ? 0 : Math.PI / 2;
  const outer = new THREE.Group();
  if (theme.key === 'spire') {
    const h = 1.75;
    outer.add(meshBox(1.85, h, 1.75, dark, { pos: [0, h / 2, 0], outline: 0.05 }));
    outer.add(meshBox(1.62, h - 0.35, 1.86, white, { pos: [0, h / 2, 0], outline: 0.035 }));
    outer.add(meshBox(1.1, 0.7, 1.92, accent, { pos: [0, h * 0.62, 0], outline: 0, shadow: false }));
    outer.add(meshBox(1.94, 0.18, 1.84, trim, { pos: [0, h + 0.06, 0], outline: 0.04 }));
    outer.add(meshBox(0.42, 0.14, 0.42, trim, { pos: [0.55, h + 0.2, 0.5], outline: 0.035 }));
  } else if (theme.key === 'heaven') {
    const h = 1.55;
    outer.add(meshBox(1.9, h, 1.8, trim, { pos: [0, h / 2, 0], outline: 0.055 }));
    outer.add(meshBox(2.0, 0.24, 1.9, toon(wcols.cap), { pos: [0, h * 0.22, 0], outline: 0.04 }));
    outer.add(meshBox(2.0, 0.24, 1.9, toon(wcols.cap), { pos: [0, h * 0.8, 0], outline: 0.04 }));
    outer.add(meshBox(2.04, 0.12, 1.94, basic(0xff7a6a), { pos: [0, h * 0.5, 0], outline: 0, shadow: false }));
    outer.add(meshBox(1.94, 0.16, 1.84, trim, { pos: [0, h + 0.08, 0], outline: 0.04 }));
    outer.add(meshSphere(0.3, trim, { pos: [0, h + 0.36, 0], outline: 0.04, scale: [1.4, 0.7, 1.4] }));
  } else if (theme.key === 'bazaar') {
    const h = 1.4;
    outer.add(meshBox(1.85, h, 1.75, dark, { pos: [0, h / 2, 0], outline: 0.05 }));
    outer.add(meshBox(1.6, 0.95, 1.9, body, { pos: [0, 0.62, 0], outline: 0.035 }));
    // striped awning
    for (let i = 0; i < 4; i++) outer.add(meshBox(0.5, 0.1, 2.15, i % 2 ? white : body, { pos: [-0.75 + i * 0.5, 1.6 + (i % 2) * 0.08, 0.1], rot: [0.12, 0, 0], outline: 0.03 }));
    outer.add(meshBox(2.1, 0.12, 0.12, trim, { pos: [0, 1.48, -0.9], outline: 0.035 }));
    outer.add(meshSphere(0.2, basic(0xffd447), { pos: [0.75, 1.32, -0.95], outline: 0.03 }));
  } else {
    // cargo crate / shipping container (docks & rail)
    const h = 1.55;
    outer.add(meshBox(1.95, h, 1.85, body, { pos: [0, h / 2, 0], outline: 0.055 }));
    outer.add(meshBox(2.08, 0.2, 1.98, dark, { pos: [0, h + 0.08, 0], outline: 0.045 }));
    outer.add(meshBox(2.04, 0.16, 1.94, dark, { pos: [0, 0.1, 0], outline: 0.04 }));
    for (const sx of [-1, 1]) outer.add(meshBox(0.16, h, 0.14, dark, { pos: [sx * 0.86, h / 2, 0.93], outline: 0.03 }));
    for (let i = 0; i < 2; i++) outer.add(meshBox(0.14, 0.6, 0.16, trim, { pos: [-0.48 + i * 0.96, h + 0.22, 0], outline: 0.03 }));
    outer.add(meshBox(1.2, 0.1, 1.9, accent, { pos: [0, h * 0.58, 0.02], outline: 0, shadow: false }));
    outer.add(meshBox(0.75, 0.36, 0.06, white, { pos: [0.25, h * 0.32, 0.94], outline: 0.025 }));
  }
  outer.rotation.y = yaw;
  g.add(outer);
  return g;
}

export function buildBarrel(theme, rnd) {
  const g = new THREE.Group();
  const red = toon(0xd83a4a), dark = toon(0x23233c), yellow = basic(0xffd45c), white = toon(0xf2ede4);
  g.add(meshCyl(0.46, 0.48, 1.2, red, { pos: [0, 0.66, 0], seg: 10, outline: 0.055 }));
  for (const y of [0.24, 1.08]) g.add(meshCyl(0.5, 0.5, 0.13, dark, { pos: [0, y, 0], seg: 10, outline: 0.045 }));
  g.add(meshCyl(0.5, 0.5, 0.14, yellow, { pos: [0, 0.66, 0], seg: 10, outline: 0, shadow: false }));
  g.add(meshCyl(0.4, 0.4, 0.07, dark, { pos: [0, 1.31, 0], seg: 10, outline: 0.035 }));
  // hazard diamond
  const diamond = meshBox(0.26, 0.26, 0.05, white, { outline: 0.02, pos: [0, 0.66, 0.48], rot: [0, 0, Math.PI / 4] });
  g.add(diamond);
  g.rotation.y = rnd() * Math.PI * 2;
  return g;
}

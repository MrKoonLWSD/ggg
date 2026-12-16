// Mission data for GOTTA GET OUT.
// Levels are built from compact floor plans: solid rectangles + placed markers.
// Every marker is validated in tests/levels.test.mjs (connectivity, duplicates, pickups).

import { ARENA_LEVEL as SHARED_ARENA_LEVEL } from './shared/arena-map.js';

export const CELL = 4.2;

export function buildMap(W, H, blocks, marks) {
  const g = Array.from({ length: H }, () => Array(W).fill('.'));
  const rect = (x0, z0, x1, z1, ch = '#') => {
    for (let z = z0; z <= z1; z++) {
      for (let x = x0; x <= x1; x++) {
        if (x >= 0 && x < W && z >= 0 && z < H) g[z][x] = ch;
      }
    }
  };
  rect(0, 0, W - 1, 0);
  rect(0, H - 1, W - 1, H - 1);
  rect(0, 0, 0, H - 1);
  rect(W - 1, 0, W - 1, H - 1);
  for (const [x0, z0, x1, z1] of blocks) rect(x0, z0, x1, z1);
  for (const [ch, cells] of Object.entries(marks)) {
    for (const [x, z] of cells) {
      if (x < 0 || x >= W || z < 0 || z >= H) throw new Error(`marker ${ch} out of bounds ${x},${z}`);
      if (g[z][x] === '#') throw new Error(`marker ${ch} placed on wall at ${x},${z}`);
      if (g[z][x] !== '.') throw new Error(`marker ${ch} overlaps ${g[z][x]} at ${x},${z}`);
      g[z][x] = ch;
    }
  }
  return g.map((row) => row.join(''));
}

export function cellToWorld(x, z, W, H) {
  return { x: (x - (W - 1) / 2) * CELL, z: (z - (H - 1) / 2) * CELL };
}

export function worldToCell(x, z, W, H) {
  return { x: Math.floor(x / CELL + W / 2), z: Math.floor(z / CELL + H / 2) };
}

// ---------------------------------------------------------------------------
// THEMES — palettes, sky, lighting and music mood for each location.
// ---------------------------------------------------------------------------

export const THEMES = {
  docks: {
    key: 'docks',
    label: 'OSANAGI DOCKS',
    sky: {
      top: 0x04061c, mid: 0x131b5e, horizon: 0x7a2f96, bottom: 0x070920,
      sunColor: 0xff7fc4, sunGlow: 0xff3f98, sunDir: [-0.35, 0.28, -0.89], sunSize: 0.075,
      cloudColor: 0x3a3d94, cloudAmount: 0.62, stars: 0.9,
    },
    fog: { color: 0x17134c, near: 46, far: 150 },
    ambient: { sky: 0x7d8cff, ground: 0x24143a, intensity: 1.25 },
    sun: { color: 0xb4c8ff, intensity: 2.3, dir: [-0.35, 0.8, 0.45] },
    floor: { base: '#192550', base2: '#121a40', line: '#31488f', accent: '#ff4f9a', kind: 'docks' },
    walls: { base: 0x1e2b5e, base2: 0x17214a, dark: 0x0d1432, trim: 0x4564c2, cap: 0x2b3d82, hMin: 5.5, hMax: 9 },
    neon: [0x35f2ff, 0xff4f9a, 0xffe066, 0x8b5cff],
    crates: [0xff4f7b, 0x2fd3e6, 0xffc247, 0x7a5cff, 0x3ddc97],
    windows: [0x35f2ff, 0xff5ba8, 0xffe27a, 0x8c7bff],
    weather: { type: 'rain', count: 280, color: 0x8fc7ff, speed: 34, opacity: 0.38, wind: -3.5 },
    music: { bpm: 102, root: 41.2, mode: [0, 3, 5, 7, 10], style: 'neon' },
    enemyColor: 0xff3d7f,
    enemyDark: 0x1c1a3a,
    skyline: 0x0e1140,
    signs: [
      { text: 'OSANAGI', color: '#35f2ff', bg: '#07102b' },
      { text: 'PIER 9', color: '#ff4f9a', bg: '#180a2e' },
      { text: 'KAIJU', color: '#ffe066', bg: '#1a1022' },
      { text: '夜露', color: '#ff7ac8', bg: '#120b2d', vertical: true },
      { text: '冷凍倉庫', color: '#7af7ff', bg: '#07162b', vertical: true },
      { text: 'NOODLE 24H', color: '#ffd166', bg: '#22101f' },
    ],
    cutscene: { accent: 0xff4f9a, vehicle: 'Kingfisher' },
  },

  rail: {
    key: 'rail',
    label: 'KAGERŌ RAIL YARD',
    sky: {
      top: 0x1a0e38, mid: 0x6d2466, horizon: 0xff8a4c, bottom: 0x2a1536,
      sunColor: 0xffe6a0, sunGlow: 0xff6a3d, sunDir: [0.48, 0.17, -0.86], sunSize: 0.12,
      cloudColor: 0xd65b7c, cloudAmount: 0.68, stars: 0.2,
    },
    fog: { color: 0x93406c, near: 42, far: 148 },
    ambient: { sky: 0xffb08a, ground: 0x3c1f50, intensity: 1.25 },
    sun: { color: 0xffc78c, intensity: 2.7, dir: [0.45, 0.72, 0.35] },
    floor: { base: '#3b2849', base2: '#2d1e3b', line: '#75446a', accent: '#ffb347', kind: 'rail' },
    walls: { base: 0x3b2a5a, base2: 0x2e2148, dark: 0x1c1435, trim: 0xa34e70, cap: 0x553a76, hMin: 5, hMax: 9 },
    neon: [0xffb347, 0xff5c7a, 0x5ef2e6, 0xffe27a],
    crates: [0xff8a4c, 0x4fc3d9, 0xf25f7a, 0xffd166, 0x9b6bff],
    windows: [0xffb347, 0xff6a7a, 0x5ef2e6, 0xffe27a],
    weather: { type: 'embers', count: 110, color: 0xffb066, speed: 2.2, opacity: 0.7, wind: -1.2 },
    music: { bpm: 116, root: 43.65, mode: [0, 2, 3, 7, 10], style: 'chase' },
    enemyColor: 0xff7a3d,
    enemyDark: 0x2a1730,
    skyline: 0x35163f,
    signs: [
      { text: 'KAGERŌ', color: '#ffb347', bg: '#240f22' },
      { text: 'LINE 07', color: '#5ef2e6', bg: '#141a2b' },
      { text: '夜行列車', color: '#ff6a7a', bg: '#1d0c22', vertical: true },
      { text: 'CARGO', color: '#ffe27a', bg: '#251425' },
      { text: '終点', color: '#ffb347', bg: '#160d22', vertical: true },
    ],
    cutscene: { accent: 0xffb347, vehicle: 'Nightjar' },
  },

  spire: {
    key: 'spire',
    label: 'ZAIBATSU SPIRE',
    sky: {
      top: 0x04081a, mid: 0x0f274a, horizon: 0x226477, bottom: 0x050b17,
      sunColor: 0xfff0cc, sunGlow: 0x7af0ff, sunDir: [0.38, 0.52, -0.82], sunSize: 0.072,
      cloudColor: 0x2e6682, cloudAmount: 0.42, stars: 0.92,
    },
    fog: { color: 0x0f2c46, near: 44, far: 150 },
    ambient: { sky: 0x88dcff, ground: 0x2d1b33, intensity: 1.22 },
    sun: { color: 0xc4e6ff, intensity: 2.2, dir: [0.35, 0.8, 0.45] },
    floor: { base: '#14293f', base2: '#0e2034', line: '#2c607c', accent: '#f6c453', kind: 'spire' },
    walls: { base: 0x1b3851, base2: 0x142b41, dark: 0x0a1b2c, trim: 0xf0b44a, cap: 0x28516b, hMin: 6, hMax: 11 },
    neon: [0xffcf5c, 0xff4d6d, 0x3df2ff, 0xff8f3f],
    crates: [0xf0b44a, 0x2fd3e6, 0xff4d6d, 0x59d98c, 0x9a7bff],
    windows: [0xffcf5c, 0x3df2ff, 0xff5b6e, 0x9fe8ff],
    weather: { type: 'petals', count: 80, color: 0x9fe8ff, speed: 1.6, opacity: 0.55, wind: 1.2 },
    music: { bpm: 110, root: 46.25, mode: [0, 3, 5, 7, 10], style: 'stealth' },
    enemyColor: 0xff4d6d,
    enemyDark: 0x142333,
    skyline: 0x0a1c33,
    signs: [
      { text: 'ZAIBATSU', color: '#ffcf5c', bg: '#0a1626' },
      { text: 'SKY GARDEN', color: '#3df2ff', bg: '#0b1a2c' },
      { text: '天', color: '#ffcf5c', bg: '#140f22', vertical: true },
      { text: 'LEVEL 88', color: '#ff5b6e', bg: '#10131f' },
      { text: '未来', color: '#3df2ff', bg: '#0a1424', vertical: true },
    ],
    cutscene: { accent: 0x3df2ff, vehicle: 'Kestrel VTOL' },
  },

  bazaar: {
    key: 'bazaar',
    label: 'NEON BAZAAR',
    sky: {
      top: 0x07031a, mid: 0x280b50, horizon: 0x992264, bottom: 0x0f0520,
      sunColor: 0xff6ad5, sunGlow: 0x7a3dff, sunDir: [-0.18, 0.34, -0.92], sunSize: 0.075,
      cloudColor: 0x5a2080, cloudAmount: 0.7, stars: 0.55,
    },
    fog: { color: 0x2b0f4c, near: 35, far: 130 },
    ambient: { sky: 0xc27bff, ground: 0x1c0e36, intensity: 1.28 },
    sun: { color: 0xcaa2ff, intensity: 2.0, dir: [-0.3, 0.8, 0.4] },
    floor: { base: '#26153f', base2: '#1c0e32', line: '#5d318c', accent: '#3df2ff', kind: 'bazaar' },
    walls: { base: 0x2d174c, base2: 0x23103d, dark: 0x13082a, trim: 0x74307e, cap: 0x422166, hMin: 5.5, hMax: 9.5 },
    neon: [0xff3d9a, 0x3df2ff, 0xffd447, 0xff7a3d, 0x8bff6a],
    crates: [0xff3d7a, 0x24c9d9, 0xffbe3d, 0x7f5cff, 0x59d98c],
    windows: [0xff3d9a, 0x3df2ff, 0xffd447, 0x8bff6a],
    weather: { type: 'rain', count: 520, color: 0xc59bff, speed: 42, opacity: 0.5, wind: -2.2 },
    music: { bpm: 122, root: 38.89, mode: [0, 1, 5, 7, 10], style: 'bazaar' },
    enemyColor: 0xff3d9a,
    enemyDark: 0x21112f,
    skyline: 0x1a0a38,
    signs: [
      { text: 'NEON BAZAAR', color: '#ff3d9a', bg: '#160a26' },
      { text: 'ラーメン', color: '#ffd447', bg: '#260d18', vertical: true },
      { text: '24H', color: '#3df2ff', bg: '#0b1226' },
      { text: '薬', color: '#8bff6a', bg: '#0c1c19', vertical: true },
      { text: 'GEKKO', color: '#ff7a3d', bg: '#1d0d19' },
      { text: '電気街', color: '#3df2ff', bg: '#120b2c', vertical: true },
    ],
    cutscene: { accent: 0x3df2ff, vehicle: 'Gekko Hydrofoil' },
  },

  heaven: {
    key: 'heaven',
    label: "HEAVEN'S GATE",
    sky: {
      top: 0x231248, mid: 0x8c2c63, horizon: 0xff9a5c, bottom: 0x3a1a2e,
      sunColor: 0xfff3bc, sunGlow: 0xff7a3d, sunDir: [-0.02, 0.15, -0.98], sunSize: 0.14,
      cloudColor: 0xff7d8c, cloudAmount: 0.6, stars: 0.18,
    },
    fog: { color: 0xa34e70, near: 48, far: 165 },
    ambient: { sky: 0xffc39a, ground: 0x4a2346, intensity: 1.3 },
    sun: { color: 0xffd49a, intensity: 2.8, dir: [0.18, 0.78, 0.42] },
    floor: { base: '#e6d2cc', base2: '#d8c0be', line: '#bf8f96', accent: '#d92f48', kind: 'heaven' },
    walls: { base: 0x3d2049, base2: 0x2d1639, dark: 0x1a0c25, trim: 0xffc65c, cap: 0x5c2c58, hMin: 6, hMax: 10 },
    neon: [0xffd166, 0xff5c6c, 0x7af7ff, 0xff9e4a],
    crates: [0xffc65c, 0xff5c6c, 0xf2d6a2, 0x7af7ff, 0xb07bff],
    windows: [0xffd166, 0xff5c6c, 0x7af7ff, 0xffb27a],
    weather: { type: 'petals', count: 170, color: 0xffb7c8, speed: 2.4, opacity: 0.8, wind: -1.8 },
    music: { bpm: 128, root: 36.71, mode: [0, 2, 3, 7, 8], style: 'finale' },
    enemyColor: 0xff465c,
    enemyDark: 0x2c162f,
    skyline: 0x3d1a46,
    signs: [
      { text: "HEAVEN'S GATE", color: '#ffd166', bg: '#1c0c22' },
      { text: '昇天', color: '#ff5c6c', bg: '#1a0b1f', vertical: true },
      { text: 'ORBITAL LIFT 01', color: '#7af7ff', bg: '#15122a' },
      { text: '天の門', color: '#ffd166', bg: '#190c20', vertical: true },
      { text: 'EXTRACTION', color: '#ff9e4a', bg: '#1d1017' },
    ],
    cutscene: { accent: 0xffd166, vehicle: 'Aurora' },
  },

  arena: {
    key: 'arena',
    label: 'NEON DOJO',
    sky: {
      top: 0x04031a, mid: 0x171058, horizon: 0xff2f8e, bottom: 0x07041c,
      sunColor: 0xffe0f0, sunGlow: 0xff2f8e, sunDir: [0.2, 0.24, -0.95], sunSize: 0.09,
      cloudColor: 0x3b2d8e, cloudAmount: 0.5, stars: 0.85,
    },
    fog: { color: 0x1b1150, near: 50, far: 170 },
    ambient: { sky: 0x9d8cff, ground: 0x2a1444, intensity: 1.3 },
    sun: { color: 0xc8d0ff, intensity: 2.5, dir: [-0.25, 0.82, 0.4] },
    floor: { base: '#171b45', base2: '#101436', line: '#3650a0', accent: '#35f2ff', kind: 'docks' },
    walls: { base: 0x221a52, base2: 0x1a1440, dark: 0x0d0a26, trim: 0x35f2ff, cap: 0x35277a, hMin: 5.5, hMax: 9 },
    neon: [0x35f2ff, 0xff2f8e, 0xffd166, 0x8b5cff],
    crates: [0xff2f8e, 0x35f2ff, 0xffd166, 0x8b5cff, 0x59d98c],
    windows: [0x35f2ff, 0xff2f8e, 0xffd166, 0x9d8cff],
    weather: { type: 'petals', count: 130, color: 0x9fe8ff, speed: 1.8, opacity: 0.6, wind: -1.4 },
    music: { bpm: 136, root: 41.2, mode: [0, 2, 3, 7, 10], style: 'finale' },
    enemyColor: 0xff2f8e,
    enemyDark: 0x1a1638,
    skyline: 0x120d3e,
    signs: [
      { text: 'NEON DOJO', color: '#35f2ff', bg: '#0a0a26' },
      { text: 'ARENA 01', color: '#ff2f8e', bg: '#1a0a2a' },
      { text: '決闘', color: '#ffd166', bg: '#170d26', vertical: true },
      { text: 'SECTOR 7', color: '#9d8cff', bg: '#0d0c2c' },
      { text: 'DEATHMATCH', color: '#35f2ff', bg: '#110a24' },
    ],
    cutscene: { accent: 0x35f2ff, vehicle: 'Arena' },
  },
};

// ---------------------------------------------------------------------------
// Maps
// ---------------------------------------------------------------------------

const L1_BLOCKS = [[6, 1, 7, 6], [11, 2, 13, 5], [15, 7, 17, 10], [2, 9, 4, 11], [8, 11, 10, 13], [18, 12, 21, 15], [3, 16, 4, 18], [12, 16, 15, 18], [19, 4, 21, 5]];
const L1_MARKS = {
  P: [[2, 19]], X: [[20, 2]],
  a: [[5, 8], [10, 7], [12, 9], [9, 15], [16, 12], [6, 15], [21, 10], [16, 17], [9, 2]],
  h: [[14, 13]], d: [[11, 10], [18, 8]],
  1: [[6, 8]],
  '+': [[10, 19], [16, 3], [1, 12]], A: [[5, 12]], m: [[16, 2], [22, 10], [5, 6]], M: [[22, 16]],
  B: [[8, 9], [14, 11], [11, 17], [17, 15]],
  C: [[6, 14], [12, 8], [19, 9], [1, 14], [21, 17], [8, 4]],
  p: [[12, 10]], n: [[17, 1]],
};

const L2_BLOCKS = [[5, 2, 6, 9], [10, 3, 11, 8], [16, 2, 18, 4], [21, 5, 22, 10], [1, 9, 3, 10], [8, 11, 11, 13], [14, 12, 17, 14], [19, 15, 21, 16], [3, 14, 5, 17], [11, 17, 13, 19], [22, 16, 23, 18], [1, 3, 2, 4]];
const L2_MARKS = {
  P: [[2, 19]], X: [[13, 2]],
  a: [[8, 5], [13, 6], [15, 9], [20, 8], [7, 15], [12, 15], [20, 12], [4, 11], [16, 18], [23, 12], [9, 20]],
  h: [[16, 8], [13, 20]], d: [[12, 10], [19, 6], [8, 19]],
  1: [[4, 12]], 2: [[8, 14]],
  '+': [[1, 12], [15, 16], [6, 19], [22, 4]], A: [[9, 16]], m: [[14, 6], [18, 9], [8, 16], [17, 20], [22, 13]], M: [[23, 20]],
  B: [[7, 10], [13, 9], [15, 15], [6, 13], [20, 14], [10, 15]],
  C: [[7, 7], [14, 3], [19, 8], [7, 18], [16, 16], [20, 18], [2, 6], [12, 11]],
  p: [[13, 11], [9, 9]], n: [[12, 1], [14, 1]],
};

const L3_BLOCKS = [[1, 2, 3, 5], [6, 1, 8, 3], [15, 1, 17, 3], [21, 2, 23, 5], [4, 7, 6, 10], [18, 7, 20, 10], [10, 8, 14, 9], [1, 13, 3, 15], [21, 13, 23, 15], [8, 14, 9, 17], [15, 14, 16, 17], [11, 14, 13, 14], [5, 18, 7, 19], [17, 18, 19, 19]];
const L3_MARKS = {
  P: [[12, 19]], X: [[12, 2]],
  a: [[8, 5], [16, 5], [2, 10], [22, 10], [7, 12], [17, 12], [10, 12], [14, 12], [4, 16], [10, 16], [14, 16], [20, 16]],
  h: [[12, 6], [6, 16], [18, 16]], d: [[5, 4], [19, 4], [12, 10], [13, 15], [3, 12], [21, 12]],
  1: [[10, 19]], 2: [[14, 19]], 3: [[12, 11]],
  '+': [[11, 17], [4, 6], [20, 6], [4, 17], [20, 17], [12, 20]], A: [[3, 17], [21, 17]], m: [[7, 4], [17, 4], [2, 8], [22, 8], [10, 11], [14, 11], [12, 13]], M: [[12, 3]],
  B: [[9, 6], [15, 6], [5, 11], [19, 11], [10, 15], [14, 15], [8, 10], [16, 10]],
  C: [[4, 4], [20, 4], [7, 9], [17, 9], [6, 13], [18, 13], [11, 16], [13, 16]],
  p: [[4, 12], [8, 8], [16, 8], [20, 12], [12, 5], [12, 16]], n: [[11, 1], [13, 1]],
};

const L4_BLOCKS = [[4, 1, 5, 5], [8, 2, 10, 3], [13, 1, 14, 5], [18, 2, 20, 4], [22, 5, 23, 7], [1, 8, 3, 10], [6, 7, 8, 10], [11, 8, 12, 10], [15, 8, 17, 11], [20, 9, 22, 10], [4, 12, 6, 13], [9, 12, 10, 15], [13, 13, 15, 14], [18, 12, 19, 13], [22, 14, 23, 15], [1, 15, 2, 18], [5, 16, 7, 19], [10, 18, 12, 19], [15, 16, 17, 18], [20, 16, 21, 17]];
const L4_MARKS = {
  P: [[2, 2]], X: [[21, 19]],
  a: [[7, 5], [12, 4], [16, 5], [21, 8], [5, 11], [14, 6], [18, 6], [3, 13], [8, 14], [19, 14], [19, 11], [2, 20], [8, 20], [14, 16], [19, 18]],
  h: [[16, 12], [11, 16], [20, 20]], d: [[9, 6], [19, 7], [4, 9], [13, 11], [18, 15], [7, 14], [11, 20]],
  1: [[7, 6]], 2: [[14, 18]], 3: [[15, 15]],
  '+': [[9, 4], [1, 13], [6, 15], [12, 16], [16, 20], [22, 11]], A: [[3, 6], [21, 12], [4, 20]], m: [[12, 6], [18, 8], [4, 11], [11, 13], [12, 17], [3, 16], [10, 16], [14, 19], [20, 13]], M: [[23, 19]],
  B: [[9, 8], [14, 7], [13, 8], [19, 10], [5, 14], [11, 14], [16, 14], [8, 17], [13, 17], [17, 19]],
  C: [[6, 4], [11, 5], [17, 4], [2, 12], [8, 12], [14, 10], [20, 12], [4, 16], [10, 17], [16, 19], [19, 15]],
  p: [[5, 8], [14, 8], [18, 9], [8, 15], [15, 12], [20, 18]], n: [[3, 2], [12, 1], [17, 2], [21, 15]],
};

const L5_BLOCKS = [[1, 10, 8, 11], [16, 10, 23, 11], [3, 13, 5, 15], [19, 13, 21, 15], [8, 15, 10, 16], [14, 15, 16, 17], [1, 18, 2, 20], [22, 18, 23, 20], [6, 18, 7, 20], [17, 18, 18, 20]];
const L5_MARKS = {
  P: [[12, 20]], X: [[12, 2]],
  a: [[11, 18], [14, 18], [6, 13], [18, 13], [4, 17], [20, 17], [9, 14], [16, 14], [8, 13], [17, 12]],
  h: [[10, 12], [15, 12], [4, 16], [20, 19]], d: [[9, 17], [17, 16], [7, 14], [18, 16], [13, 13]],
  1: [[10, 19]], 2: [[14, 19]], 3: [[11, 13]],
  '+': [[9, 19], [15, 19], [3, 12], [21, 12], [6, 17], [18, 17], [12, 16]], A: [[4, 12], [20, 12], [12, 18]], m: [[11, 17], [13, 17], [7, 13], [23, 13], [5, 18], [19, 18], [12, 14]], M: [[12, 12]],
  B: [[6, 4], [18, 4], [4, 6], [20, 6], [10, 8], [14, 8], [7, 17], [17, 17]],
  C: [[9, 4], [15, 4], [7, 7], [17, 7], [5, 8], [19, 8], [11, 15], [14, 14], [12, 9]],
  p: [[5, 4], [19, 4], [2, 7], [22, 7], [12, 6], [5, 19], [19, 19], [2, 13], [22, 13]],
  n: [[4, 1], [20, 1], [11, 1], [13, 1]],
};

const W = 25, H = 22;
const map = (blocks, marks) => buildMap(W, H, blocks, marks);

// ---------------------------------------------------------------------------
// LEVELS
// ---------------------------------------------------------------------------

export const LEVELS = [
  {
    id: 'm1', num: 1, title: 'COLD OPEN', jp: '冷たい幕開け',
    location: 'OSANAGI DOCKS · PIER 9', clock: '00:42',
    theme: THEMES.docks,
    width: W, height: H, grid: map(L1_BLOCKS, L1_MARKS),
    startWeapons: ['pistol'],
    objective: 'Reach the extraction pad at Pier 9',
    extractPrompt: 'Call Kingfisher',
    briefing: `Osanagi Docks, 00:42. You're Rook — a deniable asset for the Nightjar outfit. The black box from Zaibatsu's ghost lab is in your jacket, the job is done, and all you have to do is walk to the chopper. What could possibly go wrong?`,
    intro: [
      { s: 'MIRA', t: "Rook, I've got you on the pier. Kingfisher is inbound. Try not to start a war before it lands." },
      { s: 'ROOK', t: 'No promises.' },
    ],
    triggers: [
      { at: [4, 15], r: 3.2, lines: [{ s: 'MIRA', t: 'Kurogane patrols all over the yard. Keep moving north-east. I will flag their heat signatures.' }] },
      { at: [7, 9], r: 2.8, lines: [{ s: 'ROOK', t: 'Kitsune-9 has friends. Picking up a rifle.' }] },
      { at: [12, 12], r: 3.2, lines: [{ s: 'MIRA', t: "Black box is still reading clean. Whatever's on it, Zaibatsu wants it back bad." }] },
      { at: [16, 6], r: 3.4, lines: [{ s: 'MIRA', t: 'LZ ahead. Kingfisher, you are clear to— wait. What is that?' }] },
    ],
    extraction: {
      type: 'chopper',
      zoneText: 'EXTRACTION // PIER 9',
      duration: 13.6,
      lines: [
        { t: 0.3, dur: 2.4, s: 'MIRA', text: 'Kingfisher on final approach. Pop smoke, Rook.' },
        { t: 2.5, dur: 2.0, s: 'ROOK', text: 'I see the rotors. Bring her down.' },
        { t: 4.6, dur: 1.8, s: 'MIRA', text: 'MISSILE! KINGFISHER, BREAK—!' },
        { t: 6.7, dur: 2.0, s: 'ROOK', text: '...They knew our LZ.' },
        { t: 8.8, dur: 3.2, s: 'MIRA', text: "They knew our LZ. Get off the pier. I'm rerouting you to Kagerō Rail Yard — there's a maglev that can get you out of the city." },
        { t: 12.0, dur: 1.5, s: 'ROOK', text: "Copy. I'm moving." },
      ],
    },
    results: {
      stamp: 'EXTRACTION FAILED', headline: 'KINGFISHER DOWN', code: 'LZ-01 / PIER 9 · COMPROMISED',
      text: "A gunship missile out of nowhere. Your ride home is a burning hole on Pier 9 — and someone sold your coordinates. Mira has another way out: an armored maglev waiting at Kagerō Rail Yard.",
      nextLabel: 'REROUTE → KAGERŌ RAIL YARD',
    },
  },

  {
    id: 'm2', num: 2, title: 'DEAD LINE', jp: '死線',
    location: 'KAGERŌ RAIL YARD · PLATFORM 7', clock: '02:17',
    theme: THEMES.rail,
    width: W, height: H, grid: map(L2_BLOCKS, L2_MARKS),
    startWeapons: ['pistol', 'rifle'],
    objective: 'Reach Platform 7 and board the maglev',
    extractPrompt: 'Board the maglev',
    briefing: `Kagerō Rail Yard. Mira has talked an armored maglev into making an unscheduled stop. All you have to do is cross a yard full of Zaibatsu contractors, board the train, and watch the city shrink behind you. Simple.`,
    intro: [
      { s: 'MIRA', t: "Train's holding at Platform 7, north side. You've got six minutes before Kurogane locks this yard down." },
      { s: 'ROOK', t: "Then I'll take the express." },
    ],
    triggers: [
      { at: [4, 13], r: 3.0, lines: [{ s: 'ROOK', t: 'Shotgun. Now we are talking.' }] },
      { at: [9, 14], r: 3.0, lines: [{ s: 'MIRA', t: 'Kurogane breachers ahead. Big armor, short temper. Aim for the visor.' }] },
      { at: [12, 7], r: 3.2, lines: [{ s: 'MIRA', t: 'Platform 7 is just north of you. Nightjar is already rolling in.' }] },
      { at: [14, 4], r: 2.8, lines: [{ s: 'ROOK', t: "I hear it. Don't let it leave without me." }] },
    ],
    extraction: {
      type: 'train',
      zoneText: 'EXTRACTION // PLATFORM 7',
      duration: 13.0,
      lines: [
        { t: 0.5, dur: 2.3, s: 'MIRA', text: "There she is. Armored maglev, 'Nightjar'. Get aboard!" },
        { t: 3.0, dur: 1.5, s: 'ROOK', text: 'Moving.' },
        { t: 4.8, dur: 2.6, s: 'VANTA', text: 'Nothing personal, Rook. The bounty on that box is worth more than your ride.' },
        { t: 7.6, dur: 3.2, s: 'MIRA', text: "Rail's blown! I'm sorry — I'm pulling you a new exit. Zaibatsu Spire, rooftop pad. Corporate VTOL, no questions." },
        { t: 11.0, dur: 1.8, s: 'ROOK', text: 'This is getting embarrassing.' },
      ],
    },
    results: {
      stamp: 'EXTRACTION FAILED', headline: 'DERAILED', code: 'LZ-02 / PLATFORM 7 · COMPROMISED',
      text: "A masked contractor called Vanta turned Platform 7 into a war zone and put the maglev on its side. The black box is still in your jacket. Zaibatsu Spire has a rooftop pad and a VTOL with your name on it — if you can climb that high.",
      nextLabel: 'REROUTE → ZAIBATSU SPIRE',
    },
  },

  {
    id: 'm3', num: 3, title: 'GLASSHOUSE', jp: '硝子の塔',
    location: 'ZAIBATSU SPIRE · SKY GARDEN', clock: '03:05',
    theme: THEMES.spire,
    width: W, height: H, grid: map(L3_BLOCKS, L3_MARKS),
    startWeapons: ['pistol', 'rifle', 'shotgun'],
    objective: 'Reach the rooftop pad and board the VTOL',
    extractPrompt: 'Board the VTOL',
    briefing: `The Zaibatsu Spire: eighty-eight floors of glass, money and very well-paid security. The rooftop is a sky garden, the VTOL is waiting, and the altitude is the least of your problems.`,
    intro: [
      { s: 'MIRA', t: "Rooftop pad is dead ahead. Zaibatsu's private VTOL is already spinning up." },
      { s: 'ROOK', t: 'Tell them to keep the engine warm.' },
    ],
    triggers: [
      { at: [12, 17], r: 3.0, lines: [{ s: 'MIRA', t: 'Wasp drones in the garden. They sting. Shoot first.' }] },
      { at: [12, 12], r: 3.2, lines: [{ s: 'ROOK', t: 'Rail rifle. This should punch through anything.' }] },
      { at: [12, 7], r: 3.2, lines: [{ s: 'MIRA', t: 'Two breachers holding the central walkway. Use the pillars.' }] },
      { at: [12, 5], r: 2.6, lines: [{ s: 'MIRA', t: 'Pad is just past the arch. I have eyes on the VTOL.' }] },
    ],
    extraction: {
      type: 'vtol',
      zoneText: 'EXTRACTION // ROOFTOP PAD',
      duration: 12.6,
      lines: [
        { t: 0.4, dur: 2.4, s: 'MIRA', text: "VTOL in sight. Pilot says he's got one seat with your name on it." },
        { t: 3.0, dur: 1.4, s: 'ROOK', text: 'Coming up.' },
        { t: 5.5, dur: 1.6, s: 'ROOK', text: 'Sniper! Did you get that?!' },
        { t: 7.2, dur: 3.3, s: 'MIRA', text: "No... and that shot came from inside our own network. Rook, there's a fixer in the Neon Bazaar. He owes me a favor." },
        { t: 10.7, dur: 1.6, s: 'ROOK', text: 'Favors. Great.' },
      ],
    },
    results: {
      stamp: 'EXTRACTION FAILED', headline: 'DOWNWASH', code: 'LZ-03 / ROOFTOP PAD · COMPROMISED',
      text: "One sniper round through the cockpit, and your VTOL is a very expensive bonfire on the roof. That shot was too clean for a Kurogane grunt. Mira swears she has a fixer in the Neon Bazaar with a boat and a way out.",
      nextLabel: 'REROUTE → NEON BAZAAR',
    },
  },

  {
    id: 'm4', num: 4, title: 'UNDERTOW', jp: '底流',
    location: 'NEON BAZAAR · LOCK 13', clock: '04:48',
    theme: THEMES.bazaar,
    width: W, height: H, grid: map(L4_BLOCKS, L4_MARKS),
    startWeapons: ['pistol', 'rifle', 'shotgun', 'rail'],
    objective: 'Reach Lock 13 in the canal district',
    extractPrompt: "Signal Gekko's boat",
    briefing: `The Neon Bazaar never sleeps. Rain, noodles, counterfeit cyberware and — somewhere under the lanterns — a fixer named Gekko with a hydrofoil and a way out of the city. Keep the black box dry.`,
    intro: [
      { s: 'MIRA', t: "Gekko's boat is waiting at Lock 13, south-east end of the market. He's a crook, but he's a crook who owes me." },
      { s: 'ROOK', t: 'You keep strange friends, Mira.' },
    ],
    triggers: [
      { at: [5, 6], r: 3.0, lines: [{ s: 'MIRA', t: 'Market district is crawling with Kurogane. Watch the lanterns — they mark the choke points.' }] },
      { at: [12, 7], r: 3.2, lines: [{ s: 'MIRA', t: 'You are halfway. Gekko says the lock gates are opening on his signal.' }] },
      { at: [14, 12], r: 3.0, lines: [{ s: 'ROOK', t: 'Why do I feel like I am walking into a trap?' }] },
      { at: [18, 16], r: 3.0, lines: [{ s: 'MIRA', t: 'Because you are paranoid. Now hurry — the rain is getting into my equipment.' }] },
    ],
    extraction: {
      type: 'boat',
      zoneText: 'EXTRACTION // LOCK 13',
      duration: 15.6,
      lines: [
        { t: 0.4, dur: 2.6, s: 'GEKKO', text: "There he is! The famous Rook. Get aboard, get aboard — before I change my mind about the price." },
        { t: 3.3, dur: 1.7, s: 'ROOK', text: "Pleasure's all mine." },
        { t: 5.2, dur: 2.0, s: 'GEKKO', text: 'Ah. That would be the other buyer.' },
        { t: 7.8, dur: 2.3, s: 'MIRA', text: "Hello, Rook. You've been very persistent." },
        { t: 10.2, dur: 3.0, s: 'MIRA', text: "Mira's not home right now. I've been three steps ahead since the docks. You're carrying my property." },
        { t: 13.2, dur: 2.2, s: 'ROOK', text: "Then come take it. I'll be at Heaven's Gate." },
      ],
    },
    results: {
      stamp: 'EXTRACTION FAILED', headline: 'SUNK COST', code: 'LZ-04 / LOCK 13 · COMPROMISED',
      text: "The hydrofoil goes up, Lock 13 floods the wrong way, and the voice on your comms isn't Mira anymore. Someone has been selling your extraction points all night. They want the black box at Heaven's Gate by dawn. Fine. You've got a delivery to make — and this time you're choosing the exit.",
      nextLabel: "REROUTE → HEAVEN'S GATE",
    },
  },

  {
    id: 'm5', num: 5, title: "HEAVEN'S GATE", jp: '天の門',
    location: "HEAVEN'S GATE · ORBITAL LIFT", clock: '05:52',
    theme: THEMES.heaven,
    width: W, height: H, grid: map(L5_BLOCKS, L5_MARKS),
    startWeapons: ['pistol', 'rifle', 'shotgun', 'rail'],
    objective: "Reach the extraction pad at the top of Heaven's Gate",
    extractPrompt: 'Signal the dropship',
    briefing: `Dawn. The orbital lift at Heaven's Gate. The voice that used to be Mira promised you a real extraction this time. You've heard that before. Bring plenty of ammunition.`,
    intro: [
      { s: 'MIRA', t: "Welcome to Heaven's Gate, Rook. Your dropship is on final approach. Do try to survive the landing." },
      { s: 'ROOK', t: "I've had worse customer service." },
    ],
    triggers: [
      { at: [12, 17], r: 3.0, lines: [{ s: 'ROOK', t: 'Breachers on the stairwell. They brought the whole payroll.' }] },
      { at: [12, 12], r: 3.0, lines: [{ s: 'MIRA', t: 'You are almost at the gate. The dropship is descending.' }] },
      { at: [12, 8], r: 3.0, lines: [{ s: 'ROOK', t: 'No more running. Let us finish this.' }] },
    ],
    extraction: {
      type: 'boss',
      zoneText: 'EXTRACTION // HEAVEN’S GATE',
      duration: 11.4,
      lines: [
        { t: 0.5, dur: 2.2, s: 'MIRA', text: "Dropship on approach. See? I can still keep a promise." },
        { t: 3.2, dur: 2.2, s: 'WARDEN', text: "I am WARDEN. I'm told you're hard to kill." },
        { t: 5.5, dur: 1.8, s: 'ROOK', text: "You could've just left the ramp down." },
        { t: 7.3, dur: 2.0, s: 'MIRA', text: 'Kill him, WARDEN. And do bring the box back in one piece.' },
        { t: 9.3, dur: 1.8, s: 'ROOK', text: 'Nothing personal.' },
      ],
    },
    boss: {
      name: 'WARDEN',
      title: 'ZAIBATSU HEAVY ASSET // "THE GATEKEEPER"',
      spawn: [12, 4],
      supplies: [
        { threshold: 0.82, type: 'ammo', at: [7, 5] },
        { threshold: 0.82, type: 'ammo', at: [17, 5] },
        { threshold: 0.58, type: 'med', at: [12, 8] },
        { threshold: 0.58, type: 'ammo', at: [9, 3] },
        { threshold: 0.32, type: 'armor', at: [5, 7] },
        { threshold: 0.32, type: 'ammo', at: [19, 7] },
        { threshold: 0.32, type: 'med', at: [15, 8] },
      ],
      barks: [
        { h: 0.8, s: 'WARDEN', text: "You're only delaying the invoice." },
        { h: 0.56, s: 'WARDEN', text: 'Reinforcements. Crush him.' },
        { h: 0.3, s: 'WARDEN', text: 'ENOUGH!' },
      ],
    },
    extractionEnd: {
      duration: 10.4,
      lines: [
        { t: 0.8, dur: 2.3, s: 'MIRA', text: 'No — no, no, no! Rook, listen, the contract — the money — we can renegotiate!' },
        { t: 3.3, dur: 2.0, s: 'ROOK', text: "Keep the money, Mira. I'm keeping the box." },
        { t: 5.6, dur: 2.1, s: 'ROOK', text: "Extraction's changed. I'm taking myself out." },
        { t: 7.8, dur: 1.8, s: 'MIRA', text: '...Rook? ROOK!' },
      ],
    },
    results: {
      stamp: 'EXTRACTION COMPLETE', headline: 'OUT.', code: 'LZ-05 / HEAVEN’S GATE · SELF-EXTRACTED',
      text: "The Aurora climbs through the sunrise with a stolen dossier, a dead mercenary's dropship and no handler on the line. The black box holds every name Mira ever sold — starting with yours. Somewhere below, a tower burns. You don't look back.",
      ending: true,
    },
  },
];

// ---------------------------------------------------------------------------
// ARENA — multiplayer deathmatch map, defined in shared/arena-map.js so the
// authoritative server and the browser client use the exact same layout.
// ---------------------------------------------------------------------------
export const ARENA_LEVEL = SHARED_ARENA_LEVEL;
export const ARENA_LEVELS = {
  foundry: SHARED_ARENA_LEVEL,
  arena: SHARED_ARENA_LEVEL,
  dojo: SHARED_ARENA_LEVEL,
};

// Title vista: camera placement for each level's world, in world coordinates.
export const TITLE_CAM = { pos: [9.5, 10.5, 37], look: [-0.5, 3.6, -24] };

export function getLevel(index) {
  return LEVELS[Math.max(0, Math.min(LEVELS.length - 1, index))];
}

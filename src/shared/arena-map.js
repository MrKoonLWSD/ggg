// Arena map + pure collision/navigation helpers shared by the authoritative
// game server (Node) and the browser client (prediction + rendering).
// No THREE.js / DOM imports in this file.

// Same cell size / coordinate convention as src/levels.js, duplicated here so
// this module stays dependency-free for the Node server and browser client.
export const ARENA_CELL = 4.2;
const CELL = ARENA_CELL;
const cellToWorld = (c, r, W, H) => ({
  x: (c - (W - 1) / 2) * CELL,
  z: (r - (H - 1) / 2) * CELL,
});

export const ARENA_WIDTH = 31;
export const ARENA_HEIGHT = 25;

// 31 x 25 cell grid, 180-degree rotationally symmetric so every spawn has a
// mirror on the other side of the map. Legend:
//   #  wall            .  floor           C  crate (AABB)     B  explosive barrel
//   p  pillar          n  terminal        m  ammo box         M  ammo cache
//   +  medkit          A  armor plate     1  KITSUNE-9 rifle  2  ONI-12 shotgun
//   3  TENGU-5 rail rifle
export const ARENA_GRID = [
  '###############################',
  '#.............................#',
  '#.........###.m...............#',
  '#..#####..###....m...#####....#',
  '#..#####..###..A.....#####....#',
  '#..##.....###......C..m..##...#',
  '#.+##..m.....#####.......##.+.#',
  '#..##.B........2..C......##...#',
  '#..##.....B....C.........##...#',
  '#.........m.p.....p...m..1....#',
  '#......C##.........B..........#',
  '#.......##....C.....B##.......#',
  '#.M..C..##.....3.....##..C..M.#',
  '#.......##B.....C....##.......#',
  '#..........B.........##C......#',
  '#....1..m...p.....p.m.........#',
  '#...##.........C....B.....##..#',
  '#...##......C..2........B.##..#',
  '#.+.##.......#####.....m..##+.#',
  '#...##..m..C......###.....##..#',
  '#....#####.....A..###..#####..#',
  '#....#####...m....###..#####..#',
  '#...............m.###.........#',
  '#.............................#',
  '###############################',
];

// Spawn cells, arranged around the outer ring and mirrored across the centre.
export const ARENA_SPAWNS = [
  [3, 2], [15, 1], [27, 2], [1, 12], [29, 12], [3, 22], [15, 23], [27, 22],
];

// Seconds before a collected pickup reappears.
export const PICKUP_RESPAWN = {
  rifle: 12, shotgun: 12, rail: 20,
  med: 18, armor: 25, ammo: 15, ammoBig: 25,
};

export const BARREL_RESPAWN = 25;

// Collision radius used when a player walks over a pickup.
export const PICKUP_PICK_RADIUS = { weapon: 1.7, med: 1.4, armor: 1.4, ammo: 1.4, ammoBig: 1.4 };

const PICKUP_BY_CHAR = {
  1: { type: 'weapon', weapon: 'rifle' },
  2: { type: 'weapon', weapon: 'shotgun' },
  3: { type: 'weapon', weapon: 'rail' },
  '+': { type: 'med' },
  A: { type: 'armor' },
  m: { type: 'ammo' },
  M: { type: 'ammoBig' },
};

export const isWallChar = (ch) => ch === '#';
// '#' blocks movement. p/n/C/B are small physical obstacles and also block AI path cells.
export const isPathChar = (ch) => ch === '#' || ch === 'p' || ch === 'n' || ch === 'C' || ch === 'B';

// Build a fresh, mutable arena layout. Obstacles and pickups carry the same
// metrics the campaign's World uses so the server sim and client renderer agree.
export function createArenaLayout(level = ARENA_LEVEL) {
  const W = level.width, H = level.height;
  const grid = level.grid.map((row) => row.split(''));
  const obstacles = [];
  const pickups = [];
  for (let r = 0; r < H; r++) {
    for (let c = 0; c < W; c++) {
      const ch = grid[r][c];
      const { x, z } = cellToWorld(c, r, W, H);
      if (ch === 'C') {
        obstacles.push({ id: obstacles.length, kind: 'crate', shape: 'aabb', x, z, hx: 0.98, hz: 0.98, h: 1.8, alive: true, solid: true });
      } else if (ch === 'B') {
        obstacles.push({
          id: obstacles.length, kind: 'barrel', shape: 'circle', x, z, r: 0.56, h: 1.4,
          alive: true, solid: true, destructible: true, hp: 30, maxHp: 30, respawnAt: 0, lastHitBy: 0,
        });
      } else if (ch === 'p') {
        obstacles.push({ id: obstacles.length, kind: 'pillar', shape: 'circle', x, z, r: 0.62, h: 6.2, alive: true, solid: true });
      } else if (ch === 'n') {
        obstacles.push({ id: obstacles.length, kind: 'terminal', shape: 'circle', x, z, r: 0.72, h: 4.8, alive: true, solid: true });
      } else if (PICKUP_BY_CHAR[ch]) {
        const def = PICKUP_BY_CHAR[ch];
        const respawn = def.type === 'weapon' ? PICKUP_RESPAWN[def.weapon] : PICKUP_RESPAWN[def.type];
        pickups.push({ id: pickups.length, ...def, x, z, c, r, respawn, active: true, respawnAt: 0 });
      }
    }
  }
  const spawns = (level.spawnCells || ARENA_SPAWNS).map(([c, r], i) => {
    const p = cellToWorld(c, r, W, H);
    return { i, c, r, x: p.x, z: p.z };
  });
  return { W, H, grid, obstacles, pickups, spawns };
}

// ---------------------------------------------------------------------------
// Cell helpers
// ---------------------------------------------------------------------------
export function cellOf(col, x, z) {
  const halfW = col.W * CELL / 2, halfH = col.H * CELL / 2;
  return { c: Math.floor((x + halfW) / CELL), r: Math.floor((z + halfH) / CELL) };
}

export function cellCenter(col, c, r) {
  return cellToWorld(c, r, col.W, col.H);
}

export function isPathBlocked(col, c, r) {
  if (c < 0 || r < 0 || c >= col.W || r >= col.H) return true;
  return isPathChar(col.grid[r][c]);
}

export function nearestFreeCell(col, c, r, avoidProps = true) {
  const blocked = (cc, rr) => {
    if (cc < 0 || rr < 0 || cc >= col.W || rr >= col.H) return true;
    const ch = col.grid[rr][cc];
    if (ch === '#') return true;
    if (avoidProps && isPathChar(ch)) return true;
    return false;
  };
  if (!blocked(c, r)) return { c, r };
  for (let rad = 1; rad <= 6; rad++) {
    for (let dz = -rad; dz <= rad; dz++) {
      for (let dx = -rad; dx <= rad; dx++) {
        if (Math.max(Math.abs(dx), Math.abs(dz)) !== rad) continue;
        if (!blocked(c + dx, r + dz)) return { c: c + dx, r: r + dz };
      }
    }
  }
  return { c: Math.floor(col.W / 2), r: Math.floor(col.H / 2) };
}

// ---------------------------------------------------------------------------
// Circle vs walls / obstacles (identical semantics to campaign World)
// ---------------------------------------------------------------------------
export function collidesCircle(col, x, z, rad, ignoreObstacles = false) {
  const { W, H, grid } = col;
  const halfW = W * CELL / 2, halfH = H * CELL / 2;
  const c0 = Math.floor((x - rad + halfW) / CELL), c1 = Math.floor((x + rad + halfW) / CELL);
  const r0 = Math.floor((z - rad + halfH) / CELL), r1 = Math.floor((z + rad + halfH) / CELL);
  for (let r = r0; r <= r1; r++) {
    for (let c = c0; c <= c1; c++) {
      if (c < 0 || r < 0 || c >= W || r >= H || grid[r][c] === '#') {
        const cx = (c - (W - 1) / 2) * CELL, cz = (r - (H - 1) / 2) * CELL;
        const qx = Math.max(cx - CELL / 2, Math.min(x, cx + CELL / 2));
        const qz = Math.max(cz - CELL / 2, Math.min(z, cz + CELL / 2));
        const dx = x - qx, dz = z - qz;
        if (dx * dx + dz * dz < rad * rad) return true;
      }
    }
  }
  if (ignoreObstacles) return false;
  for (const ob of col.obstacles) {
    if (!ob.alive) continue;
    if (ob.shape === 'circle') {
      const dx = x - ob.x, dz = z - ob.z, rr = rad + ob.r;
      if (dx * dx + dz * dz < rr * rr) return true;
    } else {
      const qx = Math.max(ob.x - ob.hx, Math.min(x, ob.x + ob.hx));
      const qz = Math.max(ob.z - ob.hz, Math.min(z, ob.z + ob.hz));
      const dx = x - qx, dz = z - qz;
      if (dx * dx + dz * dz < rad * rad) return true;
    }
  }
  return false;
}

// Axis-separated sliding movement. mutates pos = {x, z}. Returns true if moved.
export function moveCircle(col, pos, dx, dz, rad) {
  const dist = Math.hypot(dx, dz);
  if (dist < 1e-7) return false;
  const steps = Math.max(1, Math.min(6, Math.ceil(dist / 0.28)));
  const sx = dx / steps, sz = dz / steps;
  let moved = false;
  for (let i = 0; i < steps; i++) {
    if (!collidesCircle(col, pos.x + sx, pos.z, rad)) { pos.x += sx; moved = true; }
    if (!collidesCircle(col, pos.x, pos.z + sz, rad)) { pos.z += sz; moved = true; }
  }
  return moved;
}

// ---------------------------------------------------------------------------
// Ray casting
// ---------------------------------------------------------------------------
// Distance along the (dx,dz) ray until the first wall cell. maxDist if none.
export function raycastWalls2D(col, ox, oz, dx, dz, maxDist) {
  const s = Math.hypot(dx, dz);
  if (s < 1e-6) return maxDist;
  const nx = dx / s, nz = dz / s;
  const { W, H, grid } = col;
  const halfW = W * CELL / 2, halfH = H * CELL / 2;
  const px = ox + halfW, pz = oz + halfH;
  let cx = Math.floor(px / CELL), cz = Math.floor(pz / CELL);
  if (cx < 0 || cz < 0 || cx >= W || cz >= H) return 0;
  const stepX = nx >= 0 ? 1 : -1, stepZ = nz >= 0 ? 1 : -1;
  let tMaxX = Number.POSITIVE_INFINITY, tMaxZ = Number.POSITIVE_INFINITY;
  if (Math.abs(nx) > 1e-8) tMaxX = (nx > 0 ? (cx + 1) * CELL - px : px - cx * CELL) / Math.abs(nx);
  if (Math.abs(nz) > 1e-8) tMaxZ = (nz > 0 ? (cz + 1) * CELL - pz : pz - cz * CELL) / Math.abs(nz);
  const tDeltaX = Math.abs(nx) > 1e-8 ? CELL / Math.abs(nx) : Number.POSITIVE_INFINITY;
  const tDeltaZ = Math.abs(nz) > 1e-8 ? CELL / Math.abs(nz) : Number.POSITIVE_INFINITY;
  let u = 0;
  const maxU = maxDist * s;
  for (let i = 0; i < 400; i++) {
    if (tMaxX < tMaxZ) { u = tMaxX; cx += stepX; tMaxX += tDeltaX; }
    else { u = tMaxZ; cz += stepZ; tMaxZ += tDeltaZ; }
    if (cx < 0 || cz < 0 || cx >= W || cz >= H) return Math.min(maxDist, u / s);
    if (grid[cz][cx] === '#') return Math.min(maxDist, u / s);
    if (u > maxU) break;
  }
  return maxDist;
}

// 2D raycast against walls + live obstacles. Returns { dist, kind, obstacle }.
export function raycastWorld2D(col, ox, oz, dx, dz, maxDist, opts = {}) {
  const wallDist = raycastWalls2D(col, ox, oz, dx, dz, maxDist);
  let bestDist = wallDist;
  let bestKind = wallDist < maxDist - 1e-4 ? 'wall' : 'none';
  let bestOb = null;
  for (const ob of col.obstacles) {
    if (!ob.alive) continue;
    if (opts.ignoreBarrels && ob.kind === 'barrel') continue;
    if (opts.ignoreObstacle === ob) continue;
    if (ob.shape === 'circle') {
      const a = dx * dx + dz * dz;
      if (a < 1e-8) continue;
      const fx = ox - ob.x, fz = oz - ob.z;
      const b = 2 * (fx * dx + fz * dz);
      const c = fx * fx + fz * fz - ob.r * ob.r;
      if (c < 0) continue; // origin inside obstacle (e.g. touching a pillar)
      const disc = b * b - 4 * a * c;
      if (disc < 0) continue;
      const t = (-b - Math.sqrt(disc)) / (2 * a);
      if (t > 0.05 && t < bestDist) { bestDist = t; bestKind = ob.kind; bestOb = ob; }
    } else {
      let tmin = 0.05, tmax = bestDist;
      let hit = true;
      for (const [o, d, center, half] of [[ox, dx, ob.x, ob.hx], [oz, dz, ob.z, ob.hz]]) {
        const min = center - half, max = center + half;
        if (Math.abs(d) < 1e-8) { if (o < min || o > max) { hit = false; break; } }
        else {
          let t1 = (min - o) / d, t2 = (max - o) / d;
          if (t1 > t2) { const tmp = t1; t1 = t2; t2 = tmp; }
          tmin = Math.max(tmin, t1); tmax = Math.min(tmax, t2);
          if (tmin > tmax) { hit = false; break; }
        }
      }
      if (hit && tmin > 0.05 && tmin < bestDist) { bestDist = tmin; bestKind = ob.kind; bestOb = ob; }
    }
  }
  return { dist: bestDist, kind: bestKind, obstacle: bestOb };
}

// Line of sight between two points at (implicitly) eye height.
export function hasLineOfSight(col, ax, az, bx, bz, opts = {}) {
  const dx = bx - ax, dz = bz - az;
  const dist = Math.hypot(dx, dz);
  if (dist < 0.2) return true;
  const nx = dx / dist, nz = dz / dist;
  const hit = raycastWorld2D(col, ax, az, nx, nz, dist - 0.3, opts);
  return hit.kind === 'none' || hit.dist >= dist - 0.35;
}

// ---------------------------------------------------------------------------
// A* over grid cells (same cost model as the campaign's World.findPath).
// Returns world-space waypoints [{ x, z, c, r }, ...] excluding the start cell.
// ---------------------------------------------------------------------------
export function findPath(col, sc, sr, gc, gr, opts = {}) {
  const { W, H } = col;
  const avoid = opts.avoidProps !== false;
  const goal = nearestFreeCell(col, gc, gr, avoid);
  if (isPathBlocked(col, sc, sr) && avoid) {
    const s = nearestFreeCell(col, sc, sr, true);
    sc = s.c; sr = s.r;
  }
  gc = goal.c; gr = goal.r;
  if (sc === gc && sr === gr) return [];
  const key = (c, r) => r * W + c;
  const gScore = new Float32Array(W * H).fill(Infinity);
  const fScore = new Float32Array(W * H).fill(Infinity);
  const came = new Int32Array(W * H).fill(-1);
  const closed = new Uint8Array(W * H);
  const open = [];
  const startK = key(sc, sr), goalK = key(gc, gr);
  gScore[startK] = 0; fScore[startK] = Math.abs(gc - sc) + Math.abs(gr - sr);
  open.push(startK);
  const dirs = [[1, 0], [-1, 0], [0, 1], [0, -1]];
  let found = false;
  let guard = 0;
  while (open.length && guard++ < 6000) {
    let bi = 0;
    for (let i = 1; i < open.length; i++) if (fScore[open[i]] < fScore[open[bi]]) bi = i;
    const cur = open[bi];
    open[bi] = open[open.length - 1]; open.pop();
    if (cur === goalK) { found = true; break; }
    if (closed[cur]) continue;
    closed[cur] = 1;
    const cc = cur % W, cr = (cur / W) | 0;
    for (const [dc, dr] of dirs) {
      const nc = cc + dc, nr = cr + dr;
      if (avoid ? isPathBlocked(col, nc, nr) : (nc < 0 || nr < 0 || nc >= W || nr >= H || col.grid[nr][nc] === '#')) continue;
      const nk = key(nc, nr);
      if (closed[nk]) continue;
      const tentative = gScore[cur] + 1;
      if (tentative < gScore[nk]) {
        came[nk] = cur;
        gScore[nk] = tentative;
        fScore[nk] = tentative + Math.abs(gc - nc) + Math.abs(gr - nr);
        open.push(nk);
      }
    }
  }
  if (!found) return [];
  const path = [];
  let cur = goalK;
  while (cur !== startK && cur !== -1) {
    const c = cur % W, r = (cur / W) | 0;
    path.push({ x: (c - (W - 1) / 2) * CELL, z: (r - (H - 1) / 2) * CELL, c, r });
    cur = came[cur];
  }
  path.reverse();
  return path;
}

// ---------------------------------------------------------------------------
// Rendering data for the arena client (consumed by the campaign World builder).
// ---------------------------------------------------------------------------
export const ARENA_THEME = {
  key: 'arena',
  label: 'NEON FOUNDRY · ARENA 09',
  sky: {
    top: 0x030d1a, mid: 0x0b2a44, horizon: 0x2bb7b0, bottom: 0x040b16,
    sunColor: 0xd9fff2, sunGlow: 0xff4f9a, sunDir: [0.32, 0.2, -0.92], sunSize: 0.09,
    cloudColor: 0x1d506b, cloudAmount: 0.55, stars: 0.72,
  },
  fog: { color: 0x0a2238, near: 46, far: 158 },
  ambient: { sky: 0x7fe8ff, ground: 0x1a1e3a, intensity: 1.28 },
  sun: { color: 0xbfe8ff, intensity: 2.35, dir: [0.3, 0.85, 0.4] },
  floor: { base: '#0f2a3c', base2: '#0a1e2e', line: '#2a6a82', accent: '#ffb347', kind: 'docks' },
  walls: { base: 0x16384e, base2: 0x102a3c, dark: 0x081826, trim: 0x35c8d8, cap: 0x1f4d66, hMin: 5.5, hMax: 9 },
  neon: [0x35f2ff, 0xffb347, 0xff4f9a, 0xa07bff],
  crates: [0xffb347, 0x35d6e8, 0xff5f8a, 0x9b6bff, 0x5ef2a0],
  windows: [0x35f2ff, 0xffd166, 0xff6a9a, 0x8f7bff],
  weather: { type: 'rain', count: 300, color: 0x93c8ff, speed: 32, opacity: 0.34, wind: -2.2 },
  music: { bpm: 126, root: 41.2, mode: [0, 3, 5, 7, 10], style: 'neon' },
  enemyColor: 0xff5f8a,
  enemyDark: 0x14243a,
  skyline: 0x0a1c2e,
  signs: [
    { text: 'ARENA 09', color: '#35f2ff', bg: '#06182a' },
    { text: 'DEATHMATCH', color: '#ffb347', bg: '#1d1024' },
    { text: '夜戦', color: '#ff6a9a', bg: '#120b2d', vertical: true },
    { text: 'KAIJU', color: '#ffe066', bg: '#0c1b2e' },
    { text: 'NO MERCY', color: '#a07bff', bg: '#0a1226' },
    { text: '再起', color: '#5ef2a0', bg: '#081e1c', vertical: true },
  ],
  cutscene: { accent: 0x35f2ff, vehicle: 'Arena' },
};

export const ARENA_LEVEL = {
  id: 'arena', num: 9, title: 'NEON FOUNDRY', jp: 'ネオン鋳造所',
  location: 'NEON FOUNDRY · ARENA 09', clock: '03:33',
  theme: ARENA_THEME,
  width: ARENA_WIDTH, height: ARENA_HEIGHT, grid: ARENA_GRID,
  spawnCells: ARENA_SPAWNS,
  arena: true,
};

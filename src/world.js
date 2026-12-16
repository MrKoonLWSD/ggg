import * as THREE from 'three';
import { CELL, cellToWorld, worldToCell } from './levels.js';
import { toon, basic, OUTLINE_MAT, getGradientMap } from './gfx.js';
import { makeFloorTexture, createSky, buildSkyline, createWeather, makeRng } from './worldart.js';
import { buildWalls, addWallSigns, buildPillar, buildTerminal, buildCrate, buildBarrel } from './worldprops.js';
import { buildTorii, buildExtractionPad, buildLanternStrings, buildHoloPanels, addAccentLights } from './worlddecor.js';

const isWallChar = (ch) => ch === '#';
// '#' blocks movement. p/n/C/B are small physical obstacles and also block AI path cells.
const isPathChar = (ch) => ch === '#' || ch === 'p' || ch === 'n' || ch === 'C' || ch === 'B';

export class World {
  constructor(scene, level, opts = {}) {
    this.scene = scene;
    this.level = level;
    this.theme = level.theme;
    this.W = level.width;
    this.H = level.height;
    this.grid = level.grid.map((row) => row.split(''));
    this.rnd = makeRng(level.num * 7919 + 101);
    this.root = new THREE.Group();
    this.root.name = 'world';
    scene.add(this.root);
    this.obstacles = [];
    this.enemySpawns = [];
    this.pickupSpawns = [];
    this.openCells = [];
    this.decorUpdaters = [];
    this.time = 0;
    this.playerStart = { x: 0, z: 0 };
    this.extractionPos = { x: 0, z: 0 };
    this.extractionCell = { c: 0, r: 0 };

    this._parseCells();

    // ---- environment -------------------------------------------------------
    this.sky = createSky(this.theme);
    this.root.add(this.sky.mesh);
    scene.background = new THREE.Color(this.theme.sky.bottom);
    scene.fog = new THREE.Fog(this.theme.fog.color, this.theme.fog.near, this.theme.fog.far);

    this.hemi = new THREE.HemisphereLight(this.theme.ambient.sky, this.theme.ambient.ground, this.theme.ambient.intensity);
    scene.add(this.hemi);
    this.sun = new THREE.DirectionalLight(this.theme.sun.color, this.theme.sun.intensity);
    this.sun.position.set(this.theme.sun.dir[0] * 70, this.theme.sun.dir[1] * 70, this.theme.sun.dir[2] * 70);
    this.sun.target.position.set(0, 0, 0);
    this.sun.castShadow = true;
    this.sun.shadow.mapSize.set(1024, 1024);
    this.sun.shadow.camera.left = -56; this.sun.shadow.camera.right = 56;
    this.sun.shadow.camera.top = 56; this.sun.shadow.camera.bottom = -56;
    this.sun.shadow.camera.near = 10; this.sun.shadow.camera.far = 190;
    this.sun.shadow.bias = -0.0006;
    this.sun.shadow.normalBias = 0.04;
    scene.add(this.sun);
    scene.add(this.sun.target);

    this._buildFloor();
    this._buildWalls();
    this._buildProps();
    this._buildDecor();
    if (!opts.arena) this._buildExtraction();

    if (!opts.titleOnly) {
      addWallSigns(this.root, this, this.rnd);
    }
    addAccentLights(this.root, this.theme, this, this.rnd);
    const skyline = buildSkyline(this.theme, makeRng(level.num * 131 + 7));
    this.root.add(skyline);
    this.weather = createWeather(this.theme, this.W, this.H);
    this.root.add(this.weather.points);
    if (!opts.titleOnly) this._buildWeatherQuirks();
  }

  // -------------------------------------------------------------------------
  _parseCells() {
    const { grid, W, H } = this;
    const weaponFor = { 1: 'rifle', 2: 'shotgun', 3: 'rail' };
    const enemyFor = { a: 'grunt', h: 'breacher', d: 'drone' };
    for (let r = 0; r < H; r++) {
      for (let c = 0; c < W; c++) {
        const ch = grid[r][c];
        if (isWallChar(ch)) continue;
        const { x, z } = cellToWorld(c, r, W, H);
        this.openCells.push({ c, r, x, z });
        if (ch === 'P') this.playerStart = { x, z, c, r };
        else if (ch === 'X') { this.extractionPos = { x, z, c, r }; this.extractionCell = { c, r }; }
        else if (enemyFor[ch]) this.enemySpawns.push({ type: enemyFor[ch], x, z, c, r });
        else if (weaponFor[ch]) this.pickupSpawns.push({ type: 'weapon', weapon: weaponFor[ch], x, z, c, r });
        else if (ch === '+') this.pickupSpawns.push({ type: 'med', x, z, c, r });
        else if (ch === 'A') this.pickupSpawns.push({ type: 'armor', x, z, c, r });
        else if (ch === 'm') this.pickupSpawns.push({ type: 'ammo', x, z, c, r });
        else if (ch === 'M') this.pickupSpawns.push({ type: 'ammoBig', x, z, c, r });
        else if (ch === 'C') this._addObstacle({ kind: 'crate', shape: 'aabb', x, z, hx: 0.98, hz: 0.98, h: 1.8, alive: true });
        else if (ch === 'B') this._addObstacle({ kind: 'barrel', shape: 'circle', x, z, r: 0.56, h: 1.4, alive: true, hp: 30, maxHp: 30, destructible: true });
        else if (ch === 'p') this._addObstacle({ kind: 'pillar', shape: 'circle', x, z, r: 0.62, h: 6.2, alive: true, solid: true });
        else if (ch === 'n') this._addObstacle({ kind: 'terminal', shape: 'circle', x, z, r: 0.72, h: 4.8, alive: true, solid: true });
      }
    }
  }

  _addObstacle(ob) {
    ob.id = this.obstacles.length;
    this.obstacles.push(ob);
    return ob;
  }

  cellCenter(c, r) { return cellToWorld(c, r, this.W, this.H); }

  _buildFloor() {
    const { theme, W, H } = this;
    const maxAniso = this.scene.userData.maxAniso ?? 4;
    this.floorTex = makeFloorTexture(theme, W, H, maxAniso);
    const mat = new THREE.MeshToonMaterial({ map: this.floorTex, gradientMap: getGradientMap(), color: 0xffffff });
    const mesh = new THREE.Mesh(new THREE.PlaneGeometry(W * CELL, H * CELL), mat);
    mesh.rotation.x = -Math.PI / 2;
    mesh.receiveShadow = true;
    this.root.add(mesh);
  }

  _buildWalls() {
    buildWalls(this.root, this, this.rnd);
  }

  _buildProps() {
    const { theme } = this;
    const signIdx = { n: 0 };
    for (const ob of this.obstacles) {
      let visual;
      if (ob.kind === 'crate') visual = buildCrate(theme, this.rnd);
      else if (ob.kind === 'barrel') visual = buildBarrel(theme, this.rnd);
      else if (ob.kind === 'pillar') visual = buildPillar(theme, this.rnd);
      else if (ob.kind === 'terminal') {
        const sign = theme.signs[signIdx.n % theme.signs.length]; signIdx.n++;
        // terminals are tall; take the first few signs at the extraction/start edges
        visual = buildTerminal(theme, sign, this.rnd);
      }
      if (!visual) continue;
      visual.position.set(ob.x, 0, ob.z);
      this.root.add(visual);
      ob.mesh = visual;
    }
  }

  _buildDecor() {
    const { theme, level } = this;
    if (theme.key === 'heaven') {
      // Two crimson torii frame the gate into the boss arena.
      const g1 = this.cellCenter(12, 10); const t1 = buildTorii(1.0); t1.position.set(g1.x, 0, g1.z); this.root.add(t1);
      const g2 = this.cellCenter(12, 11.55); const t2 = buildTorii(0.86); t2.position.set(g2.x, 0, g2.z); this.root.add(t2);
      // smaller torii standing before the pad wall corners
      const a = this.cellCenter(2, 2), b = this.cellCenter(22, 2);
      const ta = buildTorii(0.5); ta.position.set(a.x, 0, -CELL * (this.H - 1) / 2 + CELL * 0.62); this.root.add(ta);
      const tb = buildTorii(0.5); tb.position.set(b.x, 0, -CELL * (this.H - 1) / 2 + CELL * 0.62); this.root.add(tb);
    } else if (theme.key === 'bazaar') {
      buildLanternStrings(this.root, this, this.rnd);
    }
    const holo = buildHoloPanels(this.root, this, this.rnd);
    this.decorUpdaters.push(holo);
  }

  _buildExtraction() {
    const pad = buildExtractionPad(this.theme, this.extractionPos, 'EXTRACTION');
    this.root.add(pad.group);
    this.extractionPad = pad;
  }

  _buildWeatherQuirks() {
    // No extra geometry — weather update handles motion. Reserved for future flourishes.
  }

  // -------------------------------------------------------------------------
  // Collision & navigation
  // -------------------------------------------------------------------------
  cellOf(x, z) {
    const halfW = this.W * CELL / 2, halfH = this.H * CELL / 2;
    return { c: Math.floor((x + halfW) / CELL), r: Math.floor((z + halfH) / CELL) };
  }

  isWallCell(c, r) {
    return c < 0 || r < 0 || c >= this.W || r >= this.H || this.grid[r][c] === '#';
  }

  isPathBlocked(c, r) {
    return c < 0 || r < 0 || c >= this.W || r >= this.H || isPathChar(this.grid[r][c]);
  }

  collidesCircle(x, z, rad, ignoreObstacles = false) {
    const { W, H, grid } = this;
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
    for (const ob of this.obstacles) {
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

  // Axis-separated sliding movement. pos = {x,z}. Returns true if moved on any axis.
  moveCircle(pos, dx, dz, rad) {
    const dist = Math.hypot(dx, dz);
    if (dist < 1e-7) return false;
    const steps = Math.max(1, Math.min(6, Math.ceil(dist / 0.28)));
    const sx = dx / steps, sz = dz / steps;
    let moved = false;
    for (let i = 0; i < steps; i++) {
      if (!this.collidesCircle(pos.x + sx, pos.z, rad)) { pos.x += sx; moved = true; }
      if (!this.collidesCircle(pos.x, pos.z + sz, rad)) { pos.z += sz; moved = true; }
    }
    return moved;
  }

  nearestFreeCell(c, r, forSpawn = true) {
    const blocked = (cc, rr) => {
      if (cc < 0 || rr < 0 || cc >= this.W || rr >= this.H) return true;
      const ch = this.grid[rr][cc];
      if (ch === '#') return true;
      if (forSpawn && isPathChar(ch)) return true;
      return false;
    };
    if (!blocked(c, r)) return { c, r };
    for (let rad = 1; rad <= 5; rad++) {
      for (let dz = -rad; dz <= rad; dz++) for (let dx = -rad; dx <= rad; dx++) {
        if (Math.max(Math.abs(dx), Math.abs(dz)) !== rad) continue;
        if (!blocked(c + dx, r + dz)) return { c: c + dx, r: r + dz };
      }
    }
    return { c: 12, r: 10 };
  }

  // -------------------------------------------------------------------------
  // Ray casting (bullets, line of sight)
  // -------------------------------------------------------------------------
  raycastWalls2D(ox, oz, dx, dz, maxDist) {
    const s = Math.hypot(dx, dz);
    if (s < 1e-6) return maxDist;
    const nx = dx / s, nz = dz / s;
    const { W, H } = this;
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
      if (this.grid[cz][cx] === '#') return Math.min(maxDist, u / s);
      if (u > maxU) break;
    }
    return maxDist;
  }

  // Returns { dist, kind:'wall'|'crate'|'barrel'|'pillar'|'terminal'|'none', obstacle }
  raycast(origin, dir, maxDist, opts = {}) {
    const ox = origin.x, oz = origin.z, dx = dir.x, dz = dir.z;
    const wallDist = this.raycastWalls2D(ox, oz, dx, dz, maxDist);
    let bestDist = wallDist;
    let bestKind = wallDist < maxDist - 1e-4 ? 'wall' : 'none';
    let bestOb = null;
    for (const ob of this.obstacles) {
      if (!ob.alive) continue;
      if (opts.ignoreBarrels && ob.kind === 'barrel') continue;
      if (ob.shape === 'circle') {
        const a = dx * dx + dz * dz;
        if (a < 1e-8) continue;
        const fx = ox - ob.x, fz = oz - ob.z;
        const b = 2 * (fx * dx + fz * dz);
        const c = fx * fx + fz * fz - ob.r * ob.r;
        if (c < 0) continue; // origin inside obstacle (e.g. standing next to a pillar cell)
        const disc = b * b - 4 * a * c;
        if (disc < 0) continue;
        const t = (-b - Math.sqrt(disc)) / (2 * a);
        if (t > 0.05 && t < bestDist) { bestDist = t; bestKind = ob.kind; bestOb = ob; }
      } else {
        // 2D AABB slab test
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

  // A* over cells. p/n/C/B cells are avoided. Returns array of world-space waypoints (excluding start).
  findPath(sc, sr, gc, gr) {
    const { W, H } = this;
    const goal = this.nearestFreeCell(gc, gr, true);
    if (this.isPathBlocked(sc, sr)) {
      const s = this.nearestFreeCell(sc, sr, true);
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
    while (open.length && guard++ < 4000) {
      // pick lowest f (small maps: linear scan is fine)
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
        if (this.isPathBlocked(nc, nr)) continue;
        const nk = key(nc, nr);
        if (closed[nk]) continue;
        const tentative = gScore[cur] + 1 + (Math.abs(nc - gc) + Math.abs(nr - gr) === 0 ? 0 : 0);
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

  hasLineOfSight(ax, az, bx, bz) {
    const dx = bx - ax, dz = bz - az;
    const dist = Math.hypot(dx, dz);
    if (dist < 0.2) return true;
    const nx = dx / dist, nz = dz / dist;
    const wall = this.raycastWalls2D(ax, az, nx, nz, dist);
    if (wall < dist - 0.35) return false;
    // crates / pillars block sight, barrels too (they're cover you can shoot over in theory, but consistent here)
    const hit = this.raycast({ x: ax, y: 1.6, z: az }, { x: nx, y: 0, z: nz }, dist - 0.3, {});
    return hit.kind === 'none';
  }

  // -------------------------------------------------------------------------
  update(dt, t) {
    this.time = t;
    this.sky.update(t);
    this.weather.update(dt);
    if (this.extractionPad) this.extractionPad.update(t);
    for (const fn of this.decorUpdaters) fn(t);
  }

  dispose() {
    const { scene, root } = this;
    scene.remove(root);
    if (this.hemi) scene.remove(this.hemi);
    if (this.sun) { scene.remove(this.sun); scene.remove(this.sun.target); }
    scene.fog = null;
    const disposedMats = new Set();
    root.traverse((o) => {
      if (o.geometry) o.geometry.dispose();
      const mats = Array.isArray(o.material) ? o.material : o.material ? [o.material] : [];
      for (const m of mats) {
        if (!m || m === OUTLINE_MAT || disposedMats.has(m)) continue;
        disposedMats.add(m);
        if (m.map) m.map.dispose();
        m.dispose();
      }
    });
    if (this.floorTex) this.floorTex.dispose();
    this.decorUpdaters = [];
  }
}

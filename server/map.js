// Server-side collision / raycast / pathfinding wrapper over the shared arena
// geometry helpers. Keeps the classic ServerMap API used by ArenaRoom while
// guaranteeing the same physics as the browser client.
import {
  createArenaLayout, cellOf as sharedCellOf, nearestFreeCell,
  collidesCircle as sharedCollidesCircle, moveCircle as sharedMoveCircle,
  raycastWorld2D, hasLineOfSight as sharedHasLineOfSight, findPath as sharedFindPath,
} from '../src/shared/arena-map.js';

export class ServerMap {
  // Accepts either an arena layout from createArenaLayout() or a level object.
  constructor(levelOrLayout) {
    const isLayout = levelOrLayout && Array.isArray(levelOrLayout.grid) && Array.isArray(levelOrLayout.grid[0]);
    const layout = isLayout ? levelOrLayout : createArenaLayout(levelOrLayout);
    this.layout = layout;
    this.W = layout.W;
    this.H = layout.H;
    this.grid = layout.grid;
    this.obstacles = layout.obstacles;
    this.spawns = layout.spawns;
    this.pickupCells = layout.pickups;
    this.openCells = [];
    for (let r = 0; r < this.H; r++) {
      for (let c = 0; c < this.W; c++) {
        if (this.grid[r][c] === '#') continue;
        const { x, z } = this.cellCenter(c, r);
        this.openCells.push({ c, r, x, z });
      }
    }
  }

  cellCenter(c, r) {
    return { x: (c - (this.W - 1) / 2) * 4.2, z: (r - (this.H - 1) / 2) * 4.2 };
  }

  cellOf(x, z) {
    return sharedCellOf(this.layout, x, z);
  }

  isWall(c, r) {
    return c < 0 || r < 0 || c >= this.W || r >= this.H || this.grid[r][c] === '#';
  }

  isBlockedCell(c, r) {
    if (c < 0 || r < 0 || c >= this.W || r >= this.H) return true;
    const ch = this.grid[r][c];
    return ch === '#' || ch === 'p' || ch === 'n' || ch === 'C' || ch === 'B';
  }

  nearestOpenCell(c, r) {
    return nearestFreeCell(this.layout, c, r, true);
  }

  collidesCircle(x, z, rad) {
    return sharedCollidesCircle(this.layout, x, z, rad);
  }

  moveCircle(pos, dx, dz, rad) {
    sharedMoveCircle(this.layout, pos, dx, dz, rad);
    return pos;
  }

  raycast(ox, oz, dx, dz, maxDist) {
    const len = Math.hypot(dx, dz);
    if (len < 1e-8) return { dist: maxDist, kind: 'none', obstacle: null };
    return raycastWorld2D(this.layout, ox, oz, dx / len, dz / len, maxDist);
  }

  hasLineOfSight(ax, az, bx, bz) {
    return sharedHasLineOfSight(this.layout, ax, az, bx, bz);
  }

  findPath(sc, sr, gc, gr) {
    return sharedFindPath(this.layout, sc, sr, gc, gr);
  }
}

export function raySphere(o, d, c, r) {
  const ox = o.x - c.x, oy = o.y - c.y, oz = o.z - c.z;
  const b = ox * d.x + oy * d.y + oz * d.z;
  const cc = ox * ox + oy * oy + oz * oz - r * r;
  const disc = b * b - cc;
  if (disc < 0) return -1;
  const sq = Math.sqrt(disc);
  let t = -b - sq;
  if (t < 0.02) {
    if (cc < 0) return 0.02;
    t = -b + sq;
    if (t < 0.02) return -1;
  }
  return t;
}

import test from 'node:test';
import assert from 'node:assert/strict';
import { LEVELS, THEMES, CELL, TITLE_CAM, cellToWorld, worldToCell, buildMap, getLevel } from '../src/levels.js';

const W = 25, H = 22;
const WALKABLE = new Set(['.', 'P', 'X', 'a', 'h', 'd', '1', '2', '3', '+', 'A', 'm', 'M', 'B', 'C', 'p', 'n']);
const isWalkable = (ch) => WALKABLE.has(ch);

function flood(grid, sc, sr) {
  const seen = Array.from({ length: H }, () => Array(W).fill(false));
  const q = [[sc, sr]];
  seen[sr][sc] = true;
  let count = 1;
  while (q.length) {
    const [c, r] = q.pop();
    for (const [dc, dr] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) {
      const nc = c + dc, nr = r + dr;
      if (nc < 0 || nc >= W || nr < 0 || nr >= H) continue;
      if (seen[nr][nc] || !isWalkable(grid[nr][nc])) continue;
      seen[nr][nc] = true;
      count++;
      q.push([nc, nr]);
    }
  }
  return { seen, count };
}

function findCells(grid, ch) {
  const out = [];
  for (let r = 0; r < H; r++) for (let c = 0; c < W; c++) if (grid[r][c] === ch) out.push([c, r]);
  return out;
}

function countWalkable(grid) {
  let n = 0;
  for (const row of grid) for (const ch of row) if (isWalkable(ch)) n++;
  return n;
}

test('there are five missions with unique ids and titles', () => {
  assert.equal(LEVELS.length, 5);
  assert.equal(new Set(LEVELS.map((l) => l.id)).size, 5);
  assert.equal(new Set(LEVELS.map((l) => l.title)).size, 5);
});

for (const level of LEVELS) {
  test(`${level.id} (${level.title}): grid dimensions and border walls`, () => {
    assert.equal(level.width, W);
    assert.equal(level.height, H);
    assert.equal(level.grid.length, H);
    for (const row of level.grid) assert.equal(row.length, W);
    for (let c = 0; c < W; c++) {
      assert.equal(level.grid[0][c], '#', `top border at ${c}`);
      assert.equal(level.grid[H - 1][c], '#', `bottom border at ${c}`);
    }
    for (let r = 0; r < H; r++) {
      assert.equal(level.grid[r][0], '#', `left border at ${r}`);
      assert.equal(level.grid[r][W - 1], '#', `right border at ${r}`);
    }
  });

  test(`${level.id}: exactly one start and one extraction, both reachable`, () => {
    const starts = findCells(level.grid, 'P');
    const exits = findCells(level.grid, 'X');
    assert.equal(starts.length, 1, 'one player start');
    assert.equal(exits.length, 1, 'one extraction pad');

    const { seen, count } = flood(level.grid, starts[0][0], starts[0][1]);
    const [ex, er] = exits[0];
    assert.ok(seen[er][ex], 'extraction reachable from start');
    assert.equal(count, countWalkable(level.grid), 'every walkable cell connected to start');

    const sp = cellToWorld(starts[0][0], starts[0][1], W, H);
    const xp = cellToWorld(ex, er, W, H);
    const dist = Math.hypot(sp.x - xp.x, sp.z - xp.z);
    assert.ok(dist > CELL * 10, `extraction should be a real trek (got ${dist.toFixed(1)})`);
  });

  test(`${level.id}: cellToWorld/worldToCell round trip`, () => {
    for (const [c, r] of [[0, 0], [12, 11], [24, 21], [3, 17]]) {
      const w = cellToWorld(c, r, W, H);
      const back = worldToCell(w.x, w.z, W, H);
      assert.deepEqual(back, { x: c, z: r });
    }
  });

  test(`${level.id}: enemies, pickups and weapon/ammo requirements`, () => {
    const count = (ch) => findCells(level.grid, ch).length;
    const enemies = count('a') + count('h') + count('d');
    assert.ok(enemies >= 8, `needs enemies (${enemies})`);
    assert.ok(count('a') >= 4, 'has grunts');
    assert.ok(count('h') >= 1, 'has a breacher');
    assert.ok(count('d') >= 1, 'has a drone');
    const ammo = count('m') + count('M');
    assert.ok(ammo >= 3, `needs ammo pickups (${ammo})`);
    assert.ok(count('m') >= 2, 'has small ammo boxes');
    assert.ok(count('M') >= 1, 'has an ammo cache');
    assert.ok(count('+') >= 2, 'has medkits');
    assert.ok(count('A') >= 1, 'has armor');
    const barrels = count('B');
    assert.ok(barrels >= 3, `has explosive barrels (${barrels})`);
    // weapon pickups
    const w1 = count('1') + count('2') + count('3');
    assert.ok(w1 >= 1, 'has at least one weapon pickup');
    // extraction and start cannot overlap pickups/enemies (guaranteed by buildMap, re-checked here)
    assert.equal(count('P'), 1);
    assert.equal(count('X'), 1);
  });

  test(`${level.id}: triggers reference open cells with dialogue`, () => {
    assert.ok(Array.isArray(level.triggers) && level.triggers.length >= 3);
    for (const t of level.triggers) {
      const [c, r] = t.at;
      assert.ok(c >= 0 && c < W && r >= 0 && r < H);
      assert.ok(isWalkable(level.grid[r][c]), `trigger cell ${c},${r} is open`);
      assert.ok(t.r > 0, 'trigger radius');
      assert.ok(Array.isArray(t.lines) && t.lines.length > 0);
      for (const l of t.lines) {
        assert.ok(l.s && l.t && l.t.length > 4, 'trigger line has speaker and text');
      }
    }
  });

  test(`${level.id}: intro, briefing and objective copy exist`, () => {
    assert.ok(level.briefing.length > 80);
    assert.ok(level.objective.length > 10);
    assert.ok(level.extractPrompt.length > 3);
    assert.ok(Array.isArray(level.intro) && level.intro.length >= 2);
    for (const l of level.intro) assert.ok(l.s && l.t);
    assert.ok(level.location && level.clock && level.jp);
    assert.ok(THEMES[level.theme.key] === level.theme);
  });
}

test('weapon progression across missions', () => {
  assert.deepEqual(LEVELS[0].startWeapons, ['pistol']);
  assert.deepEqual(LEVELS[1].startWeapons, ['pistol', 'rifle']);
  assert.deepEqual(LEVELS[2].startWeapons, ['pistol', 'rifle', 'shotgun']);
  assert.deepEqual(LEVELS[3].startWeapons, ['pistol', 'rifle', 'shotgun', 'rail']);
  assert.deepEqual(LEVELS[4].startWeapons, ['pistol', 'rifle', 'shotgun', 'rail']);
  // each level's weapon pickups correspond to weapons that exist
  for (const level of LEVELS) {
    const expected = level.startWeapons.includes('rifle') ? ['1'] : ['1'];
    for (const ch of expected) assert.ok(findCells(level.grid, ch).length >= 1, `${level.id} pickup ${ch}`);
  }
});

test('extraction cutscenes: type sequence, durations, timed dialogue', () => {
  assert.deepEqual(LEVELS.map((l) => l.extraction.type), ['chopper', 'train', 'vtol', 'boat', 'boss']);
  for (const level of LEVELS) {
    const ex = level.extraction;
    assert.ok(ex.zoneText && ex.duration > 5 && ex.duration < 30);
    assert.ok(Array.isArray(ex.lines) && ex.lines.length >= 4);
    let last = -1;
    for (const l of ex.lines) {
      assert.equal(typeof l.text, 'string');
      assert.ok(l.text.length > 2);
      assert.ok(l.s);
      assert.ok(l.t > last, 'lines ordered in time');
      assert.ok(l.dur > 0);
      assert.ok(l.t + l.dur <= ex.duration + 0.001, `line ends before cutscene (${l.t + l.dur} <= ${ex.duration})`);
      last = l.t;
    }
  }
});

test('results screens for missions 1-4 route to the next mission', () => {
  for (let i = 0; i < 4; i++) {
    const r = LEVELS[i].results;
    assert.ok(r, `results ${i}`);
    assert.equal(r.stamp, 'EXTRACTION FAILED');
    assert.ok(r.headline && r.code && r.text.length > 60 && r.nextLabel);
    assert.ok(!r.ending);
  }
});

test('final mission: boss data, supplies and ending', () => {
  const l5 = LEVELS[4];
  assert.ok(l5.boss, 'boss definition');
  assert.equal(l5.boss.name, 'WARDEN');
  const [bc, br] = l5.boss.spawn;
  assert.ok(isWalkable(l5.grid[br][bc]), 'boss spawn on open cell');
  assert.equal(l5.boss.spawn[1], 4, 'boss spawns in the arena near the pad');

  const supplies = l5.boss.supplies;
  assert.ok(supplies.length >= 4);
  const types = new Set();
  for (const s of supplies) {
    assert.ok(s.threshold > 0 && s.threshold < 1);
    assert.ok(['ammo', 'ammoBig', 'med', 'armor'].includes(s.type));
    types.add(s.type);
    const [c, r] = s.at;
    assert.ok(isWalkable(l5.grid[r][c]), `supply cell ${c},${r} open`);
    // must not sit on an existing pickup marker
    assert.ok(!['1', '2', '3', '+', 'A', 'm', 'M', 'B', 'C', 'p', 'n', 'X', 'P'].includes(l5.grid[r][c]), `supply cell ${c},${r} clear`);
    // arena supplies should be inside the arena region (rows 4..9)
    assert.ok(r >= 3 && r <= 9, `supply ${typeLabel(s.type)} in arena row (${r})`);
  }
  assert.deepEqual([...types].sort(), ['ammo', 'armor', 'med']);
  // at least one supply drops after each phase transition
  assert.ok(supplies.some((s) => s.threshold >= 0.62 && s.threshold < 0.9));
  assert.ok(supplies.some((s) => s.threshold >= 0.32 && s.threshold < 0.62));
  assert.ok(supplies.some((s) => s.threshold <= 0.32));

  assert.ok(Array.isArray(l5.boss.barks) && l5.boss.barks.length >= 2);
  for (const b of l5.boss.barks) { assert.ok(b.h > 0 && b.h < 1); assert.ok(b.s && b.text); }

  // arena must be roomy: rows 3..9 have a decent number of open cells
  let arena = 0;
  for (let r = 3; r <= 9; r++) for (let c = 1; c < W - 1; c++) if (isWalkable(l5.grid[r][c])) arena++;
  assert.ok(arena > 50, `arena open cells (${arena})`);

  // ending payload
  const r = l5.results;
  assert.equal(r.ending, true);
  assert.equal(r.stamp, 'EXTRACTION COMPLETE');
  assert.equal(r.headline, 'OUT.');
  assert.ok(r.text.length > 60);
  const end = l5.extractionEnd;
  assert.ok(end && end.duration > 5 && end.lines.length >= 3);
  let last = -1;
  for (const l of end.lines) {
    assert.ok(typeof l.text === 'string' && l.s);
    assert.ok(l.t > last && l.dur > 0 && l.t + l.dur <= end.duration + 0.001);
    last = l.t;
  }
});

test('title camera and helpers', () => {
  assert.equal(TITLE_CAM.pos.length, 3);
  assert.equal(TITLE_CAM.look.length, 3);
  assert.equal(getLevel(0), LEVELS[0]);
  assert.equal(getLevel(99), LEVELS[4]);
  assert.equal(getLevel(-3), LEVELS[0]);
});

test('buildMap rejects invalid marker placement', () => {
  assert.throws(() => buildMap(5, 5, [], { P: [[0, 0]] }), /wall/);
  assert.throws(() => buildMap(5, 5, [], { P: [[2, 2], [2, 2]] }), /overlaps/);
  assert.throws(() => buildMap(5, 5, [], { P: [[9, 2]] }), /out of bounds/);
});

function typeLabel(t) { return t; }

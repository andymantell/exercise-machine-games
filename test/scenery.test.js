import test from 'node:test';
import assert from 'node:assert/strict';
import { existsSync, readFileSync } from 'node:fs';
import { addBuilding, addBuildings, COVERS, meshCells, unpack, WALLS } from '../src/scenery/buildings.js';
import { addLandmarks, addNearLandmarks, LANDMARKS } from '../src/scenery/landmarks.js';
import { Mesh } from '../src/scenery/mesh.js';
import { GRID, sortPaths } from '../src/scenery/paths.js';
import { addQuays, quaysOf } from '../src/scenery/quays.js';
import { carver } from '../src/scilly/carve.js';
import { addWall } from '../src/scenery/walls.js';
import { CLOSE, DETAIL, FAR, LEAST, LIGHT, NEAR, PLAIN, Squares, WIDE } from '../src/scenery/squares.js';
import { gap } from '../src/scenery/stream.js';
import { MADE } from '../src/scenery/made/index.js';
import { FEET } from '../src/scenery/made/feet.js';
import { F as DOLPHIN } from '../src/scenery/made/dolphinhouse.js';
import { ALL, LEAST_LOOKS, STEADY, gaps, looked, verdict } from '../tools/scenery/gaps.mjs';
import { roofAt, roofFaces } from '../src/scenery/roofs.js';

const file = JSON.parse(readFileSync(new URL('../public/scenery/buildings.json', import.meta.url)));
const finite = (m) => m.position.every(Number.isFinite) && m.normal.every(Number.isFinite) && m.index.every((i) => i < m.vertices);
const made = (name, year = 2026) => { const m = new Mesh(); LANDMARKS.find((l) => l.name === name).make(m, year); return m; };
const top = (m) => { let y = -1e9; for (let i = 1; i < m.position.length; i += 3) y = Math.max(y, m.position[i]); return y; };

test('every building makes sound walls and roofs', () => {
  const cells = meshCells();
  addBuildings(cells, file, 2026);
  let n = 0;
  for (const m of cells.all()) { assert.ok(finite(m)); n += m.index.length / 3; }
  assert.ok(file.buildings.length > 2400 && n > 50000, `${n} triangles`);
});

// What buildings may cost, by what is drawn at once and not by the islands' whole sum, which grows with every house made and is never drawn: docs/plans/scenery-detail.md, "Budgets".
test('buildings keep to their budgets, each one and from the worst place for a phone', () => {
  const PHONE = 1421 / (2 * Math.tan((55 * Math.PI) / 360)), seen = (size) => size * PHONE; // m: how far off `size` is a pixel, on Andy's phone
  const [toDetail, toPlain, toLight] = [seen(0.1), seen(LEAST[LIGHT]), seen(1)], LARGE = { 233546431: [5500, 47000] }, EACH = [1200, 9000]; // the Karma hotel and its garden of 1,349 plants
  const all = file.buildings.map((row) => {
    const b = unpack(row), count = (level) => { const m = new Mesh(LEAST[level]); addBuilding(m, b, level); return m.index.length / 3; };
    return { id: b.id, x: b.outline[0][0], z: b.outline[0][1], far: count(FAR), light: count(LIGHT), plain: count(PLAIN) };
  });
  for (const b of all) { const [light, plain] = LARGE[b.id] ?? EACH; assert.ok(b.light <= light && b.plain <= plain, `${b.id}: ${b.light} triangles light, ${b.plain} plain`); }
  const sum = (k) => all.reduce((n, b) => n + b[k], 0);
  assert.ok(sum('far') < 160000, `${sum('far')} far off: always there, and hand-made houses add nothing to it`);
  let worst = [0];
  for (let x = -5000; x <= 5000; x += 200) for (let z = -8000; z <= 3000; z += 200) {
    let n = 0;
    for (const b of all) { const d = Math.hypot(b.x - x, b.z - z); if (d > toDetail) n += d < toPlain ? b.plain : d < toLight ? b.light : b.far; }
    if (n > worst[0]) worst = [n, x, z];
  }
  assert.ok(worst[0] < 1000000, `${worst[0]} triangles beyond ${Math.round(toDetail)} m, all round the eye at ${worst.slice(1)}`);
});

test('roofs face up, and stand as high as they say', () => {
  for (const roof of [0, 1, 2, 3, 4]) {
    const b = { x: 5, z: -3, a: 0.4, l: 10, w: 6, roof, turn: 0, eave: 3, ridge: roof ? 6 : 3 }, m = new Mesh();
    for (const f of roofFaces(b)) m.poly(f, { color: [1, 1, 1], layer: 0 });
    for (let i = 1; i < m.normal.length; i += 3) assert.ok(m.normal[i] > 0);
    if (roof === 1 || roof === 2 || roof === 4) assert.ok(Math.abs(roofAt(b, 5, -3) - 6) < 1e-6);
  }
});

test('landmarks are where and as high as published', () => {
  for (const l of LANDMARKS) {
    const m = new Mesh(); l.make(m, 2026);
    assert.ok(finite(m) && m.index.length, l.name);
    for (let i = 0; i < m.position.length; i += 3) assert.ok(Math.hypot(m.position[i] - l.at[0], m.position[i + 2] - l.at[1]) < 75, `${l.name} strays`);
  }
  assert.ok(Math.abs(top(made('Halangy Down transmitter')) - 120.2) < 0.5);
  assert.ok(Math.abs(top(made('Bishop Rock Lighthouse')) - 51) < 1.5);
});

test('a landmark made by hand stands where its far shape does, in few triangles from further off', () => {
  const near = LANDMARKS.filter((l) => l.near); assert.ok(near.length);
  for (const l of near) for (const level of [0, 0.5, 1, 2, 3]) {
    const m = new Mesh(LEAST[level]), other = new Mesh(); addNearLandmarks(m, 2026, level, (x, z) => x === l.at[0] && z === l.at[1]); addNearLandmarks(other, 2026, level, () => false);
    const n = m.index.length / 3; assert.ok(finite(m) && !other.index.length); assert.ok(n > 20 && n <= ({ 0.5: 1200, 1: 9000 }[level] ?? Infinity), `${l.name}: ${n} triangles at level ${level}`);
    assert.ok(Math.abs(top(m) - top(made(l.name))) < 2, `${l.name} ${top(m)}`);
  }
});

test('years leave out what was not there', () => {
  assert.ok(made('Bishop Rock Lighthouse', 1970).index.length < made('Bishop Rock Lighthouse', 1980).index.length);
  const count = (year) => { const cells = meshCells(); addLandmarks(cells, year); let n = 0; for (const m of cells.all()) n += m.index.length; return n; };
  assert.ok(count(1900) < count(1920) && count(1920) < count(1975));
});

test('walls stand on the ground and hold their stones', () => {
  const { walls } = JSON.parse(readFileSync(new URL('../public/scenery/walls.json', import.meta.url)));
  for (const w of walls) {
    const m = new Mesh(); addWall(m, w);
    assert.ok(w.length % 5 === 1 && w.length > 10 && finite(m));
    for (let i = 1; i < w.length; i += 5) assert.ok(w[i + 2] > w[i + 3] && w[i + 2] - w[i + 3] < 120);
  }
});

test('stones come biggest first, above low water', () => {
  const b = readFileSync(new URL('../public/scenery/rocks.bin', import.meta.url)), d = new Int16Array(b.buffer, b.byteOffset, b.length / 2);
  assert.equal(d.length % 5, 0);
  for (let i = 0; i < d.length; i += 5) assert.ok(d[i + 2] > -15 && d[i + 3] >= 2 && d[i + 4] >= 3 && d[i + 4] <= 45);
  assert.ok(d[3] * d[4] > d[d.length - 2] * d[d.length - 1]);
});

test('what was not on the map of 1906 is left out before it', () => {
  const stood = (year) => { const cells = meshCells(); addBuildings(cells, file, year); let n = 0; for (const m of cells.all()) n += m.index.length; return n; };
  assert.ok(stood(1900) < stood(1950) * 0.8);
  assert.ok(file.buildings.every((b) => b[7] in WALLS && b[8] in COVERS), 'every wall and roof has a look');
});

test('quays stand, reach the Scillonian, and take the place of the land', async () => {
  const quays = JSON.parse(readFileSync(new URL('../public/scenery/quays.json', import.meta.url)));
  const { QUAY } = await import('../src/boats/scillonians/passage.js');
  for (const year of [1950, 2000, 2026]) {
    const cells = meshCells(), now = quaysOf(quays, year);
    addQuays(cells, now, year);
    for (const m of cells.all()) assert.ok(finite(m));
    assert.equal(now.filter((q) => q.name === "St Mary's Quay").length, 1);
  }
  const face = quaysOf(quays, 2026).find((q) => q.name === "St Mary's Quay").ring;
  const off = (p) => { const [a, b] = [face[16], face[17]], L = Math.hypot(b[0] - a[0], b[1] - a[1]); return Math.abs((p.x - a[0]) * (b[1] - a[1]) - (p.z - a[1]) * (b[0] - a[0])) / L; };
  for (const p of Object.values(QUAY).filter((v) => typeof v?.x === 'number' && typeof v?.z === 'number')) assert.ok(off(p) < 0.5, 'the berth is on the quay face');
  const carve = carver(quays.quays, () => -4);
  assert.equal(carve(204, -880, 4, 2), -4, 'under the quay the seabed beside it runs on'); assert.equal(carve(400, -880, 1, 2), 1); assert.equal(carve(230, -880, -6, 2), -6);
  const beach = carver([{ ring: [[0, 0, 3], [20, 0, 3], [20, 6, 3], [0, 6, 3]] }], () => 1.5), dune = carver([{ ring: [[0, 0, 3], [20, 0, 3], [20, 6, 3], [0, 6, 3]] }], () => 3.6);
  assert.equal(beach(10, 2, 3, 2), 1.5, 'sand runs in under the wall, with no gap before it'); assert.ok(dune(10, 2, 3.6, 2) < 2, 'nor does higher ground come through the deck');
});

test('a quay whose deck slopes down to the beach has no gap between its deck and its walls', () => {
  const quays = JSON.parse(readFileSync(new URL('../public/scenery/quays.json', import.meta.url)));
  for (const q of quaysOf(quays, 2026).filter((q) => q.ring[0].length > 2 && Math.min(...q.ring.map((p) => p[2])) < 1)) {
    const cells = meshCells(); addQuays(cells, [q], 2026);
    const faces = []; for (const m of cells.all()) for (let i = 0; i < m.index.length; i += 3) faces.push([0, 1, 2].map((j) => m.position.slice(m.index[i + j] * 3, m.index[i + j] * 3 + 3)));
    const area = q.ring.reduce((s, a, i) => { const b = q.ring[(i + 1) % q.ring.length]; return s + a[0] * b[1] - b[0] * a[1]; }, 0);
    q.ring.forEach((a, i) => {
      const b = q.ring[(i + 1) % q.ring.length], L = Math.hypot(b[0] - a[0], b[1] - a[1]);
      if (L < 2) return;
      const u = [(b[0] - a[0]) / L, (b[1] - a[1]) / L], n = area > 0 ? [u[1], -u[0]] : [-u[1], u[0]];
      const near = faces.map((f) => f.map((p) => [(p[0] - a[0]) * u[0] + (p[2] - a[1]) * u[1], p[1], (p[0] - a[0]) * n[0] + (p[2] - a[1]) * n[1]])).filter((f) => f.some((p) => Math.abs(p[2]) < 0.6));
      for (let s = 0.5; s < L - 0.5; s += 0.7) { // looking straight at the wall, a hand's breadth under the deck
        const y = a[2] + (b[2] - a[2]) * s / L - 0.12;
        const hit = near.some((f) => { const k = f.map((p, j) => { const o = f[(j + 1) % 3]; return (o[0] - p[0]) * (y - p[1]) - (o[1] - p[1]) * (s - p[0]); }); return k.every((v) => v >= -1e-6) || k.every((v) => v <= 1e-6); });
        assert.ok(hit, `${q.name}: a gap ${s.toFixed(1)} m along the wall from ${a}`);
      }
    });
  }
});

test('the Flying Boat slip runs from its brick yard down under the tide, and no tree of the survey stands on either or before Colossus', () => {
  const { quays } = JSON.parse(readFileSync(new URL('../public/scenery/quays.json', import.meta.url))), find = (n) => quays.find((q) => q.name.startsWith(n)).ring, slip = find('Flying Boat slip'), yard = find('Flying Boat yard');
  const high = Math.max(...slip.map((p) => p[2])), low = Math.min(...slip.map((p) => p[2])); assert.ok(low < -0.5 && high > 4.2 && high < 4.5, `${low} to ${high}`);
  assert.ok(Math.abs(Math.min(...yard.map((p) => p[2])) - Math.min(...slip.filter((p) => p[2] > 4).map((p) => p[2]))) < 0.05, 'the yard meets the slip');
  const rows = new Int16Array(readFileSync(new URL('../public/scenery/trees.bin', import.meta.url)).buffer.slice(0)), trees = []; for (let i = 0; i < rows.length; i += 6) if (rows[i + 5] !== 2) trees.push([rows[i] / 2, rows[i + 1] / 2]);
  const inside = ([x, z], ring) => ring.reduce((c, [ax, az], i) => { const [bx, bz] = ring[(i + 1) % ring.length]; return az > z !== bz > z && x < ((bx - ax) * (z - az)) / (bz - az) + ax ? !c : c; }, false);
  const front = [[-1081, -4965], [-1068, -4968], [-1066, -4960], [-1082, -4919], [-1093, -4923]]; // from the wall of trunks back to the houses, as far south as the photographs show
  for (const ring of [slip, yard, front]) assert.deepEqual(trees.filter((t) => inside(t, ring)), []);
});

test('Dolphin House has its terrace, wing and drive clear of the survey\'s trees and walls, and the land cut away under them', () => {
  const at = (u, o) => DOLPHIN.at(u, o, 0), inside = (x, z, ring) => ring.reduce((c, [ax, az], i) => { const [bx, bz] = ring[(i + 1) % ring.length]; return az > z !== bz > z && x < ((bx - ax) * (z - az)) / (bz - az) + ax ? !c : c; }, false);
  const plots = [[[-15.5, -0.5], [-8, -5.8], [0, -5.8], [0, 1.4], [-15.5, 1.4]], [[8, -11], [8, -8.6], [15.6, -7], [22, -4], [22.8, -12], [18.8, -14.5], [18.6, -11.6]]].map((r) => r.map(([u, o]) => { const [x, , z] = at(u, o); return [x, z]; }));
  const rows = new Int16Array(readFileSync(new URL('../public/scenery/trees.bin', import.meta.url)).buffer.slice(0)), { walls } = JSON.parse(readFileSync(new URL('../public/scenery/walls.json', import.meta.url)));
  for (const ring of plots) {
    for (let i = 0; i < rows.length; i += 6) assert.ok(!inside(rows[i] / 2, rows[i + 1] / 2, ring), `a tree at ${rows[i] / 2}, ${rows[i + 1] / 2}`);
    for (const w of walls) for (let i = 6; i < w.length; i += 5) for (let k = 0; k <= 8; k++) { const x = (w[i - 5] + ((w[i] - w[i - 5]) * k) / 8) / 10, z = (w[i - 4] + ((w[i + 1] - w[i - 4]) * k) / 8) / 10; assert.ok(!inside(x, z, ring), `a wall at ${x}, ${z}`); }
  }
  for (const [u, o] of [[-4, -3], [-12, 0], [-9, 1], [14, -10], [20, -8]]) { const [x, , z] = at(u, o), foot = FEET.find((q) => inside(x, z, q.ring)); assert.ok(foot && foot.floor < 17.95 && foot.floor > 17.7, `${u}, ${o}`); }
});

test('every footpath is found from the ground beside it, and no cell has too many to look through', () => {
  const { paths } = JSON.parse(readFileSync(new URL('../public/scenery/paths.json', import.meta.url))), { cells, pieces, most } = sortPaths(paths);
  assert.ok(paths.length > 700 && most <= 40, `${most} pieces in one cell`);
  const near = (x, z) => { // as the shader does it
    const c = (Math.floor((z - GRID.Z0) / GRID.CELL) * GRID.N + Math.floor((x - GRID.X0) / GRID.CELL)) * 2; let d = 99;
    for (let i = 0; i < cells[c + 1]; i++) { const [ax, az, bx, bz] = pieces[cells[c] + i], dx = bx - ax, dz = bz - az, t = Math.min(1, Math.max(0, ((x - ax) * dx + (z - az) * dz) / (dx * dx + dz * dz || 1))); d = Math.min(d, Math.hypot(ax + dx * t - x, az + dz * t - z)); }
    return d;
  };
  for (const [, , ...p] of paths) for (let i = 0; i + 3 < p.length; i += 2) { const x = (p[i] + p[i + 2]) / 20, z = (p[i + 1] + p[i + 3]) / 20; if (Math.abs(x + 1024) < 6900 && Math.abs(z + 1536) < 6900) assert.ok(near(x, z) < 0.1); }
  assert.ok(near(4173.5, -5970) < 2, 'the pale path south of the Daymark, as the photograph has it');
});

test('bare granite faces up and lies on the land', () => {
  const { at, xyz, index } = JSON.parse(readFileSync(new URL('../public/scenery/slabs.json', import.meta.url)));
  const p = (i) => [xyz[i * 3] / 100, xyz[i * 3 + 1] / 100, xyz[i * 3 + 2] / 100];
  assert.ok(index.every((i) => i * 3 + 2 < xyz.length) && Math.hypot(at[0] - 4188, at[2] + 6098) < 120);
  let under = 0;
  for (let i = 0; i < index.length; i += 3) {
    const [a, b, c] = [p(index[i]), p(index[i + 1]), p(index[i + 2])];
    if ((b[2] - a[2]) * (c[0] - a[0]) - (b[0] - a[0]) * (c[2] - a[2]) < -0.02) under++; // a broken edge may lean out
  }
  assert.ok(under < index.length / 3 * 0.02, `${under} faces look down`);
});

test('squares hold every building once at each level, less far off, and follow the year', () => {
  const read = (n) => JSON.parse(readFileSync(new URL(`../public/scenery/${n}.json`, import.meta.url)));
  const s = new Squares({ buildings: file, quays: read('quays'), walls: read('walls') });
  const sum = (year, side, level) => s.keys(year).built[side].reduce((n, key) => n + s.build({ kind: 'built', key, side, level, year }).index.length / 3, 0);
  const near = sum(2026, NEAR, PLAIN), wide = sum(2026, WIDE, PLAIN), far = sum(2026, WIDE, FAR), light = sum(2026, NEAR, LIGHT);
  assert.equal(near, wide); assert.equal(sum(2026, CLOSE, PLAIN), near); assert.ok(far < near * 0.9 && light < near * 0.7, `${far} and ${light} of ${near} triangles`);
  assert.ok(sum(1900, WIDE, FAR) < far * 0.8);
  // Packed places come back to within a centimetre near, and the bounds hold them.
  // Close to there is more of each (every one of them at that level: detail.test.js).
  const some = s.keys(2026).built[CLOSE].filter((_, i) => i % 40 === 0), at = (level) => some.reduce((n, key) => n + s.build({ kind: 'built', key, side: CLOSE, level, year: 2026 }).index.length / 3, 0); assert.ok(some.length > 10 && at(DETAIL) > at(PLAIN));
  const key = '1,-3', a = s.build({ kind: 'built', key, side: NEAR, level: PLAIN, year: 2026 });
  for (let i = 0; i < a.position.length; i += 4) assert.ok(Math.hypot(a.position[i], a.position[i + 1], a.position[i + 2]) / 32767 * a.scale < a.radius + 0.05);
  assert.ok(a.scale / 32767 < 0.01 && a.index.reduce((n, i) => Math.max(n, i), 0) < a.position.length / 4);
});

// How far along a ray from o the first face looking back at it is.
function reach(m, o, d) {
  let best = Infinity;
  for (let i = 0; i < m.index.length; i += 3) {
    const [a, b, c] = [0, 1, 2].map((k) => m.position.slice(m.index[i + k] * 3, m.index[i + k] * 3 + 3)), u = b.map((v, k) => v - a[k]), w = c.map((v, k) => v - a[k]), x = (p, q) => [p[1] * q[2] - p[2] * q[1], p[2] * q[0] - p[0] * q[2], p[0] * q[1] - p[1] * q[0]], dot = (p, q) => p[0] * q[0] + p[1] * q[1] + p[2] * q[2];
    const n = x(u, w), f = dot(n, d); if (f > -1e-9) continue; // seen from behind
    const r = o.map((v, k) => v - a[k]), t = -dot(n, r) / f, h = x(d, r), v0 = dot(w, h) / f, v1 = -dot(u, h) / f;
    if (t > 0 && t < best && v0 > -1e-6 && v1 > -1e-6 && v0 + v1 < 1 + 1e-6) best = t;
  }
  return best;
}

test('close to, a window read off a photograph is set back, and no wall is left with a gap', () => {
  const read = file.buildings.filter((r) => r[15]?.length), rows = read.filter((r) => !MADE[r[0]]);
  let whole = 0, looks = 0;
  assert.ok(read.length >= 80 && rows.length); // the windows read off photographs are still in the file; how many houses still stand plain falls with every one that is made
  for (const r of rows) {
    const b = unpack(r), o = b.outline, deep = new Mesh(); addBuilding(deep, b, 2);
    let area = 0; o.forEach((p, i) => { const q = o[(i + 1) % o.length]; area += p[0] * q[1] - q[0] * p[1]; });
    assert.ok(finite(deep));
    for (let i = 0; i < b.fronts.length; i += 6) {
      const [e, mid, y, w, h, kind] = b.fronts.slice(i, i + 6); if (kind >= 50 || w < 30) continue;
      const p = o[e], q = o[(e + 1) % o.length], L = Math.hypot(q[0] - p[0], q[1] - p[1]), t = [(q[0] - p[0]) / L, (q[1] - p[1]) / L], n = area > 0 ? [t[1], -t[0]] : [-t[1], t[0]];
      // Look in from half a metre out, over the opening and just round it: at the pane, 12 cm in, or at something nearer.
      const look = (u, v) => reach(deep, [p[0] + t[0] * u + n[0] * 0.5, b.base + v, p[1] + t[1] * u + n[1] * 0.5], [-n[0], 0, -n[1]]), m = mid / 100, lo = Math.max(0.03, m - w / 200), hi = Math.min(L - 0.03, m + w / 200), head = Math.min(...[lo, m, hi].map((u) => Math.max(...b.blocks.map((k) => roofAt(k, p[0] + t[0] * u - n[0] * 0.05, p[1] + t[1] * u - n[1] * 0.05)))));
      if ((y + h) / 100 > head - 0.1 || b.base + y / 100 < b.foot) continue; // it runs up into the roof, or down into the ground
      for (const [a, c] of [[0.31, 0.37], [0.71, 0.23], [0.13, 0.83]]) { const d = look(lo + (hi - lo) * a, (y + h * c) / 100); assert.ok(d < 0.63, `building ${r[0]}, ${b.fronts.slice(i, i + 6)}: a hole, ${d}`); looks++; if (d > 0.55) whole++; }
      if (lo > 0.1) assert.ok(look(lo - 0.04, (y + h * 0.4) / 100) < 0.51, `building ${r[0]}: a gap beside ${b.fronts.slice(i, i + 6)}`);
    }
  }
  assert.ok(whole > looks * 0.9, `${whole} of ${looks} looks at glass`); // a share, for every house that gets a model of its own leaves this list
});

test('from afar no wall is left with a gap: what is too narrow to see is only ever something standing on it', () => {
  // Each building on its own looks (tools/scenery/gaps.mjs, which also says where they are lost), so that no house fails for another's gaps.
  const seen = looked(file.buildings).map((r) => ({ id: r[0], ...gaps(r) })).filter((g) => g.n >= LEAST_LOOKS), bad = seen.filter(verdict);
  assert.ok(seen.length > 100, `${seen.length}`);
  assert.deepEqual(bad.map((g) => `building ${g.id}: ${verdict(g)}`), []);
  // Narrow slices of wall dropped everywhere are few in each and show only in the sum, taken over buildings that stay the same.
  const steady = seen.filter((g) => STEADY.includes(g.id)), looks = steady.reduce((n, g) => n + g.n, 0), lost = [0, 1].map((k) => steady.reduce((n, g) => n + g.through[k], 0));
  assert.equal(steady.length, STEADY.length); assert.ok(lost.every((n, k) => n < looks * ALL[k]), `${lost} of ${looks} looks at the steady ones go through`);
});

test('grass: every tuft is in one slice, and only slices the eye faces are drawn', async () => {
  const THREE = await import('three'), { sliceOf, facing } = await import('../src/scenery/grass.js');
  const eye = new THREE.PerspectiveCamera(55, 0.53, 0.3, 6000); eye.position.set(100, 5, -200); eye.lookAt(130, 5, -200); eye.updateMatrixWorld(); // towards +x
  const f = new THREE.Frustum().setFromProjectionMatrix(new THREE.Matrix4().multiplyMatrices(eye.projectionMatrix, eye.matrixWorldInverse));
  const seen = Array.from({ length: 16 }, (_, k) => facing(f, eye.position, k, 34, 3, 4)), p = new THREE.Vector3();
  assert.ok(seen[0] && seen[15] && !seen[7] && !seen[8]); assert.ok(seen.filter(Boolean).length <= 6);
  for (let i = -160; i <= 160; i += 5) for (let j = -160; j <= 160; j += 5) if (i * i + j * j < 25600) {
    const k = sliceOf(i, j); assert.ok(k >= 0 && k < 16);
    if (f.containsPoint(p.set(100 + i * 0.21, 3.5, -200 + j * 0.21))) assert.ok(seen[k], `${i}, ${j} is in view but not drawn`);
  }
});

test('every wall and roof layer but greenhouse glass has a scanned surface, and the light one', async () => {
  const facts = JSON.parse(readFileSync(new URL('../public/scenery/scans/scans.json', import.meta.url))), { LAYER, makeTextures } = await import('../src/scenery/textures.js');
  const names = Object.keys(LAYER); assert.deepEqual(names.filter((n) => !facts[n]), ['glasshouse']);
  for (const n of Object.keys(facts)) { assert.ok(facts[n].size.every((v) => v > 0.5 && v < 10), n); assert.ok(facts[n].deep >= 0 && facts[n].deep < 0.1, n); for (const k of 'cs') assert.ok(existsSync(new URL(`../public/scenery/scans/${n}-${k}.webp`, import.meta.url)), n); }
  const { LIGHT } = await import('../src/scenery/scans.js'); for (const n of LIGHT) assert.ok(n in LAYER && facts[n], n);
  const py = readFileSync(new URL('../tools/scenery/light.py', import.meta.url), 'utf8'); assert.deepEqual([...py.match(/^LIGHT = \[(.*)\]/m)[1].matchAll(/'(\w+)'/g)].map((m) => m[1]), LIGHT, 'light.py and scans.js name the same rows');
  const { image } = makeTextures(32); assert.equal(image.depth, names.length); assert.deepEqual(Object.values(LAYER), names.map((_, i) => i));
});

test('what stands on a hill is as near to the eye beside it as by the shore', () => {
  const at = { x: 0, z: 0, side: 62.5 }, eye = { x: -10, y: 48.6, z: 5 };
  assert.ok(Math.abs(gap({ ...at, tops: [44, 60] }, eye) - 10) < 1e-9); assert.ok(gap({ ...at, tops: [0, 8] }, eye) > 40); // over it, not beside it
  assert.ok(Math.abs(gap({ ...at, up: { tops: [44, 60] } }, eye) - 10) < 1e-9); // not built yet: the square it is in knows
  const daymark = new Squares({ buildings: { buildings: [] }, quays: { quays: [] }, walls: { walls: [] } }).build({ kind: 'built', key: '67,-98', side: 62.5, level: 1, year: 2026 });
  assert.ok(daymark.tops[0] > 40 && Math.abs(daymark.tops[1] - 60.1) < 0.2, `${daymark.tops}`);
});

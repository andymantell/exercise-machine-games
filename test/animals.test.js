// The cows, horses and seals (docs/animals.md): their models whole, the herds within their fields, the seals on and off the rocks with the tide.
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import { test } from 'node:test';
import { facts, KINDS, Pose, unpack } from '../src/scenery/animal-body.js';
import { COATS, out } from '../src/scenery/animals.js';
import { CELL, field, Herd } from '../src/scenery/herds.js';
import { AFLOAT, Colony, DRY, lies } from '../src/scenery/seals.js';
import { HERDS, SEALS } from '../src/scenery/made/herds.gen.js';

const luck = (seed = 1) => () => { seed = (seed * 16807) % 2147483647; return seed / 2147483647; };
const made = {}; for (const name of Object.keys(KINDS)) { const b = await readFile(new URL(`../public/models/animals/${name}.bin`, import.meta.url)); made[name] = unpack(b.buffer.slice(b.byteOffset, b.byteOffset + b.length), KINDS[name].hairAt); }
const kinds = Object.fromEntries(Object.entries(made).map(([name, m]) => [name, facts(name, m)]));

test('each model has four levels, far ones light, and two sides alike', () => {
  for (const [name, { lists, attributes: { position: p, joint }, head }] of Object.entries(made)) {
    const t = lists.map((l) => l.length / 3); assert.equal(t.length, 4); assert.ok(t[0] > 10000 && t[0] < 24000 && t[1] < 8500 && t[2] < 4200 && t[3] < (name === 'horse' ? 2000 : 450), `${name}: ${t}`);
    for (const l of lists) for (const i of l) assert.ok(i < p.count);
    const n = head.sets.half.n, L = head.bones.findIndex((b) => b.endsWith('L')); let seen = false;
    for (let i = 0; i < n; i += 7) { assert.ok(Math.abs(p.getX(i) - p.getX(i + n)) < 1e-6); assert.ok(Math.abs((p.getZ(i) + p.getZ(i + n)) * head.size + 2 * head.lo[2]) < 2e-4); if (joint.getX(i) === L) { seen = true; assert.equal(head.bones[joint.getX(i + n)], head.bones[L].replace(/L$/, 'R')); } } assert.ok(seen, name);
  }
});

test('a pose with nothing bent leaves every joint where it was modelled', () => {
  for (const k of Object.values(kinds)) { const p = new Pose(k); p.set(0, 0, 0, 0, 0, 0, 1); k.bones.forEach((b, i) => p.point(b, ...k.at[i]).forEach((v, r) => assert.ok(Math.abs(v - k.at[i][r]) < 1e-5))); }
});

test('the nose of one that grazes is in the grass, uphill and down', () => {
  for (const name of ['cow', 'horse']) for (const slope of [-0.12, 0, 0.12]) {
    const k = kinds[name], herd = new Herd({ ...HERDS[0], n: 1 }, k, (x) => slope * x, luck(3), () => COATS.ruby(0, luck(5))), a = herd.all[0]; a.heading = 0; a.down = 0; a.begin('graze', true); for (let t = 0; t < 4; t += 0.05) { a.next = 9; a.side = 0; a.step(0.05, null, 0); } a.heading = 0; a.feel(true); a.bones();
    const [x, y] = a.pose.point('head', ...k.nose), above = y - slope * x; assert.ok(above > -0.06 && above < 0.16, `${name} on ${slope}: ${above.toFixed(2)} m`);
  }
});

test('every herd has room, and keeps to its own field for half an hour', () => {
  for (const [i, h] of HERDS.entries()) {
    assert.ok(COATS[h.coat], h.coat); assert.ok(h.months === null || h.months.every((m) => m >= 1 && m <= 12)); const { cells, has } = field(h); assert.ok(cells.length * CELL * CELL > h.n * 45, `${h.name}: ${cells.length * CELL * CELL} m2`);
    const herd = new Herd(h, kinds[h.kind], () => 10, luck(i + 2), (n) => COATS[h.coat](n, luck(n + 1))); assert.equal(herd.all.length, h.n, h.name); let went = 0; const from = herd.all.map((a) => [a.x, a.z]);
    for (let t = 0; t < 1800; t += 0.1) for (const a of herd.all) a.step(0.1, null, 0);
    herd.all.forEach((a, n) => { assert.ok([0, 1, 2, 3, 4].some((k) => has(a.x + (k ? Math.cos(k * 1.57) : 0), a.z + (k ? Math.sin(k * 1.57) : 0))), `${h.name}: one has got out, to ${a.x.toFixed(1)}, ${a.z.toFixed(1)}`); went = Math.max(went, Math.hypot(a.x - from[n][0], a.z - from[n][1])); }); assert.ok(went > 3, `${h.name}: nobody has moved`);
  }
});

test('the herds that come and go do so by the month', () => { const peninnis = HERDS.find((h) => /Peninnis/.test(h.name)); assert.ok(out(peninnis, 4) && !out(peninnis, 7)); assert.ok(out({ months: null }, 7)); });

test('a seal stays until the water lifts it, and comes back when its place is dry', () => {
  assert.ok(lies(0, AFLOAT - 0.01, true)); assert.ok(!lies(0, AFLOAT + 0.01, true)); assert.ok(!lies(0, 0, false)); assert.ok(lies(0, -DRY - 0.01, false));
  const site = { spots: [[0, 0, 0, 1, 0, 0]], ways: [[200, 0, -60, 400, 0, -200, 600, 0, -400]], swim: [[20, 0]] }, colony = new Colony(site, kinds.seal, (x) => (x < 4 ? -0.3 * x : -6), luck(9), () => ({ size: 1 }), -1), a = colony.all[0]; assert.equal(a.does, 'lie');
  const run = (level, s) => { for (let t = 0; t < s; t += 0.1) a.step(0.1, { eye: null, boat: null, level, top: () => level }); }; run(0.1, 60); assert.equal(a.does, 'lie'); run(0.5, 20); assert.notEqual(a.does, 'lie'); run(-1, 1500); assert.equal(a.does, 'lie'); assert.ok(Math.hypot(a.x, a.z) < 0.3);
  const boat = { x: 10, z: 0, d: 10 }; for (let t = 0; t < 40; t += 0.1) a.step(0.1, { eye: null, boat, level: -1, top: () => -1 }); assert.ok(!['lie', 'go'].includes(a.does), a.does); assert.ok(a.x > 3);
});

test('the seals lie between the tides, each with a way to deep water', () => {
  assert.ok(SEALS.length >= 15); let n = 0;
  for (const s of SEALS) { assert.equal(s.ways.length, s.spots.length); for (const [i, [x, z, y]] of s.spots.entries()) { n++; assert.ok(y > -2.6 && y < 2.4, `${s.name}: ${y}`); assert.ok(Math.hypot(x - s.x, z - s.z) < s.r * 1.45); const w = s.ways[i]; assert.ok(w.length && w.length % 3 === 0 && w.at(-1) < -300, `${s.name}: no way off`); } }
  assert.ok(n > 250, `${n}`);
});

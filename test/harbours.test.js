import assert from 'node:assert/strict';
import { existsSync } from 'node:fs';
import { test } from 'node:test';
import { BOATS } from '../src/boats/catalogue.js';
import MADE from '../src/scenery/made/harbours.gen.js';
import { HOMES, KINDS, atHome, lying } from '../src/scenery/moorings.js';

const typical = ['mary', 'grimsby', 'tean', 'martins'].map((id) => MADE[id].map(([x, z, kind, size]) => ({ x, z, name: `${kind} ${x},${z}`, long: KINDS[kind].long * size, back: size * (KINDS[kind].long / 2 + KINDS[kind].lead) })));
const spots = (b, h) => [-0.36, 0, 0.36].map((k) => { const p = lying(b.x, b.z, b.back - k * b.long, h); return [p.x, p.z]; });
const gap = (a, b, h) => Math.min(...spots(a, h).flatMap((p) => spots(b, h).map((q) => Math.hypot(p[0] - q[0], p[1] - q[1])))) - (a.long + b.long) * 0.15;

test('every typical boat has her three models, and the harbours are as full as the photographs', () => {
  for (const k of Object.keys(KINDS)) for (const f of [`moor-${k}`, `moor-${k}-lite`]) assert.ok(existsSync(new URL(`../public/models/close/${f}.glb`, import.meta.url)), f);
  assert.ok(MADE.mary.length > 180, `${MADE.mary.length} in St Mary's Pool`);
});

test('whatever the wind and the year, no two moored boats lie across each other', () => {
  for (const year of [1965, 1975, 1985, 1995, 2002, 2026]) {
    const all = [...typical.flat(), ...atHome(year).map((l) => ({ x: l.x, z: l.z, name: l.boat.id, long: l.boat.dims.length, back: l.back }))];
    for (let i = 0; i < all.length; i++) for (let j = 0; j < i; j++) {
      const a = all[i], b = all[j]; if (Math.hypot(a.x - b.x, a.z - b.z) > 2 * (a.long + b.long)) continue;
      for (let h = 0; h < 6.28; h += Math.PI / 6) assert.ok(gap(a, b, h) > 0, `${year}: ${a.name} and ${b.name}`);
    }
  }
});

test("each launch with a home lies there while she serves, and isn't there when she is out", () => {
  for (const id of Object.keys(HOMES)) {
    const boat = BOATS.find((b) => b.id === id), from = boat.service[0].from ?? 1960; assert.ok(atHome(from).some((l) => l.boat === boat), `${id} in ${from}`);
    assert.ok(!atHome(from, new Set([id])).some((l) => l.boat === boat), `${id} out`);
  }
  for (const year of [1970, 2000, 2026]) assert.equal(new Set(atHome(year).map((l) => l.boat.id)).size, atHome(year).length);
  const home = (id, year) => atHome(year).find((l) => l.boat.id === id).home.at;
  assert.equal(home('enterprise', 2000), 'tean'); assert.equal(home('voyager', 2020), 'tean'); assert.equal(home('enterprise', 2020), 'agnes');
});

test('a mooring rope reaches the seabed at any tide, and has slack at high water', async () => {
  const { lead, SPRING } = await import('../src/scenery/risers.js');
  for (const bed of [-9, -4, -1.5, 0.8]) for (const level of [-2.9, 0, 2.5, SPRING]) {
    const k = lead(100, 200, 0.6, 0.8, level, () => bed), out = Math.hypot(k.foot.x - 100, k.foot.z - 200), straight = Math.hypot(out, Math.max(0, level - bed));
    assert.ok(Math.abs(k.foot.y - bed) < 0.1, `sinker ${k.foot.y} on a bed at ${bed}`); assert.ok(straight < k.rope, `${straight} m to go on ${k.rope} m of rope`); assert.ok(k.mid.y >= bed);
  }
});

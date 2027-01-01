import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { test } from 'node:test';
import { arrive, gate, leave, passageOf, sailing, water, work, POTS } from '../src/boats/comings/plan.js';
import { STRINGS, WAYS, DEEPS } from '../src/boats/comings/ways.gen.js';
import { KINDS, HARBOURS, atHome, lying } from '../src/scenery/moorings.js';
import { companies, rest, settle, swing } from '../src/scenery/swing.js';
import GUESTS from '../src/scenery/made/guests.gen.js';
import MADE from '../src/scenery/made/harbours.gen.js';
import { Heights } from '../src/scilly/heights.js';

const land = await Heights.load(async (f) => new Response(readFileSync(new URL(`../public/scilly/${f}`, import.meta.url)))), heightAt = (x, z) => land.at(x, z);
const boat = ([x, z, kind, size], i) => ({ x, z, kind, size, long: KINDS[kind].long * size, draught: KINDS[kind].draught * size, back: size * (KINDS[kind].long / 2 + KINDS[kind].lead), share: (i * 0.618034) % 1 });
const fleet = () => [...['mary', 'grimsby', 'tean', 'martins'].flatMap((id) => MADE[id].map(boat)), ...GUESTS.mary.map((b, i) => ({ ...boat(b, i), guest: true })), ...atHome(2026).map((l, i) => ({ x: l.x, z: l.z, long: l.boat.dims.length, back: l.back, share: (i * 0.37) % 1, draught: l.boat.dims.draught, fishes: l.boat.id === 'gallos' }))];
const along = (b, h) => [-0.36, 0, 0.36].map((k) => { const p = lying(b.x, b.z, b.back - k * b.long, h); return { x: p.x, z: p.z, r: b.long * 0.17 + 0.35 }; });
const W = { speed: 7, from: 240 };

test('a moored boat lies to the wind in slack water and to the stream when that is the stronger, a keel sooner than a motor boat', () => {
  const west = { speed: 7, from: 270 }, deg = (a) => (a * 180) / Math.PI; assert.ok(Math.abs(deg(rest('sloop', west, [0, 0]).heading) + 90) < 0.1); // bow to the west
  const off = (kind, v) => Math.abs(deg(rest(kind, west, [0, v]).heading) + 90); // a stream setting south turns her bow to the north
  for (const v of [0.2, 0.4, 0.8]) assert.ok(off('sloop', v) > off('angler', v) + 2, `${v} m/s`); assert.ok(off('sloop', 1) > 78); assert.ok(off('sloop', 0.05) < 5);
  assert.ok(rest('sloop', west, [-0.01, 0]).hold > 0.9 && rest('sloop', west, [-0.25, 0]).hold < 0.35, 'she wanders when the two cancel');
});

test('however the wind and the tide set, the moored boats swing without touching', () => {
  const boats = fleet(), groups = companies(boats), pairs = []; boats.forEach((a, i) => { for (let j = 0; j < i; j++) if (Math.hypot(a.x - boats[j].x, a.z - boats[j].z) < a.back + boats[j].back + (a.long + boats[j].long) / 2) pairs.push([a, boats[j]]); });
  for (const [speed, from, u, v] of [[5, 225, 0, 0], [9.5, 240, 0.4, 0.3], [3, 90, -0.3, 0.6], [14, 10, 0.2, -0.7], [1.5, 160, 0.01, 0]]) {
    const wind = { speed, from }, at = (x, z) => [u * Math.sin(x / 90), v * Math.cos(z / 70)]; settle(groups, { wind, at, dt: Infinity });
    for (let t = 0; t < 400; t += 23) { if (t > 200) settle(groups, { wind: { speed, from: from + 150 }, at, dt: 23 }); for (const [a, b] of pairs) { const p = along(a, swing(a, t, wind)), q = along(b, swing(b, t, wind)), gap = Math.min(...p.flatMap((i) => q.map((j) => Math.hypot(i.x - j.x, i.z - j.z)))) - (a.long + b.long) * 0.15; assert.ok(gap > 0, `${a.kind} ${a.x},${a.z} and ${b.kind} ${b.x},${b.z} at ${t} s, wind ${from}: ${gap.toFixed(2)}`); } }
  }
});

test('the ways at sea keep to deep water, and so do the strings of pots', () => {
  for (const [k, pts] of Object.entries(WAYS)) { const p = passageOf({ pts, long: 10, wind: W }), o = {}; let least = 99; for (let t = 0; t < p.ends; t += 10) { p.at(t, o); least = Math.min(least, -heightAt(o.x, o.z)); } assert.ok(least > Math.min(3.6, DEEPS[k] - 0.8), `${k}: ${least.toFixed(1)} m`); }
  for (const s of STRINGS) for (let k = 0; k <= 10; k++) assert.ok(heightAt(s.at[0] + ((s.to[0] - s.at[0]) * k) / 10, s.at[1] + ((s.to[1] - s.at[1]) * k) / 10) < -5, s.name);
});

test('yachts find a way out between the moored boats and back to their buoys, touching nobody', () => {
  for (const from of [60, 150, 240, 330]) for (const id of ['mary', 'grimsby']) {
    const boats = fleet(), groups = companies(boats), wind = { speed: 8, from }; settle(groups, { wind, at: () => [0, 0], dt: Infinity }); let found = 0, tried = 0;
    const own = boats.filter((b) => (id === 'mary' ? b.guest || b.fishes : GUESTS.goers.some(([x, z]) => b.x === x && b.z === z && x < 0))), h = HARBOURS.find((q) => q.id === id), around = boats.filter((b) => Math.hypot(b.x - h.x, b.z - h.z) < 700);
    for (const b of own) {
      tried++; const heading = swing(b, 0, wind), lie = { ...lying(b.x, b.z, b.back, heading), h: heading }, others = around.filter((o) => o !== b).flatMap((o) => along(o, swing(o, 0, wind))), g = water({ heightAt, level: 0, draught: b.draught + 0.7, others, from: lie, to: gate(id) }), beam = b.long * 0.32;
      const out = leave({ lie, long: b.long, beam, gate: gate(id), g }), back = arrive({ from: { ...gate(id), h: Math.PI * (id === 'mary' ? 0.1 : 0.9), v: 1.5 }, lie, long: b.long, beam, g }); if (!out || !back) { assert.ok(!b.fishes, `Gallos is shut in, wind ${from}`); continue; } found++;
      for (const [name, p] of [['out', out], ['in', back]]) { const o = {}, l = {}; let was = null; for (let t = 0; t <= p.ends; t += 1) { p.at(t, o); if (was && Math.hypot(o.x - was.x, o.z - was.z) > 2.2) assert.fail(`${name}: a jump at ${t} s`); was = { x: o.x, z: o.z };
        for (const k of [-0.4, 0, 0.4]) { l.x = o.x + Math.sin(o.heading) * b.long * k; l.z = o.z + Math.cos(o.heading) * b.long * k; for (const q of others) if (Math.hypot(q.x - l.x, q.z - l.z) < q.r + beam * 0.5 * (k ? 0.6 : 1)) assert.fail(`${id}, wind ${from}, ${name}: ${b.kind} at ${b.x},${b.z} touches the boat at ${q.x.toFixed()},${q.z.toFixed()} after ${t} s`); } } }
      const o = back.at(back.ends, {}); assert.ok(Math.hypot(o.x - lie.x, o.z - lie.z) < 0.3 && Math.abs(Math.sin((o.heading - lie.h) / 2)) < 0.05);
    }
    assert.ok(found >= tried * 0.7, `${id}, wind ${from}: ${found} of ${tried} get out and in`);
  }
});

test('she sails where the wind lets her and motors where it does not', () => {
  assert.equal(sailing(10, 0.3, 8), 0); assert.equal(sailing(10, 1.5, 1), 0); assert.ok(sailing(10, 1.5, 8) > 2.8 && sailing(10, 1.5, 20) < 3.9);
});

test('every pot of a string comes up, is stowed and goes back in turn', () => {
  const s = STRINGS[0], w = work({ from: { x: s.at[0] - 90, z: s.at[1] - 60, h: 0.8, v: 2 }, at: s.at, to: s.to, hauler: [-1.5, -1.25] }); assert.equal(w.pots.length, POTS.n);
  for (const p of w.pots) assert.ok(p.up < p.rail && p.rail < p.stowed && p.stowed < p.shot, JSON.stringify(p)); for (let i = 1; i < POTS.n; i++) assert.ok(w.pots[i].up > w.pots[i - 1].stowed && w.pots[i].shot < w.pots[i - 1].shot);
  assert.ok(w.buoys[0][0] < w.buoys[0][1] && w.buoys[1][0] < w.buoys[1][1]); const o = {}; for (let t = 0; t < w.ends; t += 1) { w.at(t, o); assert.ok(Math.hypot(o.vx, o.vz) < 2.6); }
});

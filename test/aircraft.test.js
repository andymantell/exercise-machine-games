// The aircraft at St Mary's Airport and Tresco Heliport (src/air, docs/aircraft.md): when they fly, and that they stay on the tar, clear of the islands and as steady as real ones.
import assert from 'node:assert/strict';
import { readFile, stat } from 'node:fs/promises';
import { test } from 'node:test';
import { Heights } from '../src/scilly/heights.js';
import { planDay } from '../src/air/day.js';
import { runwayFor } from '../src/air/flights.js';
import { RUNWAYS, STANDS, TRESCO } from '../src/air/places.js';
import { AT, SUMMER, WINTER, visits } from '../src/air/timetable.js';
import REGS from '../src/air/regs.gen.js';

const map = await Heights.load(async (n) => new Response(await readFile(new URL(`../public/scilly/${n}`, import.meta.url))));
const WINDS = [315, 135, 270, 90].map((from) => ({ speed: 8, from })), DAY = '2027-07-01'; // a Thursday

test('every model is there, and light enough for a phone', async () => {
  for (const n of ['twinotter', 'islander', 's76', 's76gear', 's76rotor', 's76tail', 'prop3', 'prop2']) {
    const size = async (end) => (await stat(new URL(`../public/models/air/${n}${end}.glb`, import.meta.url))).size;
    assert.ok(await size('-lite') < 4e5, `${n}-lite`); assert.ok(await size('') < 2.5e6, n);
  }
  for (const sides of Object.values(REGS)) for (const grid of Object.values(sides)) assert.equal(grid.length, 11 * 4 * 3);
});

test('they fly by the timetable, and never on a Sunday', () => {
  const { planes, helis } = visits(DAY); assert.equal(planes.length, SUMMER.in.length); assert.equal(helis.length, 6);
  assert.deepEqual(planes.filter((p) => !p.empty).map((p) => p.out).sort((a, b) => a - b), SUMMER.out.map(([t]) => AT(t)));
  for (const p of planes) { assert.ok(p.out - p.in >= 600, `${p.reg} turns round in ${p.out - p.in} s`); for (const q of planes) if (p !== q && p.reg === q.reg) assert.ok(p.in > q.out || q.in > p.out, `${p.reg} is in two places`); }
  assert.deepEqual(visits('2027-07-04').planes, []); assert.deepEqual(visits('2027-07-04').helis, []); assert.ok(visits('2027-07-04').islander);
  assert.equal(visits('2027-02-01').planes.length, WINTER.in.length); assert.equal(visits('2027-02-03').planes.length, WINTER.in.length - 1, 'a Wednesday in winter');
});

test('the runway goes by the wind', () => { WINDS.forEach((w, i) => assert.equal(runwayFor(w), ['32', '14', '27', '09'][i])); for (const r of Object.values(RUNWAYS)) assert.ok(r.bearing >= 0 && r.bearing < 360); });

test('no two stand on one circle, and each comes and goes from where it stands', () => {
  for (const date of [DAY, '2027-02-01']) { const { flights } = planDay(date, WINDS[0]), stood = flights.filter((f) => f.stand);
    for (const f of stood) { const [x, z] = STANDS[f.stand].at; assert.ok(Math.hypot(f.parked.x - x, f.parked.z - z) < 4); for (const g of stood) if (f !== g && f.stand === g.stand) assert.ok(f.lands - 60 > g.leaves || g.lands - 60 > f.leaves, `${f.reg} and ${g.reg} on stand ${f.stand}`); }
    for (const f of flights.filter((q) => !q.stand)) assert.ok(Math.hypot(f.parked.x - TRESCO.pad[0], f.parked.z - TRESCO.pad[1]) < 1 && Math.abs(f.parked.pitch) < 0.01); }
});

for (const wind of WINDS) test(`with the wind from ${wind.from} they keep to the ground or well off it, and move as they can`, () => {
  const { flights, runway } = planDay(DAY, wind);
  for (const kind of ['twinotter', 'helicopter']) for (const stand of kind === 'twinotter' ? ['2', '3', '4'] : [undefined]) {
    const f = flights.find((q) => q.kind === kind && q.stand === stand);
    for (const [way, r] of [['in', f.inward], ['out', f.outward]]) { let last = null; const say = (t, what) => `${kind} ${way}, runway ${runway}, stand ${stand}, ${t.toFixed(1)} s: ${what}`;
      for (let t = 0; t <= r.seconds; t += 0.2) { const p = r.pose(t), clear = p.y - Math.max(map.at(p.x, p.z), 0);
        if (p.air === 0 && kind === 'twinotter') assert.ok(Math.abs(clear) < 0.4, say(t, `${clear.toFixed(2)} m off the ground at ${p.x.toFixed(0)}, ${p.z.toFixed(0)}`));
        if (p.air > 0.99 && p.v > 12) assert.ok(clear > 2, say(t, `${clear.toFixed(1)} m clear`)); // over the runway or the strip
        if (Math.hypot(p.x - 1900, p.z + 300) > 1500 && Math.hypot(p.x + 670, p.z + 4030) > 1100) assert.ok(clear > 45, say(t, `${clear.toFixed(0)} m clear at ${p.x.toFixed(0)}, ${p.z.toFixed(0)}`));
        assert.ok(Math.abs(p.bank) < 0.56 && Math.abs(p.pitch) < 0.27, say(t, `bank ${p.bank.toFixed(2)}, pitch ${p.pitch.toFixed(2)}`));
        if (last) { assert.ok(Math.hypot(p.x - last.x, p.y - last.y, p.z - last.z) < 0.6 + Math.max(p.v, last.v) * 0.25, say(t, 'a jump')); assert.ok(Math.abs(Math.atan2(Math.sin(p.h - last.h), Math.cos(p.h - last.h))) < 0.2, say(t, 'a sudden turn')); }
        last = p; } } }
});

test('each flight is down by its time and off at its time', () => {
  for (const f of planDay(DAY, WINDS[0]).flights) { assert.equal(f.at(f.begins - 1), null); assert.equal(f.at(f.ends + 1), null); assert.ok(f.at(f.lands + 60).v === 0); assert.ok(f.at(f.leaves + 30).v > 0 || f.at(f.leaves + 30).h !== f.parked.h); assert.ok(f.ends - f.begins < 7 * 3600); }
});

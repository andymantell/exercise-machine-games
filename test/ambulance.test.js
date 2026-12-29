// Star of Life: her buoy is clear of the ships and launches that use the quay, and her calls keep to deep water without a jump.
import test from 'node:test';
import assert from 'node:assert/strict';
import { existsSync } from 'node:fs';
import { readFile } from 'node:fs/promises';
import { AMBULANCES } from '../src/boats/ambulance/index.js';
import { BUOY, CLEAR, call, facing, lying } from '../src/boats/ambulance/calls.js';
import { round } from '../src/boats/lyonesse/round.js';
import { passage } from '../src/boats/scillonians/passage.js';
import { SCILLONIANS } from '../src/boats/scillonians/index.js';
import { MOORING, CLEAR as LIFEBOAT } from '../src/scenery/lifeboat.js';
import { liveryFor } from '../src/boats/schema.js';
import { Heights } from '../src/scilly/heights.js';

const [boat] = AMBULANCES, o = {}, KNOT = 0.514444, { length, draught } = boat.dims, map = await Heights.load(async (n) => new Response(await readFile(new URL(`../public/scilly/${n}`, import.meta.url)))), LOW = -0.6;
test('her models are there, and she was green below until 2009', () => {
  for (const u of [boat.model, ...boat.liveries]) for (const f of [u.url, u.fine]) if (f) assert.ok(existsSync(new URL(`../public/${f}`, import.meta.url)), f);
  assert.match(liveryFor(boat, 2008).url, /star-old/); assert.equal(liveryFor(boat, 2011).url, undefined);
});
test('she lies head to wind', () => { const h = facing(270, 0); assert.ok(Math.sin(h) < -0.9); const p = lying(h); assert.ok(p.x > BUOY.x + 7); });
test('she swings clear of everyone who uses the quay', async () => {
  const swing = 2.6 + length, away = (at, ends, room, who) => { for (let t = 0; t < ends; t += 1) { at(t); assert.ok(Math.hypot(o.x - BUOY.x, o.z - BUOY.z) > swing + room, `${who} at ${t}`); } };
  const l = round(); away((t) => l.at(t, o), l.ends, 5, 'Lyonesse Lady');
  for (const s of SCILLONIANS) { const q = passage(s.dims); away((t) => q.at(t, o), q.ends, s.dims.beam / 2 + 10, s.name); }
  assert.ok(Math.hypot(MOORING.x - BUOY.x, MOORING.z - BUOY.z) > LIFEBOAT + CLEAR);
  for (let i = 0; i < 6; i++) await map.want(BUOY.x, BUOY.z, 60);
  for (let a = 0; a < 6.3; a += 0.3) assert.ok(-2.6 - map.at(BUOY.x + Math.sin(a) * swing, BUOY.z + Math.cos(a) * swing) > draught, 'aground at the lowest tide');
});
for (const to of ['agnes', 'carn']) for (const wind of [30, 240]) test(`a call to ${to} with the wind from ${wind}`, async () => {
  const h = facing(wind, 0), trip = call(to, h); let x, z, top = 0, at = null;
  for (let t = 0; t < trip.ends; t += 0.5) {
    trip.at(t, o); if (t) assert.ok(Math.hypot(o.x - x, o.z - z) < 6, `jumps at ${t}`); assert.ok(Math.abs(o.yawRate) < 0.36, `spins at ${t}: ${o.yawRate}`); ({ x, z } = o); top = Math.max(top, o.speed);
    if (!at || Math.hypot(x - at.x, z - at.z) > 50) { at = { x, z }; for (let i = 0; i < 4; i++) await map.want(x, z, 80); }
    if (t % 4 === 0) { const s = Math.sin(o.heading), c = Math.cos(o.heading); for (const l of [-5, 0, 5]) assert.ok(LOW - map.at(x + s * l, z + c * l) > draught + 0.4, `aground at ${t}, ${x.toFixed(0)}, ${z.toFixed(0)}`); assert.ok(Math.hypot(x - MOORING.x, z - MOORING.z) > LIFEBOAT + 10, `at the lifeboat's mooring at ${t}`); }
  }
  const p = lying(h); assert.ok(Math.hypot(x - p.x, z - p.z) < 0.2, 'not home'); assert.ok(top > 20 * KNOT && top <= 25 * KNOT, `${top / KNOT} knots`); console.log(to, wind, Math.round(trip.from / 60 * 10) / 10, 'min out', Math.round(trip.ends / 60), 'min in all');
});

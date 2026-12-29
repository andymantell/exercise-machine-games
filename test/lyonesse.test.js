// Lyonesse Lady's round: water under her everywhere, clear of quays and moorings, no jumps, and the launch list's times.
import test from 'node:test';
import assert from 'node:assert/strict';
import { existsSync } from 'node:fs';
import { readFile } from 'node:fs/promises';
import { round, departures, enough, BERTHS } from '../src/boats/lyonesse/round.js';
import { LAUNCHES } from '../src/boats/lyonesse/index.js';
import { berthFor } from '../src/boats/scillonians/passage.js';
import { SCILLONIANS } from '../src/boats/scillonians/index.js';
import { MOORING, CLEAR } from '../src/scenery/lifeboat.js';
import { Heights } from '../src/scilly/heights.js';

const trip = round(), o = {}, [boat] = LAUNCHES;
test('her models are there', () => { for (const u of [boat.model, ...boat.liveries]) for (const f of [u.url, u.fine]) if (f) assert.ok(existsSync(new URL(`../public/${f}`, import.meta.url)), f); });
test('she keeps roughly to the launch list of June 2017', () => {
  const [agnes, carn] = trip.calls;
  assert.ok(Math.abs(agnes.from / 60 - 15) < 4 && Math.abs(carn.from / 60 - 50) < 5, `${agnes.from / 60} ${carn.from / 60}`);
  assert.deepEqual(departures('2026-06-21'), []); assert.deepEqual(departures('2026-06-22'), [780]); assert.deepEqual(departures('2026-06-23'), [510, 780]);
  assert.ok(enough(0) && !enough(-2));
});
test('she moves without a jump, turns no faster than a launch can, and ends where she began', () => {
  let x, z; for (let t = 0; t <= trip.ends; t += 0.5) { trip.at(t, o); if (t) assert.ok(Math.hypot(o.x - x, o.z - z) < 3.2, `jumps at ${t}`); assert.ok(Math.abs(o.yawRate) < 0.27, `spins at ${t}: ${o.yawRate}`); ({ x, z } = o); assert.ok(Math.hypot(x - MOORING.x, z - MOORING.z) > CLEAR + 12, `at the lifeboat at ${t}`); }
  assert.ok(Math.hypot(x - BERTHS.mary.x, z - BERTHS.mary.z) < 0.1);
});
test('she lies clear of the Scillonian ahead of whose bow she berths', () => {
  for (const s of SCILLONIANS) { const b = berthFor(s.dims), along = (p) => p.x * Math.sin(b.heading) + p.z * Math.cos(b.heading); assert.ok(along(BERTHS.mary) - boat.dims.length / 2 - (along(b) + s.dims.length / 2) > 2, s.name); }
});
test('there is water under her keel on the lowest tide she goes out on', async () => {
  const map = await Heights.load(async (n) => new Response(await readFile(new URL(`../public/scilly/${n}`, import.meta.url)))), low = -0.6; let at = null, near = 1e9;
  for (let t = 0; t < trip.ends; t += 4) {
    trip.at(t, o); if (!at || Math.hypot(o.x - at.x, o.z - at.z) > 50) { at = { x: o.x, z: o.z }; for (let i = 0; i < 4; i++) await map.want(o.x, o.z, 80); }
    const s = Math.sin(o.heading), c = Math.cos(o.heading); for (const l of [-6, 0, 6]) near = Math.min(near, low - map.at(o.x + s * l, o.z + c * l)); assert.ok(near > boat.dims.draught, `aground at ${t} s, ${o.x.toFixed(0)}, ${o.z.toFixed(0)}`);
  }
});

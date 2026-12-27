// The Scillonians' way in to St Mary's: between the buoys, starboard side to, clear of the quay and of the gigs.
import test from 'node:test';
import assert from 'node:assert/strict';
import { existsSync } from 'node:fs';
import { SCILLONIANS } from '../src/boats/scillonians/index.js';
import { inService, liveryFor } from '../src/boats/schema.js';
import { passage, berthFor, QUAY, KNOT } from '../src/boats/scillonians/passage.js';
import { clearToSail } from '../src/boats/scillonians/traffic.js';
import { Course, TRAINING } from '../src/race/courses.js';

const o = {};
// Metres from a point to her side, 0 inside it.
const gap = (run, dims, t, p) => {
  run.at(t, o);
  const dx = p.x - o.x, dz = p.z - o.z, s = Math.sin(o.heading), c = Math.cos(o.heading);
  return Math.hypot(Math.max(0, Math.abs(dx * s + dz * c) - dims.length / 2), Math.max(0, Math.abs(dx * c - dz * s) - dims.beam / 2));
};

for (const b of SCILLONIANS) {
  test(`${b.name} berths starboard side to and keeps clear of the quay`, () => {
    const run = passage(b.dims, { stay: 600 }), berth = berthFor(b.dims);
    run.at(run.arrives + 1, o);
    assert.ok(Math.hypot(o.x - berth.x, o.z - berth.z) < 0.5);
    const mid = { x: (QUAY.root.x + QUAY.head.x) / 2, z: (QUAY.root.z + QUAY.head.z) / 2 };
    const port = (mid.x - o.x) * Math.cos(o.heading) - (mid.z - o.z) * Math.sin(o.heading);
    assert.ok(port < 0, 'the quay is to starboard');
    for (let t = 0; t < run.ends; t += 2) {
      for (const k of [0, 0.25, 0.5, 0.75, 1]) {
        const p = { x: QUAY.root.x + (QUAY.head.x - QUAY.root.x) * k, z: QUAY.root.z + (QUAY.head.z - QUAY.root.z) * k };
        assert.ok(gap(run, b.dims, t, p) > 0.4, `touches the quay at ${t} s`);
      }
    }
  });

  test(`${b.name} turns gently and keeps the harbour's 3 knots`, () => {
    const run = passage(b.dims, { stay: 60 });
    for (let t = 0; t < run.ends; t += 1) {
      run.at(t, o);
      assert.ok(Math.abs(o.yawRate) < (2.2 * Math.PI) / 180, `spins at ${t} s`);
      if (o.x > 60 && o.z > -1300 && o.z < -700) assert.ok(Math.abs(o.speed) < 3.1 * KNOT, `${(o.speed / KNOT).toFixed(1)} knots in the harbour`);
    }
  });

  test(`${b.name} never comes near a gig on the training course`, () => {
    const run = passage(b.dims, { stay: 1200 }), c = new Course(TRAINING);
    for (let v = 1.5; v <= 5; v += 0.5) {
      for (let t = 0; t < 900; t += 3) assert.ok(gap(run, b.dims, run.arrives - 540 + t, c.at(v * t)) > 150, `inbound, gig at ${v} m/s`);
      for (let s = 0; s < 7700; s += 200) {
        if (!clearToSail(c.at(s))) continue;
        for (let t = 0; t < 1400; t += 5) assert.ok(gap(run, b.dims, run.sails + t, c.at(s + v * t)) > 100, `outbound, gig at ${v} m/s from ${s} m`);
      }
    }
  });

  test(`${b.name} has a model for every livery`, async () => {
    for (const l of b.liveries) {
      const file = b.liveries.length > 1 ? `${b.id}-${l.model ?? l.from}` : b.id;
      for (const tail of ['', '-far']) assert.ok(existsSync(new URL(`../public/models/scillonians/${file}${tail}.glb`, import.meta.url)), file + tail);
    }
  });
}

test('the right ship for the year', () => {
  const on = (y) => SCILLONIANS.filter((b) => inService(b, y)).map((b) => b.id);
  assert.deepEqual(on(1935), ['scillonian-i']);
  assert.deepEqual(on(1970), ['scillonian-ii']);
  assert.equal(on(1956)[0], 'scillonian-ii');
  assert.equal(on(1977)[0], 'scillonian-iii');
  assert.deepEqual(on(1985), ['scillonian-iii']);
  assert.deepEqual(on(2026), ['scillonian-iii']);
  assert.deepEqual(on(2027), ['scillonian-iv']);
  assert.equal(liveryFor(SCILLONIANS.find((b) => b.id === 'scillonian-iii'), 1995).model, 1990);
});

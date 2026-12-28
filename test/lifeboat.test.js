import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import { test } from 'node:test';
import { SCILLONIANS } from '../src/boats/scillonians/index.js';
import { passage } from '../src/boats/scillonians/passage.js';
import { COURSES, Course } from '../src/race/courses.js';
import { Heights } from '../src/scilly/heights.js';
import { aroundLifeboat, CLEAR, floated, heading, LEAD, LONG, MOORING, sternAt } from '../src/scenery/lifeboat.js';

test('the lifeboat lies head to wind, her stem short of the buoy', () => {
  for (const from of [0, 90, 225, 340]) {
    const turn = heading(from, 0), a = (from * Math.PI) / 180, s = sternAt(turn);
    assert.ok(Math.cos(turn) * Math.sin(a) - Math.sin(turn) * Math.cos(a) > 0.98, `points into a wind from ${from}`);
    const stem = [s.x + Math.cos(turn) * LONG, s.z + Math.sin(turn) * LONG];
    assert.ok(Math.abs(Math.hypot(stem[0] - MOORING.x, stem[1] - MOORING.z) - LEAD) < 1e-9);
  }
});

test('she takes up the slope of the water under her', () => {
  const turn = 0.7, at = sternAt(turn), mid = [at.x + Math.cos(turn) * 8.6, at.z + Math.sin(turn) * 8.6];
  const f = floated((x, z) => 1.5 + 0.02 * ((x - mid[0]) * Math.cos(turn) + (z - mid[1]) * Math.sin(turn)) - 0.03 * (-(x - mid[0]) * Math.sin(turn) + (z - mid[1]) * Math.cos(turn)), at, turn);
  assert.ok(Math.abs(f.y - 1.5) < 1e-9 && Math.abs(f.pitch - 0.02) < 1e-9 && Math.abs(f.roll + 0.03) < 1e-9);
});

test('there is water under her at the lowest tide, all round her swing', async () => {
  const map = await Heights.load(async (name) => new Response(await readFile(new URL(`../public/scilly/${name}`, import.meta.url))));
  await map.want(MOORING.x, MOORING.z, 80);
  for (let a = 0; a < 6.28; a += 0.2) for (let r = 0; r <= LONG + LEAD + 2; r += 2) assert.ok(map.at(MOORING.x + r * Math.cos(a), MOORING.z + r * Math.sin(a)) < -2.91 - 1.78 - 0.5);
});

test('the Scillonians and the races pass clear of her swing', () => {
  const far = LONG + LEAD + 10, o = {};
  for (const { dims, name } of SCILLONIANS) {
    const run = passage(dims, { stay: 600 });
    for (let t = 0; t < run.ends; t += 2) {
      run.at(t, o); const dx = MOORING.x - o.x, dz = MOORING.z - o.z, s = Math.sin(o.heading), c = Math.cos(o.heading);
      assert.ok(Math.hypot(Math.max(0, Math.abs(dx * s + dz * c) - dims.length / 2), Math.max(0, Math.abs(dx * c - dz * s) - dims.beam / 2)) > far, `${name} at ${t} s`);
    }
  }
  for (const d of COURSES) { const course = new Course(d); for (let s = 0; s < course.length; s += 5) { const p = course.at(s); assert.ok(Math.hypot(p.x - MOORING.x, p.z - MOORING.z) > far + 40, `${d.id} at ${s} m`); } }
});

test('launches that follow a race go round her, and only once she is there', () => {
  const p = aroundLifeboat(MOORING.x - 6, MOORING.z + 8, 2026);
  assert.ok(Math.abs(Math.hypot(p.x - MOORING.x, p.z - MOORING.z) - CLEAR) < 1e-9 && p.x < MOORING.x);
  assert.deepEqual(aroundLifeboat(MOORING.x - 6, MOORING.z + 8, 1990), { x: MOORING.x - 6, z: MOORING.z + 8 });
});

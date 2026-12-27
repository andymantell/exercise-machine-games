import test from 'node:test';
import assert from 'node:assert/strict';
import { GigCrew } from '../src/race/rowing.js';
import { Machine } from '../src/game/machine.js';
import { createHull } from '../src/sea/hull.js';
import { bearingOf, headingOf } from '../src/app/grid.js';
import { GIGS } from '../src/boats/gigs/index.js';

const flat = { sample: (x, z, t, o = {}) => Object.assign(o, { y: 0, nx: 0, ny: 1, nz: 0, vx: 0, vy: 0, vz: 0, depth: 20 }) };
const gig = GIGS[0];

function row(seconds, { watts = 200, spm = 32, aim, override, bearing = 90 } = {}) {
  const hull = createHull({ ...gig.dims, mass: gig.mass ?? 950 }), machine = new Machine();
  Object.assign(machine, { auto: true, autoRate: spm, autoWatts: watts });
  hull.place(0, 0, headingOf(bearing));
  const crew = new GigCrew(hull, gig, machine), dt = 1 / 120;
  for (let t = 0; t < seconds; t += dt) { machine.update(dt); crew.step(dt, flat, t, { aim, override }); hull.step(dt, flat, t); }
  return { hull, crew };
}

test('rowing drives her forward, straight, and harder is faster', () => {
  const easy = row(60, { watts: 100 }), hard = row(60, { watts: 300 });
  assert.ok(easy.crew.speed > 1.5 && hard.crew.speed > easy.crew.speed + 0.5, `${easy.crew.speed} then ${hard.crew.speed}`);
  assert.ok(hard.hull.position.x > 150 && Math.abs(hard.hull.position.z) < 0.5, 'east on 090');
});

test('the cox brings her round to the mark, and starboard is starboard', () => {
  const { hull } = row(90, { bearing: 90, aim: { x: 0, z: -5000 } });
  assert.ok(Math.abs(((bearingOf(hull.heading) + 180) % 360) - 180) < 8, `steering ${bearingOf(hull.heading)}`);
  const turn = row(12, { bearing: 90, override: 1 }).hull;
  assert.ok(bearingOf(turn.heading) > 95 && bearingOf(turn.heading) < 270, `from 090 to ${bearingOf(turn.heading)}`);
});

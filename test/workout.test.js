import test from 'node:test';
import assert from 'node:assert/strict';
import { Workout, ergSpeed } from '../src/workout/engine.js';
import { SESSIONS, planOf } from '../src/workout/sessions.js';

const byId = (id) => SESSIONS.find((s) => s.id === id);

test('erg speed matches Concept2: 2:00 per 500 m is 203 W', () => {
  // pace 120 s / 500 m = 0.24 s/m; watts = 2.8 / 0.24^3 = 202.5
  assert.ok(Math.abs(500 / ergSpeed(202.5) - 120) < 0.05);
  assert.equal(ergSpeed(0), 0);
});

test('a timed block ends on its mark and the next begins with the leftover time', () => {
  const w = new Workout(planOf(byId('int-quick'), { warmup: false }));
  for (let i = 0; i < 41; i++) w.update(1, 200);
  assert.equal(w.index, 1);
  assert.ok(Math.abs(w.blocks[0].elapsed - 40) < 1e-9);
  assert.ok(Math.abs(w.blocks[1].elapsed - 1) < 1e-9);
});

test('a distance block ends at its distance', () => {
  const w = new Workout(planOf(byId('int-8x500'), { warmup: false }));
  const v = ergSpeed(200);
  w.update(500 / v + 0.5, 200);
  assert.equal(w.index, 1);
  assert.ok(Math.abs(w.blocks[0].metres - 500) < 1e-6);
  assert.ok(Math.abs(w.blocks[1].elapsed - 0.5) < 1e-6);
});

test('not rowing in a distance block makes no progress', () => {
  const w = new Workout(planOf(byId('dist-2k'), { warmup: false }));
  w.update(30, 0);
  assert.equal(w.index, 0);
  assert.equal(w.left().dist, 2000);
});

test('whole sessions finish, with warm-up and cool-down', () => {
  for (const s of SESSIONS) {
    if (s.blocks.some((b) => !b.time && !b.dist)) continue; // open blocks never end on their own
    const w = new Workout(planOf(s));
    for (let i = 0; i < 4 * 3600 && !w.done; i++) w.update(1, 180);
    assert.ok(w.done, s.id);
  }
});

test('targets scale from the steady watts', () => {
  const w = new Workout(planOf(byId('int-4x4'), { warmup: false }), { steadyWatts: 200 });
  assert.deepEqual(w.target(), { lo: 230, hi: 280, name: 'hard' });
  assert.equal(w.target(w.blocks[1]), null); // rest
});

test('4 x 4 has three rests, none at the end', () => {
  const b = planOf(byId('int-4x4'), { warmup: false });
  assert.equal(b.length, 7);
  assert.equal(b.at(-1).kind, 'work');
});

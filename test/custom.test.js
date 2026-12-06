import test from 'node:test';
import assert from 'node:assert/strict';
import { cleanCustom, customBlocks, customProblem, customSession, loadCustoms, parseTime, saveCustoms } from '../src/workout/custom.js';
import { Workout, ergSpeed } from '../src/workout/engine.js';
import { planOf } from '../src/workout/sessions.js';

test('times read as minutes or m:ss', () => {
  assert.equal(parseTime('4'), 240);
  assert.equal(parseTime('4:30'), 270);
  assert.equal(parseTime('0:40'), 40);
  assert.equal(parseTime('90s'), 90);
  assert.equal(parseTime('1.5'), 90);
  assert.equal(parseTime('soon'), null);
});

test('rows become blocks, with no rest after the last piece', () => {
  const c = cleanCustom({ rows: [{ reps: 3, amount: 240, effort: 'hard', rest: 120 }, { reps: 2, by: 'dist', amount: 500, effort: 'max', rest: 60 }] });
  const b = customBlocks(c);
  assert.equal(b.filter((x) => x.kind === 'work').length, 5);
  assert.equal(b.filter((x) => x.kind === 'rest').length, 4);
  assert.equal(b.at(-1).kind, 'work');
  assert.equal(b.at(-1).dist, 500);
  assert.equal(b[0].time, 240);
  assert.equal(b[0].label, '4 min 1/5');
});

test('nonsense is clamped to the limits', () => {
  const c = cleanCustom({ rows: [{ reps: 500, amount: -3, effort: 'warp', rest: 99999 }] });
  assert.deepEqual(c.rows[0], { reps: 30, by: 'time', amount: 10, effort: 'hard', rest: 600 });
});

test('a custom session runs to the end', () => {
  const s = customSession(cleanCustom({ rows: [{ reps: 2, amount: 60, effort: 'hard', rest: 30 }, { reps: 1, by: 'dist', amount: 300, effort: 'steady', rest: 0 }] }));
  const w = new Workout(planOf(s));
  for (let t = 0; t < 2000 && !w.done; t++) w.update(1, 200);
  assert.ok(w.done);
  assert.equal(w.blocks.length, 7); // warm-up, 1 min, rest, 1 min, rest, 300 m, cool-down
  assert.ok(Math.abs(w.blocks.at(-2).metres - 300) < 1e-6);
  assert.ok(ergSpeed(200) > 0);
});

test('under 14: easy or steady, timed, 30 minutes at most', () => {
  const ok = cleanCustom({ rows: [{ reps: 3, amount: 480, effort: 'steady', rest: 60 }] }); // 24 + 2 min
  assert.equal(customProblem(ok, 11), null);
  assert.equal(customSession(ok).young, true);
  assert.match(customProblem(cleanCustom({ rows: [{ reps: 4, amount: 240, effort: 'hard', rest: 60 }] }), 11), /easy or steady/);
  assert.match(customProblem(cleanCustom({ rows: [{ reps: 2, by: 'dist', amount: 500, effort: 'steady' }] }), 11), /timed/);
  assert.match(customProblem(cleanCustom({ rows: [{ reps: 4, amount: 480, effort: 'steady', rest: 60 }] }), 11), /30 minutes/);
  assert.equal(customProblem(cleanCustom({ rows: [{ reps: 4, amount: 240, effort: 'hard', rest: 60 }] }), 0), null);
});

test('customs are kept between visits', () => {
  const m = new Map(), store = { getItem: (k) => m.get(k) ?? null, setItem: (k, v) => m.set(k, v) };
  const c = cleanCustom({ rows: [{ reps: 5, amount: 180 }] });
  saveCustoms([c], store);
  assert.deepEqual(loadCustoms(store), [c]);
});

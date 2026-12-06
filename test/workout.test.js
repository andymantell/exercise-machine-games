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

import { MachineLog } from '../src/workout/machine-log.js';

test('machine log: a Concept2 session keeps its drag factor and says the watts are measured', () => {
  const log = new MachineLog();
  log.use({ name: 'PM5 430', powerSource: 'measured' });
  for (const d of [118, 120, 122]) log.sample({ dragFactor: d, power: 180 });
  assert.equal(log.now(), 'Drag factor 122');
  const d = log.describe();
  assert.equal(d.machine, 'PM5 430');
  assert.equal(d.setting, 'Drag factor 120 (118–122).');
  assert.match(d.power, /measured by the monitor/);
});

test('machine log: a machine with a level and no power is marked as estimated', () => {
  const log = new MachineLog();
  log.use({ name: 'X', powerSource: 'machine' });
  log.sample({ resistance: 6, strokeRate: 24 });
  assert.equal(log.now(), 'Level 6');
  assert.equal(log.power, 'estimated');
  assert.equal(log.describe().setting, 'Level 6.');
  log.sample({ resistance: 6, power: 150 });
  assert.equal(log.power, 'machine');
});

test('machine log: no machine', () => {
  const log = new MachineLog();
  assert.equal(log.power, 'none');
  assert.equal(log.describe().setting, '');
  assert.equal(log.now(), '');
});

import { Coach } from '../src/workout/coach.js';

test('time in band: counted per block, and intensity scales the band', () => {
  const plan = planOf(byId('steady-10'), { warmup: false });
  const w = new Workout(plan, { steadyWatts: 100 });
  assert.deepEqual(w.target(), { lo: 85, hi: 100, name: 'steady' });
  for (let i = 0; i < 300; i++) w.update(1, 90);
  for (let i = 0; i < 300; i++) w.update(1, 70);
  assert.ok(Math.abs(w.summary()[0].band - 0.5) < 1e-9);
  const up = new Workout(plan, { steadyWatts: 100, intensity: 120 });
  assert.deepEqual(up.target(), { lo: 102, hi: 120, name: 'steady' });
});

test('coach: calls each block, then "dig in" after a while under target, and not again too soon', () => {
  const said = [];
  const c = new Coach((t, tone) => said.push(tone));
  const w = new Workout(planOf(byId('steady-10'), { warmup: false }), { steadyWatts: 150 });
  const run = (s, watts) => { for (let i = 0; i < s * 10; i++) { w.update(0.1, watts); c.update(0.1, w, watts); } };
  run(5, 60);
  assert.deepEqual(said, ['go']);
  run(10, 60); // past the grace and 4 s off: one call
  assert.deepEqual(said, ['go', 'low']);
  run(4, 60); // still low, but within the quiet time
  assert.deepEqual(said, ['go', 'low']);
  run(10, 140); // back in band
  assert.deepEqual(said, ['go', 'low', 'good']);
});

import { cleanRider, loadRiders, saveRiders, learnedSteady } from '../src/workout/riders.js';
import { sessionsFor } from '../src/workout/sessions.js';

test('riders: stored and cleaned, with one default', () => {
  const mem = new Map();
  const storage = { getItem: (k) => mem.get(k) ?? null, setItem: (k, v) => mem.set(k, v) };
  const r = loadRiders(storage);
  assert.equal(r.list.length, 1);
  r.list.push(cleanRider({ name: 'Kid', age: '11', steadyWatts: '55', intensity: 87 }));
  r.last = r.list[1].id;
  saveRiders(r, storage);
  const back = loadRiders(storage);
  assert.deepEqual(back.list[1], { ...r.list[1], age: 11, steadyWatts: 55, intensity: 85 });
  assert.equal(back.last, r.list[1].id);
});

test('under 14: only free rows and steady rows up to 30 minutes', () => {
  const ids = sessionsFor(11).map((s) => s.id);
  assert.deepEqual(ids, ['just-row', 'steady-10', 'steady-20', 'steady-30']);
  assert.equal(sessionsFor(0).length, sessionsFor(40).length);
});

test('steady watts are raised by ten minutes above the band in a steady row, never lowered', () => {
  const s = byId('steady-20');
  const rider = cleanRider({ steadyWatts: 100 });
  const hard = new Workout(planOf(s, { warmup: false }), { steadyWatts: 100 });
  for (let i = 0; i < 1200; i++) hard.update(1, i < 600 ? 90 : 112);
  assert.deepEqual(learnedSteady(rider, hard, s), { from: 100, to: 112 });
  const easy = new Workout(planOf(s, { warmup: false }), { steadyWatts: 100 });
  for (let i = 0; i < 1200; i++) easy.update(1, 70);
  assert.equal(learnedSteady(rider, easy, s), null);
  assert.equal(learnedSteady(rider, hard, byId('int-4x4')), null);
});

test('coach: a young rower is praised in band and never told to push', () => {
  const said = [];
  const c = new Coach((t, tone) => said.push(tone), { young: true });
  const w = new Workout(planOf(byId('steady-10'), { warmup: false }), { steadyWatts: 60 });
  const run = (s, watts) => { for (let i = 0; i < s * 10; i++) { w.update(0.1, watts); c.update(0.1, w, watts); } };
  run(60, 20);
  assert.deepEqual(said, ['go']);
  run(45, 55);
  assert.deepEqual(said, ['go', 'good']);
});

test('blockAfter looks ahead through the blocks', () => {
  const w = new Workout(planOf(byId('int-4x4'), { warmup: false }));
  assert.equal(w.blockAfter(10, 150).kind, 'work');
  assert.equal(w.blockAfter(250, 150).kind, 'rest');
  assert.equal(w.blockAfter(370, 150).label, 'Hard 2/4');
  assert.equal(w.blockAfter(5000, 150), null);
  w.update(200, 150);
  assert.equal(w.blockAfter(50, 150).kind, 'rest');
});

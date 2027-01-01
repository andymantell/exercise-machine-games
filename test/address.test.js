import test from 'node:test';
import assert from 'node:assert/strict';
import { addressOf } from '../src/app/address.js';
import { conditionsFor } from '../src/sea/when.js';
import { resolve } from '../src/race/ui.js';
import { CONDITIONS, seaFrom, seaWord } from '../src/sea/conditions.js';
import { cleanCustom, customFrom, customWord } from '../src/workout/custom.js';

test('the address says how things stand, and keeps the switches it does not know', () => {
  const s = addressOf(new URLSearchParams('go&detail=2&race=nut-rock&fly=1,2'), { row: 'train', cam: null, fly: '3.5,2,1', time: '11:30' });
  assert.equal(s, 'detail=2&row=train&fly=3.5,2,1&time=11:30');
  assert.equal(new URLSearchParams(s).get('fly'), '3.5,2,1');
  assert.equal(addressOf(new URLSearchParams(''), {}), '');
});

test('the tide of one moment can be had again from an address', () => {
  const now = new Date('2026-12-29T18:52Z'), then = conditionsFor(CONDITIONS.fresh, { year: new Date().getFullYear(), now }), c = resolve({ course: 'nut-rock', year: 2026, sea: 'fresh', tide: then.moment }).sea; // the sun is that of this year's race day, whichever year it is
  assert.equal(then.moment, '2026-12-29T18:50');
  assert.deepEqual([c.tide, c.date, c.time], [then.tide, then.date, then.time]);
});

test('a live sea keeps its day and hour in an address, and so its sun', () => {
  const live = { ...CONDITIONS.fresh, live: true, date: '2026-12-29', time: '13:10' }, c = seaFrom(seaWord(live));
  assert.deepEqual([c.live, c.date, c.time, c.wind, c.swell[0].hs], [true, '2026-12-29', '13:10', { ...live.wind, hs: undefined }, live.swell[0].hs]);
});

test('a session of your own goes into an address and comes back', () => {
  const c = cleanCustom({ rows: [{ reps: 4, amount: 240, effort: 'hard', rest: 120 }, { reps: 1, by: 'dist', amount: 500, effort: 'steady', rest: 0 }] });
  assert.deepEqual(cleanCustom({ rows: customFrom(customWord(c)) }).rows, c.rows);
  assert.equal(customFrom('just-row'), null); assert.equal(customFrom(null), null);
});

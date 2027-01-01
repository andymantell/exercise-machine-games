// The smoke from the chimneys (src/scenery/smoke.js) and where it comes out (tools/scenery/flues.mjs).
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import test from 'node:test';
import { WIDE, share, smoking } from '../src/scenery/smoke.js';
import { FILE, flues, text } from '../tools/scenery/flues.mjs';

test('smoke comes out of the chimneys as the houses are drawn: after changing a house, run node tools/scenery/flues.mjs', async () => {
  const all = await flues(3); assert.equal(text(all), readFileSync(FILE, 'utf8')); assert.ok(all.pots.length > 500 && all.pots.every((r) => r.length === WIDE && r.every(Number.isFinite)));
});

test('more fires in winter and in the evening, few in summer, and the same ones on the same day', () => {
  const n = (d, t) => smoking(d, t).length; assert.ok(n('2027-01-15', '19:00') > 300); assert.ok(n('2027-07-15', '19:00') < 60); assert.ok(n('2027-01-15', '19:00') > n('2027-01-15', '13:00') && n('2027-01-15', '13:00') > n('2027-01-15', '04:00'));
  assert.deepEqual(smoking('2027-03-02', '18:00'), smoking('2027-03-02', '18:00')); const noon = new Set(smoking('2027-03-02', '12:00').map(String)), night = new Set(smoking('2027-03-02', '19:00').map(String)); assert.ok([...noon].every((k) => night.has(k)), 'a fire lit at noon is still lit in the evening');
  for (let m = 1; m <= 12; m++) for (const t of ['00:00', '08:30', '23:50']) { const s = share(`2027-${String(m).padStart(2, '0')}-28`, t); assert.ok(s >= 0 && s <= 0.6); }
});

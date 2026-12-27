// The tide against published tables, and the sea marks.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { localTime, tideFor, turns } from '../src/scilly/tide.js';
import { rhythm, shine } from '../src/scilly/lights.js';
import { BEACONS, BUOYS } from '../src/scilly/marks-data.js';

test('high and low water match the published tables within a quarter of an hour and 15 cm', () => {
  // tidetimes.org.uk, St Mary's, British Summer Time, metres above chart datum (3.20 m below mean sea level).
  const tables = { '2025-05-10': [['04:13', 5.04], ['10:39', 1.28], ['16:33', 5.08], ['22:54', 1.3]], '2025-06-24': [['04:12', 5.21], ['10:38', 1.07], ['16:39', 5.35], ['23:11', 0.94]] };
  for (const [date, rows] of Object.entries(tables)) {
    const ours = turns(localTime(date, '00:00'));
    rows.forEach(([time, height], i) => {
      assert.ok(Math.abs(ours[i].time - localTime(date, time)) < 15 * 60e3, `${date} ${time}`);
      assert.ok(Math.abs(ours[i].level + 3.2 - height) < 0.15, `${date} ${time}: ${ours[i].level + 3.2}`);
    });
  }
});
test('a race gets its level, its hour from high water and its range', () => {
  const ebb = tideFor('2024-05-04', '17:43'), top = tideFor('2024-05-04', '14:43');
  assert.ok(Math.abs(top.hour) < 0.1 && Math.abs(ebb.hour - 3) < 0.1);
  assert.ok(top.level > ebb.level && ebb.range > 3 && ebb.range < 4);
});
test('lights keep the rhythm on the chart', () => {
  const count = (text) => { const r = rhythm(text); let n = 0, was = 0; for (let t = 0; t < r.period; t += 0.02) { const on = shine(r, t) > 0.5; if (on && !was) n++; was = on; } return n; };
  assert.equal(count('Fl(2) 15s'), 2);
  assert.equal(count('Q(9) 15s'), 9);
  assert.equal(count('Q(6)+LFl 15s'), 7);
  assert.equal(shine(rhythm('F'), 3.3), 1);
});
test('every mark has a rhythm we can read and one id', () => {
  const all = [...BUOYS, ...BEACONS];
  assert.equal(new Set(all.map((m) => m.id)).size, all.length);
  for (const m of all) if (m.light) { const r = rhythm(m.light[0]), [at, on] = r.flashes.at(-1); assert.ok(at + on <= r.period, m.id); }
});

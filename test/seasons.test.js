import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import test from 'node:test';
import { Squares } from '../src/scenery/squares.js';
import { dateFor, dateOf, dayOf, gardenState, kindNow, NARCISSI, seasonOf, setGarden } from '../src/scenery/season.js';
import { codes, coastal, kindOf, rasterize } from '../src/scenery/flowerland.js';

test('days and dates turn into each other', () => {
  for (const d of ['01-01', '02-28', '03-01', '07-31', '12-31']) assert.equal(dateOf(dayOf(d)), d);
  assert.equal(dayOf('2027-01-01'), 1); assert.equal(dayOf('12-31'), 365); assert.equal(dayOf('2028-02-29'), dayOf('03-01'));
});

test('without a date, and at midsummer, the bracken and the grass are as modelled', () => {
  for (const d of [null, '2026-06-20', '2026-07-10']) { const s = seasonOf(d); assert.ok(s.dead === 0 && Math.abs(s.tall - 1) < 1e-9 && s.lush === 0 && s.leaf === 0 && s.bloom.every((v) => v < 0.05), `${d}`); }
  assert.equal(gardenState(null), ''); assert.equal(seasonOf(null).thrift, 0);
});

test('each plant has its months', () => {
  const on = (d) => seasonOf(`2026-${d}`), named = (d, n) => on(d).bloom[NARCISSI.findIndex((k) => k.name === n)];
  assert.ok(named('01-15', "Soleil d'Or") > 0.9 && named('04-01', "Soleil d'Or") === 0 && named('03-20', 'Geranium') > 0.8);
  assert.ok(on('05-15').thrift > 0.9 && on('10-01').thrift === 0 && on('01-01').thrift === 0);
  assert.ok(on('08-20').heather === 1 && on('05-01').heather === 0);
  assert.ok(on('01-20').dead === 1 && on('01-20').tall < 0.5 && on('09-25').dead > 0.3 && on('09-25').dead < 0.6);
  let was = on('01-01'); for (let d = 2; d <= 366; d++) { const now = on(dateOf(((d - 1) % 365) + 1)); for (const k of ['dead', 'age', 'tall', 'thrift', 'heather', 'lush', 'leaf']) assert.ok(Math.abs(now[k] - was[k]) < 0.12, `${k} jumps on day ${d}`); was = now; }
});

test('the date is the sea\'s, unless the islands are to stay as drawn or a date is given', () => {
  const sea = { conditions: { date: '2026-02-14' } };
  assert.equal(dateFor({}, sea), '2026-02-14'); assert.equal(dateFor({ season: 'drawn' }, sea), null); assert.equal(dateFor({ season: '2026-05-10' }, sea), '2026-05-10'); assert.equal(dateFor({}, null), null);
});

test('garden plants out of their months are made as something else, and that exists', () => {
  const files = Object.fromEntries(['buildings', 'quays', 'walls'].map((n) => [n, JSON.parse(readFileSync(new URL(`../public/scenery/${n}.json`, import.meta.url)))])), all = new Squares(files);
  setGarden(gardenState('2026-08-01')); assert.equal(kindNow('agapanthus'), 'agapanthus'); assert.equal(kindNow('brownfern'), 'fern');
  setGarden(gardenState('2026-01-01')); assert.equal(kindNow('agapanthus'), 'agapleaves'); assert.equal(kindNow('fern'), 'brownfern'); assert.equal(kindNow('bluebells'), null); assert.equal(kindNow('leafy'), 'leafy');
  setGarden(); assert.equal(kindNow('brownfern'), 'brownfern');
  const job = { kind: 'built', side: 62.5, level: 2, year: 2026, key: `${Math.floor(1158 / 62.5)},${Math.floor(-1071 / 62.5)}` }, size = (season) => all.build({ ...job, season }).index.length; // Rocky Hill's field of narcissi
  const drawn = size(''), winter = size(gardenState('2026-01-15')), summer = size(gardenState('2026-07-10')); assert.ok(winter > summer * 1.5, `${winter} ${summer}`); assert.equal(size(''), drawn);
});

test('flower fields and the coast are marked in the map of kinds and read back', () => {
  const size = 60, kinds = new Uint8Array(size * size).fill(7); for (let i = 0; i < size * 5; i++) kinds[i] = 0; // sea along the north
  kinds[20 * size + 20] = 9; const grid = { X0: 0, Z0: 0, CELL: 4 };
  rasterize(kinds, size, [[3, 5, 400, 600, 1600, 600, 1600, 1400, 400, 1400]], grid); const at = kinds[22 * size + 22]; // decimetres
  assert.ok(at >= 64); assert.equal(kindOf(at), 7); assert.deepEqual(codes(at), { kind: 3, way: 5 }); assert.equal(kinds[20 * size + 20], 9, 'paving stays'); assert.equal(codes(7), null);
  const near = new Uint8Array(size * size).fill(4); for (let i = 0; i < size * 5; i++) near[i] = 0; coastal(near, size);
  assert.ok(near[7 * size + 30] === 36 && near[55 * size + 30] === 4); assert.equal(kindOf(36), 4);
});

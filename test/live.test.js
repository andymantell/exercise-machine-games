// The live sea: reading the Met Office's files, and what the game makes of them (src/sea/live.js, docs/sea.md).
import test from 'node:test';
import assert from 'node:assert/strict';
import { describe, entry, find, liveConditions, measured, upwave } from '../src/sea/live.js';
import { CONDITIONS, seaFrom, seaWord } from '../src/sea/conditions.js';
import { conditionsFor } from '../src/race/when.js';
import { sunAt } from '../src/sea/sun.js';

// A node of the tree that lists a file's blocks, as HDF5's file format (version 1 B-trees, node type 1) lays it out.
function node(level, blocks) {
  const rank = blocks[0].at.length, step = 8 + 8 * (rank + 1) + 8, d = new DataView(new ArrayBuffer(24 + blocks.length * step));
  d.setUint32(0, 0x54524545); d.setUint8(4, 1); d.setUint8(5, level); d.setUint16(6, blocks.length, true);
  blocks.forEach(({ at, size, address }, i) => {
    const k = 24 + i * step; d.setUint32(k, size, true);
    at.forEach((v, q) => d.setBigUint64(k + 8 + 8 * q, BigInt(v), true));
    d.setBigUint64(k + 8 + 8 * (rank + 1), BigInt(address), true);
  });
  return d;
}
const tiles = [[0, 0], [0, 128], [128, 0], [128, 128], [128, 256]].map((at, i) => ({ at, size: 100 + i, address: 5000 + i }));

test('one block is found in a file by its place, straight off or through a node above', () => {
  assert.deepEqual(entry(node(0, tiles), 0, [128, 128]), { level: 0, size: 103, address: 5003 });
  assert.equal(entry(node(0, tiles), 0, [64, 0]), null);
  assert.equal(entry(node(1, [tiles[0], tiles[2]]), 0, [0, 128]).address, 5000); // the one that starts before it
  const file = new Uint8Array(900); file.set(new Uint8Array(node(0, tiles).buffer), 333);
  assert.equal(find(new DataView(file.buffer), [128, 256]).address, 5004);
  assert.throws(() => find(new DataView(new ArrayBuffer(500)), [0, 0]), /not laid out/);
});

test('the open sea is read upwave of the islands', () => {
  const [lat, lon] = upwave(270); assert.ok(Math.abs(lat - 49.93) < 1e-6 && lon < -6.6 && lon > -6.7);
  assert.ok(upwave(0)[0] > 50.1 && upwave(0)[0] < 50.2);
});

test("the light vessel's last height is read from her newest file", async () => {
  const files = { '?list-type=2': '<Key>2026122814/seven_stones_a.csv</Key><Key>2026122815/seven_stones_a.csv</Key><Key>2026122815/other.csv</Key>',
    '2026122815/seven_stones_a.csv': 'timestep|significant_wave_height_heave\n2026-12-28T15:00:00Z|3.0\n' };
  const get = async (url) => new Response(Object.entries(files).find(([k]) => url.includes(k))[1]);
  assert.deepEqual(await measured(get, Date.parse('2026-12-28T16:10:00Z')), { hs: 3, at: Date.parse('2026-12-28T15:00:00Z') });
});

test('no Met Office, no live sea: it says so instead of guessing', async () => {
  await assert.rejects(liveConditions({ now: 0, get: async () => new Response('', { status: 404 }) }), /Met Office/);
});

const live = { name: 'Live now', live: true, date: '2026-12-28', time: '17:10', at: Date.parse('2026-12-28T17:00Z'), seen: null,
  wind: { speed: 9, from: 315, hs: 1.7 }, swell: [{ hs: 2.9, tp: 13, from: 281, spread: 25 }], cloud: 0.6, visibility: 20000, rain: 0 };

test('the live sea is put into words', () => {
  assert.equal(describe(live), 'Fresh breeze, force 5, from the north-west. The open sea is rough, 3.4 m, with 2.9 m of swell every 13 seconds from the west. Met Office models for 17:00.');
  assert.match(describe({ ...live, swell: [], wind: { speed: 0.2, from: 0, hs: 0 } }), /^Calm, force 0, .* smooth, 0\.0 m\. Met/);
});

test('a live sea after dark is rowed by the last of the light, on the tide as it is', () => {
  const now = new Date('2026-12-28T17:10Z'), c = conditionsFor(live, { year: 2026, tide: 'now', now });
  assert.equal(c.date, '2026-12-28'); assert.ok(c.waited.dark && sunAt(c.date, c.time).elevation >= 3 && c.time > '15:00');
  assert.equal(c.tide.level, conditionsFor(CONDITIONS.light, { year: 1983, tide: 'now', now }).tide.level);
  assert.deepEqual([c.wind, c.swell], [live.wind, live.swell]);
});

test('a sea goes into a web address and comes back', () => {
  const c = seaFrom(decodeURIComponent(encodeURIComponent(seaWord(live))));
  for (const k of ['wind', 'swell', 'cloud', 'visibility', 'rain']) assert.deepEqual(c[k], live[k]);
  assert.equal(seaFrom('rough'), CONDITIONS.rough); assert.equal(seaFrom('nonsense'), null); assert.equal(seaFrom(null), null);
  assert.equal(seaFrom(seaWord(CONDITIONS.light)).wind.hs, undefined);
});

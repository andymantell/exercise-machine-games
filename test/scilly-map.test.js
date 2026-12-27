// The map's heights against places whose height or position is known.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import { Heights } from '../src/scilly/heights.js';
import { fromGridRef } from '../src/app/grid.js';

const read = async (name) => new Response(await readFile(new URL(`../public/scilly/${name}`, import.meta.url)));
const map = await Heights.load(read);
const near = async (ref, r) => {
  const p = fromGridRef(ref);
  for (let i = 0; i < 6; i++) await map.want(p.x, p.z, r + 50);
  let hi = -Infinity;
  for (let z = -r; z <= r; z += 2) for (let x = -r; x <= r; x += 2) hi = Math.max(hi, map.at(p.x + x, p.z + z));
  return hi;
};

test('the highest ground is on St Mary\'s, about 50 m up', async () => {
  assert.ok(Math.abs(await near('SV91001210', 700) - 50) < 2);
});
test('Round Island, St Helen\'s and Bishop Rock are where they should be', async () => {
  assert.ok(await near('SV90201770', 150) > 30);
  assert.ok(await near('SV89901700', 300) > 35);
  assert.ok(await near('SV80690643', 40) > 0.5);
});
test('the Road, St Mary\'s Sound and the open sea are water', () => {
  for (const ref of ['SV89301200', 'SV88900950', 'SV85001800', 'SV97000500']) {
    const p = fromGridRef(ref);
    assert.ok(map.at(p.x, p.z) < -6, ref);
  }
});
test('no wave has been left standing offshore as a rock', () => {
  // South-east of Peninnis and north-west of Bryher there is nothing but deep water.
  for (const [ref, r] of [['SV92500850', 700], ['SV84001750', 700]]) {
    const p = fromGridRef(ref);
    for (let z = -r; z <= r; z += 8) for (let x = -r; x <= r; x += 8) assert.ok(map.at(p.x + x, p.z + z) < -8, `${ref} ${x} ${z}`);
  }
});
test('fine and base maps meet, and the far map carries on past the edge', async () => {
  const p = fromGridRef('SV89301200'), before = map.at(p.x, p.z);
  await map.want(p.x, p.z, 100);
  assert.ok(Math.abs(map.at(p.x, p.z) - before) < 0.5);
  assert.ok(map.at(-15000, 0) < -40 && map.at(9000, 9000) < -40);
});

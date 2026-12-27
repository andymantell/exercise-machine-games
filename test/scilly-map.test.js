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
test('the seabed surveys are in: the harbour has its depth, the flats dry and the channels do not', async () => {
  const at = async (x, z) => { await map.want(x, z, 60); return map.at(x, z); };
  assert.ok(await at(261, -944) < -4.5, 'the Scillonian\'s berth'); // she draws about 3 m
  const p = fromGridRef('SV88401320'); // sand between Tresco and Samson: dry at low water springs, awash at high
  const flat = await at(p.x, p.z);
  assert.ok(flat > -3.2 && flat < 2, `Tresco flats ${flat}`);
  const c = fromGridRef('SV89301200');
  assert.ok(await at(c.x, c.z) < -8);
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
test('the land is drawn once everywhere, however the eye moves, and in few pieces', async () => {
  const { LandMesh } = await import('../src/scilly/mesh.js');
  const land = new LandMesh(map, null), count = () => {
    const seen = new Map();
    for (const m of land.group.children) if (m.visible) {
      const size = m.geometry.boundingBox.max.y && Math.round(m.geometry.boundingBox.max.x / 256) * 256;
      for (let z = 0; z < size; z += 256) for (let x = 0; x < size; x += 256) { const k = `${m.position.x + x},${m.position.z + z}`; seen.set(k, (seen.get(k) ?? 0) + 1); }
    }
    return seen;
  };
  land.update({ x: 0, z: 0 }, Infinity);
  const cells = count().size;
  for (const [x, z] of [[0, 0], [900, -300], [2500, -2500], [-9000, 3500], [0, 0]]) for (let i = 0; i < 40; i++) {
    land.update({ x: x + i * 10, z }, 3);
    const seen = count();
    assert.ok([...seen.values()].every((n) => n === 1), 'drawn twice');
    assert.ok(seen.size >= cells * 0.8, `${seen.size} of ${cells}`);
  }
  assert.ok(land.group.children.filter((m) => m.visible).length < 700);
});

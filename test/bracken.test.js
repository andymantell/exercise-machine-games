import assert from 'node:assert/strict';
import test from 'node:test';
import { clump, plant } from '../src/scenery/bracken.js';
import { noiseTile } from '../src/scenery/ground.js';
import { offPath, pathTextures } from '../src/scenery/paths.js';

const noise = noiseTile(64), paths = pathTextures([[1, 10, 0, 120, 240, 120]]); // a track 2 m wide along z = 12

test('every drawing of a clump is whole, and plainer the farther it is for', () => {
  let last = Infinity;
  for (const [f, p] of [[5, 11], [5, 5], [4, 1]]) {
    const g = clump(f, p), n = g.attributes.position.count, ix = [...g.index.array];
    assert.ok(ix.every((i) => i >= 0 && i < n)); assert.ok(g.attributes.position.array.every(Number.isFinite)); assert.ok(ix.length < last); last = ix.length;
  }
});

test('bracken grows only on its own ground, off the tracks and the cliffs', () => {
  const on = (kindAt, heightAt) => plant(0, 0, { kindAt, heightAt, noise, paths }), many = on(() => 13, () => 10);
  assert.ok(many.place.length / 4 > 500);
  for (let i = 0; i < many.place.length; i += 4) assert.ok(offPath(paths, many.place[i], many.place[i + 2]) >= 0.45);
  assert.equal(on(() => 6, () => 10).place.length, 0); // mown grass
  assert.equal(on(() => 13, () => 1).place.length, 0); // the shore
  assert.equal(on(() => 13, (x) => 10 + x * 2).place.length, 0); // too steep
  assert.deepEqual(on(() => 13, () => 10), many); // the same each time
});

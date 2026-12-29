import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import test from 'node:test';
import { clump, onDeck, plant, tussock } from '../src/scenery/bracken.js';
import { noiseTile } from '../src/scenery/ground.js';
import { offStands, stand } from '../src/scenery/close.js';
import { Box3, Matrix4, Vector3 } from 'three';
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
  const on = (kindAt, heightAt) => plant(0, 0, { kindAt, heightAt, noise, paths }).bracken, many = on(() => 13, () => 10);
  assert.ok(many.place.length / 4 > 500);
  for (let i = 0; i < many.place.length; i += 4) assert.ok(offPath(paths, many.place[i], many.place[i + 2]) >= 0.45);
  assert.equal(on(() => 6, () => 10).place.length, 0); // mown grass
  assert.equal(on(() => 13, () => 1).place.length, 0); // the shore
  assert.equal(on(() => 13, (x) => 10 + x * 2).place.length, 0); // too steep
  assert.deepEqual(on(() => 13, () => 10), many); // the same each time
});

test('marram stands all over a dune, in tussocks, and some grass grows through bracken', () => {
  const on = (kind) => { const { bracken, tussock: t } = plant(0, 0, { kindAt: () => kind, heightAt: () => 10, noise, paths }); return [bracken.place.length / 4, t.place.length / 4]; };
  const [fern, grass] = on(13), [none, marram] = on(14); assert.equal(none, 0); assert.ok(marram > 300); assert.ok(grass > 50 && grass < fern);
  let last = Infinity; for (const a of [[30, 4, 0.0055], [18, 2, 0.013], [9, 1, 0.034]]) { const g = tussock(...a), n = g.attributes.position.count, ix = [...g.index.array]; assert.ok(ix.every((i) => i < n) && ix.length < last && g.attributes.position.array.every(Number.isFinite)); last = ix.length; }
});

test('nothing grows through a thing that stands there, whichever way it is turned', () => {
  const box = new Box3(new Vector3(-1, 0, -0.5), new Vector3(3, 1, 0.5)), it = stand(new Matrix4().makeRotationY(-Math.PI / 2).setPosition(100, 5, 20), box); // from +x towards +z
  assert.ok(Math.abs(it.x - 100) < 1e-6 && Math.abs(it.z - 21) < 1e-6); assert.equal(offStands([it], 100, 22.9), 0);
  assert.ok(Math.abs(offStands([it], 100, 24) - 1) < 1e-6 && Math.abs(offStands([it], 101.5, 21) - 1) < 1e-6); assert.equal(offStands([], 0, 0), Infinity);
});

test('nothing grows through the deck of Higher Town Quay', async () => {
  const { quays } = JSON.parse(await readFile(new URL('../public/scenery/quays.json', import.meta.url)));
  assert.ok(onDeck(quays, 3058, -5138)); assert.ok(!onDeck(quays, 3058, -5110)); assert.ok(!onDeck(quays, 3020, -5138));
});

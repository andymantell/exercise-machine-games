// Every building as it is close to, where most of the work in each is: that it can be made at all, soundly, with more to it than from further off. By far the longest
// of the tests, and longer with every house made by hand, so it is in three parts that can run side by side (photo-tools' tests.sh does).
import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { addBuilding, unpack } from '../src/scenery/buildings.js';
import { Mesh } from '../src/scenery/mesh.js';
import { DETAIL, LEAST, PLAIN } from '../src/scenery/squares.js';

const rows = JSON.parse(readFileSync(new URL('../public/scenery/buildings.json', import.meta.url))).buildings, PARTS = 3;
for (let part = 0; part < PARTS; part++) test(`every building close to, part ${part + 1}`, () => {
  let close = 0, far = 0;
  rows.forEach((row, i) => {
    if (i % PARTS !== part) return;
    const m = new Mesh(), plain = new Mesh(LEAST[PLAIN]); addBuilding(m, unpack(row), DETAIL); addBuilding(plain, unpack(row), PLAIN);
    let sum = 0; for (const k of ['position', 'normal', 'uv']) for (const v of m[k]) sum += v; // one that is no number leaves none
    assert.ok(Number.isFinite(sum), `building ${row[0]}: a corner that is not a number`); close += m.index.length; far += plain.index.length;
  });
  assert.ok(close > far * 2, `${close / 3} triangles close to, ${far / 3} from further off`);
});

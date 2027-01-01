// A mistake in one building made by hand must not keep the buildings round it from being built.
import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { MADE } from '../src/scenery/made/index.js';
import { CLOSE, DETAIL, Squares } from '../src/scenery/squares.js';

const read = (n) => JSON.parse(readFileSync(new URL(`../public/scenery/${n}.json`, import.meta.url)));

test('a building with a mistake in it stands as the map has it, its neighbours as ever, and it is named', () => {
  const files = { buildings: read('buildings'), quays: read('quays'), walls: read('walls') }, row = files.buildings.buildings.find((r) => typeof MADE[r[0]] === 'function'), id = row[0], own = MADE[id];
  const key = [(row[3] + row[11][0]) / 10, (row[4] + row[11][1]) / 10].map((v) => Math.floor(v / CLOSE)).join(), job = { kind: 'built', key, side: CLOSE, level: DETAIL, year: 2026 };
  const told = [], squares = new Squares(files, (what) => told.push(what));
  try {
    MADE[id] = () => {}; const without = squares.build(job).index.length;
    MADE[id] = (m) => { m.position.push(1, 2, 3); throw new Error('a mistake'); };
    const got = squares.build(job);
    assert.deepEqual(told, [`building ${id}`]); assert.ok(got.index.length > without); assert.equal(got.position.length / 4, got.uv.length / 2);
    assert.throws(() => new Squares(files).build(job), /a mistake/); // and in the tests it is not hidden
  } finally { MADE[id] = own; }
});

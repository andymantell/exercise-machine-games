// The files built from tools/scenery/own are as they would be built, and what one place's file says comes out as said.
import test from 'node:test';
import assert from 'node:assert/strict';
import { bytesOf, changed, difference, placed, rowsOf, stale } from '../tools/scenery/own.mjs';

test('trees, hedges, paths, walls and own.gen.js are as built from base and the places\' own files', async () => {
  assert.deepEqual(await stale(), [], 'run node tools/scenery/own.mjs (or with --adopt, if a public file itself was changed): tools/scenery/own/README.md');
});
test('a place in a house\'s frame is laid along its front and out from it', () => {
  const p = placed('x', { frames: { A: [100, 200, 0, 2] }, trees: [['A', 3, 1, 5, 2, 0]] });
  assert.deepEqual(p.trees[0].map((v) => +v.toFixed(6)), [99, 203, 5, 2, 0]); assert.throws(() => placed('x', { tree: [] }), /what is "tree"/); assert.throws(() => placed('x', { trees: [['B', 0, 0, 1, 1, 0]] }), /no frame "B"/);
});
test('rows go to bytes and back, and two people\'s changes can be put together', () => {
  const rows = [[1, 2, 3, 4, 5, 0], [6, 7, 8, 9, 10, 2], [1, 2, 3, 4, 5, 0]], runs = [[1, 2, 3, 4, 5, 6, 7, 8, 9, 10], [1, 2, 3, 4, 5]];
  assert.deepEqual(rowsOf('trees.bin', bytesOf('trees.bin', { rows })).rows, rows); assert.deepEqual(rowsOf('hedges.bin', bytesOf('hedges.bin', { rows: runs })).rows, runs);
  const mine = [rows[0], [9, 9, 9, 9, 9, 9], rows[1]], theirs = [rows[0], rows[2], [5, 5, 5, 5, 5, 5]], both = changed(theirs, difference(rows, mine));
  assert.equal(both.lost, 0); assert.deepEqual(both.rows, [rows[2], [5, 5, 5, 5, 5, 5], [9, 9, 9, 9, 9, 9]]);
});

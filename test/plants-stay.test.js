// A plant's shape and shade come from where it stands, so gardens already matched to their photos stay as they are when others are planted.
import test from 'node:test';
import assert from 'node:assert/strict';
import { hedgeCells } from '../src/scenery/plants.js';

test('a hedge looks the same whatever is planted before it in the file', () => {
  const run = (x, z) => [3, x * 2, z * 2, 100, 18, 12, x * 2 + 16, z * 2 + 6, 104, 20, 14, x * 2 + 30, z * 2 + 10, 106, 15, 12], [x, z] = [-2210, 1710];
  const alone = [...hedgeCells(run(x, z)).values()][0], after = [...hedgeCells([...run(x + 900, z), ...run(x, z)]).values()].at(-1), near = [...hedgeCells([...run(x + 3, z + 4), ...run(x, z)]).values()];
  assert.ok(alone.bush.length + alone.wall.length > 0); assert.deepEqual(after, alone);
  const same = near.at(-1); assert.deepEqual(same.p.slice(-alone.p.length), alone.p); assert.deepEqual(same.c.slice(-alone.c.length), alone.c); assert.deepEqual(same.tint.slice(same.tint.length - alone.tint.length), alone.tint);
});

import test from 'node:test';
import assert from 'node:assert/strict';
import { LEAF_OPEN, sways } from '../src/scenery/sway.js';
import { Mesh } from '../src/scenery/mesh.js';
import { Maker, Frame } from '../src/scenery/parts.js';
import { plant } from '../src/scenery/garden.js';
import { domedTree, nikauPalm } from '../src/scenery/kit/planting.js';

// What the shader reads back: where each point that stirs is rooted, and how far it bends for each metre.
const rooted = (m) => Array.from({ length: m.vertices }, (_, i) => i).filter((i) => m.kind[i * 4 + 1] === LEAF_OPEN).map((i) => ({ i, root: [m.position[i * 3] - m.face[i * 2], m.position[i * 3 + 1] - (m.kind[i * 4 + 2] - 100) * 0.04, m.position[i * 3 + 2] - m.face[i * 2 + 1]], bend: m.kind[i * 4 + 3] / 100 }));
const at = (root, [x, y, z]) => Math.abs(root[0] - x) < 1e-6 && Math.abs(root[1] - y) < 0.021 && Math.abs(root[2] - z) < 1e-6;
const grown = (kind, size, level = 2) => { const m = new Mesh(); plant(m, [[kind, 10, -20, 3, size, 1, 0]], level, true); return m; };

test('a flax bends from the ground, all of it, and more than a shrub', () => {
  for (const level of [1, 2]) { const m = grown('flax', 1.2, level), all = rooted(m); assert.equal(all.length, m.vertices); assert.ok(all.every(({ root }) => at(root, [10, 3, -20]))); }
  assert.ok(rooted(grown('flax', 1))[0].bend > 3 * rooted(grown('bush', 1))[0].bend);
});

test('a palm\'s leaves bend from the top of its trunk, and the trunk stands still', () => {
  for (const level of [1, 2]) {
    const m = grown('palm', 4, level), all = rooted(m); assert.ok(all.length > m.vertices * 0.8 && all.length < m.vertices); assert.ok(all.every(({ root }) => at(root, [10, 7.25, -20])));
    const c = grown('cordyline', 3.6, level), heads = new Set(rooted(c).map(({ root }) => root[0].toFixed(3))); assert.equal(heads.size, 3, 'each of its heads by itself');
    const k = new Maker(new Mesh(), level); nikauPalm(k, new Frame(5, 6, 1, 0), { at: [0, 0], foot: 0, neck: 3, crown: 3.4 }); const leaves = rooted(k.mesh); assert.ok(leaves.length && leaves.length < k.mesh.vertices && leaves.every(({ root }) => at(root, [5, 3.4, 6])));
  }
});

test('a tree made of shrubs moves as one, so that none of it comes off its boughs', () => {
  const k = new Maker(new Mesh(), 2); domedTree(k, [1, 2, 3]); const all = rooted(k.mesh); // [x, z, y]
  assert.equal(all.length, k.mesh.vertices); assert.ok(all.every(({ root, bend }) => Math.abs(root[0] - 1) < 1e-6 && Math.abs(root[2] - 2) < 1e-6 && bend === all[0].bend));
});

test('benches, and plants that lie flat or are stiff, do not stir', () => { for (const kind of ['bench', 'aloe', 'iceplant', 'parasol']) { const m = grown(kind, 1); assert.ok(m.vertices); assert.equal(rooted(m).length, 0, kind); } });

test('cloth and windows keep what they say of themselves', () => {
  const m = new Mesh(); m.poly([[0, 0, 0], [1, 0, 0], [1, 1, 0]], { layer: 3, color: [1, 1, 1], open: 1, face: [4, 3] }); sways(m, 0, [0, 0, 0], 1, 1); assert.deepEqual([m.face[0], m.kind[1]], [4, 1]);
});

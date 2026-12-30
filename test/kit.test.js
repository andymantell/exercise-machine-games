// The kit for houses (src/scenery/kit.js, kit-house.js): every part builds, faces outward, and stays inside its hole.
import assert from 'node:assert/strict';
import test from 'node:test';
import { EXAMPLES } from '../tools/kit/examples.js';
import { block, door, window } from '../src/scenery/kit.js';
import { TYPES, cottage, house } from '../src/scenery/kit-house.js';
import { Mesh } from '../src/scenery/mesh.js';
import { Frame, Maker } from '../src/scenery/parts.js';

const f = new Frame(0, 0, 1, 0), made = (build, level = 3) => { const mesh = new Mesh(), m = new Maker(mesh, level); build(m); return mesh; };
const span = (mesh, k) => { const v = mesh.position.filter((_, i) => i % 3 === k); return [v.reduce((a, b) => Math.min(a, b)), v.reduce((a, b) => Math.max(a, b))]; };
const sound = (mesh, what) => { assert.ok(mesh.index.length, `${what}: something is drawn`); for (const k of ['position', 'normal', 'color', 'uv', 'face', 'kind']) assert.ok(mesh[k].every(Number.isFinite), `${what}: ${k} are numbers`); };

test('a block is closed and its faces look out', () => {
  const mesh = made((m) => block(m, f, 0, 1, 0, 0.5, 0, 2, { layer: 3, color: [255, 255, 255] }, { c: 0.01, back: true })), p = (i) => mesh.position.slice(i * 3, i * 3 + 3); let volume = 0;
  for (let i = 0; i < mesh.index.length; i += 3) { const [a, b, c] = [0, 1, 2].map((k) => p(mesh.index[i + k])); volume += (a[0] * (b[1] * c[2] - b[2] * c[1]) + a[1] * (b[2] * c[0] - b[0] * c[2]) + a[2] * (b[0] * c[1] - b[1] * c[0])) / 6; }
  assert.ok(volume > 0.985 && volume < 1, `${volume} of 1 cubic metre`);
});

test('windows and doors of every style fill their hole and no more', () => {
  const hole = { u0: 1, u1: 2.1, y0: 1, y1: 2.4 };
  for (const style of ['cross', 'pair', 'tall', 'one', 3, 5, { split: [0.3, 0.7], vent: [0.7, 0, 0.7] }, { split: [], grid: [3, 4] }]) for (const make of [undefined, 'sash', 'casement']) {
    const mesh = made((m) => window(m, f, 0, { ...hole, style, make, ajar: false })), [a, b] = span(mesh, 0), [c, d] = span(mesh, 1); sound(mesh, JSON.stringify(style));
    assert.ok(a > 0.999 && b < 2.101 && c > 0.98 && d < 2.401, `${JSON.stringify(style)} ${make}: ${[a, b, c, d]}`); assert.ok(mesh.kind.some((v, i) => i % 4 === 1 && v === 7), 'it has glass');
  }
  for (const kind of ['boards', 'stable', 'panel', 'half', 'farm', 'glazed', 'garage']) for (const w of [0.7, 0.9, 1.6, 2.6]) { const mesh = made((m) => door(m, f, 0, { u0: 0, u1: w, y0: 0, y1: 2.05, kind, step: false })), [a, b] = span(mesh, 0); sound(mesh, kind); assert.ok(a > -0.001 && b < w + 0.001, `${kind} ${w}: ${a} ${b}`); }
});

test('every type and example builds at every level, and near by costs what a house may', () => {
  for (const [name, spec] of [...Object.keys(TYPES).map((type) => [type, { type }]), ...Object.entries(EXAMPLES)]) for (const level of [0, 1, 2, 3]) {
    const mesh = made((m) => house(m, { at: [0, 0], base: 0, ...spec }), level); sound(mesh, `${name} at ${level}`); assert.ok(mesh.index.length / 3 < [600, 600, 4000, 25000][level], `${name} at ${level}: ${mesh.index.length / 3} triangles`);
  }
});

test('a cottage takes its height and ground from the building it stands for', () => {
  const mesh = new Mesh(); cottage({ type: 'low', at: [10, 20] })(mesh, 1, { base: 30, foot: 28 }, Maker); const [lo, hi] = span(mesh, 1);
  assert.equal(lo, 28); assert.ok(hi > 34 && hi < 38, `${hi}`);
});

test('a window has the same luck every time it is built', () => {
  const a = made((m) => house(m, { ...EXAMPLES.granite })), b = made((m) => house(m, { ...EXAMPLES.granite })); assert.deepEqual(a.position, b.position); assert.deepEqual(a.color, b.color);
});

// The kit for houses (src/scenery/kit.js, kit-house.js): every part builds, faces outward, and stays inside its hole.
import assert from 'node:assert/strict';
import test from 'node:test';
import { readFileSync } from 'node:fs';
import { FAMILIES, family, text as settings } from '../tools/kit/index.mjs';
import { SAMPLES } from '../tools/kit/samples.js';
import { EXAMPLES } from '../tools/kit/examples.js';
import { PAINTS, archDoor, archHoles, ashlar, block, brickStack, door, faced, hippedDormer, lightWall, sashBay, shiplap, streetDoor, tub, window } from '../src/scenery/kit.js';
import { blunt, hewn } from '../src/scenery/hewn.js';
import { TYPES, cottage, house } from '../src/scenery/kit-house.js';
import { plant } from '../src/scenery/garden.js';
import { Mesh } from '../src/scenery/mesh.js';
import { Frame, Maker } from '../src/scenery/parts.js';

const f = new Frame(0, 0, 1, 0), made = (build, level = 3) => { const mesh = new Mesh(), m = new Maker(mesh, level); build(m); return mesh; };
const span = (mesh, k) => { const v = mesh.position.filter((_, i) => i % 3 === k); return [v.reduce((a, b) => Math.min(a, b)), v.reduce((a, b) => Math.max(a, b))]; };
const sound = (mesh, what) => { assert.ok(mesh.index.length, `${what}: something is drawn`); for (const k of ['position', 'normal', 'color', 'uv', 'face', 'kind']) assert.ok(mesh[k].every(Number.isFinite), `${what}: ${k} are numbers`); };

test('from afar a window and a door keep their own paint', () => {
  const at = { u0: 0, u1: 1, y0: 0, y1: 2 }, far = (more) => { const mesh = made((m) => m.window(f, 0, { ...at, ...more }), 1); return [mesh.color.slice(0, 3), mesh.kind[3]]; };
  assert.deepEqual(far({ style: 'pair', look: PAINTS.brown }), [PAINTS.brown.color, 2]); assert.deepEqual(far({ style: 'cross', paint: PAINTS.navy }), [PAINTS.navy.color, 12]);
  assert.deepEqual(far({ style: 'door', paint: PAINTS.red }), [PAINTS.red.color, 20]); assert.deepEqual(far({ style: 'door', paint: PAINTS.blue, leaf: 'half' }), [PAINTS.blue.color, 21]);
  assert.deepEqual(far({ style: 'door', paint: PAINTS.navy, leaf: 'glazed', frame: PAINTS.black }), [PAINTS.navy.color, 26]);
});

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
  for (const kind of ['boards', 'stable', 'panel', 'half', 'farm', 'glazed', 'twin', 'garage']) for (const w of [0.7, 0.9, 1.6, 2.6]) { const mesh = made((m) => door(m, f, 0, { u0: 0, u1: w, y0: 0, y1: 2.05, kind, step: false })), [a, b] = span(mesh, 0); sound(mesh, kind); assert.ok(a > -0.001 && b < w + 0.001, `${kind} ${w}: ${a} ${b}`); }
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

test('the parts of a street front and a garden room build at every level and keep to their place', () => {
  const look = { layer: 3, color: [200, 200, 200] }, parts = {
    bay: [(m) => sashBay(m, f, 0, { u0: 1, u1: 3, y0: 1, y1: 3, foot: { y: 0, look } }), [0.8, 3.2, 0, 3.2]],
    door: [(m) => streetDoor(m, f, 0, { u0: 1, u1: 1.8, y0: 0.3, y1: 2.3, top: 2.95, paint: look }), [0.5, 2.3, 0, 3]],
    stones: [(m) => ashlar(m, f, { u0: 0, u1: 4, y0: 0, top: [[0, 3], [4, 3]], holes: [{ u0: 1, u1: 2, y0: 1, y1: 2, style: 'tall' }] }, { look, mortar: look, tones: [look.color], rag: 0.04 }), [-0.001, 4.001, 0, 3.001]],
    rough: [(m) => ashlar(m, f, { u0: 0, u1: 4, y0: 0, top: [[0, 3], [4, 3]], holes: [{ u0: 1, u1: 2, y0: 1, y1: 2, style: 'tall' }] }, { look, mortar: look, tones: [look.color], rag: 0.05, high: [0.24, 0.46], split: 0.5, swell: 0.03 }), [-0.001, 4.001, 0, 3.001]],
    stack: [(m) => brickStack(m, f, { u: 1, o: 0, y0: 0, y1: 2, bricks: [look], mortar: look, foot: 0.2 }), [0.6, 1.4, 0, 2.6]],
    arch: [(m) => { const d = { u0: 1, u1: 1.8, y0: 0.3, y1: 2.1, spring: 2.1, foot: 0.1 }; m.wall(f, { u0: 0, u1: 3, y0: 0, top: [[0, 3], [3, 3]], look, holes: archHoles(d) }); archDoor(m, f, 0, { ...d, look, paint: look }); }, [-0.001, 3.001, -0.001, 3.001]],
    dormer: [(m) => hippedDormer(m, f, 0.02, { a0: 1, a1: 1.8, u0: 1.08, u1: 1.72, y0: 0, step: 0.5, eave: 1.1, glass: [1.2, 1.6, 0.15, 0.95], roof: (o) => 0.45 - o * 0.75, cheeks: look, cover: look }), [0.8, 2, -0.1, 1.65]],
    boulder: [(m) => faced(m, f, 0, 1, 0, 0, 0.6, 0.1, 3, look), [-0.12, 1.12, -0.08, 0.68]],
    glass: [(m) => lightWall(m, f, 0, { u0: 0, u1: 4, y0: 1, y1: 3, at: [1, 2, 3], rail: 2.6, ajar: [1] }), [-0.03, 4.03, 0.86, 3.01]], 
    boards: [(m) => { const wall = { u0: 0, u1: 4, y0: 0, top: [[0, 3], [4, 3]], holes: [{ u0: 1, u1: 2, y0: 1, y1: 2, style: 'one', sill: false }] }; m.wall(f, { ...wall, look }); shiplap(m, f, { y0: 0, y1: 3, span: (y) => [0.1 * y, 4 - 0.1 * y], holes: wall.holes }, look); }, [-0.001, 4.001, 0, 3.001]], tub: [(m) => tub(m, f, 0, 0, 0), [-0.22, 0.22, 0, 0.4]],
  };
  for (const [name, [build, box]] of Object.entries(parts)) for (const level of [0, 1, 2, 3]) {
    const mesh = made(build, level), [a, b] = span(mesh, 0), [c, d] = span(mesh, 1); sound(mesh, `${name} at ${level}`); assert.ok(a >= box[0] && b <= box[1] && c >= box[2] - 0.001 && d <= box[3], `${name} at ${level}: ${[a, b, c, d]}`);
  }
});

test('stones of a roughly squared wall all face outward', () => {
  for (const split of [0, 0.5]) { const mesh = made((m) => ashlar(m, f, { u0: 0, u1: 6, y0: 0, top: [[0, 4], [6, 4]] }, { look: { layer: 3, color: [9, 9, 9] }, mortar: { layer: 3, color: [9, 9, 9] }, tones: [[9, 9, 9]], rag: 0.05, split })); for (let i = 2; i < mesh.normal.length; i += 3) assert.ok(mesh.normal[i] * f.n[1] > 0.99); }
});

test('the plants and things of Chafford and Pentland House grow above their ground', () => {
  for (const [kind, high] of [['picnic', 0.78], ['armchair', 1.07]]) { const mesh = new Mesh(); plant(mesh, [[kind, 0, 0, 10, 1.4, 0]], 2); sound(mesh, kind); const [lo, hi] = span(mesh, 1); assert.ok(lo > 9.95 && hi > 9.9 + high && hi < 10 + high, `${kind}: ${lo} ${hi}`); }
  for (const level of [1, 2]) { const mesh = new Mesh(); plant(mesh, [['clipped', 0, 0, 10, 1, 0]], level); sound(mesh, 'clipped'); const [lo, hi] = span(mesh, 1); assert.ok(lo > 9.3 && lo < 9.8 && hi > 10.3 && hi < 10.8, `clipped: ${lo} ${hi}`); } // hung about its middle
  for (const kind of ['teaset', 'fatsia', 'aeonium', 'geranium', 'tuft', 'darkcrown', 'shadecrown', 'plume', 'euonymus', 'rosemary', 'hebe', 'palehydrangea', 'euryops']) for (const level of [1, 2]) { const mesh = new Mesh(); plant(mesh, [[kind, 0, 0, 10, 1, 0]], level); sound(mesh, kind); const [lo, hi] = span(mesh, 1); assert.ok(lo > (/crown|plume/.test(kind) ? 9 : 9.7) && hi < 13, `${kind}: ${lo} ${hi}`); }
});

test('a block asked for a back has one at every level', () => { // the bell's arch over the Garrison Gate stood open from behind at the middle level
  for (const level of [0.5, 1, 2, 3]) for (const back of [true, false]) {
    const a = made((m) => block(m, f, 0, 1, 0, 0.5, 0, 1, PAINTS.white, { back }), level).arrays(); let behind = 0;
    for (let i = 0; i < a.index.length; i += 3) if ([0, 1, 2].every((k) => Math.abs(a.position[a.index[i + k] * 3 + 2] - f.at(0, 0, 0)[2]) < 1e-4)) behind++;
    assert.equal(behind > 0, back, `level ${level}, back ${back}`);
  }
});
test('no part of a worn stone\'s face sinks into its pointing', () => { // the great lintel of The Forge had a bite of bare pointing at one end
  for (let i = 0; i < 60; i++) {
    const w = 0.1 + 0.035 * i, mesh = made((m) => hewn(m, f, blunt(0, w, 0, 0.12 + 0.005 * i, i), { color: [0.2, 0.2, 0.2] }, { seed: i * 7 + 1 })), foot = f.at(0, 0, 0)[2], out = []; let faced = 0;
    for (let k = 2; k < mesh.position.length; k += 3) { const o = (mesh.position[k] - foot) * f.n[1]; if (o > -0.0015) { faced++; out.push(o); } }
    assert.ok(faced > 12 && Math.min(...out) > 0.0025, `stone ${i}, ${w.toFixed(2)} m long: ${Math.min(...out).toFixed(4)}`);
  }
});
test('the page of the kit\'s settings says what the source does', () => {
  assert.equal(readFileSync(new URL('../docs/kit/settings.md', import.meta.url), 'utf8'), settings(), 'run node tools/kit/index.mjs');
});
test('every sample of a recipe can be drawn at every level, and from further off with less', () => {
  for (const [name, draw] of Object.entries(SAMPLES)) { const n = [1, 2, 3].map((level) => { const mesh = new Mesh(); draw(new Maker(mesh, level)); const a = mesh.arrays(); assert.ok(a.position.every(Number.isFinite), name); return a.index.length / 3; }); assert.ok(n[0] && n[0] <= n[1] && n[1] <= n[2], `${name}: ${n}`); }
});

// Two houses made on the same night each brought an `alexanders`: in an object the later one quietly wins.
test('no two plants or things in the garden have one name', () => {
  const s = readFileSync(new URL('../src/scenery/garden.js', import.meta.url), 'utf8');
  for (const part of s.split(/^const \w+ = \{$/m).slice(1)) { const names = [...part.slice(0, part.indexOf('\n};')).matchAll(/^ {2}(\w+)\(/gm)].map((m) => m[1]); assert.deepEqual(names.filter((n, i) => names.indexOf(n) !== i), []); }
});

test('each part of the kit has a name of its own and a line that says what it is', () => { // two shifts at once may each bring a `porchLamp`
  const all = FAMILIES.flatMap((file) => family(file).parts.map((p) => ({ ...p, file }))), names = all.map((p) => p.name); assert.ok(all.length > 90, `${all.length} parts`);
  assert.deepEqual(all.filter((p, i) => names.indexOf(p.name) !== i).map((p) => `${p.file}: ${p.name}`), []); assert.deepEqual(all.filter((p) => p.note.length < 12).map((p) => `${p.file}: ${p.name}`), [], 'write a comment right over it');
});

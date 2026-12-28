import test from 'node:test';
import assert from 'node:assert/strict';
import { DataUtils } from 'three';
import { FAR, depthByte, looker, mesh, pictures, surround } from '../src/photo/build.js';

const half = DataUtils.toHalfFloat, NORTH = [1, 0, 0, 0, 0, 1, 0, 0, 0, 0, -1, -1, 0, 0, -0.6, 0]; // a square view of 90 degrees down -z
const corner = (p, { n = [0, 0, 1], c = [0.5, 0.4, 0.3], kind = 0, uv = [0, 0] } = {}) => [...p, ...n, ...c, kind, ...uv];
const soup = (corners, look) => new Float32Array(corners.flatMap((p) => corner(p, look)));

test('corners that meet are joined, and slivers go', () => {
  const m = mesh([{ soup: soup([[0, 0, -5], [1, 0, -5], [1, 1, -5], [0, 0, -5], [1, 1, -5], [0, 1, -5], [2, 2, -5], [2, 2, -5], [3, 3, -5]]) }]);
  assert.equal(m.index.length, 6);
  assert.equal(m.position.length / 3, 4);
});

test('a triangle wound the wrong way for its normals is turned, not its normals', () => {
  const m = mesh([{ soup: soup([[0, 0, -5], [1, 1, -5], [1, 0, -5]]) }]), at = (i) => m.position.slice(m.index[i] * 3, m.index[i] * 3 + 3), [a, b, c] = [at(0), at(1), at(2)];
  assert.ok((b[0] - a[0]) * (c[1] - a[1]) - (b[1] - a[1]) * (c[0] - a[0]) > 0);
  assert.deepEqual([...m.normal.slice(0, 3)], [0, 0, 1]);
});

test('only the kind asked for is kept, faced by its own plane, with its colour raised', () => {
  const tri = [[0, 0, -5], [1, 0, -5], [0, 1, -5]], both = new Float32Array([...soup(tri, { kind: 1, n: [0, 1, 0.1] }), ...soup(tri, { kind: 2 })]);
  const m = mesh([{ soup: both, want: (k) => k === 1, flat: true, gain: 2 }]);
  assert.equal(m.index.length, 3);
  assert.deepEqual([...m.normal.slice(0, 3)], [0, 0, 1]);
  assert.ok(Math.abs(m.color[0] - 1) < 1e-3);
});

test('a corner takes its colour from the picture where the picture shows it, and only there', () => {
  const W = 8, H = 8, albedo = new Uint16Array(W * H * 4); for (let i = 0; i < albedo.length; i += 4) albedo.set([half(0.9), half(0.1), half(0.2), half(5)], i);
  const look = looker({ albedo, W, H, clip: NORTH });
  assert.ok(Math.abs(look(0.1, 0.1, -5)[0] - 0.9) < 1e-3);
  assert.equal(look(0.1, 0.1, -9), null, 'behind what is shown');
  assert.equal(look(0.1, 0.1, 5), null, 'behind the eye');
  assert.equal(look(30, 0, -5), null, 'out of the picture');
});

test('distances come back from 8 bits within what the tracer allows', () => {
  for (const d of [0.7, 3, 40, 900, 20000]) { const b = Math.floor(depthByte(d)), back = 0.5 * Math.exp((b - 1) / 254 * Math.log(FAR / 0.5)); assert.ok(Math.abs(back - d) < 0.06 * d, `${d} came back as ${back}`); }
  const p = pictures(new Uint16Array([half(1), 0, 0, 0]), new Uint16Array([half(1), 0, half(-1), half(0.5)]), 1);
  assert.equal(p.colour[0], 255); assert.equal(p.rest[0], 0); assert.equal(p.facing[0], 255); assert.equal(p.facing[2], 0); assert.equal(p.rest[1], 127);
});

test('the sun gives the light it gives in the game, from where it is', () => {
  const w = 2048, h = 512, sunDir = [0.6, 0.5, -Math.sqrt(1 - 0.36 - 0.25)], sunColor = [3, 2.8, 2.4], out = surround({ sky: new Uint16Array(w * h * 4), w, h, sunDir, sunColor }, half);
  const sum = [0, 0, 0], way = [0, 0, 0];
  for (let j = 0; j < h * 2; j++) for (let i = 0; i < w; i++) {
    const o = (j * w + i) * 4; if (!out[o]) continue;
    const e = (j + 0.5) / (2 * h) * Math.PI - Math.PI / 2, a = ((i + 0.5) / w - 0.5) * 2 * Math.PI, solid = Math.cos(e) * Math.PI / (2 * h) * 2 * Math.PI / w, c = DataUtils.fromHalfFloat(out[o]);
    sum[0] += c * solid; way[0] += Math.cos(a) * Math.cos(e) * solid * c; way[1] += Math.sin(e) * solid * c; way[2] += Math.sin(a) * Math.cos(e) * solid * c; // three.js reads the map by atan(z, x)
  }
  assert.ok(Math.abs(sum[0] - 3) < 0.05, `${sum[0]}`);
  way.forEach((v, k) => assert.ok(Math.abs(v / sum[0] - sunDir[k]) < 0.005, `${way.map((x) => x / sum[0])}`));
});

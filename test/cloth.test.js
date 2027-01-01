import test from 'node:test';
import assert from 'node:assert/strict';
import { CLOTH_OPEN, clothOn } from '../src/scenery/cloth.js';
import { Mesh } from '../src/scenery/mesh.js';
import { Maker, Frame } from '../src/scenery/parts.js';
import { unionFlag } from '../src/scenery/garden.js';
import { bunting, flagstaff, georgeFlag, pennants, scillonianFlag } from '../src/scenery/kit/fittings.js';

const near = (a, b, e = 1e-6) => Math.abs(a - b) < e;
// What the shader reads back: each point's place on the staff, and how far along the cloth.
const held = (m) => Array.from({ length: m.vertices }, (_, i) => i).filter((i) => m.kind[i * 4 + 1] === CLOTH_OPEN).map((i) => ({ staff: [m.position[i * 3] + m.face[i * 2], m.position[i * 3 + 1] + m.uv[i * 2 + 1], m.position[i * 3 + 2] + m.face[i * 2 + 1]], u: m.uv[i * 2], what: m.kind[i * 4 + 3], off: m.kind[i * 4 + 2] - 128 }));

test('every point of a flag knows its place on the staff, at every level', () => {
  for (const level of [1, 2, 3]) for (const draw of [unionFlag, georgeFlag]) {
    const m = new Mesh(); draw(m, [10, 5, -20], { long: 1.5, high: 0.8, turn: 1, level }); const all = held(m);
    assert.equal(all.length, m.vertices, `${draw.name} ${level}`);
    for (const { staff: [x, y, z], u } of all) assert.ok(near(x, 10) && near(z, -20) && y > 5 - 1e-6 && y < 5.8 + 1e-6 && u > -1e-6 && u < 1.5 + 1e-6);
  }
  const m = new Mesh(), k = new Maker(m, 3), f = new Frame(3, 4, 0.6, 0.8); scillonianFlag(k, f, 1, 2, 0, 6); const [x, , z] = f.at(1, 2, 0), all = held(m);
  assert.ok(all.length > 200 && all.every((h) => near(h.staff[0], x) && near(h.staff[2], z))); assert.ok(all.some((h) => h.off === 40) && all.some((h) => h.off === -40), 'its stars stand off the cloth, either side');
});

test('a staff does not wave, and bunting hangs from its cord', () => {
  const m = new Mesh(), k = new Maker(m, 3), f = new Frame(0, 0, 1, 0); flagstaff(k, f, 0, 0, 0, 8); const flags = held(m).length; assert.ok(flags > 0 && flags < m.vertices);
  const b = new Mesh(), B = new Maker(b, 3); bunting(B, f, 0, 5, 0.1, 3, 1); pennants(B, f, [[0, 1, 5], [4, 1, 5]]); const tips = held(b);
  assert.deepEqual([...new Set(tips.map((h) => h.what))].sort(), [240, 250]); assert.ok(tips.every((h) => h.staff[1] > 2.9));
});

test('only what was noted becomes cloth', () => {
  const m = new Mesh(), look = { layer: 0, color: [1, 1, 1] }; m.poly([[0, 0, 0], [1, 0, 0], [1, 1, 0]], look); const c = clothOn(m), p = c.staff([0, 0, 0], [0, 1, 0], 0);
  m.poly([p, [1, 0, 0], [1, 1, 0]], look); c.done(); assert.deepEqual([0, 1, 2, 3, 4, 5].map((i) => m.kind[i * 4 + 1]), [0, 0, 0, CLOTH_OPEN, 0, 0]);
});

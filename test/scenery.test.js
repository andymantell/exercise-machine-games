import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { addBuildings, meshCells } from '../src/scenery/buildings.js';
import { addLandmarks, LANDMARKS } from '../src/scenery/landmarks.js';
import { Mesh } from '../src/scenery/mesh.js';
import { roofAt, roofFaces } from '../src/scenery/roofs.js';

const file = JSON.parse(readFileSync(new URL('../public/scenery/buildings.json', import.meta.url)));
const finite = (m) => m.position.every(Number.isFinite) && m.normal.every(Number.isFinite) && m.index.every((i) => i < m.vertices);
const made = (name, year = 2026) => { const m = new Mesh(); LANDMARKS.find((l) => l.name === name).make(m, year); return m; };
const top = (m) => { let y = -1e9; for (let i = 1; i < m.position.length; i += 3) y = Math.max(y, m.position[i]); return y; };

test('every building makes sound walls and roofs', () => {
  const cells = meshCells();
  addBuildings(cells, file, 2026);
  let n = 0;
  for (const m of cells.all()) { assert.ok(finite(m)); n += m.index.length / 3; }
  assert.ok(file.buildings.length > 2400 && n > 50000 && n < 250000, `${n} triangles`);
});

test('roofs face up, and stand as high as they say', () => {
  for (const roof of [0, 1, 2, 3]) {
    const b = { x: 5, z: -3, a: 0.4, l: 10, w: 6, roof, turn: 0, eave: 3, ridge: roof ? 6 : 3 }, m = new Mesh();
    for (const f of roofFaces(b)) m.poly(f, { color: [1, 1, 1], layer: 0 });
    for (let i = 1; i < m.normal.length; i += 3) assert.ok(m.normal[i] > 0);
    if (roof === 1 || roof === 2) assert.ok(Math.abs(roofAt(b, 5, -3) - 6) < 1e-6);
  }
});

test('landmarks are where and as high as published', () => {
  for (const l of LANDMARKS) {
    const m = new Mesh(); l.make(m, 2026);
    assert.ok(finite(m) && m.index.length, l.name);
    for (let i = 0; i < m.position.length; i += 3) assert.ok(Math.hypot(m.position[i] - l.at[0], m.position[i + 2] - l.at[1]) < 75, `${l.name} strays`);
  }
  assert.ok(Math.abs(top(made('Halangy Down transmitter')) - (34.7 + 76.2)) < 0.5);
  assert.ok(Math.abs(top(made('Bishop Rock Lighthouse')) - 51) < 1.5);
});

test('years leave out what was not there', () => {
  assert.ok(made('Bishop Rock Lighthouse', 1970).index.length < made('Bishop Rock Lighthouse', 1980).index.length);
  const count = (year) => { const cells = meshCells(); addLandmarks(cells, year); let n = 0; for (const m of cells.all()) n += m.index.length; return n; };
  assert.ok(count(1900) < count(1920) && count(1920) < count(1975));
});

// The washing (src/scenery/washing.js, clothes.js).
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import test from 'node:test';
import { unpack } from '../src/scenery/buildings.js';
import { CLOTH_OPEN } from '../src/scenery/cloth.js';
import { hangOut } from '../src/scenery/clothes.js';
import { Mesh } from '../src/scenery/mesh.js';
import { GARDENS, hung } from '../src/scenery/washing.js';

const now = { date: '2027-06-14', time: '13:00', rain: 0, wind: { speed: 5 } };

test('washing is out by day in dry weather that is not too windy, and not the same every day', () => {
  const n = (c) => hung({ ...now, ...c }).length; assert.ok(n({}) > 12 && n({}) < 45, `${n({})}`);
  assert.equal(n({ rain: 0.5 }), 0); assert.equal(n({ wind: { speed: 14 } }), 0); assert.equal(n({ time: '22:00' }), 0); assert.equal(n({ time: '06:00' }), 0);
  const on = (date) => hung({ ...now, date }).map((l) => l.a.join()).join(' '); assert.notEqual(on('2027-06-15'), on('2027-06-16')); assert.equal(on('2027-06-15'), on('2027-06-15'));
  const still = hung(null); assert.ok(still.length >= 3 && still.every((l) => l.own && l.wash === l.own), 'with no day, what the photographs show');
});

test('all of it is cloth that the wind can move, and light', () => {
  for (const l of hung(now)) { const m = new Mesh(); hangOut(m, l.a, l.b, l.wash, l.seed); assert.ok(m.vertices && m.index.length / 3 < 2000, `${m.index.length / 3}`); for (let i = 0; i < m.vertices; i++) assert.equal(m.kind[i * 4 + 1], CLOTH_OPEN); assert.ok(m.position.every(Number.isFinite)); }
});

test('the made-up lines stand clear of every building', () => {
  const rows = JSON.parse(readFileSync(new URL('../public/scenery/buildings.json', import.meta.url))).buildings.map(unpack);
  for (const [ax, az, , bx, bz] of GARDENS) for (const b of rows) b.outline.forEach(([x, z], i) => { const [u, v] = b.outline[(i + 1) % b.outline.length]; for (const s of [0, 0.5, 1]) { const px = ax + (bx - ax) * s, pz = az + (bz - az) * s, dx = u - x, dz = v - z, t = Math.min(1, Math.max(0, ((px - x) * dx + (pz - z) * dz) / (dx * dx + dz * dz || 1))); assert.ok(Math.hypot(px - x - dx * t, pz - z - dz * t) > 1.3, `${b.id} at ${px}, ${pz}`); } });
});

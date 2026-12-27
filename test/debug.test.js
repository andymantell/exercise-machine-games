import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import * as THREE from 'three';
import { gridRef, where } from '../src/debug/fly.js';
import { buildingAt, outside, Picker } from '../src/debug/pick.js';
import { onWhat } from '../src/debug/comment.js';
import { fromGridRef } from '../src/app/grid.js';
import { unpack } from '../src/scenery/buildings.js';

test('a place is named by the grid reference it stands in', () => {
  assert.equal(gridRef(200.4, -850.6), 'SV 90200 10850');
  const { x, z } = fromGridRef(gridRef(-7321.5, 3012.5));
  assert.ok(Math.abs(x + 7321.5) <= 1 && Math.abs(z - 3012.5) <= 1);
});

test('where a camera is can be given back to it', () => {
  const c = new THREE.PerspectiveCamera(), d = new THREE.PerspectiveCamera(), f = new THREE.Vector3(), g = new THREE.Vector3();
  c.position.set(10, 20, 30); c.lookAt(-40, 5, 90);
  const [x, y, z, yaw, pitch] = where(c);
  assert.deepEqual([x, y, z], [10, 20, 30]);
  d.rotation.set(pitch, yaw, 0, 'YXZ');
  assert.ok(c.getWorldDirection(f).distanceTo(d.getWorldDirection(g)) < 1e-3);
});

test('a wall is known by the building it belongs to', () => {
  const square = [[0, 0], [10, 0], [10, 10], [0, 10]];
  assert.equal(outside(square, 5, 5), 0);
  assert.equal(outside(square, 13, 14), 5);
  const { buildings } = JSON.parse(readFileSync(new URL('../public/scenery/buildings.json', import.meta.url)));
  for (const row of buildings.slice(0, 50)) {
    const b = unpack(row), [x, z] = b.outline[0];
    assert.match(buildingAt([row], 2026, x, z) ?? (row[2] ? 'building w' : ''), /^building w/);
    assert.equal(buildingAt([row], 2026, x + 400, z), null);
  }
  const later = buildings.find((r) => r[1]);
  assert.equal(buildingAt([later], later[1] - 1, ...unpack(later).outline[0]), null, 'not before it was built');
});

test('what is under the pointer: a named boat, the sea past her, and the sky', () => {
  const camera = new THREE.PerspectiveCamera(60, 1, 0.3, 40000), scene = new THREE.Scene(), boat = new THREE.Group();
  camera.position.set(0, 2, 10); camera.updateMatrixWorld();
  boat.add(new THREE.Mesh(new THREE.BoxGeometry(2, 3, 2), new THREE.MeshBasicMaterial())); scene.add(boat); scene.updateMatrixWorld();
  const sea = { sky: {}, conditions: { tide: { level: 0 } }, sample: () => ({ y: 0.5 }) };
  const pick = new Picker({ camera, scene, sea, geography: { heightAt: () => -8 }, scenery: { buildings: [] }, year: () => 2026, named: () => [[boat, 'Dolphin']] });
  pick.look();
  assert.equal(pick.at(0.5, 0.55, 0).on, 'Dolphin');
  const wet = pick.at(0.1, 0.8, 0);
  assert.deepEqual([wet.on, wet.at[1], wet.depth], ['the sea', 0.5, 8.5]);
  assert.equal(pick.at(0.9, 0.1, 0), null);
  assert.equal(onWhat([null, { on: 'the sea' }, { on: 'the sea' }]), 'the sea, the sky');
});

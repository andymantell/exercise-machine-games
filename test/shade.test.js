// The land's shadow maps are drawn a part a frame (src/app/shade.js).
import test from 'node:test';
import assert from 'node:assert/strict';
import * as THREE from 'three';
import { STAND_IN, share } from '../src/app/shade.js';

const view = () => { const c = new THREE.OrthographicCamera(-100, 100, 100, -100, 1, 400); c.position.set(0, 200, 0); c.lookAt(0, 0, 0.001); c.updateMatrixWorld(); return new THREE.Frustum().setFromProjectionMatrix(new THREE.Matrix4().multiplyMatrices(c.projectionMatrix, c.matrixWorldInverse)); };
const box = (x, casts = true) => { const m = new THREE.Mesh(new THREE.BoxGeometry(), new THREE.MeshBasicMaterial()); m.position.x = x; m.castShadow = casts; return m; };
const layers = new THREE.Layers(); layers.enable(STAND_IN);

test('a shadow map\'s parts hold everything that throws a shadow there, once', () => {
  const root = new THREE.Group(), away = new THREE.Group(), all = Array.from({ length: 250 }, (_, i) => box((i % 150) - 75)), stand = box(3); stand.layers.set(STAND_IN);
  away.visible = false; away.add(box(1)); root.add(...all, stand, away, box(500), box(2, false)); root.updateMatrixWorld(true);
  const parts = share([root], layers, view()), got = parts.flat();
  assert.deepEqual(new Set(got), new Set([...all, stand])); assert.equal(got.length, 251); assert.ok(parts.length >= 4, `${parts.length} parts`); assert.ok(parts.every((p) => p.length <= 90));
});

test('a thing of many triangles fills a part by itself, and what moves waits for the last', () => {
  const root = new THREE.Group(), big = new THREE.InstancedMesh(new THREE.SphereGeometry(1, 100, 100), new THREE.MeshBasicMaterial(), 60), moves = box(0), after = box(1); big.castShadow = true; big.frustumCulled = false; moves.onBeforeShadow = () => {};
  root.add(moves, big, after); root.updateMatrixWorld(true); assert.deepEqual(share([root], layers, view()), [[big], [after], [moves]]);
});

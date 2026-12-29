import test from 'node:test';
import assert from 'node:assert/strict';
import * as THREE from 'three';
import { Beach } from '../src/sea/beach.js';

const ground = (x, z) => x * 0.05 + z * 0.01;
const make = () => new Beach(ground, { ground: { value: null }, shore: { value: null } }, { x0: 0, z0: 0, size: 100 });
const mod = (a) => ((a % 256) + 256) % 256;

test('the ground map holds the right heights round the eye after it slides', () => {
  const b = make(); b.update(0, 0, 0, 0); b.update(1, 0, 30, -21); b.update(2, 0, -400, 90);
  for (const [i, j] of [[-400, 90], [-500, 0], [-280, 210]]) assert.ok(Math.abs(THREE.DataUtils.fromHalfFloat(b.data[mod(j) * 256 + mod(i)]) - ground(i + 0.5, j + 0.5)) < 0.03);
});
test('waves come at the swell\'s pace, or the wind\'s where there is no swell', () => {
  const b = make(), pace = () => b.uniforms.uBeach.value.x;
  b.setSea({ swell: [{ hs: 0.9, tp: 9 }], wind: { speed: 5 } }); assert.ok(Math.abs(pace() - 7.2) < 1e-6);
  b.setSea({ swell: [], wind: { speed: 5 } }); assert.ok(pace() >= 4 && pace() < 5);
});

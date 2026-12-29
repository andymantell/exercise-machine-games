import test from 'node:test';
import assert from 'node:assert/strict';
import * as THREE from 'three';
import { Bursts } from '../src/sea/burst.js';

const make = () => new Bursts({ uTide: { value: 0 }, uRes: { value: new THREE.Vector2() } }, () => -5, 100);
const eye = new THREE.PerspectiveCamera(); eye.position.set(0, 10, 0); eye.updateMatrixWorld(); // looks to -z
const at = (z, high, t = 0) => ({ x: 0, z, y: 0, nx: 0, nz: 1, high, wide: 10, t });

test('a full table gives way to a larger burst and not to a smaller one', () => {
  const b = make(); let n = 0; while (b.add(at(-500, 10), eye)) if (++n > 1000) break;
  assert.ok(b.live.length > 20 && b.live.length < 100);
  assert.equal(b.add(at(-500, 4), eye), false);
  assert.equal(b.add(at(-300, 35), eye), true);
  assert.ok(b.live.some((q) => q.high === 35)); assert.equal(new Set(b.live.map((q) => q.layer)).size, b.live.length);
});
test('bursts end and their places are used again', () => {
  const b = make(); for (let i = 0; i < 200; i++) { b.add(at(-400, 30, i * 20), eye); b.update(i * 20 + 19); }
  assert.ok(b.live.length <= 1); b.update(1e6); assert.equal(b.live.length, 0);
});

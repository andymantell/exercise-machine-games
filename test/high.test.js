import test from 'node:test';
import assert from 'node:assert/strict';
import { nearFor, hazeShare, fromHigh, BY } from '../src/sea/high.js';

test('near the ground nothing changes; high up, sea and seabed can be told apart 5 km off', () => {
  assert.equal(nearFor(2), BY); assert.equal(nearFor(20), BY); assert.equal(hazeShare(50), 1);
  const blur = (near, far) => far * far / near / 2 ** 24; // m, a 24-bit depth buffer
  assert.ok(blur(BY, 5000) > 4 && blur(nearFor(1500), 5000) < 0.05);
  for (let h = 100, last = 1; h < 5000; h += 50) { const s = hazeShare(h); assert.ok(s <= last && s > 0, `haze at ${h}`); last = s; }
});

test('the haze is put back after drawing', () => {
  const camera = { near: BY, updateProjectionMatrix() { this.done = true; } }, env = { uniforms: { uFogDensity: { value: 1e-4 } } }, fog = { density: 1e-4 };
  const down = fromHigh(camera, env, fog, 2000); assert.ok(camera.done && fog.density < 6e-5 && env.uniforms.uFogDensity.value === fog.density);
  down(); assert.equal(fog.density, 1e-4); assert.equal(env.uniforms.uFogDensity.value, 1e-4);
});

test('an aircraft close by is not cut off by the near plane', () => {
  const camera = { near: BY, updateProjectionMatrix() {} }, env = { uniforms: { uFogDensity: { value: 1e-4 } }, aloft: 12 };
  fromHigh(camera, env, null, 2000); assert.equal(camera.near, 12); env.aloft = -5; fromHigh(camera, env, null, 2000); assert.equal(camera.near, BY); env.aloft = Infinity; fromHigh(camera, env, null, 2000); assert.equal(camera.near, 150);
});

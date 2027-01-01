import test from 'node:test';
import assert from 'node:assert/strict';
import { ACROSS, Wind } from '../src/app/wind.js';

const near = (a, b, e, what) => assert.ok(Math.abs(a - b) < e, `${what}: ${a}, not ${b}`);

test('the air goes the way the forecast says, and as fast', () => {
  for (const [from, x, z] of [[270, 1, 0], [0, 0, 1], [225, 0.707, -0.707]]) { // a west wind goes east (+x); a north one south (+z)
    const w = new Wind({}); w.update(1 / 60, { speed: 10, from }); near(w.x, x, 0.16, 'x'); near(w.z, z, 0.16, 'z'); near(w.speed, 10, 1.3, 'speed');
  }
});

test('a change of weather comes on without a jump', () => {
  const w = new Wind({}); w.update(1 / 60, { speed: 2, from: 350 }); let last = w.blown, was = w.gust(40, 70);
  for (let i = 0; i < 1200; i++) {
    w.update(1 / 60, { speed: 20, from: 10 }); assert.ok(w.blown >= last && w.blown - last < 0.4); assert.ok(w.z > 0.85, 'the short way round, through north'); last = w.blown;
    const g = w.gust(40, 70); assert.ok(Math.abs(g - was) < 0.06); was = g;
  }
  near(w.speed, 20, 2.5, 'speed in the end');
});

test('gusts are about one on average, differ from place to place, and drift with the wind', () => {
  const w = new Wind({}); w.update(1 / 60, { speed: 10, from: 270 }); let sum = 0, low = 9, high = 0, n = 0;
  for (let x = 0; x < ACROSS; x += 9) for (let z = 0; z < ACROSS; z += 9) { const g = w.gust(x, z); sum += g; n++; low = Math.min(low, g); high = Math.max(high, g); }
  near(sum / n, 1, 0.03, 'mean'); assert.ok(low > 0.2 && low < 0.65 && high > 1.35 && high < 1.8, `${low} to ${high}`);
  const before = w.gust(100, 100), { x: bx, y: bz } = w.uniforms.uBlown.value; w.update(1, { speed: 10, from: 270 }); const { x, y } = w.uniforms.uBlown.value;
  near(w.gust(100 + x - bx, 100 + y - bz), before, 1e-6, 'the same gust, farther on');
});

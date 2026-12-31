import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import { heavens, turned, where } from '../src/sea/heavens.js';
import { sunAt } from '../src/sea/sun.js';
import { EACH, glassOf, pick, windowsOf } from '../src/scenery/windows.js';

const apart = (a, b) => (Math.acos(Math.min(1, a[0] * b[0] + a[1] * b[1] + a[2] * b[2])) * 180) / Math.PI;
const file = (name) => JSON.parse(fs.readFileSync(new URL(`../public/scenery/${name}.json`, import.meta.url)));

test('the moon covers the sun at the eclipse of 12 August 2026, and is full on Christmas Eve', () => {
  const m = heavens('2026-08-12', '19:15').moon, s = sunAt('2026-08-12', '19:15'), near = Math.hypot(m.elevation - s.elevation, (m.azimuth - s.azimuth) * Math.cos((s.elevation * Math.PI) / 180));
  assert.ok(near < 0.6, `${near} degrees apart`); assert.ok(m.lit < 0.01);
  const full = heavens('2026-12-24', '01:28').moon; assert.ok(full.lit > 0.995 && full.light > 0.9, `${full.lit} ${full.light}`);
});

test('the Pole Star stands in the north, as high as Scilly is far up the globe', () => {
  const r = Math.PI / 180, ra = 37.95 * r, dec = 89.264 * r, star = [Math.cos(dec) * Math.cos(ra), Math.cos(dec) * Math.sin(ra), Math.sin(dec)];
  for (const time of ['18:00', '22:00', '04:00']) { const p = where(turned(heavens('2026-12-09', time).stars, star)); assert.ok(Math.abs(p.elevation - 49.93) < 0.8, `${time} ${p.elevation}`); assert.ok(apart(p.dir, [0, Math.sin(49.93 * r), -Math.cos(49.93 * r)]) < 0.9); }
});

test('windows by rule: the same ones every time, inside their wall', () => {
  for (let n = 0; n < 2000; n++) assert.ok(pick(n) >= 0 && pick(n) < 1);
  const wall = glassOf([9, 5], 1, 33, 180); assert.deepEqual(wall, glassOf([9, 5], 1, 33, 180)); assert.ok(wall.length > 1);
  for (const g of wall) assert.ok(g.x - g.w / 2 > 0 && g.x + g.w / 2 < 9 && g.y - g.h / 2 > 0 && g.y + g.h / 2 < 5);
  assert.equal(glassOf([1, 2], 6, 3, 20).length, 0); // a plain door
});

test('every window of the islands is found, stands clear of its wall and faces level', () => {
  const list = windowsOf(file('buildings').buildings, 2026), n = list.length / EACH; assert.ok(n > 10000 && Number.isInteger(n), `${n} windows`);
  for (let i = 0; i < list.length; i += EACH) {
    assert.ok(list.subarray(i, i + EACH).every(Number.isFinite)); assert.ok(Math.abs(Math.hypot(list[i + 3], list[i + 4]) - 1) < 1e-3); assert.ok(list[i + 5] > 0 && list[i + 6] > 0 && list[i + 7] >= 0 && list[i + 7] <= 1);
  }
});

// The course's rules hold: run with `npm test`.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { makeCourse } from '../src/river/course.js';
import { bakeWorld } from '../src/river/world.js';

const course = makeCourse(7);

test('the drawn water level never rises downstream', () => {
  for (let i = 1; i < course.count; i++) assert.ok(course.level[i] <= course.level[i - 1] + 1e-9, `rises at s=${i}`);
});

test('the river falls about 26 m and has both ledges', () => {
  const drop = course.level[0] - course.level[course.count - 1];
  assert.ok(drop > 20 && drop < 35, `drop ${drop}`);
  assert.equal(course.ledges.length, 2);
});

test('the course never bends tighter than 90 m radius', () => {
  for (const k of course.curv) assert.ok(Math.abs(k) <= 1 / 90 + 1e-9);
});

test('there is always water on the line', () => {
  for (let s = 5; s < course.length - 5; s += 1) {
    if (course.ledges.some((L) => Math.abs(s - L.s) < 3)) continue; // the lip: water pours over it at critical depth, not the drawn level
    const depth = course.levelAt(s) - course.bedSN(s, course.lineAt(s));
    assert.ok(depth > 0.2, `only ${depth.toFixed(2)} m of water on the line at s=${s}`);
  }
});

test('no boulder in the rapids sits on the line', () => {
  for (const b of course.boulders) {
    if (b.kind === 'bank') continue;
    const clear = Math.abs(b.n - course.lineAt(b.s)) - b.r;
    assert.ok(clear > 1.5, `boulder at s=${b.s.toFixed(0)} is ${clear.toFixed(2)} m off the line`);
  }
});

test('the baked bed matches the course and has no holes', () => {
  const world = bakeWorld(course);
  for (const v of world.bed) assert.ok(Number.isFinite(v));
  for (let s = 10; s < course.length - 10; s += 37) {
    const p = course.worldAt(s, course.lineAt(s));
    const i = Math.floor((p.x - world.minx) / 0.25), j = Math.floor((p.z - world.minz) / 0.25);
    const baked = world.bed[j * world.bw + i];
    assert.ok(Math.abs(baked - course.bedSN(s, course.lineAt(s))) < 0.6, `bed differs at s=${s}`);
  }
});

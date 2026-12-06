// The course's rules hold: run with `npm test`.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { makeCourse } from '../src/river/course.js';
import { bakeWorld } from '../src/river/world.js';

const course = makeCourse(7);
course.close();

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

import { SETTLE } from '../src/river/course.js';
import { START, piece } from '../src/river/plan.js';

const grown = (pieces, together) => {
  const c = makeCourse(7, START);
  const list = Array.from({ length: pieces }, (_, n) => piece(n % 4, n, 7));
  if (together) c.extend(list.flat()); else for (const p of list) c.extend(p);
  return c;
};

test('a grown river: level never rises, heading stays down the valley, it never comes back near itself', () => {
  const c = grown(40, false);
  assert.ok(c.length > 8000, `only ${c.length} m`);
  for (let i = 1; i < c.count; i++) assert.ok(c.level[i] <= c.level[i - 1] + 1e-9, `rises at s=${i}`);
  for (let i = 0; i < c.count; i++) assert.ok(Math.abs(Math.atan2(c.tx[i], c.tz[i])) < 1.3, `heading at s=${i}`);
  let worst = Infinity;
  for (let i = 0; i < c.count; i += 7) for (let j = i + 400; j < c.count; j += 7) worst = Math.min(worst, Math.hypot(c.x[i] - c.x[j], c.z[i] - c.z[j]));
  assert.ok(worst > 150, `comes within ${worst.toFixed(0)} m of itself`);
});

test('growing a piece at a time makes the same river as growing it at once, up to where it can still change', () => {
  const a = grown(8, false), b = grown(8, true);
  assert.equal(a.length, b.length);
  for (let s = 0; s < a.length - SETTLE; s += 3.7)
    for (const n of [-12, -4, 0, 3, 9, 30]) assert.ok(Math.abs(a.bedSN(s, n) - b.bedSN(s, n)) < 1e-6, `bed differs at s=${s.toFixed(1)}, n=${n}`);
});

test('a piece for hard work is steeper than one for resting', () => {
  const fall = (level) => {
    let drop = 0, len = 0;
    for (let n = 0; n < 20; n++) for (const r of piece(level, n, 7)) { drop += (r.slope ?? (r.kind === 'pool' ? 0.002 : 0.004)) * r.len + (r.drop ?? 0); len += r.len; }
    return drop / len;
  };
  assert.ok(fall(0) < fall(1) && fall(1) < fall(2), `${fall(0)} ${fall(1)} ${fall(2)}`);
});

import { Baker } from '../src/river/baker.js';

test('the worker side (run in place under Node) bakes a region and a stretch of valley', async () => {
  const b = new Baker(7, START);
  b.extend(piece(1, 0, 7));
  const w = await b.region(-100, -60, 128);
  assert.equal(w.bw, 512);
  for (const v of w.bed) assert.ok(Number.isFinite(v));
  const c = await b.chunk(0, 100);
  assert.ok(c.land.idx.length > 0 && c.water.idx.length > 0 && c.spots.length > 50);
  for (const v of c.land.nrm) assert.ok(Number.isFinite(v));
});

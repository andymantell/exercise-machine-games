import test from 'node:test';
import assert from 'node:assert/strict';
import { bearingOf, fromGrid, fromGridRef, headingOf, headingTo, toGrid } from '../src/app/grid.js';

test('grid references land where the conventions say', () => {
  assert.deepEqual(fromGrid(90000, 10000), { x: 0, z: 0 });
  assert.deepEqual(fromGridRef('SV 902 108'), { x: 200, z: -800 });
  assert.deepEqual(fromGridRef('SV90201085'), { x: 200, z: -850 });
  assert.deepEqual(toGrid(200, -850), { e: 90200, n: 10850 });
  assert.throws(() => fromGridRef('SW 902 108'));
});

test('headings and compass bearings agree', () => {
  const near = (a, b) => assert.ok(Math.abs(a - b) < 1e-9, `${a} is not ${b}`);
  near(bearingOf(headingTo(0, 0, 0, -10)), 0); // north
  near(bearingOf(headingTo(0, 0, 10, 0)), 90); // east
  near(bearingOf(headingTo(0, 0, 0, 10)), 180);
  near(bearingOf(headingTo(0, 0, -10, 0)), 270);
  near(bearingOf(headingOf(123)), 123);
});

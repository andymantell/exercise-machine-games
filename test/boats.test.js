import test from 'node:test';
import assert from 'node:assert/strict';
import { existsSync } from 'node:fs';
import { BOATS, boatProblems, inService, liveryFor } from '../src/boats/catalogue.js';

test('every boat in the catalogue is sound, and no two share an id', () => {
  for (const b of BOATS) assert.deepEqual(boatProblems(b), [], b.id ?? b.name);
  assert.equal(new Set(BOATS.map((b) => b.id)).size, BOATS.length);
});

test('every model file a boat names is there', () => {
  for (const b of BOATS) for (const url of [b.model?.url, ...b.liveries.map((l) => l.url)]) {
    if (url) assert.ok(existsSync(new URL(`../public/${url}`, import.meta.url)), `${b.id}: public/${url}`);
  }
});

test('service years and liveries', () => {
  const b = { service: [{ from: 1960, to: 1972 }, { from: 1990, to: null }], liveries: [{ from: 1960, to: 1972, name: 'old' }, { from: 1990, to: null, name: 'new' }] };
  assert.deepEqual([1959, 1960, 1980, 2026].map((y) => inService(b, y)), [false, true, false, true]);
  assert.deepEqual([1950, 1965, 1980, 2026].map((y) => liveryFor(b, y).name), ['old', 'old', 'old', 'new']);
});

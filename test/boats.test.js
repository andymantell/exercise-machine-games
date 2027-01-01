import test from 'node:test';
import assert from 'node:assert/strict';
import { existsSync, statSync } from 'node:fs';
import { BOATS, boatProblems, boatsIn, inService, liveryFor } from '../src/boats/catalogue.js';
import { wantsFine } from '../src/boats/load.js';
import { FERRIES } from '../src/boats/ferries/index.js';
import { places } from '../src/boats/ferries/passengers.js';

test('every boat in the catalogue is sound, and no two share an id', () => {
  for (const b of BOATS) assert.deepEqual(boatProblems(b), [], b.id ?? b.name);
  assert.equal(new Set(BOATS.map((b) => b.id)).size, BOATS.length);
});

test('every model file a boat names is there', () => {
  for (const b of BOATS) for (const url of [b.model?.url, b.model?.fine, ...b.liveries.flatMap((l) => [l.url, l.fine])]) {
    if (url) assert.ok(existsSync(new URL(`../public/${url}`, import.meta.url)), `${b.id}: public/${url}`);
  }
});

test('service years and liveries', () => {
  const b = { service: [{ from: 1960, to: 1972 }, { from: 1990, to: null }], liveries: [{ from: 1960, to: 1972, name: 'old' }, { from: 1990, to: null, name: 'new' }] };
  assert.deepEqual([1959, 1960, 1980, 2026].map((y) => inService(b, y)), [false, true, false, true]);
  assert.deepEqual([1950, 1965, 1980, 2026].map((y) => liveryFor(b, y).name), ['old', 'old', 'old', 'new']);
});

// A working boat may have only her skipper and a hand: nobody goes to the races aboard her
test('every ferry model has seats and someone at the wheel, inside her own hull', () => {
  for (const b of FERRIES) for (const year of new Set(b.liveries.map((l) => l.from ?? b.service[0].to ?? 1990))) {
    const who = places(b, year, { full: 1 });
    assert.ok(who.length > (b.kind === 'work' ? 1 : 10), `${b.id} ${year}: ${who.length} aboard`);
    assert.equal(who.filter((p) => p.crew).length, 1, `${b.id} ${year}: nobody steering`);
    for (const p of who) assert.ok(Math.abs(p.x) < b.dims.beam / 2 && Math.abs(p.z) < b.dims.length / 2, `${b.id}: someone overboard at ${p.x}, ${p.z}`);
  }
});

test('there are launches to follow the race in any year', () => {
  for (let y = 1963; y <= 2026; y++) assert.ok(boatsIn(y, ['ferry', 'pleasure']).length >= 4, `${y}`);
});

test('a boat modelled in full shows her fine model only close to, and only on a machine with power to spare', () => {
  assert.equal(wantsFine(20, 1), false, 'a phone never gets it');
  assert.equal(wantsFine(20, 2), true);
  assert.equal(wantsFine(500, 2), false);
  for (const b of BOATS) if (b.model?.fine) assert.ok(statSync(new URL(`../public/${b.model.url}`, import.meta.url)).size < 4e5, `${b.id}: her light model is not light`);
});

test('people can be put in a boat that is no more than her seats, as the lifeboat on a shout is', () => assert.equal(places({ seats: { seats: [[0, 1, 0, 0, true]] } }, 2000, { full: 1 }).length, 1));

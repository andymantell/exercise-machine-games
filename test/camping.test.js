// Who is camping when (src/scenery/camping.js), and the shapes they are drawn in from afar.
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import test from 'node:test';
import * as THREE from 'three';
import { KINDS, SITES, campOn, yearOf } from '../src/scenery/camping.js';
import { lay } from '../src/scenery/close.js';
import { pitchOn } from '../src/scenery/tents.js';

const tents = (site, date) => campOn(site, date).filter((t) => t.name.startsWith('tent')), open = SITES.filter((s) => !s.groups), many = (site, md) => [2024, 2025, 2026, 2027].reduce((n, y) => n + tents(site, `${y}-${md}`).length, 0) / 4;

test('every campsite fills up through the season, is fullest in August and is empty in winter', () => {
  for (const s of open) {
    const n = ['04-10', '05-20', '06-15', '07-10', '08-12'].map((d) => many(s, d)); for (let i = 1; i < n.length; i++) assert.ok(n[i] > n[i - 1] * 1.1, `${s.name}: ${n}`);
    assert.ok(n[4] > s.pitches.length * 0.75 && n[0] < s.pitches.length * 0.32, `${s.name}: ${n}`); assert.ok(many(s, '09-20') < n[4] * 0.6);
    for (const d of ['01-10', '02-20', '11-05', '12-29']) assert.equal(many(s, d), 0);
  }
});

test('people come and go: only the long stay row, and a site\'s own bell tents, are there all summer', () => {
  for (const s of SITES) for (const t of yearOf(s, 2027)) { const nights = t.to - t.from, p = s.pitches[t.pitch]; assert.ok(p.long || p.stands ? nights > 90 : nights <= 21, `${s.name}: ${nights} nights`); }
  const s = SITES[0], on = (d) => new Set(tents(s, d).filter((t) => !s.pitches.find((p) => p.x === t.x && p.z === t.z).long).map((t) => `${t.x} ${t.z} ${t.name} ${t.dye} ${t.size}`)), a = on('2027-07-20'), b = on('2027-08-03'), both = [...b].filter((k) => a.has(k)).length; assert.ok(b.size > 20 && both < b.size * 0.6, `${both} of ${b.size} the same a fortnight later`);
  assert.ok(s.pitches.filter((p) => p.long).length >= 14);
});

test('nobody shares a pitch, and a day is always the same', () => {
  for (const s of SITES) for (const d of ['2027-05-08', '2027-08-12']) { const at = tents(s, d).map((t) => `${t.x} ${t.z}`); assert.equal(new Set(at).size, at.length); assert.deepEqual(campOn(s, d), campOn(s, d)); }
});

test('a tent lies on its slope as close.js would lay it', () => {
  const h = (x, z) => 5 + 0.1 * x - 0.06 * z, a = pitchOn({ x: 3, z: 4, turn: 0.7, size: 1.1 }, [h(3, 4), 0.1, -0.06]).elements, b = lay({ x: 3, z: 4, turn: 0.7, size: 1.1, flat: 1.6 }, h).elements; a.forEach((v, i) => assert.ok(Math.abs(v - b[i]) < 0.02, `${i}: ${v} ${b[i]}`)); assert.ok(new THREE.Matrix4().fromArray(a).determinant() > 0);
});

test('the far shapes are light: run node tools/close/camp.mjs', () => {
  for (const k of KINDS) { const b = readFileSync(new URL(`../public/models/close/${k}-far.glb`, import.meta.url)), g = JSON.parse(b.subarray(20, 20 + b.readUInt32LE(12)).toString()); assert.ok(g.accessors[g.meshes[0].primitives[0].indices].count / 3 <= 450, k); }
});

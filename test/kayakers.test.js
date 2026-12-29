import assert from 'node:assert/strict';
import { existsSync } from 'node:fs';
import { readFile } from 'node:fs/promises';
import { test } from 'node:test';
import * as THREE from 'three';
import { COURSES, Course } from '../src/race/courses.js';
import { Heights } from '../src/scilly/heights.js';
import { crossing, edge, hauled, KAYAKS, PADDLES, PEOPLE, trip, TRIPS } from '../src/scenery/kayakers.js';
import FIT from '../src/scenery/kayaks-fit.js';
import { Paddler } from '../src/scenery/paddler.js';

const land = Heights.load(async (name) => new Response(await readFile(new URL(`../public/scilly/${name}`, import.meta.url)))).then(async (map) => { await map.want(1950, -5750, 500); await map.want(600, -6360, 200); return (x, z) => map.at(x, z); });

test('the kayaks have the makers\' lengths and beams, and float on the weight aboard', () => {
  for (const [name, long, beam] of [['tekno', 2.06, 0.62], ['charleston', 4.55, 0.63], ['freedom', 4.0, 0.78], ['dancer', 3.53, 0.61]]) {
    const f = FIT[name]; assert.equal(f.long, long); assert.ok(Math.abs(2 * Math.max(...f.half) - beam) < 0.012, name); assert.ok(f.sits > 0.07 && f.sits < 0.16, `${name} sits ${f.sits}`);
    for (const kind of ['', '-mid', '-lite']) assert.ok(existsSync(new URL(`../public/models/close/kayak-${name}${kind}.glb`, import.meta.url)));
  }
});

test('every trip has a boat and a paddle for each person, and nobody is in two', () => {
  for (const t of TRIPS) { const who = Object.values(t); assert.ok(who.length > 1); assert.equal(new Set(who).size, who.length); for (const [b, p] of Object.entries(t)) assert.ok(PEOPLE[p] && PADDLES[KAYAKS[b].paddle], `${b} ${p}`); }
});

test('they keep to water deep enough for them at any tide, and clear of the races; at low tide they stay ashore', async () => {
  const at = await land, courses = COURSES.map((d) => new Course(d));
  for (const level of [2.9, 1.5, 0.5, 0, -0.3]) for (const n of [0, 1, 2]) {
    const way = trip(at, level, n); assert.ok(way, `a way at ${level}`); assert.ok(way.length * 4 > 500);
    for (const [x, z] of way) assert.ok(level - at(x, z) > 0.2, `${(level - at(x, z)).toFixed(2)} m at ${x.toFixed(0)}, ${z.toFixed(0)}, tide ${level}`);
    for (const c of courses) for (let q = 0; q < c.length; q += 25) { const p = c.at(q); for (let i = 0; i < way.length; i += 8) assert.ok(Math.hypot(p.x - way[i][0], p.z - way[i][1]) > 150, c.id); }
  }
  assert.equal(trip(at, -2.5, 0), null); assert.ok(edge(at, 2)[1] < edge(at, 0)[1]); // the tide comes up the beach
});

test('the paddle goes in by the feet on one side, comes out by the hip, and is clear of the water on the other; hands stay on it', () => {
  for (const [name, k] of Object.entries(KAYAKS)) {
    const p = new Paddler({ ...PEOPLE.cap, deck: k.deck, paddle: PADDLES[k.paddle] }, { x: k.hips[0], y: k.hips[1], water: FIT[name].sits, rim: FIT[name].rim, feet: k.feet }), water = FIT[name].sits, tip = [new THREE.Vector3(), new THREE.Vector3()];
    const at = (turn) => { p.pose(turn, 1); return p.tips.map((v, i) => tip[i].copy(v)); };
    const [left, right] = at(Math.PI / 2); assert.ok(left.y < water - 0.02 && right.y > water + 0.5, `${name}: ${left.y.toFixed(2)} ${right.y.toFixed(2)}`); assert.ok(left.z < 0 && right.z > 0); // z is to starboard
    const first = at(0.5)[0].x, last = at(Math.PI - 0.5)[0].x; assert.ok(first - last > 0.6, `${name} pulls ${(first - last).toFixed(2)}`); assert.ok(at(-Math.PI / 2)[1].y < water - 0.02);
    for (let a = 0; a < 6.3; a += 0.4) for (const hand of ['handL', 'handR']) { p.pose(a, 1); const h = new THREE.Vector3().setFromMatrixPosition(p.bones[p.at[hand]].matrixWorld), arm = new THREE.Vector3().setFromMatrixPosition(p.bones[p.at[`upper${hand[4]}`]].matrixWorld); assert.ok(h.distanceTo(arm) < 0.63 * PEOPLE.cap.size, `${name} ${a.toFixed(1)} reaches ${h.distanceTo(arm).toFixed(2)}`); }
    assert.ok(Number.isFinite(p.mesh.geometry.attributes.position.array.reduce((s, v) => s + v, 0)));
  }
});

test('they can cross to Tean, keeping out of the moorings, and leave the boats above the tide there', async () => {
  const at = await land;
  for (const level of [2.9, 1.5, 0, -0.5]) {
    const way = crossing(at, level); assert.ok(way, `a way at ${level}`);
    for (const [x, z] of way) { assert.ok(level - at(x, z) > 0.15, `${(level - at(x, z)).toFixed(2)} m at ${x.toFixed(0)}, ${z.toFixed(0)}, tide ${level}`); assert.ok(Math.hypot(x - 1400, z + 6050) > 250); }
    const [x, z] = hauled(at, level); assert.ok(at(x, z) > level + 0.1 && at(x, z) < level + 2.2, `${at(x, z).toFixed(1)} at ${level}`);
  }
});

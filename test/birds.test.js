import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import { test } from 'node:test';
import * as THREE from 'three';
import { Heights } from '../src/scilly/heights.js';
import { FAR, FINE, KINDS, shape } from '../src/scenery/bird-shapes.js';
import { AIR, beat, steer } from '../src/scenery/bird-flight.js';
import { ORDER, ROCKS, SHORES, TOWN, atRocks, atShore, atTown } from '../src/scenery/birds-where.js';
import { createBirds } from '../src/scenery/birds.js';

const open = (name) => readFile(new URL(`../public/${name}`, import.meta.url));
globalThis.fetch = async (url) => new Response(await open(`${url}`.replace(/^\.?\//, '')));
const perches = JSON.parse(await open('scenery/perches.json'));

test('every bird is a sound mesh, and a light one far off', () => {
  for (const kind of ORDER) for (const pose of kind === 'shag' ? ['fly', 'stand', 'dry'] : ['fly', 'stand']) for (let level = FAR; level <= FINE; level++) {
    const s = shape(kind, pose, level), n = s.position.length / 3; for (const k of ['position', 'normal', 'color', 'young', 'rig']) assert.ok(s[k].every(Number.isFinite), `${kind} ${pose} ${level} ${k}`);
    assert.ok(s.index.every((i) => i < n)); assert.ok(s.index.length / 3 <= [260, 1500, 9000][level], `${kind} ${pose} ${level}: ${s.index.length / 3}`);
  }
});

test('the survey\'s pairs are all placed, and no kind is out of season', () => {
  const pairs = (k) => ROCKS.reduce((a, r) => a + r[4 + k], 0); assert.ok(Math.abs(pairs(3) - 655) < 60, `shag ${pairs(3)}`); assert.ok(Math.abs(pairs(1) - 1040) < 90, `lesser ${pairs(1)}`); assert.ok(Math.abs(pairs(2) - 607) < 60, `blackback ${pairs(2)}`);
  const sum = (kind, m) => [...ROCKS.map((r) => atRocks(r, m)), ...TOWN.map((r) => atTown(r, m)), ...SHORES.map((r) => atShore(r, m))].reduce((a, c) => a + c[ORDER.indexOf(kind)], 0);
  assert.ok(sum('lesser', 11) < sum('lesser', 5) * 0.05); assert.ok(sum('turnstone', 5) < sum('turnstone', 0) * 0.1); assert.ok(sum('oystercatcher', 0) > 600 && sum('oystercatcher', 0) < 900, `${sum('oystercatcher', 0)}`);
});

test('there are spots to stand on at every place, above the sea and apart', () => {
  for (const [name] of [...ROCKS, ...TOWN]) {
    const a = perches.places[name]; assert.ok(a?.length >= 4 * 6, `${name}: ${(a?.length ?? 0) / 4}`); for (let i = 0; i < a.length; i += 4) assert.ok(a[i + 2] >= 25 && a[i + 2] < 6000, `${name}: ${a[i + 2]} cm`);
  }
  for (const [name] of SHORES) assert.ok(Math.abs(Math.hypot(...perches.shores[name].slice(2)) - 1) < 0.03, name);
});

test('a gull turns by banking, and comes round to the way it wants', () => {
  const b = { kind: 'herring', x: 0, y: 10, z: 0, h: 0, v: 10, up: 0, bank: 0, phase: 0, flap: 0, rate: 1, wing: [0, 0, 0, 0] }; let most = 0;
  for (let i = 0; i < 240; i++) { steer(b, 1 / 60, 10, 0, 0, { x: 0, z: 0 }); beat(b, 1 / 60, 1); most = Math.max(most, b.bank); } assert.ok(Math.abs(b.h - Math.PI / 2) < 0.05, `${b.h}`); assert.ok(most > 0.3 && Math.abs(b.bank) < 0.05); assert.ok(b.x > 15); assert.ok(AIR.herring.beat === 3);
});

async function world(x, z, { tide = 0, night = 0, traffic, underWay } = {}) {
  const map = await Heights.load(async (f) => new Response(await open(`scilly/${f}`))); await map.want(x, z, 900);
  const ctx = { query: new URLSearchParams(), detail: { finer: 1 }, env: { uniforms: { uNight: { value: night } }, wind: { x: 0.7, z: -0.7, speed: 6 } }, traffic, underWay, sound: { heard: 0, call() { this.heard++; } } }, birds = await createBirds(ctx, (a, b) => map.at(a, b)); new THREE.Scene().add(birds.group);
  const camera = new THREE.PerspectiveCamera(); camera.position.set(x, 15, z + 60); const sea = { height: () => tide, conditions: { date: '2027-05-01', tide: { level: tide } } }; let t = 0;
  return { birds, ctx, camera, map, run(secs, each) { for (let i = 0; i < secs * 30; i++) { t += 1 / 30; birds.update(camera, 1 / 30, sea, t); each?.(t); } } };
}

test('two minutes at St Mary\'s Quay: birds fly, land on the places there are, and never jump or sink', async () => {
  const { birds, ctx, map, run } = await world(235, -850), was = new Map(); let landed = 0, low = 0, flew = 0;
  run(120, () => { for (const b of birds.all) {
    assert.ok([b.x, b.y, b.z, b.h, ...b.wing, ...b.body, ...b.tail].every(Number.isFinite), `${b.kind} ${b.mode}`); const l = was.get(b); if (l) { const v = Math.hypot(b.x - l.x, b.y - l.y, b.z - l.z) * 30; assert.ok(v < 27 || b.mode === 'swim', `${b.kind} ${l.mode} to ${b.mode} at ${v} m/s`); if (l.mode === 'fold' && b.mode === 'stand') landed++; }
    if (b.mode === 'fly') { flew++; if (b.y < Math.max(map.at(b.x, b.z), 0)) low++; } if (b.mode === 'stand') { assert.equal(b.spot.by, b); assert.ok(b.y > 0); } was.set(b, { x: b.x, y: b.y, z: b.z, mode: b.mode });
  } });
  assert.ok(birds.all.length > 60); assert.ok(landed >= 5, `${landed} landed`); assert.ok(low < flew * 0.002, `${low} of ${flew} in the ground`); assert.ok(ctx.sound.heard > 0); assert.ok(birds.near(235, -850, 150).some((b) => b.doing === 'fly'));
});

test('at night nobody goes up, and by day gulls come to a boat hauling her pots', async () => {
  const dark = await world(235, -850, { night: 1 }); dark.run(30); assert.ok(dark.birds.all.length > 30); assert.ok(dark.birds.all.every((b) => b.mode === 'stand' || b.mode === 'swim'));
  const boat = { id: 'a', kind: 'fishing', position: new THREE.Vector3(-600, 0, -1700), heading: 1, speed: 0.6, length: 9, doing: 'hauling' }, day = await world(-600, -1700, { underWay: { boats: [boat] }, traffic: () => null });
  day.run(60, () => { boat.position.x += Math.sin(1) * 0.02; boat.position.z += Math.cos(1) * 0.02; }); const with1 = day.birds.all.filter((b) => b.boat); assert.ok(with1.length > 10, `${with1.length}`);
  assert.ok(with1.filter((b) => Math.hypot(b.x - boat.position.x, b.z - boat.position.z) < 60).length > with1.length * 0.7); boat.doing = 'moored'; day.run(60); assert.ok(day.birds.all.every((b) => !b.boat));
});

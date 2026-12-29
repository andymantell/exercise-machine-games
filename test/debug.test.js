import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import * as THREE from 'three';
import { gridRef, where } from '../src/debug/fly.js';
import { facing, middle, tell, tellParts } from '../src/debug/bench.js';
import { buildingAt, outside, Picker } from '../src/debug/pick.js';
import { onWhat } from '../src/debug/comment.js';
import { reshape, said, spotOf, stateOf } from '../src/debug/talk.js';
import { fromGridRef } from '../src/app/grid.js';
import { unpack } from '../src/scenery/buildings.js';

test('a place is named by the grid reference it stands in', () => {
  assert.equal(gridRef(200.4, -850.6), 'SV 90200 10850');
  const { x, z } = fromGridRef(gridRef(-7321.5, 3012.5));
  assert.ok(Math.abs(x + 7321.5) <= 1 && Math.abs(z - 3012.5) <= 1);
});

test('where a camera is can be given back to it', () => {
  const c = new THREE.PerspectiveCamera(), d = new THREE.PerspectiveCamera(), f = new THREE.Vector3(), g = new THREE.Vector3();
  c.position.set(10, 20, 30); c.lookAt(-40, 5, 90);
  const [x, y, z, yaw, pitch] = where(c);
  assert.deepEqual([x, y, z], [10, 20, 30]);
  d.rotation.set(pitch, yaw, 0, 'YXZ');
  assert.ok(c.getWorldDirection(f).distanceTo(d.getWorldDirection(g)) < 1e-3);
});

test('a wall is known by the building it belongs to', () => {
  const square = [[0, 0], [10, 0], [10, 10], [0, 10]];
  assert.equal(outside(square, 5, 5), 0);
  assert.equal(outside(square, 13, 14), 5);
  const { buildings } = JSON.parse(readFileSync(new URL('../public/scenery/buildings.json', import.meta.url)));
  for (const row of buildings.slice(0, 50)) {
    const b = unpack(row), [x, z] = b.outline[0];
    assert.match(buildingAt([row], 2026, x, z) ?? (row[2] ? 'building w' : ''), /^building w/);
    assert.equal(buildingAt([row], 2026, x + 400, z), null);
  }
  const later = buildings.find((r) => r[1]);
  assert.equal(buildingAt([later], later[1] - 1, ...unpack(later).outline[0]), null, 'not before it was built');
});

test('what is under the pointer: a named boat, the sea past her, and the sky', () => {
  const camera = new THREE.PerspectiveCamera(60, 1, 0.3, 40000), scene = new THREE.Scene(), boat = new THREE.Group();
  camera.position.set(0, 2, 10); camera.updateMatrixWorld();
  boat.add(new THREE.Mesh(new THREE.BoxGeometry(2, 3, 2), new THREE.MeshBasicMaterial())); scene.add(boat); scene.updateMatrixWorld();
  const sea = { sky: {}, conditions: { tide: { level: 0 } }, sample: () => ({ y: 0.5 }) };
  const pick = new Picker({ camera, scene, sea, geography: { heightAt: () => -8 }, scenery: { buildings: [] }, year: () => 2026, named: () => [[boat, 'Dolphin']] });
  pick.look();
  assert.equal(pick.at(0.5, 0.55, 0).on, 'Dolphin');
  const wet = pick.at(0.1, 0.8, 0);
  assert.deepEqual([wet.on, wet.at[1], wet.depth], ['the sea', 0.5, 8.5]);
  assert.equal(pick.at(0.9, 0.1, 0), null);
  assert.equal(onWhat([null, { on: 'the sea' }, { on: 'the sea' }]), 'the sea, the sky');
});

test('a comment waits for whoever did not speak last, until Andy says it is done', () => {
  const c = { at: '2026-12-27T20:00:00.000Z', text: 'roof is wrong', state: 'open' };
  const say = (who, at) => ({ who, at, text: at });
  assert.equal(stateOf(c), 'waiting');
  c.replies = { b: say('claude', '2026-12-27T21:00:00.000Z') };
  assert.equal(stateOf(c), 'look');
  c.replies = { a: say('andy', '2026-12-27T22:00:00.000Z'), ...c.replies };
  assert.equal(stateOf(c), 'waiting');
  assert.deepEqual(said(c).map((w) => w.who), ['andy', 'claude', 'andy'], 'by when it was said');
  assert.equal(stateOf({ ...c, state: 'done' }), 'done');
  assert.equal(spotOf(c), c);
  c.replies.a.box = {};
  assert.equal(spotOf(c), c.replies.a, 'the last box drawn');
});

test('a box keeps to the same thing on a screen of another shape', () => {
  const b = [0.25, 0.2, 0.75, 0.6];
  assert.deepEqual(reshape(b, [1600, 900], [1280, 720]), b);
  assert.deepEqual(reshape(b, [1600, 800], [800, 800]), [0, 0.2, 1, 0.6]);
});

test('the bench looks at what it says, and tells what it measured', () => {
  const eye = [420, 2, -680], target = [300, 8, -520], [x, y, z, yaw, pitch] = facing(eye, target);
  const c = new THREE.PerspectiveCamera(); c.position.set(x, y, z); c.rotation.set(pitch, yaw, 0, 'YXZ');
  const want = new THREE.Vector3(...target).sub(new THREE.Vector3(...eye)).normalize();
  assert.ok(c.getWorldDirection(new THREE.Vector3()).distanceTo(want) < 1e-6);
  assert.equal(middle([3, 1, 2]), 2); assert.equal(middle([]), null);
  const said = tell({ gap: [20, 20, 40], cpu: [5], gpu: [], calls: [300], triangles: [1.5e6] });
  assert.equal(tellParts([{ boats: 1, drawing: 3 }, { boats: 1, drawing: 4 }, { boats: 9, drawing: 4 }]), 'boats 1.0, drawing 4.0 · longest 13.0 ms, of it boats 9.0');
  assert.equal(tellParts([]), 'not measured');
  assert.match(said, /^50 fps \(slow frames 40\.0, worst 40\.0 ms\).*script 5\.0 ms.*time not given.*300 draws.*1\.50 M/);
});

test('detail climbs where there is room, drops where frames are slow, and without graphics times climbs back only as far as 1', async () => {
  const { Detail, STEPS } = await import('../src/app/detail.js');
  const run = (d, seconds, { gap, cpu, gpu }, from = 0) => { let t = from; for (; t < from + seconds * 1000; t += gap) { d.note('gap', gap, t); d.note('cpu', cpu, t); if (gpu) d.note('gpu', gpu, t); } return t; };
  const pc = new Detail(); let t = run(pc, 60, { gap: 8, cpu: 2, gpu: 2 });
  assert.equal(pc.finer, STEPS.at(-1));
  t = run(pc, 4, { gap: 25, cpu: 4, gpu: 14 }, t);
  const down = pc.finer; assert.ok(down < STEPS.at(-1));
  t = run(pc, 30, { gap: 8, cpu: 2, gpu: 2 }, t); assert.equal(pc.finer, down, 'tried the step again too soon');
  run(pc, 90, { gap: 8, cpu: 2, gpu: 2 }, t); assert.ok(pc.finer > down);
  const phone = new Detail(); t = run(phone, 60, { gap: 16.7, cpu: 3 }); assert.equal(phone.finer, 1);
  t = run(phone, 20, { gap: 33, cpu: 9 }, t); assert.equal(phone.finer, STEPS[0]); // a rough patch, then it comes back
  t = run(phone, 150, { gap: 16.7, cpu: 9 }, t); assert.equal(phone.finer, 1);
  const loading = new Detail(); t = run(loading, 8, { gap: 60, cpu: 30 }); run(loading, 20, { gap: 16.7, cpu: 7 }, t); assert.equal(loading.finer, 1, 'the stutter of loading says nothing about the machine');
  const slow = new Detail(); run(slow, 60, { gap: 33, cpu: 10 }); assert.equal(slow.finer, STEPS[0]);
  const crawl = new Detail(); run(crawl, 60, { gap: 900, cpu: 20 }); assert.equal(crawl.finer, STEPS[0]);
  // A laptop: too much script to draw finer, but time to spare on its graphics card, so it gets the scanned surfaces.
  const laptop = new Detail(); t = run(laptop, 60, { gap: 10, cpu: 5.5, gpu: 8.3 }); assert.equal(laptop.finer, 1); assert.equal(laptop.spare, true);
  run(laptop, 5, { gap: 16.7, cpu: 5.5, gpu: 13 }, t); assert.equal(laptop.spare, false); assert.equal(phone.spare, false);
  const still = new Detail(2); run(still, 60, { gap: 33, cpu: 30 }); assert.equal(still.finer, 2);
});

import assert from 'node:assert/strict';
import { existsSync } from 'node:fs';
import { readFile } from 'node:fs/promises';
import { test } from 'node:test';
import { NodeIO } from '@gltf-transform/core';
import { ALL_EXTENSIONS } from '@gltf-transform/extensions';
import { MeshoptDecoder } from 'meshoptimizer';
import * as THREE from 'three';
import { COURSES, Course } from '../src/race/courses.js';
import { Heights } from '../src/scilly/heights.js';
import { createKayakers, edge, hauled, KAYAKS, PADDLES, PEOPLE, PLACES, trip, TRIPS } from '../src/scenery/kayakers.js';
import FIT from '../src/scenery/kayaks-fit.js';
import { Paddler } from '../src/scenery/paddler.js';

const reader = MeshoptDecoder.ready.then(() => new NodeIO().registerExtensions(ALL_EXTENSIONS).registerDependencies({ 'meshopt.decoder': MeshoptDecoder }));
const land = Heights.load(async (name) => new Response(await readFile(new URL(`../public/scilly/${name}`, import.meta.url)))).then(async (map) => { await map.want(1950, -5750, 500); map.maxFine = 400; for (const p of Object.values(PLACES)) for (const [x, z] of p.by ?? [[p.x, p.z]]) await map.want(x, z, 250); return (x, z) => map.at(x, z); });

test('the kayaks have the makers\' lengths and beams, and float on the weight aboard', () => {
  for (const [name, long, beam] of [['tekno', 2.06, 0.62], ['charleston', 4.55, 0.63], ['freedom', 4.0, 0.78], ['dancer', 3.53, 0.61]]) {
    const f = FIT[name]; assert.equal(f.long, long); assert.ok(Math.abs(2 * Math.max(...f.half) - beam) < 0.012, name); assert.ok(f.sits > 0.07 && f.sits < 0.16, `${name} sits ${f.sits}`);
    for (const kind of ['', '-mid', '-lite']) assert.ok(existsSync(new URL(`../public/models/close/kayak-${name}${kind}.glb`, import.meta.url)));
  }
});

test('every trip has a boat and a paddle for each person, and nobody is in two', () => {
  for (const t of TRIPS) { const who = Object.values(t); assert.ok(who.length > 1); assert.equal(new Set(who).size, who.length); for (const [b, p] of Object.entries(t)) assert.ok(PEOPLE[p] && PADDLES[KAYAKS[b].paddle], `${b} ${p}`); }
});

test('only the groups there are go out: with the orange boat, or the yellow and white pair', () => {
  const groups = TRIPS.map((t) => Object.values(t).sort().join()), others = ['shades', 'greenhat', 'wetsuit', 'whitehat'];
  const real = Array.from({ length: 15 }, (_, i) => ['cap', ...others.filter((_, k) => (i + 1) & (1 << k))]).filter((g) => !['greenhat', 'wetsuit', 'whitehat'].every((p) => g.includes(p))); // three people, two boats
  assert.deepEqual([...new Set(groups)].sort(), [...real, ['greenhat', 'shades']].map((g) => g.sort().join()).sort());
  for (const t of TRIPS) { assert.ok(!t.tekno || t.tekno === 'cap'); assert.ok(!t.charleston || t.charleston === 'shades'); assert.ok(!t.dancer || t.dancer !== 'greenhat'); }
});

test('every trip starts from the campsite beach, over water deep enough at any tide, and can come home; at low tide they stay ashore', async () => {
  const at = await land, moorings = [[1400, -6050, 250], [3230, -5190, 220]];
  for (const level of [2.9, 1.5, 0.5, 0, -0.3]) for (const [name, to] of Object.entries(PLACES)) {
    const t = trip(at, level, name), [a, b] = edge(at, level), { way } = t ?? {}; assert.ok(way, `a way to ${name} at ${level}`); assert.ok(Math.hypot(way[0][0] - a, way[0][1] - b) < 1);
    for (const [x, z] of way) { assert.ok(level - at(x, z) > 0.1, `${(level - at(x, z)).toFixed(2)} m at ${x.toFixed(0)}, ${z.toFixed(0)}, to ${name}, tide ${level}`); for (const [mx, mz, r] of moorings) assert.ok(Math.hypot(x - mx, z - mz) > r, `${name} through the moorings`); }
    if (to.by) { assert.ok(Math.hypot(way.at(-1)[0] - a, way.at(-1)[1] - b) < 1); assert.ok(t.rest > 300 && t.rest < way.length * 4 - 300, `${name}: ${t.rest}`); to.by.forEach(([x, z], i) => { const p = way[t.marks[i] / 4]; assert.ok(Math.hypot(p[0] - x, p[1] - z) < 30 && (!i || t.marks[i] > t.marks[i - 1]), `${name} by ${x}, ${z}`); }); }
    else { const [x, z] = hauled(at, level, to); assert.ok(at(x, z) > level + 0.1 && at(x, z) < level + 2.2, `${name}: ${at(x, z).toFixed(1)} at ${level}`); }
  }
  for (const name in PLACES) assert.equal(trip(at, -2.5, name), null); assert.ok(edge(at, 2)[1] < edge(at, 0)[1]); // the tide comes up the beach
});

test('the Eastern Isles, Tean and the ledges are the usual trips, St Mary\'s and Tresco now and then, and there is always one clear of a race', async () => {
  const at = await land, often = (...names) => names.reduce((s, n) => s + PLACES[n].often, 0), rare = often('mary', 'tresco'), isles = often('isles', 'arthurs'), landing = often('ganilly', 'arthur');
  for (const usual of [isles + landing, often('pool', 'tean'), often('rounds', 'moths', 'pigs', 'parks', 'wra', 'higher', 'guthers')]) assert.ok(usual > rare); assert.ok(isles > 3 * landing); // mostly in among them and round them
  for (const c of COURSES.map((d) => new Course(d))) assert.ok(Object.keys(PLACES).filter((n) => PLACES[n].often && trip(at, 1, n).way.every(([x, z]) => c.project(x, z).d > 150)).length > 5, c.def.id);
});

// The whole of a trip, run fast, with a sea that is flat and no models.
const outing = async (place, tide, minutes, each) => {
  const at = await land, sea = { conditions: { tide: { level: tide(0) }, wind: { speed: 3 } }, height: () => sea.conditions.tide.level }, ctx = { query: new URLSearchParams(`kayaks=start&kayakto=${place}&kayakers=4`), env: { uniforms: { uSunDir: { value: new THREE.Vector3(0, 1, 0) } } }, year: 2010, detail: { finer: 1 } };
  const warn = console.warn; console.warn = () => {}; const k = await createKayakers(ctx, at, () => 0.5), camera = new THREE.PerspectiveCamera(); camera.position.set(3000, 300, -5000); // too far off to be seen, so that time runs but nothing is drawn
  for (let t = 0; t < minutes * 60; t += 0.25) { sea.conditions.tide.level = tide(t); k.update(camera, 0.25, sea, t); each(k, t); } console.warn = warn; return k;
};

test('they go there, rest or land, and come home to the campsite beach, without a jump', async () => {
  for (const [place, tide] of [['moths', () => 1], ['isles', (t) => 1.6 - t / 4000], ['parks', () => 1], ['ganilly', () => 1], ['ganilly', (t) => 2 - t / 2400]]) {
    const states = [], last = {}; let rested = 0, apart = 9;
    await outing(place, tide, 125, ({ day, boats }, t) => {
      if (states.at(-1) !== day.state) { states.push(day.state); if (['landed', 'waiting', 'ashore'].includes(day.state)) for (const b of boats) delete last[b.name]; if (states.length === 4 && !PLACES[place].by) for (const b of boats) delete last[b.name]; }
      if (day.state === 'out' && day.pace < 0.02) rested += 0.25;
      if (day.state === 'out') for (const b of boats) { if (last[b.name] && b.v !== 0) assert.ok(Math.hypot(b.x - last[b.name][0], b.z - last[b.name][1]) < 1.6, `${b.name} jumps ${Math.hypot(b.x - last[b.name][0], b.z - last[b.name][1]).toFixed(1)} m on the way to ${place}, ${t} s`); last[b.name] = [b.x, b.z]; }
      if (day.state === 'out' && day.s > 20 && day.s < day.long - 20) for (const b of boats) for (const c of boats) if (b.i < c.i) apart = Math.min(apart, Math.hypot(b.x - c.x, b.z - c.z));
    });
    assert.deepEqual(states.slice(0, PLACES[place].by ? 3 : 5), PLACES[place].by ? ['waiting', 'out', 'waiting'] : ['waiting', 'out', 'landed', 'out', 'waiting'], `${place}: ${states}`);
    assert.ok(apart > 1.1, `${place}: ${apart.toFixed(2)} m between two boats`); if (PLACES[place].by) assert.ok(rested > 120, `rested ${rested} s`);
  }
});

test('the paddle goes in by the feet on one side, comes out by the hip, and is clear of the water on the other', () => {
  for (const [name, k] of Object.entries(KAYAKS)) {
    const p = new Paddler({ ...PEOPLE.cap, deck: k.deck, paddle: PADDLES[k.paddle] }, { x: k.hips[0], y: k.hips[1], water: FIT[name].sits, rim: FIT[name].rim, feet: k.feet }), water = FIT[name].sits, tip = [new THREE.Vector3(), new THREE.Vector3()];
    const at = (turn) => { p.pose(turn, 1); return p.tips.map((v, i) => tip[i].copy(v)); };
    const [left, right] = at(Math.PI / 2); assert.ok(left.y < water - 0.02 && right.y > water + 0.5, `${name}: ${left.y.toFixed(2)} ${right.y.toFixed(2)}`); assert.ok(left.z < 0 && right.z > 0); // z is to starboard
    const first = at(0.5)[0].x, last = at(Math.PI - 0.5)[0].x; assert.ok(first - last > 0.6, `${name} pulls ${(first - last).toFixed(2)}`); assert.ok(at(-Math.PI / 2)[1].y < water - 0.02);
    assert.ok(Number.isFinite(p.mesh.geometry.attributes.position.array.reduce((s, v) => s + v, 0)));
  }
});

test('nobody\'s hat is in front of their face, the paddle never touches it, and both hands stay on the paddle', async () => {
  const io = await reader, v = new THREE.Vector3(), m = new THREE.Matrix4();
  for (const who of Object.keys(PEOPLE)) for (const kind of ['', '-lite']) {
    const doc = await io.read(new URL(`../public/models/close/person-${who}${kind}.glb`, import.meta.url).pathname), node = doc.getRoot().listNodes().find((n) => n.getMesh()), points = {}; m.fromArray(node.getWorldMatrix());
    for (const prim of node.getMesh().listPrimitives()) { const at = prim.getAttribute('POSITION'), to = (points[prim.getMaterial().getName()] ??= []); for (const i of new Set(prim.getIndices().getArray())) to.push(v.fromArray(at.getElement(i, [])).applyMatrix4(m).clone()); }
    for (const part of ['skin', 'eyes', 'hair', 'cloth', 'legs']) assert.ok(points[part]?.length > 50, `${who}${kind} has ${part}`);
    const eye = points.eyes.reduce((s, p) => s.add(p), new THREE.Vector3()).divideScalar(points.eyes.length), front = Math.max(...points.eyes.map((p) => p.z));
    // Seen from in front and from 15 degrees above, the eyes are clear of any hat or hair ahead of them.
    for (const p of [...(points.hat ?? []), ...points.hair]) { const ahead = p.z - front; assert.ok(ahead < 0.003 || Math.abs(p.x) > 0.05 || p.y - eye.y > ahead * Math.tan(0.26) || p.y < eye.y - 0.012, `${who}${kind}: ${p.clone().sub(eye).toArray().map((q) => q.toFixed(3))}`); }
    if (kind) for (const [name, k] of Object.entries(KAYAKS)) {
      const p = new Paddler({ ...PEOPLE[who], deck: '#000', paddle: PADDLES[k.paddle] }, { x: k.hips[0], y: k.hips[1], water: FIT[name].sits, rim: FIT[name].rim, feet: k.feet }), a = new THREE.Vector3(), b = new THREE.Vector3(), line = new THREE.Line3(), near = new THREE.Vector3();
      p.fit = p.read(node.getMesh().getExtras()); const head = [...points.hair, ...(points.hat ?? points.eyes)];
      for (let t = 0; t < 24; t++) {
        p.pose((t / 24) * Math.PI * 2, 1); const d = p.tips[0].clone().sub(p.tips[1]).normalize(); line.set(b.copy(p.tips[1]).addScaledVector(d, -0.2), a.copy(p.tips[0]).addScaledVector(d, 0.2)); let least = 9;
        for (const q of head) { v.copy(q).applyMatrix4(p.fit.of.head.matrixWorld); least = Math.min(least, line.closestPointToPoint(v, true, near).distanceTo(v)); } assert.ok(least > 0.02, `${who} in ${name}, ${t}: ${least.toFixed(3)}`);
        for (const s of ['L', 'R']) { v.copy(p.fit.grip[s]).applyMatrix4(p.fit.of[`hand${s}`].matrixWorld); assert.ok(line.closestPointToPoint(v, true, near).distanceTo(v) < 0.004, `${who} in ${name}: hand ${s}`); const w = p.fit.at[`hand${s}`], one = v.copy(w).applyMatrix4(p.fit.of[`hand${s}`].matrixWorld).clone(), two = v.copy(w).applyMatrix4(p.fit.of[`turn${s}`].matrixWorld); assert.ok(one.distanceTo(two) < 0.03, `${who} in ${name}, ${t}: wrist ${s} ${one.distanceTo(two).toFixed(3)}`); }
      }
    }
  }
});

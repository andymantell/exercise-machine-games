import * as THREE from 'three';
import { GigRig } from '../src/race/crew.js';
import test from 'node:test';
import assert from 'node:assert/strict';
import { GigCrew } from '../src/race/rowing.js';
import { Machine } from '../src/game/machine.js';
import { createHull } from '../src/sea/hull.js';
import { bearingOf, headingOf } from '../src/app/grid.js';
import { GIGS } from '../src/boats/gigs/index.js';

const flat = { sample: (x, z, t, o = {}) => Object.assign(o, { y: 0, nx: 0, ny: 1, nz: 0, vx: 0, vy: 0, vz: 0, depth: 20 }) };
const gig = GIGS[0];

function row(seconds, { watts = 200, spm = 32, aim, override, bearing = 90 } = {}) {
  const hull = createHull({ ...gig.dims, mass: gig.mass ?? 950 }), machine = new Machine();
  Object.assign(machine, { auto: true, autoRate: spm, autoWatts: watts });
  hull.place(0, 0, headingOf(bearing));
  const crew = new GigCrew(hull, gig, machine), dt = 1 / 120;
  for (let t = 0; t < seconds; t += dt) { machine.update(dt); crew.step(dt, flat, t, { aim, override }); hull.step(dt, flat, t); }
  return { hull, crew };
}

test('rowing drives her forward, straight, and harder is faster', () => {
  const easy = row(60, { watts: 100 }), hard = row(60, { watts: 300 });
  assert.ok(easy.crew.speed > 1.5 && hard.crew.speed > easy.crew.speed + 0.5, `${easy.crew.speed} then ${hard.crew.speed}`);
  assert.ok(hard.hull.position.x > 150 && Math.abs(hard.hull.position.z) < 0.5, 'east on 090');
});

test('the cox brings her round to the mark, and starboard is starboard', () => {
  const { hull } = row(90, { bearing: 90, aim: { x: 0, z: -5000 } });
  assert.ok(Math.abs(((bearingOf(hull.heading) + 180) % 360) - 180) < 8, `steering ${bearingOf(hull.heading)}`);
  const turn = row(12, { bearing: 90, override: 1 }).hull;
  assert.ok(bearingOf(turn.heading) > 95 && bearingOf(turn.heading) < 270, `from 090 to ${bearingOf(turn.heading)}`);
});

test('a rower keeps the blade just covered whatever the boat and the water do, and carries it clear', () => {
  // A bare boat with one oar a side, 1.05 m inboard and 2.91 out, rolled and with a sloping sea under it.
  const model = new THREE.Group();
  for (const [n, side] of [[1, 1], [2, -1]]) {
    const oar = new THREE.Mesh(new THREE.BoxGeometry(3.96, 0.18, 0.05).translate(side * 0.93, 0, 0));
    oar.name = `oar_${n}`; oar.position.set(side * 0.7, 0.45, 0); model.add(oar);
  }
  const rig = new GigRig(model), sea = (x, z) => 0.12 * Math.sin(x * 0.4 + z * 0.3), p = new THREE.Vector3();
  model.rotation.set(0.03, 0.8, 0.07); model.position.set(40, 0.05, -20); model.updateMatrixWorld(true);
  for (let k = 0; k < 40; k++) rig.pose({ phase: k / 100, rowing: true }, 0, sea, 1 / 60);
  const deep = () => [1, 2].map((n) => { rig.along(n, rig.oars[n].tip - 0.25, p).applyMatrix4(model.matrixWorld); return sea(p.x, p.z) - p.y; });
  for (let k = 5; k < 40; k++) {
    rig.pose({ phase: k / 100, rowing: true }, 0, sea, 1 / 60);
    if (k > 15) for (const d of deep()) assert.ok(d > 0.05 && d < 0.14, `drive ${k}: middle of the blade ${d.toFixed(2)} m down`);
  }
  for (let k = 0; k < 20; k++) rig.pose({ phase: 0.7, rowing: true }, 0, sea, 1 / 60);
  for (const d of deep()) assert.ok(d < -0.2, `coming forward: ${d.toFixed(2)}`);
});

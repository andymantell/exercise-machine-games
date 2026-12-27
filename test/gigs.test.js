import test from 'node:test';
import assert from 'node:assert/strict';
import * as THREE from 'three';
import { GIGS } from '../src/boats/gigs/index.js';
import { gigLines } from '../src/boats/gigs/lines.js';
import { buildGig } from '../src/boats/gigs/build.js';

const SEA = 1026; // kg a cubic metre

test('each gig floats her stated weight near her stated draught', () => {
  for (const b of GIGS) {
    const kg = gigLines(b.dims).volume(b.dims.draught) * SEA;
    assert.ok(Math.abs(kg - b.mass) < 0.12 * b.mass, `${b.id}: displaces ${kg.toFixed(0)} kg for ${b.mass}`);
  }
});

test('the planking has no folds: it widens from the keel and rises to the gunwale', () => {
  const L = gigLines(GIGS[0].dims);
  for (let t = 0.02; t < 1; t += 0.02) for (let s = 0, y = -1; s <= 1.0001; s += 0.05) { const p = L.P(t, Math.min(1, s)); assert.ok(p[1] > y && p[0] > 0, `t ${t} s ${s}`); y = p[1]; }
});

test('every gig builds, to her size, in every livery, with what the race needs', () => {
  for (const b of GIGS) for (const livery of b.liveries) {
    const g = buildGig(b, { year: livery.from, livery }), hull = g.getObjectByName('hull');
    g.traverse((o) => { if (o.isMesh) for (const v of o.geometry.attributes.position.array) assert.ok(Number.isFinite(v), `${b.id}: ${o.name}`); });
    const size = new THREE.Box3().setFromObject(hull).getSize(new THREE.Vector3());
    assert.ok(Math.abs(size.z - b.dims.length) < 0.25 && Math.abs(size.x - b.dims.beam) < 0.12, `${b.id}: ${size.z.toFixed(2)} x ${size.x.toFixed(2)}`);
    for (let n = 1; n <= 6; n++) {
      const oar = g.getObjectByName(`oar_${n}`), seat = g.getObjectByName(`seat_${n}`);
      assert.equal(Math.sign(oar.position.x), n % 2 ? 1 : -1, `${b.id}: odd oars to port, even to starboard`);
      assert.equal(Math.sign(seat.position.x), -Math.sign(oar.position.x), `${b.id}: a rower sits across from their pins`);
      const tip = new THREE.Box3().setFromObject(oar);
      assert.ok(Math.max(tip.max.x, -tip.min.x) > 3, 'the blade is outboard');
    }
    assert.ok(g.getObjectByName('cox') && g.getObjectByName('rudder') && g.getObjectByName('watermask'));
  }
});

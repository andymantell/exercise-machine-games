// A crew rowing a gig: turns the machine's strokes into oar forces on the hull, and the cox's rudder.
// The hull itself, its resistance and how it rides the waves are the sea's (src/sea/hull.js).
//
// Stated approximations:
//   - all six oars pull together and each pulls what the player pulls: the rest of the crew matches the player;
//   - a crew's power reaches the hull at one efficiency, EFFICIENCY, whatever the stroke (blade slip and the
//     rest). The force over the drive is a half sine whose work over the stroke is the stroke's energy;
//   - the force acts level, at the thole pins on the centreline, so rowing alone never turns the boat;
//   - the cox steers by rudder only: a side force at the stern that grows with speed through the water.
import * as THREE from 'three';
import { wrap } from '../app/grid.js';

export const CREW = 6;
export const EFFICIENCY = 0.7; // share of the crew's power that drives the hull; estimated
const RHO = 1026;

export class GigCrew {
  constructor(hull, boat, machine) {
    Object.assign(this, { hull, boat, machine });
    this.rudder = 0; // radians, + turns to starboard
    this.speed = 0; // m/s through the water, forward
    this.F = new THREE.Vector3(); this.P = new THREE.Vector3(); this.s = {};
  }

  // aim: { x, z } the point the cox is steering for, or null to hold straight. override: -1 port .. +1 starboard.
  step(dt, sea, t, { aim = null, override = 0 } = {}) {
    const { hull, machine, F, P } = this;
    const fx = Math.sin(hull.heading), fz = Math.cos(hull.heading), at = hull.position;
    const w = sea.sample(at.x, at.z, t, this.s);
    this.speed = (hull.velocity.x - w.vx) * fx + (hull.velocity.z - w.vz) * fz;

    const push = this.thrust();
    if (push > 0) hull.addForce(F.set(fx * push, 0, fz * push), P.copy(at));

    let want = override * 0.6;
    if (!override && aim) {
      const err = wrap(Math.atan2(aim.x - at.x, aim.z - at.z) - hull.heading); // + is to port
      want = Math.max(-0.6, Math.min(0.6, -(err * 1.6 - hull.yawRate * 2.2)));
    }
    this.rudder += Math.max(-1.5 * dt, Math.min(1.5 * dt, want - this.rudder)); // a cox moves the yoke lines so fast
    // Lift of a small rudder, about 0.25 m2, slope 2.5 a radian: estimated.
    const side = 0.5 * RHO * 0.25 * 2.5 * this.rudder * this.speed * Math.abs(this.speed);
    const half = this.boat.dims.length / 2;
    // To turn to starboard the rudder pushes the stern to port (+X at heading 0).
    hull.addForce(F.set(fz * side, 0, -fx * side), P.set(at.x - fx * half, at.y, at.z - fz * half));
  }

  // Newtons on the hull now. A stroke of W watts at a given rate carries W x 60 / rate joules; over the drive the
  // force is a half sine whose work at the boat's speed is that energy times EFFICIENCY.
  thrust() {
    const m = this.machine, since = m.now - m.driveStart;
    if (since < 0 || since > m.driveTime) return 0;
    const cycle = m.strokeRate ? 60 / m.strokeRate : 2.5;
    const joules = CREW * m.effort * cycle * EFFICIENCY;
    const metres = Math.max(1.2, this.speed) * m.driveTime; // from rest the blades still travel: at least 1.2 m/s
    return (joules / metres) * (Math.PI / 2) * Math.sin((Math.PI * since) / m.driveTime);
  }
}

// Swing the oars of a drawn gig to the stroke: node names oar_1 .. oar_6 and rudder (docs/conventions.md).
// phase 0..0.4 is the drive, the rest the recovery (Machine.phase).
export function poseOars(model, phase, rowing, rudder = 0) {
  const p = !rowing ? null : phase < 0.4 ? phase / 0.4 : (phase - 0.4) / 0.6;
  const drive = rowing && phase < 0.4;
  // Sweep: + is the blade towards the bow (the catch), - towards the stern (the finish). Angles estimated.
  const c = p === null ? 0 : Math.cos(Math.PI * p), sweep = p === null ? 0 : drive ? 0.15 + 0.6 * c : 0.15 - 0.6 * c;
  const lift = p === null ? 0.02 : drive ? -0.2 : -0.2 + 0.32 * Math.sin(Math.PI * Math.min(1, p * 1.05)) ** 0.5;
  for (let n = 1; n <= 6; n++) {
    const oar = model.getObjectByName(`oar_${n}`);
    if (!oar) continue;
    const side = Math.sign(oar.position.x);
    oar.rotation.set(0, -side * sweep, side * lift, 'YXZ');
  }
  const r = model.getObjectByName('rudder');
  if (r) r.rotation.y = rudder;
}

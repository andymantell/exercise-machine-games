// The raft: a rigid body pushed by the solved water. Nothing scripts its path down the river: the water's
// velocity drags each part of the hull, the surface's slope pushes it downhill, rocks push back, and the oars
// push it along. It spins in eddies because the bow and the stern sit in different water.
//
// Stated approximations:
//   - the hull is five drag points and eight contact points on its outline, not a meshed hull;
//   - pitch and roll follow the water's surface under the hull through a spring; they do not feed back;
//   - the raft does not push the water (the solver does not see it);
//   - steering is a torque from a paddle (the player's, or the guide's when the player leaves it), which bites
//     only as the raft moves through the water: full at RAFT.steerSpeed relative to the surface current, a
//     quarter of it at none (a stern paddle can still pry). So a raft that is not rowed drifts off the line;
//   - the water it floats in is the depth-averaged flow less the stopper's roller (sim.js carries the roller as
//     a backflow speed, since a depth-averaged solver has no vertical circulation).
import { sampleBlock, surfaceVelocity } from '../river/sim.js';

const G = 9.81;
export const RAFT = {
  length: 3.8, beam: 1.9, mass: 260, // raft, frame and rower
  inertia: 260 * (3.8 * 3.8 + 1.9 * 1.9) / 12,
  dragLong: 60, dragLat: 420, // N per (m/s)^2 per point (5 points)
  buoy: 5200, buoyDamp: 900, // N per m of immersion per point; N s/m
  contactK: 26000, contactDamp: 2400, contactFriction: 0.5,
  thrustPeak: 1200, // N at the middle of the drive, for a 180 W stroke
  steerTorque: 1500, rollerShare: 0.4, // N m
  steerSpeed: 1.0, steerFloor: 0.25, // m/s through the water for full steering; the share left at none
};

export class Raft {
  constructor(x, z, heading) {
    this.x = x; this.z = z; this.y = 0;
    this.vx = 0; this.vz = 0; this.vy = 0;
    this.heading = heading; // radians; forward = (sin, cos)
    this.yawRate = 0;
    this.pitch = 0; this.roll = 0; this.pitchV = 0; this.rollV = 0;
    this.thrust = 0;
    this.lastHit = 0;
    this.airborne = 0;
    this.water = null; // last water sample at the centre
  }

  // block: a readAround block from the solver; fallback(x, z) gives the drawn river outside it.
  step(dt, block, fallback, input) {
    const fx = Math.sin(this.heading), fz = Math.cos(this.heading); // forward
    // (rx, rz) = d(forward)/d(heading): the raft's LEFT side (x east, y up, z south is right-handed, so a growing
    // heading turns the raft to its left).
    const rx = fz, rz = -fx;
    const sample = (x, z) => sampleBlock(block, x, z) ?? fallback(x, z);
    const pts = [
      [0, 0], [RAFT.length * 0.42, 0], [-RAFT.length * 0.42, 0], [0, RAFT.beam * 0.42], [0, -RAFT.beam * 0.42],
    ];
    let Fx = 0, Fz = 0, Fy = 0, T = 0;
    let wetPts = 0;
    const heights = [];
    for (const [a, b] of pts) {
      const px = this.x + fx * a + rx * b, pz = this.z + fz * a + rz * b;
      const w = sample(px, pz);
      // Point velocity: v + omega x r (yaw only). Yaw is about +y; heading grows turning from +z toward +x.
      const ox = a * fx + b * rx, oz = a * fz + b * rz;
      const pvx = this.vx + this.yawRate * oz, pvz = this.vz - this.yawRate * ox;
      const bottom = this.y - 0.18;
      const imm = Math.max(0, Math.min(0.45, w.w - bottom));
      // Aerated water holds less up: in a stopper's churn the raft sits deeper and the roller gets a better grip.
      const lift = 1 - Math.min(0.6, w.air ?? 0);
      heights.push(w.w);
      // Buoyancy and heave damping
      const fyp = imm > 0 ? RAFT.buoy * imm * lift - RAFT.buoyDamp * this.vy : 0;
      Fy += fyp;
      if (imm > 0.01 && w.h > 0.02) {
        wetPts++;
        // The raft floats in the top of the water: the depth average, turned back upstream in a stopper's
        // roller. Its hull reaches down through the roller into the forward flow under it, so it feels
        // RAFT.rollerShare of the roller's turn (chosen, to keep the hold played on 2026-12-05).
        const [su, sv] = surfaceVelocity(w.u, w.v, (w.roller ?? 0) * RAFT.rollerShare);
        const ux = su - pvx, uz = sv - pvz;
        const sp = Math.hypot(ux, uz);
        const ul = ux * fx + uz * fz, ut = ux * rx + uz * rz;
        const k = Math.min(2, imm / 0.12); // more hull in the water, more grip
        const fl = RAFT.dragLong * ul * sp * k, ft = RAFT.dragLat * ut * sp * k;
        const dfx = fl * fx + ft * rx, dfz = fl * fz + ft * rz;
        Fx += dfx; Fz += dfz;
        T += oz * dfx - ox * dfz; // torque on the heading: F . d(offset)/d(heading)
      }
    }
    // The water's surface slope pushes a floating body downhill (the pressure gradient under it).
    const c = sample(this.x, this.z);
    this.water = c;
    if (wetPts > 0) {
      const e = 0.6;
      const gx = (sample(this.x + e, this.z).w - sample(this.x - e, this.z).w) / (2 * e);
      const gz = (sample(this.x, this.z + e).w - sample(this.x, this.z - e).w) / (2 * e);
      const share = wetPts / 5;
      Fx -= RAFT.mass * G * gx * share;
      Fz -= RAFT.mass * G * gz * share;
    }
    // Oars
    Fx += this.thrust * fx; Fz += this.thrust * fz;
    // Steering: from the player, else the guide aims at the line ahead. The paddle bites as the raft moves
    // through the water, which it does as it is rowed: speed along the hull relative to the surface current.
    let steer = input.steer;
    this.guiding = steer === 0 && input.guide;
    if (this.guiding) steer = this.guideSteer(input);
    const [cu, cv] = c.h > 0.02 ? surfaceVelocity(c.u, c.v, (c.roller ?? 0) * RAFT.rollerShare) : [0, 0];
    const through = Math.abs((this.vx - cu) * fx + (this.vz - cv) * fz);
    this.bite = RAFT.steerFloor + (1 - RAFT.steerFloor) * Math.min(1, through / RAFT.steerSpeed);
    T -= steer * RAFT.steerTorque * this.bite * (wetPts > 0 ? 1 : 0.1); // steer +1 turns right
    // Yaw damping by the water beyond the point drags (the hull's broad turn).
    T -= 260 * this.yawRate * Math.abs(this.yawRate) * 4 + 120 * this.yawRate;

    // Rocks and banks: contact points round the outline push out of any bed above the hull's bottom.
    let hit = 0;
    for (let k = 0; k < 10; k++) {
      const ang = (k / 10) * Math.PI * 2;
      const a = Math.cos(ang) * RAFT.length * 0.5, b = Math.sin(ang) * RAFT.beam * 0.5;
      const px = this.x + fx * a + rx * b, pz = this.z + fz * a + rz * b;
      const bed = sample(px, pz).B;
      const bottom = this.y - 0.2;
      const pen = bed - bottom;
      if (pen > 0) {
        const e = 0.3;
        let nx = -(sample(px + e, pz).B - sample(px - e, pz).B), nz = -(sample(px, pz + e).B - sample(px, pz - e).B);
        const nl = Math.hypot(nx, nz);
        // On a near flat bed (grounding) push up; on a rock face push out sideways.
        const ox = a * fx + b * rx, oz = a * fz + b * rz;
        const pvx = this.vx + this.yawRate * oz, pvz = this.vz - this.yawRate * ox;
        const steep = Math.min(1, nl / (2 * e) / 1.2);
        if (nl > 1e-6) { nx /= nl; nz /= nl; } else { nx = -ox; nz = -oz; const l = Math.hypot(nx, nz) || 1; nx /= l; nz /= l; }
        const p = Math.min(pen, 0.5);
        const vn = pvx * nx + pvz * nz;
        const fn = Math.max(0, RAFT.contactK * p * steep - RAFT.contactDamp * vn * steep);
        // friction along the rock
        const tvx = pvx - vn * nx, tvz = pvz - vn * nz, tl = Math.hypot(tvx, tvz);
        let cfx = fn * nx, cfz = fn * nz;
        if (tl > 1e-3) { cfx -= (RAFT.contactFriction * fn * tvx) / tl; cfz -= (RAFT.contactFriction * fn * tvz) / tl; }
        // grounding: bottom drag
        const ground = (1 - steep) * p * 4000;
        cfx -= ground * pvx * 0.5; cfz -= ground * pvz * 0.5;
        Fy += (1 - steep) * RAFT.contactK * 0.5 * p - 400 * this.vy * (1 - steep);
        Fx += cfx; Fz += cfz;
        T += oz * cfx - ox * cfz;
        hit = Math.max(hit, Math.abs(vn) * steep);
      }
    }
    this.lastHit = hit;

    // Integrate
    Fy -= RAFT.mass * G;
    this.vx += (Fx / RAFT.mass) * dt; this.vz += (Fz / RAFT.mass) * dt; this.vy += (Fy / RAFT.mass) * dt;
    this.yawRate += (T / RAFT.inertia) * dt;
    this.x += this.vx * dt; this.z += this.vz * dt; this.y += this.vy * dt;
    this.heading += this.yawRate * dt;
    this.airborne = wetPts === 0 ? this.airborne + dt : 0;

    // Pitch and roll follow the surface under the hull.
    const [hC, hB, hS, hR, hL] = heights;
    const tp = Math.atan2(hB - hS, RAFT.length * 0.84) * 0.9, tr = Math.atan2(hR - hL, RAFT.beam * 0.84) * 0.9;
    const kk = 60, cd = 9;
    this.pitchV += (kk * (Math.max(-0.6, Math.min(0.6, tp)) - this.pitch) - cd * this.pitchV) * dt;
    this.rollV += (kk * (Math.max(-0.5, Math.min(0.5, tr)) - this.roll) - cd * this.rollV) * dt;
    this.pitch += this.pitchV * dt; this.roll += this.rollV * dt;
  }

  guideSteer(input) {
    const t = input.target; // {x, z} the point to aim at
    if (!t) return 0;
    const want = Math.atan2(t.x - this.x, t.z - this.z);
    let err = want - this.heading;
    err = Math.atan2(Math.sin(err), Math.cos(err));
    return Math.max(-1, Math.min(1, -(err * 2.2 - this.yawRate * 1.2)));
  }
}

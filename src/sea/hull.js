// What the water does to a hull. Owned by the sea thread; the contract is in docs/conventions.md "The sea".
// PLACEHOLDER: slides on the water in the plane with a simple drag, and springs to the surface under five points.
import * as THREE from 'three';

const RHO = 1026; // kg/m3, sea water
const Y = new THREE.Vector3(0, 1, 0);

export function createHull({ length, beam, draught, mass }) {
  const position = new THREE.Vector3(), velocity = new THREE.Vector3(), quaternion = new THREE.Quaternion();
  const F = new THREE.Vector3(), s = {}, e = new THREE.Euler(0, 0, 0, 'YXZ');
  let heading = 0, yawRate = 0, torque = 0, pitch = 0, roll = 0, vp = 0, vr = 0;
  const wetted = 0.75 * length * (beam + 2 * draught); // m2, rough
  // Along: friction and form together, about 0.0032 of the wetted area. Across: a flat plate as deep as she sits.
  const along = 0.5 * RHO * wetted * 0.0032, across = 0.5 * RHO * length * draught * 1.1;
  const inertia = (mass * length * length) / 14;
  const hull = {
    position, velocity, quaternion, mass,
    get heading() { return heading; },
    get yawRate() { return yawRate; },
    place(x, z, h, speed = 0) {
      heading = h; yawRate = 0; pitch = roll = vp = vr = 0;
      position.set(x, 0, z); velocity.set(Math.sin(h) * speed, 0, Math.cos(h) * speed);
      quaternion.setFromAxisAngle(Y, h);
    },
    addForce(f, p) {
      F.add(f);
      torque += (p.z - position.z) * f.x - (p.x - position.x) * f.z;
    },
    step(dt, sea, t) {
      const fx = Math.sin(heading), fz = Math.cos(heading), l = length * 0.35, b = beam * 0.4;
      const h = (a, p) => sea.sample(position.x + fx * a + fz * p, position.z + fz * a - fx * p, t, s).y;
      const bow = h(l, 0), stern = h(-l, 0), port = h(0, b), star = h(0, -b), mid = h(0, 0);
      // Through the water, along the hull (u) and to port (v)
      const rx = velocity.x - s.vx, rz = velocity.z - s.vz;
      const u = rx * fx + rz * fz, v = rx * fz - rz * fx;
      const Fu = -along * u * Math.abs(u), Fv = -across * v * Math.abs(v) - 40 * v;
      velocity.x += ((F.x + Fu * fx + Fv * fz) / mass) * dt;
      velocity.z += ((F.z + Fu * fz - Fv * fx) / mass) * dt;
      // Turning: the hull's ends sweep sideways through the water.
      torque -= (across * length ** 3 * yawRate * Math.abs(yawRate)) / 32 + across * length * 0.12 * Math.abs(u) * length * yawRate;
      yawRate += (torque / inertia) * dt;
      heading += yawRate * dt;
      velocity.y += (30 * ((bow + stern + 2 * mid) / 4 - position.y) - 8 * velocity.y) * dt;
      position.addScaledVector(velocity, dt);
      vp += (30 * (Math.atan2(bow - stern, 2 * l) - pitch) - 8 * vp) * dt; pitch += vp * dt;
      vr += (20 * (Math.atan2(port - star, 2 * b) - roll) - 4 * vr) * dt; roll += vr * dt;
      quaternion.setFromEuler(e.set(-pitch, heading, roll));
      F.set(0, 0, 0); torque = 0;
    },
  };
  return hull;
}

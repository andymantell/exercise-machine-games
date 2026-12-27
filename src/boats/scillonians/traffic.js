// Puts the Scillonian of the year on the water and works her in to St Mary's quay and out again.
import * as THREE from 'three';
import { SCILLONIANS } from './index.js';
import { inService, liveryFor } from '../schema.js';
import { loadBoat } from '../load.js';
import { passage } from './passage.js';

const G = 9.81;

// How a ship this size answers the sea: she takes the average slope and height of the water under her, through her own
// slow roll, pitch and heave. The periods and damping are estimates for a ship of her size, not trial figures.
class Motion {
  constructor({ length, beam }) {
    this.points = [];
    for (const l of [-0.42, -0.21, 0, 0.21, 0.42]) for (const b of [-0.4, 0, 0.4]) this.points.push([b * beam, l * length]);
    this.lxx = this.points.reduce((s, p) => s + p[1] * p[1], 0);
    this.bxx = this.points.reduce((s, p) => s + p[0] * p[0], 0);
    this.heave = { x: null, v: 0, w: (2 * Math.PI) / 5.5, d: 0.5 };
    this.pitch = { x: 0, v: 0, w: (2 * Math.PI) / 5.5, d: 0.45 };
    this.roll = { x: 0, v: 0, w: (2 * Math.PI) / 9, d: 0.22 };
    this.wet = {};
  }

  step(dt, sea, t, p, fast) {
    const s = Math.sin(p.heading), c = Math.cos(p.heading);
    let y = 0, along = 0, across = 0;
    for (const [b, l] of this.points) {
      const h = sea.sample(p.x + s * l + c * b, p.z + c * l - s * b, t, this.wet).y;
      y += h; along += h * l; across += h * b;
    }
    const heel = Math.atan((p.speed * p.yawRate) / G) * 1.6; // leans outwards in a turn, as ships do
    this.go(this.heave, y / this.points.length, dt, fast);
    this.go(this.pitch, -along / this.lxx, dt, fast);
    this.go(this.roll, across / this.bxx + heel, dt, fast);
  }

  go(q, want, dt, fast) {
    if (fast || q.x === null) { q.x = want; q.v = 0; return; }
    for (let left = Math.min(dt, 0.5); left > 1e-6; left -= 0.05) {
      const h = Math.min(left, 0.05);
      q.v += (q.w * q.w * (want - q.x) - 2 * q.d * q.w * q.v) * h;
      q.x += q.v * h;
    }
  }
}

/**
 * createScillonian(ctx, sea) resolves to { group, ship, update(dt, t), at(t) }, or null in a year with no ship.
 * ?ship= arrive (coming up to the buoys as the race starts, the default), sound (from right outside), alongside, sail, or off.
 * ?shipat= moves her that many seconds along from there.
 */
export async function createScillonian(ctx, sea) {
  const want = ctx.query.get('ship') ?? 'arrive';
  const boat = SCILLONIANS.find((b) => b.id === want) ?? SCILLONIANS.find((b) => inService(b, ctx.year)) ?? null;
  if (!boat || want === 'off') return null;
  const model = await loadBoat(boat, ctx.year);
  const group = new THREE.Group();
  group.name = 'scillonian';
  group.add(model);
  const run = passage(boat.dims, { stay: +(ctx.query.get('stay') ?? 1800) });
  const start = { sound: 0, alongside: run.arrives, sail: run.sails - 20 }[want] ?? run.arrives - 540;
  const offset = start + +(ctx.query.get('shipat') ?? 0);
  const motion = new Motion(boat.dims), p = {}, turn = new THREE.Euler(0, 0, 0, 'YXZ');
  const ship = { boat, livery: liveryFor(boat, ctx.year), dims: boat.dims, length: boat.dims.length, beam: boat.dims.beam, draught: boat.dims.draught,
    position: group.position, quaternion: group.quaternion, velocity: new THREE.Vector3(), heading: 0, yawRate: 0, speed: 0, state: '' };
  let first = true;
  const update = (dt, t) => {
    run.at(t + offset, p);
    group.visible = p.state !== 'away';
    if (!group.visible) return;
    motion.step(dt, sea, t, p, first);
    first = false;
    group.position.set(p.x, motion.heave.x, p.z);
    group.quaternion.setFromEuler(turn.set(motion.pitch.x, p.heading, motion.roll.x));
    ship.velocity.set(p.vx, motion.heave.v, p.vz);
    Object.assign(ship, { heading: p.heading, yawRate: p.yawRate, speed: p.speed, state: p.state });
  };
  update(0, 0);
  sea.addWake(ship);
  return { group, ship, update, run, offset };
}

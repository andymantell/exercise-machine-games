// Puts the Scillonian of the year on the water and works her in to St Mary's quay and out again.
import * as THREE from 'three';
import { SCILLONIANS, FREIGHT, freightIsIn } from './index.js';
import { inService, liveryFor } from '../schema.js';
import { loadBoat } from '../load.js';
import { passage, freightPassage } from './passage.js';

const G = 9.81;

// How a ship this size answers the sea: she takes the average slope and height of the water under her, through her own
// slow roll, pitch and heave. The periods and damping are estimates for a ship of her size, not trial figures.
export class Motion {
  constructor({ length, beam }, [bob = 5.5, sway = 9] = []) { // the periods of her pitch and heave, and of her roll, s
    this.points = [];
    for (const l of [-0.42, -0.21, 0, 0.21, 0.42]) for (const b of [-0.4, 0, 0.4]) this.points.push([b * beam, l * length]);
    this.lxx = this.points.reduce((s, p) => s + p[1] * p[1], 0);
    this.bxx = this.points.reduce((s, p) => s + p[0] * p[0], 0);
    this.heave = { x: null, v: 0, w: (2 * Math.PI) / bob, d: 0.5 };
    this.pitch = { x: 0, v: 0, w: (2 * Math.PI) / bob, d: 0.45 };
    this.roll = { x: 0, v: 0, w: (2 * Math.PI) / sway, d: 0.22 };
  }

  step(dt, sea, t, p, fast) {
    const s = Math.sin(p.heading), c = Math.cos(p.heading), tide = sea.conditions?.tide?.level ?? 0;
    if (this.heave.x !== null && this.tide !== undefined) this.heave.x += tide - this.tide; // the tide takes her with it; her own slow heave is for the waves
    this.tide = tide;
    let y = 0, along = 0, across = 0;
    for (const [b, l] of this.points) {
      const h = sea.height(p.x + s * l + c * b, p.z + c * l - s * b, t);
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

// She casts off only while the player is up in the north of St Mary's Road, outward bound: from there a gig at any pace
// is hundreds of metres clear of her until she is out in the Sound (test/scillonians.test.js).
export const clearToSail = (p) => p.z < -1500 && p.x > -900;

/**
 * createScillonian(ctx, sea) -> { group, ship, begin({ year, date, time, racing, which }), update(dt, t, player) }
 *
 * begin() puts out the ship of that year, or none in a year with no ship; or the one whose id is in `which`, as picked on the race menu. In a training row she comes in by the
 * buoys as you start, lies at the quay for `stay` seconds and leaves again; in a race she is alongside already, out of the
 * gigs' way. At night, early and in winter it is the freight ship that lies there (index.js, freightIsIn). ?ship= arrive, sound (from right outside), alongside, sail, off, or a ship's id says otherwise, and
 * ?shipat= moves her that many seconds along.
 */
export function createScillonian(ctx, sea) {
  const group = new THREE.Group();
  group.name = 'scillonian';
  group.visible = false;
  // What the sea needs to know of a hull, as createHull gives it.
  const ship = { boat: null, position: group.position, quaternion: group.quaternion, velocity: new THREE.Vector3(), length: 68, beam: 12, draught: 3,
    heading: 0, yawRate: 0, speed: 0, state: 'away' };
  sea.addWake(ship);
  const p = {}, turn = new THREE.Euler(0, 0, 0, 'YXZ');
  let run = null, motion = null, clock = 0, last = null, shown = null, first = true;

  const begin = async ({ year, date = null, time = null, racing = false, which = 'today' }) => {
    const asked = ctx.query.get('ship'), id = [...SCILLONIANS, ...FREIGHT].some((b) => b.id === asked) ? asked : which, want = (id !== asked && asked) || (racing ? 'alongside' : 'arrive');
    const freight = FREIGHT.find((b) => b.id === id) ?? (id === 'today' && !asked && freightIsIn({ year, date, time }) ? FREIGHT.find((b) => inService(b, year)) : null);
    const boat = want === 'off' ? null : freight ?? SCILLONIANS.find((b) => b.id === id) ?? SCILLONIANS.find((b) => inService(b, year)) ?? null;
    run = null; group.visible = false; ship.state = 'away';
    if (!boat) return;
    const livery = liveryFor(boat, year), key = `${boat.id} ${livery?.name}`;
    if (key !== shown) {
      const model = await loadBoat(boat, year);
      group.clear();
      group.add(model);
      shown = key;
    }
    run = (freight ? freightPassage : passage)(boat.dims, { stay: racing ? 1e5 : +(ctx.query.get('stay') ?? 1200) });
    motion = new Motion(boat.dims);
    clock = freight ? +(ctx.query.get('shipat') ?? 0) : ({ sound: 0, alongside: run.arrives, sail: run.sails - 20 }[want] ?? run.arrives - 540) + +(ctx.query.get('shipat') ?? 0);
    last = null; first = true;
    Object.assign(ship, { boat, livery, dims: boat.dims, length: boat.dims.length, beam: boat.dims.beam, draught: boat.dims.draught });
  };

  const update = (dt, t, player = null) => {
    if (!run) return;
    const step = last === null ? 0 : t - last;
    last = t;
    if (!(clock < run.sails && clock + step >= run.sails && player && !clearToSail(player.position) && ctx.query.get('ship') !== 'sail')) clock += step;
    run.at(clock, p);
    group.visible = p.state !== 'away';
    ship.state = p.state;
    if (!group.visible) { ship.speed = 0; ship.velocity.set(0, 0, 0); return; }
    motion.step(dt, sea, t, p, first);
    first = false;
    group.position.set(p.x, motion.heave.x, p.z);
    group.quaternion.setFromEuler(turn.set(motion.pitch.x, p.heading, motion.roll.x));
    ship.velocity.set(p.vx, motion.heave.v, p.vz);
    Object.assign(ship, { heading: p.heading, yawRate: p.yawRate, speed: p.speed });
  };
  return { group, ship, begin, update, get run() { return run; } };
}

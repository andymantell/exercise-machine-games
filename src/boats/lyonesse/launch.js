// Puts Lyonesse Lady on the water: at her berth inside St Mary's Quay, or out on her round when the day and hour say so (round.js).
// createLyonesse(ctx, sea) -> { group, hull, begin({ year, date, time, level }), update(dt, t, others), idle(seconds) }. ?lyonesse=off, or a time of day such as 08:35 that puts her where she would be then.
import * as THREE from 'three';
import { LAUNCHES } from './index.js';
import { round, departures, enough, BERTHS } from './round.js';
import { Motion } from '../scillonians/traffic.js';
import { board } from '../ferries/passengers.js';
import { inService, liveryFor } from '../schema.js';
import { loadBoat } from '../load.js';

const AHEAD = 45, ROOM = 60; // m: she stops for anything within ROOM of a point AHEAD of her

export function createLyonesse(ctx, sea) {
  const [boat] = LAUNCHES, group = new THREE.Group(), trip = round(), p = {}, turn = new THREE.Euler(0, 0, 0, 'YXZ'); group.name = 'Lyonesse Lady'; group.visible = false;
  const hull = { boat, position: group.position, quaternion: group.quaternion, velocity: new THREE.Vector3(), length: boat.dims.length, beam: boat.dims.beam, draught: boat.dims.draught, heading: 0, yawRate: 0, speed: 0 };
  sea.addWake(hull);
  let on = false, shown = null, motion = null, clock = 0, starts = [], last = null, first = true, way = 1;
  const begin = async ({ year, date = null, time = null, level = 0 }) => {
    const asked = ctx.query.get('lyonesse'); on = asked !== 'off' && inService(boat, year); group.visible = false; if (!on) return;
    const livery = liveryFor(boat, year); hull.livery = livery;
    if (shown !== livery.name) { const model = await loadBoat(boat, year), crew = board(boat, year, { full: 1, cheer: 0, wear: { coat: '#c9d420', legs: '#22314a' } }); group.clear(); group.add(model); if (crew) model.add(crew); shown = livery.name; }
    const hour = /^\d\d:\d\d$/.test(asked ?? '') ? asked : time;
    clock = hour ? hour.split(':').reduce((a, v) => a * 60 + +v, 0) * 60 : 0; starts = hour && (enough(level) || asked) ? (asked ? [510, 780] : date ? departures(date) : []) : [];
    motion = new Motion(boat.dims, [3.2, 4.4]); last = null; first = true; way = 1; // s, estimated for a launch of her size
  };
  // others: what she must not run into, each with a position
  const update = (dt, t, others = []) => {
    if (!on) return;
    const step = last === null ? 0 : Math.max(0, Math.min(1, t - last)), was = starts.find((s) => clock >= s * 60 && clock < s * 60 + trip.ends); last = t;
    if (was !== undefined && hull.speed > 0.3) {
      const x = group.position.x + Math.sin(hull.heading) * AHEAD, z = group.position.z + Math.cos(hull.heading) * AHEAD, clear = !others.some((o) => o && Math.hypot(o.position.x - x, o.position.z - z) < ROOM);
      way += Math.max(-step / 8, Math.min(step / 12, (clear ? 1 : 0.06) - way));
    } else way = 1;
    clock += step * way;
    const start = starts.find((s) => clock >= s * 60 && clock < s * 60 + trip.ends);
    if (start === undefined) Object.assign(p, BERTHS.mary, { speed: 0, yawRate: 0, vx: 0, vz: 0 }); else trip.at(clock - start * 60, p);
    group.visible = true; motion.step(dt, sea, t, p, first); first = false;
    group.position.set(p.x, motion.heave.x, p.z); group.quaternion.setFromEuler(turn.set(motion.pitch.x, p.heading, motion.roll.x));
    hull.velocity.set(p.vx * way, motion.heave.v, p.vz * way); Object.assign(hull, { heading: p.heading, yawRate: p.yawRate * way, speed: p.speed * way });
  };
  const idle = (seconds) => !on || starts.every((s) => s * 60 > clock + seconds || s * 60 + trip.ends < clock); // she stays at the quay that long
  return { group, hull, begin, update, idle };
}

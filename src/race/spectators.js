// The boats that follow the race: the ferries and launches that were working that year (src/boats/), driven by an
// engine and a helm that keep them abreast of the gigs, outside the course and in water deep enough for them.
import * as THREE from 'three';
import { boatsIn } from '../boats/catalogue.js';
import { loadBoat } from '../boats/load.js';
import { board } from '../boats/ferries/passengers.js';
import { seeded } from './field.js';
import { wrap } from '../app/grid.js';
import { aroundLifeboat } from '../scenery/lifeboat.js';

export async function createSpectators({ year, today = year, lifeboats, course, gigs, createHull, count = 4, seed = 1, level = 0, heightAt }) {
  const rnd = seeded(seed * 31 + year), all = boatsIn(year, ['ferry', 'pleasure']);
  const picked = all.map((b) => [rnd(), b]).sort((a, b) => a[0] - b[0]).slice(0, count).map(([, b]) => b);
  // How far the gigs lie out to each side of the course's middle, port then starboard, in metres. Eased as they row, so
  // that no launch swerves when a gig does.
  const spread = () => [Math.max(...gigs.map((g) => g.off)), Math.max(...gigs.map((g) => -g.off))], wide = spread();
  const boats = await Promise.all(picked.map(async (boat, i) => {
    const { length, beam, draught } = boat.dims;
    // Block coefficient 0.42, a launch's: estimated, for boats whose weight is not known.
    const mass = boat.mass ?? 1026 * length * beam * draught * 0.42;
    const hull = createHull({ ...boat.dims, mass }), model = await loadBoat(boat, year);
    const b = { boat, hull, model, side: i % 2 ? -1 : 1, back: -38 + 46 * Math.floor(i / 2) + 14 * rnd(), out: 26 + 14 * Math.floor(i / 2) + length / 2 };
    const people = board(boat, year, { seed: seed * 7 + i, full: 0.6 + 0.4 * rnd(), towards: -b.side }); // side: +1 is to port of the gigs
    if (people) model.add(people);
    const p = spot(b, 0);
    hull.place(p.x, p.z, Math.atan2(p.tx, p.tz));
    return b;
  }));

  // Where a boat wants to be when the race has reached s: to one side of the gigs, ahead of the middle of them or a
  // little astern, or tucked in behind where that is too shallow.
  function spot(b, s) {
    const need = level - (b.boat.dims.draught + 1.2);
    for (const [back, side] of [[b.back, b.side], [b.back, -b.side], [70 + b.back, b.side * 0.6], [110 + b.back, 0]]) {
      const c = course.at(Math.min(s, course.length - 60) - back, 0), out = side * (wide[side > 0 ? 0 : 1] + b.out);
      const x = c.x + c.tz * out, z = c.z - c.tx * out;
      if (heightAt(x, z) < need) return { ...aroundLifeboat(x, z, today, lifeboats === 'all'), tx: c.tx, tz: c.tz };
    }
    const c = course.at(s - 140, 0);
    return c;
  }

  const F = new THREE.Vector3(), P = new THREE.Vector3();
  return {
    boats,
    // speed: what the launches should keep to, m/s.
    step(dt, sea, t, speed) {
      const s = gigs.reduce((a, g) => a + g.s, 0) / gigs.length;
      spread().forEach((w, i) => { wide[i] += (w - wide[i]) * dt * 0.2; });
      for (const b of boats) {
        const { hull } = b, goal = spot(b, s), at = hull.position;
        const dx = goal.x - at.x, dz = goal.z - at.z, d = Math.hypot(dx, dz);
        const fx = Math.sin(hull.heading), fz = Math.cos(hull.heading), ahead = dx * goal.tx + dz * goal.tz;
        // Close to her place she lies along the course and matches the gigs' speed; further off she makes for it.
        const near = Math.exp(-d / 25), hx = dx * (1 - near) + goal.tx * 40 * near, hz = dz * (1 - near) + goal.tz * 40 * near;
        const err = wrap(Math.atan2(hx, hz) - hull.heading);
        const want = Math.max(0, Math.min(6.5, speed + 0.12 * ahead)) * Math.max(0.25, Math.cos(err));
        const v = hull.velocity.x * fx + hull.velocity.z * fz, m = hull.mass;
        const push = m * Math.max(-0.4, Math.min(0.7, (want - v) * 0.8));
        hull.addForce(F.set(fx * push, 0, fz * push), P.copy(at));
        // Helm: a couple about her middle that turns her at a launch's pace.
        const L = b.boat.dims.length, turn = m * L * 0.09 * Math.max(-0.6, Math.min(0.6, err * 0.5 - hull.yawRate * 2.5));
        P.set(at.x + (fx * L) / 2, at.y, at.z + (fz * L) / 2); hull.addForce(F.set(fz * turn, 0, -fx * turn), P);
        P.set(at.x - (fx * L) / 2, at.y, at.z - (fz * L) / 2); hull.addForce(F.multiplyScalar(-1), P);
        hull.step(dt, sea, t);
      }
    },
  };
}

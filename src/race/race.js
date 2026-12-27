// A race: gigs on a line, a start, the row, a finish. No drawing here, so tests can run a whole race under Node.
//
// Stated approximations:
//   - the gigs are held on the line until "Go", so nobody can jump the start or be put out for it;
//   - the coxes are all one cox: each steers for a point ahead on its own share of the course's width, and gives way
//     round a gig it is running up on. A gig's oars reach about 4 m each side, and where two gigs' oars overlap both
//     hulls are pushed apart and both crews lose a part of their stroke, as when blades clash;
//   - every gig is timed as her middle crosses the line.
import * as THREE from 'three';
import { GigCrew } from './rowing.js';
import { headingTo } from '../app/grid.js';

export const REACH = 9; // m between two gigs' centrelines at which their blades touch; estimated from 14 ft oars
const LINE_UP = 7, SET = 2.2; // s: coming up to the line, then "Get set"

export class Race {
  // entries: [{ boat, machine, hull, player?, name? }]. The first is not special; `player` marks the rider's.
  constructor({ course, sea, entries }) {
    this.course = course; this.sea = sea;
    this.state = 'ready'; // ready, lining up, set, racing, done
    this.clock = 0; this.time = 0;
    this.events = []; // [{ type, text? }] since last taken
    const gap = Math.min(course.def.start === 'berths' ? 14 : 22, (2 * course.pts[0].half) / Math.max(1, entries.length - 1));
    this.boats = entries.map((e, i) => {
      const off = (i - (entries.length - 1) / 2) * gap, lane = off / course.pts[0].half;
      const p = course.at(-6, lane);
      e.hull.place(p.x, p.z, headingTo(0, 0, p.tx, p.tz));
      return { ...e, lane, s: -6, off, crew: new GigCrew(e.hull, e.boat, e.machine), finish: null, clash: 0, aim: { x: 0, z: 0 }, called: 0 };
    });
    this.player = this.boats.find((b) => b.player) ?? null;
    this.F = new THREE.Vector3(); this.P = new THREE.Vector3();
  }

  start() { this.state = 'lining up'; this.clock = 0; this.emit('line', 'Come up to the line.'); }
  emit(type, text) { this.events.push({ type, text }); }
  take() { const e = this.events; this.events = []; return e; }

  // One frame's worth of what happens slowly: the start, the crews' machines, the marks, the finish.
  update(dt) {
    this.clock += dt;
    if (this.state === 'lining up' && this.clock > LINE_UP) { this.state = 'set'; this.clock = 0; this.emit('set', 'Get set…'); }
    else if (this.state === 'set' && this.clock > SET) {
      this.state = 'racing'; this.clock = 0;
      for (const b of this.boats) b.machine.go?.();
      this.emit('go', 'Go!');
    }
    for (const b of this.boats) if (!b.player) b.machine.update(dt, this.course.length - b.s, this.course.length);
    const p = this.player, calls = this.course.calls;
    if (p && this.state === 'racing') while (p.called < calls.length && p.s >= calls[p.called].s) this.emit('mark', calls[p.called++].text);
  }

  // One physics step for every gig. t: the sea's time. steer: the arrow keys' override of the player's cox.
  step(dt, t, steer = 0) {
    const racing = this.state === 'racing' || this.state === 'done';
    if (racing) this.time += dt; // the clock runs on after the player is home, for the crews still coming
    this.#clashes(dt);
    for (const b of this.boats) {
      const { hull } = b;
      if (!racing) { this.#hold(b); hull.step(dt, this.sea, t); continue; }
      this.#aim(b);
      b.crew.step(dt, this.sea, t, { aim: b.aim, override: b.player ? steer : 0, share: 1 - 0.5 * b.clash });
      hull.step(dt, this.sea, t);
      const was = b.s, q = this.course.project(hull.position.x, hull.position.z, b.s);
      b.s = q.s; b.off = q.off;
      if (b.finish === null && b.s >= this.course.length) {
        // Split the step where she crossed.
        b.finish = this.time - (dt * (b.s - this.course.length)) / Math.max(1e-6, b.s - was);
        this.emit('finish', b.boat.name);
        if (b.player) { this.state = 'done'; this.emit('home'); }
      }
    }
  }

  // The crew keep her on the line until the start.
  #hold(b) {
    const { hull } = b, home = this.course.at(-6, b.lane), k = hull.mass;
    this.F.set((home.x - hull.position.x) * k * 0.4 - hull.velocity.x * k * 0.9, 0, (home.z - hull.position.z) * k * 0.4 - hull.velocity.z * k * 0.9);
    hull.addForce(this.F, this.P.copy(hull.position));
    b.aim.x = home.x + home.tx * 60; b.aim.z = home.z + home.tz * 60;
    // and pointing down it: a pair of forces at her ends
    const err = Math.atan2(Math.sin(headingTo(0, 0, home.tx, home.tz) - hull.heading), Math.cos(headingTo(0, 0, home.tx, home.tz) - hull.heading));
    const f = (err * 1.5 - hull.yawRate * 2.5) * k, sx = Math.sin(hull.heading), sz = Math.cos(hull.heading);
    hull.addForce(this.F.set(sz * f, 0, -sx * f), this.P.set(hull.position.x + sx * 2, hull.position.y, hull.position.z + sz * 2));
    hull.addForce(this.F.multiplyScalar(-1), this.P.set(hull.position.x - sx * 2, hull.position.y, hull.position.z - sz * 2));
  }

  #aim(b) {
    const c = this.course, look = 22 + 7 * Math.max(0, b.crew.speed);
    // Give way: slide the line sideways past a gig close ahead, or away from one alongside.
    let slide = 0;
    for (const o of this.boats) {
      if (o === b) continue;
      const ds = o.s - b.s, d = b.off - o.off, near = REACH + 4 - Math.abs(d);
      if (near > 0 && ds > -7 && ds < 38) slide += (d >= 0 ? 1 : -1) * near * (ds > 7 ? 1.1 : 0.7);
    }
    b.slide = (b.slide ?? 0) + (slide - (b.slide ?? 0)) * 0.02;
    const s = b.s + look, q = c.at(s, b.lane), over = b.slide;
    // Never off the edge of the clear water.
    const want = Math.max(-q.half, Math.min(q.half, b.lane * q.half + over)) - b.lane * q.half - this.#set(b, q) * (look / Math.max(1.5, b.crew.speed));
    b.aim.x = q.x + q.tz * want; b.aim.z = q.z - q.tx * want;
  }

  // How fast the tide sets a gig to port of the course, m/s: the cox points up into it by as much.
  #set(b, q) {
    const [east, south] = this.sea.waves?.streamAt?.(b.hull.position.x, b.hull.position.z) ?? [0, 0];
    return east * q.tz - south * q.tx;
  }

  #clashes(dt) {
    for (const b of this.boats) b.clash = Math.max(0, b.clash - dt * 1.5);
    const n = this.boats.length;
    for (let i = 0; i < n; i++) for (let j = i + 1; j < n; j++) {
      const a = this.boats[i], b = this.boats[j], ds = Math.abs(a.s - b.s), d = a.off - b.off;
      if (ds > 8 || Math.abs(d) >= REACH) continue;
      const deep = (REACH - Math.abs(d)) * (1 - ds / 9);
      a.clash = b.clash = Math.min(1, Math.max(a.clash, b.clash) + dt * deep * 1.5);
      if ((a.player || b.player) && deep > 1 && !(this.lastClash > this.time - 6)) { this.lastClash = this.time; this.emit('clash', 'Mind your oars!'); }
      const q = this.course.at(a.s), f = 180 * deep * (d >= 0 ? 1 : -1);
      a.hull.addForce(this.F.set(q.tz * f, 0, -q.tx * f), this.P.copy(a.hull.position));
      b.hull.addForce(this.F.multiplyScalar(-1), this.P.copy(b.hull.position));
    }
  }

  // First to last: those home by time, the rest by how far they have come.
  order() {
    return [...this.boats].sort((a, b) => (a.finish ?? Infinity) - (b.finish ?? Infinity) || b.s - a.s);
  }

  // Everyone's result now. A gig still rowing as the player finishes is given the time she would take at the average
  // speed she has rowed, and marked as such.
  results() {
    return this.order().map((b, i) => ({
      place: i + 1, name: b.boat.name, player: !!b.player,
      time: b.finish ?? (b.s > 1 ? (this.time * this.course.length) / b.s : null), estimated: b.finish === null,
    }));
  }
}

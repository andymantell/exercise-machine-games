// Grey seals: hauled out on the rocks while the tide is off them, afloat when it covers them. Where: made/herds.gen.js (tools/animals/places.py). docs/animals.md.
// A seal stays where it lies until the water lifts it, and comes back to the same place as the tide goes down. One that a boat comes too near takes to the water before that.
import { Pose } from './animal-body.js';

const TAU = Math.PI * 2, clamp = (v, a, b) => Math.min(b, Math.max(a, v)), ease = (t) => t * t * (3 - 2 * t), near = (a) => Math.atan2(Math.sin(a), Math.cos(a));
export const AFLOAT = 0.24, DRY = 0.05; // m of water over its place that lifts it off; m the tide must be below that place for it to come back
const SHY = 45, WATCH = 130; // m from a boat: into the water; heads up
const AWAY = 0.55; // of those the tide has taken off, how many have gone off to feed, out of sight

// Is there a place for it to lie, with the tide at this level? was: whether it lies there already.
export const lies = (height, level, was) => level < height + (was ? AFLOAT : -DRY);

// The way from its place to deep water: [x, z, height of the rock] at each turn, out of whole centimetres from the place.
const track = ([x, z, y], w = []) => { const out = [[x, z, y]]; for (let i = 0; i < w.length; i += 3) out.push([x + w[i] / 100, z + w[i + 1] / 100, w[i + 2] / 100]); return out; };

export class Colony {
  constructor(site, kind, heightAt, luck, coats, level) {
    Object.assign(this, { site, kind, heightAt, luck, call: 10 + 40 * luck() }); let i = 0;
    this.all = [...site.spots.map((s, k) => new Seal(this, { x: s[0], z: s[1], y: s[2], heading: s[3], sx: s[4], sz: s[5], way: track(s, site.ways?.[k]) }, coats(i++), level)), ...site.swim.map(([x, z]) => new Seal(this, null, coats(i++), level, x, z))];
  }
  // A place in the water about here, deep enough to go under in
  deep(x, z, level, from = 5, to = 26) { const { luck, heightAt } = this; for (let n = 0; n < 14; n++) { const a = luck() * TAU, d = from + (to - from) * luck(), px = x + Math.cos(a) * d, pz = z + Math.sin(a) * d; if (heightAt(px, pz) < level - 1.3) return [px, pz]; } const s = this.site.swim; return s.length ? s[Math.floor(luck() * s.length)] : null; }
}

export class Seal {
  constructor(colony, spot, coat, level, x = spot.x, z = spot.z) {
    const { luck, kind } = colony; Object.assign(this, { colony, spot, ...coat, x, z, heading: spot?.heading ?? luck() * TAU, y: spot?.y ?? 0, lift: 0, lean: 0, sunk: 0, upright: 0, age: luck() * 90, seed: luck() * 100, left: luck() * 20, head: 0, side: 0, tail: 0, wet: 1, gait: 0, pace: 0, moo: -1, from: null, hide: false, scratch: -1, lay: luck() < 0.25 ? (luck() < 0.5 ? 1 : -1) * (0.7 + 0.6 * luck()) : (luck() - 0.5) * 0.3, rolled: 0 });
    this.r = kind.r * this.size; this.tall = kind.y * this.size; this.pose = new Pose(kind); this.does = null;
    if (spot && lies(spot.y, level, true)) { this.does = 'lie'; this.settle(); this.wet = clamp(1 - (spot.y - level) * 1.4, 0, 1); } else this.afloat(level, true);
    this.rolled = this.does === 'lie' ? this.lay : 0;
  }
  // Back to its place on the rock: up its way from where the water is deep enough, or there at once if it has none
  return(level) { const i = this.wade(level); if (i > 0) { this.does = 'come'; this.s = i; this.along(i, true); this.y = level - 0.6; } else { this.does = 'lie'; this.settle(); } }
  settle() { const { spot: s } = this, c = Math.cos(this.heading), n = Math.sin(this.heading); this.x = s.x; this.z = s.z; this.y = s.y; this.lift = Math.atan(s.sx * c + s.sz * n); this.lean = -Math.atan(-s.sx * n + s.sz * c); }
  afloat(level, first) {
    const { luck } = this.colony; this.does = 'swim'; this.hide = first && !!this.spot && luck() < AWAY; this.left = 4 + 14 * luck(); this.to = null; if (first || this.hide) { const p = this.colony.deep(this.x, this.z, level); if (p) [this.x, this.z] = p; else this.hide = true; } this.wet = 1; this.lift = this.lean = 0; if (first && luck() < 0.5) { this.does = 'bottle'; this.upright = 1; }
  }
  // How far along its way the water is deep enough to swim in: a place in the list, or -1
  wade(level) { return this.spot.way.findIndex((w) => w[2] < level - 0.42 * this.size); }
  // Stands it that far along its way
  along(s, back) { const w = this.spot.way, i = clamp(Math.floor(s), 0, w.length - 2), f = clamp(s - i, 0, 1), a = w[i], b = w[i + 1]; this.x = a[0] + (b[0] - a[0]) * f; this.z = a[1] + (b[1] - a[1]) * f; const long = Math.hypot(b[0] - a[0], b[1] - a[1]) || 1; return { y: a[2] + (b[2] - a[2]) * f, long, way: Math.atan2(b[1] - a[1], b[0] - a[0]) + (back ? Math.PI : 0), rise: Math.atan2(b[2] - a[2], long) * (back ? -1 : 1) }; }
  // eye: { x, z, d } of whoever looks on; boat: the same of the nearest boat; level: of the tide; top(x, z): of the water there and then
  step(dt, { eye, boat, level, top }) {
    const { luck, heightAt } = this.colony, { spot } = this; this.age += dt; this.left -= dt; const seen = boat && (!eye || boat.d < eye.d) ? boat : eye;
    const to = (v, k, rate) => { this[k] += (v - this[k]) * (1 - Math.exp(-dt * rate)); };
    if (this.hide) { if (spot && lies(spot.y, level, false) && this.left < 0) { this.hide = false; this.return(level); } return; }
    if (this.does === 'lie') {
      const flees = boat && boat.d < SHY, wash = level > spot.y - 0.12; to(wash ? 1 : clamp(1 - (spot.y - level) * 1.4, 0, 1) * 0.8, 'wet', 0.02);
      if (flees || !lies(spot.y, level, true)) { if (flees && this.fled === undefined) this.fled = luck() * 3; if (!flees || (this.fled -= dt) < 0) { this.fled = undefined; if (level < spot.y + 0.1 && this.wade(level) > 0) { this.does = 'go'; this.s = 0; } else this.afloat(level); this.scare = flees ? 120 + 200 * luck() : 0; return; } }
      if (this.left < 0) { this.up = luck() < 0.35; this.left = this.up ? 3 + 9 * luck() : 8 + 50 * luck(); this.turned = (luck() - 0.5) * 1.5; if (luck() < 0.15) this.lay = (luck() < 0.35 ? (luck() < 0.5 ? 1 : -1) * (0.7 + 0.6 * luck()) : (luck() - 0.5) * 0.3); if (luck() < 0.2) this.scratch = 0; }
      const wary = seen && seen.d < WATCH * (seen === boat ? 1 : 0.35) && (this.seed % 1) < 1.25 - seen.d / WATCH, raised = this.up || wary || wash; if (this.scratch >= 0 && (this.scratch += dt) > 4) this.scratch = -1;
      to(raised ? 1 : 0, 'head', 1.8); to(raised ? (wary ? clamp(near(Math.atan2(seen.z - this.z, seen.x - this.x) - this.heading), -1.5, 1.5) : this.turned ?? 0) : (this.turned ?? 0) * 0.3, 'side', 1.6); to(wash ? 1 : this.up && this.seed % 3 < 1 ? 0.6 : 0, 'tail', 1.2); to(raised ? this.lay * 0.3 : this.lay, 'rolled', 0.9); this.pace = 0; this.upright = 0; this.sunk = 0;
      this.heading += clamp(near(spot.heading - this.heading), -0.5 * dt, 0.5 * dt); const { x, z, y } = this; this.settle(); const k = 1 - Math.exp(-dt * 2); if (Math.hypot(x - this.x, z - this.z) < 3) { this.x = x + (this.x - x) * k; this.z = z + (this.z - z) * k; this.y = y + (this.y - y) * k; } return;
    }
    if (this.does === 'go' || this.does === 'come') { // over the rock on its belly, or the last of the way through the water to it
      const back = this.does === 'come', beat = Math.max(0, Math.sin(this.gait * TAU)), at = this.along(this.s, back), surface = top(this.x, this.z) - 0.36 * this.size, swims = at.y < surface; this.gait = (this.gait + dt * (swims ? 0.8 : 1.25)) % 1; to(swims ? 0.9 : this.scare && !back ? 1.5 * beat : 0.95 * beat, 'pace', 6);
      const off = near(at.way - this.heading); this.heading += clamp(off, -1.5 * dt, 1.5 * dt); this.s += ((this.pace * dt) / at.long) * (Math.abs(off) > 0.9 ? 0.15 : 1) * (back ? -1 : 1); to(Math.max(at.y, surface), 'y', 7); to(swims ? 0 : clamp(at.rise, -0.7, 0.7), 'lift', 4); to(0, 'lean', 3);
      to(swims ? 0.5 : 0.75, 'head', 3); to(0, 'side', 3); to(0.15, 'tail', 3); to(0, 'rolled', 3); to(0, 'upright', 2); this.sunk = 0; this.wet = 1; this.walks = !swims;
      if (!back && (swims || this.s > spot.way.length - 1.01)) { this.walks = false; this.afloat(level); } else if (back && this.s < 0.15) { this.walks = false; this.does = 'lie'; this.left = 5; this.up = true; } else if (back && !lies(spot.y, level, true)) { this.walks = false; this.afloat(level); } return;
    }
    // in the water
    this.scare = Math.max(0, (this.scare ?? 0) - dt); if (spot && !this.scare && this.left < 0 && lies(spot.y, level, false) && luck() < dt * 0.1) { this.return(level); return; }
    if (this.left < 0) {
      const r = luck(); if (this.does === 'under') { this.does = r < 0.55 ? 'bottle' : 'swim'; this.left = 8 + 30 * luck(); } else if (r < 0.5) { this.does = 'under'; this.left = 20 + 70 * luck(); } else { this.does = this.does === 'swim' ? 'bottle' : 'swim'; this.left = 8 + 25 * luck(); }
      if (this.does === 'under' && spot && luck() < 0.3 && !lies(spot.y, level, false) && !(eye && eye.d < 60)) { this.hide = true; this.left = 60; return; }
      const home = spot ?? this.home ?? (this.home = { x: this.x, z: this.z }); this.to = this.does === 'bottle' ? null : this.colony.deep(home.x, home.z, level, 4, 30);
    }
    const under = this.does === 'under', bottle = this.does === 'bottle'; to(under ? 1.7 : 0, 'sunk', under ? 0.7 : 0.9); to(bottle ? 1 : 0, 'upright', 0.9); let speed = bottle ? 0 : under ? 1.3 : 0.75;
    if (this.to) { const dx = this.to[0] - this.x, dz = this.to[1] - this.z, d = Math.hypot(dx, dz); this.heading += clamp(near(Math.atan2(dz, dx) - this.heading), -0.9 * dt, 0.9 * dt); if (d < 1.5) { this.to = null; } } else speed = 0;
    if (heightAt(this.x + Math.cos(this.heading) * 1.6, this.z + Math.sin(this.heading) * 1.6) > level - 0.9) { speed = 0; this.to = null; this.heading += 0.8 * dt; } // shoal water ahead
    to(speed, 'pace', 1.5); this.x += Math.cos(this.heading) * this.pace * dt; this.z += Math.sin(this.heading) * this.pace * dt; this.gait = (this.gait + dt * (0.35 + this.pace * 0.6)) % 1;
    if (bottle && seen && seen.d < WATCH) this.heading += clamp(near(Math.atan2(seen.z - this.z, seen.x - this.x) - this.heading), -0.5 * dt, 0.5 * dt);
    const ground = heightAt(this.x, this.z); this.y = Math.max(ground, top(this.x, this.z) - this.size * (0.36 + 0.09 * this.upright) - this.sunk - 0.03 * Math.sin(this.age * 1.3)); to(under ? 0 : bottle ? 0.7 : 0.55, 'head', 2); to(bottle ? 0.35 * Math.sin(this.age * 0.31 + this.seed) : 0, 'side', 1.5); to(0, 'tail', 2); to(0, 'rolled', 1); this.lift = this.lean = 0; this.wet = 1;
  }
  bones() {
    const { pose: p, age, size, head, side, tail, upright: up } = this, moves = this.does === 'go' || this.does === 'come' ? (this.walks ? 1 : 0) : 0, calling = this.moo >= 0 ? Math.sin(Math.PI * clamp(this.moo / 2.4, 0, 1)) : 0, hump = moves * Math.max(0, Math.sin(this.gait * TAU)), water = this.does === 'lie' || moves ? 0 : 1, breath = 0.006 * Math.sin(age * 0.9 + this.seed); p.clear();
    const h = ease(clamp(head, 0, 1)); // head up off the rock, and the neck bent so that the face stays level; upright in the water the chest stands on end below it
    p.turn('chest', 0.10 * h * (1 - water) + 0.24 * hump + 1.15 * up + 0.15 * water * (1 - up), 0, 0); p.turn('back1', -0.12 * h * (1 - water) - 0.34 * hump - 0.1 * up); p.turn('back2', 0.16 * tail - 0.10 * hump + 0.06 * up, water * 0.10 * Math.sin(this.gait * TAU)); p.turn('back3', 0.34 * tail + 0.25 * hump, water * (1 - up) * 0.28 * Math.sin(this.gait * TAU - 0.8));
    p.turn('neck1', 0.34 * h - 0.10 * (1 - h) - 0.35 * up + 0.25 * calling, side * 0.28); p.turn('neck2', 0.30 * h - 0.10 * (1 - h) - 0.45 * up + 0.2 * calling, side * 0.32); p.turn('head', -0.42 * h + 0.05 * (1 - h) - 0.25 * up + 0.15 * calling, side * 0.36, side * 0.15); p.turn('jaw', -0.35 * calling);
    const pad = this.scratch >= 0 ? Math.sin(Math.PI * this.scratch / 4) * (0.7 + 0.3 * Math.sin(age * 9)) : 0, paddle = 0.35 * up * Math.sin(age * 1.7);
    p.turn('finR', 0.15 * hump, 0.5 * moves + 0.9 * up + paddle + (this.lay < 0 ? pad : 0), -0.25 * hump - 0.5 * pad * (this.lay < 0)); p.turn('finL', 0.15 * hump, -0.5 * moves - 0.9 * up - paddle - (this.lay >= 0 ? pad : 0), 0.25 * hump + 0.5 * pad * (this.lay >= 0));
    const fan = 0.14 * tail + water * 0.12 * Math.sin(this.gait * TAU - 1.6); p.turn('hindR', 0.18 * tail, fan); p.turn('hindL', 0.18 * tail, -fan + water * 0.24 * Math.sin(this.gait * TAU - 1.6));
    const over = Math.abs(Math.sin(this.rolled)) * 0.05 * size; return p.set(this.x, this.y + over + breath * size, this.z, this.heading, this.lift, this.lean + this.rolled, size);
  }
}

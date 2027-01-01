// How a cow or a horse spends its day: grazing on a step at a time, looking up, walking to another patch, standing, and lying down to chew. Where the herds are: made/herds.gen.js (tools/animals/places.py). docs/animals.md.
import { Pose } from './animal-body.js';

const TAU = Math.PI * 2, clamp = (v, a, b) => Math.min(b, Math.max(a, v)), ease = (t) => t * t * (3 - 2 * t), near = (a) => Math.atan2(Math.sin(a), Math.cos(a));
export const CELL = 2; // m

// The ground of a herd: has(x, z), and its cells.
export function field(herd) {
  const bits = typeof atob === 'function' ? Uint8Array.from(atob(herd.ground), (c) => c.charCodeAt(0)) : new Uint8Array(Buffer.from(herd.ground, 'base64')), { x, z, w, h } = herd, cells = [];
  const on = (i, j) => i >= 0 && j >= 0 && i < w && j < h && !!((bits[(j * w + i) >> 3] >> ((j * w + i) & 7)) & 1);
  for (let j = 0; j < h; j++) for (let i = 0; i < w; i++) if (on(i, j)) cells.push([x + (i + 0.5) * CELL, z + (j + 0.5) * CELL]);
  return { cells, has: (px, pz) => on(Math.floor((px - x) / CELL), Math.floor((pz - z) / CELL)) };
}

// How an animal of each kind moves: m it drops to lie down, its legs' length from the shoulder, m/s it walks at
const WAYS = { cow: { drop: 0.56, leg: 0.76, pace: 0.75 }, horse: { drop: 0.60, leg: 0.9, pace: 0.95 } };
// What it does and how long for, s: from, to. often: by day, out of what it may do next
const DOES = { graze: [40, 160], look: [5, 16], walk: [0, 0], stand: [20, 90], lie: [240, 900] };

export class Herd {
  // kind: from createKind, or the same facts for a test. luck: 0 to 1, like Math.random. rows: where its animals are in the kind's picture of numbers
  constructor(herd, kind, heightAt, luck, coats) {
    const ground = field(herd); Object.assign(this, { herd, kind, heightAt, luck, ground, looks: 0, call: 20 + 60 * luck() }); this.all = [];
    // they keep together, a few lengths apart
    const hub = ground.cells[Math.floor(luck() * ground.cells.length)], spread = 8 + 6.5 * Math.sqrt(herd.n), close = ground.cells.filter(([x, z]) => Math.hypot(x - hub[0], z - hub[1]) < spread), from = close.length >= herd.n * 3 ? close : ground.cells; this.faces = luck() * TAU; this.idle = 0.15 + 0.6 * luck() ** 1.5;
    for (let n = 0; this.all.length < herd.n && n < herd.n * 60; n++) {
      const c = from[Math.floor(luck() * from.length)], x = c[0] + (luck() - 0.5) * 1.6, z = c[1] + (luck() - 0.5) * 1.6; if (this.all.some((o) => Math.hypot(o.x - x, o.z - z) < 3.4 - n / 200)) continue;
      this.all.push(new Grazer(this, x, z, this.faces + (luck() - 0.5) * (luck() < 0.7 ? 1.8 : 6), coats(this.all.length)));
    }
  }
  free(x, z, but, room) { return this.ground.has(x, z) && this.all.every((o) => o === but || Math.hypot(o.x - x, o.z - z) > room * o.size); }
}

export class Grazer {
  constructor(herd, x, z, heading, coat) {
    const { luck, kind } = herd; Object.assign(this, { herd, x, z, heading, ...coat, lift: 0, lean: 0, speed: 0, stride: luck(), walking: 0, steps: 0, turning: 0, age: luck() * 50, seed: luck() * 100, down: 0, chew: 0, to: null, ear: [0, 0], earTo: [0, 0], flick: -1, moo: -1, stood: null });
    this.size = coat.size; this.r = kind.r * this.size; this.tall = kind.y * this.size; this.y = 0; this.fromY = null; this.pose = new Pose(kind); this.ways = WAYS[kind.name]; this.neck = { down: 0, up: 0, side: 0 }; this.v = { down: 0, up: 0, side: 0 }; this.want = { down: 1, up: 0, side: 0 };
    this.stance = [0, 0, 0, 0].map(() => (luck() - 0.5) * 0.22); this.does = null; this.begin(luck() < herd.idle ? (luck() < 0.75 && kind.name === 'cow' ? 'lie' : 'stand') : luck() < 0.12 ? 'look' : 'graze', true); this.feel();
  }
  begin(what, first) {
    const { luck } = this.herd, [a, b] = DOES[what]; this.does = what; this.left = (a + (b - a) * luck()) * (first ? luck() : 1); this.to = null; this.side = (luck() - 0.5) * 0.8; if (first && what === 'lie') this.down = 1; if (first) this.neck = { down: what === 'graze' ? 1 : 0, up: what === 'look' ? 1 : 0, side: 0 };
    this.next = 2 + 8 * luck();
    if (what === 'walk') { // to a patch of its own, with nothing but its own field between
      for (let n = 0; n < 12 && !this.to; n++) { const a = this.heading + (luck() - 0.5) * 2.6, d = 4 + 14 * luck(), x = this.x + Math.cos(a) * d, z = this.z + Math.sin(a) * d; let ok = this.herd.free(x, z, this, 3.2); for (let k = 1; ok && k < d; k++) ok = this.herd.ground.has(this.x + Math.cos(a) * k, this.z + Math.sin(a) * k); if (ok) this.to = [x, z]; }
      if (!this.to) this.begin('graze');
    }
  }
  // How the ground lies under it
  feel(again) {
    if (!again && this.fromY && Math.hypot(this.x - this.fromY[0], this.z - this.fromY[1]) < 0.05 && Math.abs(this.heading - this.fromY[2]) < 0.05) return; this.fromY = [this.x, this.z, this.heading];
    const h = this.herd.heightAt, c = Math.cos(this.heading), s = Math.sin(this.heading), f = 0.62 * this.size, r = 0.3 * this.size, at = (a, b) => h(this.x + c * a - s * b, this.z + s * a + c * b), fore = at(f, 0), hind = at(-f, 0), right = at(0, r), left = at(0, -r);
    this.y = (fore + hind) / 2; this.lift = clamp(Math.atan2(fore - hind, 2 * f), -0.4, 0.4); this.lean = clamp(Math.atan2(left - right, 2 * r), -0.35, 0.35) * 0.6; this.ahead = at(f * 2.3, 0) - this.y - Math.tan(this.lift) * f * 2.3; // how much higher the grass in front of it is than its own slope
  }
  // eye: { x, z, d }, whoever is looking, and how far off. night: 0 to 1
  step(dt, eye, night) {
    const { luck } = this.herd, cow = this.herd.kind.name === 'cow'; this.age += dt; this.left -= dt; let go = 0, turn = 0;
    const curious = eye && eye.d < 26 && this.does !== 'walk';
    if (this.left < 0 && this.does !== 'walk') {
      const r = luck(), sleepy = night * 0.7 + this.herd.idle * 0.5;
      if (this.does === 'lie') this.begin(r < 0.7 ? 'stand' : 'look'); else if (this.does === 'graze') this.begin(r < 0.42 ? 'look' : r < 0.80 ? 'walk' : r < 0.80 + 0.2 * sleepy && cow ? 'lie' : 'stand'); else this.begin(r < sleepy * 0.25 ? 'lie' : r < 0.85 ? 'graze' : 'walk');
      if (this.does === 'lie' && !cow && luck() < 0.8) this.begin('stand'); // horses mostly rest on their feet
    }
    if (curious && this.does === 'graze' && !this.seen && luck() < dt * 0.35) { this.seen = true; this.begin('look'); this.left = 6 + 12 * luck(); } else if (!curious && eye?.d > 60) this.seen = false;
    const up = this.does !== 'lie'; this.down = clamp(this.down + (up ? -dt / 4.5 : dt / 6), 0, 1);
    if (this.does === 'walk' && this.down <= 0) {
      const dx = this.to[0] - this.x, dz = this.to[1] - this.z, d = Math.hypot(dx, dz), off = near(Math.atan2(dz, dx) - this.heading); turn = clamp(off * 1.2, -0.55, 0.55); go = this.ways.pace * this.size * clamp(d / 1.2, 0.35, 1) * (Math.abs(off) > 0.7 ? 0.4 : 1);
      const a = 1.5 * this.size; this.stuck = this.herd.all.some((o) => o !== this && Math.hypot(o.x - this.x - Math.cos(this.heading) * a, o.z - this.z - Math.sin(this.heading) * a) < 1.5 * o.size); if (this.stuck) go = 0; if (d < 0.5 || this.stuck || this.left < -60) this.begin('graze');
    } else if (this.does === 'graze' && this.down <= 0) { // on by half a length now and then, as it clears what is in front of it
      if ((this.next -= dt) < 0) { if (this.steps > 0) { this.steps = 0; this.next = 5 + 16 * luck(); } else { this.steps = 1; this.next = 1.4 + 1.2 * luck(); this.turning = (luck() - 0.5) * 0.35; this.side = (luck() - 0.5) * 1.0; } }
      const a = 1.9 * this.size, c = Math.cos(this.heading), s = Math.sin(this.heading);
      if (this.steps > 0) { if (this.herd.free(this.x + c * a, this.z + s * a, this, 1.5)) { go = 0.34 * this.size; turn = this.turning; } else { turn = this.bias ??= luck() < 0.5 ? -0.3 : 0.3; go = this.herd.ground.has(this.x + c * 0.7, this.z + s * 0.7) ? 0.1 : 0; } } else this.bias = null;
    }
    this.speed += (go - this.speed) * (1 - Math.exp(-dt * 3)); if (this.speed < 0.004) this.speed = 0;
    if (this.speed || turn) { this.heading += turn * dt * clamp(this.speed / 0.2, 0, 1); this.x += Math.cos(this.heading) * this.speed * dt; this.z += Math.sin(this.heading) * this.speed * dt; this.feel(); }
    const swing = 0.62 * this.ways.leg * this.size / 0.64; this.stride = (this.stride + (this.speed * dt) / swing) % 1; this.walking += ((this.speed > 0.02 ? clamp(0.45 + this.speed, 0, 1) : 0) - this.walking) * (1 - Math.exp(-dt * 4));
    // the head: down to the grass, level, or up and round to what it is looking at
    const w = this.want; w.down = this.does === 'graze' ? 1 : this.does === 'walk' ? 0.15 : 0; w.up = this.does === 'look' ? 1 : this.does === 'lie' ? 0.45 : this.does === 'walk' ? 0.15 : 0.1;
    w.side = this.does === 'look' || (this.does !== 'graze' && curious) ? (eye && eye.d < 90 ? clamp(near(Math.atan2(eye.z - this.z, eye.x - this.x) - this.heading), -1.25, 1.25) : this.side * 1.4) : this.does === 'graze' ? this.side * 0.45 + 0.12 * Math.sin(this.age * 0.7 + this.seed) : this.side * 0.3;
    for (const k of ['down', 'up', 'side']) for (let t = dt; t > 0; t -= 0.05) { const h = Math.min(t, 0.05), f = k === 'side' ? 2.6 : 3.2; this.v[k] += (f * f * (w[k] - this.neck[k]) - 2 * f * this.v[k]) * h; this.neck[k] += this.v[k] * h; }
    // ears, tail, jaw
    for (let i = 0; i < 2; i++) { if (luck() < dt * 0.5) this.earTo[i] = (luck() - 0.4) * 0.9; this.ear[i] += (this.earTo[i] - this.ear[i]) * (1 - Math.exp(-dt * 14)); }
    if (this.flick >= 0) { this.flick += dt; if (this.flick > 1.5) this.flick = -1; } else if (luck() < dt * 0.16) { this.flick = 0; this.hit = luck() < 0.5 ? -1 : 1; }
    if (this.moo >= 0) { this.moo += dt; if (this.moo > 1.9) this.moo = -1; }
  }
  low() { this.looks = 1; const d = ease(clamp(this.down, 0, 1)); return d; }
  // The bones, for where all that has got to.
  bones() {
    const { pose: p, neck, herd: { kind }, ways, age, size } = this, horse = kind.name === 'horse', lie = this.low(), fore = ease(clamp(this.down * 1.7, 0, 1)), hind = ease(clamp(this.down * 1.7 - 0.7, 0, 1)); p.clear();
    // neck
    const g = clamp(neck.down, -0.1, 1.1), u = neck.up, a = (kind.graze ??= reach(kind))(clamp((this.ahead ?? 0) / size + 0.05, -0.25, 0.4)), s = neck.side, eating = this.does === 'graze' && g > 0.9, calling = this.moo >= 0 ? Math.sin(Math.PI * clamp(this.moo / 1.9, 0, 1)) : 0;
    const rip = eating ? 0.05 * Math.max(0, Math.sin(age * 2.3 + this.seed)) ** 6 : 0, beat = this.walking * 0.05 * Math.sin(this.stride * TAU * 2);
    p.turn('neck1', a.neck1 * g + (horse ? 0.40 : 0.40) * u + beat + calling * 0.12, s * 0.30); p.turn('neck2', a.neck2 * g + (horse ? 0.26 : 0.26) * u + calling * 0.1, s * 0.32); p.turn('head', a.head * g - (horse ? 0.50 : 0.48) * u + rip + calling * 0.35 - beat * 0.6, s * 0.38, -s * 0.12);
    const i1 = p.of.neck1 * 2; p.slide[i1] = a.out * g; p.slide[i1 + 1] = -a.sink * g; p.slide[p.of.neck2 * 2] = p.slide[p.of.head * 2] = a.long * g;
    const chews = eating ? 0.5 + 0.5 * Math.sin(age * 7.5) : this.does === 'lie' || this.does === 'stand' ? (Math.sin(age * 0.09 + this.seed) > -0.75 ? 0.5 + 0.5 * Math.sin(age * 6.2) : 0) * (horse ? 0 : 1) : 0; p.turn('jaw', -0.11 * chews - 0.30 * calling, chews ? 0.05 * Math.cos(age * 6.2) : 0);
    p.turn('earR', 0, 0.5 * this.ear[0] + (horse ? 0 : 0.1), 0.25 * this.ear[1]); p.turn('earL', 0, -0.5 * this.ear[1] - (horse ? 0 : 0.1), -0.25 * this.ear[0]);
    // tail: hanging, swaying as it walks, swung at flies
    const f = this.flick >= 0 ? Math.sin((this.flick / 1.5) * Math.PI) ** 1.2 * Math.sin(this.flick * 7 + 0.4) * this.hit * 0.7 : 0, sway = 0.05 * Math.sin(age * 0.9 + this.seed) + 0.10 * this.walking * Math.sin(this.stride * TAU);
    p.turn('tail1', -0.10 * Math.abs(f) - 0.1 * this.walking, 0, 0.35 * f + sway); p.turn('tail2', -0.05 * lie, 0, 0.5 * f + sway); p.turn('tail3', 0.45 * lie, 0, 0.55 * f + sway * 1.3); p.turn('tail4', 0.5 * lie, 0, 0.6 * f * Math.cos(this.flick * 5) + sway * 1.5);
    // legs. The foot is on the ground for two thirds of a stride, and goes back under the body as fast as the body goes on
    const walk = this.walking, legs = [['hind', 'L', 0], ['fore', 'L', 0.25], ['hind', 'R', 0.5], ['fore', 'R', 0.75]];
    legs.forEach(([end, side, at], i) => {
      const q = (this.stride + at) % 1, swinging = q > 0.64 ? (q - 0.64) / 0.36 : 0, way = q < 0.64 ? 0.31 - 0.62 * (q / 0.64) : -0.31 + 0.62 * ease(swinging), bend = swinging ? Math.sin(Math.PI * swinging) : 0, rest = this.stance[i] * (1 - walk) * (1 - lie), turn = way * walk + rest;
      if (end === 'fore') { const l = fore; p.turn(`fore${side}`, turn + 0.28 * bend * walk + l * 0.95, 0, (side === 'L' ? 1 : -1) * 0.16 * l); p.turn(`knee${side}`, -0.75 * bend * walk - l * 2.35); p.turn(`foot${side}`, -0.55 * bend * walk - turn * (1 - bend) * 0.8 - l * 0.35); }
      else { const l = hind; p.turn(`thigh${side}`, turn * 0.9 + 0.20 * bend * walk + l * 0.72, 0, (side === 'L' ? 1 : -1) * 0.20 * l); p.turn(`hock${side}`, -0.45 * bend * walk - l * -0.72); p.turn(`hoof${side}`, -0.45 * bend * walk - turn * (1 - bend) * 0.8 + l * 0.2); }
    });
    // forelegs go down first and come up last; it lies over on one hip
    const drop = ways.drop * size, tip = this.hip ??= this.seed > 50 ? 1 : -1, bob = 0.012 * walk * Math.cos(this.stride * TAU * 2), breath = 0.006 * Math.sin(age * 1.9 + this.seed);
    p.turn('body', (hind - fore) * 0.30, 0, tip * 0.10 * lie); return p.set(this.x, this.y - drop * (fore + hind) / 2 + (bob + breath) * size, this.z, this.heading, this.lift, this.lean, size);
  }
}

// How far to bend the neck for the nose to come down to the grass, by how much higher that is than its feet: found once for a kind, by trying.
function reach(kind) {
  const p = new Pose(kind), horse = kind.name === 'horse', sink = 0.11, out = 0.05, long = horse ? 0.03 : 0.05, face = horse ? -0.30 : -0.35, [nx, ny] = kind.nose, give = (a) => ({ neck1: a, neck2: a * 0.45, head: clamp(face - a * 1.45, -0.6, 0.95), sink, out, long });
  const low = (a) => { const g = give(a), i = p.of.neck1 * 2; p.clear(); p.turn('neck1', g.neck1); p.turn('neck2', g.neck2); p.turn('head', g.head); p.slide[i] = out; p.slide[i + 1] = -sink; p.slide[p.of.neck2 * 2] = p.slide[p.of.head * 2] = long; p.set(0, 0, 0, 0, 0, 0, 1); return p.point('head', nx, ny)[1]; };
  const find = (y) => { let a = -1.5, b = 0.3; for (let n = 0; n < 24; n++) { const m = (a + b) / 2; if (low(m) < y) a = m; else b = m; } return (a + b) / 2; }, table = Array.from({ length: 14 }, (_, i) => find(-0.25 + i * 0.05));
  return (y) => { const f = clamp((y + 0.25) / 0.05, 0, 12.999), i = Math.floor(f); return give(table[i] + (table[i + 1] - table[i]) * (f - i)); };
}

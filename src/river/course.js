// The white-water river: its course, its long profile and the shape of its bed, all made by rule from a seed.
//
// The rules follow skate-game's docs/plans/river-channel.md ("rivers that could be real"): courses that wander by
// curvature, not by a sine; a pool-and-drop long profile (calm pools held up by the lip of the next drop, then a
// rapid or a ledge); a channel deeper on the outside of a bend; boulders crowding the rapids and the banks; and a
// bed that is all one heightfield, so the water solver (sim.js) makes the white water from it.
//
// Coordinates: x east, y up, z south, metres. s is the distance down the centre line, n the distance across it,
// positive to the river's right (looking downstream).

export const DS = 1; // m between centre line samples

export function rng(seed) {
  let a = seed >>> 0;
  return () => {
    a = (a + 0x6d2b79f5) >>> 0;
    let t = a;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

// Small 2D hash noise for bed roughness.
function hash2(i, j, seed) {
  let h = Math.imul(i, 374761393) + Math.imul(j, 668265263) + Math.imul(seed, 2246822519);
  h = Math.imul(h ^ (h >>> 13), 1274126177);
  return ((h ^ (h >>> 16)) >>> 0) / 4294967296;
}
function vnoise2(x, z, seed) {
  const i = Math.floor(x), j = Math.floor(z), fx = x - i, fz = z - j;
  const sx = fx * fx * (3 - 2 * fx), sz = fz * fz * (3 - 2 * fz);
  const a = hash2(i, j, seed), b = hash2(i + 1, j, seed), c = hash2(i, j + 1, seed), d = hash2(i + 1, j + 1, seed);
  return (a + (b - a) * sx) * (1 - sz) + (c + (d - c) * sx) * sz;
}

const smooth = (t) => (t <= 0 ? 0 : t >= 1 ? 1 : t * t * (3 - 2 * t));

// The river's reaches, top to bottom. Each is one rule: a pool is calm and deep, a rapid falls steeply over
// boulders, a gorge is a rapid pinched between rock walls, a ledge is a step in bedrock with a tongue at the line.
export const REACHES = [
  { kind: 'pool', len: 70, name: 'Put-in pool' },
  { kind: 'rapid', len: 150, slope: 0.04, boulders: 0.05, name: 'Boulder garden' },
  { kind: 'pool', len: 55, name: 'Eddy pool' },
  { kind: 'ledge', len: 30, drop: 1.6, tongue: false, name: 'First ledge' },
  { kind: 'pool', len: 45 },
  { kind: 'gorge', len: 130, slope: 0.05, boulders: 0.03, width: 10, name: 'The gorge' },
  { kind: 'pool', len: 60, name: 'Gorge pool' },
  { kind: 'rapid', len: 170, slope: 0.045, boulders: 0.06, name: 'Long rapid' },
  { kind: 'pool', len: 40 },
  { kind: 'ledge', len: 30, drop: 2.6, tongue: false, name: 'The big drop' },
  { kind: 'pool', len: 90, name: 'Take-out' },
];

export const DISCHARGE = 40; // m3/s
const G = 9.81;

// Smooth 1D noise in [-1, 1] with a feature size of `scale`, from a hashed lattice, so a course can be grown on
// at its end for ever and every piece of it is the same whenever it was made.
function noiseH(seed, salt, scale) {
  const v = (k) => hash2(k, salt, seed) * 2 - 1;
  return (s) => {
    const f = s / scale, i = Math.floor(f), t = f - i;
    const a = v(i - 1), b = v(i), c = v(i + 1), d = v(i + 2);
    return 0.5 * (2 * b + (-a + c) * t + (2 * a - 5 * b + 4 * c - d) * t * t + (-a + 3 * b - 3 * c + d) * t * t * t);
  };
}

// Smoothing radii (samples) of the profiles: how far back a piece added at the end can change what was there.
const R_WIDTH = 12, R_THAL = 2, R_SCOUR = 6, R_LINE = 10, R_SPEED = 4;
// How far up from the end a new piece may still change the course: what is drawn or baked must stay above this.
export const SETTLE = 60; // m
// Heading: the valley runs one way. The course's heading is pulled back toward it over about this many metres,
// so however long it grows it never turns back on itself.
const RESTORE = 220; // m

// The course: begins with `reaches` and grows with extend(more). Everything about a sample is fixed once the
// course is SETTLE metres past it.
export function makeCourse(seed = 7, reaches = REACHES) {
  const curvA = noiseH(seed, 11, 70), curvB = noiseH(seed, 12, 23), widthN = noiseH(seed, 13, 30), lineNoise = noiseH(seed, 14, 45);
  const C = {
    seed, length: 0, count: 0,
    x: [], z: [], tx: [], tz: [], curv: [], halfW: [], thalweg: [], level: [], speed: [], lineN: [],
    boulders: [], ledges: [], reaches: [],
  };
  const reachAt = [];
  const raw = { halfW: [], thal: [], scour: [], line: [], own: [], speed: [] };
  const state = { th: 0, px: 0, pz: 0, y: 40 };
  const bucket = new Map();
  const grid = new Map();
  const CELL = 10;
  let placed = 0; // reaches whose boulders are placed
  const reachKind = (i) => C.reaches[reachAt[Math.max(0, Math.min(C.count - 1, i))]].kind;

  const smoothInto = (src, dst, r, i0) => {
    const n = C.count;
    for (let i = Math.max(0, i0); i < n; i++) {
      let sum = 0, w = 0;
      for (let j = -r; j <= r; j++) {
        const k = Math.max(0, Math.min(n - 1, i + j));
        const wt = r + 1 - Math.abs(j);
        sum += src[k] * wt; w += wt;
      }
      dst[i] = sum / w;
    }
  };

  function addBoulder(b) {
    C.boulders.push(b);
    const k0 = Math.floor((b.s - b.r - 1) / 4), k1 = Math.floor((b.s + b.r + 1) / 4);
    for (let k = k0; k <= k1; k++) {
      if (!bucket.has(k)) bucket.set(k, []);
      bucket.get(k).push(b);
    }
  }

  // Boulders for one reach, from its own random stream (so the same whenever it is placed).
  function placeBoulders(ri) {
    const r = C.reaches[ri];
    const rand = rng((seed * 7919 + ri * 104729) >>> 0);
    const idx = (s) => Math.max(0, Math.min(C.count - 1, Math.round(s / DS)));
    if (r.boulders) {
      const n = Math.round(r.len * 2 * 8 * r.boulders);
      for (let b = 0; b < n; b++) {
        const s = r.s + rand() * r.len;
        const i = idx(s);
        const hw = C.halfW[i];
        const nn = (rand() * 2 - 1) * hw * 0.92;
        const big = rand();
        const rad = 0.6 + big * big * 1.6;
        const h = 0.5 + rand() * 1.5 + rad * 0.4;
        // Keep a clear line about 5 m wide.
        if (Math.abs(nn - C.lineN[i]) < 2.6 + rad) continue;
        addBoulder({ s, n: nn, r: rad, h, kind: 'bed' });
      }
      // A few "rocks to hit" near (not on) the line, to make steering matter.
      for (let b = 0; b < r.len / 35; b++) {
        const s = r.s + 10 + rand() * (r.len - 20);
        const i = idx(s);
        const side = rand() < 0.5 ? -1 : 1;
        addBoulder({ s, n: C.lineN[i] + side * (3.4 + rand()), r: 1.1 + rand() * 0.5, h: 1.6 + rand(), kind: 'bed' });
      }
    }
    // Bank rocks, so no reach reads as a still tub.
    const nb = Math.round(r.len / 6);
    for (let b = 0; b < nb; b++) {
      const s = r.s + rand() * r.len;
      const i = idx(s);
      const side = rand() < 0.5 ? -1 : 1;
      const rad = 0.7 + rand() * 1.4;
      addBoulder({ s, n: side * (C.halfW[i] - 0.5 + rand() * 2.5), r: rad, h: 1.0 + rand() * 1.4, kind: 'bank' });
    }
    // Spurs: a rib of rock jutting from the bank at the head of each pool below a rapid or a drop, on the line's
    // side, ending 3 m short of it. The pool behind it turns back upstream as a big eddy beside the line, which
    // pulls a raft in if it drifts across (Andy, 2026-12-05: eddies should pull you back in).
    if (r.kind === 'pool' && ri > 0 && C.reaches[ri - 1].kind !== 'pool') {
      const s = r.s + 6;
      const i = idx(s);
      const side = C.lineN[i] >= 0 ? 1 : -1;
      const bank = side * (C.halfW[i] + 1);
      const end = C.lineN[i] + side * 4.4;
      if (Math.abs(bank - end) >= 2)
        for (let t = 0; t <= 1.0001; t += 1 / 4) addBoulder({ s: s + t * 2.5, n: bank + (end - bank) * t, r: 1.4 - t * 0.2, h: 3.6 - t * 0.6, kind: 'spur' });
    }
  }

  // Bed height at (s, n). Returns the height; `out.rock` (0..1) says how rocky the surface is, for drawing.
  const out = { rock: 0 };
  function bedSN(s, n, o = out) {
    const fi = Math.max(0, Math.min(C.count - 1.001, s / DS));
    const i = Math.floor(fi), t = fi - i;
    const lerp = (a) => a[i] + (a[i + 1] - a[i]) * t;
    const hw = lerp(C.halfW), tw = lerp(C.thalweg), k = lerp(C.curv), sc = lerp(scour);
    const kind = reachKind(Math.round(fi));
    const gorge = kind === 'gorge' ? 1 : 0;
    // Deepest water toward the outside of a bend.
    const off = -Math.max(-0.35, Math.min(0.35, k * 90 * 0.35)) * hw;
    const u = (n - off) / (hw + 1e-6);
    const au = Math.abs(u);
    const bankH = 2.0 + sc; // channel depth below the bank top
    let y;
    o.rock = 0;
    if (au < 1) {
      y = tw - sc + bankH * Math.pow(au, 2.2);
    } else {
      const d = (au - 1) * hw; // m beyond the channel's edge
      const steep = gorge ? 3.0 : 0.55;
      y = tw - sc + bankH + Math.min(d, 6) * steep + Math.min(Math.max(0, d - 6), 20) * (gorge ? 0.6 : 0.18) + Math.max(0, d - 26) * (gorge ? 0.25 : 0.12);
      o.rock = gorge ? 1 : smooth(0.6 - d / 10);
    }
    // Ledges: a bedrock step across the river; at the line it is a sloping tongue instead.
    for (let li = ledgeFrom(s - 16); li < C.ledges.length; li++) {
      const L = C.ledges[li];
      const ds = s - L.s;
      if (ds <= -14) break;
      if (ds < 16) {
        const dl = Math.abs(n - C.lineN[Math.round(L.s / DS)]);
        // 1 on the tongue; a ledge without one is a river-wide stopper (Andy, 2026-12-05: stoppers should hold you)
        const tongue = L.tongue ? smooth(1 - (dl - 1.2) / 2.5) : 0;
        const ramp = 1.0 + tongue * 5.0; // length of the step (m)
        // The smoothed thalweg already holds the drop; make it sharp: undo the smoothing and step over `ramp` m.
        y += -L.drop * (smooth((ds + ramp * 0.5) / ramp) - smooth((ds + 2) / 4));
        // A lip of rock standing across the river just above the step, cut at the tongue.
        if (ds > -2.5 && ds < 0.6 && au < 1.05) {
          y += 0.35 * (1 - tongue) * smooth(1 - Math.abs(ds + 1) / 1.6);
          o.rock = Math.max(o.rock, 1 - tongue * 0.5);
        }
      }
    }
    // Boulders: domes, flattened on top.
    const bk = bucket.get(Math.floor(s / 4));
    if (bk)
      for (const b of bk) {
        const ds = s - b.s, dn = n - b.n;
        const r2 = (ds * ds) / (b.r * b.r * 1.3) + (dn * dn) / (b.r * b.r);
        if (r2 < 1) {
          const dome = Math.sqrt(1 - r2);
          const base = tw - sc + (b.kind === 'bank' ? bankH * 0.6 : b.kind === 'spur' ? 0 : bankH * Math.pow(Math.min(1, au), 2.2) * 0.8);
          const top = base + b.h * Math.pow(dome, 0.55);
          if (top > y) { y = top; o.rock = 1; }
        }
      }
    // Ribs of bedrock and boulder lines across the rapids and the gorge: under fast water each throws up a
    // standing wave, or a hole where it is steep enough.
    if ((kind === 'rapid' || kind === 'gorge') && au < 0.95) {
      const ph = s / (kind === 'gorge' ? 9 : 12) + vnoise2(s * 0.05, 0, seed + 5) * 0.8 + n * 0.02;
      const rib = Math.pow(Math.max(0, Math.sin(ph * Math.PI * 2)), 4);
      const onLine = smooth(1 - (Math.abs(n - lerp(C.lineN)) - 1) / 2.5); // the line's tongue stays deeper
      y += rib * (kind === 'gorge' ? 0.35 : 0.28) * (1 - au * au) * (1 - 0.6 * onLine);
    }
    // Roughness: cobbles in the channel, lumps on the land.
    y += (vnoise2(s * 0.9, n * 0.9, seed) - 0.5) * (au < 1 ? 0.18 : 0.5) + (vnoise2(s * 0.12, n * 0.12, seed + 1) - 0.5) * (au < 1 ? 0.2 : 2.5);
    return y;
  }
  const scour = [];
  // First ledge that could reach s (ledges are in order down the river).
  function ledgeFrom(s) {
    let lo = 0, hi = C.ledges.length;
    while (lo < hi) { const m = (lo + hi) >> 1; if (C.ledges[m].s < s) lo = m + 1; else hi = m; }
    return lo;
  }

  // Grow the course by `more` reaches.
  function extend(more) {
    const old = C.count;
    for (const r0 of more) {
      const r = { ...r0, len: Math.max(4, Math.round(r0.len / DS) * DS), s: C.count * DS };
      const ri = C.reaches.length;
      C.reaches.push(r);
      const sLip = r.kind === 'ledge' ? r.s + Math.round(r.len * 0.45) : null;
      if (sLip != null) C.ledges.push({ s: sLip, drop: r.drop, name: r.name, tongue: r.tongue !== false });
      const straighter = r.kind === 'ledge' ? 0.3 : r.kind === 'gorge' ? 0.7 : 1;
      const width = r.width ?? (r.kind === 'pool' ? 20 : r.kind === 'ledge' ? 18 : 16);
      const slope = r.slope ?? (r.kind === 'pool' ? 0.002 : 0.004);
      for (let k = 0; k < r.len / DS; k++) {
        const i = C.count++;
        const s = i * DS;
        reachAt[i] = ri;
        // Course: curvature from noise, held under 1/90 m so the river bends like a river and the land's mesh
        // never folds, and pulled back toward the valley's direction.
        let kk = (curvA(s) * 0.85 + curvB(s) * 0.25) / 90 - state.th / RESTORE;
        kk = Math.max(-1 / 90, Math.min(1 / 90, kk)) * straighter;
        C.curv[i] = kk;
        C.x[i] = state.px; C.z[i] = state.pz;
        C.tx[i] = Math.sin(state.th); C.tz[i] = Math.cos(state.th);
        state.th += kk * DS;
        state.px += Math.sin(state.th) * DS; state.pz += Math.cos(state.th) * DS;
        const key = Math.floor(C.x[i] / CELL) + ',' + Math.floor(C.z[i] / CELL);
        if (!grid.has(key)) grid.set(key, []);
        grid.get(key).push(i);
        raw.halfW[i] = width / 2;
        // Long profile: the bed's lowest line (thalweg) falls with each reach's slope; a ledge is a step.
        raw.thal[i] = state.y;
        state.y -= slope * DS;
        if (sLip != null && s <= sLip && s + DS > sLip) state.y -= r.drop;
        // Pools are scoured deeper in their middle (plunge pools below drops especially).
        raw.scour[i] = r.kind === 'pool' ? 1.2 * Math.sin(Math.PI * ((s - r.s) / r.len)) ** 0.7 : 0;
      }
      C.length = (C.count - 1) * DS;
    }
    // Profiles, redone from where the new piece can reach back to.
    smoothInto(raw.halfW, C.halfW, R_WIDTH, old - R_WIDTH);
    for (let i = Math.max(0, old - R_WIDTH); i < C.count; i++) C.halfW[i] *= 1 + 0.12 * widthN(i * DS);
    smoothInto(raw.thal, C.thalweg, R_THAL, old - R_THAL);
    smoothInto(raw.scour, scour, R_SCOUR, old - R_SCOUR);
    // The line: where a raft can get down. It follows the deep water on the outside of each bend (as bedSN's
    // channel does), wandering a little. Boulders keep clear of it, a ledge's tongue sits on it.
    const l0 = old - R_WIDTH - R_LINE;
    for (let i = Math.max(0, l0); i < C.count; i++)
      raw.line[i] = -Math.max(-0.35, Math.min(0.35, C.curv[i] * 90 * 0.35)) * C.halfW[i] + lineNoise(i * DS) * C.halfW[i] * 0.25;
    smoothInto(raw.line, C.lineN, R_LINE, l0 - R_LINE);
    // Boulders of every reach the course has now grown well past.
    let rock = C.count;
    while (placed < C.reaches.length && C.reaches[placed].s + C.reaches[placed].len <= C.length - SETTLE) {
      rock = Math.min(rock, Math.floor(C.reaches[placed].s / DS));
      placeBoulders(placed++);
    }
    levels(old, rock);
  }
  // Place what is left (a course that will not grow again).
  function close() {
    let rock = C.count;
    while (placed < C.reaches.length) { rock = Math.min(rock, Math.floor(C.reaches[placed].s / DS)); placeBoulders(placed++); }
    levels(C.count, rock);
    C.closed = true;
  }

  // The drawn river: a water level per sample (never rising downstream) and a mean speed. It starts the solver,
  // feeds its window's edges and draws the river beyond the windows.
  // old: samples before this are unchanged except by the level held up from below; rock: from here boulders were
  // just placed, so the speeds are redone from there too.
  function levels(old, rock = C.count) {
    const mann = (kind) => (kind === 'pool' ? 0.035 : 0.05);
    const from = Math.max(0, old - R_WIDTH - 10);
    for (let i = from; i < C.count; i++) {
      const i0 = Math.max(0, i - 8), i1 = Math.min(C.count - 1, i + 8);
      const slope = Math.max(0.002, (C.thalweg[i0] - C.thalweg[i1]) / (Math.max(1, i1 - i0) * DS));
      const q = DISCHARGE / (2 * C.halfW[i]);
      raw.own[i] = Math.max(Math.pow((q * mann(reachKind(i))) / Math.sqrt(slope), 0.6), Math.pow((q * q) / G, 1 / 3)) + C.thalweg[i];
    }
    let lowest = C.count;
    for (let i = C.count - 1; i >= 0; i--) {
      const v = i === C.count - 1 ? raw.own[i] : Math.max(raw.own[i], C.level[i + 1] + 0.0005 * DS);
      if (i < from && C.level[i] === v) break;
      C.level[i] = v;
      lowest = i;
    }
    // Mean speed from the cross-section's area at that level.
    const s0 = Math.max(0, Math.min(lowest, rock) - R_SPEED);
    for (let i = s0; i < C.count; i++) {
      let area = 0;
      const hw = C.halfW[i];
      for (let n = -hw * 1.3; n <= hw * 1.3; n += 0.5) area += Math.max(0, C.level[i] - bedSN(i * DS, n)) * 0.5;
      raw.speed[i] = Math.min(5.5, DISCHARGE / Math.max(area, 1));
    }
    smoothInto(raw.speed, C.speed, R_SPEED, s0);
  }

  // Nearest centre line sample to a point, by a hash of the samples on a 10 m grid.
  function project(px, pz, reach = 6) {
    const cx = Math.floor(px / CELL), cz = Math.floor(pz / CELL);
    let best = -1, bd = Infinity;
    for (let r = 0; r <= reach; r++) {
      for (let a = -r; a <= r; a++)
        for (let b = -r; b <= r; b++) {
          if (Math.max(Math.abs(a), Math.abs(b)) !== r) continue;
          const list = grid.get(cx + a + ',' + (cz + b));
          if (!list) continue;
          for (const i of list) {
            const d = (C.x[i] - px) ** 2 + (C.z[i] - pz) ** 2;
            if (d < bd) { bd = d; best = i; }
          }
        }
      if (best >= 0 && Math.sqrt(bd) < (r - 0.5) * CELL) break;
    }
    if (best < 0) return null;
    const dx = px - C.x[best], dz = pz - C.z[best];
    let s = best * DS + dx * C.tx[best] + dz * C.tz[best];
    s = Math.max(0, Math.min(C.length, s));
    // normal = tangent turned right (looking down +z with x east, right is -x)
    const n = dx * -C.tz[best] + dz * C.tx[best];
    return { s, n, i: best };
  }

  function centreAt(s) {
    const fi = Math.max(0, Math.min(C.count - 1.001, s / DS)), i = Math.floor(fi), t = fi - i;
    return {
      x: C.x[i] + (C.x[i + 1] - C.x[i]) * t, z: C.z[i] + (C.z[i + 1] - C.z[i]) * t,
      tx: C.tx[i] + (C.tx[i + 1] - C.tx[i]) * t, tz: C.tz[i] + (C.tz[i + 1] - C.tz[i]) * t,
    };
  }
  // A point at (s, n) in the world.
  function worldAt(s, n) {
    const c = centreAt(s);
    return { x: c.x - c.tz * n, z: c.z + c.tx * n };
  }
  const sample = (arr, s) => {
    const fi = Math.max(0, Math.min(C.count - 1.001, s / DS)), i = Math.floor(fi), t = fi - i;
    return arr[i] + (arr[i + 1] - arr[i]) * t;
  };

  Object.assign(C, {
    bedSN, project, centreAt, worldAt, extend, close,
    levelAt: (s) => sample(C.level, s), speedAt: (s) => sample(C.speed, s), lineAt: (s) => sample(C.lineN, s),
    halfWidthAt: (s) => sample(C.halfW, s),
    reachAt: (s) => C.reaches[reachAt[Math.max(0, Math.min(C.count - 1, Math.round(s / DS)))]],
  });
  extend(reaches);
  return C;
}

function smoothArray(a, radius) {
  if (radius <= 0) return;
  const c = a.slice();
  for (let i = 0; i < a.length; i++) {
    let sum = 0, w = 0;
    for (let j = -radius; j <= radius; j++) {
      const k = Math.max(0, Math.min(a.length - 1, i + j));
      const wt = radius + 1 - Math.abs(j);
      sum += c[k] * wt; w += wt;
    }
    a[i] = sum / w;
  }
}

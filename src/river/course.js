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

// Smooth 1D value noise in [-1, 1] with a feature size of `scale`.
function noise1(rand, scale, length) {
  const n = Math.ceil(length / scale) + 4;
  const v = Array.from({ length: n }, () => rand() * 2 - 1);
  return (s) => {
    const f = s / scale + 1, i = Math.floor(f), t = f - i;
    const a = v[i - 1] ?? 0, b = v[i], c = v[i + 1], d = v[i + 2] ?? 0;
    // Catmull-Rom
    return 0.5 * (2 * b + (-a + c) * t + (2 * a - 5 * b + 4 * c - d) * t * t + (-a + 3 * b - 3 * c + d) * t * t * t);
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

export function makeCourse(seed = 7) {
  const rand = rng(seed);
  const length = REACHES.reduce((a, r) => a + r.len, 0);
  const count = Math.floor(length / DS) + 1;

  // Reach per sample, and a blend weight so widths and slopes change smoothly between reaches.
  const reachAt = new Int16Array(count);
  const starts = [];
  {
    let s0 = 0;
    REACHES.forEach((r, i) => {
      starts.push(s0);
      for (let s = s0; s < s0 + r.len && s / DS < count; s += DS) reachAt[Math.round(s / DS)] = i;
      s0 += r.len;
    });
    reachAt[count - 1] = REACHES.length - 1;
  }

  // Course: curvature from noise, held under 1/90 m so the river bends like a river and the land's mesh never folds.
  const curvN = noise1(rand, 70, length + 200);
  const curvN2 = noise1(rand, 23, length + 200);
  const x = new Float64Array(count), z = new Float64Array(count), tx = new Float64Array(count), tz = new Float64Array(count);
  const curv = new Float64Array(count);
  let th = 0, px = 0, pz = 0;
  for (let i = 0; i < count; i++) {
    const s = i * DS;
    const r = REACHES[reachAt[i]];
    const straighter = r.kind === 'ledge' ? 0.3 : r.kind === 'gorge' ? 0.7 : 1;
    let k = (curvN(s) * 0.85 + curvN2(s) * 0.25) / 90;
    k = Math.max(-1 / 90, Math.min(1 / 90, k)) * straighter;
    curv[i] = k;
    x[i] = px; z[i] = pz;
    tx[i] = Math.sin(th); tz[i] = Math.cos(th);
    th += k * DS;
    px += Math.sin(th) * DS; pz += Math.cos(th) * DS;
  }

  // Half-width of the wetted channel (m), smoothed between reaches.
  const halfW = new Float64Array(count);
  for (let i = 0; i < count; i++) {
    const r = REACHES[reachAt[i]];
    halfW[i] = (r.width ?? (r.kind === 'pool' ? 20 : r.kind === 'ledge' ? 18 : 16)) / 2;
  }
  smoothArray(halfW, 12);
  const widthN = noise1(rand, 30, length + 200);
  for (let i = 0; i < count; i++) halfW[i] *= 1 + 0.12 * widthN(i * DS);

  // Long profile: the bed's lowest line (thalweg) falls with each reach's slope; a ledge is a step.
  const thalweg = new Float64Array(count);
  const ledges = [];
  {
    let y = 40;
    for (let i = 0; i < count; i++) {
      const r = REACHES[reachAt[i]];
      thalweg[i] = y;
      const slope = r.slope ?? (r.kind === 'pool' ? 0.002 : 0.004);
      y -= slope * DS;
    }
    // Ledges: a step at the middle of the reach, added to everything below it.
    REACHES.forEach((r, ri) => {
      if (r.kind !== 'ledge') return;
      const sLip = starts[ri] + r.len * 0.45;
      ledges.push({ s: sLip, drop: r.drop, name: r.name, tongue: r.tongue !== false });
    });
    for (let i = 0; i < count; i++)
      for (const L of ledges) if (i * DS > L.s) thalweg[i] -= L.drop;
    smoothArray(thalweg, 2);
  }
  // Pools are scoured deeper in their middle (plunge pools below drops especially).
  const scour = new Float64Array(count);
  REACHES.forEach((r, ri) => {
    if (r.kind !== 'pool') return;
    for (let s = 0; s < r.len; s += DS) {
      const i = Math.round((starts[ri] + s) / DS);
      if (i < count) scour[i] = 1.2 * Math.sin(Math.PI * (s / r.len)) ** 0.7;
    }
  });
  smoothArray(scour, 6);

  // The line: where a raft can get down. Boulders keep clear of it, a ledge's tongue sits on it.
  const lineN = new Float64Array(count);
  const lineNoise = noise1(rand, 45, length + 200);
  // It follows the deep water on the outside of each bend (as bedSN's channel does), wandering a little.
  for (let i = 0; i < count; i++)
    lineN[i] = -Math.max(-0.35, Math.min(0.35, curv[i] * 90 * 0.35)) * halfW[i] + lineNoise(i * DS) * halfW[i] * 0.25;
  smoothArray(lineN, 10);

  // Boulders in the rapids and gorges, and along every bank.
  const boulders = [];
  REACHES.forEach((r, ri) => {
    if (r.boulders) {
      const area = r.len * 2 * 8;
      const n = Math.round(area * r.boulders);
      for (let b = 0; b < n; b++) {
        const s = starts[ri] + rand() * r.len;
        const i = Math.min(count - 1, Math.round(s / DS));
        const hw = halfW[i];
        const nn = (rand() * 2 - 1) * hw * 0.92;
        const big = rand();
        const rad = 0.6 + big * big * 1.6;
        // Keep a clear line about 5 m wide.
        if (Math.abs(nn - lineN[i]) < 2.6 + rad) continue;
        boulders.push({ s, n: nn, r: rad, h: 0.5 + rand() * 1.5 + rad * 0.4, kind: 'bed' });
      }
      // A few "rocks to hit" near (not on) the line, to make steering matter.
      for (let b = 0; b < r.len / 35; b++) {
        const s = starts[ri] + 10 + rand() * (r.len - 20);
        const i = Math.round(s / DS);
        const side = rand() < 0.5 ? -1 : 1;
        boulders.push({ s, n: lineN[i] + side * (3.4 + rand()), r: 1.1 + rand() * 0.5, h: 1.6 + rand(), kind: 'bed' });
      }
    }
    // Bank rocks, so no reach reads as a still tub.
    const nb = Math.round(r.len / 6);
    for (let b = 0; b < nb; b++) {
      const s = starts[ri] + rand() * r.len;
      const i = Math.min(count - 1, Math.round(s / DS));
      const side = rand() < 0.5 ? -1 : 1;
      const rad = 0.7 + rand() * 1.4;
      boulders.push({ s, n: side * (halfW[i] - 0.5 + rand() * 2.5), r: rad, h: 1.0 + rand() * 1.4, kind: 'bank' });
    }
  });
  // Spurs: a rib of rock jutting from the bank at the head of each pool below a rapid or a drop, on the line's
  // side, ending 3 m short of it. The pool behind it turns back upstream as a big eddy beside the line, which
  // pulls a raft in if it drifts across (Andy, 2026-12-05: eddies should pull you back in).
  REACHES.forEach((r, ri) => {
    if (r.kind !== 'pool' || ri === 0) return;
    const s = starts[ri] + 6;
    const i = Math.min(count - 1, Math.round(s / DS));
    const side = lineN[i] >= 0 ? 1 : -1;
    const bank = side * (halfW[i] + 1);
    const end = lineN[i] + side * 4.4;
    if (Math.abs(bank - end) < 2) return;
    for (let t = 0; t <= 1.0001; t += 1 / 4) {
      const n = bank + (end - bank) * t;
      boulders.push({ s: s + t * 2.5, n, r: 1.4 - t * 0.2, h: 3.6 - t * 0.6, kind: 'spur' });
    }
  });
  // Bucket boulders by s for fast lookup.
  const bucket = new Map();
  for (const b of boulders) {
    const k0 = Math.floor((b.s - b.r - 1) / 4), k1 = Math.floor((b.s + b.r + 1) / 4);
    for (let k = k0; k <= k1; k++) {
      if (!bucket.has(k)) bucket.set(k, []);
      bucket.get(k).push(b);
    }
  }

  const reachKind = (i) => REACHES[reachAt[Math.max(0, Math.min(count - 1, i))]].kind;

  // Bed height at (s, n). Returns the height; `out.rock` (0..1) says how rocky the surface is, for drawing.
  const out = { rock: 0 };
  function bedSN(s, n, o = out) {
    const fi = Math.max(0, Math.min(count - 1.001, s / DS));
    const i = Math.floor(fi), t = fi - i;
    const lerp = (a) => a[i] + (a[i + 1] - a[i]) * t;
    const hw = lerp(halfW), tw = lerp(thalweg), k = lerp(curv), sc = lerp(scour);
    const kind = reachKind(Math.round(fi));
    const gorge = kind === 'gorge' ? 1 : 0;
    // Deepest water toward the outside of a bend.
    const off = -Math.max(-0.35, Math.min(0.35, k * 90 * 0.35)) * hw;
    const u = (n - off) / (hw + (n > off ? -off : off) * 0.0 + 1e-6);
    const au = Math.abs(u);
    const bankH = 2.0 + sc; // channel depth below the bank top
    let y;
    o.rock = 0;
    if (au < 1) {
      y = tw - sc + (bankH) * Math.pow(au, 2.2);
    } else {
      const d = (au - 1) * hw; // m beyond the channel's edge
      const steep = gorge ? 3.0 : 0.55;
      y = tw - sc + bankH + Math.min(d, 6) * steep + Math.min(Math.max(0, d - 6), 20) * (gorge ? 0.6 : 0.18) + Math.max(0, d - 26) * (gorge ? 0.25 : 0.12);
      o.rock = gorge ? 1 : smooth((0.6 - d / 10));
    }
    // Ledges: a bedrock step across the river; at the line it is a sloping tongue instead.
    for (const L of ledges) {
      const ds = s - L.s;
      if (ds > -14 && ds < 16) {
        const li = Math.round(L.s / DS);
        const dl = Math.abs(n - lineN[li]);
        // 1 on the tongue; a ledge without one is a river-wide stopper (Andy, 2026-12-05: stoppers should hold you)
        const tongue = L.tongue ? smooth(1 - (dl - 1.2) / 2.5) : 0;
        const ramp = 1.0 + tongue * 5.0; // length of the step (m)
        // The smoothed thalweg already holds the drop; make it sharp: undo the smoothing and step over `ramp` m.
        const sharp = -L.drop * (smooth((ds + ramp * 0.5) / ramp) - smooth((ds + 2) / 4));
        y += sharp;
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
          if (top > y) {
            y = Math.max(y, top);
            o.rock = 1;
          }
        }
      }
    // Ribs of bedrock and boulder lines across the rapids and the gorge: under fast water each throws up a
    // standing wave, or a hole where it is steep enough.
    if ((kind === 'rapid' || kind === 'gorge') && au < 0.95) {
      const ph = s / (kind === 'gorge' ? 9 : 12) + vnoise2(s * 0.05, 0, seed + 5) * 0.8 + n * 0.02;
      const rib = Math.pow(Math.max(0, Math.sin(ph * Math.PI * 2)), 4);
      const onLine = smooth(1 - (Math.abs(n - lerp(lineN)) - 1) / 2.5); // the line's tongue stays deeper
      y += rib * (kind === 'gorge' ? 0.35 : 0.28) * (1 - au * au) * (1 - 0.6 * onLine);
    }
    // Roughness: cobbles in the channel, lumps on the land.
    y += (vnoise2(s * 0.9, n * 0.9, seed) - 0.5) * (au < 1 ? 0.18 : 0.5) + (vnoise2(s * 0.12, n * 0.12, seed + 1) - 0.5) * (au < 1 ? 0.2 : 2.5);
    return y;
  }

  // The drawn river: a water level per sample (held up behind each drop's lip, never rising downstream) and
  // a mean speed. It starts the solver, feeds its window's edges and draws the river beyond the window.
  const level = new Float64Array(count);
  const speed = new Float64Array(count);
  {
    const mann = (kind) => (kind === 'pool' ? 0.035 : 0.05);
    const hn = new Float64Array(count);
    for (let i = 0; i < count; i++) {
      const i0 = Math.max(0, i - 8), i1 = Math.min(count - 1, i + 8);
      const slope = Math.max(0.002, (thalweg[i0] - thalweg[i1]) / ((i1 - i0) * DS));
      const q = DISCHARGE / (2 * halfW[i]);
      hn[i] = Math.pow((q * mann(reachKind(i))) / Math.sqrt(slope), 0.6);
      hn[i] = Math.max(hn[i], Math.pow((q * q) / G, 1 / 3)); // never below critical depth
    }
    for (let i = count - 1; i >= 0; i--) {
      const own = thalweg[i] + hn[i];
      level[i] = i === count - 1 ? own : Math.max(own, level[i + 1] + 0.0005 * DS);
    }
    for (let i = 0; i < count; i++) {
      // Mean speed from the cross-section's area at that level.
      let area = 0;
      const hw = halfW[i];
      for (let n = -hw * 1.3; n <= hw * 1.3; n += 0.5) area += Math.max(0, level[i] - bedSN(i * DS, n)) * 0.5;
      speed[i] = Math.min(5.5, DISCHARGE / Math.max(area, 1));
    }
    smoothArray(speed, 4);
  }

  // Nearest centre line sample to a point, by a hash of the samples on a 10 m grid.
  const CELL = 10;
  const grid = new Map();
  for (let i = 0; i < count; i++) {
    const key = Math.floor(x[i] / CELL) + ',' + Math.floor(z[i] / CELL);
    if (!grid.has(key)) grid.set(key, []);
    grid.get(key).push(i);
  }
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
            const d = (x[i] - px) ** 2 + (z[i] - pz) ** 2;
            if (d < bd) { bd = d; best = i; }
          }
        }
      if (best >= 0 && Math.sqrt(bd) < (r - 0.5) * CELL) break;
    }
    if (best < 0) return null;
    const dx = px - x[best], dz = pz - z[best];
    let s = best * DS + dx * tx[best] + dz * tz[best];
    s = Math.max(0, Math.min(length, s));
    // normal = tangent turned right (looking down +z with x east, right is -x)
    const n = dx * -tz[best] + dz * tx[best];
    return { s, n, i: best };
  }

  function centreAt(s) {
    const fi = Math.max(0, Math.min(count - 1.001, s / DS)), i = Math.floor(fi), t = fi - i;
    return {
      x: x[i] + (x[i + 1] - x[i]) * t, z: z[i] + (z[i + 1] - z[i]) * t,
      tx: tx[i] + (tx[i + 1] - tx[i]) * t, tz: tz[i] + (tz[i + 1] - tz[i]) * t,
    };
  }
  // A point at (s, n) in the world.
  function worldAt(s, n) {
    const c = centreAt(s);
    return { x: c.x - c.tz * n, z: c.z + c.tx * n };
  }
  const sample = (arr, s) => {
    const fi = Math.max(0, Math.min(count - 1.001, s / DS)), i = Math.floor(fi), t = fi - i;
    return arr[i] + (arr[i + 1] - arr[i]) * t;
  };

  return {
    seed, length, count, x, z, tx, tz, curv, halfW, thalweg, level, speed, lineN, boulders, ledges,
    reaches: REACHES.map((r, i) => ({ ...r, s: starts[i] })),
    bedSN, project, centreAt, worldAt,
    levelAt: (s) => sample(level, s), speedAt: (s) => sample(speed, s), lineAt: (s) => sample(lineN, s),
    halfWidthAt: (s) => sample(halfW, s),
  };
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

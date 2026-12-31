// The sea's surface as one sum of waves, answered on the CPU at any point and time. The drawn water (gpu.js) adds up
// the same waves from the same tables, so a boat rides the wave you see. Set up by makeWaves from conditions and the
// two maps of field.js.
import { G, fetchFor, windSea, random, swellComponents, travel } from './spectrum.js';
import { streamLookup } from './stream.js';
import { longWave } from './long.js';
import { halves, swellAt } from './pack.js';
import { NSWELL, SWELL_AREA, FETCH_AREA } from './areas.js';
import { swellField, fetchField, windComponents, seaBearing, ND, NFETCH, FMIN, BREAK } from './field.js';

export { NSWELL, GROUND_AREA, SWELL_AREA, FETCH_AREA, rasterLookup } from './areas.js';
// The waves the conditions ask for, before the islands have their say. swell: up to two trains share NSWELL waves.
export function planWaves(c, seed = 7) {
  const trains = c.swell.filter((s) => s.hs > 0).slice(0, 2);
  const nd = trains.length > 1 ? 4 : 8;
  const swell = swellComponents(trains.map((s) => ({ spread: 35, ...s })), { nf: 2, nd, seed });
  const U = Math.max(c.wind.speed, 0.5);
  // The open sea's wind waves: given (hs), or grown by this wind for six hours, which holds the fetch to about 60 km.
  const hs = c.wind.hs ?? windSea(U, 60000).hs;
  const open = Math.max(200, fetchFor(U, hs));
  const wind = windComponents({ wind: { ...c.wind, speed: U }, open, hs, rnd: random(seed + 1) });
  return { swell, swellHs: Math.hypot(...trains.map((s) => s.hs), 0), wind, open, windHs: hs };
}

// Both maps for a plan, on this thread. comps can be a part of the swell's waves (workers share them out).
export function solveSwell(ground, plan, level, comps = plan.swell, coast = null) {
  return swellField({ ground, level, comps, hs: plan.swellHs, area: SWELL_AREA, coast });
}

// What a stream does to the height of waves that run into it from slacker water: those it meets are shortened and grow
// steep, those it carries are drawn out (wave action is kept: Longuet-Higgins and Stewart 1961, deep water). r: the
// change of stream along the waves' own way, over their speed. Held where they would be breaking or stopped.
export function streamGain(r) {
  const s = 1 + 4 * r; if (s <= 0) return 1.8;
  const c = 0.5 * (1 + Math.sqrt(s)); return Math.min(1.8, Math.max(0.6, 1 / Math.sqrt(Math.max(c * (c + 2 * r), 0.01))));
}

// stream: { u, v } from stream.js, or none for still water. felt: the ground by underfoot (field.js), or none to use ground.
export function makeWaves({ conditions: c, plan, field, ground, felt = ground, stream = null }) {
  let level = c.tide.level; const still = [0, 0], streamAt = stream ? streamLookup(stream) : () => still;
  const ns = plan.swell.length, nw = plan.wind.comps.length, N = ns + nw;
  const kx = new Float64Array(N), kz = new Float64Array(N), k = new Float64Array(N), ux = new Float64Array(N), uz = new Float64Array(N);
  const w = new Float64Array(N), ph = new Float64Array(N);
  [...plan.swell, ...plan.wind.comps].forEach((q, i) => {
    [ux[i], uz[i]] = travel(q.from);
    w[i] = q.w; k[i] = (q.w * q.w) / G; kx[i] = k[i] * ux[i]; kz[i] = k[i] * uz[i]; ph[i] = q.phase;
  });
  const fetch = fetchField({ ground, level, windFrom: c.wind.from, open: plan.open, area: FETCH_AREA });
  const lf = (NFETCH - 1) / Math.log(plan.open / FMIN);
  // The table row (0 .. NFETCH-1) for each direction, stored instead of metres: no logs at run time.
  for (const F of fetch) for (let i = 0; i < F.length; i++) F[i] = F[i] <= 0 ? 0 : Math.min(NFETCH - 1.001, Math.max(0, Math.log(F[i] / FMIN) * lf));
  // The stream's hold on the wind sea, for each direction, by the speed of the tallest waves the fetch there has grown.
  // Approximation: shorter waves feel it more than this and longer less; the swell, three times as fast, not at all.
  const FN = FETCH_AREA.n, step = FETCH_AREA.size / (FN - 1), U = Math.max(c.wind.speed, 0.5), [ox, oz] = streamAt(FETCH_AREA.x0, FETCH_AREA.z0);
  const slow = Array.from({ length: NFETCH }, (_, f) => windSea(U, FMIN * Math.pow(plan.open / FMIN, f / (NFETCH - 1))).wp / G);
  const gain = fetch.map((F, d) => {
    const g = new Float32Array(FN * FN).fill(1); if (!stream) return g;
    const [ax, az] = travel(seaBearing(c.wind.from, d));
    for (let j = 0, o = 0; j < FN; j++) for (let i = 0; i < FN; i++, o++) { const [a, b] = streamAt(FETCH_AREA.x0 + i * step, FETCH_AREA.z0 + j * step); g[o] = streamGain(((a - ox) * ax + (b - oz) * az) * slow[Math.round(F[o])]); }
    return g;
  });
  const dirOf = plan.wind.comps.map((q) => q.dir), amps = plan.wind.amps;
  // What each direction's waves come to together at each fetch: a sea is broken by the depth according to its own height there, not the open sea's.
  const power = new Float32Array(ND * NFETCH); dirOf.forEach((d, m) => { for (let f = 0; f < NFETCH; f++) power[d * NFETCH + f] += amps[m * NFETCH + f] ** 2; }); for (let i = 0; i < power.length; i++) power[i] = Math.sqrt(power[i]);

  const re = new Float64Array(N), im = new Float64Array(N); // each wave's envelope at a point
  const rows = new Float64Array(ND), gains = new Float64Array(ND);
  const S = SWELL_AREA, FA = FETCH_AREA;
  // near: the solved water there (near.js), which has the long waves already.
  const long = Float64Array.from(k, longWave);
  // What the maps are read from: these, or while the tide runs (tides.js) two sets solved for heights of the tide either side of its own, and how far it is from the one to the other.
  let from_ = { envs: field.envs, fetch, gain, streamAt }, to_ = null, mix = 0;
  const yields = (near) => { if (near) for (let m = 0; m < N; m++) { const f = 1 - near.w * long[m]; re[m] *= f; im[m] *= f; } return near; };
  function envelopes(x, z, depth) {
    re.fill(0); im.fill(0); rows.fill(0); gains.fill(0);
    read(from_, x, z, 1 - mix); if (mix > 0) read(to_, x, z, mix);
    let e = 0; for (let d = 0; d < ND; d++) { const f = rows[d], u = f | 0, t = f - u, g = d * NFETCH + u; e += ((power[g] * (1 - t) + (power[g + 1] ?? 0) * t) * gains[d]) ** 2; }
    const cap = Math.min(1, Math.max(0, (BREAK * depth) / Math.max(4 * Math.sqrt(e / 2), 0.05)));
    for (let m = 0; m < nw; m++) {
      const f = rows[dirOf[m]], u = f | 0, t = f - u, g = m * NFETCH + u;
      re[ns + m] = (amps[g] * (1 - t) + amps[g + 1] * t) * gains[dirOf[m]] * cap;
    }
  }
  function read({ envs, packed, fetch, gain }, x, z, share) { // share: how much this set counts for
    let a = Math.min(S.n - 1.001, Math.max(0, ((x - S.x0) * (S.n - 1)) / S.size)), b = Math.min(S.n - 1.001, Math.max(0, ((z - S.z0) * (S.n - 1)) / S.size));
    let i = a | 0, j = b | 0, o = (j * S.n + i) * 2;
    a -= i; b -= j;
    let p = (1 - a) * (1 - b) * share, q = a * (1 - b) * share, r = (1 - a) * b * share, s = a * b * share;
    if (packed) {
      const T = halves(), dn = S.n * 4; o *= 2;
      for (let m = 0; m < ns; m++) {
        const e = o + swellAt(m);
        re[m] += T[packed[e]] * p + T[packed[e + 4]] * q + T[packed[e + dn]] * r + T[packed[e + dn + 4]] * s;
        im[m] += T[packed[e + 1]] * p + T[packed[e + 5]] * q + T[packed[e + dn + 1]] * r + T[packed[e + dn + 5]] * s;
      }
    } else {
      const dn = S.n * 2;
      for (let m = 0; m < ns; m++) {
        const e = envs[m];
        re[m] += e[o] * p + e[o + 2] * q + e[o + dn] * r + e[o + dn + 2] * s;
        im[m] += e[o + 1] * p + e[o + 3] * q + e[o + dn + 1] * r + e[o + dn + 3] * s;
      }
    }
    a = Math.min(FA.n - 1.001, Math.max(0, ((x - FA.x0) * (FA.n - 1)) / FA.size)); b = Math.min(FA.n - 1.001, Math.max(0, ((z - FA.z0) * (FA.n - 1)) / FA.size));
    i = a | 0; j = b | 0; o = j * FA.n + i; a -= i; b -= j;
    p = (1 - a) * (1 - b) * share; q = a * (1 - b) * share; r = (1 - a) * b * share; s = a * b * share;
    for (let d = 0; d < ND; d++) { const F = fetch[d], g = gain[d]; rows[d] += F[o] * p + F[o + 1] * q + F[o + FA.n] * r + F[o + FA.n + 1] * s; gains[d] += g[o] * p + g[o + 1] * q + g[o + FA.n] * r + g[o + FA.n + 1] * s; }
  }
  // How far the water swings sideways for each metre it rises: 1 in deep water, more over shallows (1 / tanh kd by
  // Eckart's form; held at 2.5, where a wave is breaking anyway).
  const flat = (m, depth) => (m < ns ? Math.min(2.5, 1 / Math.sqrt(Math.tanh(Math.max(k[m] * depth, 0.02)))) : 1);

  // The water now over (x, z) came from a little to one side, so look for it. Leaves its height, where it came from and how far each wave swings.
  const swing = new Float64Array(N), from = { h: 0, x: 0, z: 0, near: null };
  function find(x, z, t, depth) {
    envelopes(x, z, depth); const near = yields(waves.near?.at(x, z, t) ?? null);
    for (let m = 0; m < N; m++) swing[m] = flat(m, depth);
    let px = x, pz = z, h = 0;
    for (let it = 0; it < 3; it++) {
      let dx = 0, dz = 0; h = 0;
      for (let m = 0; m < N; m++) {
        const a = kx[m] * px + kz[m] * pz - w[m] * t + ph[m], c = Math.cos(a), s = Math.sin(a), q = (re[m] * s + im[m] * c) * swing[m];
        h += re[m] * c - im[m] * s; dx -= q * ux[m]; dz -= q * uz[m];
      }
      px = x - dx; pz = z - dz;
    }
    from.h = h + (near ? near.w * near.y : 0); from.x = px; from.z = pz; from.near = near;
    return from;
  }

  const waves = {
    near: null, // the solved water close to the eye, if there is any (index.js)
    plan, field, fetch, count: N, ns, nw, k, kx, kz, ux, uz, w, ph, gain, dirOf, amps, power,
    get level() { return level; },
    streamAt(x, z) { const a = from_.streamAt(x, z); if (!mix) return a; const b = to_.streamAt(x, z); return [a[0] + (b[0] - a[0]) * mix, a[1] + (b[1] - a[1]) * mix]; },
    // The tide on the move: its height, and the two sets of maps to read (tides.js); none keeps those there are.
    setTide(y, from = null, to = null, share = 0) { level = y; if (from) { from_ = from; to_ = to; mix = to ? share : 0; } },
    // The height of the surface over (x, z): what sample gives as y, for about half the work.
    height: (x, z, t) => level + find(x, z, t, Math.max(0, level - felt(x, z))).h,
    // The surface over the world point (x, z).
    sample(x, z, t, out = {}) {
      const g = ground(x, z), depth = Math.max(0, level - felt(x, z)), [cx, cz] = waves.streamAt(x, z);
      const { h, x: px, z: pz, near } = find(x, z, t, depth);
      // Slope and velocity there. The slope is the drawn surface's: the derivative of height over that of position.
      let hx = 0, hz = 0, xx = 1, zz = 1, xz = 0, vx = cx, vy = 0, vz = cz;
      for (let m = 0; m < N; m++) {
        const a = kx[m] * px + kz[m] * pz - w[m] * t + ph[m], c = Math.cos(a), s = Math.sin(a), f = swing[m];
        const e = re[m] * c - im[m] * s, q = re[m] * s + im[m] * c;
        hx -= q * kx[m]; hz -= q * kz[m];
        xx -= f * e * kx[m] * ux[m]; zz -= f * e * kz[m] * uz[m]; xz -= f * e * kx[m] * uz[m];
        vx += f * e * w[m] * ux[m]; vz += f * e * w[m] * uz[m]; vy += q * w[m];
      }
      let J = Math.max(0.2, xx * zz - xz * xz), sx = (hx * zz - hz * xz) / J, sz = (hz * xx - hx * xz) / J;
      if (near) { const f = near.w; sx += f * near.sx; sz += f * near.sz; vx += f * near.vx; vz += f * near.vz; vy += f * near.rise; }
      const l = 1 / Math.hypot(sx, 1, sz);
      out.y = level + h; out.nx = -sx * l; out.ny = l; out.nz = -sz * l;
      out.vx = vx; out.vy = vy; out.vz = vz; out.depth = level + h - g;
      return out;
    },
    // Significant wave height at a point (swell, wind sea, both).
    hs(x, z) {
      envelopes(x, z, Math.max(0, level - felt(x, z)));
      let a = 0, b = 0;
      for (let m = 0; m < N; m++) { const e = (re[m] ** 2 + im[m] ** 2) / 2; if (m < ns) a += e; else b += e; }
      return { swell: 4 * Math.sqrt(a), wind: 4 * Math.sqrt(b), all: 4 * Math.sqrt(a + b) };
    },
    // For a hull: every wave's envelope at (x, z), copied out, to be used for a while (they change over tens of metres).
    at(x, z, R, I) { const depth = Math.max(0, level - felt(x, z)); envelopes(x, z, depth); yields(waves.near?.at(x, z) ?? null); R.set(re); I.set(im); return depth; },
  };
  return waves;
}

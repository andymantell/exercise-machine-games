// The sea's surface as one sum of waves, answered on the CPU at any point and time. The drawn water (gpu.js) adds up
// the same waves from the same tables, so a boat rides the wave you see. Set up by makeWaves from conditions and the
// two maps of field.js.
import { G, fetchFor, windSea, random, swellComponents, travel } from './spectrum.js';
import { swellField, fetchField, windComponents, ND, NFETCH, FMIN, BREAK } from './field.js';

export const NSWELL = 16;
// The square the swell is kept for: from the Western Rocks to the Eastern Isles. Beyond it the edge's values carry on.
export const SWELL_AREA = { x0: -6500, z0: -7500, size: 11500, n: 512 };
export const FETCH_AREA = { x0: -10000, z0: -10000, size: 18000, n: 256 };
export const GROUND_AREA = { x0: -10000, z0: -10000, size: 18000, n: 1201 };

// A bilinear lookup in a square raster, held at its edges.
export function rasterLookup(data, { x0, z0, size, n }) {
  const s = (n - 1) / size, top = n - 1.0001;
  return (x, z) => {
    let a = (x - x0) * s, b = (z - z0) * s;
    a = a < 0 ? 0 : a > top ? top : a; b = b < 0 ? 0 : b > top ? top : b;
    const i = a | 0, j = b | 0, o = j * n + i;
    a -= i; b -= j;
    return (data[o] * (1 - a) + data[o + 1] * a) * (1 - b) + (data[o + n] * (1 - a) + data[o + n + 1] * a) * b;
  };
}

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
export function solveSwell(ground, plan, level, comps = plan.swell) {
  return swellField({ ground, level, comps, hs: plan.swellHs, area: SWELL_AREA });
}

export function makeWaves({ conditions: c, plan, field, ground }) {
  const level = c.tide.level, cur = c.tide.current ?? { speed: 0, to: 0 };
  const cx = Math.sin((cur.to * Math.PI) / 180) * cur.speed, cz = -Math.cos((cur.to * Math.PI) / 180) * cur.speed;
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
  const dirOf = plan.wind.comps.map((q) => q.dir), amps = plan.wind.amps;

  const re = new Float64Array(N), im = new Float64Array(N); // each wave's envelope at a point
  const rows = new Float64Array(ND);
  const S = SWELL_AREA, FA = FETCH_AREA;
  function envelopes(x, z, depth) {
    let a = Math.min(S.n - 1.001, Math.max(0, ((x - S.x0) * (S.n - 1)) / S.size)), b = Math.min(S.n - 1.001, Math.max(0, ((z - S.z0) * (S.n - 1)) / S.size));
    let i = a | 0, j = b | 0, o = (j * S.n + i) * 2;
    a -= i; b -= j;
    let p = (1 - a) * (1 - b), q = a * (1 - b), r = (1 - a) * b, s = a * b;
    const dn = S.n * 2;
    for (let m = 0; m < ns; m++) {
      const e = field.envs[m];
      re[m] = e[o] * p + e[o + 2] * q + e[o + dn] * r + e[o + dn + 2] * s;
      im[m] = e[o + 1] * p + e[o + 3] * q + e[o + dn + 1] * r + e[o + dn + 3] * s;
    }
    a = Math.min(FA.n - 1.001, Math.max(0, ((x - FA.x0) * (FA.n - 1)) / FA.size)); b = Math.min(FA.n - 1.001, Math.max(0, ((z - FA.z0) * (FA.n - 1)) / FA.size));
    i = a | 0; j = b | 0; o = j * FA.n + i; a -= i; b -= j;
    p = (1 - a) * (1 - b); q = a * (1 - b); r = (1 - a) * b; s = a * b;
    for (let d = 0; d < ND; d++) { const F = fetch[d]; rows[d] = F[o] * p + F[o + 1] * q + F[o + FA.n] * r + F[o + FA.n + 1] * s; }
    const cap = Math.min(1, Math.max(0, (BREAK * depth) / Math.max(plan.windHs, 0.05)));
    for (let m = 0; m < nw; m++) {
      const f = rows[dirOf[m]], u = f | 0, t = f - u, g = m * NFETCH + u;
      re[ns + m] = (amps[g] * (1 - t) + amps[g + 1] * t) * cap; im[ns + m] = 0;
    }
  }
  // How far the water swings sideways for each metre it rises: 1 in deep water, more over shallows (1 / tanh kd by
  // Eckart's form; held at 2.5, where a wave is breaking anyway).
  const flat = (m, depth) => (m < ns ? Math.min(2.5, 1 / Math.sqrt(Math.tanh(Math.max(k[m] * depth, 0.02)))) : 1);

  const waves = {
    level, plan, field, fetch, count: N, ns, nw, k, kx, kz, ux, uz, w, ph, current: [cx, cz], dirOf, amps,
    // The surface over the world point (x, z): the water there came from a little to one side, so look for it.
    sample(x, z, t, out = {}) {
      const g = ground(x, z), depth = Math.max(0, level - g);
      envelopes(x, z, depth);
      let px = x, pz = z, h = 0, dx = 0, dz = 0;
      for (let it = 0; it < 3; it++) {
        h = dx = dz = 0;
        for (let m = 0; m < N; m++) {
          const a = kx[m] * px + kz[m] * pz - w[m] * t + ph[m], c = Math.cos(a), s = Math.sin(a), q = (re[m] * s + im[m] * c) * flat(m, depth);
          h += re[m] * c - im[m] * s; dx -= q * ux[m]; dz -= q * uz[m];
        }
        px = x - dx; pz = z - dz;
      }
      // Slope and velocity there. The slope is the drawn surface's: the derivative of height over that of position.
      let hx = 0, hz = 0, xx = 1, zz = 1, xz = 0, vx = cx, vy = 0, vz = cz;
      for (let m = 0; m < N; m++) {
        const a = kx[m] * px + kz[m] * pz - w[m] * t + ph[m], c = Math.cos(a), s = Math.sin(a), f = flat(m, depth);
        const e = re[m] * c - im[m] * s, q = re[m] * s + im[m] * c;
        hx -= q * kx[m]; hz -= q * kz[m];
        xx -= f * e * kx[m] * ux[m]; zz -= f * e * kz[m] * uz[m]; xz -= f * e * kx[m] * uz[m];
        vx += f * e * w[m] * ux[m]; vz += f * e * w[m] * uz[m]; vy += q * w[m];
      }
      const J = Math.max(0.2, xx * zz - xz * xz), sx = (hx * zz - hz * xz) / J, sz = (hz * xx - hx * xz) / J, l = 1 / Math.hypot(sx, 1, sz);
      out.y = level + h; out.nx = -sx * l; out.ny = l; out.nz = -sz * l;
      out.vx = vx; out.vy = vy; out.vz = vz; out.depth = level + h - g;
      return out;
    },
    // Significant wave height at a point (swell, wind sea, both).
    hs(x, z) {
      envelopes(x, z, Math.max(0, level - ground(x, z)));
      let a = 0, b = 0;
      for (let m = 0; m < N; m++) { const e = (re[m] ** 2 + im[m] ** 2) / 2; if (m < ns) a += e; else b += e; }
      return { swell: 4 * Math.sqrt(a), wind: 4 * Math.sqrt(b), all: 4 * Math.sqrt(a + b) };
    },
    // For a hull: every wave's envelope at (x, z), copied out, to be used for a while (they change over tens of metres).
    at(x, z, R, I) { const depth = Math.max(0, level - ground(x, z)); envelopes(x, z, depth); R.set(re); I.set(im); return depth; },
  };
  return waves;
}

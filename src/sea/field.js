// How the open sea's waves arrive at every point among the islands. Two answers, both worked out once for a set of
// conditions (in a worker, see field-worker.js) and then read by the drawn water and by the boats alike:
//
// 1. SWELL (waves over about 40 m long) is propagated over the real seabed with a parabolic mild-slope model, the method
//    of REF/DIF 1 (Kirby and Dalrymple 1983), a standard tool of coastal engineers: each wave marches across the map
//    along its own direction, slows in the shallows, bends toward them (refraction), spreads into the lee of islands
//    (diffraction), grows and then breaks where it is too high for the depth. What is kept is its complex envelope A, so
//    the surface is Re(A exp(i(k0.x - w t))) and crests bend and cross without any special cases.
// 2. WIND SEA grows with the distance the wind has blown over water. For each of ND directions a map holds the fetch at
//    every point; each wave takes its energy from the fetch in its own direction (Seymour 1977's effective fetch), so
//    the lee of an island is smooth, and what is left there comes round its ends.
//
// Stated approximations: no reflection from rocks or quays; a wave's own share of breaking is worked out as if every
// wave of the sea were as high, relative to the open sea, as this one is; short wind waves do not bend over the
// seabed; the tide's level is taken as fixed for a race.
import { G, wavenumber, groupSpeed, travel, windSea } from './spectrum.js';

export const ND = 8; // wind-sea directions
export const BREAK = 0.6; // Hs over depth where the sea is broken (field values run from 0.5 to 0.7 on natural beds)

// The swell's complex envelopes. ground(x, z): height in metres, level: the sea's level, comps: [{ w, from, amp }],
// hs: the open sea's total swell Hs. area: { x0, z0, size, n } the square kept. Returns { env: Float32Array per
// component (re, im interleaved, n x n), broken: Float32Array share of the sea breaking }.
export function swellField({ ground, level = 0, comps, hs, area, dx = 15, margin = 1500 }) {
  const { x0, z0, size, n } = area, cell = size / (n - 1);
  const cx = x0 + size / 2, cz = z0 + size / 2;
  const broken = new Float32Array(n * n), envs = [];
  for (const c of comps) {
    const [ux, uz] = travel(c.from), vx = -uz, vz = ux; // u along the wave, v across it
    const k0 = (c.w * c.w) / G;
    // The rotated grid covers the square's extent along and across this direction, and a margin to settle in.
    const half = (Math.abs(ux) + Math.abs(uz)) * size / 2 + margin;
    const M = Math.ceil((2 * half) / dx) + 1, N = M;
    const re = new Float32Array(M * N), im = new Float32Array(M * N), br = new Float32Array(M * N);
    // k and the shoaling factor against depth, looked up (it is needed at every step).
    const LUT = 2048, dmax = 120, kl = new Float32Array(LUT + 1), sl = new Float32Array(LUT + 1);
    const cg0 = G / (2 * c.w);
    for (let i = 0; i <= LUT; i++) {
      const q = i / LUT, d = Math.max(0.3, dmax * q * q), k = wavenumber(c.w, d);
      kl[i] = k; sl[i] = Math.sqrt(cg0 / groupSpeed(c.w, k, d)); // amplitude over the flux variable's
    }
    let ar = new Float64Array(N).fill(1), ai = new Float64Array(N);
    const K = new Float64Array(N), S = new Float64Array(N), D = new Float64Array(N);
    const pr = new Float64Array(N), pi = new Float64Array(N), rr = new Float64Array(N), ri = new Float64Array(N);
    for (let m = 0; m < M; m++) {
      const s = -half + m * dx;
      for (let j = 0; j < N; j++) {
        const t = -half + j * dx;
        const d = level - ground(cx + ux * s + vx * t, cz + uz * s + vz * t);
        D[j] = d;
        const f = Math.sqrt(Math.min(1, Math.max(0, d) / dmax)) * LUT, i = Math.min(LUT - 1, f | 0), q = f - i;
        K[j] = kl[i] + (kl[i + 1] - kl[i]) * q; S[j] = sl[i] + (sl[i + 1] - sl[i]) * q;
      }
      if (m > 0) {
        // Refraction: each point's phase gains on (or falls behind) the open sea's by its own wavenumber.
        for (let j = 0; j < N; j++) {
          const p = (K[j] - k0) * dx, co = Math.cos(p), si = Math.sin(p), a = ar[j], b = ai[j];
          ar[j] = a * co - b * si; ai[j] = a * si + b * co;
        }
        // Diffraction: sqrt(k^2 + d2/dv2) - k by Claerbout's 45 degree form, Crank-Nicolson, one tridiagonal solve:
        // [1 + (1/4 - i e) X] A1 = [1 + (1/4 + i e) X] A0 with X = d2/dv2 / k^2, e = k dx / 4.
        const lap = (a, j) => (j > 0 ? a[j - 1] : a[j]) - 2 * a[j] + (j < N - 1 ? a[j + 1] : a[j]);
        let gr = 0, gi = 0, qr = 0, qi = 0;
        for (let j = 0; j < N; j++) {
          const h = 1 / (K[j] * K[j] * dx * dx), br_ = 0.25 * h, e = (K[j] * dx * 0.25) * h;
          const lr = lap(ar, j), li = lap(ai, j);
          const fr = ar[j] + br_ * lr - e * li, fi = ai[j] + br_ * li + e * lr;
          // off-diagonal o = (br_, -e); diagonal 1 - 2o (or 1 - o at the open edges)
          const e2 = j === 0 || j === N - 1 ? 1 : 2;
          let dr = 1 - e2 * br_, di = e2 * e;
          if (j > 0) { dr -= br_ * gr + e * gi; di -= br_ * gi - e * gr; }
          const den = 1 / (dr * dr + di * di);
          const nr = j > 0 ? fr - (br_ * qr + e * qi) : fr, ni = j > 0 ? fi - (br_ * qi - e * qr) : fi;
          qr = (nr * dr + ni * di) * den; qi = (ni * dr - nr * di) * den;
          gr = (br_ * dr - e * di) * den; gi = (-e * dr - br_ * di) * den;
          pr[j] = gr; pi[j] = gi; rr[j] = qr; ri[j] = qi;
        }
        ar[N - 1] = rr[N - 1]; ai[N - 1] = ri[N - 1];
        for (let j = N - 2; j >= 0; j--) {
          ar[j] = rr[j] - (pr[j] * ar[j + 1] - pi[j] * ai[j + 1]);
          ai[j] = ri[j] - (pr[j] * ai[j + 1] + pi[j] * ar[j + 1]);
        }
      }
      for (let j = 0; j < N; j++) {
        const o = m * N + j;
        let q = 0;
        if (D[j] <= 0.05) { ar[j] = 0; ai[j] = 0; } else {
          const a = Math.hypot(ar[j], ai[j]) * S[j], cap = (BREAK * D[j]) / Math.max(hs, 0.01);
          if (a > cap) { const f = cap / a; q = 1 - f * f; ar[j] *= f; ai[j] *= f; }
        }
        re[o] = ar[j] * S[j]; im[o] = ai[j] * S[j]; br[o] = q;
      }
    }
    // Back onto the map's own grid. The phase is that of exp(i k0 (u.x)) from the world's origin.
    const env = new Float32Array(n * n * 2);
    for (let q = 0; q < n; q++)
      for (let p = 0; p < n; p++) {
        const x = x0 + p * cell - cx, z = z0 + q * cell - cz;
        const f = (x * ux + z * uz + half) / dx, g = (x * vx + z * vz + half) / dx;
        const i = f | 0, j = g | 0, a = f - i, b = g - j, o = i * N + j;
        const w00 = (1 - a) * (1 - b), w10 = a * (1 - b), w01 = (1 - a) * b, w11 = a * b, t = q * n + p;
        env[t * 2] = c.amp * (re[o] * w00 + re[o + N] * w10 + re[o + 1] * w01 + re[o + N + 1] * w11);
        env[t * 2 + 1] = c.amp * (im[o] * w00 + im[o + N] * w10 + im[o + 1] * w01 + im[o + N + 1] * w11);
        broken[t] += (br[o] * w00 + br[o + N] * w10 + br[o + 1] * w01 + br[o + N + 1] * w11) / comps.length;
      }
    envs.push(env);
  }
  return { envs, broken };
}

// White water along the shore, two bytes a ground cell: how much of the sea's edge is kept white by waves meeting it, from
// the distance to dry land and the height of the waves arriving; and how far the bubbles beaten in there carry, where foam
// lasts longer. By eye: a band a few metres wide in a light sea, 30 m or so where two metre waves come in. `fine(x, z)`
// gives heights between the cells, so single rocks smaller than a cell are found too.
export function shoreField({ heights, level, area, hs, fine }) {
  const { n, size, x0, z0 } = area, c = size / (n - 1), D = new Float32Array(n * n), out = new Uint8Array(n * n * 2), d2 = c * Math.SQRT2;
  for (let i = 0; i < D.length; i++) D[i] = heights[i] >= level ? 0 : 1e6;
  if (fine) for (let j = 1; j < n - 1; j++) for (let i = 1; i < n - 1; i++) {
    const o = j * n + i; if (!D[o] || Math.max(heights[o], heights[o - 1], heights[o + 1], heights[o - n], heights[o + n]) < level - 9) continue;
    let r = 9;
    for (let q = -2; q <= 2; q++) for (let p = -2; p <= 2; p++) if ((p || q) && fine(x0 + (i + p / 5) * c, z0 + (j + q / 5) * c) > level) r = Math.min(r, Math.hypot(p, q) / 5);
    if (r < 9) D[o] = r * c;
  }
  const near = (o, q, d) => { if (D[q] + d < D[o]) D[o] = D[q] + d; };
  for (let j = 1; j < n - 1; j++) for (let i = 1; i < n - 1; i++) { const o = j * n + i; near(o, o - 1, c); near(o, o - n, c); near(o, o - n - 1, d2); near(o, o - n + 1, d2); }
  for (let j = n - 2; j > 0; j--) for (let i = n - 2; i > 0; i--) { const o = j * n + i; near(o, o + 1, c); near(o, o + n, c); near(o, o + n + 1, d2); near(o, o + n - 1, d2); }
  // The tallest waves within 45 m: at the very edge they have already been lost, and it is that loss that makes it white.
  const R = 3, H = new Float32Array(n * n), M = new Float32Array(n * n), wide = 260;
  for (let j = 0, o = 0; j < n; j++) for (let i = 0; i < n; i++, o++) if (D[o] < wide && heights[o] < level) H[o] = hs(x0 + i * c, z0 + j * c);
  for (const [step, from, to] of [[1, H, M], [n, M, H]]) {
    for (let j = R; j < n - R; j++) for (let i = R; i < n - R; i++) {
      const o = j * n + i; let m = 0;
      if (D[o] < wide) for (let q = -R; q <= R; q++) m = Math.max(m, from[o + q * step]);
      to[o] = m;
    }
  }
  for (let o = 0; o < D.length; o++) {
    if (D[o] > wide) continue;
    const h = H[o], s = Math.min(1, Math.max(0, (h - 0.08) / 1.1)), r = Math.max(0, D[o] - c * 0.5) / (7 + 13 * h);
    out[o * 2] = 255 * s * (2 - s) * Math.exp(-r * r);
    out[o * 2 + 1] = 255 * s * (2 - s) * Math.exp(-D[o] / (30 + 50 * h));
  }
  return out;
}

// The bearings (from) the wind sea's ND directions stand for, about the wind's own.
export const seaBearing = (windFrom, i) => windFrom + ((i + 0.5) / ND - 0.5) * 160;

// Fetch in metres at every cell for each direction: the distance upwind to land, carried downwind across the map a
// ring at a time. Interpolating as it goes blurs an island's shadow with distance, as real spreading does.
export function fetchField({ ground, level = 0, windFrom, open, area }) {
  const { x0, z0, size, n } = area, cell = size / (n - 1), out = [];
  const wet = new Uint8Array(n * n);
  for (let j = 0; j < n; j++) for (let i = 0; i < n; i++) wet[j * n + i] = ground(x0 + i * cell, z0 + j * cell) < level - 0.1 ? 1 : 0;
  for (let d = 0; d < ND; d++) {
    const [ux, uz] = travel(seaBearing(windFrom, d));
    const F = new Float32Array(n * n);
    // Step back exactly one row or column, whichever the direction crosses faster, so the upwind point is done already.
    const alongX = Math.abs(ux) > Math.abs(uz);
    const main = alongX ? ux : uz, side = alongX ? uz : ux, st = side / Math.abs(main), len = cell / Math.abs(main);
    const at = (a, b) => (alongX ? b * n + a : a * n + b); // a: along the march, b: across
    for (let s = 0; s < n; s++) {
      const a = main > 0 ? s : n - 1 - s;
      for (let b = 0; b < n; b++) {
        const o = at(a, b);
        if (!wet[o]) { F[o] = 0; continue; }
        const bb = b - st, a0 = main > 0 ? a - 1 : a + 1;
        if (s === 0 || bb < 0 || bb > n - 1) { F[o] = open; continue; }
        const i = Math.min(n - 2, bb | 0), q = bb - i;
        F[o] = Math.min(open, F[at(a0, i)] * (1 - q) + F[at(a0, i + 1)] * q + len);
      }
    }
    out.push(F);
  }
  return out;
}

// The wind sea's waves: ND directions by nf frequencies, and each one's amplitude against the fetch in its direction.
export const NFETCH = 32, FMIN = 30; // the table's fetches run from FMIN to the open sea's, evenly in log
export function windComponents({ wind, open, hs, nf = 7, shortest = 1.6, rnd }) {
  const comps = [], table = [];
  const U = Math.max(wind.speed, 0.5), full = windSea(U, open), scale = full.hs > 0 ? hs / full.hs : 0;
  const wLo = full.wp * 0.78, wHi = Math.max(Math.sqrt((G * 2 * Math.PI) / shortest), wLo * 1.8);
  const r = Math.pow(wHi / wLo, 1 / nf);
  for (let i = 0; i < nf; i++)
    for (let d = 0; d < ND; d++) {
      const lo = wLo * Math.pow(r, i), hi = lo * r, w = lo * Math.pow(r, (d * 0.382 + rnd() * 0.5) % 1);
      const from = seaBearing(wind.from, d) + (rnd() - 0.5) * 16;
      comps.push({ w, from, dir: d, phase: rnd() * 2 * Math.PI });
      table.push([lo, hi, d]);
    }
  const amps = new Float32Array(comps.length * NFETCH);
  let dsum = 0;
  const D = [];
  for (let d = 0; d < ND; d++) { const a = (((d + 0.5) / ND - 0.5) * 160 * Math.PI) / 180; D.push(Math.cos(a) ** 2); dsum += D[d]; }
  for (let f = 0; f < NFETCH; f++) {
    const F = FMIN * Math.pow(open / FMIN, f / (NFETCH - 1)), s = windSea(U, F), m0 = (s.hs * scale) ** 2 / 16;
    // Energy in each band as a share of the whole spectrum's, tail included, so a short fetch loses what lies beyond
    // the shortest wave carried here (the ripples draw that).
    const E = (a, b) => { let e = 0; for (let i = 0; i < 24; i++) { const w = a + ((i + 0.5) / 24) * (b - a); e += shape(w, s.wp) * (b - a) / 24; } return e; };
    const all = E(s.wp * 0.6, s.wp * 1.4) + E(s.wp * 1.4, s.wp * 4) + E(s.wp * 4, s.wp * 12);
    for (let c = 0; c < comps.length; c++) {
      const [lo, hi, d] = table[c];
      amps[c * NFETCH + f] = Math.sqrt((2 * m0 * D[d] / dsum) * E(lo, hi) / all);
    }
  }
  return { comps, amps };
}
function shape(w, wp) {
  const s = w <= wp ? 0.07 : 0.09;
  return Math.pow(w, -5) * Math.exp(-1.25 * (wp / w) ** 4) * Math.pow(3.3, Math.exp(-((w - wp) ** 2) / (2 * s * s * wp * wp)));
}

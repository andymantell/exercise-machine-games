// Sea spectra and dispersion: plain maths, no graphics. Directions are compass bearings the waves or wind come FROM
// (as forecasts and buoys give them); in the world +X is east and -Z is north.
export const G = 9.81;
const D2R = Math.PI / 180;

// The world direction (x, z) that something coming from a compass bearing travels in.
export function travel(fromDeg) {
  const a = fromDeg * D2R;
  return [-Math.sin(a), Math.cos(a)];
}

// Wavenumber for angular frequency w in water of depth d: w^2 = g k tanh(k d). Guo's (2002) explicit start, then Newton.
export function wavenumber(w, d) {
  const k0 = (w * w) / G;
  if (d <= 0) return k0;
  if (k0 * d > 12) return k0;
  const x = w * Math.sqrt(d / G);
  let kd = (x * x) * Math.pow(1 - Math.exp(-Math.pow(x, 2.4908)), -0.4015);
  for (let i = 0; i < 2; i++) {
    const t = Math.tanh(kd);
    kd -= (kd * t - k0 * d) / (t + kd * (1 - t * t));
  }
  return kd / d;
}

// Group speed.
export function groupSpeed(w, k, d) {
  const kd = k * d;
  const n = kd > 12 ? 0.5 : 0.5 * (1 + (2 * kd) / Math.sinh(2 * kd));
  return (n * w) / k;
}

// JONSWAP's shape (Hasselmann et al. 1973), not scaled.
export function jonswapShape(w, wp, gamma = 3.3) {
  if (w <= 0) return 0;
  const s = w <= wp ? 0.07 : 0.09;
  const r = Math.exp(-((w - wp) ** 2) / (2 * s * s * wp * wp));
  return Math.pow(w, -5) * Math.exp(-1.25 * Math.pow(wp / w, 4)) * Math.pow(gamma, r);
}

// A wind sea grown by wind U (m/s at 10 m) over a fetch F (m): JONSWAP's growth laws, held at the fully developed sea
// of Pierson and Moskowitz (Hs = 0.21 U^2/g, wp = 0.877 g/U).
export function windSea(U, F) {
  const x = (G * F) / (U * U);
  const hs = Math.min(0.0016 * Math.sqrt(x), 0.21) * U * U / G;
  const wp = Math.max(22 * Math.pow(x, -1 / 3), 0.877) * G / U;
  return { hs, wp };
}
// The fetch that would grow a given Hs in wind U.
export function fetchFor(U, hs) {
  const e = Math.min((G * hs) / (U * U), 0.21) / 0.0016;
  return (e * e * U * U) / G;
}

// The same random numbers every time from one seed, so every player and both processors see the same sea.
export function random(seed) {
  let a = seed >>> 0;
  return () => {
    a = (a + 0x6d2b79f5) >>> 0;
    let t = a;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

// Swell trains as separate waves: each system { hs, tp, from, spread } becomes nf frequencies by nd directions, each an
// equal share of the energy, so the sum's Hs is right and the groups are uneven, as real sets are.
export function swellComponents(systems, { nf = 4, nd = 3, seed = 1 } = {}) {
  const rnd = random(seed), out = [];
  for (const s of systems) {
    if (!(s.hs > 0)) continue;
    const wp = (2 * Math.PI) / s.tp, gamma = s.gamma ?? 5, spread = (s.spread ?? 15) * D2R;
    // Cumulative energy over frequency: take the middle of each equal share, jittered inside it.
    const N = 400, w0 = wp * 0.75, w1 = wp * 1.6, cum = [0];
    for (let i = 0; i < N; i++) cum.push(cum[i] + jonswapShape(w0 + ((i + 0.5) / N) * (w1 - w0), wp, gamma));
    const inv = (q) => {
      const v = q * cum[N];
      let i = 0;
      while (i < N - 1 && cum[i + 1] < v) i++;
      return w0 + ((i + (v - cum[i]) / (cum[i + 1] - cum[i])) / N) * (w1 - w0);
    };
    const n = nf * nd, m0 = (s.hs * s.hs) / 16, a = Math.sqrt((2 * m0) / n);
    for (let j = 0; j < nd; j++)
      for (let i = 0; i < nf; i++) {
        const q = (i + (j + rnd()) / nd) / nf;
        // Directions at even quantiles of a near-normal spread.
        const u = (j + 0.5 + (rnd() - 0.5) * 0.7) / nd;
        const g = Math.log(u / (1 - u)) * 0.5513; // logistic with unit variance
        out.push({ w: inv(q), from: s.from + (g * spread) / D2R, amp: a, phase: rnd() * 2 * Math.PI });
      }
  }
  return out;
}

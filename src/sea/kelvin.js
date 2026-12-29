// The waves a hull leaves behind her, from the theory of ship waves: every short length of the hull is a source (where
// she widens) or a sink (where she narrows), each trails Kelvin's pattern of waves (Havelock 1928), and their sum is the
// wake. Worked out once for a range of Froude numbers, in lengths of the wave that keeps pace with her,
// lambda = 2 pi U^2 / g. Its height comes from her wave-making resistance, because the wake's energy is what that
// resistance pays for: R = (pi / 2) rho U^2 x integral of A^2 cos^3 over the wave directions (Havelock 1934).
// Approximations: one hull form (a parabola in plan); deep water; the water close beside the hull is not modelled.
export const FROUDE = { min: 0.16, max: 1.06, n: 12 }; // the fastest is the lifeboat at 25 knots
export const WAKE = { length: 7, half: 2.8, w: 384, h: 144, ahead: 0.35 }; // in lambdas; the map's size; mirrored about the keel line

export function kelvinMaps() {
  const { length, half, w, h, ahead } = WAKE, NT = 160, dx = (length + ahead) / w, dy = half / h, TAU = 2 * Math.PI;
  const out = new Float32Array(w * h * FROUDE.n);
  // Even steps of u = tan(theta): the short diverging waves (large u) are cut by the hull's depth.
  const umax = 3.6, du = (2 * umax) / NT;
  for (let q = 0; q < FROUDE.n; q++) {
    const Fr = FROUDE.min + ((FROUDE.max - FROUDE.min) * q) / (FROUDE.n - 1), L = 1 / (TAU * Fr * Fr), f = 0.02 * L; // hull length and source depth in lambdas
    const E = 24, src = Array.from({ length: E }, (_, e) => { const t = ((e + 0.5) / E) * 2 - 1; return [((t + 1) / 2) * L, -t]; }); // [distance behind the bow, strength]
    // Point source's waves along each line, then the hull's sources summed along it. Map x = 0 is 'ahead' before the bow.
    const re = new Float64Array(NT), im = new Float64Array(NT), wt = new Float64Array(NT), kx = new Float64Array(NT), ky = new Float64Array(NT);
    let energy = 0;
    for (let i = 0; i < NT; i++) {
      const u = -umax + (i + 0.5) * du, s = Math.sqrt(1 + u * u); // s = sec(theta)
      kx[i] = TAU * s; ky[i] = TAU * s * u;
      wt[i] = s * Math.exp(-TAU * f * s * s) * du * Math.min(1, (umax - Math.abs(u)) * 1.5); // sec^3 dtheta = sec du
      let P = 0, Q = 0;
      for (const [x, m] of src) { P += m * Math.cos(kx[i] * x); Q += m * Math.sin(kx[i] * x); }
      energy += (((P * P + Q * Q) * wt[i] * wt[i]) / du) * Math.pow(s, -1); // A^2 cos^3 dtheta, with A dtheta = wt: A^2 cos^3 = (wt s^2 / du)^2 / s^3, dtheta = du / s^2
    }
    const norm = 1 / Math.sqrt((Math.PI / 2) * energy);
    for (let i = 0; i < w; i++) {
      const x = i * dx - ahead;
      // The sources she has already passed over this point, each switched on smoothly.
      for (let k = 0; k < NT; k++) {
        let P = 0, Q = 0;
        for (const [xe, m] of src) { const d = x - xe; if (d <= 0) continue; const g = m * Math.min(1, d * 6), a = kx[k] * d; P += g * Math.cos(a); Q += g * Math.sin(a); }
        re[k] = P * wt[k]; im[k] = Q * wt[k];
      }
      for (let j = 0; j < h; j++) {
        const y = (j + 0.5) * dy;
        let s = 0;
        for (let k = 0; k < NT; k++) { const a = ky[k] * y; s += re[k] * Math.cos(a) - im[k] * Math.sin(a); }
        // Fade out at the map's far end and side.
        const end = Math.min(1, (length - x) / 1.5, (half - y) / 0.4);
        out[(q * h + j) * w + i] = s * norm * end;
      }
    }
  }
  return out;
}

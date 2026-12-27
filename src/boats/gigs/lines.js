// The lines of a pilot gig as numbers: a surface P(t, s) for one side, with no three.js, so tests can measure it.
//   t: 0 at the transom .. 1 at the stem        s: 0 at the keel .. 1 at the gunwale
// Metres; x out from the centreline, y up from the underside of the keel, z forward of amidships.
//
// Length and beam are the boat's own. The rest is read off photographs, not off a lines plan (none was found that is
// free to use): the sheer and the stem and stern profiles from Iron Maid seen square on (CPGA_GAGE_146), the plan from
// Bonnet and Alfie Jenkins seen from the ends (CPGA_GKING_239, CPGA_GAGE_159), the heart-shaped transom from
// Dolphin's stern (GIBS94_065) and three Peters gigs ashore (BAW_1_010). The fullness of the sections is set so that
// the hull floats a gig's weight at the draught given for her, 12 in (test/gigs.test.js checks it).
export const STRAKES = 13; // counted as near as can be on Tregarthen's (CPGA_GKING_246)
export const KEEL = 0.05; // m of keel below the planking

// Monotone cubic through [t, v...] rows (Fritsch and Carlson), so nothing overshoots.
export function curve(rows) {
  const n = rows.length, cols = rows[0].length - 1;
  const m = Array.from({ length: cols }, (_, c) => {
    const d = rows.slice(1).map((r, i) => (r[c + 1] - rows[i][c + 1]) / (r[0] - rows[i][0]));
    return rows.map((_, i) => (i === 0 ? d[0] : i === n - 1 ? d[n - 2] : d[i - 1] * d[i] <= 0 ? 0 : (2 * d[i - 1] * d[i]) / (d[i - 1] + d[i])));
  });
  return (t, c = 0) => {
    let i = 0;
    while (i < n - 2 && t > rows[i + 1][0]) i++;
    const a = rows[i], b = rows[i + 1], h = b[0] - a[0], u = Math.max(0, Math.min(1, (t - a[0]) / h)), u2 = u * u, u3 = u2 * u;
    return a[c + 1] * (2 * u3 - 3 * u2 + 1) + m[c][i] * h * (u3 - 2 * u2 + u) + b[c + 1] * (3 * u2 - 2 * u3) + m[c][i + 1] * h * (u3 - u2);
  };
}

// Half beam at the gunwale as a share of the greatest, and the gunwale's height above the keel for a 32 ft gig.
const PLAN = curve([[0, 0.285], [0.06, 0.45], [0.14, 0.64], [0.25, 0.83], [0.38, 0.965], [0.5, 1], [0.62, 0.975], [0.74, 0.86], [0.84, 0.66], [0.92, 0.39], [0.97, 0.175], [1, 0.03]]);
const SHEER = curve([[0, 1.0], [0.1, 0.89], [0.25, 0.755], [0.4, 0.68], [0.52, 0.66], [0.65, 0.675], [0.8, 0.755], [0.92, 0.88], [1, 0.985]]);
// The two inner control points of each section's Bezier, x as a share of the half beam, y of the depth.
const SECTION = curve([
  [0, 0.05, 0.56, 1.0, 0.55],
  [0.08, 0.12, 0.42, 1.0, 0.47],
  [0.2, 0.32, 0.25, 1.0, 0.42],
  [0.35, 0.5, 0.16, 1.01, 0.41],
  [0.5, 0.57, 0.14, 1.01, 0.41],
  [0.65, 0.5, 0.17, 0.98, 0.43],
  [0.8, 0.36, 0.22, 0.86, 0.48],
  [0.92, 0.28, 0.3, 0.68, 0.6],
  [1, 0.3, 0.33, 0.65, 0.66],
]);

export function gigLines({ length: L, beam: B, draught }) {
  const top = 0.985; // height of the stem head
  // How far the stem and the sternpost stand in from the ends, at a height above the keel.
  const stemIn = (y) => { const f = Math.max(0, 1 - y / 0.42); return 0.13 * (1 - Math.min(1, y / top)) + 0.62 * f ** 2.6; };
  const sternIn = (y) => 0.16 * (1 - Math.min(1, Math.max(0, y)));
  const zStem = (y) => L / 2 - stemIn(y), zStern = (y) => -L / 2 + sternIn(y);
  const half = (t) => (B / 2) * PLAN(t), sheer = (t) => SHEER(t);

  function P(t, s, out = [0, 0, 0]) {
    const b = half(t), h0 = KEEL, H = sheer(t) - h0, r = 1 - s, w = 0.02;
    const a = r * r * r, c = 3 * r * r * s, d = 3 * r * s * s, e = s * s * s;
    const x = a * w + c * Math.max(w, b * SECTION(t, 0)) + d * Math.max(w, b * SECTION(t, 2)) + e * Math.max(w, b);
    const y = h0 + H * (c * SECTION(t, 1) + d * SECTION(t, 3) + e);
    out[0] = x; out[1] = y; out[2] = zStern(y) + (zStem(y) - zStern(y)) * t;
    return out;
  }
  // Unit normal, outward on the +x side.
  function N(t, s, out = [0, 0, 0]) {
    const e = 1e-3, t0 = Math.max(0, t - e), t1 = Math.min(1, t + e), s0 = Math.max(0, s - e), s1 = Math.min(1, s + e);
    const a = P(t1, s), b = P(t0, s), c = P(t, s1), d = P(t, s0);
    const ux = a[0] - b[0], uy = a[1] - b[1], uz = a[2] - b[2], vx = c[0] - d[0], vy = c[1] - d[1], vz = c[2] - d[2];
    const x = vy * uz - vz * uy, y = vz * ux - vx * uz, z = vx * uy - vy * ux, l = Math.hypot(x, y, z) || 1;
    out[0] = x / l; out[1] = y / l; out[2] = z / l;
    return out;
  }
  // The s at which the side reaches height y at t.
  function sAt(t, y) {
    let lo = 0, hi = 1;
    for (let i = 0; i < 22; i++) { const m = (lo + hi) / 2; if (P(t, m)[1] < y) lo = m; else hi = m; }
    return (lo + hi) / 2;
  }
  // t for a distance forward of amidships, near enough at the gunwale.
  const tAt = (z, y = 0.7) => (z - zStern(y)) / (zStem(y) - zStern(y));
  // Half breadth inside the boat at z and height y.
  const halfAt = (z, y) => { const t = Math.max(0, Math.min(1, tAt(z, y))); return P(t, sAt(t, y))[0]; };

  // Cubic metres of hull below a height above the keel.
  function volume(y1) {
    let v = 0; const n = 80, m = 40;
    for (let i = 0; i < n; i++) {
      const t = (i + 0.5) / n;
      for (let j = 0; j < m; j++) {
        const y = KEEL + ((j + 0.5) / m) * (y1 - KEEL);
        v += 2 * P(t, sAt(t, y))[0] * ((y1 - KEEL) / m) * ((zStem(y) - zStern(y)) / n);
      }
    }
    return v;
  }
  return { L, B, draught, P, N, sAt, tAt, halfAt, half, sheer, zStem, zStern, volume };
}

// Where the crew sits: distances forward of amidships. Read off side views of Dolphin and Shah (CPGA_PUDDI_270,
// GIBS95_207), whose perspective leaves about 0.2 m of doubt; a 32 ft gig's, scaled to her length.
export function stations(L) {
  const k = L / 9.754, seats = [], pins = [];
  for (let n = 0; n < 6; n++) { const z = (2.5 - n * 0.865) * k; seats.push(z); pins.push(z - 0.36 * k); }
  return { bowThwart: 3.32 * k, seats, pins, cox: -3.35 * k, side: (n) => (n % 2 ? 1 : -1) }; // odd oars to port (+x)
}

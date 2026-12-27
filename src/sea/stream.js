// The tidal stream among the islands. Offshore the tide is known: it turns clockwise round the compass once a tide, and
// the sea rises and falls. Between the islands the same water has to find its way through, so the flow is solved for:
// depth-averaged, driven by the slope of the sea's surface, held back by the bed, and filling or emptying the flats.
// The bed's drag makes shallow channels turn earlier than the deep water outside, so every quantity is a complex number:
// its size and its place in the tide. Approximations: the drag is taken for a stream of ordinary strength, which keeps
// the equations linear; no eddies behind headlands, no turning of the earth, one tide (the moon's) and not its harmonics.
import { rasterLookup, GROUND_AREA } from './areas.js';

const KNOT = 1852 / 3600, W = (2 * Math.PI) / 12.4206; // the moon's tide, radians an hour
export const STREAM_AREA = { x0: GROUND_AREA.x0, z0: GROUND_AREA.z0, size: GROUND_AREA.size, n: 401 }; // 45 m cells

// The open sea's tide, for a range in metres (5.0 at mean springs, 2.3 at neaps); hours count from high water at St
// Mary's. The stream is an ellipse through the four rates the 1947 Admiralty Sailing Directions give for springs:
// north-east 1.4 knots 1.5 h before high water at Devonport, south-east 0.6, south-west 1.5, north-west 0.7. High water
// at St Mary's is about 50 minutes before Devonport's. Each entry is [cosine part, sine part] of W * hour.
export function openTide(range = 5) {
  const k = (range / 5) * KNOT, a = W * (1.5 - 50 / 60), c = Math.cos(a), s = Math.sin(a), b = (52 * Math.PI) / 180, e = Math.sin(b), n = Math.cos(b);
  const p = [1.45 * k * c, -1.45 * k * s], q = [0.65 * k * s, 0.65 * k * c]; // along north-east, and along south-east
  return { u: [p[0] * e + q[0] * n, p[1] * e + q[1] * n], v: [-p[0] * n + q[0] * e, -p[1] * n + q[1] * e], rise: [0, ((-range / 2) * W) / 3600] };
}
export const tideLevel = (hour, range) => (range / 2) * Math.cos(W * hour);

// heights: the ground on GROUND_AREA. Returns at(hour): the stream then, m/s (+x east, +z south), as two rasters over
// STREAM_AREA. The level is held while the hour runs, so ask for hours near the level's own.
export function solveStream({ heights, level = 0, range = 5, drag = 0.003, typical = 0.7 }) {
  const N = GROUND_AREA.n, { n, size } = STREAM_AREA, r = (N - 1) / (n - 1), half = (r - 1) / 2, c = size / (n - 1), sea = openTide(range);
  const R = (drag * typical * 8) / (3 * Math.PI) / (W / 3600), D = new Float32Array(N * N); // R / depth: drag against inertia
  // Only water joined to the open sea: a pool left by the tide has no stream.
  const queue = new Int32Array(N * N); let head = 0, tail = 0;
  const wetAt = (o) => { if (D[o] === 0 && level - heights[o] > 0.1) { D[o] = level - heights[o]; queue[tail++] = o; } };
  for (let i = 0; i < N; i++) { wetAt(i); wetAt((N - 1) * N + i); wetAt(i * N); wetAt(i * N + N - 1); }
  while (head < tail) { const o = queue[head++], i = o % N; if (i > 0) wetAt(o - 1); if (i < N - 1) wetAt(o + 1); if (o >= N) wetAt(o - N); if (o < N * N - N) wetAt(o + N); }
  // What crosses each cell's side for a unit of slope, from the fine ground so that a channel narrower than a cell still runs.
  const f32 = () => new Float32Array(n * n), K = { x: f32(), xi: f32(), z: f32(), zi: f32() }, wet = f32(), deep = f32();
  const side = (o, step, re, im, at) => {
    let a = 0, b = 0;
    for (let q = 0; q <= r; q++) { const d = D[o + q * step], w = q === 0 || q === r ? 0.5 : 1; if (d === 0) return; a += w / d; b += (w * R) / (d * d); }
    const m = a * a + b * b; re[at] += a / m; im[at] -= b / m; // r lanes of r steps: the r's cancel
  };
  for (let j = 0; j < n; j++) for (let i = 0; i < n; i++) {
    const o = j * n + i, f = j * r * N + i * r;
    for (let q = -half; q <= half; q++) {
      if (i < n - 1 && j * r + q >= 0 && j * r + q < N) side(f + q * N, 1, K.x, K.xi, o);
      if (j < n - 1 && i * r + q >= 0 && i * r + q < N) side(f + q, N, K.z, K.zi, o);
    }
    for (let b = -half; b <= half; b++) for (let a = -half; a <= half; a++) {
      const d = D[Math.min(N - 1, Math.max(0, j * r + b)) * N + Math.min(N - 1, Math.max(0, i * r + a))];
      if (d > 0) wet[o] += 1 / (r * r); deep[o] += d / (r * r);
    }
  }
  // The stream given is what the open sea, about 70 m deep, makes of the slope: the slope itself is a little ahead of it.
  const lead = R / 70, turn = ([a, b]) => [a - b * lead, b + a * lead];
  const [P, Q] = relax(n, K, wet, c, { u: turn(sea.u), v: turn(sea.v), rise: sea.rise });
  // Speeds at the cells' middles: what the two sides carry over the depth between them.
  const cu = f32(), cv = f32(), su = f32(), sv = f32();
  for (let j = 1; j < n - 1; j++) for (let i = 1; i < n - 1; i++) {
    const o = j * n + i, k = 0.5 / c / Math.max(deep[o], 0.5); if (deep[o] < 0.1) continue;
    for (const [A, B, re, im, s] of [[cu, su, K.x, K.xi, 1], [cv, sv, K.z, K.zi, n]]) {
      const p = P[o + s] - P[o], q = Q[o + s] - Q[o], p1 = P[o] - P[o - s], q1 = Q[o] - Q[o - s], l = o - s;
      A[o] = k * (re[o] * p - im[o] * q + re[l] * p1 - im[l] * q1); B[o] = k * (re[o] * q + im[o] * p + re[l] * q1 + im[l] * p1);
    }
  }
  const at = (hour) => {
    const p = Math.cos(W * hour), q = Math.sin(W * hour), u = f32(), v = f32();
    // Over about 3 knots the bed holds a stream back harder than the linear drag does: ease off towards 6. By eye.
    for (let o = 0; o < n * n; o++) { const a = cu[o] * p + su[o] * q, b = cv[o] * p + sv[o] * q, k = 1 / Math.sqrt(1 + (a * a + b * b) / 9); u[o] = a * k; v[o] = b * k; }
    return { u, v };
  };
  for (const [a, s] of [[cu, sea.u[0]], [su, sea.u[1]], [cv, sea.v[0]], [sv, sea.v[1]]]) for (let i = 0; i < n; i++) a[i] = a[(n - 1) * n + i] = a[i * n] = a[i * n + n - 1] = s;
  return { at };
}

// div(K grad phi) = -rise, phi held at the open sea's stream along the edge; coarse grids first, then over-relaxation.
// Cosine and sine parts stand for the real and (negative) imaginary: K's imaginary part has its sign to match.
function relax(n, K, wet, c, sea) {
  const f32 = (k) => new Float32Array(k * k), P = f32(n), Q = f32(n), m = (n - 1) / 2;
  // A cell whose sides are all shut, or that opens only on others like it, has nowhere to fill from.
  const open = new Uint8Array(n * n), list = [], go = (o) => { if (!open[o]) { open[o] = 1; list.push(o); } };
  for (let i = 0; i < n; i++) { go(i); go((n - 1) * n + i); go(i * n); go(i * n + n - 1); }
  while (list.length) { const o = list.pop(), i = o % n; if (i < n - 1 && K.x[o] > 0) go(o + 1); if (i > 0 && K.x[o - 1] > 0) go(o - 1); if (o + n < n * n && K.z[o] > 0) go(o + n); if (o >= n && K.z[o - n] > 0) go(o - n); }
  for (let o = 0; o < n * n; o++) if (!open[o]) wet[o] = K.x[o] = K.z[o] = K.xi[o] = K.zi[o] = 0;
  if (n > 60 && Number.isInteger(m)) {
    const k = m + 1, L = { x: f32(k), xi: f32(k), z: f32(k), zi: f32(k) }, w2 = f32(k), into = (i, j) => i >= 0 && j >= 0 && i < n && j < n;
    const pair = (re, im, a, b, s, A, B, o) => { // two sides in a row
      const x = re[a] + re[b], y = im[a] + im[b], d = x * x + y * y; if (re[a] <= 0 || re[b] <= 0) return;
      const p = re[a] * re[b] - im[a] * im[b], q = re[a] * im[b] + im[a] * re[b]; A[o] += (2 * s * (p * x + q * y)) / d; B[o] += (2 * s * (q * x - p * y)) / d;
    };
    for (let j = 0; j < k; j++) for (let i = 0; i < k; i++) {
      const o = j * k + i, a = i * 2, b = j * 2;
      for (const [q, s] of [[-1, 0.25], [0, 0.5], [1, 0.25]]) {
        if (into(a + 1, b + q) && into(a, b + q)) pair(K.x, K.xi, (b + q) * n + a, (b + q) * n + a + 1, s, L.x, L.xi, o);
        if (into(a + q, b + 1) && into(a + q, b)) pair(K.z, K.zi, b * n + a + q, (b + 1) * n + a + q, s, L.z, L.zi, o);
      }
      for (let q = -1; q < 2; q++) for (let p = -1; p < 2; p++) if (into(a + p, b + q)) w2[o] += (wet[(b + q) * n + a + p] * (2 - Math.abs(p)) * (2 - Math.abs(q))) / 16;
    }
    const F = relax(k, L, w2, c * 2, sea);
    [P, Q].forEach((to, h) => { const f = F[h]; for (let j = 0; j < n; j++) for (let i = 0; i < n; i++) { const a = i >> 1, b = j >> 1, p = i & 1, q = j & 1; to[j * n + i] = (f[b * k + a] + f[b * k + a + p] + f[(b + q) * k + a] + f[(b + q) * k + a + p]) / 4; } });
  }
  const x = (i) => (i - (n - 1) / 2) * c;
  [P, Q].forEach((f, h) => { const U = sea.u[h], V = sea.v[h]; for (let i = 0; i < n; i++) { f[i] = U * x(i) + V * x(0); f[(n - 1) * n + i] = U * x(i) + V * x(n - 1); f[i * n] = U * x(0) + V * x(i); f[i * n + n - 1] = U * x(n - 1) + V * x(i); } });
  // Over-relaxed only as far as a cell's sides are real. In water a few decimetres deep drag makes K nearly all imaginary,
  // and there the full step runs away (it did, at low water). Checked against conjugate gradients from -3 to 2.75 m: 99 %
  // of the sea is within 0.05 knots.
  const over = 2 / (1 + Math.sin(Math.PI / Math.min(n, 130))), S = f32(n), T = f32(n), { x: X, xi: Xi, z: Z, zi: Zi } = K, r0 = sea.rise[0] * c * c, r1 = sea.rise[1] * c * c;
  for (let o = n; o < n * n - n; o++) { const a = X[o] + X[o - 1] + Z[o] + Z[o - n], b = Xi[o] + Xi[o - 1] + Zi[o] + Zi[o - n], d = a * a + b * b; if (a > 0) { const w = 1 + (over - 1) * ((a * a) / d); S[o] = (w * a) / d; T[o] = (-w * b) / d; } }
  for (let it = 0; it < 240; it++) for (let j = 1; j < n - 1; j++) for (let i = 1 + ((j + it) & 1), o = j * n + i; i < n - 1; i += 2, o += 2) {
    const s = S[o], t = T[o]; if (s === 0) continue;
    const p = P[o], q = Q[o], a = X[o], b = X[o - 1], e = Z[o], f = Z[o - n], ai = Xi[o], bi = Xi[o - 1], ei = Zi[o], fi = Zi[o - n];
    const p1 = P[o + 1] - p, p2 = P[o - 1] - p, p3 = P[o + n] - p, p4 = P[o - n] - p, q1 = Q[o + 1] - q, q2 = Q[o - 1] - q, q3 = Q[o + n] - q, q4 = Q[o - n] - q;
    const g = a * p1 + b * p2 + e * p3 + f * p4 - ai * q1 - bi * q2 - ei * q3 - fi * q4 + r0 * wet[o];
    const h = a * q1 + b * q2 + e * q3 + f * q4 + ai * p1 + bi * p2 + ei * p3 + fi * p4 + r1 * wet[o];
    P[o] = p + s * g - t * h; Q[o] = q + s * h + t * g;
  }
  return [P, Q];
}

export const streamLookup = ({ u, v }) => { const a = rasterLookup(u, STREAM_AREA), b = rasterLookup(v, STREAM_AREA); return (x, z) => [a(x, z), b(x, z)]; };

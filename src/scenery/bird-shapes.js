// The birds' bodies, made in code: each of six kinds flying, standing, and (the shag) with its wings hung out to dry, at three levels of detail.
// Numbers and no drawing here; birds.js draws them. Sizes and plumage: docs/birds.md.
//
// A bird faces +z, its left is +x. Lengths are metres. Its origin is the middle of its body; `stand` is how high that is over what it stands on.
// shape(kind, pose, level) gives plain arrays: position, normal, color, young (the same corner on a bird of the year), rig, index.
// rig says what moves a corner (bird-look.js): x the wing it is on, -1 or 1; y how much of it is the hand, beyond the wrist; z how much it goes with the head; w 1 or 2 a leg, 3 the tail.
const { sin, cos, PI, hypot, min, max, abs, round } = Math;
const mix = (a, b, k) => a + (b - a) * k, clamp = (v, a = 0, b = 1) => min(b, max(a, v)), smooth = (v, a, b) => { const k = clamp((v - a) / (b - a)); return k * k * (3 - 2 * k); };
const lin = (h) => [h >> 16, (h >> 8) & 255, h & 255].map((v) => { const c = v / 255; return c <= 0.04045 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4; });
const blend = (a, b, k) => a.map((v, i) => mix(v, b[i], k)), rand = (n) => { const s = sin(n * 91.17 + 2.3) * 43758.5453; return s - Math.floor(s); };
export const FAR = 0, MID = 1, FINE = 2;

const C = Object.fromEntries(Object.entries({
  white: 0xf1f1ee, silver: 0xa4abb2, slate: 0x4f545b, black: 0x232427, ink: 0x17181b, pink: 0xd9a49b, yellow: 0xe3b52c, red: 0xc8321e, lemon: 0xe6d468, brown: 0x6a5a4a, buff: 0xb5a48e, dark: 0x3b3129, under: 0xd5d6d5, dusk: 0x8b8e90,
  orange: 0xe4561c, flesh: 0xdba9a6, bottle: 0x16211d, gloss: 0x1d2c27, umber: 0x4b4035, pale: 0x8d8071, rust: 0x5c4634, chest: 0x2e2825, gape: 0xd8b21e, leg: 0xd9702a, horn: 0x55524a,
}).map(([k, h]) => [k, lin(h)]));

// What each kind is like. long: bill tip to tail tip. span: wing tip to wing tip. chord: the wing's breadth at the body. arm: how far out the wrist is, as a share of the wing. stand: of the body's middle over the feet.
// back, tip: the colours above and of the wing's end. lean: how far up the body points when it stands, in radians.
export const KINDS = {
  herring: { long: 0.6, span: 1.42, chord: 0.155, arm: 0.43, stand: 0.185, girth: 0.063, head: 0.032, bill: [0.056, 0.0105], billc: C.yellow, spot: C.red, leg: C.pink, eye: C.lemon, back: C.silver, tip: C.ink, mirrors: 2, gull: true, lean: 0.12, web: true },
  blackback: { long: 0.71, span: 1.6, chord: 0.185, arm: 0.43, stand: 0.215, girth: 0.077, head: 0.039, bill: [0.066, 0.0145], billc: C.yellow, spot: C.red, leg: C.pink, eye: C.horn, back: C.black, tip: C.ink, mirrors: 2, big: true, gull: true, lean: 0.12, web: true },
  lesser: { long: 0.55, span: 1.35, chord: 0.143, arm: 0.43, stand: 0.18, girth: 0.057, head: 0.0295, bill: [0.052, 0.0095], billc: C.yellow, spot: C.red, leg: C.yellow, eye: C.lemon, back: C.slate, tip: C.ink, mirrors: 1, gull: true, lean: 0.14, web: true },
  oystercatcher: { long: 0.43, span: 0.83, chord: 0.102, arm: 0.4, stand: 0.15, girth: 0.05, head: 0.0245, bill: [0.077, 0.0056], billc: C.orange, leg: C.flesh, eye: C.red, back: C.ink, tip: C.ink, wader: true, lean: 0.1 },
  shag: { long: 0.72, span: 0.98, chord: 0.15, arm: 0.42, stand: 0.2, girth: 0.062, head: 0.0235, bill: [0.058, 0.0062], billc: C.horn, leg: C.ink, eye: [0.02, 0.3, 0.16], back: C.gloss, tip: C.bottle, shag: true, lean: 0.95, web: true },
  turnstone: { long: 0.225, span: 0.53, chord: 0.068, arm: 0.4, stand: 0.072, girth: 0.031, head: 0.0158, bill: [0.022, 0.0036], billc: C.ink, leg: C.leg, eye: C.ink, back: C.rust, tip: C.ink, wader: true, small: true, lean: 0.06 },
};
// Where the joints are: for the shader, and for what is made here. Left side.
export function joints(kind) { const k = KINDS[kind], half = k.span / 2 - k.girth * 0.55; return { shoulder: [k.girth * 0.55, k.girth * 0.42, k.long * 0.1], wrist: [k.girth * 0.55 + half * k.arm, k.girth * 0.42, k.long * 0.1 + half * 0.07], hip: [k.girth * 0.42, -k.girth * 0.55, k.shag ? -k.long * 0.1 : -k.long * 0.015] }; }

class Bag {
  constructor() { this.position = []; this.normal = []; this.color = []; this.young = []; this.rig = []; this.index = []; }

  get n() { return this.position.length / 3; }

  put(p, n, c, y = c, rig = [0, 0, 0, 0]) { const l = hypot(...n) || 1; this.position.push(...p); this.normal.push(n[0] / l, n[1] / l, n[2] / l); this.color.push(...c); this.young.push(...y); this.rig.push(...rig); return this.n - 1; }

  tri(a, b, c) { this.index.push(a, b, c); }

  // A tube through rings { at: [y, z], w, h, tilt }, tilt being the way it runs, up from +z. hue(s, a, i) gives [grown, young] at share s of its rings and angle a (0 on top, PI below). rig(s, i).
  tube(rings, sides, hue, rig = () => [0, 0, 0, 0], x = 0, close = [true, true]) {
    const from = this.n, R = rings.length, pt = (r, a) => { const u = cos(a) * r.h * (cos(a) > 0 ? 1 : r.low ?? 1), c = cos(r.tilt), s = sin(r.tilt); return [x + sin(a) * r.w, r.at[0] + u * c, r.at[1] - u * s]; };
    const P = rings.map((r) => Array.from({ length: sides }, (_, i) => pt(r, (i / sides) * 2 * PI)));
    for (let j = 0; j < R; j++) for (let i = 0; i < sides; i++) {
      const a = P[max(0, j - 1)][i], b = P[min(R - 1, j + 1)][i], c = P[j][(i + sides - 1) % sides], d = P[j][(i + 1) % sides], u = b.map((v, k) => v - a[k]), v = d.map((q, k) => q - c[k]);
      const n = [v[1] * u[2] - v[2] * u[1], v[2] * u[0] - v[0] * u[2], v[0] * u[1] - v[1] * u[0]], out = [P[j][i][0] - x, P[j][i][1] - rings[j].at[0], P[j][i][2] - rings[j].at[1]], s = n[0] * out[0] + n[1] * out[1] + n[2] * out[2] < 0 ? -1 : 1, [g, y] = hue(j / (R - 1), (i / sides) * 2 * PI, j);
      this.put(P[j][i], n.map((q) => q * s), g, y, rig(j / (R - 1), j));
    }
    const face = (a, b, c) => { const [p, q, r] = [a, b, c].map((i) => this.position.slice(i * 3, i * 3 + 3)), m = [0, 1, 2].map((k) => this.normal[a * 3 + k] + this.normal[b * 3 + k] + this.normal[c * 3 + k]), u = q.map((v, k) => v - p[k]), v = r.map((w, k) => w - p[k]); if ((u[1] * v[2] - u[2] * v[1]) * m[0] + (u[2] * v[0] - u[0] * v[2]) * m[1] + (u[0] * v[1] - u[1] * v[0]) * m[2] < 0) this.tri(a, c, b); else this.tri(a, b, c); };
    for (let j = 0; j + 1 < R; j++) for (let i = 0; i < sides; i++) { const k = (i + 1) % sides, a = from + j * sides + i, b = from + j * sides + k, c = a + sides, d = b + sides; face(a, b, d); face(a, d, c); }
    for (const [e, j] of [[0, 0], [1, R - 1]]) if (close[e]) { const r = rings[j], [g, y] = hue(j / (R - 1), 0, j), way = e ? 1 : -1, mid = this.put([x, r.at[0], r.at[1]], [0, sin(r.tilt) * way, cos(r.tilt) * way], g, y, rig(j / (R - 1), j)); for (let i = 0; i < sides; i++) face(mid, from + j * sides + i, from + j * sides + ((i + 1) % sides)); }
  }

  // A feather or a flat piece: a strip from `root` along `way`, `across` its breadth, both unit vectors; `up` is the side seen from above. wide(t) is its half breadth, hue(t, under) its colours at share t; cup: how far its middle stands over its edges. One skin each side.
  blade({ root, way, across, up, long, wide, hue, rig, steps = 4, cup = 0, droop = 0, both = true, half = false }) {
    for (const under of both ? [false, true] : [false]) {
      const s = under ? -1 : 1, rows = [];
      for (let i = 0; i <= steps; i++) {
        const t = i / steps, w = wide(t), [g, y] = hue(t, under), at = (e, lift) => [0, 1, 2].map((k) => root[k] + way[k] * long * t + across[k] * e * w + up[k] * (lift - droop * t * t * long));
        rows.push((half ? [-1, 1] : [-1, 0, 1]).map((e) => this.put(at(e, e ? 0 : cup * w), [0, 1, 2].map((k) => s * (up[k] + across[k] * e * cup * 0.9 + way[k] * droop * 2 * t)), g, y, rig)));
      }
      for (let i = 0; i < steps; i++) for (let e = 0; e + 1 < rows[i].length; e++) {
        const [a, b, c, d] = [rows[i][e], rows[i][e + 1], rows[i + 1][e], rows[i + 1][e + 1]], n = [0, 1, 2].map((k) => (across[(k + 1) % 3] * way[(k + 2) % 3] - across[(k + 2) % 3] * way[(k + 1) % 3])), on = (n[0] * up[0] + n[1] * up[1] + n[2] * up[2]) * s > 0;
        if (on) { this.tri(a, b, d); this.tri(a, d, c); } else { this.tri(a, d, b); this.tri(a, c, d); }
      }
    }
  }

  ball(at, r, hue, rig, sides = 8) { this.tube([-1, -0.72, 0, 0.72, 1].map((t) => ({ at: [at[1], at[2] + t * r], w: max(1e-4, r * Math.sqrt(1 - t * t)), h: max(1e-4, r * Math.sqrt(1 - t * t)), tilt: 0 })), sides, () => [hue, hue], () => rig, at[0], [false, false]); }

  arrays() { return { position: new Float32Array(this.position), normal: new Float32Array(this.normal), color: new Float32Array(this.color), young: new Float32Array(this.young), rig: new Float32Array(this.rig), index: new Uint16Array(this.index) }; }
}

// A smooth line through [s, ...values].
const through = (rows, n, pace = (u) => u) => Array.from({ length: n }, (_, i) => {
  const s = mix(rows[0][0], rows.at(-1)[0], pace(i / (n - 1))); let j = 0; while (j < rows.length - 2 && rows[j + 1][0] < s) j++;
  const [a, b, c, d] = [rows[max(0, j - 1)], rows[j], rows[j + 1], rows[min(rows.length - 1, j + 2)]], t = (s - b[0]) / (c[0] - b[0]);
  return b.map((_, k) => { const m = ((c[k] - a[k]) / (c[0] - a[0] || 1)) * (c[0] - b[0]), q = ((d[k] - b[k]) / (d[0] - b[0] || 1)) * (c[0] - b[0]); return (2 * t ** 3 - 3 * t * t + 1) * b[k] + (t ** 3 - 2 * t * t + t) * m + (-2 * t ** 3 + 3 * t * t) * c[k] + (t ** 3 - t * t) * q; });
});

// The line of the body from the root of the tail to the front of the head: [s, z, y, half width, half height], in shares of its length and girth.
// Lengths along z are from the middle of the body. s above `neck` goes with the head.
function spine(k, standing) {
  const g = k.girth, L = k.long, h = k.head;
  if (k.shag) return standing // a long neck in a soft S over an upright body
    ? [[0, -0.285 * L, -0.27 * L, g * 0.3, g * 0.1], [0.13, -0.2 * L, -0.15 * L, g * 0.78, g * 0.72], [0.3, -0.1 * L, -0.03 * L, g * 1.02, g * 1.0], [0.48, 0.015 * L, 0.105 * L, g * 0.98, g * 0.98], [0.62, 0.08 * L, 0.215 * L, g * 0.52, g * 0.58], [0.73, 0.092 * L, 0.3 * L, g * 0.33, g * 0.38], [0.83, 0.095 * L, 0.375 * L, h * 0.86, h * 0.95], [0.91, 0.118 * L, 0.428 * L, h * 0.98, h * 1.08], [0.965, 0.15 * L, 0.442 * L, h * 0.86, h * 0.86], [1, 0.184 * L, 0.437 * L, h * 0.36, h * 0.36]]
    : [[0, -0.27 * L, 0, g * 0.3, g * 0.26], [0.15, -0.17 * L, 0, g * 0.82, g * 0.76], [0.35, -0.03 * L, -0.002, g * 1.0, g * 0.98], [0.52, 0.09 * L, -0.003, g * 0.86, g * 0.88], [0.66, 0.19 * L, 0.004, g * 0.46, g * 0.5], [0.79, 0.28 * L, 0.016, h * 0.94, h * 1.0], [0.9, 0.35 * L, 0.024, h * 1.0, h * 1.06], [0.97, 0.395 * L, 0.024, h * 0.8, h * 0.78], [1, 0.42 * L, 0.022, h * 0.38, h * 0.38]];
  const b = k.bill[0];
  if (!standing) { const f = 0.55 * L - b - h * 0.3; // flying: drawn out, the head low between the shoulders
    return [[0, -0.235 * L, g * 0.12, g * 0.44, g * 0.07], [0.17, -0.12 * L, 0, g * 0.8, g * 0.72], [0.38, 0.01 * L, -g * 0.06, g * 1.0, g * 1.0], [0.56, 0.12 * L, -g * 0.04, g * 0.92, g * 0.96], [0.72, mix(0.12 * L, f, 0.5), g * 0.08, mix(g, h, 0.6) * 0.92, mix(g, h, 0.55) * 0.92], [0.85, f - h * 0.85, g * 0.18, h * 1.0, h * 1.04], [0.94, f, g * 0.19, h * 0.9, h * 0.94], [1, f + h * 0.55, g * 0.12, h * 0.42, h * 0.46]]; }
  const up = k.wader ? 1.62 : 1.72, f = k.small ? 0.25 : k.wader ? 0.245 : 0.27;
  return [[0, -0.31 * L, -g * 0.1, g * 0.34, g * 0.06], [0.17, -0.185 * L, -g * 0.16, g * 0.72, g * 0.62], [0.37, -0.03 * L, -g * 0.08, g * 1.0, g * 1.0], [0.54, 0.095 * L, g * 0.08, g * 0.97, g * 1.02], [0.68, 0.175 * L, g * 0.66, g * 0.68, g * 0.74], [0.79, 0.205 * L, g * 1.2, mix(h, g, 0.2), mix(h, g, 0.24)], [0.88, (f - 0.05) * L, g * up, h * 1.0, h * 1.06], [0.95, f * L, g * (up + 0.09), h * 0.93, h * 0.9], [1, (f + 0.045) * L, g * (up - 0.02), h * 0.38, h * 0.4]];
}
const ringsOf = (rows, n) => { const r = through(rows, n, (u) => (u < 0.5 ? u * 1.44 : 0.72 + (u - 0.5) * 0.56)); return r.map(([s, z, y, w, h], i) => { const a = r[max(0, i - 1)], b = r[min(n - 1, i + 1)]; return { s, at: [y, z], w: max(w, 1e-4), h: max(h, 1e-4), tilt: Math.atan2(b[2] - a[2], b[1] - a[1]) }; }).map((q, i, all) => (n < 12 || !i || i === n - 1 ? q : { ...q, tilt: [-3, -2, -1, 0, 1, 2, 3].reduce((v, d) => v + all[clamp(i + d, 0, n - 1)].tilt, 0) / 7 })); };

// Streaks and mottles of a young bird, and the soft grain of any.
const mottle = (c, d, n, much = 0.5) => blend(c, d, rand(n) * much);
function plumage(kind, k, standing) { // of the body: (s along it, a round it) to [grown, young]
  return (s, a, j) => {
    const top = cos(a), n = s * 173 + a * 31 + j * 7, grain = 0.97 + 0.06 * rand(n);
    let c, y;
    if (k.gull) {
      const on = smooth(top, 0.12, 0.42) * smooth(s, 0.1, 0.2) * (1 - smooth(s, 0.58, 0.68)); c = blend(C.white, k.back, on);
      y = mottle(blend(C.buff, C.brown, on * 0.8 + 0.1), C.dark, n, 0.55); if (s > 0.72) y = mottle(C.buff, C.white, n, 0.7); if (s < 0.1) y = mottle(C.white, C.brown, n, 0.5);
    } else if (kind === 'oystercatcher') {
      const white = s < 0.62 ? smooth(-top, -0.02, 0.22) : 0, rump = standing ? 0 : (1 - smooth(s, 0.3, 0.44)) * smooth(top, 0.4, 0.75); c = blend(C.ink, C.white, max(white * (1 - smooth(s, 0.5, 0.62)), rump, s < 0.07 ? 0.9 : 0)); y = blend(c, C.brown, 0.12);
    } else if (k.shag) { c = blend(C.bottle, C.gloss, 0.5 + 0.5 * top); y = blend(mottle(C.umber, C.dark, n, 0.4), C.pale, smooth(-top, 0.1, 0.8) * smooth(s, 0.2, 0.5) * 0.7); }
    else { // turnstone, as in winter
      const white = smooth(-top, -0.1, 0.25) * (1 - smooth(s, 0.5, 0.6)), chin = s > 0.72 && s < 0.9 ? smooth(-top, 0.25, 0.7) : 0, rump = standing ? 0 : (1 - smooth(s, 0.24, 0.36)) * smooth(top, 0.3, 0.7); c = blend(mottle(s > 0.5 ? C.chest : C.rust, C.dark, n, 0.6), C.white, max(white, chin * 0.9, rump)); y = c;
    }
    return [c.map((v) => v * grain), y.map((v) => v * grain)];
  };
}

function body(m, kind, standing, level) {
  const k = KINDS[kind], rows = spine(k, standing), n = [8, 15, 34][level], sides = [5, 9, 18][level], R = ringsOf(rows, n), neck = k.shag ? [0.56, 0.84] : [0.6, 0.83], head = (s) => smooth(s, ...neck), hue = plumage(kind, k, standing);
  m.tube(R, sides, hue, (s) => [0, 0, head(s), 0]);
  // The bill: two halves, the upper one hooked on a gull and a shag.
  const e = R.at(-1), [bl, bh] = k.bill, by = e.at[0] - e.h * 0.12, bz = e.at[1] - bl * 0.12, H = [0, 0, 1, 0], dip = k.shag ? 0.02 : k.gull ? -0.1 : -0.06, y = (c) => (k.gull ? C.ink : blend(c, C.horn, 0.25));
  if (level === FAR) m.tube([{ at: [by, bz], w: bh * 0.7, h: bh * 1.1, tilt: 0 }, { at: [by + dip * bl, bz + bl * 1.08], w: bh * 0.2, h: bh * 0.3, tilt: 0 }], 3, () => [k.billc, y(k.billc)], () => H, 0, [false, true]);
  else {
    const q = level === FINE ? 8 : 4, c = level === FINE ? 8 : 6, hook = k.gull ? 1 : k.shag ? 1.1 : 0, line = (t, half) => { const thick = k.gull ? (t < 0.66 ? 1 - 0.12 * t + 0.1 * smooth(t, 0.45, 0.66) : mix(1.02, 0.14, ((t - 0.66) / 0.34) ** 1.5)) : mix(1, k.shag ? 0.5 : 0.42, t) * (t > 0.96 ? 0.6 : 1); return { at: [by + dip * bl * t + half * bh * 0.38 * thick - (half > 0 ? hook * bh * 0.5 * smooth(t, 0.72, 1) ** 1.6 : 0), bz + bl * 1.12 * t * (half > 0 ? 1 : 0.95)], w: bh * 0.62 * mix(1, 0.34, t) , h: bh * 0.52 * thick, tilt: 0 }; };
    for (const half of [1, -1]) m.tube(Array.from({ length: q }, (_, i) => line(i / (q - 1), half)), c, (t) => { const s = half < 0 && k.spot && t > 0.6 && t < 0.86 ? k.spot : k.shag && t < 0.3 ? C.gape : kind === 'oystercatcher' ? blend(k.billc, C.yellow, t * 0.35) : k.billc; return [s, k.gull ? blend(C.horn, C.ink, smooth(t, 0.1, 0.5)) : y(s)]; }, () => H, 0, [false, true]);
    // Eyes, set in the sides of the head, with a dark pupil, a light ring round them on the gulls and the oystercatcher.
    const s = k.shag ? 0.925 : 0.9, at = R.reduce((a, b) => (abs(b.s - s) < abs(a.s - s) ? b : a)), r = k.head * (k.small ? 0.2 : k.gull ? 0.175 : 0.185), ey = at.at[0] + at.h * 0.3, ez = at.at[1] + k.head * (k.shag ? 0.25 : 0.12);
    for (const side of [1, -1]) {
      const x = side * at.w * (level === FINE ? 0.86 : 0.9); m.ball([x, ey, ez], r, k.eye, H, level === FINE ? 10 : 6);
      if (level === FINE) { m.ball([x + side * r * 0.5, ey, ez], r * 0.62, C.ink, H, 8); if (k.gull || kind === 'oystercatcher') for (let i = 0; i < 12; i++) { const a = (i / 12) * 2 * PI, b = ((i + 1) / 12) * 2 * PI, p = (q, o) => m.put([x + side * r * o, ey + sin(q) * r * 1.12, ez + cos(q) * r * 1.12], [side, 0, 0], k.gull ? blend(C.yellow, C.red, 0.55) : C.red, C.dark, H), u = [p(a, 0.05), p(b, 0.05), p(b, 0.5), p(a, 0.5)]; m.tri(u[0], u[1], u[2]); m.tri(u[0], u[2], u[3]); m.tri(u[0], u[2], u[1]); m.tri(u[0], u[3], u[2]); } }
    }
    if (k.shag && level === FINE) for (const side of [1, -1]) m.blade({ root: [side * at.w * 0.9, by - bh * 0.3, bz - 0.004], way: [side * 0.25, -0.1, -0.96], across: [0, 1, 0], up: [side, 0, 0.25], long: k.head * 0.9, wide: (t) => bh * 0.55 * (1 - t), hue: () => [C.gape, blend(C.gape, C.pale, 0.5)], rig: H, steps: 2, both: false });
  }
  return { rows, R };
}

// The tail: a fan of feathers, or on a far bird one piece.
function tail(m, kind, standing, level, R) {
  const k = KINDS[kind], r = R[0], long = k.long * (k.shag ? 0.24 : 0.25), t0 = k.shag && standing ? -0.95 : standing ? -0.09 : 0, root = [0, r.at[0] - sin(t0) * long * 0.24, r.at[1] + cos(t0) * long * 0.24], n = level === FINE ? 12 : level === MID ? 6 : 1, w = k.girth * (k.shag ? 0.62 : 0.66), rig = [0, 0, 0, 3];
  const back = (a) => { const y = sin(t0) * cos(a), z = -cos(t0) * cos(a); return [sin(a), y, z]; }, up = [0, cos(t0), sin(t0)];
  const hue = (t) => {
    if (k.gull) return [C.white, t > 0.6 && t < 0.95 ? C.dark : blend(C.white, C.buff, 0.4)];
    if (k.shag) return [C.bottle, C.dark]; const c = t > 0.42 ? C.ink : C.white; return [c, c];
  };
  const fan = standing ? 0.1 : k.shag ? 0.24 : 0.3;
  if (level === FAR) { const q = w * (standing ? 1 : 1.5); m.blade({ root, way: back(0), across: [1, 0, 0], up, long, wide: (t) => mix(w * 0.6, q, t), hue, rig, steps: 2, half: true }); return; }
  for (let i = 0; i < n; i++) { const u = (i + 0.5) / n * 2 - 1, a = u * fan, lift = (1 - abs(u)) * 0.004 * (k.long / 0.6); m.blade({ root: [root[0] + u * w * 0.45, root[1] + lift, root[2]], way: back(a), across: [cos(a), 0, sin(a)], up, long: long * (k.shag ? 1 - 0.16 * u * u : 1 - 0.03 * u * u), wide: (t) => (w * 2.1 / n) * (t > 0.9 ? 0.72 : 0.7 + 0.3 * t), hue, rig, steps: level === FINE ? 6 : 3, half: level === MID, cup: level === FINE ? 0.12 : 0 }); }
}

// One wing spread, its feathers one by one. All on the left; the right is its mirror. Colours of a feather at share t of it.
function wing(m, kind, level) {
  const k = KINDS[kind], { shoulder: S, wrist: W } = joints(kind), half = k.span / 2 - S[0], chord = k.chord, hand = half - (W[0] - S[0]), sides = [1, -1];
  const arm = C.white, flip = (p, s) => [p[0] * s, p[1], p[2]];
  // Above and below, on the arm and the hand. u: 0 at the body to 1 at the wing's tip, of the flight feathers' roots.
  const upper = (u) => { if (k.gull) return [k.back, mottle(C.brown, C.buff, u * 77, 0.6)]; if (kind === 'turnstone') return [blend(C.rust, C.dark, 0.5), C.dark]; if (k.shag) return [C.gloss, C.umber]; return [C.ink, blend(C.ink, C.brown, 0.3)]; };
  const lower = () => (k.gull ? [k.back === C.silver ? C.white : blend(C.white, C.under, 0.5), blend(C.buff, C.brown, 0.5)] : k.shag ? [C.bottle, C.dark] : [C.white, C.white]);
  // i: the primary's number, 0 the innermost to 9 the outermost; -1 a secondary.
  const quill = (i, u) => (t, under) => {
    if (k.gull) {
      const grey = under ? blend(C.under, k.back === C.silver ? C.white : C.dusk, k.back === C.silver ? 0.35 : 0.75) : k.back, yc = blend(i > 4 ? C.dark : C.brown, C.buff, i < 0 && t < 0.5 ? 0.3 : 0.05), yy = under ? blend(yc, C.buff, 0.4) : yc;
      if (i < 4) return [t > (i < 0 ? 0.84 : 0.9) ? C.white : grey, yy];
      const from = k.back === C.silver ? [0, 0, 0, 0, 0.88, 0.8, 0.72, 0.62, 0.5, 0.42][i] : [0, 0, 0, 0, 0.8, 0.66, 0.5, 0.36, 0.26, 0.2][i];
      if (t > (k.big && i === 9 ? 0.86 : 0.965)) return [C.white, yy]; if (k.mirrors > 9 - i && t > 0.83 && t < 0.93) return [C.white, yy]; return [t > from ? k.tip : k.back === C.silver && i < 7 && t > from - 0.07 ? blend(grey, C.white, 0.5) : grey, yy];
    }
    if (k.shag) { const c = under ? blend(C.dark, C.dusk, 0.12) : blend(C.bottle, C.gloss, t * 0.5); return [c, blend(c, C.umber, 0.6)]; }
    // The waders' white bar: the secondaries nearly all white, less and less of it out along the primaries.
    const end = i < 0 ? (kind === 'oystercatcher' ? 0.93 : 0.62) : mix(0.66, 0.22, i / 9); const c = under ? (t < end + 0.1 ? C.white : C.dusk) : t < end ? C.white : k.tip; return [c, c];
  };
  const edge = (x) => { const q = clamp((x - S[0]) / (W[0] - S[0])), v = clamp((x - W[0]) / hand); return v > 0 ? W[2] - hand * 0.24 * v ** 1.7 : mix(S[2], W[2], smooth(q, 0, 1)); }; // the leading edge
  if (level === FAR) {
    const xs = [S[0] * 0.3, mix(S[0], W[0], 0.6), W[0], W[0] + hand * 0.5, W[0] + hand * 0.8, W[0] + hand], ch = [1, 1, 0.93, 0.62, 0.4, 0.05].map((v) => v * chord);
    for (const s of sides) for (const under of [false, true]) {
      const rows = xs.map((x, i) => { const h = clamp((x - W[0]) / (hand * 0.25)), rig = [s, h, 0, 0], n = [0, under ? -1 : 1, 0], p = i < 3 ? -1 : [4, 7, 9][i - 3], q = quill(p, 0), z = edge(x), top = under ? lower() : upper(0), a = i > 3 && k.gull ? q(0.9 - (i === 4 ? 0.2 : 0), under) : top; return [m.put(flip([x, S[1], z], s), n, ...a, rig), m.put(flip([x, S[1], z - ch[i] * 0.72], s), n, ...(k.wader ? q(0.3, under) : a), rig), m.put(flip([x, S[1], z - ch[i]], s), n, ...q(0.97, under), rig)]; });
      for (let i = 0; i + 1 < rows.length; i++) for (const [e, f] of [[0, 1], [1, 2]]) { const [a, b, c, d] = [rows[i][e], rows[i + 1][e], rows[i][f], rows[i + 1][f]]; if ((s > 0) === !under) { m.tri(a, b, d); m.tri(a, d, c); } else { m.tri(a, d, b); m.tri(a, c, d); } }
    }
    return;
  }
  const fine = level === FINE, P = fine ? 10 : 5, N = fine ? 15 : 5, steps = fine ? 16 : 5, thick = chord * 0.055;
  for (const s of sides) {
    // The arm and hand under their small feathers: a thin rounded sheet, full in front and fine behind.
    const cols = fine ? 14 : 7, rows = fine ? 7 : 4; for (const under of [false, true]) {
      const g = []; for (let i = 0; i <= cols; i++) { const q = i / cols, x = mix(S[0] * 0.25, W[0] + hand * 0.52, q), z = edge(x), v = clamp((x - W[0]) / (hand * 0.52)), c = chord * mix(0.56, 0.16, v ** 1.2), h = clamp((x - W[0] + half * 0.05) / (half * 0.1)), row = [];
        for (let j = 0; j <= rows; j++) { const t = j / rows, y = thick * (1 - v * 0.5) * (Math.sqrt(t) * 2.2 * (1 - t) + 0.16 * (1 - t) * (under ? -1.2 : 1)) * (under ? 0.15 : 1) + (under ? -thick * 0.3 : thick * 0.35), slope = under ? 0.1 : mix(0.9, -0.5, Math.sqrt(t)); let [a, b] = (under ? lower : upper)(q + j * 0.13); if (!under && level === FINE) { const l = 0.94 + 0.12 * rand(i * 3.1 + j * 7.7); a = a.map((e) => e * l); b = mottle(b, C.dark, i * 5.3 + j * 11.1, 0.5); } if (under && kind === 'lesser' && t > 0.6) a = blend(a, C.dusk, 0.3);
          row.push(m.put(flip([x, S[1] + y, z - c * t], s), [0, under ? -1 : 1, slope * (under ? 0.4 : 0.6)], a, b, [s, h, 0, 0])); } g.push(row); }
      for (let i = 0; i < cols; i++) for (let j = 0; j < rows; j++) { const [a, b, c, d] = [g[i][j], g[i + 1][j], g[i][j + 1], g[i + 1][j + 1]]; if ((s > 0) === !under) { m.tri(a, b, d); m.tri(a, d, c); } else { m.tri(a, d, b); m.tri(a, c, d); } }
    }
    const lay = (root, a, long, w, hue, rig, lift, slim, n = steps) => { const way = [sin(a) * s, 0, -cos(a)], across = [cos(a) * s, 0, sin(a)]; m.blade({ root: flip(root, s).map((v, i) => (i === 1 ? v + lift : v)), way, across, up: [0, 1, 0], long, wide: (t) => w * (slim ? mix(1, 0.72, t) : 0.85 + 0.15 * t) * (t > 0.84 ? Math.sqrt(max(0.02, 1 - ((t - 0.84) / 0.165) ** 2)) : 1), hue, rig, steps: n, cup: fine ? 0.16 : 0, half: !fine, droop: 0.03 }); };
    for (let i = 0; i < N; i++) { const q = (i + 0.5) / N, x = mix(S[0] * 0.35, W[0], q), z = edge(x) - chord * 0.3, h = clamp((x - W[0] + half * 0.05) / (half * 0.1)); lay([x, S[1], z], mix(0.02, 0.1, q), chord * mix(0.72, 0.66, q), (W[0] - S[0] * 0.35) / N * 0.78, quill(-1, q), [s, h, 0, 0], thick * (0.2 - 0.02 * (i % 2)), false, 5); }
    const inner = [W[0], edge(W[0]) - chord * 0.97], outer = [W[0] + hand, edge(W[0] + hand)];
    for (let i = 0; i < P; i++) { // their ends lie along one line from the wrist's trailing edge out to the tip
      const q = P === 1 ? 1 : i / (P - 1), num = round(q * 9), x = mix(W[0] + hand * 0.02, W[0] + hand * 0.44, q), z = edge(x) - chord * mix(0.3, 0.02, q), e = q ** 0.9, tx = mix(inner[0] + hand * 0.05, outer[0], e), tz = mix(inner[1], outer[1], e) + chord * (k.gull ? -0.1 : 0.0) * sin(PI * e), a = Math.atan2(tx - x, z - tz);
      lay([x, S[1], z], a, hypot(tx - x, tz - z), chord * mix(0.155, 0.105, q) * (10 / P) * (k.shag ? 0.9 : 1), quill(num, 1), [s, 1, 0, 0], thick * (0.1 + 0.05 * q), true); }
  }
}

// A wing folded along the side, and the ends of its long feathers crossed over the tail.
function folded(m, kind, level, R) {
  const k = KINDS[kind], g = k.girth, L = k.long, far = level === FAR, n = far ? 4 : level === MID ? 7 : 14, sides = far ? 4 : level === MID ? 6 : 10;
  const line = k.shag ? [[0, 0.03 * L, 0.15 * L, 0.3, 0.3], [0.2, -0.035 * L, 0.1 * L, 0.5, 0.95], [0.5, -0.125 * L, 0, 0.5, 1.0], [0.8, -0.215 * L, -0.12 * L, 0.34, 0.66], [1, -0.265 * L, -0.2 * L, 0.1, 0.2]] : [[0, 0.17 * L, g * 0.28, 0.2, 0.3], [0.16, 0.1 * L, g * 0.24, 0.44, 0.82], [0.45, -0.03 * L, g * 0.14, 0.5, 0.86], [0.75, -0.18 * L, g * 0.12, 0.34, 0.48], [1, -0.32 * L, g * 0.08, 0.06, 0.07]];
  const ring = through(line, n);
  for (const s of [1, -1]) {
    const off = (t) => g * mix(0.62, 0.28, smooth(t, 0.35, 1));
    const rr = ring.map(([, z, y, w, h], i) => { const a = ring[max(0, i - 1)], b = ring[min(n - 1, i + 1)]; return { at: [y, z], w: max(1e-4, w * g * 0.98), h: max(1e-4, h * g * 0.86), tilt: Math.atan2(a[2] - b[2], a[1] - b[1]) }; });
    const from = m.n; m.tube(rr, sides, (t, a, j) => {
      const r = 0.95 + 0.1 * rand(j * 3.3 + a * 9), scale = (c) => c.map((v) => v * r);
      if (k.gull) { const w = smooth(t, 0.8, 0.9); return [scale(blend(k.back, C.white, w * (k.back === C.silver ? 0.85 : 0.75) * smooth(cos(a), -0.9, -0.1))), mottle(C.brown, C.buff, j * 7 + a * 13, 0.85)]; }
      if (kind === 'oystercatcher') { const w = t < 0.5 && cos(a) < -0.55 ? 0.7 : 0; return [scale(blend(C.ink, C.white, w)), scale(blend(C.ink, C.brown, 0.3))]; }
      if (k.shag) { const edge = (j + round(a * 3)) % 2 ? 0.25 : 0; return [scale(blend(C.gloss, C.ink, edge)), scale(blend(C.umber, C.pale, edge))]; }
      const c = mottle(C.rust, C.dark, j * 5 + a * 11, 0.9); return [c, c];
    }, () => [0, 0, 0, 0], 0);
    for (let i = from; i < m.n; i++) { const z = m.position[i * 3 + 2], t = clamp((ring[0][1] - z) / (ring[0][1] - ring.at(-1)[1])); m.position[i * 3] += s * off(t); }
    if (level === FINE) for (let row = 0; row < 11; row++) for (let i = 0; i < 9; i++) { // its small feathers, one over the next
      const t = 0.02 + row * 0.08, a = 0.13 + ((i + (row % 2) * 0.5) / 9) * 0.82, j = t * (n - 1), f = min(n - 2, Math.floor(j)), turn = (s > 0 ? a * 0.5 : 1 - a * 0.5) * sides, g0 = Math.floor(turn), last = k.gull && row === 10 && a < 0.75, tone = 0.95 + 0.1 * rand(row * 7.1 + i * 3.3 + s);
      const on = (what, r, q) => { const at = (rr2, c) => { const o = (from + rr2 * sides + (c % sides)) * 3; return [what[o], what[o + 1], what[o + 2]]; }, lo = at(r, g0), hi = at(r, g0 + 1); return lo.map((v, e) => mix(v, hi[e], q)); }, q = turn - g0, A = on(m.position, f, q), B = on(m.position, f + 1, q), at = A.map((v, e) => mix(v, B[e], j - f)), U0 = on(m.normal, f, q).map((v, e) => mix(v, on(m.normal, f + 1, q)[e], j - f)), ul = hypot(...U0), U = U0.map((v) => v / ul);
      const run = B.map((v, e) => v - A[e]), d = run[0] * U[0] + run[1] * U[1] + run[2] * U[2], flat = run.map((v, e) => v - U[e] * d), fl = hypot(...flat), way = flat.map((v, e) => (v / fl) * 0.998 + U[e] * 0.045), across = [way[1] * U[2] - way[2] * U[1], way[2] * U[0] - way[0] * U[2], way[0] * U[1] - way[1] * U[0]], big = L * (k.shag ? 0.085 : 0.115) * mix(0.8, 1.15, sin(t * PI)) * (t > 0.72 ? 0.85 : 1);
      const main = k.gull ? k.back : kind === 'oystercatcher' ? C.ink : k.shag ? C.gloss : C.rust, rim = k.gull ? (last ? C.white : blend(k.back, C.white, k.back === C.silver ? 0.16 : 0.035)) : k.shag ? blend(C.ink, C.bottle, 0.3) : kind === 'turnstone' ? blend(C.rust, C.buff, 0.5) : blend(C.ink, C.brown, 0.15);
      m.blade({ root: at, way, across, up: U, long: big, wide: (q) => big * 0.34 * (q > 0.5 ? Math.sqrt(max(0.02, 1 - ((q - 0.5) / 0.505) ** 2)) : 0.8 + 0.4 * q), steps: 5, cup: 0.14, both: false, rig: [0, 0, 0, 0], hue: (q) => [(q > (last ? 0.55 : 0.78) ? rim : main).map((v) => v * tone), !(k.gull || k.shag) ? (q > 0.78 ? rim : main) : q > 0.8 ? (k.shag ? C.pale : C.buff) : blend(C.dark, C.brown, 0.45)] });
    }
    // the long feathers' ends, one over another
    const c = k.shag ? 2 : far ? 1 : level === MID ? 3 : 5, e = ring[round((n - 1) * 0.72)]; for (let i = 0; i < c; i++) {
      const out = c === 1 ? 1 : i / (c - 1), long = L * (k.shag ? 0.17 : k.small ? 0.2 : mix(0.24, k.gull ? 0.4 : 0.26, out)), slope = k.shag ? -0.9 : 0.02 + 0.05 * out, turn = -s * (0.14 + 0.05 * out);
      m.blade({ root: [s * g * 0.46, e[2] + g * (k.shag ? 0.1 : -0.02 + 0.16 * (1 - out)), e[1]], way: [sin(turn), sin(slope) * cos(turn), -cos(slope) * cos(turn)], across: [0.35 * s, k.shag ? 0.6 : 0.93, k.shag ? -0.5 : 0.1], up: [s * 0.9, k.shag ? 0.3 : 0.42, k.shag ? -0.3 : 0], long, wide: (t) => g * 0.2 * (t < 0.6 ? 1 : max(0.06, 1 - ((t - 0.6) / 0.42) ** 1.7)), steps: far ? 2 : level === MID ? 3 : 7, half: level !== FINE, cup: level === FINE ? 0.15 : 0, rig: [0, 0, 0, 0],
        hue: (t) => (k.gull ? [t > 0.9 && !far ? C.white : t > 0.25 ? k.tip : k.back, C.dark] : k.shag ? [C.bottle, C.dark] : [k.tip, k.tip]) });
    }
  }
}

function legs(m, kind, standing, level, drop) {
  const k = KINDS[kind], { hip: [hx, hy, hz] } = joints(kind), far = level === FAR, t = k.long * (k.small ? 0.011 : k.shag ? 0.0105 : 0.0082), c = k.leg, y = blend(c, C.horn, k.gull ? 0.25 : 0.1), sides = far ? 3 : level === MID ? 4 : 7;
  for (const [s, w] of [[1, 1], [-1, 2]]) {
    const rig = [0, 0, 0, w], foot = -drop, ankle = mix(hy, foot, 0.42), z = hz, back = -k.long * (k.shag ? 0.012 : 0.022), hue = () => [c, y], x = s * hx, feather = plumage(kind, k, standing)(0.35, PI, 1);
    const pts = far ? [[hy, z, t * 1.4], [foot, z, t]] : [[hy + k.girth * 0.2, z, t * 3.6], [mix(hy, ankle, 0.6), z + back * 0.3, t * 2], [ankle, z + back, t * 1.25], [mix(ankle, foot, 0.5), z + back * 0.6, t * 0.85], [foot + t * 1.1, z, t]];
    m.tube(pts.map(([py, pz, r]) => ({ at: [py, pz], w: r, h: r, tilt: -PI / 2 })), sides, (q) => (!far && q < 0.3 ? feather : hue()), () => rig, x, [false, false]); if (far) continue;
    const toe = k.long * (k.shag ? 0.085 : k.small ? 0.095 : k.wader ? 0.085 : 0.08), ys = foot + t * 0.35, ends = [-0.5, 0, 0.5].map((a) => [x + sin(a) * toe * (a ? 0.9 : 1), ys, z + cos(a) * toe * (a ? 0.9 : 1)]);
    for (const e of ends) { const d = [e[0] - x, 0, e[2] - z], l = hypot(...d); m.blade({ root: [x, ys + t * 0.8, z], way: d.map((v) => v / l), across: [d[2] / l, 0, -d[0] / l], up: [0, 1, 0], long: l, wide: (q) => t * mix(1, 0.45, q), hue, rig, steps: level === FINE ? 4 : 1, half: level !== FINE, cup: 0.6, droop: 0 }); }
    if (k.web) for (const i of [0, 1]) { const q = [[x, ys + t * 0.5, z], ends[i], ends[i + 1]], v = q.map((p) => m.put(p, [0, 1, 0], blend(c, C.horn, 0.15), y, rig)), u = q.map((p) => m.put(p, [0, -1, 0], c, y, rig)); m.tri(v[0], v[1], v[2]); m.tri(u[0], u[2], u[1]); }
  }
}

// A shag with its wings held out: half open, hanging, every feather apart.
function drying(m, level, R) {
  const k = KINDS.shag, far = level === FAR, L = k.long, S = [k.girth * 0.62, 0.115 * L, -0.02 * L], out = 0.2 * L, E = [S[0] + out * 0.9, S[1] + 0.045 * L, S[2] - 0.05 * L], H = [E[0] + out * 0.62, E[1] - 0.005 * L, E[2] + 0.06 * L], N = far ? 2 : level === MID ? 6 : 13, P = far ? 2 : level === MID ? 5 : 10;
  const pt = (q) => (q < 0.55 ? S.map((v, i) => mix(v, E[i], q / 0.55)) : E.map((v, i) => mix(v, H[i], (q - 0.55) / 0.45)));
  for (const s of [1, -1]) {
    const flip = (p) => [p[0] * s, p[1], p[2]], rig = [0, 0, 0, 0], row = (q, drop) => { const p = pt(q); return [p[0] + drop * 0.12 * L, p[1] - drop * 0.155 * L * (1 - 0.35 * q), p[2] - drop * 0.06 * L]; };
    const cols = far ? 3 : level === MID ? 6 : 12, rows = far ? 1 : level === MID ? 3 : 6; for (const under of [false, true]) { const g = []; for (let i = 0; i <= cols; i++) { const r = []; for (let j = 0; j <= rows; j++) { const t = j / rows, p = row(i / cols, t); p[2] += (under ? 1 : -1) * 0.008 * L * (1 - t * 0.7); const l = 0.85 + 0.3 * rand(i * 3 + j * 17); r.push(m.put(flip(p), [0, 0.25, under ? 1 : -1], (under ? C.bottle : C.gloss).map((v) => v * l), C.umber.map((v) => v * l), rig)); } g.push(r); } for (let i = 0; i < cols; i++) for (let j = 0; j < rows; j++) { const [a, b, c, d] = [g[i][j], g[i + 1][j], g[i][j + 1], g[i + 1][j + 1]]; if ((s > 0) === under) { m.tri(a, d, b); m.tri(a, c, d); } else { m.tri(a, b, d); m.tri(a, d, c); } } }
    const quill = (p, a, long, w, back) => { const way = [sin(a) * cos(back), -cos(a) * cos(back), -sin(back)], f = [way[0] * s, way[1], way[2]], ac = [cos(a) * s, sin(a), 0]; m.blade({ root: flip(p), way: f, across: ac, up: [0, 0.1, -1], long, wide: (t) => w * (t > 0.85 ? Math.sqrt(max(0.03, 1 - ((t - 0.85) / 0.155) ** 2)) : 0.9), hue: (t, under) => { const c = blend(C.bottle, C.dusk, under ? 0.16 : 0.05 * t); return [c, blend(c, C.umber, 0.6)]; }, rig, steps: far ? 2 : level === MID ? 3 : 7, half: level !== FINE, cup: level === FINE ? 0.14 : 0, droop: 0.05 }); };
    for (let i = 0; i < N; i++) { const q = (i + 0.5) / N * 0.86; quill(row(q, 0.55), mix(-0.12, 0.24, q), 0.2 * L * mix(0.82, 1, q), 0.36 * L / N * 0.55, 0.14); }
    for (let i = 0; i < P; i++) { const q = P === 1 ? 1 : i / (P - 1); quill(row(mix(0.82, 1, q), mix(0.5, 0.05, q)), mix(0.26, 1.12, q), L * mix(0.215, 0.275, sin(q * PI * 0.72)), 0.165 * L / P * mix(1, 0.8, q), 0.1); }
  }
}

const made = new Map();
// pose: 'fly', 'stand' or, the shag only, 'dry'.
export function shape(kind, pose, level) {
  const key = `${kind} ${pose} ${level}`; if (made.has(key)) return made.get(key);
  const m = new Bag(), k = KINDS[kind], standing = pose !== 'fly', { R } = body(m, kind, standing, level); tail(m, kind, standing, level, R);
  if (pose === 'fly') { wing(m, kind, level); if (level !== FAR) legs(m, kind, false, level, k.stand * (k.shag ? 0.7 : 0.97)); } else { if (pose === 'dry') drying(m, level, R); else folded(m, kind, level, R); legs(m, kind, true, level, k.stand); }
  const a = m.arrays(); made.set(key, a); return a;
}

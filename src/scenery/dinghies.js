// The small boats that lie on a beach and on moorings off it: clinker punts and dinghies, grey inflatables, kayaks. Shapes and sizes are
// typical ones, by eye; which lie where comes from photographs. Made in the shared mesh, so they run in the worker too.
import { lin } from './looks.js';
import { LAYER } from './textures.js';

const paint = (hex) => ({ layer: LAYER.render, color: lin(hex) }), WOOD = { layer: LAYER.boards, color: lin(0x9a7a50) }, INSIDE = paint(0xc9c4b4), GREY = paint(0xa5abae), DARK = paint(0x2c3034);
export const HULLS = { white: 0xeeeeea, cream: 0xe6dcc0, blue: 0x3a6ea5, pale: 0x9cc4d4, teal: 0x3f8f92, red: 0xa83228, green: 0x2f6b4a, dark: 0x40342c, yellow: 0xe8b81c, scarlet: 0xc4201c, lime: 0x9ed65a, aqua: 0x2f9fc0, sky: 0x8cc0e4, orange: 0xe8562a, pink: 0xd84a78 };

// kind: 'dinghy', 'covered' (a dinghy under its tarpaulin), 'launch' (longer, with a little cuddy), 'workboat' (with a wheelhouse to stand in), 'rib' or 'kayak'. y is the keel; turn is the way the bow points, from +x towards +z.
export function boat(m, { kind = 'dinghy', x = 0, y = 0, z = 0, long = 3.6, turn = 0, hull = 'white', fine = true, engine = true, heel = 0 }) {
  const c = Math.cos(turn), s = Math.sin(turn), h = Math.sin(heel), P = (u, v, w) => [x + c * u - s * v, y + w + v * h, z + s * u + c * v];
  const face = (points, look) => m.blade(points, up(points), look);
  if (kind === 'kayak') {
    const n = fine ? 8 : 3, L = 3.4, look = paint(HULLS[hull]), at = (i) => { const t = i / n, b = 0.33 * Math.sin(Math.PI * Math.min(0.97, Math.max(0.03, t))) ** 0.6; return [(t - 0.5) * L, b, 0.1 + 0.18 * Math.abs(t - 0.5) ** 2 * 4]; };
    for (let i = 0; i < n; i++) { const [u, b, k] = at(i), [v, d, l] = at(i + 1); for (const q of [1, -1]) { face([P(u, q * b, k + 0.12), P(v, q * d, l + 0.12), P(v, 0, l + 0.2), P(u, 0, k + 0.2)], look); face([P(u, q * b, k + 0.12), P(v, q * d, l + 0.12), P(v, 0, l - 0.1), P(u, 0, k - 0.1)], look); } }
    m.box({ x, z, a: turn, l: 0.75, w: 0.42, y0: y + 0.2, y1: y + 0.31, ...DARK }); return;
  }
  if (kind === 'rib') { // two tubes that meet at the bow, a board across the stern
    const B = long * 0.2, r = long * 0.058, line = [[-0.5, B], [0.12, B], [0.32, B * 0.8], [0.45, B * 0.42], [0.5, 0]], sides = fine ? 8 : 4, tube = hull === 'white' ? GREY : paint(HULLS[hull]);
    for (const q of [1, -1]) for (let i = 1; i < line.length; i++) { const [a, b] = line[i - 1], [d, e] = line[i], lift = (t) => r + 0.02 + Math.max(0, t - 0.1) * long * 0.13; m.bar(P(a * long, q * b, lift(a)), P(d * long, q * e, lift(d)), r, tube, sides); }
    m.blade([P(-0.44 * long, -B, 0.06), P(0.2 * long, -B * 0.9, 0.08), P(0.44 * long, 0, 0.2), P(0.2 * long, B * 0.9, 0.08), P(-0.44 * long, B, 0.06)], [0, 1, 0], paint(0x6d7275));
    const [bx, , bz] = P(-0.42 * long, 0, 0); m.box({ x: bx, z: bz, a: turn, l: 0.05, w: 2 * B, y0: y + 0.02, y1: y + 0.4, ...DARK });
    const [tx, , tz] = P(0.02 * long, 0, 0); m.box({ x: tx, z: tz, a: turn, l: 0.22, w: 2 * B, y0: y + 0.28, y1: y + 0.32, ...paint(0xd0d0cc) });
    if (engine) motor(P, m, -0.5 * long, turn);
    return;
  }
  const n = fine ? 10 : 5, launch = kind === 'launch', work = kind === 'workboat', B = long * 0.19, D = 0.52 + (long - 3) * 0.06, look = paint(HULLS[hull]);
  const rib = (i) => { // half a frame, keel to rail: [out, up]; the bow is at i = n
    const t = i / n, b = B * (t < 0.45 ? 0.82 + 0.4 * t : Math.sqrt(Math.max(0, 1 - ((t - 0.45) / 0.55) ** 2.4))), rail = D * (1 + 0.55 * Math.max(0, t - 0.3) ** 1.6 + 0.12 * (1 - t) ** 2), keel = 0.42 * D * Math.max(0, t - 0.72) / 0.28;
    return { u: (t - 0.5) * long + (i === n ? 0 : 0), at: [[0, keel], [b * 0.62, keel + 0.12 * D], [b * 0.93, keel + (rail - keel) * 0.5], [b, rail]] };
  };
  for (let i = 0; i < n; i++) {
    const a = rib(i), b = rib(i + 1);
    for (const q of [1, -1]) {
      for (let k = 0; k < 3; k++) {
        const band = k === 2 && fine ? look : k === 0 ? paint(0x7a3b30) : look, C = (r, j, inn = 0) => P(r.u, q * Math.max(0, r.at[j][0] - inn), r.at[j][1] + (inn && !j ? 0.05 : 0));
        const out = [C(a, k), C(b, k), C(b, k + 1), C(a, k + 1)]; m.blade(out, sideOf(c, s, q, k), band);
        if (fine || k === 2) m.blade([C(a, k, 0.035), C(b, k, 0.035), C(b, k + 1, 0.035), C(a, k + 1, 0.035)], sideOf(c, s, -q * 0.6, 0.2), INSIDE, [0.55, 0.55, 0.95, 0.95].map((v, j) => (k === 2 && j > 1 ? 1 : v * (0.6 + k * 0.2))));
      }
      if (fine) m.bar(P(a.u, q * a.at[3][0], a.at[3][1]), P(b.u, q * b.at[3][0], b.at[3][1]), 0.028, WOOD, 4);
    }
  }
  const stern = rib(0).at; m.blade([...stern.map(([v, w]) => P(-0.5 * long, v, w)), ...stern.slice().reverse().map(([v, w]) => P(-0.5 * long, -v, w))], [-c, 0.1, -s], look);
  const seat = (t, w = 0.24) => { const r = rib(Math.round(t * n)), [sx, , sz] = P((t - 0.5) * long, 0, 0); m.box({ x: sx, z: sz, a: turn, l: w, w: 2 * r.at[2][0] - 0.06, y0: y + D * 0.62, y1: y + D * 0.62 + 0.035, ...WOOD }); };
  for (const t of launch ? [0.12, 0.34] : [0.1, 0.42, 0.7]) seat(t);
  if (launch) { // a deck forward and a cuddy with a dark window
    const f = Math.round(n * 0.62), d = []; for (let i = f; i <= n; i++) d.push(rib(i));
    for (let i = 1; i < d.length; i++) { const a = d[i - 1], b = d[i]; m.blade([P(a.u, -a.at[3][0], a.at[3][1]), P(b.u, -b.at[3][0], b.at[3][1]), P(b.u, b.at[3][0], b.at[3][1]), P(a.u, a.at[3][0], a.at[3][1])], [0, 1, 0], paint(0xdedcd2)); }
    const [kx, , kz] = P(0.16 * long, 0, 0), r = rib(f).at[3]; m.box({ x: kx, z: kz, a: turn, l: long * 0.17, w: r[0] * 1.35, y0: y + D * 0.8, y1: y + D + 0.4, taper: 0.12, ...paint(0xf2f1ec) });
    m.box({ x: kx, z: kz, a: turn, l: long * 0.17 + 0.02, w: r[0] * 1.35 * 0.96, y0: y + D + 0.12, y1: y + D + 0.3, taper: 0.05, ...DARK });
  }
  if (kind === 'covered') for (let i = 0; i < n; i++) { const a = rib(i), b = rib(i + 1), top = (t) => 0.2 * Math.sin(Math.PI * Math.min(1, t + 0.15)); for (const q of [1, -1]) m.blade([P(a.u, q * (a.at[3][0] + 0.03), a.at[3][1]), P(b.u, q * (b.at[3][0] + 0.03), b.at[3][1]), P(b.u, 0, b.at[3][1] + top((i + 1) / n)), P(a.u, 0, a.at[3][1] + top(i / n))], [-s * q * 0.4, 0.9, c * q * 0.4], look); }
  if (work) { // a white wheelhouse forward of the middle, glass on every side, a short mast on its roof
    const [hx, , hz] = P(0.1 * long, 0, 0), l = long * 0.24, w = 2 * B * 0.62, W = paint(0xf2f1ec); m.box({ x: hx, z: hz, a: turn, l, w, y0: y + D * 0.5, y1: y + D + 1.15, taper: 0.05, ...W });
    m.box({ x: hx, z: hz, a: turn, l: l + 0.02, w: w * 0.8, y0: y + D + 0.5, y1: y + D + 0.98, ...DARK }); m.box({ x: hx, z: hz, a: turn, l: l * 0.75, w: w + 0.02, y0: y + D + 0.5, y1: y + D + 0.98, ...DARK }); m.box({ x: hx, z: hz, a: turn, l: l + 0.25, w: w + 0.16, y0: y + D + 1.15, y1: y + D + 1.21, ...W });
    m.bar([hx, y + D + 1.2, hz], [hx, y + D + 2.2, hz], 0.03, W, 5);
  }
  if (engine) motor(P, m, -0.5 * long, turn);
}

const sideOf = (c, s, q, k) => { const y = [-0.6, 0.05, 0.25][k] ?? 0.4; return [-s * q, y, c * q]; };
const up = (p) => { const a = p[1].map((v, i) => v - p[0][i]), b = p[2].map((v, i) => v - p[0][i]), n = [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]], l = (Math.hypot(...n) || 1) * (n[1] < 0 ? -1 : 1); return n.map((v) => v / l); };

function motor(P, m, u, turn) {
  const [x, y, z] = P(u - 0.12, 0, 0);
  m.box({ x, z, a: turn, l: 0.34, w: 0.24, y0: y + 0.62, y1: y + 0.95, taper: 0.2, ...DARK }); m.bar([x, y + 0.65, z], [x, y - 0.02, z], 0.05, DARK, 5);
}

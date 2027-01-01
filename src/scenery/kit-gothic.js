// Pointed openings for churches and chapels: the cut in the wall, the ring of stones round it, a wooden or stone frame whose bars cross in its head, and round vents in a gable. First made for St Mary's Methodist Church (P1569, P304).
// A pointed opening is { c, w, y0, spring, rise }: its middle, half its width, its foot, where its two arcs begin and how far they rise. All sizes are metres, in a Frame: u along the wall, o out of it, y up. No three.js.
import { blunt, hewn } from './hewn.js';
import { HALL, block, chance } from './kit.js';
import { lin } from './looks.js';
import { LAYER } from './textures.js';

const radius = ({ w, rise }) => (w * w + rise * rise) / (2 * w);
// The outline of its head, left foot over the tip to the right foot, `grow` outside it; n pieces to a side.
export function head(a, n = 7, grow = 0) { const R = radius(a), d = R - a.w, r = R + grow, T = Math.acos(d / r), side = Array.from({ length: n + 1 }, (_, i) => [r * Math.cos((T * i) / n) - d, a.spring + r * Math.sin((T * i) / n)]); return [...side.map(([x, y]) => [a.c - x, y]), ...side.slice(0, -1).reverse().map(([x, y]) => [a.c + x, y])]; }
// The holes to cut in a wall for it: one tall, then narrower ones up the head. The ring of stones covers their corners.
export function pointedHoles(a, steps = 5) {
  const R = radius(a), d = R - a.w, bare = { style: null, sill: false, deep: 0.02 }, out = [{ u0: a.c - a.w, u1: a.c + a.w, y0: a.y0, y1: a.spring, ...bare }];
  for (let i = 0; i < steps; i++) { const y = a.spring + (a.rise * i) / steps, x = Math.sqrt(R * R - (y - a.spring) ** 2) - d; out.push({ u0: a.c - x, u1: a.c + x, y0: y, y1: a.spring + (a.rise * (i + 1)) / steps, ...bare }); }
  return out;
}
const band = (m, f, A, B, o, look) => { for (let i = 1; i < A.length; i++) m.flat(f, [[A[i - 1][0], o, A[i - 1][1]], [A[i][0], o, A[i][1]], [B[i][0], o, B[i][1]], [B[i - 1][0], o, B[i - 1][1]]], [0, 1, 0], look); };
const inner = (m, f, a, A, o0, o1, look) => { for (let i = 1; i < A.length; i++) { const [p, q] = [A[i - 1], A[i]], x = (p[0] + q[0]) / 2 - a.c; m.flat(f, [[...[p[0], o1], p[1]], [q[0], o1, q[1]], [q[0], o0, q[1]], [p[0], o0, p[1]]], [-Math.sign(x), 0, -0.3], look); } };
const shade = (look, k) => ({ ...look, color: look.color.map((v) => Math.min(255, v * k)) });

// Rough stones round the head, two of them meeting at the tip, and the sides of the opening. wide: how deep the ring is; out: how far its stones stand out; tones: looks; jambs: bigger blocks beside the straight part, long and short by turns.
export function pointedStones(m, f, a, { n = 5, wide = 0.38, out = 0.07, deep = 0.16, tones, mortar, seed = 1, jambs = [0.18, 0.4], high = 0.34, foot = a.y0 }) {
  const near = m.level > 2, fine = near ? 2 : 1, N = n * fine, A = head(a, N), B = head(a, N, wide); if (m.level < 2) return;
  for (let i = 0; i < 2 * n; i++) {
    const look = shade(tones[Math.floor(chance(i * 2.7 + seed) * tones.length)], 0.86 + 0.26 * chance(i * 5.1 + seed)), g = wide * (0.86 + 0.22 * chance(i * 3.3 + seed)), C = head(a, N, g), e = near ? 0.05 : 0, o = out * (0.8 + 0.5 * chance(i + seed)), cut = (L, k) => { const t = i * fine + k * fine, p = Math.min(L.length - 1, Math.floor(t)), q = Math.min(L.length - 1, p + 1), s = t - p; return [L[p][0] + (L[q][0] - L[p][0]) * s, L[p][1] + (L[q][1] - L[p][1]) * s]; };
    if (near) { const ks = [e / 2, 0.5, 1 - e / 2], P = ks.map((k) => cut(A, k)), Q = ks.map((k) => cut(C, k)); hewn(m, f, [...P, ...Q.reverse()], look, { seed: seed * 7 + i, out: o, pale: 0.07, grow: 0 }); for (let j = 1; j < 3; j++) m.flat(f, [[P[j - 1][0], 0.01, P[j - 1][1]], [P[j][0], 0.01, P[j][1]], [P[j][0], -deep, P[j][1]], [P[j - 1][0], -deep, P[j - 1][1]]], [-Math.sign((P[j][0] + P[j - 1][0]) / 2 - a.c), 0, -0.5], look); continue; }
    const ks = [0, 1], P = ks.map((k) => cut(A, k)), Q = ks.map((k) => cut(C, k)); band(m, f, P, Q, o, look);
    for (const [L, s] of [[P, -1], [Q, 1]]) for (let j = 1; j < L.length; j++) { const x = (L[j][0] + L[j - 1][0]) / 2 - a.c; m.flat(f, [[L[j - 1][0], o, L[j - 1][1]], [L[j][0], o, L[j][1]], [L[j][0], s > 0 ? 0 : -deep, L[j][1]], [L[j - 1][0], s > 0 ? 0 : -deep, L[j - 1][1]]], [s * Math.sign(x), 0, s * 0.5], look); }
  }
  if (near) { band(m, f, A, B, 0.013, mortar); inner(m, f, a, head(a, N, 0.003), -deep, 0.01, mortar); }
  for (const s of [-1, 1]) { const u = a.c + s * a.w; m.flat(f, [[u, 0.01, a.y0], [u, -deep, a.y0], [u, -deep, a.spring], [u, 0.01, a.spring]], [-s, 0, 0], near ? mortar : tones[0]);
    for (let y = foot, i = 0; jambs && y < a.spring - 0.08; i++) { const h = Math.min(high * (0.85 + 0.3 * chance(i * 3.1 + seed + s)), a.spring - y), w = jambs[(i + (s > 0 ? 1 : 0)) % 2] * (0.85 + 0.3 * chance(i * 7 + seed + s)), look = shade(tones[Math.floor(chance(i * 4.3 + seed + s) * tones.length)], 0.86 + 0.26 * chance(i + seed * 3)); const l = Math.min(u, u + s * w), r = Math.max(u, u + s * w); if (near) { hewn(m, f, blunt(l, r, y + 0.006, y + h - 0.006, i * 3 + seed + s), look, { seed: i * 5 + seed * 3 + s, out: out * (0.8 + 0.5 * chance(i * 9 + seed)), pale: 0.07, grow: 0 }); m.flat(f, [[u, 0.005, y + 0.006], [u, -deep, y + 0.006], [u, -deep, y + h - 0.006], [u, 0.005, y + h - 0.006]], [-s, 0, 0], look); } else block(m, f, l, r, -deep, out, y + 0.006, y + h - 0.006, look); y += h; } }
}

// Glass and painted bars. lights: how many side by side; their bars run on up as arcs that cross in the head. rows: panes up the straight part; cols: panes across each light; transom: a thicker bar where the head begins; leaded: small diamonds of glass `leaded` wide.
export function pointedWindow(m, f, a, { lights = 2, rows = 4, cols = 1, transom = true, leaded = 0, paint, deep = 0.14, p = 0.07, bar = 0.045, glass = null, seed = HALL }) {
  const near = m.level > 2, far = m.level < 2, n = near ? 9 : far ? 3 : 5, o = far ? 0.02 : -deep + 0.012, F = far ? 0.03 : -deep + 0.07, out = head(a, n), full = [[a.c - a.w, a.y0], ...out, [a.c + a.w, a.y0]], W = 2 * a.w, H = a.spring + a.rise - a.y0;
  // told to be under 0.7 m wide, a pane has no curtains (material.js)
  const pane = glass ?? { layer: LAYER.render, color: lin(0xffffff), open: 7, seed, face: [Math.min(W, 0.69), H], of: [a.c - a.w, a.y0], uv: (q) => [(q[0] - f.x) * f.t[0] + (q[2] - f.z) * f.t[1] - a.c + a.w, q[1] - a.y0] };
  m.flat(f, full.map(([u, y]) => [u, o, y]), [0, 1, 0], pane);
  const B = head(a, n, -p); band(m, f, out, B, F, paint); if (!far) inner(m, f, a, B, o, F, paint);
  const post = (u0, u1, y0, y1, d = F) => (far ? m.flat(f, [[u0, d, y0], [u1, d, y0], [u1, d, y1], [u0, d, y1]], [0, 1, 0], paint) : m.box(f, u0, u1, o, d, y0, y1, paint, { under: true }));
  post(a.c - a.w, a.c - a.w + p, a.y0, a.spring); post(a.c + a.w - p, a.c + a.w, a.y0, a.spring); post(a.c - a.w, a.c + a.w, a.y0, a.y0 + p * 1.15);
  const R = radius(a), mid = (i) => a.c - a.w + (W * i) / lights; if (transom) post(a.c - a.w + p, a.c + a.w - p, a.spring - bar * 0.8, a.spring + bar * 0.8);
  for (let i = 1; i < lights; i++) {
    const x = mid(i); post(x - bar / 2, x + bar / 2, a.y0 + p, a.spring); if (m.level < 1) continue;
    for (const s of [1, -1]) { // s 1: the arc that leans to the right, until it meets the head's own
      const T = Math.acos((R - (a.w - s * (x - a.c)) / 2) / R), k = far ? 2 : n, at = (r) => Array.from({ length: k + 1 }, (_, j) => { const t = (T * j) / k; return [x + s * (R - r * Math.cos(t)), a.spring + r * Math.sin(t)]; }), P = at(R + bar / 2), Q = at(R - bar / 2); band(m, f, P, Q, F - 0.006, paint);
      if (near) for (const [L, w] of [[P, -1], [Q, 1]]) for (let j = 1; j < L.length; j++) m.flat(f, [[L[j - 1][0], F - 0.006, L[j - 1][1]], [L[j][0], F - 0.006, L[j][1]], [L[j][0], o, L[j][1]], [L[j - 1][0], o, L[j - 1][1]]], [s * w, 0, -w * 0.4], paint);
    }
  }
  if (!far && rows > 1) for (let i = 1; i < rows; i++) { const y = a.y0 + p + ((a.spring - a.y0 - p) * i) / rows; post(a.c - a.w + p, a.c + a.w - p, y - 0.013, y + 0.013, F - 0.02); }
  if (!far && cols > 1) for (let i = 0; i < lights; i++) for (let j = 1; j < cols; j++) { const x = mid(i) + ((W / lights) * j) / cols; post(x - 0.012, x + 0.012, a.y0 + p, a.spring, F - 0.02); }
  if (near && leaded) { // lead between small diamonds of glass
    const d = R - a.w, top = (x) => a.spring + Math.sqrt(Math.max(0, R * R - (Math.abs(x - a.c) + d) ** 2)), lead = { layer: LAYER.render, color: lin(0x5c636b) }, g = o + 0.006, l = a.c - a.w, r = a.c + a.w, k = 1.5;
    for (const s of [1, -1]) for (let y = a.y0 - W * k; y < a.y0 + H + W * k; y += leaded * k) { const pts = []; for (let j = 0; j <= 24; j++) { const x = l + (W * j) / 24, v = y + s * k * (x - a.c); if (v > a.y0 + 0.03 && v < top(x) - 0.02) pts.push([x, v]); } if (pts.length < 2) continue; const [p0, p1] = [pts[0], pts.at(-1)]; m.flat(f, [[p0[0], g, p0[1] - 0.007], [p1[0], g, p1[1] - 0.007], [p1[0], g, p1[1] + 0.007], [p0[0], g, p0[1] + 0.007]], [0, 1, 0], lead); }
  }
}

// A round vent high in a gable: rough stones about it, a painted rim and sloping boards. r: the rim's outer half width; wide: the ring of stones. Cut its hole with `roundHoles`.
const ROUND = [[0.34, 1], [0.64, 0.94], [0.86, 0.77], [1, 0.51]];
export const roundHoles = (c, y, r) => { const bare = { style: null, sill: false, deep: 0.02 }, out = []; let from = 0; for (const [t, w] of ROUND) { for (const s of from ? [1, -1] : [1]) out.push({ u0: c - w * r, u1: c + w * r, y0: y + (from ? (s > 0 ? from : -t) : -t) * r, y1: y + (s > 0 ? t : -from) * r, ...bare }); from = t; } return out; };
export function roundVent(m, f, { c, y, r, wide = 0.3, stones = 20, boards = 8, paint, tones, mortar, seed = 1, slats = paint }) {
  const near = m.level > 2, at = (t, R, o) => [c + R * Math.cos(t), o, y + R * Math.sin(t)], ring = (R, o, n) => Array.from({ length: n }, (_, i) => at((i / n) * 2 * Math.PI, R, o)), dark = { layer: LAYER.render, color: lin(0x1b1c1c) };
  if (m.level < 2) { m.flat(f, ring(r, 0.015, 8), [0, 1, 0], paint); return; }
  const n = near ? stones * 2 : stones; for (let i = 0; i < n; i++) {
    const a = (i / n) * 2 * Math.PI, b = ((i + 1) / n) * 2 * Math.PI, k = Math.floor(i / (near ? 2 : 1)), look = shade(tones[Math.floor(chance(k * 3.7 + seed) * tones.length)], 0.85 + 0.28 * chance(k + seed)), e = near ? 0.012 : 0, p = near && i % 2 === 0 ? a + e : a, q = near && i % 2 ? b - e : b, o = 0.025 + 0.018 * chance(k * 9 + seed), mid = (a + b) / 2;
    m.flat(f, [at(p, r, o), at(q, r, o), at(q, r + wide, o), at(p, r + wide, o)], [0, 1, 0], look); if (!near) continue;
    m.flat(f, [at(p, r + wide, o), at(q, r + wide, o), at(q, r + wide, 0), at(p, r + wide, 0)], [Math.cos(mid), 0, Math.sin(mid)], look); m.flat(f, [at(a, r, 0.014), at(b, r, 0.014), at(b, r + wide, 0.014), at(a, r + wide, 0.014)], [0, 1, 0], mortar); m.flat(f, [at(p, r, o), at(q, r, o), at(q, r, -0.14), at(p, r, -0.14)], [-Math.cos(mid), 0, -Math.sin(mid)], look);
    m.flat(f, [at(a, r - 0.05, -0.05), at(b, r - 0.05, -0.05), at(b, r, -0.05), at(a, r, -0.05)], [0, 1, 0], paint); m.flat(f, [at(a, r - 0.05, -0.05), at(b, r - 0.05, -0.05), at(b, r - 0.05, -0.13), at(a, r - 0.05, -0.13)], [-Math.cos(mid), 0, -Math.sin(mid)], paint);
  }
  m.flat(f, ring(r, -0.14, near ? 24 : 12), [0, 1, 0], near ? dark : paint); const R = r - (near ? 0.045 : 0), N = near ? boards : 4;
  for (let i = 0; i < N; i++) { const h = y - R + (2 * R * (i + 0.15)) / N, t = (2 * R * 0.62) / N, d = Math.sqrt(Math.max(0, R * R - Math.max(Math.abs(h - y), Math.abs(h + t - y)) ** 2)); if (d < 0.05) continue; if (near) m.flat(f, [[c - d, -0.06, h], [c + d, -0.06, h], [c + d, -0.1, h + t * 1.4], [c - d, -0.1, h + t * 1.4]], [0, 1, 0.6], slats); else m.flat(f, [[c - d, -0.13, h + t], [c + d, -0.13, h + t], [c + d, -0.13, h + t * 1.5], [c - d, -0.13, h + t * 1.5]], [0, 1, 0], dark); }
}

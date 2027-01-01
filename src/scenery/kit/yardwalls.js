// Walls, boulders and fences of gardens and yards, along a line of places.
import { boulderWall } from '../drywall.js';
import { block, chance, timber } from '../kit.js';
import { Frame, lin, LOOK } from '../parts.js';
import { granite, POINTING as JOINTS } from '../recipes.js';
import { LAYER } from '../textures.js';
import { between, of, xz } from './basics.js';
import { GREY_LOOSE, GREY_RUBBLE, OLD_RUBBLE } from './walls.js';

const CUT = [0x918c80, 0x868175, 0x9a9588, 0x8a8578].map((c) => of('concrete', c));
// A mortared wall along [u, o] points, a row of rough stones laid along its top. foot, top: [height, height] at its ends.
export function lineWall(m, f, line, { foot, top, wide = 0.45, seed = 1, how = OLD_RUBBLE, cap = CUT, sides = [1, -1] }) { // a mortared wall along [u, o] points, a row of rough stones laid along its top. foot, top: heights at its ends
  const P = line.map(([u, o]) => xz(f, u, o)), L = P.slice(1).map((p, i) => Math.hypot(p[0] - P[i][0], p[1] - P[i][1])), all = L.reduce((a, b) => a + b, 0), high = (d) => top[0] + ((top[1] - top[0]) * d) / all; let gone = 0;
  P.slice(1).forEach((p, i) => {
    const q = P[i], l = L[i], g = new Frame(q[0], q[1], p[0] - q[0], p[1] - q[1]), h = wide / 2, a = high(gone) - 0.12, b = high(gone + l) - 0.12, r = g.back(l, 0);
    for (const s of sides) { const k = s > 0 ? g : r, [c, d] = s > 0 ? [a, b] : [b, a]; granite(m, k, { u0: -0.02, u1: l + 0.02, o: h, y0: foot, top: [[-0.02, c], [l + 0.02, d]] }, 'coursed', { ...how, seed: seed + i * 2 + s }); }
    m.flat(g, [[0, -h, a], [l, -h, b], [l, h, b], [0, h, a]], [0, 0, 1], cap[1]); for (const [u, s] of [[0, -1], [l, 1]]) m.flat(g, [[u, -h, foot], [u, h, foot], [u, h, s < 0 ? a : b], [u, -h, s < 0 ? a : b]], [s, 0, 0], how.look);
    if (m.level > 1) for (let u = 0, j = 0; u < l - 0.05; j++) { const w = Math.min(l - u, 0.35 + 0.45 * chance(seed + j * 3.3 + i)), y = a + ((b - a) * u) / l; block(m, g, u + 0.006, u + w - 0.006, -h - 0.03, h + 0.03 + 0.02 * chance(j), y - 0.02, y + 0.1 + 0.05 * chance(j * 2.1 + seed), cap[j % cap.length], { back: true, c: 0.03 }); u += w; }
    gone += l;
  });
}

const CEMENT = of('concrete', 0xb1a78f);
const STONE = [0xb0a698, 0xa09586, 0xbdb3a5, 0x92887b, 0xa8987f].map((h) => of('concrete', h));
const CORE = of('rubble', 0x8c8274);
// Field stones laid dry along a line of [u, o, foot, top], shown on the side `side`; behind them a low core.
export function dryWall(m, f, line, side, seed, size = 0.4) {
  for (let i = 1; i < line.length; i++) { const [a, p, y0, y1] = line[i - 1], [b, q, , h] = line[i], A = f.at(a, p, 0), B = f.at(b, q, 0), g = new Frame(A[0], A[2], B[0] - A[0], B[2] - A[2]), L = Math.hypot(B[0] - A[0], B[2] - A[2]); m.box(g, 0, L, -0.2, 0.2, y0 - 0.5, Math.min(y1, h) - 0.08, CORE, { back: true }); }
  boulderWall(m, f, line, { looks: STONE, side, wide: 0.55, size, seed });
}

const POINTING = JOINTS.tan;
const WALLSTONE = [0x8a7c69, 0x7b6e5c, 0x988a75, 0x6d6151, 0x85796c].map((h) => of('concrete', h));
// A low wall of field stones along a line of [u, o], both faces.
export function fieldWall(m, f, line, foot, top, seed, wide = 0.34) {
  for (let i = 1; i < line.length; i++) { const [a, p] = line[i - 1], [b, q] = line[i], A = f.at(a, p, 0), B = f.at(b, q, 0), l = Math.hypot(b - a, q - p), g = new Frame(A[0], A[2], B[0] - A[0], B[2] - A[2]); m.box(g, -0.1, l + 0.1, -wide / 2, wide / 2, foot, top - 0.05, m.level > 2 ? POINTING : WALLSTONE[0], { back: true }); }
  if (m.level > 1) for (const side of [1, -1]) boulderWall(m, f, line.map(([u, o]) => [u, o, foot, top]), { looks: WALLSTONE, side, wide, size: 0.26, seed: seed + side });
}

// Boulders laid dry along places [u, o, top], from `foot` up to `top` where none is said.
export const boulderLine = (m, f, line, foot, top, how) => boulderWall(m, f, line.map(([u, o, t]) => [u, o, foot, t ?? top]), { looks: GREY_LOOSE, side: 1, wide: 0.5, size: 0.42, ...how });

// The core of a dry wall and the edge of the bed it holds.
export const wallCore = (m, f, line, foot, top) => { for (let i = 1; i < line.length; i++) { const A = f.at(line[i - 1][0], line[i - 1][1], 0), B = f.at(line[i][0], line[i][1], 0), g = new Frame(A[0], A[2], B[0] - A[0], B[2] - A[2]), t = Math.min(line[i - 1][2] ?? top, line[i][2] ?? top); m.box(g, 0, Math.hypot(B[0] - A[0], B[2] - A[2]), -0.1, 0.1, foot, t - 0.06, GREY_RUBBLE.look, { back: true }); } };

// A free wall with a rough coping between two places [x, z], from height y1 to y2.
export function freeWall(m, a, b, y0, y1, wide, look, y2 = y1) { // a free wall with a rough coping, from height y1 to y2
  const { f, long } = between(a, b), w = wide / 2;
  for (const s of [1, -1]) m.flat(f, [[0, s * w, y0], [long, s * w, y0], [long, s * w, y2], [0, s * w, y1]], [0, s, 0], look);
  for (const s of [1, -1]) m.flat(f, [[0, s * (w + 0.05), y1 - 0.02], [long, s * (w + 0.05), y2 - 0.02], [long, s * (w + 0.05), y2 + 0.1], [0, s * (w + 0.05), y1 + 0.1]], [0, s, 0], LOOK.coping);
  m.flat(f, [[0, -w - 0.05, y1 + 0.1], [long, -w - 0.05, y2 + 0.1], [long, w + 0.05, y2 + 0.1], [0, w + 0.05, y1 + 0.1]], [0, 0, 1], LOOK.coping);
  for (const [u, y, s] of [[0, y1, -1], [long, y2, 1]]) m.flat(f, [[u, -w, y0], [u, w, y0], [u, w, y + 0.1], [u, -w, y + 0.1]], [s, 0, 0], look);
  return { f, long };
}

// A block of granite as it was split: a ball cut by some eight planes, so that it has faces and worn corners. r: half its width; it goes down into the ground below its top.
const SPLIT = [0xb8a17e, 0xa99270, 0xc3ae8c, 0x9f8a69, 0xb39a78, 0xada189].map(lin);
// A block of granite as it was split: a ball cut by some eight planes, so that it has faces and worn corners. r: half its width; it goes down into the ground below its `top`; n its luck.
export function crag(m, [x, , z], r, top, n, tones = SPLIT) {
  const R = (i) => chance(n * 7.13 + i * 3.77), near = m.level > 2, A = near ? 14 : m.level > 1 ? 7 : 5, B = near ? 8 : m.level > 1 ? 3 : 2, turn = R(1) * 6.28, high = r * (0.72 + 0.3 * R(2)), y = top - high, tone = tones[Math.floor(R(3) * tones.length)];
  const cuts = [[0, 1, 0.92], [Math.PI, 1, 0.92], [Math.PI / 2, 1, 0.75], [-Math.PI / 2, 1, 0.78]].map(([a, , d], i) => { const t = a + turn + (R(i + 10) - 0.5) * 1.1, e = (R(i + 20) - 0.3) * 0.8; return [Math.cos(t) * Math.cos(e), Math.sin(e), Math.sin(t) * Math.cos(e), d * (0.9 + 0.2 * R(i + 30))]; });
  cuts.push([0.22 * (R(40) - 0.5), 1, 0.22 * (R(41) - 0.5), 0.9]); for (let i = 0; i < 4; i++) { const t = R(50 + i) * 6.28; cuts.push([Math.cos(t) * 0.75, 0.66, Math.sin(t) * 0.75, 0.98 + 0.14 * R(60 + i)]); }
  const at = (i, j) => { const a = ((i % A) / A) * 6.2832, e = -0.7 + (2.27 * j) / B, d = [Math.cos(a) * Math.cos(e), Math.sin(e), Math.sin(a) * Math.cos(e)]; let sum = 1; for (const c of cuts) { const k = (d[0] * c[0] + d[1] * c[1] + d[2] * c[2]) / c[3]; if (k > 0) sum += k ** 40; } const q = (1.02 / sum ** (1 / 40)) * (1 + 0.025 * Math.sin(a * 5 + n) * Math.sin(e * 6 + n)); return [x + d[0] * q * r, y + d[1] * q * high, z + d[2] * q * r]; };
  const color = ([px, py, pz]) => { const k = 0.82 + 0.3 * Math.min(1, Math.max(0, (py - y) / high)) + 0.1 * Math.sin(px * 7 + pz * 5) * Math.sin(py * 9 + n); return tone.map((v) => v * k); }, look = { layer: LAYER.concrete, color, uv: (p) => [p[0] + p[1] * 0.7, p[2] + p[1] * 0.7] };
  for (let j = 0; j < B; j++) for (let i = 0; i < A; i++) { const a = at(i, j), b = at(i + 1, j), c = at(i + 1, j + 1), d = at(i, j + 1); m.mesh.poly([a, d, b], look); if (j < B - 1) m.mesh.poly([b, d, c], look); }
}

// Weathered granite boulders [x, z, r, top] on the ground. Each runs down `under` metres below its top, or to `lowest` if that is lower; pale ones lie clean on sand.
export function boulders(m, stones, { under = 1.4, pale = false, lowest = 99 } = {}) {
  const lichen = lin(0xa8803f), grey = lin(pale ? 0xb9b0a0 : 0x8f8a80), dark = lin(pale ? 0xa39a8a : 0x5f5c55), round = m.level > 1 ? 14 : 4, tall = m.level > 1 ? 7 : 2;
  stones.forEach(([x, z, r, top], n) => {
    const wave = (a, b, c) => Math.sin(a * 2 + n * 1.7) * 0.5 + Math.sin(a * 3 + b * 4 + n * 2.9) * 0.3 + Math.sin(c * 7 + a * 5 + n) * 0.2, square = (a) => 1 / Math.max(Math.abs(Math.cos(a + n)), Math.abs(Math.sin(a + n))) ** 0.75; // granite weathers from blocks, so its corners still show
    const at = (i, k) => { const a = (i / round) * 6.2832, e = Math.min(1.57, (k / tall) * 1.5708), swell = 0.85 * square(a) + 0.18 * wave(a * (k < tall ? 1 : 0), e, k), low = Math.min(top - under, lowest); return [x + Math.cos(a) * r * swell * Math.cos(e) ** 0.45, low + (top - low) * Math.sin(e) ** 0.55 * (1 + 0.05 * wave(a, e, i) * Math.cos(e)), z + Math.sin(a) * r * swell * Math.cos(e) ** 0.45 * 0.8]; };
    const color = ([px, y, pz]) => { const spot = Math.sin(px * 5.1 + n) * Math.sin(pz * 4.3 + y * 6), t = Math.max(0, Math.min(1, (spot - 0.35) * 3)) * (pale ? 0 : y > top - 0.7 ? 0.4 : 0.1), base = grey.map((v, i) => dark[i] + (v - dark[i]) * Math.min(1, Math.max(0, (y - top + 1.3) / 0.9))); return base.map((v, i) => v + (lichen[i] - v) * t); };
    for (let k = 0; k < tall; k++) for (let i = 0; i < round; i++) {
      const a = at(i, k), b = at(i + 1, k), c = at(i + 1, k + 1), d = at(i, k + 1), look = { layer: LAYER.concrete, color, uv: (p) => [p[0] + p[1] * 0.7, p[2] + p[1] * 0.7] };
      m.mesh.poly([a, d, b], look); if (k < tall - 1) m.mesh.poly([b, d, c], look);
    }
  });
}

const GREY = [0xa39a8c, 0x978e80, 0xaea597, 0x8b8276];
// A fence of pale upright boards on two rails, posts behind.
export function pickets(m, f, line, y, high = 0.95, PALE = GREY, gap = 0.15) {
  if (m.level < 1) return; for (let i = 1; i < line.length; i++) {
    const A = f.at(...line[i - 1], 0), B = f.at(...line[i], 0), g = new Frame(A[0], A[2], B[0] - A[0], B[2] - A[2]), L = Math.hypot(B[0] - A[0], B[2] - A[2]), h = (u) => y - 0.05 + 0 * u;
    if (m.level < 2) { m.box(g, 0, L, -0.015, 0.015, y + 0.05, y + high - 0.05, of('boards', PALE[0]), { back: true }); continue; }
    for (const r of [0.22, 0.7]) m.box(g, 0, L, -0.05, -0.012, y + r, y + r + 0.07, timber(g, PALE[1], 'u', i), { back: true, under: true }); for (let u = 0.05, k = 0; u < L; u += gap, k++) m.box(g, u - 0.045, u + 0.045, -0.012, 0.01, h(u), y + high + 0.03 * Math.sin(k * 5.3 + i), timber(g, PALE[k % 4], 'y', k), { back: true }); for (let u = 0; u <= L; u += Math.max(1.2, L / Math.max(1, Math.round(L / 1.8)))) m.box(g, u - 0.05, u + 0.05, -0.15, -0.05, y - 0.3, y + high + 0.05, timber(g, PALE[3], 'y', u), { back: true });
  }
}

// A mortared wall with a thick bed of cement trowelled over its top, pale and lumpy, here and there cracked back to the stone (Moonrock, P564). line: [u, o] places, both faces built; top: the height of the cement, or one for each place.
export function cementTopped(m, f, line, { foot, top, wide = 0.42, seed = 1, how = OLD_RUBBLE, cement = CEMENT }) {
  const P = line.map(([u, o]) => xz(f, u, o)), T = line.map((_, i) => (Array.isArray(top) ? top[i] : top)), h = wide / 2, low = m.level > 1 ? 0.05 : 0, D = P.map((p, i) => { const a = P[Math.max(0, i - 1)], b = P[Math.min(P.length - 1, i + 1)], l = Math.hypot(b[0] - a[0], b[1] - a[1]); return [-(b[1] - a[1]) / l, (b[0] - a[0]) / l]; }), side = (i, k) => [P[i][0] + D[i][0] * k, P[i][1] + D[i][1] * k];
  for (let i = 1; i < P.length; i++) for (const s of [1, -1]) { const A = side(s > 0 ? i - 1 : i, s * h), B = side(s > 0 ? i : i - 1, s * h), { f: g, long } = between(A, B), [a, b] = s > 0 ? [T[i - 1], T[i]] : [T[i], T[i - 1]]; const w = { u0: 0, u1: long, y0: foot, top: [[0, a - low], [long, b - low]] }; if (m.level > 1) granite(m, g, w, 'coursed', { ...how, seed: seed + i * 2 + s }); else m.wall(g, { ...w, look: how.look }); }
  for (const [i, j] of [[0, 1], [P.length - 1, P.length - 2]]) { const A = side(i, i ? h : -h), B = side(i, i ? -h : h), { f: g, long } = between(A, B), out = (P[i][0] - P[j][0]) * g.n[0] + (P[i][1] - P[j][1]) * g.n[1] > 0; const k = out ? g : g.back(long, 0), w = { u0: 0, u1: long, y0: foot, top: [[0, T[i] - low], [long, T[i] - low]] }; if (m.level > 1) granite(m, k, w, 'coursed', { ...how, seed: seed + 31 + i }); else m.wall(k, { ...w, look: how.look }); }
  // the cement: a sheet of small lumps, its edge wandering in and out over the stones
  const rows = [], step = m.level > 2 ? 0.16 : m.level > 1 ? 0.5 : 9; for (let i = 1; i < P.length; i++) { const l = Math.hypot(P[i][0] - P[i - 1][0], P[i][1] - P[i - 1][1]), n = Math.max(1, Math.round(l / step)); for (let k = i > 1 ? 1 : 0; k <= n; k++) { const t = k / n, mid = (a, b) => a + (b - a) * t; rows.push({ p: [mid(P[i - 1][0], P[i][0]), mid(P[i - 1][1], P[i][1])], d: [mid(D[i - 1][0], D[i][0]), mid(D[i - 1][1], D[i][1])], y: mid(T[i - 1], T[i]) }); } }
  const across = m.level > 2 ? [-1, -0.62, -0.2, 0.22, 0.6, 1] : [-1, 1], at = (r, j) => { const { p, d, y } = rows[r], n = chance(seed + r * 3.7 + j * 11.3), edge = j === 0 || j === across.length - 1, k = across[j] * (h + (edge && m.level > 2 ? 0.045 * n - 0.01 : 0.01)); return [p[0] + d[0] * k, y + (m.level > 2 ? (edge ? -0.035 : 0) + 0.02 * n : 0), p[1] + d[1] * k]; }, lip = (q) => [q[0], q[1] - 0.07, q[2]];
  const shade = (r, j) => { const v = 0.94 + 0.1 * chance(seed + r * 1.9 + j * 5.1); return { ...cement, color: cement.color.map((c) => c * v) }; }, put = (pts, n, look) => { const e = [0, 1, 2].map((k) => pts[1][k] - pts[0][k]), g = [0, 1, 2].map((k) => pts[2][k] - pts[0][k]), c = [e[1] * g[2] - e[2] * g[1], e[2] * g[0] - e[0] * g[2], e[0] * g[1] - e[1] * g[0]]; m.mesh.poly(c[0] * n[0] + c[1] * n[1] + c[2] * n[2] < 0 ? [...pts].reverse() : pts, look); };
  for (let r = 1; r < rows.length; r++) { for (let j = 1; j < across.length; j++) put([at(r - 1, j - 1), at(r, j - 1), at(r, j), at(r - 1, j)], [0, 1, 0], shade(r, j)); for (const [j, s] of [[0, -1], [across.length - 1, 1]]) put([at(r - 1, j), at(r, j), lip(at(r, j)), lip(at(r - 1, j))], [rows[r].d[0] * s, 0, rows[r].d[1] * s], shade(r, j)); }
  for (const [r, s] of [[0, -1], [rows.length - 1, 1]]) { const { d } = rows[r]; put([at(r, 0), at(r, across.length - 1), lip(at(r, across.length - 1)), lip(at(r, 0))], [d[1] * s, 0, -d[0] * s], cement); }
}

// A small framed garden gate, boarded below and with two crosses above, standing open `turn` round from +u on its hinge at u, o; its posts' heads are cut to a slope (Moonrock, P564).
export function crossGate(m, f, u, o, y, turn, { wide = 0.9, high = 1.12, look }) {
  const [x, , z] = f.at(u, o, 0), c = Math.cos(turn), s = Math.sin(turn), g = new Frame(x, z, f.t[0] * c + f.n[0] * s, f.t[1] * c + f.n[1] * s), B = (a, b, p, q, t = 0.025) => m.box(g, a, b, -t, t, y + p, y + q, look, { under: true, back: true }), r0 = high * 0.58, r1 = high * 0.9;
  B(0, 0.085, 0.04, high, 0.032); B(wide - 0.085, wide, 0.04, high, 0.032); B(0.085, wide - 0.085, 0.1, 0.22); B(0.085, wide - 0.085, r0 - 0.07, r0); B(0.085, wide - 0.085, r1 - 0.08, r1); B(0.085, wide - 0.085, 0.22, r0 - 0.07, 0.012);
  if (m.level > 1) for (const e of [0.006, wide - 0.079]) m.box(g, e, e + 0.073, -0.038, 0.038, y + high, y + high + 0.02, look, { under: true, back: true });
  if (m.level > 1) { const mid = wide / 2; for (const [a, b] of [[0.085, mid], [mid, wide - 0.085]]) for (const [p, q] of [[r0, r1 - 0.08], [r1 - 0.08, r0]]) m.mesh.bar(g.at(a, 0, y + p), g.at(b, 0, y + q), 0.018, look, 4); }
}

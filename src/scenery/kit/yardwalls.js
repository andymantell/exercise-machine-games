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

const STONE = [0xb0a698, 0xa09586, 0xbdb3a5, 0x92887b, 0xa8987f].map((h) => of('concrete', h));
const CORE = of('rubble', 0x8c8274);
// Field stones laid dry along a line of [u, o, foot, top], shown on the side `side`; behind them a low core.
export function dryWall(m, f, line, side, seed, size = 0.4, { looks = STONE, core = CORE, round = false, half = 0.2 } = {}) { // looks: the stones' colours; round: smooth ones, as off a beach; half: of the core's width, less for a wall of many small courses
  for (let i = 1; i < line.length; i++) { const [a, p, y0, y1] = line[i - 1], [b, q, , h] = line[i], A = f.at(a, p, 0), B = f.at(b, q, 0), g = new Frame(A[0], A[2], B[0] - A[0], B[2] - A[2]), L = Math.hypot(B[0] - A[0], B[2] - A[2]); m.box(g, 0, L, -half, half, y0 - 0.5, Math.min(y1, h) - 0.08, core, { back: true }); }
  boulderWall(m, f, line, { looks, side, wide: 0.55, size, seed, round });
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

// A garden gate of painted pales between two places [u, o], shut, seen best from its left as you go from the first to the second: wide pales on two rails, their tops in a low arch, a broad post board at each end (P1226, P1327, P1266). high: at the middle of the arch; pales: how many.
export function palingGate(m, f, [u0, o0], [u1, o1], y, high, { paint, pales = 7, arch = 0.14, post = 0.1 } = {}) {
  const A = xz(f, u0, o0), B = xz(f, u1, o1), g = new Frame(A[0], A[1], B[0] - A[0], B[1] - A[1]), L = Math.hypot(B[0] - A[0], B[1] - A[1]), rise = (u) => y + high - arch * (2 * u / L - 1) ** 2;
  if (m.level < 2) { m.box(g, 0, L, -0.03, 0.03, y + 0.04, y + high - arch * 0.4, paint, { back: true, under: true }); return; }
  for (const u of [0, L]) m.box(g, u - post / 2, u + post / 2, -0.09, 0.09, y - 0.3, y + high - arch * 0.9, paint, { back: true }); const a = post / 2 + 0.02, step = (L - 2 * a) / pales, w = step * 0.36;
  for (const h of [0.2, 0.68]) m.box(g, a, L - a, -0.05, -0.012, y + high * h, y + high * h + 0.085, paint, { back: true, under: true });
  for (let i = 0; i < pales; i++) { const u = a + step * (i + 0.5), p = rise(u - w), q = rise(u + w), F = [[u - w, p], [u + w, q]]; for (const [k, s] of [[0.012, 1], [-0.012, -1]]) m.flat(g, [[u - w, k, y + 0.05], [u + w, k, y + 0.05], [u + w, k, q], [u - w, k, p]], [0, s, 0], paint); for (const [[v, h], s] of [[F[0], -1], [F[1], 1]]) m.flat(g, [[v, -0.012, y + 0.05], [v, 0.012, y + 0.05], [v, 0.012, h], [v, -0.012, h]], [s, 0, 0], paint); m.flat(g, [[u - w, -0.012, p], [u + w, -0.012, q], [u + w, 0.012, q], [u - w, 0.012, p]], [0, 0, 1], paint); }
}

// A tall stone stood on end in a wall or by a gate, `wide` by `deep`, its head worn round (P1226). rust: [from, to], heights over its foot between which old iron has run down its outward face.
export function standingStone(m, f, u, o, y0, y1, { wide = 0.5, deep = 0.34, hex = 0xb3a594, rust, turn = 0, seed = 1 } = {}) {
  const N = m.level > 2 ? 20 : 6, UP = m.level > 2 ? [0, 0.15, 0.3, 0.42, 0.54, 0.66, 0.76, 0.84, 0.9, 0.94, 0.97, 0.99, 1] : [0, 0.5, 0.8, 0.95, 1], R = UP.length - 1, [x, , z] = f.at(u, o, 0), c = Math.cos(turn), s = Math.sin(turn), g = new Frame(x, z, f.t[0] * c - f.n[0] * s, f.t[1] * c - f.n[1] * s), H = y1 - y0, base = lin(hex), IRON = lin(0x8a4f2a);
  const at = (i, j) => { const a = ((i % N) / N) * 6.2832 + 0.2, t = UP[j], e = 0.5, w = t > 0.78 ? Math.max(0, 1 - ((t - 0.78) / 0.22) ** 2.4) ** 0.6 : 1, v = 1 + 0.05 * Math.sin(i * 1.9 + j * 1.3 + seed) + 0.04 * Math.sin(j * 2.7 + seed), q = (k) => Math.sign(k) * Math.abs(k) ** e; return [q(Math.cos(a)) * (wide / 2) * w * v * (1 - 0.1 * t), q(Math.sin(a)) * (deep / 2) * w * v, y0 - 0.3 + (H + 0.3) * t]; };
  const look = { layer: LAYER.concrete, color: ([px, py, pz]) => { const dx = px - x, dz = pz - z, a = dx * g.t[0] + dz * g.t[1], b = dx * g.n[0] + dz * g.n[1], k = 0.84 + 0.2 * Math.min(1, Math.max(0, (py - y0) / 0.5)) + 0.07 * Math.sin(px * 9 + py * 7) * Math.sin(pz * 11 - py * 5), r = rust && b > 0 && Math.abs(a + 0.03 * Math.sin(py * 9)) < wide * 0.13 && py > y0 + rust[0] && py < y0 + rust[1] ? 0.6 : 0; return base.map((v, i) => (v + (IRON[i] - v) * r) * k); }, uv: (p) => [p[0] + p[1] * 0.7, p[2] + p[1] * 0.7] };
  for (let j = 0; j < R; j++) for (let i = 0; i < N; i++) { const p = [at(i, j), at(i + 1, j), at(i + 1, j + 1), at(i, j + 1)], a = ((i + 0.5) / N) * 6.2832 + 0.2; m.flat(g, j === R - 1 ? p.slice(0, 3) : p, [Math.cos(a), Math.sin(a), UP[j] > 0.75 ? 0.9 : 0], look); }
}

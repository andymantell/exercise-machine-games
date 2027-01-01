// Walls, boulders and fences of gardens and yards, along a line of places.
import { boulderWall } from '../drywall.js';
import { block, chance, timber } from '../kit.js';
import { oval } from '../thicket.js';
import { Frame, lin, LOOK } from '../parts.js';
import { granite, POINTING as JOINTS } from '../recipes.js';
import { LAYER } from '../textures.js';
import { between, gloss, of, xz } from './basics.js';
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

// Two painted boards bolted to galvanised posts, sloping with the ground they follow (Leumeah's ramp, P1502). line: [u, o, foot, head] for each post; low: how far the second board is under the first.
export function boardRail(m, f, line, { low = 0.5, paint = 0x36443a, post = gloss(0x8d9497, 'grey', 150) } = {}) {
  const H = m.level < 1 ? 0.27 : 0.15; // any narrower is not drawn from far off
  const wood = (g, s) => ({ ...timber(g, paint, 'u', s), color: lin(paint).map((v) => v * (0.92 + 0.16 * chance(s))) });
  if (m.level >= 1) for (const [u, o, y, z] of line) { m.box(f, u - 0.03, u + 0.03, o - 0.03, o + 0.03, y - 0.3, z + 0.02, post, { back: true }); if (m.level > 2) for (const h of [z - 0.09, z - low - 0.09]) m.box(f, u - 0.07, u + 0.07, o - 0.035, o + 0.045, h - 0.03, h + 0.03, post, { back: true }); }
  for (let i = 1; i < line.length; i++) { const [a, p, , z] = line[i - 1], [b, q, , w] = line[i], A = f.at(a, p, 0), C = f.at(b, q, 0), l = Math.hypot(b - a, q - p), g = new Frame(A[0], A[2], C[0] - A[0], C[2] - A[2]), e = 0.07; for (const d of [0, low]) { const P = (u, o, h) => [u, o, z + ((w - z) * u) / l - d + h], look = wood(g, i + d * 9 + a); for (const [o, s] of [[0.075, 1], [0.033, -1]]) m.flat(g, [P(-e, o, -H), P(l + e, o, -H), P(l + e, o, 0), P(-e, o, 0)], [0, s, 0], look); m.flat(g, [P(-e, 0.033, 0), P(l + e, 0.033, 0), P(l + e, 0.075, 0), P(-e, 0.075, 0)], [0, 0, 1], look); if (m.level > 1) { m.flat(g, [P(-e, 0.033, -H), P(l + e, 0.033, -H), P(l + e, 0.075, -H), P(-e, 0.075, -H)], [0, 0, -1], look); for (const [u, s] of [[-e, -1], [l + e, 1]]) m.flat(g, [P(u, 0.033, -H), P(u, 0.075, -H), P(u, 0.075, 0), P(u, 0.033, 0)], [s, 0, 0], look); } } }
}

const IVY_LEAF = [0x6f7f35, 0x5d7030, 0x84893f, 0x4d6230, 0x93904a, 0x74702f].map((c) => of('render', c));
const IVY_SHADE = of('render', 0x46552a);
const IVY_FAR = of('render', 0x5d6a33);
// An old stone wall with ivy grown over its upper half and its top, hanging in lumps. line: [[x, z, foot, how high the ivy stands], ...], each at least 1.3 m high; it shows its stones to the left hand as the line runs back. bare: the height of stone left showing.
export function iviedWall(m, line, { stones = GREY_RUBBLE, bare = 1, size = 0.3, leaves = 2300, ivy = IVY_LEAF, seed = 1 } = {}) {
  if (m.level < 0.5) return; const near = m.level > 2, fine = m.level > 1;
  for (let k = 1; k < line.length; k++) {
    const [a, b] = [line[k - 1], line[k]], { f, long: L } = between(b, a), y = (u) => b[2] + ((a[2] - b[2]) * u) / L, tall = (u) => b[3] + ((a[3] - b[3]) * u) / L, up = (u, t) => y(u) + bare - 0.15 + t * (tall(u) - bare + 0.15);
    m.wall(f, { u0: 0, u1: L, o: -0.12, y0: Math.min(a[2], b[2]) - 0.7, top: [[0, y(0) + bare + 0.4], [L, y(L) + bare + 0.4]], look: stones.look });
    const ring = [[0, 0], [0.2, 0.3], [0.1, 0.76], [-0.25, 1], [-0.8, 0.98], [-1.1, 0.6], [-1, -0.6]], out = (t) => { const s = t * (ring.length - 1), i = Math.min(ring.length - 2, Math.floor(s)), e = s - i; return [0, 1].map((n) => ring[i][n] + (ring[i + 1][n] - ring[i][n]) * e); }, d = fine ? 0.1 : 0;
    for (let i = 1; i < ring.length; i++) { const [p, q] = [ring[i - 1], ring[i]]; m.flat(f, [[0, p[0] - d, up(0, p[1]) - d], [L, p[0] - d, up(L, p[1]) - d], [L, q[0] - d, up(L, q[1]) - d], [0, q[0] - d, up(0, q[1]) - d]], [0, q[1] - p[1] || 0.01, p[0] - q[0]], fine ? IVY_SHADE : IVY_FAR); }
    for (const u of [0, L]) m.flat(f, ring.map(([o, t]) => [u, o - d, up(u, t) - d]), [u ? 1 : -1, 0, 0], fine ? IVY_SHADE : IVY_FAR);
    if (fine) for (let i = 0; i < L * (near ? leaves : leaves / 15); i++) {
      const s = seed + k * 977 + i, u = L * chance(s * 1.17), t = chance(s * 2.31), [o, h] = out(t), lump = 0.16 * Math.sin(u * 2.3 + k) * Math.sin(u * 0.9 + t * 7) + 0.1 * (chance(s * 3.9) - 0.1), sag = t < 0.12 ? -0.35 * chance(Math.floor(u * 4) + k * 31) * chance(s * 5.3) : 0, n = [0.5 * (chance(s * 4.7) - 0.5), t < 0.5 ? 1 : 0.9 - 1.9 * t, t < 0.5 ? 0.45 : t < 0.8 ? 1 : 0.4];
      oval(m, f, [u, o + (t < 0.55 ? lump : 0), up(u, h) + sag + (t > 0.35 ? lump : 0)], n, (near ? 0.068 : 0.2) * (0.7 + 0.7 * chance(s * 6.1)), ivy[Math.floor(chance(s * 7.7) * ivy.length)], 0.75 + 0.5 * chance(s * 8.9), s, false, true);
    }
  }
  const G = new Frame(0, 0, 1, 0); boulderWall(m, G, line.map(([x, z, y]) => [x, z, y - 0.1, y + bare + 0.15]), { looks: stones.tones.map((color) => ({ layer: LAYER.concrete, color })), side: -1, wide: 0.5, size, seed });
}

const SILVERED = 0x8b8272;
// A garden gate of old boards between two posts, a row of square openings under its top rail (P1152). u0, u1: the gap; y: the ground.
export function boardGate(m, f, u0, u1, o, y, high = 1.15, hex = SILVERED) {
  const wood = (n) => timber(f, hex, 'y', n), b = (a, c, p, q, d0, d1, n) => m.level > 2 ? block(m, f, a, c, d0, d1, p, q, wood(n), { c: 0.006, back: true }) : m.box(f, a, c, d0, d1, p, q, of('boards', hex), { under: true, back: true }), t = y + high;
  for (const [a, c] of [[u0, u0 + 0.1], [u1 - 0.1, u1]]) b(a, c, y - 0.3, t + 0.12, o - 0.05, o + 0.05, a); const p = u0 + 0.11, q = u1 - 0.11; if (m.level < 2) { m.box(f, p, q, o - 0.02, o + 0.02, y + 0.06, t, of('boards', hex), { back: true }); return; }
  const n = 6, W = (q - p) / n; for (let i = 0; i < n; i++) b(p + W * i + 0.003, p + W * (i + 1) - 0.003, y + 0.06, t - 0.32, o - 0.012, o + 0.012, i * 3); for (const [c, d] of [[t - 0.36, t - 0.27], [t - 0.08, t], [y + 0.1, y + 0.19]]) b(p, q, c, d, o - 0.022, o + 0.026, c); for (let i = 0; i <= 3; i++) { const u = p + ((q - p - 0.06) * i) / 3; b(u, u + 0.06, t - 0.27, t - 0.08, o - 0.02, o + 0.022, i); }
}

const LIMED = of('render', 0xcfc9ba), LID = of('concrete', 0xb5ad9c), SEATS = of('boards', 0x8f8676);
// A wind shelter on a promenade: a rendered wall bent round in a horseshoe, falling at its two ends, with a slatted seat inside (P22, P92). It opens along +o; u, o: the middle of its curve, r: half its width, `long` its depth as a share of that.
export function windShelter(m, f, u, o, y, { r = 2.05, high = 1.75, thick = 0.24, seat = 0.5, long = 1.2 } = {}) {
  const n = m.level > 2 ? 22 : m.level > 1 ? 14 : 8, A = (i) => (i / n) * Math.PI, at = (i, q) => [u - q * Math.cos(A(i)), o - q * Math.sin(A(i)) * long], top = (i) => y + high * (0.62 + 0.38 * Math.min(1, Math.sin(A(i)) * 1.5)), q = (pts, out, look) => m.flat(f, pts, out, { ...look, whole: true }), IN = r - thick;
  for (let i = 0; i < n; i++) { const j = i + 1, [a, b] = at(i, r), [c, d] = at(j, r), [e, g] = at(i, IN), [h, k] = at(j, IN), N = [-Math.cos(A(i + 0.5)), -Math.sin(A(i + 0.5))];
    q([[a, b, y - 0.3], [c, d, y - 0.3], [c, d, top(j)], [a, b, top(i)]], [...N, 0], LIMED); q([[e, g, y - 0.3], [h, k, y - 0.3], [h, k, top(j)], [e, g, top(i)]], [-N[0], -N[1], 0], LIMED); q([[a, b, top(i)], [c, d, top(j)], [h, k, top(j)], [e, g, top(i)]], [0, 0, 1], LID);
    if (m.level > 1 && i > 0 && i < n - 1) { const [s, t] = at(i, IN - seat), [v, w] = at(j, IN - seat); q([[e, g, y + 0.45], [h, k, y + 0.45], [v, w, y + 0.45], [s, t, y + 0.45]], [0, 0, 1], SEATS); q([[s, t, y], [v, w, y], [v, w, y + 0.45], [s, t, y + 0.45]], [-N[0], -N[1], 0], LIMED); } }
  for (const i of [0, n]) { const [a, b] = at(i, r), [e, g] = at(i, IN); q([[a, b, y - 0.3], [e, g, y - 0.3], [e, g, top(i)], [a, b, top(i)]], [0, 1, 0], LIMED); }
}

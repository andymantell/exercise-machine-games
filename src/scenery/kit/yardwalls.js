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

// A field gate of weathered boards between u0 and u1, hung at u0: level rails, an upright at each end and in the middle, a long brace up to the middle one; a stout post at either side (posts: [left, right], false leaves one out), rope round the head of the one it shuts on. mid: where its middle upright stands; stout: half the posts' width.
export function barGate(m, f, u0, u1, o, y, { high = 1.1, mid = (u0 + u1) / 2, rails = 5, hexes = [0x8f877a, 0x81786b, 0x9b9385, 0x756c60], posts = [true, true], stout = 0.085, rope = true } = {}) {
  if (m.level < 1) return; const near = m.level > 2, wood = (i, way) => timber(f, hexes[i % hexes.length], way, i * 1.7), bar = (a, b, p, q, lo, hi, i, way) => (near ? block(m, f, a, b, p, q, lo, hi, wood(i, way), { c: 0.008, back: true }) : m.box(f, a, b, p, q, lo, hi, { layer: LAYER.boards, color: lin(hexes[i % hexes.length]) }, { under: true, back: true }));
  for (let i = 0; i < rails; i++) { const t = rails > 1 ? i / (rails - 1) : 1, w = i === rails - 1 ? 0.11 : 0.085, h = y + 0.16 + (high - 0.16 - w) * t ** 0.85; bar(u0, u1, o - 0.018, o + 0.018, h, h + w, i, 'u'); }
  if (m.level < 2) return; for (const [i, u] of [u0 + 0.05, mid, u1 - 0.05].entries()) bar(u - 0.05, u + 0.05, o + 0.018, o + 0.05, y + 0.1, y + high + (i === 1 ? 0.07 : 0.03), i + 2, 'y');
  const B = [[Math.max(u0 + 0.1, mid - high * 1.35), y + 0.2], [mid - 0.03, y + high - 0.03]], l = Math.hypot(B[1][0] - B[0][0], B[1][1] - B[0][1]), dx = (-(B[1][1] - B[0][1]) / l) * 0.045, dy = ((B[1][0] - B[0][0]) / l) * 0.045; for (const [k, s] of [[o + 0.046, 1], [o - 0.02, -1]]) m.flat(f, [[B[0][0] - dx, k, B[0][1] - dy], [B[1][0] - dx, k, B[1][1] - dy], [B[1][0] + dx, k, B[1][1] + dy], [B[0][0] + dx, k, B[0][1] + dy]], [0, s, 0], wood(3, 'u'));
  for (const [i, u] of [u0 - 0.13, u1 + 0.13].entries()) if (posts[i]) bar(u - stout, u + stout, o - 0.08, o + 0.08, y - 0.5, y + high + 0.1 + 0.07 * i, i + 1, 'y');
  if (near && rope) { const R = { layer: LAYER.render, color: lin(0xcfcac0) }, a = (k) => f.at(u1 + 0.02 + 0.03 * Math.sin(k * 2.1), o + 0.09, y + high - k * 0.11); for (let k = 0; k < 7; k++) m.mesh.bar(a(k), a(k + 1), 0.016, R, 5); m.mesh.bar(f.at(u1 - 0.1, o + 0.07, y + high - 0.06), f.at(u1 + 0.22, o + 0.1, y + high - 0.1), 0.014, R, 5); }
}

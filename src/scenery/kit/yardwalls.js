// Walls, boulders and fences of gardens and yards, along a line of places.
import { leafy } from '../../app/air.js';
import { boulderWall } from '../drywall.js';
import { fitted, noise, oldwall, sheet, LICHENS, hewn, grained } from '../hewn.js';
import { ashlar, block, boulder, chance, timber } from '../kit.js';
import { oval, sward } from '../thicket.js';
import { Frame, lin, LOOK } from '../parts.js';
import { BANK } from '../wallbank.js';
import { granite, oldBoards, POINTING as JOINTS } from '../recipes.js';
import { LAYER } from '../textures.js';
import { between, gloss, of, outward as side, stretch, tint, xz, lineAt } from './basics.js';
import { uprightBoards as boards, GREY_LOOSE, GREY_RUBBLE, OLD_RUBBLE, post, laidWall } from './walls.js';
import { lettering } from './lettering.js';
import { wornPaving } from './ground.js';
import { kerbRailings } from './metal.js';

const CUT = [0x918c80, 0x868175, 0x9a9588, 0x8a8578].map((c) => of('concrete', c));
// A mortared wall along [u, o] points, a row of rough stones laid along its top. foot, top: [height, height] at its ends; capLong: the shortest and longest of the top stones, which stand out by `lip`.
export function lineWall(m, f, line, { foot, top, wide = 0.45, seed = 1, how = OLD_RUBBLE, cap = CUT, sides = [1, -1], capLong = [0.35, 0.8], lip = 0.03 }) {
  const P = line.map(([u, o]) => xz(f, u, o)), L = P.slice(1).map((p, i) => Math.hypot(p[0] - P[i][0], p[1] - P[i][1])), all = L.reduce((a, b) => a + b, 0), high = (d) => top[0] + ((top[1] - top[0]) * d) / all; let gone = 0;
  P.slice(1).forEach((p, i) => {
    const q = P[i], l = L[i], g = new Frame(q[0], q[1], p[0] - q[0], p[1] - q[1]), h = wide / 2, a = high(gone) - 0.12, b = high(gone + l) - 0.12, r = g.back(l, 0);
    for (const s of sides) { const k = s > 0 ? g : r, [c, d] = s > 0 ? [a, b] : [b, a]; granite(m, k, { u0: -0.02, u1: l + 0.02, o: h, y0: foot, top: [[-0.02, c], [l + 0.02, d]] }, 'coursed', { ...how, seed: seed + i * 2 + s }); }
    m.flat(g, [[0, -h, a], [l, -h, b], [l, h, b], [0, h, a]], [0, 0, 1], cap[1]); for (const [u, s] of [[0, -1], [l, 1]]) m.flat(g, [[u, -h, foot], [u, h, foot], [u, h, s < 0 ? a : b], [u, -h, s < 0 ? a : b]], [s, 0, 0], how.look);
    if (m.level > 1) for (let u = 0, j = 0; u < l - 0.05; j++) { const w = Math.min(l - u, capLong[0] + (capLong[1] - capLong[0]) * chance(seed + j * 3.3 + i)), y = a + ((b - a) * u) / l; block(m, g, u + 0.006, u + w - 0.006, -h - lip, h + lip + 0.02 * chance(j), y - 0.02, y + 0.1 + 0.05 * chance(j * 2.1 + seed), cap[j % cap.length], { back: true, c: 0.03 }); u += w; }
    gone += l;
  });
}

const CEMENT = of('concrete', 0xb1a78f);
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

// Two painted boards bolted to galvanised posts, sloping with the ground they follow (Leumeah's ramp, P1502). line: [u, o, foot, head] for each post; low: how far the second board is under the first; boards: how far each is under the top, where there are more than two; deep: how high a board is; r: half a post's width; bolted: false for boards nailed to wooden posts (the white house on the hill at Porthmellon, P1154).
export function boardRail(m, f, line, { low = 0.5, boards = [0, low], deep = 0.15, r = 0.03, bolted = true, paint = 0x36443a, post = gloss(0x8d9497, 'grey', 150) } = {}) {
  const H = m.level < 1 ? 0.27 : deep; // any narrower is not drawn from far off
  const wood = (g, s) => ({ ...timber(g, paint, 'u', s), color: lin(paint).map((v) => v * (0.92 + 0.16 * chance(s))) });
  if (m.level >= 1) for (const [u, o, y, z] of line) { m.box(f, u - r, u + r, o - r, o + r, y - 0.3, z + 0.02, post, { back: true }); if (bolted && m.level > 2) for (const h of [z - 0.09, z - low - 0.09]) m.box(f, u - 0.07, u + 0.07, o - 0.035, o + 0.045, h - 0.03, h + 0.03, post, { back: true }); }
  for (let i = 1; i < line.length; i++) { const [a, p, , z] = line[i - 1], [b, q, , w] = line[i], A = f.at(a, p, 0), C = f.at(b, q, 0), l = Math.hypot(b - a, q - p), g = new Frame(A[0], A[2], C[0] - A[0], C[2] - A[2]), e = 0.07; for (const d of boards) { const P = (u, o, h) => [u, o, z + ((w - z) * u) / l - d + h], look = wood(g, i + d * 9 + a); for (const [o, s] of [[r + 0.045, 1], [r + 0.003, -1]]) m.flat(g, [P(-e, o, -H), P(l + e, o, -H), P(l + e, o, 0), P(-e, o, 0)], [0, s, 0], look); m.flat(g, [P(-e, r + 0.003, 0), P(l + e, r + 0.003, 0), P(l + e, r + 0.045, 0), P(-e, r + 0.045, 0)], [0, 0, 1], look); if (m.level > 1) { m.flat(g, [P(-e, r + 0.003, -H), P(l + e, r + 0.003, -H), P(l + e, r + 0.045, -H), P(-e, r + 0.045, -H)], [0, 0, -1], look); for (const [u, s] of [[-e, -1], [l + e, 1]]) m.flat(g, [P(u, r + 0.003, -H), P(u, r + 0.045, -H), P(u, r + 0.045, 0), P(u, r + 0.003, 0)], [s, 0, 0], look); } } }
}

const IVY_LEAF = [0x6f7f35, 0x5d7030, 0x84893f, 0x4d6230, 0x93904a, 0x74702f].map((c) => of('render', c));
const IVY_SHADE = of('render', 0x46552a);
const IVY_FAR = of('render', 0x5d6a33);
// An old stone wall with ivy grown over its upper half and its top, hanging in lumps. line: [[x, z, foot, how high the ivy stands], ...], each at least 1.3 m high; it shows its stones to the left hand as the line runs back. bare: the height of stone left showing; shade: what is dark between its leaves; far: all of it from afar; squared: { tones, mortar, ... } as for `oldwall`, for one of rough blocks in courses instead of boulders (Buzza Hill, P1609).
export function iviedWall(m, line, { stones = GREY_RUBBLE, bare = 1, size = 0.3, leaves = 2300, ivy = IVY_LEAF, shade = IVY_SHADE, far = IVY_FAR, squared = null, seed = 1 } = {}) {
  if (m.level < 0.5) return; const near = m.level > 2, fine = m.level > 1;
  for (let k = 1; k < line.length; k++) {
    const [a, b] = [line[k - 1], line[k]], { f, long: L } = between(b, a), y = (u) => b[2] + ((a[2] - b[2]) * u) / L, tall = (u) => b[3] + ((a[3] - b[3]) * u) / L, up = (u, t) => y(u) + bare - 0.15 + t * (tall(u) - bare + 0.15);
    m.wall(f, { u0: 0, u1: L, o: -0.12, y0: Math.min(a[2], b[2]) - 0.7, top: [[0, y(0) + bare + 0.4], [L, y(L) + bare + 0.4]], look: stones.look });
    const ring = [[0, 0], [0.2, 0.3], [0.1, 0.76], [-0.25, 1], [-0.8, 0.98], [-1.1, 0.6], [-1, -0.6]], out = (t) => { const s = t * (ring.length - 1), i = Math.min(ring.length - 2, Math.floor(s)), e = s - i; return [0, 1].map((n) => ring[i][n] + (ring[i + 1][n] - ring[i][n]) * e); }, d = fine ? 0.1 : 0;
    for (let i = 1; i < ring.length; i++) { const [p, q] = [ring[i - 1], ring[i]]; m.flat(f, [[0, p[0] - d, up(0, p[1]) - d], [L, p[0] - d, up(L, p[1]) - d], [L, q[0] - d, up(L, q[1]) - d], [0, q[0] - d, up(0, q[1]) - d]], [0, q[1] - p[1] || 0.01, p[0] - q[0]], fine ? shade : far); }
    for (const u of [0, L]) m.flat(f, ring.map(([o, t]) => [u, o - d, up(u, t) - d]), [u ? 1 : -1, 0, 0], fine ? shade : far);
    if (fine) for (let i = 0; i < L * (near ? leaves : leaves / 15); i++) {
      const s = seed + k * 977 + i, u = L * chance(s * 1.17), t = chance(s * 2.31), [o, h] = out(t), lump = 0.16 * Math.sin(u * 2.3 + k) * Math.sin(u * 0.9 + t * 7) + 0.1 * (chance(s * 3.9) - 0.1), sag = t < 0.12 ? -0.35 * chance(Math.floor(u * 4) + k * 31) * chance(s * 5.3) : 0, n = [0.5 * (chance(s * 4.7) - 0.5), t < 0.5 ? 1 : 0.9 - 1.9 * t, t < 0.5 ? 0.45 : t < 0.8 ? 1 : 0.4];
      oval(m, f, [u, o + (t < 0.55 ? lump : 0), up(u, h) + sag + (t > 0.35 ? lump : 0)], n, (near ? 0.068 : 0.2) * (0.7 + 0.7 * chance(s * 6.1)), ivy[Math.floor(chance(s * 7.7) * ivy.length)], 0.75 + 0.5 * chance(s * 8.9), s, false, true);
    }
  }
  if (squared) { for (let k = 1; k < line.length; k++) { const [a, b] = [line[k - 1], line[k]], { f, long: L } = between(b, a), y = Math.min(a[2], b[2]), h = Math.max(a[2], b[2]) + bare + 0.1; m.box(f, 0, L, -0.55, -0.02, y - 0.6, h - 0.03, squared.mortar, { back: true }); oldwall(m, f, { u0: 0, u1: L, y0: y - 0.25, top: [[0, h], [L, h]] }, { high: [0.17, 0.3], long: [1.2, 2.6], seed: seed + k, ...squared }); if (k === line.length - 1) oldwall(m, f.across(0, 0, -1), { u0: -0.55, u1: 0, y0: y - 0.25, top: [[-0.55, h], [0, h]] }, { high: [0.17, 0.3], long: [1.2, 2.6], seed: seed + 9, ...squared }); } return; }
  const G = new Frame(0, 0, 1, 0); boulderWall(m, G, line.map(([x, z, y]) => [x, z, y - 0.1, y + bare + 0.15]), { looks: stones.tones.map((color) => ({ layer: LAYER.concrete, color })), side: -1, wide: 0.5, size, seed });
}

// A fence of weathered planks laid flat with gaps between: planks [u0, u1, top], posts [u, top] behind them down to `foot`.
export function plankFence(m, f, { planks, posts, foot, high = 0.15, look = of('boards', 0x98948c), wood = [0xa39f99, 0x98938b, 0xaca8a2, 0x8c877d] }) {
  if (m.level < 1) { const runs = new Map(); for (const [a, b, y] of planks) { const k = `${a},${b}`, q = runs.get(k) ?? [a, b, y, y]; runs.set(k, [a, b, Math.min(q[2], y), Math.max(q[3], y)]); } for (const [a, b, lo, hi] of runs.values()) m.box(f, a, b, -0.03, 0, lo - high, hi, look, { back: true }); return; } // one sheet for each panel
  const fine = m.level > 1, near = m.level > 2;
  planks.forEach(([a, b, y], i) => { const d = 0.012 * Math.sin(i * 2.7); if (near) oldBoards(m, f, { u0: a + d, u1: b + d, o: 0, y0: y - high, y1: y, way: 'u', wide: high, gap: 0.001, thick: 0.03, wood, seed: i + 2 }); m.box(f, a + d, b + d, -0.03, near ? -0.002 : 0, y - high + 0.004, y - 0.004, look, { under: fine, back: true }); });
  if (fine) for (const [u, top] of posts) m.box(f, u - 0.04, u + 0.04, -0.11, -0.03, foot, top, look, { back: true });
}
// A light pergola over a path: two rails along u, their middles at `rails`, thin slats across them.
export function slatPergola(m, f, { u0, u1, rails: [a, b], y, gap = 0.2, look = of('boards', 0xb7b1a6) }) {
  if (m.level < 2) return; for (const o of [a, b]) block(m, f, u0 - 0.02, u1, o - 0.02, o + 0.02, y - 0.08, y, look, { c: 0.005, back: true });
  for (let u = u0 + 0.1; u < u1 - 0.05; u += gap) block(m, f, u, u + 0.045, Math.min(a, b) - 0.1, Math.max(a, b) + 0.14, y, y + 0.025, look, { c: 0.004, back: true });
}

// Boulders heaped into a wall along [u, o, foot, top] points, each its own shape and smooth, the face at `side` of the line and the top; behind them stands the mapped wall. shape: what else `boulder` may be told of each: { square, cut, rough, sides }.
export function heapedWall(m, f, line, { tones, side = 1, wide = 0.6, size = 0.36, seed = 1, shape }) {
  if (m.level < 2) return; const big = m.level > 2 ? 1 : 1.35;
  for (let k = 1; k < line.length; k++) { const [a, b] = [line[k - 1], line[k]], d = [b[0] - a[0], b[1] - a[1]], L = Math.hypot(...d), e = [d[0] / L, d[1] / L], n = [-e[1] * side, e[0] * side], turn = Math.atan2(e[1], e[0]), high = Math.max(a[3] - a[2], b[3] - b[2]), rows = Math.round(high / (size * big * 0.6));
    for (let j = 0; j <= rows; j++) for (let c = 0, x = 0; x < L; c++) { const s = seed + k * 91 + j * 13.7 + c * 3.31, l = Math.min(size * big * (0.7 + 0.75 * chance(s)), Math.max(0.15, L - x + 0.05)), t = Math.min(1, (x + l / 2) / L), foot = a[2] + (b[2] - a[2]) * t, top = a[3] + (b[3] - a[3]) * t, crown = j === rows, h = ((top - foot) / rows) * (1.15 + 0.35 * chance(s + 1)), y = crown ? top - h * 0.35 : foot + ((top - foot) * (j + 0.45)) / rows + 0.05 * (chance(s + 2) - 0.5), out = crown ? 0 : (wide / 2 - 0.1) * (1.15 - 0.25 * (j / rows)) + 0.07 * (chance(s + 3) - 0.5);
      const at = [a[0] + e[0] * (x + l / 2) + n[0] * out, a[1] + e[1] * (x + l / 2) + n[1] * out]; boulder(m, f, ...at, y, [l * 1.12, crown ? wide * 0.95 : 0.34, h], turn + 0.35 * (chance(s + 4) - 0.5), s, { tones, ...shape }); x += l * 0.98; } }
}

const leaf = (hex) => ({ layer: LAYER.render, color: lin(hex).map((v, i) => v * leafy[i] * 1.15) });
const FIELD = [0xb3916a, 0xc2a27a, 0xa08260, 0xcdb18a, 0x93795c, 0xb7a084].map(lin);
// A dry wall of golden field stones with turf growing over its top, along points [x, z, foot, top].
export function turfWall(m, line, wide, seed, turf = true) {
  const fine = m.level > 1, near = m.level > 2; for (let i = 1; i < line.length; i++) { const [a, b] = [line[i - 1], line[i]], g = new Frame(a[0], a[1], b[0] - a[0], b[1] - a[1]), l = Math.hypot(b[0] - a[0], b[1] - a[1]), h = wide / 2, foot = Math.min(a[2], b[2]) - 0.3, how = { tones: FIELD, mortar: of('render', 0x4a4032), lay: fitted, size: [0.27, 0.13], big: 0.3, small: 0.35, joint: 0.016, pale: 0.12, cell: 0.06 };
    for (const [k, c, d, s] of [[new Frame(...xz(g, 0, h), ...g.t), a[3], b[3], 1], [g.back(l, -h), b[3], a[3], 2]]) { const w = { u0: 0, u1: l, y0: foot, top: [[0, c], [l, d]] }; if (fine) oldwall(m, k, w, { ...how, seed: seed + i * 5 + s }); else m.wall(k, { ...w, look: of('rubble', 0xb09370) }); } for (const [u, s, t] of [[0, -1, a[3]], [l, 1, b[3]]]) m.flat(g, [[u, -h, foot], [u, h, foot], [u, h, t], [u, -h, t]], [s, 0, 0], of('rubble', 0xa88c6a));
    const top = (u, o) => a[3] + ((b[3] - a[3]) * u) / l + (turf ? 0.09 : 0.02) * (1 - (o / (h + 0.03)) ** 2) + (fine ? 0.05 * (noise(u / 0.3, o / 0.2, seed) - 0.5) : 0), n = fine ? Math.round(l / 0.16) : 1, base = lin(turf ? 0x6b6142 : 0x9a8466), moss = lin(0x6f7a3c); sheet(m, g, n, fine ? 5 : 1, (p, q) => { const u = (l * p) / n, o = (h + 0.03) * ((q / (fine ? 5 : 1)) * 2 - 1); return [u, o, top(u, o)]; }, (p, q, [u, o]) => { const t = noise(u / 0.2, o / 0.14, seed + 2); return base.map((v, c) => v + (moss[c] - v) * (t > 0.5 ? 0.8 : 0.1)); }, { out: [0, 0, 1] });
    if (near && turf) sward(m, g, { ring: [[0, -h], [l, -h], [l, h], [0, h]], floor: top, many: 260, high: [0.03, 0.12], thin: 0.35, looks: [0x7a7a40, 0x66743a, 0x8c8450, 0x5a6b34].map(leaf), seed }); }
}

// A rounded boulder at u, o, its middle at y: l by w by h, turned by `turn`.
export function roundBoulder(m, f, u, o, y, [l, w, h], turn, seed, tone) {
  const M = m.mesh, near = m.level > 2, A = near ? 12 : 6, B = near ? 8 : 3, [x, , z] = f.at(u, o, 0), c = Math.cos(turn), k = Math.sin(turn), first = M.vertices;
  const at = (a, b) => { const X = Math.cos(a), Z = Math.sin(a), e = Math.cos(b), q = 1 + 0.07 * Math.sin(a * 2 + seed * 1.7) + 0.05 * Math.sin(a * 3 + b * 2 + seed) + 0.035 * Math.sin(a * 5 - b * 4 + seed * 3), sq = 1 / (Math.abs(X) ** 3 + Math.abs(Z) ** 3) ** (1 / 3), r = Math.max(0, e) ** 0.42 * q * (0.55 + 0.45 * sq), p = (X * r * l) / 2, v = (Z * r * w) / 2; const up = Math.sin(b); return [x + c * p - k * v, y + h * (0.5 + 0.5 * Math.sign(up) * Math.abs(up) ** 0.72 * q), z + k * p + c * v]; };
  for (let j = 0; j <= B; j++) for (let i = 0; i <= A; i++) {
    const a = ((i % A) / A) * 6.2832, b = j === B ? 1.569 : -1.5 + (3 * j) / B, p = at(a, b), e = 0.03, s = at(a + e, b), t = at(a, b + e), d = [s[0] - p[0], s[1] - p[1], s[2] - p[2]], g = [t[0] - p[0], t[1] - p[1], t[2] - p[2]]; let n = [g[1] * d[2] - g[2] * d[1], g[2] * d[0] - g[0] * d[2], g[0] * d[1] - g[1] * d[0]]; const L = Math.hypot(...n) || 1; n = n.map((v) => v / L);
    const shade = (0.5 + 0.55 * Math.min(1, Math.max(0, (p[1] - y) / h) * 1.5)) * (0.94 + 0.12 * Math.sin(p[0] * 9 + p[2] * 7 + seed)); M.position.push(...p); M.normal.push(...n); M.color.push(...tone.map((v) => v * shade)); M.uv.push(p[0] + p[2] * 0.6, p[1] + p[2] * 0.4); M.face.push(0, 0); M.kind.push(LAYER.concrete, 0, 0, 0);
  }
  for (let j = 0; j < B; j++) for (let i = 0; i < A; i++) { const a = first + j * (A + 1) + i, b = a + A + 1; M.index.push(a, b, a + 1, a + 1, b, b + 1); }
}

// A piece of broken granite: flat faces that meet at sharp edges, as it splits, each turned its own way to the light. [x, z] and y its middle, r its size.
export function shard(m, x, y, z, r, n, tone) {
  const near = m.level > 2, A = near ? 12 : 7, B = near ? 7 : 4, R = (i) => chance(n * 5.17 + i * 2.31), flat = 0.62 + 0.3 * R(1), turn = R(2) * 6.28, cuts = Array.from({ length: 9 }, (_, i) => { const e = i < 6 ? (R(i + 10) - 0.35) * 0.9 : i < 8 ? 1.1 : 1.5, a = i * 1.047 + turn + (R(i + 20) - 0.5) * 0.8; return [Math.cos(a) * Math.cos(e), Math.sin(e), Math.sin(a) * Math.cos(e), 0.68 + 0.32 * R(i + 30), 0.84 + 0.32 * R(i + 40)]; });
  const at = (i, j) => { const a = ((i % A) / A) * 6.2832, e = -1.0 + (2.57 * j) / B, d = [Math.cos(a) * Math.cos(e), Math.sin(e), Math.sin(a) * Math.cos(e)]; let q = 1.15; for (const c of cuts) { const k = d[0] * c[0] + d[1] * c[1] + d[2] * c[2]; if (k > 0.05) q = Math.min(q, c[3] / k); } return [x + d[0] * q * r, y + d[1] * q * r * flat, z + d[2] * q * r]; };
  const face = (...p) => { const c = p.reduce((t, v) => t.map((w, i) => w + v[i] / p.length), [0, 0, 0]), d = [(c[0] - x) / r, (c[1] - y) / r / flat, (c[2] - z) / r]; let best = cuts[0], most = -9; for (const k of cuts) { const v = (d[0] * k[0] + d[1] * k[1] + d[2] * k[2]) / k[3]; if (v > most) { most = v; best = k; } } m.mesh.poly(p, { layer: LAYER.concrete, color: tone.map((v) => v * best[4]), uv: (v) => [v[0] + v[1] * 0.7, v[2] + v[1] * 0.7] }); };
  for (let j = 0; j < B; j++) for (let i = 0; i < A; i++) { const a = at(i, j), b = at(i + 1, j), c = at(i + 1, j + 1), d = at(i, j + 1); face(a, d, b); if (j < B - 1) face(b, d, c); }
}

const TAN = [0xb0a48e, 0xa69a84, 0xbab09c, 0x958b78, 0xa8957c, 0x8c8474].map(lin);
// The face of a bank: broken granite tumbled against the earth, no two alike and none in line, smaller towards the top (P47).
export function tumbledBank(m, f, line) {
  if (m.level < 2) return;
  for (let k = 1, n = 0; k < line.length; k++) {
    const [a, b] = [line[k - 1], line[k]], long = Math.hypot(b[0] - a[0], b[1] - a[1]), high = (a[3] + b[3] - a[2] - b[2]) / 2, rows = Math.round(high / 0.19);
    for (let r = 0; r <= rows; r++) for (let d = 0.1 * chance(r + k); d < long; n++) {
      const q = chance(n * 3.7 + 5), t = d / long, up = r / rows, size = (0.12 + 0.12 * q * q) * (1.15 - 0.3 * up), [x, , z] = f.at(a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t + 0.3 - 0.32 * up + 0.14 * (chance(n * 5.3) - 0.5), 0), foot = a[2] + (b[2] - a[2]) * t, top = a[3] + (b[3] - a[3]) * t;
      shard(m, x, foot + (top - foot) * up + 0.1 * (chance(n * 9.1) - 0.5), z, size, n + 300, TAN[Math.floor(chance(n * 7.7) * TAN.length)]); d += size * (1.35 + 0.4 * chance(n * 2.9));
    }
  }
}

const ROCKS = [0x8a7a64, 0x7a6b56, 0x968670, 0x6d6252, 0x84735a].map((c) => of('concrete', c));
// A garden wall of field stones along a line of [u, o], its outer face to the road.
export function rubbleWall(m, f, line, foot, top, seed) {
  for (let i = 1; i < line.length; i++) { const [g, L] = stretch(f, line[i - 1], line[i]); m.box(g, -0.06, L + 0.06, -0.16, 0.13, foot - 0.3, top - 0.06, of('rubble', 0x7d6d58), { back: true }); }
  boulderWall(m, f, line.map(([u, o]) => [u, o, foot - 0.05, top]), { looks: ROCKS, wide: 0.5, size: 0.3, seed });
}

const CAST = of('concrete', 0x99968c);
// A mortared wall along points [u, o, foot, top], with a rounded cement back that follows it.
export function roundTopWall(m, f, line, { how, wide = 0.42, seed = 1, cap = CAST, high = 0.12 }) {
  for (let i = 1; i < line.length; i++) { const [a, b] = [line[i - 1], line[i]], P = f.at(a[0], a[1], 0), Q = f.at(b[0], b[1], 0), g = new Frame(P[0], P[2], Q[0] - P[0], Q[2] - P[2]), l = Math.hypot(Q[0] - P[0], Q[2] - P[2]), h = wide / 2, y = [a[3] - high * 0.6, b[3] - high * 0.6], foot = Math.min(a[2], b[2]) - 0.5;
    for (const [k, c, d, s] of [[g, y[0], y[1], 1], [g.back(l, 0), y[1], y[0], 2]]) granite(m, k, { u0: -0.02, u1: l + 0.02, o: h, y0: foot, top: [[-0.02, c], [l + 0.02, d]] }, 'coursed', { ...how, seed: seed + i * 5 + s });
    for (const [u, s, t] of [[-0.02, -1, y[0]], [l + 0.02, 1, y[1]]]) m.flat(g, [[u, -h, foot], [u, h, foot], [u, h, t], [u, -h, t]], [s, 0, 0], how.look);
    const n = m.level > 2 ? 6 : 2, bow = Array.from({ length: n + 1 }, (_, k) => { const t = (k / n) * 2 - 1; return [t * (h + 0.03), high * (1 - Math.abs(t) ** 2.4)]; }), cuts = m.level > 2 ? Math.max(1, Math.round(l / 0.7)) : 1; for (let c = 0; c < cuts; c++) { const p = (l * c) / cuts, q = (l * (c + 1)) / cuts, at = (u) => y[0] + ((y[1] - y[0]) * u) / l, tone = 0.88 + 0.2 * chance(seed + c * 3.7 + i); for (let k = 1; k <= n; k++) { const [d, e] = [bow[k - 1], bow[k]]; m.flat(g, [[p, d[0], at(p) + d[1]], [q, d[0], at(q) + d[1]], [q, e[0], at(q) + e[1]], [p, e[0], at(p) + e[1]]], [0, e[0] + d[0], 0.4], { ...cap, color: cap.color.map((v) => v * tone) }); } }
  }
}

const STONES = [0x5a5750, 0x656254, 0x504f48, 0x6c6758].map((c) => of('concrete', c));
const YARD = { high: [0.24, 0.42], long: [0.5, 1.3], rag: 0.04, joint: 0.01, split: 0.12, vary: 0.26, swell: 0.035, rough: 0.03, look: of('rubble', 0x656257), mortar: of('concrete', 0x4c483d), tones: [0x626057, 0x6c695d, 0x58564f, 0x736f62, 0x5e5a50, 0x686559].map(lin) };
// A wall between two places of f, seen from both sides: rough stones, a top of their own. line: [u, o, foot, top].
export function roughWall(m, f, line, { thick = 0.42, how = YARD, cap = true, seed = 1, back = true }) {
  for (let i = 1; i < line.length; i++) {
    const [a, b] = [line[i - 1], line[i]], A = f.at(a[0], a[1], 0), B = f.at(b[0], b[1], 0), l = Math.hypot(B[0] - A[0], B[2] - A[2]), g = new Frame(A[0], A[2], B[0] - A[0], B[2] - A[2]), foot = Math.min(a[2], b[2]) - 0.3, top = (o) => [[0, a[3]], [l, b[3]]].map(([u, y]) => [u, y - o]);
    const q = { u0: 0, u1: l, y0: foot, top: top(0.04) }; if (m.level > 1) { ashlar(m, g, q, { ...how, seed: seed + i }); } else m.wall(g, { ...q, look: how.look }); const R = g.back(0, -thick), r = { u0: -l, u1: 0, y0: foot, top: [[-l, b[3] - 0.04], [0, a[3] - 0.04]] }; if (back) { if (m.level > 2) ashlar(m, R, r, { ...how, swell: 0, rough: 0, seed: seed + i + 9 }); else m.wall(R, { ...r, look: how.look }); }
    for (const [u, s, y] of [[0, -1, a[3]], [l, 1, b[3]]]) m.flat(g, [[u, 0.01, foot], [u, -thick, foot], [u, -thick, y - 0.03], [u, 0.01, y - 0.03]], [s, 0, 0], how.look); const n = m.level > 2 && cap ? Math.max(1, Math.round(l / 0.62)) : 1;
    for (let k = 0; k < n; k++) { const p = (l * k) / n, e = (l * (k + 1)) / n, y = (u) => a[3] + ((b[3] - a[3]) * u) / l, h = 0.05 * chance(k * 3 + seed); if (m.level < 2 || !cap) { m.flat(g, [[p, 0.01, y(p) - 0.04], [e, 0.01, y(e) - 0.04], [e, -thick, y(e) - 0.04], [p, -thick, y(p) - 0.04]], [0, 0, 1], how.look); continue; } block(m, g, p + 0.008, e - 0.008, -thick - 0.02, 0.03 + 0.03 * chance(k + seed), -0.17, 0, tint(STONES[k % 4], k + seed, 0.25), { c: 0.045, back: true, way: ([u, o, v]) => [u, o, y(u) + v + (v > -0.1 ? h : 0)] }); }
  }
}

// A square pier under a low stone pyramid.
export function pyramidPier(m, f, u, o, w, y0, y1, tip, seed) { const h = w / 2, near = m.level > 2; if (near) for (let i = 0, n = Math.max(1, Math.round((y1 - y0) / 0.42)); i < n; i++) block(m, f, u - h, u + h, o - h, o + h, y0 - (i ? 0 : 0.3) + ((y1 - y0) * i) / n + (i ? 0.006 : 0), y0 + ((y1 - y0) * (i + 1)) / n - 0.006, tint(STONES[(i + seed) % 4], i + seed), { c: 0.02, back: true }); else m.box(f, u - h, u + h, o - h, o + h, y0 - 0.3, y1, STONES[1], { back: true });
  const e = h + 0.12, k = 0.07, look = of('concrete', 0x938d7c); m.box(f, u - e, u + e, o - e, o + e, y1, y1 + k, look, { under: true, back: true }); for (const [a, b, out] of [[[-e, e], [e, e], [0, 1, 1]], [[e, e], [e, -e], [1, 0, 1]], [[e, -e], [-e, -e], [0, -1, 1]], [[-e, -e], [-e, e], [-1, 0, 1]]]) m.flat(f, [[u + a[0], o + a[1], y1 + k], [u + b[0], o + b[1], y1 + k], [u, o, tip]], out, look); }

const hexesOf = (...l) => l.map(lin);
// A wall of field stones laid dry, along [u, o] points: close to, every stone fitted to the next with the dark showing between, and a row of rounder ones along its head.
const DRY = { tones: hexesOf(0x7f7a70, 0x736e65, 0x8c8679, 0x67635b, 0x857c6c, 0x79746a), look: of('rubble', 0x7b7467), mortar: of('concrete', 0x3c372e), size: [0.19, 0.2], big: 0.07, joint: 0.01, swell: 0.055, round: 0.35, grain: 0.05, vary: 0.34, stain: null, lichen: { color: lin(0xa9ab8d), much: 0.14 } };
// A dry wall along [u, o] places with rounded stones along its top, seen from both sides. foot: the ground's height so many metres along it; high: how high it stands over that; tones: its stones' colours.
export function cobbleTopWall(m, f, line, { foot, high, wide = 0.5, seed = 1, tones = DRY.tones }) {
  let gone = 0; line.slice(1).forEach((q, i) => {
    const p = line[i], P = f.at(p[0], p[1], 0), Q = f.at(q[0], q[1], 0), g = new Frame(P[0], P[2], Q[0] - P[0], Q[2] - P[2]), L = Math.hypot(Q[0] - P[0], Q[2] - P[2]), h = wide / 2, a = foot(gone), b = foot(gone + L), t = high - (m.level > 2 ? 0.1 : 0);
    for (const s of [1, -1]) { const k = s > 0 ? g : g.back(L, 0), [c, d] = s > 0 ? [a, b] : [b, a]; granite(m, k, { u0: -0.01, u1: L + 0.01, o: h - 0.05, y0: Math.min(a, b) - 0.45, top: [[-0.01, c + t], [L + 0.01, d + t]] }, 'packed', { ...DRY, tones, seed: seed + i * 2 + s }); }
    m.flat(g, [[0, -h, a + t], [L, -h, b + t], [L, h, b + t], [0, h, a + t]], [0, 0, 1], of('concrete', 0x746e60)); for (const [u, s, y] of [[0, -1, a], [L, 1, b]]) m.flat(g, [[u, -h, y - 0.45], [u, h, y - 0.45], [u, h, y + t], [u, -h, y + t]], [s, 0, 0], DRY.look);
    for (let u = 0, j = 0; m.level > 2 && u < L - 0.05; j++) { const k = seed + i * 13 + j * 2.3, l = Math.min(0.2 + 0.28 * chance(k), L - u), y = a + ((b - a) * u) / L; boulder(m, g, u + l / 2, 0.04 * (chance(k + 3) - 0.5), y + t + 0.03, [l * 1.04, wide * 0.98, 0.2 + 0.09 * chance(k + 5)], 0.1 * (chance(k + 4) - 0.5), k + 9, { tones: DRY.tones, sides: [11, 6], square: 0.55, rough: 0.07, lichen: DRY.lichen }); u += l; } gone += L;
  });
}

// A free wall along [u, o, top] points, `wide` thick, with a rough coping; cope: what that is made of.
export function copedWall(m, f, line, y0, wide, look, cope = LOOK.coping) {
  for (let i = 1; i < line.length; i++) {
    const [a, p, h] = line[i - 1], [b, q, k] = line[i], P = f.at(a, p, 0), Q = f.at(b, q, 0), g = new Frame(P[0], P[2], Q[0] - P[0], Q[2] - P[2]), L = Math.hypot(b - a, q - p), w = wide / 2;
    for (const s of [1, -1]) {
      m.flat(g, [[0, s * w, y0], [L, s * w, y0], [L, s * w, k], [0, s * w, h]], [0, s, 0], look);
      m.flat(g, [[0, s * (w + 0.05), h], [L, s * (w + 0.05), k], [L, s * (w + 0.05), k + 0.1], [0, s * (w + 0.05), h + 0.1]], [0, s, 0], cope);
    }
    m.flat(g, [[0, -w - 0.05, h + 0.1], [L, -w - 0.05, k + 0.1], [L, w + 0.05, k + 0.1], [0, w + 0.05, h + 0.1]], [0, 0, 1], cope);
    for (const [u, y, s] of [[0, h, -1], [L, k, 1]]) m.flat(g, [[u, -w, y0], [u, w, y0], [u, w, y + 0.1], [u, -w, y + 0.1]], [s, 0, 0], look);
  }
}

// A rail of level boards along a line of places, between posts.
export function plankRail(m, f, line, y, { rows, high, look, posts, foot = null, gap = 1.25 }) {
  for (let i = 1; i < line.length; i++) {
    const [g, l] = stretch(f, line[i - 1], line[i]), n = Math.max(1, Math.round(l / gap)); for (const [a, b] of rows) m.box(g, -0.02, l + 0.02, 0, 0.035, y + a, y + b, look(a, i), { back: true, under: true });
    if (m.level > 0.5) for (let k = i > 1 ? 1 : 0; k <= n; k++) { const u = (posts && i === (posts.at ?? 1) ? posts.list[k] : (l * k) / n); if (u === undefined) break; m.box(g, u - 0.045, u + 0.045, -0.09, 0, y, y + high, look(9, k), { back: true }); if (foot && m.level > 1) m.box(g, u - 0.05, u + 0.05, -0.1, 0.02, y, y + 0.12, foot, { back: true }); }
  }
}

// A post-and-rail fence of weathered timber over rising or falling ground: line [[u, o, y], ...], y the ground at each place; squared posts about `gap` apart, `rails` rails nailed to the side `side` of them (1: +o where the line runs towards more u). high: to the top of its top rail (St Mary's Airport, P449).
export function postAndRail(m, f, line, { high = 1.15, rails = 3, gap = 1.8, side = 1, tones = [0xb5ab98, 0xa69c89, 0xc0b7a5, 0x99907e], post = 0.06, ends = [true, true], seed = 1 } = {}) {
  const low = m.level < 2, pick = (n, g, way) => { const h = tones[Math.floor(chance(seed + n) * tones.length)]; return low ? of('boards', h) : timber(g, h, way, n * 0.37); };
  for (let i = 1; i < line.length; i++) { const [g, l] = stretch(f, line[i - 1], line[i]), y0 = line[i - 1][2], dy = line[i][2] - y0, n = Math.max(1, Math.round(l / gap)), at = (u) => y0 + (dy * u) / l;
    for (let k = i > 1 || !ends[0] ? 1 : 0; k <= n - (i === line.length - 1 && !ends[1] ? 1 : 0); k++) { const u = (l * k) / n; m.box(g, u - post, u + post, -post, post, at(u) - 0.3, at(u) + high + 0.05, pick(i * 17 + k, g, 'y'), { back: true }); }
    for (let r = 0; r < (m.level < 1 ? 1 : rails); r++) { const top = high - (r * (high - 0.1)) / rails, a = post * side, b = (post + 0.04) * side, o0 = Math.min(a, b), o1 = Math.max(a, b), d = low ? 0.13 : 0.1; for (let k = 0; k < (low ? 1 : Math.ceil(n / 2)); k++) { const p = low ? 0 : (l * k * 2) / n, q = low ? l : Math.min(l, (l * (k + 1) * 2) / n), look = pick(i * 31 + r * 7 + k, g, 'u'), P = (o, h) => [[p, o, at(p) + h], [q, o, at(q) + h]]; for (const [o, w] of [[o0, -1], [o1, 1]]) { const [A, B] = P(o, top - d), [C, D] = P(o, top); m.flat(g, [A, B, D, C], [0, w, 0], look); } for (const [h, w] of [[top, 1], [top - d, -1]]) { const [A, B] = P(o0, h), [C, D] = P(o1, h); m.flat(g, [A, B, D, C], [0, 0, w], look); } } } }
}

const SILVER = [0xa9a192, 0x9b9384, 0xb4ac9c].map((h) => of('boards', h));
// Upright silver boards from a to b ([u, o]) on two rails, n of them.
export const paleFence = (m, f, a, b, foot, high, n, seed) => { // upright boards from a to b ([u, o]), on two rails
  const A = f.at(...a, 0), B = f.at(...b, 0), l = Math.hypot(b[0] - a[0], b[1] - a[1]), g = new Frame(A[0], A[2], B[0] - A[0], B[2] - A[2]); if (m.level < 2) { for (const s of [1, -1]) m.flat(g, [[0, 0, foot], [l, 0, foot], [l, 0, foot + high], [0, 0, foot + high]], [0, s, 0], SILVER[0]); return; }
  for (let i = 0; i < n; i++) m.box(g, (l * i) / n + 0.012, (l * (i + 1)) / n - 0.012, -0.01, 0.012, foot + 0.05, foot + high * (0.95 + 0.07 * chance(seed + i)), SILVER[i % 3], { back: true }); for (const h of [0.22, 0.75]) m.box(g, 0, l, -0.05, -0.01, foot + high * h, foot + high * h + 0.07, SILVER[1], { back: true, under: true });
};

const GREYED = [0x9a8272, 0x8c7566, 0xa68f7f, 0x7f6a5c];
const FENCE = of('boards', 0x9a8068);
// A close fence of greyed upright boards along [u, o] places, from height y0 to y1.
export function closeFence(m, f, line, y0, y1, seed, { look = FENCE, tones = GREYED } = {}) {
  for (let i = 1; i < line.length; i++) { const A = f.at(...line[i - 1], 0), B = f.at(...line[i], 0), g = new Frame(A[0], A[2], B[0] - A[0], B[2] - A[2]), l = Math.hypot(B[0] - A[0], B[2] - A[2]); if (m.level < 3) { m.box(g, 0, l, -0.05, 0.05, y0, y1, look, { back: true }); continue; } for (const s of [1, -1]) { const h = s > 0 ? g : new Frame(B[0], B[2], A[0] - B[0], A[2] - B[2]); boards(m, h, { u0: 0, u1: l, o: 0.03, y0, top: [[0, y1], [l, y1]], tones, look, wide: 0.14, seed: seed + i + s }); } m.box(g, 0, l, -0.07, 0.07, y1, y1 + 0.04, timber(g, 0xa9978a, 'u', i), { under: true, back: true }); }
}

// A garden gate of upright boards from a to b, its top in a shallow curve.
export function boardGate(m, f, a, b, o, y, woods = [0xb98f68, 0xa97f5a, 0xc39a73]) { const n = 7, w = (b - a) / n; for (let i = 0; i < n; i++) { const k = (i + 0.5) / n - 0.5; post(m, f, a + i * w + 0.01, a + (i + 1) * w - 0.015, o - 0.02, o + 0.02, y, y + 1.18 - 0.5 * k * k, woods[i % 3]); } for (const h of [0.25, 0.9]) post(m, f, a, b, o - 0.06, o - 0.02, y + h, y + h + 0.09, 0xab815c, 'u'); }

// A small painted gate of boards whose tops make one round arch between two straight uprights (P1146): u0 to u1 at o, its foot at y; high: to the top of its uprights, up: how much higher the arch stands.
export function archedGate(m, f, u0, u1, o, y, { high = 0.55, up = 0.2, n = 7, look = gloss(0x3f7fc4), iron = gloss(0x8d8f8e, 'grey') } = {}) {
  const T = 0.035, e = 0.075, a = u0 + e, b = u1 - e, w = (b - a) / n, mid = (a + b) / 2, top = (u) => y + high - 0.02 + (up + 0.02) * Math.sqrt(Math.max(0, 1 - ((u - mid) / ((b - a) / 2 + 0.01)) ** 2)), box = (p, q, r, s, t, v) => m.box(f, p, q, r, s, t, v, look, { back: true, under: true });
  if (m.level < 2) { m.box(f, u0, u1, o, o + T, y, y + high + up * 0.7, look, { back: true }); return; } box(u0, a, o, o + T, y, y + high); box(b, u1, o, o + T, y, y + high);
  for (let i = 0; i < n; i++) for (const [p, q, d] of [[a + i * w + 0.008, a + (i + 0.5) * w, 0], [a + (i + 0.5) * w, a + (i + 1) * w - 0.008, 0]]) { const r = o + 0.006 + d, s = o + T - 0.006; m.flat(f, [[p, s, y + 0.05], [q, s, y + 0.05], [q, s, top(q)], [p, s, top(p)]], [0, 1, 0], look); m.flat(f, [[p, r, y + 0.05], [q, r, y + 0.05], [q, r, top(q)], [p, r, top(p)]], [0, -1, 0], look); m.flat(f, [[p, r, top(p)], [q, r, top(q)], [q, s, top(q)], [p, s, top(p)]], [0, 0, 1], look); }
  for (const h of [0.12, high * 0.72]) box(a, b, o - 0.02, o + 0.004, y + h, y + h + 0.07); if (m.level > 2) m.box(f, u0 + 0.01, u0 + 0.28, o + T, o + T + 0.006, y + high * 0.72, y + high * 0.72 + 0.03, iron, { under: true });
}

// Rough blocks with worn edges laid end to end along the top of a parapet, no two as high: line [[u, y], ...] is what they lie on, in the wall's own frame; o0 to o1: their depth (P458, P975).
export function blockCoping(m, f, line, { o0 = -0.32, o1 = 0.06, high = 0.2, long = 0.62, tones, far = of('coursed', 0xb59c78), seed = 1 }) {
  for (let i = 1; i < line.length; i++) { const [a, p] = line[i - 1], [b, q] = line[i], n = m.level > 1 ? Math.max(1, Math.round((b - a) / long)) : 1, y = (u) => p + ((q - p) * (u - a)) / (b - a);
    for (let k = 0; k < n; k++) { const s = seed + i * 13.1 + k * 3.7, u0 = a + ((b - a) * (k + (k ? 0.18 * (chance(s) - 0.5) : 0))) / n, u1 = a + ((b - a) * (k + 1 + (k < n - 1 ? 0.18 * (chance(s + 3.7) - 0.5) : 0))) / n, c = (u0 + u1) / 2, h = high * (0.85 + 0.35 * chance(s + 1));
      if (m.level < 2) m.flat(f, [[u0, o1, y(u0)], [u1, o1, y(u1)], [u1, o1, y(u1) + high], [u0, o1, y(u0) + high]], [0, 1, 0], far), m.flat(f, [[u0, o1, y(u0) + high], [u1, o1, y(u1) + high], [u1, o0, y(u1) + high], [u0, o0, y(u0) + high]], [0, 0, 1], far), m.flat(f, [[u0, o0, y(u0)], [u1, o0, y(u1)], [u1, o0, y(u1) + high], [u0, o0, y(u0) + high]], [0, -1, 0], far);
      else boulder(m, f, c, (o0 + o1) / 2, y(c) - 0.03, [(u1 - u0) * 1.03, o1 - o0, h + 0.06], 0, s, { tones, square: 0.72, rough: 0.035, sides: [16, 8] }); } }
}

const WEATHERED = 0x928b80;
// A tall grey screen of level boards between two gardens.
export function boardScreen(m, f, u, o0, o1, y0, y1) { for (const way of [1, -1]) { const { g, s } = side(f, u, way), a = Math.min(s * o0, s * o1), b = Math.max(s * o0, s * o1), n = Math.round((y1 - y0) / 0.16); for (let i = 0; i < n; i++) m.box(g, a, b, 0, 0.02, y0 + (i * (y1 - y0)) / n, y0 + ((i + 0.95) * (y1 - y0)) / n, timber(g, [0x77736d, 0x6b6762, 0x837e77][i % 3], 'u', i), { under: true }); } for (let o = o0, n = Math.ceil((o1 - o0) / 1.8), i = 0; i <= n; i++) post(m, f, u - 0.06, u + 0.06, o0 + ((o1 - o0) * i) / n - 0.06, o0 + ((o1 - o0) * i) / n + 0.06, y0 - 0.3, y1 + 0.05, WEATHERED); }

const WHITE = gloss(0xf4f5f3);
// Painted lattice, bars laid cornerwise in a frame, over a place of a wall's frame. Further off a paler board. look: its paint.
export function lattice(m, f, u0, u1, y0, y1, o, step = 0.115, look = WHITE) {
  if (m.level < 3) { m.box(f, u0, u1, o - 0.02, o, y0, y1, look === WHITE ? gloss(0xd3d6d2) : look, { under: true, back: true }); return; }
  for (const [a, b, p, q] of [[u0, u0 + 0.03, y0, y1], [u1 - 0.03, u1, y0, y1], [u0, u1, y0, y0 + 0.03], [u0, u1, y1 - 0.03, y1]]) block(m, f, a, b, o - 0.03, o, p, q, look, { c: 0.003, back: true });
  const W = u1 - u0, H = y1 - y0, w = 0.013; for (const s of [1, -1]) for (let c = -H; c < W; c += step) { // u = c + t (or mirrored), y = t
    const t0 = Math.max(0, -c), t1 = Math.min(H, W - c); if (t1 - t0 < 0.02) continue; const at = (t, e) => [s > 0 ? u0 + c + t + e : u1 - c - t + e, o - 0.012 - (s > 0 ? 0 : 0.008), y0 + t]; for (const n of [1, -1]) m.flat(f, [at(t0, -w), at(t0, w), at(t1, w), at(t1, -w)], [0, n, 0], look); }
}

// The panels a quay's wall was cast in, standing a little proud of it, with open joints between. f: along the wall, o out to the water; top: u => y of the deck; joints: where the upright joints are;
// beds: how far the level ones lie under the deck; wet: below this height the tide has darkened them
export function castPanels(m, f, { u0, u1, o = 0, top, foot = 0.4, joints = [], beds = [0.5, 1.05], gap = 0.035, out = 0.035, tone = 0xb9b6ab, wet = 2.35, seed = 1 }) {
  if (m.level < 2) return; const near = m.level > 2, cuts = [u0, ...joints.filter((u) => u > u0 + 0.1 && u < u1 - 0.1), u1], base = lin(tone), back = { layer: LAYER.concrete, color: lin(0x47443b) }, green = lin(0x6f6a50), dark = lin(0x4a4634);
  m.flat(f, [[u0, o + 0.016, foot], [u1, o + 0.016, foot], [u1, o + 0.016, top(u1)], [u0, o + 0.016, top(u0)]], [0, 1, 0], back);
  for (let i = 1; i < cuts.length; i++) for (let j = 0; j <= beds.length; j++) {
    const a = cuts[i - 1] + gap / 2, b = cuts[i] - gap / 2, hi = (u) => (j ? top(u) - beds[j - 1] - gap : top(u) + 0.004), lo = (u) => (j < beds.length ? top(u) - beds[j] : foot), s = seed + i * 7.7 + j * 3.1, shade = 0.9 + 0.17 * chance(s), rows = near ? 4 : 2, cols = near ? Math.max(1, Math.round((b - a) / 0.5)) : 1;
    const paint = (u, y) => { const n = chance(Math.round(u * 2) * 3.1 + seed), run = chance(Math.round(u * 1.3) * 9.7 + seed) > 0.72 ? 0.2 : 0, w = Math.min(1, Math.max(0, (wet - y + 0.25 * n) / 0.5)), d = Math.min(1, Math.max(0, (wet - 0.7 - y) / 0.6)); return base.map((v, k) => { const c = v * shade * (1 - run) * (0.96 + 0.08 * n), g = c + (green[k] - c) * w * 0.55; return g + (dark[k] - g) * d * 0.8; }); };
    for (let r = 0; r < rows; r++) for (let c = 0; c < cols; c++) { const U = [a + ((b - a) * c) / cols, a + ((b - a) * (c + 1)) / cols], Y = (u, k) => lo(u) + ((hi(u) - lo(u)) * k) / rows, pts = [[U[0], r], [U[1], r], [U[1], r + 1], [U[0], r + 1]].map(([u, k]) => [u, o + out, Y(u, k)]), key = new Map(pts.map((p) => [f.at(...p).join(), paint(p[0], p[2])])); m.flat(f, pts, [0, 1, 0], { layer: LAYER.concrete, color: (p) => key.get(p.join()) ?? base }); }
    const edge = { layer: LAYER.concrete, color: base.map((v) => v * 0.55) }; for (const [u, k] of [[a, -1], [b, 1]]) m.flat(f, [[u, o, lo(u)], [u, o + out, lo(u)], [u, o + out, hi(u)], [u, o, hi(u)]], [k, 0, 0], edge); m.flat(f, [[a, o, lo(a)], [b, o, lo(b)], [b, o + out, lo(b)], [a, o + out, lo(a)]], [0, 0, -1], edge); m.flat(f, [[a, o, hi(a)], [b, o, hi(b)], [b, o + out, hi(b)], [a, o + out, hi(a)]], [0, 0, 1], { layer: LAYER.concrete, color: base });
  }
}

const STANDING = [0x7d7467, 0x6f675c, 0x877d70, 0x766a5a, 0x66615a].map((h) => of('concrete', h));
// A rough stone set on end, `high` above the ground at y and `wide` at its foot.
export function standingStone(m, f, u, o, y, high, wide, seed, tones = STANDING) { const [x, , z] = f.at(u, o, 0), n = m.level > 2 ? 11 : 6, k = m.level > 2 ? 7 : 3, look = tones[seed % tones.length], P = (i, j) => { const a = (i * 6.2832) / n, t = j / k, r = (wide / 2) * (1 - 0.35 * t ** 3) * (0.85 + 0.3 * chance(seed + (i % n) * 3.3 + Math.floor(j / 2) * 7)) * (j === k ? 0.45 : 1); return [x + Math.cos(a) * r * 1.15, y - 0.1 + (high + 0.1) * t, z + Math.sin(a) * r * 0.75]; }; if (m.level < 1) { m.box(f, u - wide / 2, u + wide / 2, o - wide / 3, o + wide / 3, y, y + high, look, { back: true }); return; }
  for (let j = 0; j < k; j++) for (let i = 0; i < n; i++) m.mesh.poly([P(i + 1, j), P(i, j), P(i, j + 1), P(i + 1, j + 1)], { ...look, color: look.color.map((v) => v * (0.88 + 0.24 * chance(seed + i * 5 + j * 11))) }); m.mesh.poly(Array.from({ length: n }, (_, i) => P(n - i, k)), look); }

// A field gate of weathered boards between u0 and u1, hung at u0: level rails, an upright at each end and in the middle, a long brace up to the middle one; a stout post at either side (posts: [left, right], false leaves one out), rope round the head of the one it shuts on. mid: where its middle upright stands; stout: half the posts' width.
export function barGate(m, f, u0, u1, o, y, { high = 1.1, mid = (u0 + u1) / 2, rails = 5, hexes = [0x8f877a, 0x81786b, 0x9b9385, 0x756c60], posts = [true, true], stout = 0.085, rope = true } = {}) {
  if (m.level < 1) return; const near = m.level > 2, wood = (i, way) => timber(f, hexes[i % hexes.length], way, i * 1.7), bar = (a, b, p, q, lo, hi, i, way) => (near ? block(m, f, a, b, p, q, lo, hi, wood(i, way), { c: 0.008, back: true }) : m.box(f, a, b, p, q, lo, hi, { layer: LAYER.boards, color: lin(hexes[i % hexes.length]) }, { under: true, back: true }));
  for (let i = 0; i < rails; i++) { const t = rails > 1 ? i / (rails - 1) : 1, w = i === rails - 1 ? 0.11 : 0.085, h = y + 0.16 + (high - 0.16 - w) * t ** 0.85; bar(u0, u1, o - 0.018, o + 0.018, h, h + w, i, 'u'); }
  if (m.level < 2) return; for (const [i, u] of [u0 + 0.05, mid, u1 - 0.05].entries()) bar(u - 0.05, u + 0.05, o + 0.018, o + 0.05, y + 0.1, y + high + (i === 1 ? 0.07 : 0.03), i + 2, 'y');
  const B = [[Math.max(u0 + 0.1, mid - high * 1.35), y + 0.2], [mid - 0.03, y + high - 0.03]], l = Math.hypot(B[1][0] - B[0][0], B[1][1] - B[0][1]), dx = (-(B[1][1] - B[0][1]) / l) * 0.045, dy = ((B[1][0] - B[0][0]) / l) * 0.045; for (const [k, s] of [[o + 0.046, 1], [o - 0.02, -1]]) m.flat(f, [[B[0][0] - dx, k, B[0][1] - dy], [B[1][0] - dx, k, B[1][1] - dy], [B[1][0] + dx, k, B[1][1] + dy], [B[0][0] + dx, k, B[0][1] + dy]], [0, s, 0], wood(3, 'u'));
  for (const [i, u] of [u0 - 0.13, u1 + 0.13].entries()) if (posts[i]) bar(u - stout, u + stout, o - 0.08, o + 0.08, y - 0.5, y + high + 0.1 + 0.07 * i, i + 1, 'y');
  if (near && rope) { const R = { layer: LAYER.render, color: lin(0xcfcac0) }, a = (k) => f.at(u1 + 0.02 + 0.03 * Math.sin(k * 2.1), o + 0.09, y + high - k * 0.11); for (let k = 0; k < 7; k++) m.mesh.bar(a(k), a(k + 1), 0.016, R, 5); m.mesh.bar(f.at(u1 - 0.1, o + 0.07, y + high - 0.06), f.at(u1 + 0.22, o + 0.1, y + high - 0.1), 0.014, R, 5); }
}

const SILVERED = 0x8b8272;
// A garden gate of old boards between two posts, a row of square openings under its top rail (P1152). u0, u1: the gap; y: the ground.
export function openTopGate(m, f, u0, u1, o, y, high = 1.15, hex = SILVERED) {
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

// A garden gate of painted pales between two places [u, o], shut, seen best from its left as you go from the first to the second: wide pales on two rails, their tops in a low arch, a broad post board at each end (P1226, P1327, P1266). high: at the middle of the arch; pales: how many.
export function palingGate(m, f, [u0, o0], [u1, o1], y, high, { paint, pales = 7, arch = 0.14, post = 0.1 } = {}) {
  const A = xz(f, u0, o0), B = xz(f, u1, o1), g = new Frame(A[0], A[1], B[0] - A[0], B[1] - A[1]), L = Math.hypot(B[0] - A[0], B[1] - A[1]), rise = (u) => y + high - arch * (2 * u / L - 1) ** 2;
  if (m.level < 2) { m.box(g, 0, L, -0.03, 0.03, y + 0.04, y + high - arch * 0.4, paint, { back: true, under: true }); return; }
  for (const u of [0, L]) m.box(g, u - post / 2, u + post / 2, -0.09, 0.09, y - 0.3, y + high - arch * 0.9, paint, { back: true }); const a = post / 2 + 0.02, step = (L - 2 * a) / pales, w = step * 0.36;
  for (const h of [0.2, 0.68]) m.box(g, a, L - a, -0.05, -0.012, y + high * h, y + high * h + 0.085, paint, { back: true, under: true });
  for (let i = 0; i < pales; i++) { const u = a + step * (i + 0.5), p = rise(u - w), q = rise(u + w), F = [[u - w, p], [u + w, q]]; for (const [k, s] of [[0.012, 1], [-0.012, -1]]) m.flat(g, [[u - w, k, y + 0.05], [u + w, k, y + 0.05], [u + w, k, q], [u - w, k, p]], [0, s, 0], paint); for (const [[v, h], s] of [[F[0], -1], [F[1], 1]]) m.flat(g, [[v, -0.012, y + 0.05], [v, 0.012, y + 0.05], [v, 0.012, h], [v, -0.012, h]], [s, 0, 0], paint); m.flat(g, [[u - w, -0.012, p], [u + w, -0.012, q], [u + w, 0.012, q], [u - w, 0.012, p]], [0, 0, 1], paint); }
}

// A tall stone stood on end in a wall or by a gate, `wide` by `deep`, its head worn round (P1226). rust: [from, to], heights over its foot between which old iron has run down its outward face.
export function wornPost(m, f, u, o, y0, y1, { wide = 0.5, deep = 0.34, hex = 0xb3a594, rust, turn = 0, seed = 1 } = {}) {
  const N = m.level > 2 ? 20 : 6, UP = m.level > 2 ? [0, 0.15, 0.3, 0.42, 0.54, 0.66, 0.76, 0.84, 0.9, 0.94, 0.97, 0.99, 1] : [0, 0.5, 0.8, 0.95, 1], R = UP.length - 1, [x, , z] = f.at(u, o, 0), c = Math.cos(turn), s = Math.sin(turn), g = new Frame(x, z, f.t[0] * c - f.n[0] * s, f.t[1] * c - f.n[1] * s), H = y1 - y0, base = lin(hex), IRON = lin(0x8a4f2a);
  const at = (i, j) => { const a = ((i % N) / N) * 6.2832 + 0.2, t = UP[j], e = 0.5, w = t > 0.78 ? Math.max(0, 1 - ((t - 0.78) / 0.22) ** 2.4) ** 0.6 : 1, v = 1 + 0.05 * Math.sin(i * 1.9 + j * 1.3 + seed) + 0.04 * Math.sin(j * 2.7 + seed), q = (k) => Math.sign(k) * Math.abs(k) ** e; return [q(Math.cos(a)) * (wide / 2) * w * v * (1 - 0.1 * t), q(Math.sin(a)) * (deep / 2) * w * v, y0 - 0.3 + (H + 0.3) * t]; };
  const look = { layer: LAYER.concrete, color: ([px, py, pz]) => { const dx = px - x, dz = pz - z, a = dx * g.t[0] + dz * g.t[1], b = dx * g.n[0] + dz * g.n[1], k = 0.84 + 0.2 * Math.min(1, Math.max(0, (py - y0) / 0.5)) + 0.07 * Math.sin(px * 9 + py * 7) * Math.sin(pz * 11 - py * 5), r = rust && b > 0 && Math.abs(a + 0.03 * Math.sin(py * 9)) < wide * 0.13 && py > y0 + rust[0] && py < y0 + rust[1] ? 0.6 : 0; return base.map((v, i) => (v + (IRON[i] - v) * r) * k); }, uv: (p) => [p[0] + p[1] * 0.7, p[2] + p[1] * 0.7] };
  for (let j = 0; j < R; j++) for (let i = 0; i < N; i++) { const p = [at(i, j), at(i + 1, j), at(i + 1, j + 1), at(i, j + 1)], a = ((i + 0.5) / N) * 6.2832 + 0.2; m.flat(g, j === R - 1 ? p.slice(0, 3) : p, [Math.cos(a), Math.sin(a), UP[j] > 0.75 ? 0.9 : 0], look); }
}

// A field stone lying loose at the middle of its own frame (`turnedAt`), its underside at y0: l long, w across, h thick, its seven or eight sides rough and its top a little domed; lean: how much higher its far end (more u) lies. For a pile of slabs or a boulder that is no ball (P831, P710).
export function looseStone(m, f, y0, { l, w, h, lean = 0 }, look, seed = 1) {
  const n = m.level > 2 ? 11 : 6, c = (k) => chance(seed * 3.7 + k * 2.31), rings = m.level > 2 ? [[0.86, 0], [1, 0.3], [0.97, 0.66], [0.84, 0.92], [0.45, 1]] : [[0.95, 0], [1, 0.6], [0.7, 1]], square = (a) => Math.min(1.25, 1 / Math.max(Math.abs(Math.cos(a)), Math.abs(Math.sin(a)))), rim = Array.from({ length: n }, (_, i) => { const a = ((i + 0.35 * (c(i) - 0.5)) / n) * 6.2832; return [Math.cos(a) * square(a) * (0.4 + 0.09 * c(i + 20)) * l, Math.sin(a) * square(a) * (0.4 + 0.09 * c(i + 40)) * w]; });
  const at = (i, k) => { const [u, o] = rim[i % n], [s, t] = rings[k], g = 0.06 * h * (c(i * 3 + k * 7) - 0.5); return [u * s + g, o * s + g, y0 + h * t * (0.9 + 0.2 * c(i + k * 11)) + lean * (u * s + l / 2)]; }, top = [0, 0, y0 + h * 1.02 + (lean * l) / 2], mid = [0, 0, y0 + h / 2 + (lean * l) / 2];
  const face = (q, tone) => { const e = q.reduce((v, p) => v.map((x, i) => x + p[i] / q.length), [0, 0, 0]), a = q[1].map((v, i) => v - q[0][i]), b = q[2].map((v, i) => v - q[0][i]), x = [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]], s = Math.sign(x.reduce((v, d, i) => v + d * (e[i] - mid[i]), 0)) || 1; m.flat(f, q, x.map((v) => v * s), { ...look, color: look.color.map((v) => v * tone) }); };
  for (let i = 0; i < n; i++) { for (let k = 1; k < rings.length; k++) { const [A, B, C, E] = [at(i, k - 1), at(i + 1, k - 1), at(i + 1, k), at(i, k)], tone = 0.95 + 0.1 * c(i * 5 + k); face([A, B, C], tone); face([A, C, E], tone); } face([at(i, rings.length - 1), at(i + 1, rings.length - 1), top], 1.03); }
}

// A gate of painted upright boards on two rails, its head a shallow bow or a hollow. a, b: from where to where along u; rise: how much higher (or, below 0, lower) its middle stands than its sides.
export function picketGate(m, f, a, b, o, y, { high = 1.1, rise = 0.1, paint = gloss(0xeeeeea), gap = 0.02, boards = Math.round((b - a) / 0.14) } = {}) {
  if (m.level < 2) { m.box(f, a, b, o - 0.02, o + 0.02, y, y + high, paint, { back: true }); return; } const w = (b - a) / boards, head = (u) => y + high - Math.max(0, rise) * ((2 * (u - a)) / (b - a) - 1) ** 2 + Math.min(0, rise) * (1 - ((2 * (u - a)) / (b - a) - 1) ** 2);
  for (let i = 0; i < boards; i++) { const c = a + (i + 0.5) * w; block(m, f, c - w / 2 + gap / 2, c + w / 2 - gap / 2, o - 0.012, o + 0.012, y + 0.04, head(c), { ...paint, color: paint.color.map((v) => v * (0.95 + 0.07 * chance(a + i * 3.1))) }, { back: true, c: 0.004 }); } for (const h of [0.2, high - 0.32]) m.box(f, a, b, o - 0.045, o - 0.012, y + h, y + h + 0.09, paint, { back: true, under: true });
}

// A coping cast in place along a garden wall that bends, worn round at both its edges (the lane wall at Apple Tree, P981): line: [u, o, top] places, mitred where it turns; wide, thick: its own.
export function castCoping(m, f, line, { wide = 0.5, thick = 0.11, look = of('concrete', 0x8f887b) } = {}) {
  const n = line.length - 1, dir = (i) => Math.atan2(line[i + 1][1] - line[i][1], line[i + 1][0] - line[i][0]), cut = line.map(([u, o, y], i) => { const a = dir(Math.max(0, i - 1)), b = dir(Math.min(n - 1, i)), t = Math.atan2(Math.sin(b - a), Math.cos(b - a)) / 2, k = 1 / Math.cos(t); return ([d, h]) => [u - Math.sin(a + t) * d * k, o + Math.cos(a + t) * d * k, y + h]; });
  const h = wide / 2, c = m.level > 1 ? thick * 0.45 : 0, edge = [[-h, -thick], ...(c ? [[-h, -c], [-h + c * 1.4, 0], [h - c * 1.4, 0], [h, -c]] : [[-h, 0], [h, 0]]), [h, -thick], [-h, -thick]];
  for (let i = 0; i < n; i++) { const t = dir(i); for (let j = 1; j < edge.length; j++) { const p = edge[j - 1], q = edge[j], d = q[0] - p[0], y = q[1] - p[1], out = [-Math.sin(t) * -y, Math.cos(t) * -y, d]; m.flat(f, [cut[i](p), cut[i + 1](p), cut[i + 1](q), cut[i](q)], out, look); } }
  for (const [i, s] of [[0, -1], [n, 1]]) m.flat(f, edge.slice(0, -1).map((e) => cut[i](e)), [s * Math.cos(dir(Math.min(i, n - 1))), s * Math.sin(dir(Math.min(i, n - 1))), 0], look);
}

// A garden gate of pales cut to points with daylight between them, on two rails with a brace up from the foot of its left side, between two square posts (Plains, P1681). u0, u1: the gap between its posts; high: to the pales' points; pales: how many;
// post: how thick the posts are; twin: a second post beside the right one.
export function pointedGate(m, f, u0, u1, o, y, { high = 0.96, pales = 7, wide = 0.1, post = 0.13, twin = true, paint = gloss(0x1b1c1d, 'black') } = {}) {
  const e = 0.06; for (const [a, b] of [[u0 - post, u0], [u1, u1 + post], ...(twin && m.level > 1 ? [[u1 + post + 0.015, u1 + post * 1.7]] : [])]) m.box(f, a, b, o - post / 2, o + post / 2, y - 0.3, y + high + 0.02, paint, { back: true });
  if (m.level < 2) { m.box(f, u0, u1, o - 0.02, o + 0.02, y + 0.05, y + high - 0.06, { ...paint, whole: true }, { back: true }); return; }
  for (const h of [0.24, high - 0.26]) m.box(f, u0 + 0.01, u1 - 0.01, o - 0.05, o - 0.012, y + h, y + h + 0.085, paint, { back: true, under: true });
  const a = [u0 + 0.08, y + 0.32], b = [u1 - 0.04, y + high - 0.24], t = 0.045, q = [[a[0], a[1] - t], [b[0], b[1] - t], [b[0], b[1] + t], [a[0], a[1] + t]]; for (const [d, s] of [[-0.014, 1], [-0.048, -1]]) m.flat(f, q.map(([u, v]) => [u, o + d, v]), [0, s, 0], paint); m.flat(f, [[...q[3].slice(0, 1), o - 0.048, q[3][1]], [q[2][0], o - 0.048, q[2][1]], [q[2][0], o - 0.014, q[2][1]], [q[3][0], o - 0.014, q[3][1]]], [0, 0, 1], paint);
  for (let i = 0; i < pales; i++) { // each pale a flat board under a point
    const c = u0 + e + ((i + 0.0) * (u1 - u0 - 2 * e)) / (pales - 1), h = wide / 2, top = y + high - 0.015 * chance(i * 3.7 + u0), look = { ...paint, color: paint.color.map((v) => Math.min(v * (0.85 + 0.4 * chance(i * 1.9 + u0)), Math.max(v, 0.98))) }, line = [[c - h, y + 0.05], [c + h, y + 0.05], [c + h, top - 0.12], [c, top], [c - h, top - 0.12]];
    for (const [d, s] of [[0.012, 1], [-0.012, -1]]) m.flat(f, line.map(([u, v]) => [u, o + d, v]), [0, s, 0], look); for (const [j, k, n] of [[1, 2, [1, 0, 0]], [2, 3, [0.7, 0, 0.7]], [3, 4, [-0.7, 0, 0.7]], [4, 0, [-1, 0, 0]]]) m.flat(f, [[line[j][0], o + 0.012, line[j][1]], [line[j][0], o - 0.012, line[j][1]], [line[k][0], o - 0.012, line[k][1]], [line[k][0], o + 0.012, line[k][1]]], n, look);
  }
}

// A painted picket fence along a line of [u, o]: flat boards with a hand's gap on two rails, and a post at each end of every stretch. There from every distance, as one thin board far off.
export function paintedFence(m, f, line, y, { high = 0.95, paint = gloss(0x86a9bf), gap = 0.155, wide = 0.1, post = high + 0.06 } = {}) {
  for (let i = 1; i < line.length; i++) {
    const A = f.at(...line[i - 1], 0), B = f.at(...line[i], 0), g = new Frame(A[0], A[2], B[0] - A[0], B[2] - A[2]), L = Math.hypot(B[0] - A[0], B[2] - A[2]); for (const u of m.level > 1 ? [0, L] : []) m.box(g, u - 0.055, u + 0.055, -0.06, 0.05, y - 0.3, y + post, paint, { back: true });
    if (m.level < 2) { m.box(g, 0, L, -0.02, 0.02, y + 0.05, y + high, { ...paint, color: paint.color.map((v) => v * 0.85) }, { back: true }); continue; }
    for (const r of [0.2, high - 0.28]) m.box(g, 0, L, -0.05, -0.012, y + r, y + r + 0.08, paint, { back: true, under: true }); const n = Math.max(1, Math.round(L / gap)); for (let j = 0; j < n; j++) { const u = ((j + 0.5) * L) / n; m.box(g, u - wide / 2, u + wide / 2, -0.012, 0.01, y + 0.04, y + high + 0.012 * Math.sin(j * 5.3 + i), { ...paint, color: paint.color.map((v) => v * (0.93 + 0.1 * chance(i * 7 + j * 1.9))) }, { back: true }); }
  }
}

const LARCH = [0x8d8272, 0x81776a, 0x978b79, 0x776e62];
// Garden fence panels of thin boards lapped one over the next, gone grey, between square posts; each panel as long as its stretch of `line` [u, o] divides into about 1.8 m.
export function panelFence(m, f, line, y, { high = 1.75, tones = LARCH } = {}) {
  for (let i = 1; i < line.length; i++) {
    const A = f.at(...line[i - 1], 0), B = f.at(...line[i], 0), g = new Frame(A[0], A[2], B[0] - A[0], B[2] - A[2]), L = Math.hypot(B[0] - A[0], B[2] - A[2]), n = Math.max(1, Math.round(L / 1.83)), d = L / n;
    if (m.level < 2) { m.box(g, 0, L, -0.03, 0.03, y, y + high, of('boards', tones[1]), { back: true }); continue; }
    for (let j = 0; j <= n; j++) m.box(g, j * d - 0.05, j * d + 0.05, -0.05, 0.05, y - 0.3, y + high + 0.06, timber(g, tones[2], 'y', j + i), { back: true });
    for (let j = 0; j < n; j++) { const a = j * d + 0.05, b = (j + 1) * d - 0.05, k = m.level > 2 ? Math.round(high / 0.13) : 1, h = high / k; for (let q = 0; q < k; q++) { const look = timber(g, tones[Math.floor(chance(i * 9 + j * 3.3 + q * 1.7) * 4)], 'u', q + j), y0 = y + 0.05 + q * h; for (const s of [1, -1]) m.flat(g, [[a, s * 0.022, y0], [b, s * 0.022, y0], [b, s * 0.008, y0 + h], [a, s * 0.008, y0 + h]], [0, s, 0.1], look); } for (const s of [1, -1]) { const o0 = s > 0 ? 0.01 : -0.035; for (const u of [a, (a + b) / 2 - 0.02, b - 0.04]) m.box(g, u, u + 0.04, o0, o0 + 0.025, y + 0.05, y + high, timber(g, tones[0], 'y', u), { back: true }); } m.box(g, a, b, -0.04, 0.04, y + high, y + high + 0.03, timber(g, tones[2], 'u', j), { back: true, under: true }); }
  }
}

const CEMENT_CAST = of('concrete', 0x8b857c);
// A garden wall rendered smooth in grey cement, bending as it goes, its top rounded over (P1573, P1564): line: [u, o, foot, top] places; wide: how thick; round: how far down the rounding reaches; ends: a round end at its [beginning, end].
export function castWall(m, f, line, { wide = 0.3, round = 0.1, look = CEMENT_CAST, cap = of('concrete', 0x9a948a), ends = [true, false] } = {}) {
  const fine = m.level > 1, h = wide / 2, n = line.length, d = line.slice(1).map((q, i) => { const p = line[i], l = Math.hypot(q[0] - p[0], q[1] - p[1]); return [(q[0] - p[0]) / l, (q[1] - p[1]) / l]; });
  const out = line.map((_, i) => { const a = d[Math.max(0, i - 1)], b = d[Math.min(n - 2, i)], s = [-(a[1] + b[1]), a[0] + b[0]], l = Math.hypot(...s), k = 1 / Math.max(0.5, (s[0] * -b[1] + s[1] * b[0]) / l); return [(s[0] / l) * k, (s[1] / l) * k]; });
  const ring = fine ? [[h, null], [h, round], [h * 0.82, round * 0.3], [h * 0.4, 0], [-h * 0.4, 0], [-h * 0.82, round * 0.3], [-h, round], [-h, null]] : [[h, null], [h, 0], [-h, 0], [-h, null]]; // across it: how far out, how far below its top; null: its foot
  const P = (i, [w, y]) => [line[i][0] + out[i][0] * w, line[i][1] + out[i][1] * w, y === null ? line[i][2] - 0.4 : line[i][3] - y];
  for (let i = 1; i < n; i++) for (let j = 1; j < ring.length; j++) { const [w, y] = ring[j - 1], [v, z] = ring[j], side = y === null || z === null, s = Math.sign(w + v); m.flat(f, [P(i - 1, ring[j - 1]), P(i, ring[j - 1]), P(i, ring[j]), P(i - 1, ring[j])], side ? [out[i][0] * s, out[i][1] * s, 0] : [out[i][0] * s * 0.3, out[i][1] * s * 0.3, 1], side ? look : cap); }
  ends.forEach((rounded, e) => { const i = e ? n - 1 : 0, t = e ? d[n - 2] : [-d[0][0], -d[0][1]], k = rounded && fine ? 6 : 1, at = (a) => { const c = Math.cos(a), s = rounded && fine ? Math.sin(a) : 0; return [line[i][0] + (out[i][0] * c + t[0] * s) * h, line[i][1] + (out[i][1] * c + t[1] * s) * h]; }; for (let j = 0; j < k; j++) { const a = at((j / k) * Math.PI), b = at(((j + 1) / k) * Math.PI), y = line[i][3] - (fine ? round * 0.6 : 0); m.flat(f, [[...a, line[i][2] - 0.4], [...b, line[i][2] - 0.4], [...b, y], [...a, y]], [t[0], t[1], 0], look); if (k > 1) m.flat(f, [[...a, y], [...b, y], [line[i][0], line[i][1], line[i][3]]], [0, 0, 1], cap); } });
}

const CONCRETE_POST = of('concrete', 0xa39d93);
// A fence of boarded panels let in between concrete posts, each panel level and stepping down with the ground (P1573, P1574). posts: [u, o, foot, top] places; gravel: how high the concrete board under each panel is; tones: its wood.
export function concretePostFence(m, f, posts, { gravel = 0.15, tones = [0x9a9186, 0x8d8479, 0xa59c90, 0x857c72], post = CONCRETE_POST, proud = 0.08, seed = 1 } = {}) {
  const wood = of('boards', tones[0]), fine = m.level > 1, near = m.level > 2;
  for (let i = 1; i < posts.length; i++) {
    const p = posts[i - 1], q = posts[i], [g, l] = stretch(f, p, q), y0 = Math.min(p[2], q[2]), y1 = Math.min(p[3], q[3]) - proud, foot = y0 + (fine ? gravel : 0);
    for (const s of [1, -1]) { const k = s > 0 ? g : g.back(l, 0); if (near) oldBoards(m, k, { u0: 0.05, u1: l - 0.05, o: 0.02, y0: foot, y1: y1 - 0.05, wide: 0.125, gap: 0.003, thick: 0.015, wood: tones, seed: seed + i * 3 + s }); m.flat(k, [[0, 0.018, y0 - 0.3], [l, 0.018, y0 - 0.3], [l, 0.018, y1], [0, 0.018, y1]], [0, 1, 0], wood); }
    if (fine) { m.box(g, 0.05, l - 0.05, -0.04, 0.045, y1 - 0.05, y1, wood, { back: true, under: true }); m.box(g, 0.05, l - 0.05, -0.025, 0.03, y0 - 0.3, foot, post, { back: true }); }
  }
  if (fine) posts.forEach(([u, o, y0, y1], i) => { const a = posts[Math.max(0, i - 1)], b = posts[Math.min(posts.length - 1, i + 1)], g = new Frame(f.at(u, o, 0)[0], f.at(u, o, 0)[2], f.at(b[0], b[1], 0)[0] - f.at(a[0], a[1], 0)[0], f.at(b[0], b[1], 0)[2] - f.at(a[0], a[1], 0)[2]); m.box(g, -0.055, 0.055, -0.055, 0.06, y0 - 0.3, y1, post, { back: true }); });
}

const SLEEPERS = [0xb0a99f, 0xa39b91, 0xbab3a8, 0x9a9389].map((c) => of('boards', c));
// A raised bed held by heavy pale beams laid on edge, one course on another (before the Watch House, P1316). line: [u, o] places; out: 1 where its face looks the way `stretch` does, -1 the other; y0, top: its foot and head; courses: how many beams high.
export function sleeperBed(m, f, line, { y0, top, courses = 3, wide = 0.2, out = 1, long = 2.4, looks = SLEEPERS, seed = 1 }) {
  for (let i = 1; i < line.length; i++) {
    const [g, L] = stretch(f, line[i - 1], line[i]), H = (top - y0) / courses, n = Math.max(1, Math.round(L / long)), a = out > 0 ? -wide : 0;
    if (m.level < 2) { m.box(g, 0, L, a, a + wide, y0, top, looks[0], { back: true }); continue; }
    for (let c = 0; c < courses; c++) for (let j = 0; j < n; j++) { const s = seed + i * 5.1 + c * 3.3 + j * 1.7, p = (L * j) / n, q = (L * (j + 1)) / n, d = 0.012 * chance(s); block(m, g, p + 0.003, q - 0.003, a - 0.01 + d, a + wide + d, y0 + H * c + 0.004, y0 + H * (c + 1) - 0.004, looks[Math.floor(chance(s + 2) * looks.length)], { c: 0.012, back: true }); }
  }
}

const SPLIT_LOG = [0x9f9485, 0x8d8273, 0xb0a696, 0x7f7467, 0xa69a88].map(lin);
// A fence of split logs set on end, side by side and bark to the land, no two as high (the beach at Old Grimsby, P1349, P1557). line: [u, o, foot, top]; each log a half round about `wide` across.
export function logFence(m, f, line, { wide = 0.24, seed = 1, looks = SPLIT_LOG, vary = 0.16 } = {}) {
  for (let i = 1; i < line.length; i++) {
    const [u0, p0, a0, b0] = line[i - 1], [u1, p1, a1, b1] = line[i], [g, L] = stretch(f, [u0, p0], [u1, p1]), flat = { layer: LAYER.boards, color: looks[0].map((v, k) => (v + looks[1][k]) / 2) };
    if (m.level < 2) { for (const s of [1, -1]) m.flat(g, [[0, s * 0.08, a0], [L, s * 0.08, a1], [L, s * 0.08, b1], [0, s * 0.08, b0]], [0, s, 0], flat); m.flat(g, [[0, -0.08, b0], [L, -0.08, b1], [L, 0.08, b1], [0, 0.08, b0]], [0, 0, 1], flat); continue; }
    const near = m.level > 2, n = Math.max(1, Math.round(L / (near ? wide : wide * 2))), N = near ? 6 : 2; let u = 0; const ws = Array.from({ length: n }, (_, j) => 0.7 + 0.6 * chance(seed + i * 7 + j * 2.3)), sum = ws.reduce((a, b) => a + b, 0);
    for (let j = 0; j < n; j++) {
      const s = seed + i * 11.7 + j * 3.1, w = (ws[j] / sum) * L, c = u + w / 2, t = c / L, foot = a0 + (a1 - a0) * t, top = b0 + (b1 - b0) * t + vary * (chance(s) - 0.55), r = w / 2 + 0.012, out = near ? 0.09 + 0.07 * chance(s + 1) : 0.1, lean = near ? 0.03 * (chance(s + 2) - 0.5) : 0, tone = looks[Math.floor(chance(s + 3) * looks.length)].map((v) => v * (0.85 + 0.3 * chance(s + 4))), look = { layer: LAYER.boards, color: tone }; u += w;
      const P = (k, y, d = 1) => { const q = Math.PI * (1 - k / N); return [c + r * Math.cos(q) * d + lean * (y - foot), -0.06 + out * 1.3 * Math.sin(q) * d, y]; }, ring = Array.from({ length: N + 1 }, (_, k) => k);
      for (let k = 0; k < N; k++) { const a = P(k, foot), b = P(k + 1, foot), m2 = Math.PI * (1 - (k + 0.5) / N); m.flat(g, [a, b, P(k + 1, top), P(k, top)], [Math.cos(m2), Math.sin(m2), 0], look); }
      m.flat(g, [P(0, foot), P(N, foot), P(N, top), P(0, top)], [0, -1, 0], look); m.flat(g, ring.map((k) => P(k, top)), [0, 0, 1], { layer: LAYER.boards, color: tone.map((v) => v * 1.15) });
    }
  }
}

// One great slab of old granite, weathered and lichened, lying on other stones: the lid of a burial chamber, a fallen standing stone. Along f's u from 0 to `long`: top and under are lines of [u, y], its crest and its belly; deep: [u, across] how far it runs from front to back, its middle at o. tone: linear colour.
export function greatSlab(m, f, { long, o = 0, top, under, deep, tone, pale = 0.5, moss = 0.35, rough = 0.05, seed = 1 }) {
  const near = m.level > 2, rows = near ? Math.round(long / 0.06) : m.level > 1 ? 14 : 7, cols = near ? 64 : m.level > 1 ? 14 : 8, T = lineAt(top), B = lineAt(under), D = lineAt(deep), mid = (a, b, t) => a.map((v, i) => v + (b[i] - v) * t), two = (x, y, s) => noise(x, y, s) * 0.6 + noise(x * 2.7, y * 2.7, s + 1) * 0.4, hold = (v) => Math.min(1, Math.max(0, v));
  const at = (i, j) => { const t = i / rows, u = long * t, a = ((j % cols) / cols) * 6.28318, e = 2.5, c = Math.cos(a), s = Math.sin(a), k = (Math.abs(c) ** e + Math.abs(s) ** e) ** (-1 / e), end = Math.min(1, (1 - Math.abs(2 * t - 1) ** 14) ** 0.5), h = (T(u) - B(u)) / 2, y = (T(u) + B(u)) / 2, d = D(u) / 2, n = near ? 1 + (rough * 2.2 * (two(u * 1.7 + c * 1.3 + 9, s * 1.5 + 9, seed) - 0.5) + rough * 0.9 * (two(u * 6 + c * 4 + 30, s * 5 + 30, seed + 4) - 0.5)) / Math.max(0.3, h) : 1, sl = Math.max(0, s) ** 2 * 0.3; return [u, o + c * k * d * end * n * (1 - sl), y + s * k * h * (0.25 + 0.75 * end) * n]; };
  const dye = (i, j, [u, p, y]) => { const q = u + 3, w = y * 1.3 - p * 0.8 + 9, dark = hold((two(q * 5, w * 5, seed + 7) - 0.56) * 5), P = hold((two(q * 7, w * 8, seed + 11) - 0.82 + 0.5 * pale) * 7), G = hold((two(q * 5, w * 6, seed + 17) - 0.84 + 0.5 * moss) * 5), lit = 0.78 + 0.3 * hold((y - B(u)) / Math.max(0.2, T(u) - B(u))); return mid(mid(mid(tone.map((v) => v * lit * (0.86 + 0.28 * noise(q * 9, w * 9, seed + 3))), LICHENS.dark, dark * 0.5), LICHENS.moss, G * 0.55), LICHENS.pale, P * 0.55); };
  sheet(m, f, rows, cols, at, near ? dye : (i, j, p) => mid(tone, LICHENS.pale, 0.12).map((v) => v * (p[2] > (T(p[0]) + B(p[0])) / 2 ? 1 : 0.8)), { round: true, from: [long / 2, o, (T(long / 2) + B(long / 2)) / 2], layer: LAYER.concrete, uv: ([u, p, y]) => [u + p * 0.3, y * 1.4 + p] });
  const end = (i) => { const q = Array.from({ length: cols }, (_, j) => at(i, j)); m.flat(f, q, [i ? 1 : -1, 0, 0], { layer: LAYER.concrete, color: tone.map((v) => v * 0.8) }); }; end(0); end(rows);
}

// Short ends of old logs stood along the edge of a track to keep wheels off the grass (P541, P53): each [u, o, ground, height].
export function logStumps(m, f, list, { r = 0.06, look = of('boards', 0x8d8270), top = of('concrete', 0xa3967f) } = {}) {
  if (m.level < 1) return; list.forEach(([u, o, y, high], i) => { const [x, , z] = f.at(u, o, 0), n = m.level > 2 ? 9 : 5, k = r * (0.85 + 0.35 * chance(i * 3.1)); m.mesh.lathe({ x, z, sides: n, rings: [[k, y - 0.2], [k * 0.96, y + high - 0.015], [k * 0.85, y + high]], ...look }); m.mesh.lathe({ x, z, sides: n, rings: [[k * 0.85, y + high], [0.005, y + high + 0.004]], ...top }); });
}
// A five-barred field gate of dark boards with crossed braces to its middle upright, from [u, o] to [u, o], and the squared posts it hangs between (P541). y: [the ground at each end]; high: to the top of its top rail.
export function bracedGate(m, f, from, to, y, { high = 1.1, hex = 0x4f463a, posts = [true, true], post = 0x8f836f, stout = 0.075, tall = 1.25 } = {}) {
  const [g, L] = stretch(f, from, to), lean = ([u, o, h]) => [u, o, h + y[0] + ((y[1] - y[0]) * u) / L], wood = (way, n) => timber(g, hex, way, n); if (m.level < 1) return;
  const bar = (a, b, p, q, lo, hi, n, way) => (m.level > 2 ? block(m, g, a, b, p, q, lo, hi, wood(way, n), { c: 0.006, back: true, way: lean }) : m.box(g, a, b, p, q, lo + y[0], hi + y[0], of('boards', hex), { under: true, back: true }));
  [0.14, 0.33, 0.54, 0.78, 1].forEach((t, i) => bar(0.02, L - 0.02, -0.016, 0.016, high * t - 0.085, high * t, i, 'u')); for (const u of [0.02, L / 2 - 0.045, L - 0.11]) bar(u, u + 0.09, -0.04, -0.016, 0.06, high + 0.02, u, 'y');
  if (m.level > 1) for (const [a, b, p, q] of [[0.1, L / 2, 0.1, high - 0.04], [0.1, L / 2, high - 0.04, 0.1], [L / 2, L - 0.1, high - 0.04, 0.1]]) { const l = Math.hypot(b - a, q - p), dx = (-(q - p) / l) * 0.042, dy = ((b - a) / l) * 0.042; for (const [k, s] of [[0.03, 1], [-0.03, -1]]) m.flat(g, [[a - dx, k, p - dy], [b - dx, k, q - dy], [b + dx, k, q + dy], [a + dx, k, p + dy]].map(lean), [0, s, 0], of('boards', hex)); }
  for (const [i, u] of [-0.1, L + 0.1].entries()) if (posts[i]) m.box(g, u - stout, u + stout, -stout, stout, y[i] - 0.4, y[i] + tall, of('boards', post), { back: true });
}

// A tall garden gate of painted upright boards with a panel of lattice over them and a shallow arch for a head, shut between two posts of its own (Periglis Cottage, P51). u0, u1: from post to post at o; split: how much of its height is boards.
export function latticeGate(m, f, u0, u1, o, y, { high = 1.7, split = 0.6, arch = 0.07, paint = gloss(0xc9c8b8), step = 0.1 } = {}) {
  if (m.level < 1) return; const mid = y + high * split, top = (u) => y + high - arch * (1 - Math.sin((Math.PI * (u - u0)) / (u1 - u0))), B = (a, b, p, q, c, d) => block(m, f, a, b, o + p, o + q, c, d, paint, { c: 0.006, back: true });
  if (m.level < 3) { m.box(f, u0, u1, o - 0.03, o + 0.03, y + 0.04, y + high - arch, paint, { under: true, back: true }); return; }
  for (const [a, b] of [[u0, u0 + 0.08], [u1 - 0.08, u1]]) B(a, b, -0.03, 0.03, y, y + high); for (const h of [y + 0.1, mid - 0.05, mid + 0.02]) B(u0 + 0.08, u1 - 0.08, -0.03, 0.02, h, h + 0.08);
  const n = Math.round((u1 - u0 - 0.16) / 0.125); for (let i = 0; i < n; i++) { const a = u0 + 0.08 + ((u1 - u0 - 0.16) * i) / n; B(a + 0.006, a + (u1 - u0 - 0.16) / n - 0.006, -0.012, 0.012, y + 0.05, mid - 0.02); }
  const parts = 8; for (let i = 0; i < parts; i++) { const a = u0 + 0.08 + ((u1 - u0 - 0.16) * i) / parts, b = u0 + 0.08 + ((u1 - u0 - 0.16) * (i + 1)) / parts, p = top(a), q = top(b); m.flat(f, [[a, o + 0.025, p - 0.09], [b, o + 0.025, q - 0.09], [b, o + 0.025, q], [a, o + 0.025, p]], [0, 1, 0], paint); m.flat(f, [[a, o - 0.025, p - 0.09], [b, o - 0.025, q - 0.09], [b, o - 0.025, q], [a, o - 0.025, p]], [0, -1, 0], paint); m.flat(f, [[a, o + 0.025, p], [b, o + 0.025, q], [b, o - 0.025, q], [a, o - 0.025, p]], [0, 0, 1], paint); }
  const a = u0 + 0.08, W = u1 - u0 - 0.16, lo = mid + 0.1, H = y + high - arch - 0.06 - lo, w = 0.014; for (const s of [1, -1]) for (let c = -H; c < W; c += step) { const t0 = Math.max(0, -c), t1 = Math.min(H, W - c); if (t1 - t0 < 0.02) continue; const P = (t, e) => [s > 0 ? a + c + t + e : a + W - c - t + e, o + 0.006 * s, lo + t]; for (const k of [1, -1]) m.flat(f, [P(t0, -w), P(t0, w), P(t1, w), P(t1, -w)], [0, k, 0], paint); }
}

// Rough boulders set along the top of a wall, no two alike, some lying and some stood on edge against each other (P1284, P1285): line as in `roughWall`, [u, o, foot, top]; they sit on the heights `top`. wide: of the wall they lie across; upright: how many of them stand, 0 to 1; tall: their height times this; gap: bare mortar left between them, about so much on average. Close to, and bigger and fewer from the middle distance.
export function boulderCope(m, f, line, { wide = 0.5, tones = [0x9c8f80, 0x8a7d6f, 0xaa9d8d, 0x7c7064, 0xa08c78].map(lin), upright = 0.3, long = [0.3, 0.7], tall: stand = 1, gap = 0, seed = 1 } = {}) {
  if (m.level < 2) return; const k = m.level > 2 ? 1 : 1.5; let n = 0;
  for (let i = 1; i < line.length; i++) { const [a, p, , h] = line[i - 1], [b, q, , e] = line[i], L = Math.hypot(b - a, q - p), turn = Math.atan2(q - p, b - a), nu = (q - p) / L, no = -(b - a) / L;
    for (let d = 0; d < L - 0.1; n++) { const c = (v) => chance(seed + n * 3.7 + v), up = c(1) < upright, l = (up ? 0.24 + 0.14 * c(2) : long[0] + (long[1] - long[0]) * c(2)) * k, tall = (up ? 0.42 + 0.2 * c(3) : 0.2 + 0.2 * c(3)) * stand, t = Math.min(1, (d + l / 2) / L); boulder(m, f, a + (b - a) * t + nu * wide * 0.5, p + (q - p) * t + no * wide * 0.5, h + (e - h) * t + tall * 0.34, [l * 1.1, wide * (0.85 + 0.35 * c(4)), tall], turn + 0.35 * (c(5) - 0.5), seed + n, { tones, sides: [9, 6], square: 0.45, rough: 0.1, cut: 5 }); d += l * 0.97 + gap * 2 * c(9); } }
}

// Short square posts with one slack rope looped from head to head, along a garden path (Island Fish). line: [u, o, y] of each post's foot; high: a post's height; sag: how far the rope hangs in the middle.
export function ropePosts(m, f, line, { high = 0.5, sag = 0.16, hex = 0x8b7a66, rope = of('render', 0xb9a980) } = {}) {
  if (m.level < 2) return; const k = m.level > 2 ? 9 : 4; line.forEach(([u, o, y], i) => { m.box(f, u - 0.045, u + 0.045, o - 0.045, o + 0.045, y - 0.25, y + high, timber(f, hex, 'y', i), { back: true }); if (!i) return; const [a, b, c] = line[i - 1], at = (t) => f.at(a + (u - a) * t, b + (o - b) * t, c + (y - c) * t + high - 0.07 - sag * 4 * t * (1 - t)); for (let j = 0; j < k; j++) m.mesh.bar(at(j / k), at((j + 1) / k), 0.011, rope, 5); });
}

const GALVANISED_STRAP = gloss(0xc3c7c8, 'grey');
// A tall close-boarded door in a yard wall, hung on two galvanised tee hinges, with a sliding bolt at its other side (P515). a, b: from where to where along u; hinge: -1 on the left, 1 on the right; straps: how high its hinges are, as shares of it.
export function strapGate(m, f, a, b, o, y0, y1, paint, { hinge = -1, boards = 7, straps = [0.14, 0.86], long = 0.62, bolt = 0.66, metal = GALVANISED_STRAP, seed = 1 } = {}) {
  if (m.level < 2) { m.box(f, a, b, o - 0.03, o + 0.03, y0, y1, paint, { back: true }); return; } const w = (b - a) / boards, near = m.level > 2;
  m.box(f, a, b, o - 0.03, o + 0.004, y0, y1 - 0.01, paint, { back: true }); for (let i = 0; i < boards; i++) block(m, f, a + i * w + 0.0025, a + (i + 1) * w - 0.0025, o, o + 0.028, y0, y1 + 0.004 * chance(i + seed), { ...paint, color: paint.color.map((v) => v * (0.94 + 0.12 * chance(i * 2.7 + seed))) }, { c: 0.004 }); if (!near) return;
  const e = hinge < 0 ? a : b, s = -hinge, l = (b - a) * long, F = o + 0.033, L = (pts) => m.flat(f, pts.map(([u, y]) => [e + s * u, F, y]), [0, 1, 0], metal); for (const k of straps) { const y = y0 + (y1 - y0) * k; L([[0.06, y - 0.032], [l * 0.6, y - 0.012], [l * 0.6, y + 0.012], [0.06, y + 0.032]]); L([[0, y - 0.075], [0.055, y - 0.075], [0.055, y + 0.075], [0, y + 0.075]]); m.mesh.bar(f.at(e + s * 0.058, F, y - 0.055), f.at(e + s * 0.058, F, y + 0.055), 0.009, metal, 8); for (const u of [0.11, 0.24, 0.38]) if (u < l * 0.6) m.mesh.bar(f.at(e + s * u, F, y), f.at(e + s * u, F + 0.005, y), 0.007, paint, 6); }
  const y = y0 + (y1 - y0) * bolt, q = hinge < 0 ? b : a; L([[Math.abs(q - e) - 0.2, y - 0.02], [Math.abs(q - e) - 0.02, y - 0.02], [Math.abs(q - e) - 0.02, y + 0.02], [Math.abs(q - e) - 0.2, y + 0.02]]); m.mesh.bar(f.at(q + hinge * 0.22, F + 0.012, y), f.at(q - hinge * 0.02, F + 0.012, y), 0.008, metal, 8); m.mesh.bar(f.at(q + hinge * 0.12, F + 0.012, y), f.at(q + hinge * 0.12, F + 0.02, y - 0.05), 0.006, metal, 6);
}

// A line of [x, z, y] places measured along itself: how long it is, the place so far along it, and a frame there turned the way it runs.
const along = (E) => { const D = [0]; for (let i = 1; i < E.length; i++) D.push(D[i - 1] + Math.hypot(E[i][0] - E[i - 1][0], E[i][1] - E[i - 1][1])); const all = D.at(-1), spot = (d) => { let i = 1; while (i < E.length - 1 && d > D[i]) i++; const t = (d - D[i - 1]) / (D[i] - D[i - 1]); return E[i].map((v, j) => E[i - 1][j] + (v - E[i - 1][j]) * t); }; return { all, spot, turned: (c) => { const w = Math.max(0.01, Math.min(0.14, c, all - c)), A = spot(c - w), B = spot(c + w); return new Frame((A[0] + B[0]) / 2, (A[1] + B[1]) / 2, B[0] - A[0], B[1] - A[1]); } }; };

// A garden wall of field stones in broad pointing that follows its line round a corner, both faces built, its top of flat stones bedded level in mortar (P515). line: [u, o, top] places; face: the masonry of its sides, as `laidWall` has it; caps: colours (hex) of the stones on top; bed: the mortar they lie in; ends: whether its first and its last end are seen.
export function beddedWall(m, f, line, { foot, wide = 0.44, face, caps = [0x9a9080, 0x867c6d, 0xa89c89, 0x776e62, 0x8f8069], bed = of('concrete', 0xb9a98a), ends = [true, true], seed = 1 }) {
  const P = line.map(([u, o]) => xz(f, u, o)), h = wide / 2, n = line.length - 1, dir = (i) => Math.atan2(P[i + 1][1] - P[i][1], P[i + 1][0] - P[i][0]), more = (i) => (i <= 0 || i >= n ? 0 : Math.abs(Math.tan(Math.atan2(Math.sin(dir(i) - dir(i - 1)), Math.cos(dir(i) - dir(i - 1))) / 2)) * h), near = m.level > 2 && !!face.hewn;
  if (near) for (const s of [1, -1]) { // close to, its stones are laid along each face as a whole, each turned the way the wall runs where it lies, so that they go round a corner
    const E = P.map((p, i) => { const a = dir(Math.max(0, i - 1)), b = dir(Math.min(n - 1, i)), t = Math.atan2(Math.sin(b - a), Math.cos(b - a)) / 2, k = h / Math.cos(t); return [p[0] - Math.sin(a + t) * k * s, p[1] + Math.cos(a + t) * k * s, line[i][2]]; }); if (s < 0) E.reverse();
    const { all, spot, turned } = along(E), { tones, mortar, lay, pale = 0.2, cell, moss, out, grow = 0.01, rough, ...how } = face.hewn, top = (u) => spot(u)[2];
    (lay ?? fitted)({ u0: 0, u1: all, y0: foot, top }, { ...how, seed: seed + s }).forEach((r, j) => { const us = r.map((v) => v[0]), c = (Math.min(...us) + Math.max(...us)) / 2, q = turned(c); hewn(m, q, r.map(([u, y]) => [u - c, y]), { color: tones[Math.floor(chance(seed + j * 2.7 + s) * tones.length)] }, { seed: seed + j * 1.13 + s * 50, pale: pale * 2 * chance(j * 4.3 + seed), moss, cell, grow, ...(out && { out }), ...(rough && { rough }), cap: (u) => top(c + u) - 0.01 }); });
  }
  for (let i = 0; i < n; i++) {
    const [p, q] = [P[i], P[i + 1]], l = Math.hypot(q[0] - p[0], q[1] - p[1]), g = new Frame(...p, q[0] - p[0], q[1] - p[1]), a = -more(i), b = l + more(i + 1), y = (u) => line[i][2] + ((line[i + 1][2] - line[i][2]) * Math.min(1, Math.max(0, u / l))), k = m.level > 2 ? 0.03 : 0;
    for (const s of [1, -1]) laidWall(m, s > 0 ? g : g.back(0, 0), { u0: s > 0 ? a : -b, u1: s > 0 ? b : -a, o: h - (near ? 0.006 : 0), y0: foot, top: s > 0 ? [[a, y(a)], [b, y(b)]] : [[-b, y(b)], [-a, y(a)]] }, near ? { look: face.hewn.mortar } : face, 1, seed + i * 3 + s);
    m.flat(g, [[a, -h - k, y(a)], [b, -h - k, y(b)], [b, h + k, y(b)], [a, h + k, y(a)]], [0, 0, 1], bed); for (const [e, u, s] of [[ends[0] && !i, a, -1], [ends[1] && i === n - 1, b, 1]]) if (e) { const { g: c, s: w } = side(g, u, s); laidWall(m, c, { u0: -h, u1: h, y0: foot, top: [[-h, y(u)], [h, y(u)]] }, face, w, seed + 40 + s); }
  }
  if (m.level < 3) return; const { all, spot, turned } = along(P.map((p, i) => [...p, line[i][2]])); for (const [j, r] of fitted({ u0: 0, u1: all, y0: -h - 0.035, top: () => h + 0.035 }, { size: [0.3, 0.2], big: 0.2, small: 0.35, joint: 0.035, seed }).map((r) => r.map(([u, o]) => [u, Math.min(o, h + 0.035)])).entries()) { // each stone of the top by its outline, a finger's breadth proud of its bed and worn round at the edge
    const t = tint(of('concrete', caps[Math.floor(chance(seed + j * 1.7) * caps.length)]), j + seed, 0.16), c = r.reduce((v, z) => [v[0] + z[0] / r.length, v[1] + z[1] / r.length], [0, 0]), g = turned(c[0]), up = 0.014 + 0.03 * chance(j * 2.3 + seed), at = (z, e, d) => [(z[0] - c[0]) * e, -c[1] - (z[1] - c[1]) * e, spot(c[0])[2] + d]; m.flat(g, r.map((z) => at(z, 0.86, up)), [0, 0, 1], t); r.forEach((z, v) => { const w = r[(v + 1) % r.length]; m.flat(g, [at(z, 1, -0.012), at(w, 1, -0.012), at(w, 0.86, up), at(z, 0.86, up)], [(z[0] + w[0]) / 2 - c[0], c[1] - (z[1] + w[1]) / 2, 0.12], t); });
  }
}

const POST_STONE = [0x8d887b, 0x9b9687, 0x837d70].map(lin), POST_WHITE = [0xc6c6b8, 0xb4b5a6, 0xd2d1c4].map(lin), POST_BLACK = [0x3a392f, 0x47453a, 0x2f2f28].map(lin);
// A round granite post with a rounded head, as they stand in a row along a kerb (P699, P1120): grey stone blotched over with white and black lichen. u, o: its middle; y0, y1: the ground and its top; r: half its width at the head, a little more at the foot;
// pale, dark: how much of it each lichen covers, 0 to 1.
export function lichenPost(m, f, u, o, y0, y1, { r = 0.15, pale = 0.3, dark = 0.35, seed = 1 } = {}) {
  const near = m.level > 2, n = near ? 20 : m.level > 1 ? 9 : 5, H = y1 - y0 + 0.2, [x, , z] = f.at(u, o, 0), lean = [0.03 * (chance(seed * 3.1) - 0.5), 0.03 * (chance(seed * 4.7) - 0.5)], line = [[0, r * 1.14], [0.25 * H, r * 1.1], [0.5 * H, r * 1.05], [0.75 * H, r], [H - r * 0.62, r * 0.98], [H - r * 0.3, r * 0.84], [H - r * 0.1, r * 0.55], [H, 0.001]];
  const R = (h) => { for (let i = 1; i < line.length; i++) if (h <= line[i][0] + 1e-6) { const [a, p] = line[i - 1], [b, q] = line[i]; return p + ((q - p) * (h - a)) / (b - a); } return 0.001; }, at = (t, h, out = 0) => { const q = R(h) * (1 + 0.035 * Math.sin(t * 2 + seed * 2 + h * 3) + 0.02 * Math.sin(t * 5 + h * 9 + seed)) + out; return [x + Math.cos(t) * q + lean[0] * h, y0 - 0.2 + h, z + Math.sin(t) * q + lean[1] * h]; };
  const N = (t, h) => { const up = (R(h - 0.02) - R(h + 0.02)) / 0.04, k = Math.hypot(1, up); return [Math.cos(t) / k, up / k, Math.sin(t) / k]; }, hs = near ? [0, 0.15, 0.3, 0.45, 0.6, 0.75].map((k) => k * (H - r * 0.62)).concat(line.slice(4).map((p) => p[0])) : line.map((p) => p[0]), stone = (i, j) => (near ? POST_STONE[0].map((v) => v * (0.9 + 0.25 * chance(i * 3.7 + j * 1.3 + seed))) : POST_STONE[1].map((v) => v * (0.72 + 0.45 * chance(i * 2.1 + j * 5.3 + seed))));
  for (let j = 1; j < hs.length; j++) for (let i = 0; i < n; i++) { const t0 = (i / n) * 6.28319, t1 = ((i + 1) / n) * 6.28319, h0 = hs[j - 1], h1 = hs[j], P = [[t0, h0], [t0, h1], [t1, h1], [t1, h0]]; m.mesh.patch(P.map(([t, h]) => at(t, h)), P.map(([t, h]) => N(t, h)), [stone(i, j - 1), stone(i, j), stone((i + 1) % n, j), stone((i + 1) % n, j - 1)], P.map(([t, h]) => [t * r, h]), [0, 1, 2, 0, 2, 3], LAYER.concrete); }
  // the lichens, thin uneven crusts over the stone, black first and the white over it
  if (near) for (const [much, looks, k] of [[dark, POST_BLACK, 0], [pale, POST_WHITE, 50]]) for (let i = 0, all = Math.round(much * 260); i < all; i++) {
    const c = (w) => chance(i * 1.7 + w * 5.3 + seed * 9.3 + k), d = 0.012 + 0.055 * c(1) ** 2.2, t = c(2) * 6.2832, h = 0.12 + (H - r * 0.5 - 0.12) * c(3), look = looks[Math.floor(c(4) * 3)], ring = Array.from({ length: 9 }, (_, v) => { const a = v * 0.698, q = d * (0.55 + 0.75 * c(6 + v)); return [t + (Math.cos(a) * q) / r, Math.min(H - 0.03, h + Math.sin(a) * q * 1.15)]; }), lift = 0.005 + (k + i) * 1.5e-5;
    m.mesh.patch([[t, h], ...ring].map(([a, b]) => at(a, b, lift)), [[t, h], ...ring].map(([a, b]) => N(a, b)), Array.from({ length: 10 }, () => look), [[t, h], ...ring].map(([a, b]) => [a * r, b]), ring.flatMap((_, v) => [0, ((v + 1) % 9) + 1, v + 1]), LAYER.concrete);
  }
}

// Ivy and rough turf standing out of the top of a wall of public/scenery/walls.json that is grown over (its kind 2; P44, P1535), leaf by leaf, close to only. line: [x, z, top, width] posts of that wall, its face on the right of the way it runs;
// thick: leaves a square metre; looks: their colours.
export function wallGrowth(m, line, { thick = 130, looks = [0x66782c, 0x55702a, 0x7c7a3c, 0x47601f, 0x8a7a48, 0x5d6a2e], seed = 1 } = {}) {
  if (m.level < 3) return; const L = looks.map((h) => of('render', h)), up = (t) => { for (let i = 1; i < BANK.length; i++) if (t <= BANK[i][0]) { const [a, p] = BANK[i - 1], [b, q] = BANK[i]; return p + ((q - p) * (t - a)) / (b - a); } return BANK.at(-1)[1]; };
  for (let k = 1; k < line.length; k++) { const [x, z, y, wide] = line[k - 1], [X, Z, Y] = line[k], l = Math.hypot(X - x, Z - z), n = [-(Z - z) / l, (X - x) / l]; for (let i = 0, all = Math.round(l * wide * 1.35 * thick); i < all; i++) {
    const q = (v) => chance(i * 1.37 + v * 19.1 + k * 7.3 + seed), t = q(1), s = -0.02 + 1.36 * q(2) ** 1.15, a = q(3) * 6.283, o = wide * (0.5 - s), p = [x + (X - x) * t + n[0] * o, y + (Y - y) * t + up(Math.max(0.02, s)) + 0.005, z + (Z - z) * t + n[1] * o], c = Math.cos(a), d = Math.sin(a), g = 0.65 + 0.5 * q(6), patch = Math.sin((x + (X - x) * t) * 1.9 + o * 2.3) * Math.sin((z + (Z - z) * t) * 1.3 - o) + 0.5 * q(8), color = L[Math.floor(q(7) * L.length)], at = (along, high, lean) => [p[0] + c * along - d * lean, p[1] + high, p[2] + d * along + c * lean];
    // turf in some places, a bent blade each; ivy in others, one leaf lying out at a slant
    if (patch > 0.1) { const h = 0.08 + 0.13 * q(4), w = 0.009 + 0.006 * q(5); m.mesh.blade([at(-w, 0, 0), at(w, 0, 0), at(0, h, h * 0.5)], [-d * 0.3, 1, c * 0.3], color, [g * 0.6, g * 0.6, g * 1.2]); }
    else { const h = 0.05 + 0.035 * q(4), w = 0.02 + 0.016 * q(5), r = 0.02 + 0.05 * q(9); m.mesh.blade([at(0, r, 0), at(w, r + h * 0.25, h * 0.45), at(0, r + h * 0.35, h), at(-w, r + h * 0.25, h * 0.45)], [d * 0.3, 1, -c * 0.3], color, [g * 0.6, g * 0.95, g * 1.15, g * 0.95]); }
  } }
}

const FLAGSTONE = of('slate', 0x9aa19f), GRATE = of('render', 0x3b3a38);
// The stone wall that holds up a terrace, along places [u, o, foot] from left to right as one stands before it, with flat slates along its top that stand out a little and meet in a mitre at each bend (Abalone, P1215).
// worn: the stones, as `laidWall` takes them; cope: the slates; wide: how far back they reach; vents: [stretch, along, y] of small gratings low in it.
export function terraceWall(m, f, line, top, { worn, cope = FLAGSTONE, wide = 0.34, lip = 0.05, thick = 0.05, vents = [], seed = 1 }) {
  const S = line.slice(1).map((b, i) => stretch(f, line[i], b)), near = m.level > 2, n = S.map((_, i) => { const [a, b] = [line[i], line[i + 1]], l = S[i][1]; return [(a[1] - b[1]) / l, (b[0] - a[0]) / l]; }), off = (i, d) => { const p = n[Math.max(0, i - 1)], q = n[Math.min(n.length - 1, i)], x = p[0] + q[0], z = p[1] + q[1], k = (2 * d) / (x * x + z * z); return [line[i][0] + x * k, line[i][1] + z * k]; };
  S.forEach(([g, L], i) => {
    const y0 = Math.min(line[i][2], line[i + 1][2]) - 0.25, w = { u0: 0, u1: L, y0, top: [[0, top - thick], [L, top - thick]] }; laidWall(m, g, w, { worn }, 1, seed + i * 5);
    const P = [off(i, lip), off(i + 1, lip), off(i + 1, -wide), off(i, -wide)], flat = (q, y) => q.map(([u, o]) => [u, o, y]); if (near) { const c = Math.max(1, Math.round(L / 0.9)), at = (s, t) => [0, 1].map((k) => (P[0][k] + (P[1][k] - P[0][k]) * s) * (1 - t) + (P[3][k] + (P[2][k] - P[3][k]) * s) * t), e = 0.006 / L; for (let j = 0; j < c; j++) { const v = 0.9 + 0.16 * chance(seed + j * 3.3 + i), q = [at(j / c + e, 0), at((j + 1) / c - e, 0), at((j + 1) / c - e, 1), at(j / c + e, 1)]; m.flat(f, flat(q, top), [0, 0, 1], { ...cope, color: cope.color.map((x) => x * v) }); } m.flat(f, flat(P, top - 0.01), [0, 0, 1], GRATE); } else m.flat(f, flat(P, top), [0, 0, 1], cope);
    m.flat(f, [...flat([P[0], P[1]], top - thick), ...flat([P[1], P[0]], top)], [...n[i], 0], cope); m.flat(f, [...flat([P[3], P[2]], top - thick), ...flat([P[2], P[3]], top)], [-n[i][0], -n[i][1], 0], cope); m.flat(f, flat([off(i, 0), off(i + 1, 0), P[1], P[0]], top - thick), [0, 0, -1], cope);
  });
  if (near) for (const [i, u, y] of vents) { const g = S[i][0]; m.box(g, u - 0.12, u + 0.12, -0.02, 0.03, y, y + 0.2, GRATE, { under: true }); for (let k = 0; k < 6; k++) m.box(g, u - 0.1, u + 0.1, 0.03, 0.04, y + 0.012 + k * 0.031, y + 0.026 + k * 0.031, of('render', 0x6a6862), { under: true }); }
}

const SLAB_TONES = [0xb3a184, 0xa99a82, 0xb8a587, 0xa79880].map((h) => of('concrete', h)), BED_EARTH = of('concrete', 0x5d5038);
// A thick stone wall that runs out from a house at u0 to u1 and steps down as it goes: steps, each [o, o, top], from the house outward (between Lobster and Oyster, P1271; at Nautilus's corner, P1340). slab: the first step that carries a great flat stone, none if left out; worn: its stones, as `laidWall` takes them; bed: the height of the earth in it, where it is a planter.
export function steppedWall(m, f, { u0, u1, foot, steps, slab = Infinity, worn, bed, seed = 1 }) {
  const a = steps[0][0], b = steps[steps.length - 1][1], lay = (g, p, q, top, s) => laidWall(m, g, { u0: p, u1: q, y0: foot, top }, { worn }, 1, s), E = f.at(0, b, 0), last = steps[steps.length - 1][2];
  for (const [u, way] of [[u0, -1], [u1, 1]]) { const { g, s } = side(f, u, way), line = steps.flatMap(([p, q, y]) => [[s * (p + 0.001), y], [s * q, y]]).sort((p, q) => p[0] - q[0]); lay(g, Math.min(s * a, s * b), Math.max(s * a, s * b), line, seed + way); } lay(new Frame(E[0], E[2], ...f.t), u0, u1, [[u0, last], [u1, last]], seed + 7);
  steps.forEach(([p, q, y], i) => {
    if (bed) m.box(f, u0 + 0.14, u1 - 0.14, p, q - 0.14, bed - 0.3, bed, BED_EARTH, { back: true }); else m.box(f, u0 + 0.01, u1 - 0.01, p, q - 0.01, y - 0.6, y - 0.004, worn.far, { back: true });
    if (bed) for (const r of [[u0, u0 + 0.16, p, q], [u1 - 0.16, u1, p, q], [u0, u1, q - 0.16, q]]) m.box(f, ...r, bed - 0.2, y - 0.002, worn.far, { back: true });
    if (i >= slab - 1 && m.level > 1) block(m, f, u0 - 0.05, u1 + 0.06, i ? p - 0.12 : (p + 2 * q) / 3, q + 0.13, y, y + 0.14, SLAB_TONES[i % 4], { back: true, c: m.level > 2 ? 0.045 : 0.03 });
  });
}

const ARMOUR = [0xb4aea3, 0xa39d92, 0xc2bcb1, 0x989083, 0xafa798].map((h) => of('concrete', h));
// Pale quarried blocks tipped along a shore to keep the sea off a bank (Nautilus, P1340, P1264). places: [u, o, ground, size] of each; they lie every way, half sunk among each other.
export function rockArmour(m, f, places, seed = 1) {
  if (m.level < 2) return; places.forEach(([u, o, y, s], i) => { const c = (k) => chance(seed + i * 5.3 + k * 2.9), p = f.at(u, o, 0), a = c(1) * 6.2832; looseStone(m, new Frame(p[0], p[2], Math.cos(a), Math.sin(a)), y - 0.22 * s, { l: s * (1 + 0.5 * c(2)), w: s * (0.75 + 0.3 * c(3)), h: s * (0.4 + 0.25 * c(4)), lean: 0.9 * (c(5) - 0.5) }, ARMOUR[Math.floor(c(6) * 5)], seed + i); });
}

// A gatepost of one rough granite stone with an egg of granite set on end in cement upon it, as St Martin's has by a few gates (P1062). foot, top: of the post; egg: how wide and how tall; hex: the stone's colour.
export function eggPost(m, f, u, o, { foot, top, wide = 0.5, egg: [w, h] = [0.44, 0.58], hex = 0xa79e90, seed = 1 }) {
  const near = m.level > 2, [x, , z] = f.at(u, o, 0), g = turnedFrame(f, x, z, 0.12 * Math.sin(seed));
  // the post, square with its corners worn off, a little narrower at the top; then the egg, blunt at both ends
  const post = (a, q) => { const c = Math.cos(a), e = Math.sin(a), t = Math.min(1, q / 0.86), cap = q > 0.86 ? 1 - (((q - 0.86) / 0.14) ** 2.2) : 1, r = (wide / 2) * (1 - 0.1 * t) * cap * (1 + 0.05 * Math.sin(a * 2 + t * 4 + seed) + 0.035 * Math.sin(a * 3 - t * 7 + seed * 2)) / (Math.abs(c) ** 5 + Math.abs(e) ** 5) ** 0.2; return [c * r, foot + (top - foot) * t + 0.03 * (1 - cap), e * r * 0.92]; };
  const egg = (a, q) => { const b = Math.PI * q, r = Math.sin(b) ** 0.72 * (1 + 0.12 * Math.cos(b)) * (1 + 0.03 * Math.sin(a * 2 + seed) + 0.025 * Math.sin(a * 3 + q * 5 + seed)); return [(Math.cos(a) * r * w) / 2, top - 0.02 + (h * (1 - Math.cos(b))) / 2, (Math.sin(a) * r * w * 0.94) / 2]; };
  grainedStone(m, g, post, near ? 72 : 8, near ? 60 : 5, lin(hex), seed); grainedStone(m, g, egg, near ? 64 : 8, near ? 40 : 5, lin(hex), seed + 4);
  if (near) grainedStone(m, g, (a, q) => [Math.cos(a) * (w * 0.46 - 0.1 * q) * (1 + 0.1 * Math.sin(a * 3 + seed)), top - 0.03 + 0.07 * q, Math.sin(a) * (w * 0.44 - 0.1 * q) * (1 + 0.1 * Math.sin(a * 2 + seed))], 20, 3, lin(0xa69884), seed + 9);
}
// One stone of coarse weathered granite, its crystals standing out pale and dark: a skin of `around` by `up` points, smooth to the light. shape(a, t) gives [u, y, o] in the frame at angle a and t of the way up.
export function grainedStone(m, f, shape, around, up, tone, seed = 1, rough = 0.004) {
  const M = m.mesh, near = m.level > 2, put = ([u, y, o]) => { const [x, , z] = f.at(u, o, 0); return [x, y, z]; }, sub = (p, q) => [0, 1, 2].map((k) => p[k] - q[k]), P = [], N = [], C = [], U = [], T = [];
  for (let j = 0; j <= up; j++) for (let i = 0; i <= around; i++) {
    const t = Math.min(0.995, Math.max(0.005, j / up)), a = ((i % around) / around) * 6.2832, p = put(shape(a, t)), d = sub(put(shape(a + 0.05, t)), put(shape(a - 0.05, t))), e = sub(put(shape(a, Math.min(0.999, t + 0.02))), put(shape(a, Math.max(0.001, t - 0.02))));
    let n = [e[1] * d[2] - e[2] * d[1], e[2] * d[0] - e[0] * d[2], e[0] * d[1] - e[1] * d[0]]; const L = Math.hypot(...n) || 1; n = n.map((v) => v / L); const r = near ? Math.abs(Math.sin((i % around) * 127.1 + j * 311.7 + seed * 17.3) * 43758.5) % 1 : 0.5, v = near ? (r > 0.78 ? 1.3 : r < 0.28 ? 0.6 : 0.88 + 0.22 * r) : 1;
    P.push(p.map((q, k) => q + n[k] * (r - 0.5) * 2 * rough)); N.push(n); C.push(tone.map((q) => Math.min(255, q * v))); U.push([p[0] + p[2] * 0.6, p[1] + p[2] * 0.4]);
  }
  for (let j = 0; j < up; j++) for (let i = 0; i < around; i++) { const a = j * (around + 1) + i, b = a + around + 1; T.push(a, b, a + 1, a + 1, b, b + 1); }
  M.patch(P, N, C, U, T, LAYER.concrete);
}
const turnedFrame = (f, x, z, t) => { const c = Math.cos(t), s = Math.sin(t); return new Frame(x, z, f.t[0] * c - f.n[0] * s, f.t[1] * c - f.n[1] * s); };

// Posts of split driftwood with a slack rope from head to head, along [u, o, foot] places (Covean Cottage, P254); high: of the posts, each a little its own.
export function ropedPosts(m, f, line, { high = 0.95, r = 0.045, sag = 0.1, wood = 0x8a7d6b, rope = of('concrete', 0xb3a68c), seed = 1 } = {}) {
  if (m.level < 1) return; const near = m.level > 2, tops = line.map(([u, o, y], i) => { const t = high * (0.88 + 0.24 * chance(seed + i)), e = 0.06 * (chance(seed + i * 3) - 0.5); m.mesh.bar(f.at(u, o, y - 0.1), f.at(u + e, o + e, y + t), r * (0.85 + 0.3 * chance(i + seed * 2)), timber(f, wood, 'y', i), near ? 7 : 4); return [u + e, o + e, y + t - 0.12]; }); if (m.level < 2) return;
  for (let i = 1; i < tops.length; i++) { const [a, b] = [tops[i - 1], tops[i]], n = near ? 8 : 3, P = (t) => f.at(...a.map((v, k) => v + (b[k] - v) * t - (k === 2 ? 4 * sag * t * (1 - t) : 0))); for (let j = 0; j < n; j++) m.mesh.bar(P(j / n), P((j + 1) / n), near ? 0.011 : 0.014, rope, near ? 5 : 3); }
}

// A panel of trellis with a bowed head, as a fence has them, from u0 to u1 on a line at o: its edge and its crossed laths in the colour of `look`
export function bowedTrellis(m, f, u0, u1, o, y0, y1, look) {
  if (m.level < 2) { const wide = m.level > 0.5 ? 0.02 : 0.13; m.box(f, u0, u1, o - wide, o + wide, y0, m.level > 0.5 ? (y0 + y1) / 2 + 0.05 : y1, look, { back: true }); return; }
  const L = u1 - u0, top = (u) => y0 + 0.14 + (y1 - y0 - 0.14) * Math.sin((Math.PI * (u - u0)) / L), n = 8, bar = (a, b, r) => m.mesh.bar(f.at(a[0], o, a[1]), f.at(b[0], o, b[1]), r, look, 4);
  for (let i = 0; i < n; i++) { const a = u0 + (L * i) / n, b = a + L / n; bar([a, top(a)], [b, top(b)], 0.025); if (m.level > 2) { bar([a, y0], [b, top(b)], 0.012); bar([a, top(a)], [b, y0], 0.012); } } bar([u0, y0], [u1, y0], 0.02); bar([u0, y0 - 0.1], [u0, top(u0)], 0.03); bar([u1, y0 - 0.1], [u1, top(u1)], 0.03);
}

// A single rail on posts, all of round peeled poles, such as leads down a path to a beach (by Church Quay, Bryher, P145): line [u, o, ground] of each post; high: the rail over the ground; rails: how many, the others evenly below it.
export function poleRail(m, f, line, { high = 1.0, rails = 1, r = 0.045, hex = 0xcdb98c } = {}) {
  if (m.level < 1) return; const n = m.level > 2 ? 9 : 4, W = timber(f, hex, 'u', 3), V = timber(f, hex, 'y', 5);
  line.forEach(([u, o, y], i) => { m.mesh.bar(f.at(u, o, y - 0.3), f.at(u, o, y + high + 0.04), r * 1.1, V, n); if (i) for (let k = 0; k < rails; k++) { const h = high * (1 - k / rails), [a, b, c] = line[i - 1]; m.mesh.bar(f.at(a, b, c + h), f.at(u, o, y + h), r, W, n); } });
}

const OLD_PALES = [0x8e887c, 0x827c70, 0x9a9488, 0x767064, 0x8a8272];
// A fence of old sawn pales with round heads on two rails, gone grey, a few leaning or slipped (Pelistry, P1068). line: [[u, o], ...] of f at height y; gap: from one pale to the next; posts: how far apart they stand behind it; side: 1 shows its pales towards more o where it runs towards more u; head: how round their heads are, 0 for cut off flat.
export function roundPales(m, f, line, y, { high = 1.5, wide = 0.085, gap = 0.125, rails = [0.32, 1.12], tones = OLD_PALES, posts = 1.9, post = 0.1, side = 1, head = 1, seed = 1 } = {}) {
  if (m.level < 0.5) return; for (let i = 1; i < line.length; i++) {
    const [g, L] = stretch(f, line[i - 1], line[i]), near = m.level > 2, s = side, wood = (k, way) => timber(g, tones[Math.floor(chance(seed + k * 3.7 + i) * tones.length)], way, k); if (m.level < 2) { m.box(g, 0, L, -0.02, 0.02, y, y + high - 0.06, { ...of('boards', tones[0]), whole: true }, { back: true, under: true }); continue; }
    for (const r of rails) m.box(g, 0, L, Math.min(0, -s * 0.055), Math.max(0, -s * 0.055), y + r, y + r + 0.085, wood(r * 7, 'u'), { back: true, under: true });
    for (let n = Math.max(1, Math.round(L / posts)), k = 0; k <= n; k++) { const u = (L * k) / n, p = -s * (0.055 + post / 2); m.box(g, u - post / 2, u + post / 2, p - post / 2, p + post / 2, y - 0.4, y + high - 0.08, wood(k * 9 + 1, 'y'), { back: true }); }
    for (let u = gap / 2, k = 0; u < L; u += gap, k++) { const c = (q) => chance(seed * 7 + i * 41 + k * 2.3 + q), lean = 0.03 * (c(1) - 0.5), b = y + 0.03 + 0.05 * c(2), t = y + high - 0.05 * c(3) - wide / 2, w = (wide / 2) * (0.92 + 0.16 * c(4)), P = (x, h) => u + x + lean * ((h - y) / high), look = wood(k, 'y'), a = near ? 6 : 2;
      const ring = [[-w, b], [w, b], ...Array.from({ length: a + 1 }, (_, q) => { const v = (q / a) * Math.PI; return [w * Math.cos(v), t + head * w * Math.sin(v)]; })]; for (const [o, d] of [[s * 0.02, s], [0, -s]]) m.flat(g, ring.map(([x, h]) => [P(x, h), o, h]), [0, d, 0], look); if (near) for (let q = 1; q < ring.length; q++) { const [x0, h0] = ring[q], [x1, h1] = ring[(q + 1) % ring.length]; m.flat(g, [[P(x0, h0), 0, h0], [P(x1, h1), 0, h1], [P(x1, h1), s * 0.02, h1], [P(x0, h0), s * 0.02, h0]], [h1 - h0, 0, x0 - x1 || 0.01], look); } }
  }
}

// A squared granite gatepost, its four upper edges cut back to a blunt point, its middle at u, o; hung: [[height, out], ...], stubs of old hinge iron standing from it towards less u (Pelistry, P1068).
export function chamferedPost(m, f, u, o, y0, y1, { wide = 0.3, deep = 0.24, cut = 0.16, hex = 0xa69d8f, hung = [], seed = 1 } = {}) {
  if (m.level < 0.5) return; const near = m.level > 2, n = near ? 9 : 2, c = (k) => chance(seed + k * 1.73), look = { ...of('concrete', hex), whole: m.level < 1 }, y = (k) => (k < 0 ? y0 - 0.3 : y0 + ((y1 - cut - y0) * k) / n), side = [[-1, 1], [1, 1], [1, -1], [-1, -1]];
  const P = (i, k) => { const [a, b] = side[i % 4], j = near ? 0.012 : 0; return [u + a * (wide / 2) * (1.04 - 0.07 * (k / n)) + j * (c(k * 4 + (i % 4)) - 0.5), o + b * (deep / 2) * (1.04 - 0.07 * (k / n)) + j * (c(k * 9 + (i % 4)) - 0.5), y(k)]; }, tone = (k) => ({ ...look, color: look.color.map((v) => v * (0.86 + 0.13 * Math.min(1, (k + 1) / 5) + 0.025 * c(k + 30))) });
  for (let i = 0; i < 4; i++) { const d = [[0, 1, 0], [1, 0, 0], [0, -1, 0], [-1, 0, 0]][i]; for (let k = -1; k < n; k++) m.flat(f, [P(i, k), P(i + 1, k), P(i + 1, k + 1), P(i, k + 1)], d, tone(k)); const A = P(i, n), B = P(i + 1, n), T = ([p, q]) => [u + (p - u) * 0.35, o + (q - o) * 0.35, y1 - 0.02]; m.flat(f, [A, B, T(B), T(A)], [d[0], d[1], 0.8], tone(n + 1)); }
  m.flat(f, side.map(([a, b]) => [u + a * wide * 0.17, o + b * deep * 0.17, y1 - 0.02]), [0, 0, 1], tone(n)); if (near) for (const [h, l] of hung) m.mesh.bar(f.at(u - wide * 0.3, o, y0 + h), f.at(u - wide / 2 - l, o, y0 + h), 0.014, of('concrete', 0x6a3f2a), 6);
}

// A gatepost split from a log: upright grain, no two faces alike, its head cut off a little askew (Pelistry, P1068). Its middle at u, o, `high` over the ground y.
export function splitPost(m, f, u, o, y, high, { wide = 0.18, hex = 0x6b6755, seed = 1 } = {}) {
  if (m.level < 0.5) return; const n = m.level > 2 ? 9 : 4, c = (k) => chance(seed * 3.3 + k * 1.91), P = (i, t) => { const a = ((i % n) / n) * 6.2832, r = (wide / 2) * (0.86 + 0.34 * c(i % n)) * (1.06 - 0.1 * t), h = t ? high + 0.06 * Math.cos(a + seed) - 0.05 * c((i % n) + 20) : -0.4; return [u + Math.cos(a) * r, o + Math.sin(a) * r, y + h]; };
  for (let i = 0; i < n; i++) { const a = ((i + 0.5) / n) * 6.2832, w = timber(f, hex, 'y', i * 1.3); m.flat(f, [P(i, 0), P(i + 1, 0), P(i + 1, 1), P(i, 1)], [Math.cos(a), Math.sin(a), 0], { ...w, color: w.color.map((v) => v * (0.85 + 0.3 * c(i + 40))) }); m.flat(f, [P(i, 1), P(i + 1, 1), [u, o, y + high - 0.01]], [0, 0, 1], { ...w, color: w.color.map((v) => v * 1.1) }); }
}

// A square gatepost rendered rough and painted, its foot in a second colour, under a cap of cast stone with a low point (Trinity Cottages, P698). u, o: its middle; w: its width; foot, band: the ground and how high the second colour goes; top: under the cap; cap: [the cap's upper edge, its point]; over: how far it stands out.
export function roughcastPier(m, f, u, o, w, { foot, band, top, cap: [edge, tip], over = 0.1, look = of('render', 0xe6e5e0), paint = gloss(0x4fa590), stone = of('concrete', 0xb5b2a4), growth = of('concrete', 0xb0884e) }) {
  const h = w / 2, k = h + over, box = (...q) => block(m, f, ...q, { back: true, c: 0.018 }); box(u - h, u + h, o - h, o + h, foot - 0.4, top, look); if (m.level < 1) { m.box(f, u - k, u + k, o - k, o + k, top, (edge + tip) / 2, stone, { under: true, back: true }); return; }
  m.box(f, u - h - 0.006, u + h + 0.006, o - h - 0.006, o + h + 0.006, foot - 0.4, band, paint, { back: true }); m.box(f, u - k, u + k, o - k, o + k, top, edge, stone, { under: true, back: true }); const C = [[-k, -k], [k, -k], [k, k], [-k, k]];
  C.forEach(([a, p], i) => { const [b, q] = C[(i + 1) % 4], n = [(a + b) * 0.5 * (tip - edge), (p + q) * 0.5 * (tip - edge), k * k]; m.flat(f, [[u + a, o + p, edge], [u + b, o + q, edge], [u, o, tip]], n, stone); if (m.level > 1) { const t = 0.62, e = (v, c) => c + v * t; m.flat(f, [[e(a, u), e(p, o), edge + (tip - edge) * (1 - t) + 0.004], [e(b, u), e(q, o), edge + (tip - edge) * (1 - t) + 0.004], [u, o, tip + 0.004]], n, growth); } });
}

const SEA_STONE = { tones: [0xa4967e, 0x988b76, 0xb0a28a, 0x91836d, 0xad9870, 0xb3a894].map(lin), look: of('squared', 0xa4977f), mortar: of('concrete', 0xaca391), high: [0.27, 0.33], long: [0.5, 1.15], joint: 0.014, rag: 0.014, vary: 0.2, swell: 0.014 }, SEA_TOP = of('concrete', 0xa69d8c);
// A sea wall behind a beach (Porthcressa's west end, P453, P1431): long squared blocks in even courses, a broad smooth bed of cement along its top and a ledge of ground behind. line: [u, o, top, foot] from left to right as seen from the beach, its outer edge; wide: across its top;
// behind: how far the ground laid against its back reaches, and how far that lies under the top (0 for none); ground: its look; how: settings of `granite` that differ; band: a pale bed of mortar right along, at this height.
export function beachWall(m, f, line, { wide = 0.5, behind = [1.6, 0.12], ground = of('concrete', 0x6f6a55), how = {}, band = null, seed = 1 } = {}) {
  for (let i = 1; i < line.length; i++) {
    const [a, p, t0, y0] = line[i - 1], [b, q, t1, y1] = line[i], A = f.at(a, p, 0), B = f.at(b, q, 0), L = Math.hypot(b - a, q - p), g = new Frame(A[0], A[2], B[0] - A[0], B[2] - A[2]), foot = Math.min(y0, y1) - 0.9, T = (u, o, h) => [u, o, t0 + ((t1 - t0) * u) / L + h], far = m.level < 1 ? 0 : 0.03, deep = behind[0] ? behind[1] + 0.3 : 2.2;
    granite(m, g, { u0: 0, u1: L, y0: foot, top: [[0, t0 - 0.1], [L, t1 - 0.1]] }, 'squared', { ...SEA_STONE, ...how, seed: seed + i }); const e = m.level > 1 ? far : 0;
    m.flat(g, [T(0, far, 0), T(L, far, 0), T(L, -wide, 0), T(0, -wide, 0)], [0, 0, 1], { ...SEA_TOP, whole: true }); m.flat(g, [T(0, far, -0.13), T(L, far, -0.13), T(L, far, 0), T(0, far, 0)], [0, 1, 0], SEA_TOP); if (e) m.flat(g, [T(0, 0, -0.13), T(L, 0, -0.13), T(L, far, -0.13), T(0, far, -0.13)], [0, 0, -1], SEA_TOP);
    m.flat(g, [T(0, -wide, -deep), T(L, -wide, -deep), T(L, -wide, 0), T(0, -wide, 0)], [0, -1, 0], SEA_TOP); if (band && m.level > 1) m.box(g, 0, L, 0, 0.034, band, band + 0.045, of('render', 0xb9b2a2), { under: true });
    if (behind[0]) m.flat(g, [T(0, -wide, -behind[1]), T(L, -wide, -behind[1]), T(L, -wide - behind[0], -behind[1] - 0.05), T(0, -wide - behind[0], -behind[1] - 0.05)], [0, 0, 1], { ...ground, whole: true }), m.flat(g, [T(0, -wide - behind[0], -behind[1] - 0.05), T(L, -wide - behind[0], -behind[1] - 0.05), T(L, -wide - behind[0] - 0.5, -behind[1] - 0.9), T(0, -wide - behind[0] - 0.5, -behind[1] - 0.9)], [0, -1, 1], ground);
    for (const [u, s, on] of [[0, -1, i === 1], [L, 1, i === line.length - 1]]) if (on) m.flat(g, [[u, 0, foot], [u, -wide, foot], T(u, -wide, 0), T(u, 0, 0)], [s, 0, 0], SEA_TOP);
  }
}

const SLATTED_GREEN = [0x2f4a36, 0x35523c, 0x2a4331, 0x3b5740];
// A garden fence of level boards with a gap between each and the next, on square posts, in one paint gone uneven (behind Porthcressa, P453); it goes down a slope in steps, each stretch of it level. line: [u, o, foot, head] of each post: a stretch has the foot and head of the post it starts from. wide: a board's height; both faces are the same.
export function slattedFence(m, f, line, { wide = 0.14, gap = 0.035, tones = SLATTED_GREEN, post = tones[2], seed = 1 } = {}) {
  for (let i = 0; i < line.length; i++) {
    const [u, o, y, z] = line[i], top = Math.max(z, line[i - 1]?.[3] ?? -99); if (m.level > 1) m.box(f, u - 0.045, u + 0.045, o - 0.045, o + 0.045, y - 0.4, top + 0.06, of('boards', post), { back: true }); if (i === line.length - 1) return;
    const [v, p] = line[i + 1], A = f.at(u, o, 0), B = f.at(v, p, 0), L = Math.hypot(v - u, p - o), g = new Frame(A[0], A[2], B[0] - A[0], B[2] - A[2]); if (m.level < 2) { m.box(g, 0, L, -0.03, 0.03, y - 0.3, z, of('boards', tones[0]), { back: true }); continue; }
    const n = Math.max(1, Math.round((z - y) / (wide + gap))), h = (z - y) / n; for (let k = 0; k < n; k++) m.box(g, 0, L, 0.02, 0.042, y + k * h + gap / 2, y + (k + 1) * h - gap / 2, timber(g, tones[Math.floor(chance(seed + i * 3.1 + k * 7.7) * tones.length)], 'u', k + i * 9 + seed), { back: true, under: true });
  }
}

const CLEFT = [0x8f8b84, 0x7f7b74, 0x9d9990, 0x6f6b66, 0x8a8478];
// Cleft chestnut paling: split pales with points, no two alike, wired a hand apart, a round stake every few metres (the boat yard at Porthloo, P700). line: [u, o, ground]; lean: how far pales and stakes go out of upright.
export function cleftPales(m, f, line, { high = 1.0, gap = 0.115, tones = CLEFT, lean = 0.05, stake = 2.4, seed = 1 } = {}) {
  if (m.level < 0.5) return; const WIRE = of('sheet', 0x77756f);
  for (let i = 1; i < line.length; i++) {
    const [a, p, ya] = line[i - 1], [b, q, yb] = line[i], [g, L] = stretch(f, [a, p], [b, q]), yat = (u) => ya + ((yb - ya) * u) / L, k = seed + i * 17.3;
    if (m.level < 2) { m.flat(g, [[0, 0, ya + 0.1], [L, 0, yb + 0.1], [L, 0, yb + high - 0.08], [0, 0, ya + high - 0.08]], [0, 1, 0], of('boards', tones[0])); m.flat(g, [[0, 0, ya + 0.1], [L, 0, yb + 0.1], [L, 0, yb + high - 0.08], [0, 0, ya + high - 0.08]], [0, -1, 0], of('boards', tones[1])); continue; }
    const n = Math.round(L / (m.level > 2 ? gap : gap * 2)), wide = m.level > 2 ? 0.021 : 0.042;
    for (let j = 0; j < n; j++) {
      const s = k + j * 2.7, u = ((j + 0.5) * L) / n + (chance(s) - 0.5) * 0.03, t = (chance(s + 1) - 0.5) * 2 * lean, e = (chance(s + 2) - 0.5) * 0.03, w = wide * (0.75 + 0.6 * chance(s + 3)), h = high - 0.1 + 0.16 * chance(s + 4), y = yat(u), look = tint(of('boards', tones[Math.floor(chance(s + 5) * tones.length)]), s, 0.2);
      const at = (d, v) => [u + d + t * v, e, y + v], front = [at(-w, 0), at(w, 0), at(w * 0.9, h - 0.07), at(0, h), at(-w * 0.9, h - 0.07)]; for (const r of [1, -1]) m.flat(g, front.map(([x, o, v]) => [x, o + r * 0.011, v]), [0, r, 0], look); if (m.level > 2) for (const r of [1, -1]) m.flat(g, [[...at(r * w, 0)], [...at(r * w * 0.9, h - 0.07)]].flatMap(([x, o, v], z) => (z ? [[x, o + 0.011, v], [x, o - 0.011, v]] : [[x, o - 0.011, v], [x, o + 0.011, v]])), [r, 0, 0], look);
    }
    for (const v of [0.22, high * 0.5, high - 0.22]) m.mesh.bar(g.at(0, 0.014, ya + v), g.at(L, 0.014, yb + v), 0.005, WIRE, 3);
    const c = Math.max(1, Math.round(L / stake)); for (let j = 0; j < c; j++) { const s = k + j * 5.1, u = (j * L) / c, d = (chance(s) - 0.5) * 2 * lean; m.mesh.bar(g.at(u, -0.05, yat(u) - 0.1), g.at(u + d, -0.05 + d, yat(u) + high + 0.08), 0.035, tint(of('boards', 0x857f76), s), m.level > 2 ? 7 : 4); }
  }
}

const STAINED = [0xa85f24, 0x9c5720, 0xb0672b];
// A handrail of stained timber on a slope or on the level: square balusters between two rails, a flat rail on top, a post at either end (the terrace stairs at Juliet's Garden, P1655, P635). a, b: [u, o, the top rail's height, the ground below it]; ends: whether a post stands at each; bars: false leaves the balusters out, null leaves only the rail on top.
export function slopingRail(m, f, a, b, { gap = 0.12, tones = STAINED, ends = [true, true], post = 0.095, bars = true } = {}) {
  if (m.level < 1) return; const [g, L] = stretch(f, a, b), at = (i) => (u) => a[i] + ((b[i] - a[i]) * u) / L, top = at(2), foot = at(3), B = (p, q, w, h, i) => { for (const [n, o, y] of [[[0, 1, 0], w, 0], [[0, -1, 0], -w, 0]]) m.flat(g, [[p[0], o, p[1] - h + y], [q[0], o, q[1] - h + y], [q[0], o, q[1] + y], [p[0], o, p[1] + y]], n, gloss(tones[i % tones.length], 'varnish')); for (const [s, v] of [[1, 0], [-1, -h]]) m.flat(g, [[p[0], -w, p[1] + v], [q[0], -w, q[1] + v], [q[0], w, q[1] + v], [p[0], w, p[1] + v]], [0, 0, s], gloss(tones[i % tones.length], 'varnish')); };
  B([0, top(0)], [L, top(L)], 0.06, 0.045, 0); if (m.level > 1 && bars !== null) { B([0, top(0) - 0.045], [L, top(L) - 0.045], 0.022, 0.08, 1); B([0, foot(0) + 0.16], [L, foot(L) + 0.16], 0.022, 0.07, 2); }
  ends.forEach((on, k) => { const u = k ? L : 0; if (on) block(m, g, u - post / 2, u + post / 2, -post / 2, post / 2, foot(u) - 0.25, top(u) + 0.02, gloss(tones[k], 'varnish'), { c: 0.008, back: true }); });
  if (bars && m.level > 1) { const n = Math.max(1, Math.round(L / (m.level > 2 ? gap : gap * 2))); for (let i = 1; i < n; i++) { const u = (i * L) / n; m.box(g, u - 0.02, u + 0.02, -0.02, 0.02, foot(u) + 0.1, top(u) - 0.05, gloss(tones[i % tones.length], 'varnish'), { back: true }); } }
}

const MESHED = of('render', 0x4a7a62), THREADS = of('render', 0x2c6a50);
// A sheet of fine netting thrown over a ruin, a stack or a fruit bed, to be seen through close to (the old pen by the barn on Bryher, P1677). rows: lines of [u, o, y] places across it, as many in each, every line from one hem to the other; it lies smoothly between them and sags by `slack` between rows.
// gap: from thread to thread, wide: a thread's width (both far coarser than real netting, but the same share of it is open); cloth, threads: its look from further off, where it is one skin, and close to; frayed: how far its hem strays.
export function drapedNet(m, f, rows, { gap = 0.05, wide = 0.019, slack = 0.05, cloth = MESHED, threads = THREADS, frayed = 0.06, seed = 1 } = {}) {
  const M = rows.length - 1, N = rows[0].length - 1, at = (s, t) => { const i = Math.min(M - 1, Math.floor(s)), j = Math.min(N - 1, Math.floor(t)), a = s - i, b = t - j, q = (k) => { const p = rows[i][j][k] * (1 - b) + rows[i][j + 1][k] * b, r = rows[i + 1][j][k] * (1 - b) + rows[i + 1][j + 1][k] * b; return p + (r - p) * a; }, hem = t < 1e-6 || t > N - 1e-6 ? frayed * (noise(s * 3.1, 0, seed) - 0.5) : 0; return [q(0) + hem, q(1) + hem, q(2) - slack * 4 * a * (1 - a) + 0.05 * (noise(s * 2.3, t * 1.9, seed) - 0.5)]; };
  const way = (s, t) => { const e = 0.05, [a, b, c, d] = [at(Math.max(0, s - e), t), at(Math.min(M, s + e), t), at(s, Math.max(0, t - e)), at(s, Math.min(N, t + e))], p = b.map((v, i) => v - a[i]), q = d.map((v, i) => v - c[i]), n = [p[1] * q[2] - p[2] * q[1], p[2] * q[0] - p[0] * q[2], p[0] * q[1] - p[1] * q[0]], k = n[2] < 0 ? -1 : 1, l = Math.hypot(...n) || 1; return n.map((v) => (v * k) / l); };
  const out = (n) => [f.t[0] * n[0] + f.n[0] * n[1], n[2], f.t[1] * n[0] + f.n[1] * n[1]], W = (p) => f.at(...p);
  if (m.level < 3) { const c = m.level > 1 ? 0.5 : 1, n = Math.round(M / c), k = Math.round(N / c); for (let i = 0; i < n; i++) for (let j = 0; j < k; j++) { const a = i * c, b = j * c; m.mesh.blade([W(at(a, b)), W(at(a + c, b)), W(at(a + c, b + c)), W(at(a, b + c))], out(way(a + c / 2, b + c / 2)), cloth, [1, 1, 1, 1].map(() => 0.85 + 0.3 * noise(a, b, seed + 3))); } return; }
  const far = (a, b) => Math.hypot(...a.map((v, i) => v - b[i])), lay = (along, across, point) => { // threads one way: each follows the sheet, `along` squares of it
    let wideness = 0; for (let j = 0; j < across; j++) wideness = Math.max(wideness, ...Array.from({ length: along + 1 }, (_, i) => far(point(i, j), point(i, j + 1)))); const n = Math.round((wideness * across) / gap), steps = along * 2;
    for (let k = 0; k <= n; k++) { const c = (k / n) * across, line = Array.from({ length: steps + 1 }, (_, i) => point(i / 2, c)), side = Array.from({ length: steps + 1 }, (_, i) => { const a = point(i / 2, Math.max(0, c - 0.02)), b = point(i / 2, Math.min(across, c + 0.02)), l = far(a, b) || 1; return b.map((v, j) => ((v - a[j]) / l) * (wide / 2)); });
      for (let i = 0; i < steps; i++) { const a = line[i], b = line[i + 1], p = side[i], q = side[i + 1], s = along === M ? (i + 0.5) / 2 : c, t = along === M ? c : (i + 0.5) / 2, tone = 0.8 + 0.4 * noise(s * 1.3, t * 1.3, seed + 3); m.mesh.blade([W(a.map((v, j) => v - p[j])), W(a.map((v, j) => v + p[j])), W(b.map((v, j) => v + q[j])), W(b.map((v, j) => v - q[j]))], out(way(s, t)), threads, [tone, tone, tone, tone]); } } };
  lay(M, N, (i, j) => at(Math.min(M, i), Math.min(N, j))); lay(N, M, (i, j) => at(Math.min(M, j), Math.min(N, i)));
}

const BARKED = [0xa09a8d, 0x918a7d, 0xaca699].map((c) => of('boards', c));
// A garden arch of rough round poles with the bark off: pairs of posts, a rail along each side with a brace up to it from every post, short poles laid across the top (Higher Trenoweth, P335, P1170). line: the front posts' places along u; o0, o1: its back and front rows; foot: the ground; top: the rails; r: how thick the posts are.
export function poleArch(m, f, { line, o0, o1, foot, top, r = 0.05, across = 7, seed = 1 }) {
  if (m.level < 1) return; const n = m.level > 2 ? 8 : 4, look = (i) => BARKED[Math.floor(chance(seed + i * 2.3) * 3)], bar = (a, b, k, i) => m.mesh.bar(f.at(...a), f.at(...b), k, look(i), n), [a, b] = [line[0], line.at(-1)], rows = o0 === o1 ? [o0] : [o0, o1];
  rows.forEach((o, j) => { line.forEach((u, i) => { bar([u, o, foot - 0.3], [u + 0.03 * (chance(seed + i) - 0.5), o, top], r, i + j * 5); if (m.level > 1) for (const s of [-1, 1]) { const v = u + s * 0.42; if (v > a - 0.01 && v < b + 0.01) bar([u, o, top - 0.5], [v, o, top - 0.02], r * 0.62, i + s + 9); } }); bar([a - 0.16, o, top + r * 0.6], [b + 0.16, o, top + r * 0.9], r * 0.95, j + 20); });
  if (m.level > 1 && rows.length > 1) for (let i = 0; i < across; i++) { const u = a + ((b - a) * i) / (across - 1); bar([u, o0 - 0.15, top + r * 2.1], [u + 0.04 * (chance(seed + i * 3) - 0.5), o1 + 0.15, top + r * 2.2], r * 0.6, i + 30); }
}

// A painted rail round a terrace: square posts, a hand rail, a thin bar a little under it and a board at the foot, and between each two posts a V of thin braces from the bar down to the middle of the board (Porth Hellick House, P594). line: the corners as [u, o]; y: the floor; posts: at most so far apart; from: how high over the floor the board lies.
export function veeRail(m, f, line, y, { high = 0.85, posts = 2, post = 0.1, paint = gloss(0x2f5a80), from = 0.06 } = {}) {
  if (m.level < 2) paint = { ...paint, whole: true };
  for (let i = 1; i < line.length; i++) {
    const [g, L] = stretch(f, line[i - 1], line[i]), n = Math.max(1, Math.round(L / posts)), d = L / n, top = y + high, bar = y + high * 0.76;
    if (m.level < 1) { m.box(g, 0, L, -0.03, 0.03, y + high * 0.45, top, paint, { back: true }); continue; }
    m.box(g, 0, L, -0.045, 0.045, top - 0.05, top, paint, { back: true, under: true }); m.box(g, 0, L, -0.03, 0.03, y + from, y + from + 0.08, paint, { back: true, under: true }); for (let j = i > 1 ? 1 : 0; j <= n; j++) m.box(g, j * d - post / 2, j * d + post / 2, -post / 2, post / 2, y - 0.05, top + 0.04, paint, { back: true });
    if (m.level < 2) continue; m.box(g, 0, L, -0.015, 0.015, bar - 0.03, bar, paint, { back: true, under: true }); for (let j = 0; j < n; j++) for (const [a, b] of [[j * d + post / 2, (j + 0.5) * d], [(j + 1) * d - post / 2, (j + 0.5) * d]]) m.mesh.bar(g.at(a, 0, bar - 0.06), g.at(b, 0, y + from + 0.08), 0.02, paint, m.level > 2 ? 6 : 4);
  }
}

// The frame of something set on a slant along f: u runs up it from [u, y], `rise` high for each metre along; heights are measured square to it, from 0.
export const slanted = (f, u, y, rise) => { const g = new Frame(f.x, f.z, ...f.t), l = Math.hypot(1, rise), c = 1 / l, s = rise / l, at = f.at.bind(f); g.at = (a, o, h) => at(u + a * c - h * s, o, y + a * s + h * c); return g; };

const SILVERGREY = [0x8f8b84, 0x837f78, 0x9a968e, 0x787369];
// A garden gate of bare grey boards between two posts, open at its top: uprights in pairs and single from the top rail to the bottom one, a rail across its middle, and the small plate with the house's name (Grenofen's, P505). [u, o] to [u, o]; y: the ground; high: to its top rail.
export function pairedGate(m, f, [u0, o0], [u1, o1], y, { high = 1.15, post = high + 0.1, tones = SILVERGREY, plate = null } = {}) {
  const A = xz(f, u0, o0), B = xz(f, u1, o1), L = Math.hypot(B[0] - A[0], B[1] - A[1]), g = new Frame(A[0], A[1], B[0] - A[0], B[1] - A[1]), far = of('boards', tones[0]), wood = (i) => (m.level > 2 ? timber(g, tones[i % tones.length], 'y', i) : of('boards', tones[i % tones.length])), b = (p, q, k, l, d, i) => (m.level > 2 ? block(m, g, p, q, -d, d, k, l, wood(i), { c: 0.006, back: true }) : m.box(g, p, q, -d, d, k, l, wood(i), { under: true, back: true }));
  for (const [u, i] of [[0, 1], [L, 2]]) m.box(g, u - 0.05, u + 0.05, -0.05, 0.05, y - 0.3, y + post, wood(i), { back: true }); const a = 0.09, z = L - 0.09;
  if (m.level < 2) { m.box(g, a, z, -0.02, 0.02, y + 0.06, y + high, far, { back: true, under: true }); return; }
  b(a, a + 0.075, y + 0.05, y + high, 0.026, 0); b(z - 0.075, z, y + 0.05, y + high, 0.026, 3); for (const [k, h, i] of [[0.08, 0.1, 1], [0.5, 0.09, 2], [0.9, 0.1, 3]]) b(a, z, y + high * k, y + high * k + h, 0.022, i + 4);
  const W = z - a - 0.15, at = [0.16, 0.3, 0.44, 0.56, 0.7, 0.84]; at.forEach((t, i) => b(a + 0.075 + W * t - 0.028, a + 0.075 + W * t + 0.028, y + 0.1, y + high * 0.95, 0.012, i + 9)); if (plate) m.box(g, L / 2 - 0.13, L / 2 + 0.13, 0.02, 0.035, y + high * 0.91, y + high * 0.91 + 0.07, plate, { under: true });
}

// Rough boards on posts up a slope, beside a path (P505). posts: [u, foot, top]; rails: [[u, y], [u, y], how deep] each, by its upper edge; o: where they stand, the boards on the side away.
export function boardRails(m, f, o, { posts, rails, tones = SILVERGREY, post = 0.05 }) {
  const look = (i) => of('boards', tones[i % tones.length]); posts.forEach(([u, foot, top], i) => m.box(f, u - post, u + post, o - post, o + post, foot, top, look(i), { back: true }));
  rails.forEach(([[a, p], [b, q], deep], i) => { const g = slanted(f, a, p, (q - p) / (b - a)), l = Math.hypot(b - a, q - p), k = m.level < 1 ? 1.6 : 1; if (m.level > 2) block(m, g, 0, l, o - post - 0.03, o - post, -deep, 0, timber(g, tones[(i + 1) % tones.length], 'u', i + 3), { c: 0.008, back: true }); else m.box(g, 0, l, o - post - 0.03, o - post, -deep * k, 0, look(i + 1), { under: true, back: true }); });
}

// A white board cut to a point at its right end, with black edges and a name on it, as footpaths have (P505). f: the frame it lies in, which may be a `slanted` one; u0: its left end, `long` to the tip; y: its lower edge; name: in lettering.py, `cap` high and `wide` across from `from`.
export function arrowBoard(m, f, { u0, long, o, y, high = 0.2, tip = high * 0.55, name, from = 0.12, cap = high * 0.4, wide }) {
  const e = u0 + long, P = [[u0, y], [e - tip, y], [e, y + high / 2], [e - tip, y + high], [u0, y + high]], face = gloss(0xeef0ee), edge = gloss(0x1d1f20, 'black'); for (const [s, d] of [[1, 0.012], [-1, -0.012]]) m.flat(f, P.map(([u, h]) => [u, o + d, h]), [0, s, 0], face);
  if (m.level < 2) return; P.forEach(([u, h], i) => { const [v, k] = P[(i + 1) % 5]; m.flat(f, [[u, o - 0.012, h], [v, o - 0.012, k], [v, o + 0.012, k], [u, o + 0.012, h]], [k - h, 0, u - v], edge); });
  if (name) lettering(m, f, name, { mid: u0 + from + wide / 2, o: o + 0.014, y: y + (high - cap) / 2, high: cap, wide, look: edge });
}

// A thick old wall or pier left standing in ruin (Cromwell's Castle, P1098): u0 to u1, o0 (behind) to o1, from y0 up to a top that rises and falls, [[u, y], ...], rough stones on all its sides and lying on its head. holes: those of its front and, turned about, of its back; faces: which it has, of 'front', 'back', 'left' and 'right'; masonry: { tones, mortar, far, and the rest as `oldwall` takes it }; head: settings of `wornPaving` for its top, null for none; fall: how much lower its top is at the back.
export function ruinedWall(m, f, { u0, u1, o0, o1, y0, top, holes = [] }, { faces = ['front', 'back', 'left', 'right'], masonry: { far = of('coursed', 0x9a8f7d), ...stone }, head = {}, fall = 0, seed = 1 }) {
  const at = lineAt(top), line = top.filter(([u]) => u > u0 && u < u1), T = [[u0, at(u0)], ...line, [u1, at(u1)]], lay = (g, w, n) => (m.level > 1 ? oldwall(m, g, w, { lay: fitted, size: [0.5, 0.3], cell: 0.16, out: 0.016, ...stone, mortar: { ...stone.mortar, whole: true }, seed: seed + n }) : m.wall(g, { ...w, look: { ...far, whole: true } }));
  if (faces.includes('front')) lay({ x: f.x, z: f.z, t: f.t, n: f.n, at: (u, o, y) => f.at(u, o + o1, y) }, { u0, u1, y0, top: T, holes }, 1);
  if (faces.includes('back')) { const g = f.back(0, o0); lay(g, { u0: -u1, u1: -u0, y0, top: T.map(([u, y]) => [-u, y - fall]).reverse(), holes: holes.map((h) => ({ ...h, u0: -h.u1, u1: -h.u0 })) }, 2); }
  for (const [name, u, s] of [['left', u0, -1], ['right', u1, 1]]) if (faces.includes(name)) { const { g, s: w } = side(f, u, s), a = Math.min(w * o0, w * o1), b = Math.max(w * o0, w * o1), y = at(u), Y = (v) => y - (fall * (o1 - w * v)) / (o1 - o0); lay(g, { u0: a, u1: b, y0, top: [[a, Y(a)], [b, Y(b)]] }, s + 5); }
  for (let i = 1; i < T.length; i++) if (T[i][0] - T[i - 1][0] < 0.01 && Math.abs(T[i][1] - T[i - 1][1]) > 0.05) { const up = T[i][1] > T[i - 1][1] ? -1 : 1, { g, s: w } = side(f, T[i][0], up), [p, q] = [T[i - 1][1], T[i][1]].sort((a, b) => a - b); lay(g, { u0: Math.min(w * o0, w * o1), u1: Math.max(w * o0, w * o1), y0: p - 0.05, top: [[Math.min(w * o0, w * o1), q], [Math.max(w * o0, w * o1), q]] }, i + 20); } // where its top goes down a step
  if (head) for (let i = 1; i < T.length; i++) { const [a, b] = [T[i - 1][0], T[i][0]]; if (b - a > 0.05) wornPaving(m, f, [[a, o0], [b, o0], [b, o1], [a, o1]], (u, o) => at(u) - (fall * (o1 - o)) / (o1 - o0), { far, stones: { high: [0.2, 0.36], long: [0.9, 2], joint: 0.05 }, heave: 0.07, pale: 0.5, moss: 0.2, rough: 3, cell: 0.14, seed: seed + i * 7, ...head }); }
}

// A solid flight of old stone steps standing out from a wall (Cromwell's Castle, P155, P379): u0 to u1, its top step at y1 from the wall to o0, then `n` more, each `going` further out, down to the ground at y0; foot: how low its masonry goes. masonry: as `ruinedWall` takes it; treads: their colours.
export function solidSteps(m, f, { u0, u1, o0, y1, y0, n, going, foot = y0 - 0.4 }, { masonry, treads = [0x968d7e, 0x8a8273, 0xa19787], seed = 1 } = {}) {
  const rise = (y1 - y0) / (n + 1), some = m.level > 0.5, count = some ? n : 3, k = (n * going) / count, drop = (rise * (n + 1)) / (count + 1);
  for (let i = 0; i <= count; i++) { const a = i ? o0 + (i - 1) * k : 0, b = o0 + i * k, y = y1 - i * drop, look = tint(of('concrete', treads[i % treads.length]), seed + i, 0.2), sink = (j) => 0.012 * chance(seed + i * 3.1 + j);
    if (m.level > 2) block(m, f, u0 - 0.03, u1 + 0.03, a - 0.06, b + 0.02, y - rise - 0.02, y - sink(1), look, { c: 0.02, back: true }); else m.box(f, u0, u1, a, b, some ? y - rise - 0.02 : foot, y, { ...look, whole: true }, { back: true }); }
  if (!some) return; const { far = of('coursed', 0x9a8f7d), ...stone } = masonry, O = o0 + n * going; // the two sides, their heads following the steps
  for (const [u, s] of [[u0, -1], [u1, 1]]) { const { g, s: w } = side(f, u, s), top = [[0, y1 - rise], [o0, y1 - rise], [O, y0 - 0.02]].map(([o, y]) => [w * o, y]).sort((a, b) => a[0] - b[0]), wall = { u0: Math.min(0, w * O), u1: Math.max(0, w * O), y0: foot, top }; if (m.level > 1) oldwall(m, g, wall, { lay: fitted, size: [0.4, 0.24], cell: 0.16, out: 0.012, ...stone, mortar: { ...stone.mortar, whole: true }, seed: seed + s }); else m.wall(g, { ...wall, look: { ...far, whole: true } }); }
  m.flat(f, [[u0, O - 0.01, foot], [u1, O - 0.01, foot], [u1, O - 0.01, y0], [u0, O - 0.01, y0]], [0, 1, 0], far);
}

const BED_EDGE = [0xa59a8b, 0x968b7d, 0xb3a898, 0x8a8175, 0xa8968a].map(lin);
// A row of squared field stones set side by side to hold the edge of a planted bed, no mortar showing (the bed under the terrace at Racket Town, P1281, P1347). line: [u, o] places; y: the ground, a number or (u, o) => height; high, wide: of the stones; long: the shortest and the longest.
export function stoneBedEdge(m, f, line, y, { high = 0.34, wide = 0.3, long = [0.24, 0.46], tones = BED_EDGE, seed = 1 } = {}) {
  const Y = typeof y === 'function' ? y : () => y, near = m.level > 2; if (m.level < 2) { for (let i = 1; i < line.length; i++) { const [a, b] = [line[i - 1], line[i]], [x, , z] = f.at(...a, 0), [p, , q] = f.at(...b, 0), g = new Frame(x, z, p - x, q - z), h = Y(...a); m.box(g, 0, Math.hypot(p - x, q - z), -wide / 2, wide / 2, h - 0.2, h + high, { layer: LAYER.concrete, color: tones[0] }, { back: true }); } return; }
  for (let i = 1, n = 0, d = 0; i < line.length; i++) { const [a, b] = [line[i - 1], line[i]], L = Math.hypot(b[0] - a[0], b[1] - a[1]), way = Math.atan2(b[1] - a[1], b[0] - a[0]); for (; d < L; n++) { const c = (v) => chance(seed + n * 3.9 + v), l = (long[0] + (long[1] - long[0]) * c(1)) * (near ? 1 : 1.5), t = (d + l / 2) / L, u = a[0] + (b[0] - a[0]) * t, o = a[1] + (b[1] - a[1]) * t, h = (high + 0.14) * (0.86 + 0.28 * c(2)); boulder(m, f, u, o, Y(u, o) - 0.14 + h / 2, [l * 1.04, wide * (0.9 + 0.3 * c(3)), h], way + 0.16 * (c(4) - 0.5), seed + n, { tones, square: 0.78, rough: 0.05, sides: [16, 9] }); d += l; } d -= L; }
}

// A close fence of weathered boards whose top rises and falls with the ground (Blockhouse Cottages, P1223, P1224): line [u, o, foot, top] at each post, both faces boarded, no rail along the top.
export function fallingFence(m, f, line, seed = 1, { look = FENCE, tones = GREYED, wide = 0.15 } = {}) {
  for (let i = 1; i < line.length; i++) { const [p, q] = [line[i - 1], line[i]], A = f.at(p[0], p[1], 0), B = f.at(q[0], q[1], 0), g = new Frame(A[0], A[2], B[0] - A[0], B[2] - A[2]), h = new Frame(B[0], B[2], A[0] - B[0], A[2] - B[2]), L = Math.hypot(B[0] - A[0], B[2] - A[2]), y0 = Math.min(p[2], q[2]), T = 0.035;
    for (const [k, a, b] of [[g, p[3], q[3]], [h, q[3], p[3]]]) boards(m, k, { u0: 0, u1: L, o: T, y0, top: [[0, a], [L, b]], tones, look: { ...look, whole: true }, wide, seed: seed + i * 1.7, uneven: 0.25 });
    if (m.level >= 1) m.flat(g, [[0, -T - 0.01, p[3]], [L, -T - 0.01, q[3]], [L, T + 0.01, q[3]], [0, T + 0.01, p[3]]], [0, 0, 1], { ...look, whole: true }); if (m.level >= 1) for (const [u, s, y] of [[0, -1, p[3]], [L, 1, q[3]]]) m.flat(g, [[u, -T, y0], [u, T, y0], [u, T, y], [u, -T, y]], [s, 0, 0], look); }
}

const COBBLES = [0x7d756c, 0x8e8378, 0x6c655d, 0x93846f, 0x807160, 0x8f867c].map(lin), BEDDED_IN = of('coursed', 0x8d8476), BANK_GAP = of('concrete', 0x3f372e);
// The face of a planted bank built dry of stones from the shore (Blockhouse Cottages, P1223): great boulders set along its foot, two or three rows of small cobbles over them, and a row of long ones stood on end along its top.
// line: [u, o, foot, top] at each corner, its face to the right of the way it runs, seen from above, when side is 1, to the left when -1; crown: how high the stones of the top row stand; base: [shortest, longest] of the boulders, null for none; course: how high the small rows are.
export function cobbledBank(m, f, line, { side = 1, seed = 1, tones = COBBLES, crown = 0.32, base = [0.55, 1.15], course = 0.2, deep = 0.3, far = BEDDED_IN } = {}) {
  for (let i = 1; i < line.length; i++) {
    const [p, q] = side > 0 ? [line[i - 1], line[i]] : [line[i], line[i - 1]], A = f.at(p[0], p[1], 0), B = f.at(q[0], q[1], 0), g = new Frame(A[0], A[2], B[0] - A[0], B[2] - A[2]), L = Math.hypot(B[0] - A[0], B[2] - A[2]), foot = (u) => p[2] + ((q[2] - p[2]) * u) / L, top = (u) => p[3] + ((q[3] - p[3]) * u) / L, near = m.level > 2, s0 = seed + i * 31;
    m.wall(g, { u0: 0, u1: L, o: near ? -0.09 : 0, y0: Math.min(p[2], q[2]) - 0.5, top: [[0, top(0) - (near ? 0.12 : 0.02)], [L, top(L) - (near ? 0.12 : 0.02)]], look: near ? BANK_GAP : far }); if (!near) { m.flat(g, [[0, -deep, top(0) - 0.02], [L, -deep, top(L) - 0.02], [L, 0, top(L) - 0.02], [0, 0, top(0) - 0.02]], [0, 0, 1], far); continue; }
    const stone = (c, y, l, h, w, s, sq) => boulder(m, g, c, -w * 0.28, y, [l, w, h], 0, s, { tones, square: sq, rough: 0.035, cut: 3, sides: [11, 7] });
    const row = (y, h, [a, b], w, s, sq, skip = 0) => { for (let u = 0, j = 0; u < L - 0.04; j++) { let l = a + (b - a) * chance(s + j * 2.7); if (L - u - l < a * 0.6) l = L - u; const c = u + l / 2, k = s + j * 1.9; if (chance(k * 1.3) >= skip) { const H = (typeof h === 'function' ? h(c) : h) * (0.9 + 0.2 * chance(k)); stone(c, y(c) + H / 2, l * 1.06, H * 1.06, w, k, sq); } u += l; } };
    const tall = base ? 0.3 : 0; if (base) { for (let u = 0, j = 0; u < L - 0.04; j++) { let l = base[0] + (base[1] - base[0]) * chance(s0 + j * 2.3); if (L - u - l < base[0] * 0.7) l = L - u; const H = tall * (0.85 + 0.45 * chance(s0 + j * 5.1)); stone(u + l / 2, foot(u + l / 2) + H / 2 - 0.06, l * 1.04, H + 0.1, 0.5, s0 + j * 3.1, 0.6); u += l; } }
    const room = (u) => top(u) - crown - foot(u), rows = Math.max(0, Math.round((room(L / 2) - tall * 0.7) / course)); for (let r = rows - 1; r >= 0; r--) row((u) => top(u) - crown - (rows - r) * ((room(u) - tall * 0.9) / rows), (u) => (room(u) - tall * 0.9) / rows, [course * 0.75, course * 1.45], 0.3, s0 + 7 + r * 11, 0.5);
    row((u) => top(u) - crown, crown, [crown * 0.45, crown * 0.75], 0.32, s0 + 3, 0.55);
  }
}

// Fence boards gone grey, for `panelFence` (the garden walls by the Park, Hugh Town, P1140).
export const GREY_PANELS = [0x8d908c, 0x858884, 0x979a95, 0x7c7f7b];
// A low garden wall along a street under a worn coping of stones (Shearwater House, P1389; P1140): granite in courses where `tones` are given, else cement. a, b: along it; o: [its back, its face]; top, foot: heights; iron: the look of railings on it up to `rail`, or nothing; both: true where its back is seen too, of the same stones (P1568); soft: how far the coping's edges are worn round; cope: its colour.
export function copedBank(m, f, a, b, { top, foot, o: [o0, o1] = [3.1, 3.36], tones, iron, rail = top + 0.55, both = false, soft = 0.018, cope = 0x8f897c }) {
  const near = m.level > 2, look = of('concrete', 0x7f786b), body = { u0: a, u1: b, o: o1, y0: foot - 0.5, top: [[a, top - 0.08], [b, top - 0.08]] }; if (tones && near) granite(m, f, body, 'coursed', { tones, high: [0.18, 0.26], seed: 3 }); else m.wall(f, { ...body, look: tones ? of('coursed', 0x8f8474) : look }); if (both && tones && near) granite(m, f.back(0, 0), { ...body, u0: -b, u1: -a, o: -o0, top: [[-b, top - 0.08], [-a, top - 0.08]] }, 'coursed', { tones, high: [0.18, 0.26], seed: 8 }); else m.flat(f, [[a, o0, foot - 0.4], [b, o0, foot - 0.4], [b, o0, top - 0.05], [a, o0, top - 0.05]], [0, -1, 0], look); for (const [u, s] of [[a, -1], [b, 1]]) m.flat(f, [[u, o0, foot - 0.5], [u, o1, foot - 0.5], [u, o1, top - 0.05], [u, o0, top - 0.05]], [s, 0, 0], look);
  const n = near ? Math.max(1, Math.round((b - a) / 1.1)) : 1; for (let i = 0; i < n; i++) { const p = a + ((b - a) * i) / n, q = a + ((b - a) * (i + 1)) / n, t = 0.94 + 0.12 * chance(i * 3.3 + a), c = of('concrete', cope); c.color = c.color.map((v) => v * t); if (near) block(m, f, p + 0.003, q - 0.003, o0 - 0.03, o1 + 0.04, top - 0.085, top + 0.004 * chance(i), c, { c: soft, back: true }); else m.box(f, p, q, o0 - 0.03, o1 + 0.04, top - 0.085, top, c, { back: true, under: true }); }
  if (iron) kerbRailings(m, f, a + 0.05, b - 0.05, o1 - 0.11, top, rail, iron);
}
// A light iron gate (Shearwater House and its neighbours, P1389): upright bars with points over three rails, or a bowed top if `arch`. a, b: its sides; o: where it hangs; y0, y1: its foot and top rail.
export function ironGate(m, f, a, b, { o = 3.25, y0, y1, look, arch = false }) {
  if (m.level < 2) return; const near = m.level > 2, bar = (p, q, r = 0.009) => m.mesh.bar(f.at(p[0], o, p[1]), f.at(q[0], o, q[1]), r, look, near ? 6 : 3), c = (a + b) / 2, top = (u) => y1 + (arch ? 0.14 * (1 - ((u - c) / ((b - a) / 2)) ** 2) : 0), n = near ? 8 : 5;
  for (const y of [y0 + 0.05, y0 + 0.32, ...(arch ? [y1 - 0.02] : [y1])]) m.box(f, a, b, o - 0.012, o + 0.012, y - 0.013, y + 0.013, look, { under: true, back: true }); for (let i = 0; i <= n; i++) { const u = a + ((b - a) * i) / n; bar([u, y0], [u, top(u) + (arch ? 0 : 0.1)], i % n ? 0.009 : 0.016); if (arch && i) bar([a + ((b - a) * (i - 1)) / n, top(a + ((b - a) * (i - 1)) / n)], [u, top(u)], 0.012); }
}

const PIER_STONES = [0x8f8880, 0x807a72, 0x9c948a, 0x77706a, 0x988473, 0x8a847c].map(lin);
// A pier of great rough granite boulders laid one on another, as the open fronts at Valhalla stand on (P35): its middle at u, o, `wide` along u and `deep` along o, from y0 to y1, n stones high, some of them in two halves; turn: round from the frame.
export function boulderPier(m, f, u, o, { wide = 0.7, deep = 0.7, y0, y1, n = Math.max(2, Math.round((y1 - y0) / 0.42)), turn = 0, tones = PIER_STONES, seed = 1 }) {
  if (m.level < 2) { m.box(f, u - wide / 2, u + wide / 2, o - deep / 2, o + deep / 2, y0 - 0.1, y1, { ...of('rubble', 0x95887a), whole: true }, { back: true }); return; }
  const parts = Array.from({ length: n }, (_, i) => 0.75 + 0.6 * chance(seed + i * 3.3)), all = parts.reduce((a, b) => a + b, 0), c = Math.cos(turn), s = Math.sin(turn); let y = y0 - 0.06;
  m.box(f, u - wide * 0.3, u + wide * 0.3, o - deep * 0.3, o + deep * 0.3, y0 - 0.1, y1 - 0.08, of('concrete', 0x4f473e), { back: true });
  parts.forEach((p, i) => { const h = ((y1 - y0 + 0.06) * p) / all, r = (k) => chance(seed * 2.1 + i * 5.7 + k), two = i > 0 && i < n - 1 && r(1) > 0.62, how = { tones, square: 0.72, cut: 3, rough: 0.045, sides: [20, 11] }; for (const k of two ? [-1, 1] : [0]) { const a = k * wide * 0.25 + 0.05 * (r(2) - 0.5), b = 0.06 * (r(3) - 0.5); boulder(m, f, u + a * c - b * s, o + a * s + b * c, y + h / 2, [(two ? 0.56 : 0.98 + 0.2 * r(4)) * wide, (0.95 + 0.2 * r(5)) * deep, h * 1.1], turn + 0.3 * (r(6) - 0.5), seed + i * 7.1 + k, how); } y += h; });
}

const TUBE_WHITE = gloss(0xe3e6e2);
// White painted rails of tube on round posts, following a curve: [u, o, y] from post to post (the bed before Valhalla, P100, P89). high: of the top rail; rails: how high each runs, as shares of that.
export function roundRails(m, f, line, { high = 0.95, rails = [1, 0.64, 0.3], r = 0.022, post = 0.03, look = TUBE_WHITE } = {}) {
  if (m.level < 1) return; const n = m.level > 2 ? 8 : 4; for (const [u, o, y] of line) m.mesh.bar(f.at(u, o, y - 0.15), f.at(u, o, y + high + 0.03), post, look, n); for (let i = 1; i < line.length; i++) for (const k of rails) m.mesh.bar(f.at(line[i - 1][0], line[i - 1][1], line[i - 1][2] + high * k), f.at(line[i][0], line[i][1], line[i][2] + high * k), r, look, n);
}

// Split logs stacked against a wall, their sawn ends to +o: u0 to u1, `deep` out from o, heaped to `high` in its middle over y (P100).
export function logPile(m, f, { u0, u1, o, deep = 0.45, y, high = 0.8, seed = 1, bark = 0x6b4a35, sawn = [0xb5683a, 0xc47a48, 0xa85c34, 0xcf8d5c] }) {
  const crown = (u) => y + high * (1 - 0.5 * Math.abs((2 * (u - u0)) / (u1 - u0) - 1) ** 2); if (m.level < 2) { m.box(f, u0, u1, o, o + deep, y - 0.1, y + high * 0.85, of('boards', sawn[0])); return; }
  m.box(f, u0 + 0.05, u1 - 0.05, o, o + deep * 0.8, y - 0.1, y + high * 0.45, of('render', 0x2c1f18)); const d = m.level > 2 ? 0.125 : 0.22; for (let j = 0, v = y + d * 0.4; v < y + high; j++, v += d * 0.8) for (let i = 0, u = u0 + d / 2 + (j % 2) * d * 0.5; u < u1 - d / 2; i++, u += d * 0.98) { if (v > crown(u) - d * 0.3) continue;
    const q = (k) => chance(seed + i * 3.1 + j * 7.7 + k), R = d * (0.42 + 0.12 * q(1)), e = o + deep * (0.9 + 0.2 * q(2)), k = m.level > 2 ? (q(3) > 0.5 ? 7 : 4) : 4, a0 = q(4) * 6.28, ring = Array.from({ length: k }, (_, t) => { const a = a0 + (t / k) * 6.28318, w = R * (0.85 + 0.25 * q(5 + t)); return [u + w * Math.cos(a), v + w * Math.sin(a)]; }); m.flat(f, ring.map(([p, h]) => [p, e, h]), [0, 1, 0], of('boards', sawn[Math.floor(q(12) * sawn.length)])); for (let t = 0; t < k; t++) { const [p, h] = ring[t], [p2, h2] = ring[(t + 1) % k]; m.flat(f, [[p, o, h], [p2, o, h2], [p2, e, h2], [p, e, h]], [(p + p2) / 2 - u, 0, (h + h2) / 2 - v], of('boards', bark)); } }
}

const BRANCHWOOD = [0x9a8f80, 0x87796a, 0xa99f90, 0x766959];
// A walk-through arch of driftwood and crooked branches: bent boughs in pairs that cross at the top, with thinner ones woven along them. It runs along o from o0 to o1, half wide to either side of u; high: to its top; n: how many hoops.
export function branchArch(m, f, { u, o0, o1, y, half = 1.2, high = 2.5, n = 5, r = 0.05, tones = BRANCHWOOD, seed = 1 }) {
  const near = m.level > 2, look = (k) => of('boards', tones[Math.floor(chance(seed + k * 3.1) * tones.length)]), jig = (k, w = 0.14) => (chance(seed + k * 7.7) - 0.5) * 2 * w;
  const at = (t, o, k) => { const a = Math.PI * t; return [u - half * Math.cos(a) * (1 + 0.1 * Math.sin(a * 2)) + jig(k), o + jig(k + 0.3, 0.2), y + high * Math.sin(a) ** 0.75 + (t > 0.02 && t < 0.98 ? jig(k + 0.6, 0.1) : 0)]; };
  if (m.level < 2) { if (m.level > 0.5) for (const o of [o0, o1]) for (let j = 0; j < 4; j++) { const P = (t) => { const a = Math.PI * t; return f.at(u - half * Math.cos(a), o, y + high * Math.sin(a) ** 0.75); }; m.mesh.bar(P(j / 4), P((j + 1) / 4), 0.13, { ...of('boards', 0x8b7f70), whole: true }, 3); } return; }
  const draw = (P, k, thick, sides) => { for (let j = 1; j < P.length; j++) m.mesh.bar(f.at(...P[j - 1]), f.at(...P[j]), thick * (1 - 0.35 * Math.abs((j - 0.5) / (P.length - 1) - 0.5)), look(k), sides); }, parts = near ? 9 : 5, hoops = near ? n * 2 : n;
  for (let i = 0; i < hoops; i++) { const o = o0 + ((o1 - o0) * i) / (hoops - 1); draw(Array.from({ length: parts + 1 }, (_, j) => at(j / parts, o, i * 20 + j)), i, r * (0.8 + 0.5 * chance(seed + i)), near ? 7 : 4); }
  for (let i = 0; i < (near ? 26 : 8); i++) { const t = 0.06 + 0.88 * chance(seed + i * 5.3), d = 0.2 * (chance(seed + i * 9.1) - 0.5), P = Array.from({ length: 5 }, (_, j) => at(Math.min(0.97, Math.max(0.03, t + (d * j) / 4)), o0 - 0.15 + ((o1 - o0 + 0.3) * j) / 4, 400 + i * 9 + j)); draw(P, i + 50, r * (0.35 + 0.4 * chance(seed + i * 2.3)), near ? 5 : 3); }
  if (near) for (let i = 0; i < 40; i++) { const t = 0.04 + 0.92 * chance(seed + i * 4.1), o = o0 + (o1 - o0) * chance(seed + i * 6.7), p = at(t, o, 800 + i), a = Math.PI * t; m.mesh.bar(f.at(...p), f.at(p[0] - Math.cos(a) * 0.3 + jig(i, 0.25), p[1] + jig(i + 9, 0.3), p[2] + Math.sin(a) * 0.3), 0.012, look(i + 90), 4); }
}

const DRYDARK = of('render', 0x2a2722);
// A dry wall of rounded field stones of every size, laid with no courses, each fitted to the ones round it, black hollows between them and big loose ones along its top (behind the telephone box on St Agnes, P1638). line: [u, o, foot, top] places along its middle, gentle bends only; both faces are built. wide: across; size: [long, high] of a middling stone; joint: between stones at their widest; belly: how far a stone bulges out of the face;
// tones: the stones' colours as hex; lichen: how much of them is grown over pale, 0 to 1; cope: [shortest, longest] of the stones on top; sides: which faces, [left, right] as the line runs; far: its one look from further off.
export function pillowWall(m, f, line, { wide = 0.6, size = [0.27, 0.21], joint = 0.008, belly = 0.07, tones = [0x8b8577, 0x9a927f, 0x7a7469, 0xa39a86, 0x6f6a62], lichen = 0.3, cope = [0.24, 0.5], sides = [true, true], far = of('rubble', 0x857e70), seed = 1 } = {}) {
  const P = line.map(([u, o, a, b]) => [...xz(f, u, o), a, b]), runs = P.slice(1).map((p, i) => Math.hypot(p[0] - P[i][0], p[1] - P[i][1])), from = runs.reduce((s, l) => [...s, s.at(-1) + l], [0]), all = from.at(-1), h = wide / 2, near = m.level > 2, hue = tones.map(lin), pale = lin(0xb9b8ab), at = (d) => { let k = 0; while (k < runs.length - 1 && d > from[k + 1]) k++; return [k, d - from[k]]; };
  const G = runs.map((_, i) => new Frame(P[i][0], P[i][1], P[i + 1][0] - P[i][0], P[i + 1][1] - P[i][1])), head = lineAt(P.map((p, i) => [from[i], p[3]])), foot = Math.min(...P.map((p) => p[2]));
  G.forEach((g, i) => { const l = runs[i], core = m.level > 1; if (!core) { m.box(g, -0.05, l + 0.05, -h, h, P[i][2] - 0.2, (P[i][3] + P[i + 1][3]) / 2, far, { back: true }); return; } const q = h - 0.09, lo = P[i][2] - 0.2, [a, b] = [P[i][3] - 0.12, P[i + 1][3] - 0.12]; for (const s of [1, -1]) m.flat(g, [[-0.04, s * q, lo], [l + 0.04, s * q, lo], [l + 0.04, s * q, b], [-0.04, s * q, a]], [0, s, 0], DRYDARK); m.flat(g, [[-0.04, -q, a], [l + 0.04, -q, b], [l + 0.04, q, b], [-0.04, q, a]], [0, 0, 1], DRYDARK); for (const [u, s, y] of [[-0.04, -1, a], [l + 0.04, 1, b]]) m.flat(g, [[u, -q, lo], [u, q, lo], [u, q, y], [u, -q, y]], [s, 0, 0], DRYDARK); }); if (m.level < 2) return;
  for (const s of [1, -1]) { if (!sides[s > 0 ? 0 : 1]) continue; const stones = fitted({ u0: 0, u1: all, y0: foot, top: (d) => head(Math.min(all, Math.max(0, d))) - 0.1 }, { size, big: 0.2, small: 0.3, joint, seed: seed + s });
    stones.forEach((ring, n) => { const c = ring.reduce((t, [a, b]) => [t[0] + a / ring.length, t[1] + b / ring.length], [0, 0]), [k, d] = at(c[0]), g = G[k], dx = d - c[0], r = Math.min(...ring.map(([a, b]) => Math.hypot(a - c[0], b - c[1]))), K = (q) => chance(seed * 1.7 + n * 3.1 + s * 7 + q), out = belly * (0.45 + 0.8 * K(1)) * Math.min(1, r / 0.08), base = hue[Math.floor(K(2) * hue.length)].map((v) => v * (0.8 + 0.4 * K(3))), tip = [(K(4) - 0.5) * 0.5, (K(5) - 0.35) * 0.5];
      const V = near ? [[1, -0.1], [0.95, 0.02], [0.82, 0.42], [0.58, 0.8], [0.28, 0.97], [0.02, 1]] : [[1, -0.1], [0.8, 0.5], [0.02, 1]], M = ring.length, p = (i, j) => { const [t, e] = V[i], [a, b] = ring[((j % M) + M) % M], w = near ? 0.014 * (chance(n * 7.7 + i * 5.1 + (j % M) * 3.3 + s) - 0.5) * (1 - t * 0.5) : 0, x = c[0] + (a - c[0]) * t, y = Math.min(c[1] + (b - c[1]) * t, head(Math.min(all, Math.max(0, x))) - 0.05 - 0.02 * e); return [x + dx, s * (h - 0.05 + out * e + (e > 0 ? (tip[0] * (x - c[0]) + tip[1] * (y - c[1])) * 0.5 : 0) + w), y]; };
      const grown = lichen * 2 * K(6); sheet(m, g, V.length - 1, M, p, (i, j) => { const q = chance(n * 2.3 + i * 9.1 + (j % M) * 4.7), t = near && q < grown * 0.8 ? 0.55 : 0, e = (0.55 + 0.5 * Math.min(1, i / 2)) * (0.86 + 0.28 * chance(n + i * 3.3 + (j % M) * 7.1)); return base.map((v, b) => (v + (pale[b] - v) * t) * e); }, { round: true, from: [c[0] + dx, s * (h - 0.4), c[1]], ...(near ? grained(n * 1.3 + seed, r * 3, r * 3) : { layer: of('rubble', 0).layer }) }); }); }
  for (let d = 0.02, n = 0; d < all - 0.1; n++) { const K = (q) => chance(seed * 2.9 + n * 4.3 + q), l = cope[0] + (cope[1] - cope[0]) * K(1) ** 1.6, [k, u] = at(Math.min(all, d + l / 2)), high = Math.min(0.2, l * (0.4 + 0.2 * K(2))); boulder(m, G[k], u, (K(3) - 0.5) * 0.12, head(d + l / 2) - 0.1 + high * 0.25, [l * 1.1, Math.min(wide * 0.95, l * (1.1 + 0.4 * K(4))), high], (K(5) - 0.5) * 0.5, seed + n * 3, { tones: hue, sides: [14, 8], square: 0.35, rough: 0.13, cut: 5, lichen: { color: pale, much: lichen } }); d += l * 0.96; }
}

// A raised bed along a lane: a low wall of field stones that holds the earth up, a kerb along its foot, and the bare earth behind it, for plants to stand on at 10 cm below the wall's top (beside the flats behind the Town Hall, P1599). edge: the wall's line, [u, o, top]; inner: the bed's other side, a place [u, o] for each place of edge, where the earth slopes off to `foot`; kerb: how far its bottom lies below the wall's top, 0 for none; face: as for `beddedWall`.
export function raisedBed(m, f, { edge, inner, foot, kerb = 0, face, wide = 0.34, earth = of('render', 0x5a4836), stone = of('concrete', 0xa39c8e), seed = 1 }) {
  beddedWall(m, f, edge, { foot, wide, face, seed });
  for (let i = 1; i < edge.length; i++) {
    const [p, q] = [edge[i - 1], edge[i]], [a, b] = [inner[i - 1], inner[i]], y = [p[2] - 0.1, q[2] - 0.1], side = Math.sign(p[0] - a[0]) || 1, long = Math.hypot(q[0] - p[0], q[1] - p[1]);
    m.flat(f, [[p[0], p[1], y[0]], [q[0], q[1], y[1]], [b[0], b[1], y[1]], [a[0], a[1], y[0]]], [0, 0, 1], earth); m.flat(f, [[a[0], a[1], y[0]], [b[0], b[1], y[1]], [b[0] - side * 0.9, b[1], foot], [a[0] - side * 0.9, a[1], foot]], [-side * 0.6, 0, 0.8], earth);
    if (!kerb || m.level < 2) continue;
    const s = side * (wide / 2), [g] = stretch(f, [p[0] + s, p[1]], [q[0] + s, q[1]]), n = Math.max(1, Math.round(long / 0.9)); for (let j = 0; j < n; j++) { const v = p[2] + ((q[2] - p[2]) * (j + 0.5)) / n - kerb; m.box(g, (long * j) / n, (long * (j + 1)) / n - 0.01, -0.14, 0.14, v - 0.3, v + 0.08, stone, { back: true }); }
  }
}

const NETTED = of('render', 0x20221f), NET_BACK = of('render', 0x0f100f), NET_POST = [0x4f473d, 0x453e35, 0x575046], SHED_LID = of('concrete', 0x8f9290);
// A long low shed of black netting stretched over posts under a flat felted roof, as growers keep plants and gear in (behind the gate on Gugh, P1666). u0, u1, o0, o1: its sides; top: the roof; foot: (u, o) => the ground; posts: metres from one to the next; end: what closes its right end and the last bay of its front, [[from, to, 'pane' or 'boards'], ...] as shares of that end from the front, the rest net; board: how high its foot is boarded.
export function nettedShed(m, f, { u0, u1, o0, o1, top, foot, posts = 1.9, end = [], board = 0.35, lid = SHED_LID, seed = 1 }) {
  const near = m.level > 2, fine = m.level > 1, low = Math.min(foot(u0, o0), foot(u1, o0), foot(u0, o1), foot(u1, o1)) - 0.3; m.box(f, u0 - 0.12, u1 + 0.12, o0 - 0.12, o1 + 0.12, top - (fine ? 0.07 : 0.3), top, lid, { back: true, under: true });
  for (const [g, a, b, last] of [[f, u0, u1, o1], [f.back(0, 0), -u1, -u0, -o0], [f.across(0, 0, 1), -o1, -o0, u1], [f.across(0, 0, -1), o0, o1, -u0]]) {
    const at = g.at(0, last, 0), h = new Frame(at[0], at[2], ...g.t), right = last === u1 && g !== f, L = b - a; m.wall(h, { u0: a, u1: b, o: fine ? -0.04 : 0, y0: low, top: [[a, top - 0.06], [b, top - 0.06]], look: fine ? NET_BACK : NETTED }); if (!fine) continue;
    const n = Math.max(1, Math.round(L / posts)), ground = (u) => { const [x, , z] = h.at(u, 0, 0), p = [(x - f.x) * f.t[0] + (z - f.z) * f.t[1], (x - f.x) * f.n[0] + (z - f.z) * f.n[1]]; return foot(...p); };
    for (let i = 0; i <= n; i++) { const u = a + (L * i) / n, p = Math.min(Math.max(u, a + 0.05), b - 0.05); m.box(h, p - 0.045, p + 0.045, -0.06, 0.035, ground(p) - 0.3, top - 0.05, near ? timber(h, NET_POST[i % 3], 'y', i + seed) : of('boards', NET_POST[i % 3]), { back: true }); }
    m.box(h, a, b, -0.01, 0.045, top - 0.2, top - 0.09, of('boards', NET_POST[0]), { under: true }); if (board) for (let i = 0; i < n; i++) { const p = a + (L * i) / n, q = a + (L * (i + 1)) / n, y = Math.min(ground(p), ground(q)); m.box(h, p, q, -0.02, 0.03, y - 0.3, y + board, of('boards', NET_POST[(i + 1) % 3]), { under: true }); }
    if (near) for (let i = 0; i < n * 3; i++) { const p = a + (L * (i + chance(seed + i))) / (n * 3), w = 0.3 + 0.5 * chance(i * 3.1 + seed), y = ground(p) + 0.4, t = top - 0.25, k = chance(i * 1.9 + seed) * 0.4; m.flat(h, [[p, -0.02, y], [Math.min(b, p + w), -0.02, y], [Math.min(b, p + w * 0.8), -0.03, t], [Math.max(a, p - w * 0.2), -0.03, t]], [0, 1, 0], { ...NETTED, color: NETTED.color.map((v) => v * (0.8 + k * 2)) }); } // folds of the net
    if (right) for (const [s, e, kind] of end) { const p = a + L * s, q = a + L * e, y = ground((p + q) / 2); if (kind === 'pane') m.box(h, p, q, 0, 0.05, y + 0.1, top - 0.1, gloss(0xaebccb, 'varnish'), { under: true }); else boards(m, h, { u0: p, u1: q, o: 0.045, y0: y - 0.2, top: [[p, top - 0.09], [q, top - 0.09]], tones: [0x6b6153, 0x5f574b, 0x776c5d, 0x554d42], seed }); }
  }
}

const BATTENED = [0xa9a498, 0x9a958a, 0xb6b1a5, 0x8d887d];
// A field gate of pale weathered timber hung on one stout post and standing open: four rails with braces up and down between them in a zigzag, the lowest close to the grass (the gateway on Gugh, P1666). [u, o] of the post it hangs on and of its far end; y: the ground at each; high: to its top rail; post: how thick and how high the hanging post is.
export function zigzagGate(m, f, from, to, y, { high = 1.3, post = [0.11, 1.7], rails = [0.3, 0.58, 0.9, 1], tones = BATTENED, latch = 1.25, dark = 0x5d5a54 } = {}) {
  const [g, L] = stretch(f, from, to), lean = ([u, o, h]) => [u, o, h + y[0] + ((y[1] - y[0]) * u) / L], wood = (n, way) => timber(g, tones[n % tones.length], way, n * 1.7); m.box(g, -post[0], post[0], -post[0], post[0], y[0] - 0.4, y[0] + post[1], of('boards', dark), { back: true }); if (m.level < 1) return;
  const bar = (a, b, p, q, lo, hi, n, way) => (m.level > 2 ? block(m, g, a, b, p, q, lo, hi, wood(n, way), { c: 0.006, back: true, way: lean }) : m.box(g, a, b, p, q, lo + y[0], hi + y[0], of('boards', tones[n % tones.length]), { under: true, back: true })), at = rails.map((r) => high * r - 0.045);
  rails.forEach((r, i) => bar(0.13, L, -0.02, 0.02, high * r - 0.1, high * r, i, 'u')); bar(0.13, 0.25, -0.035, 0.035, 0.1, high + 0.08, 2, 'y'); bar(L - 0.09, L, -0.03, 0.03, 0.1, high + 0.12, 1, 'y'); if (m.level < 2) return;
  const a = 0.25, b = L - 0.09, w = (b - a) / 4; for (const [p, q, r, s, n] of [[a, at[3], a + w * 1.1, at[0], 0], [a, at[0], a + w * 2, at[3], 1], [a + w * 2, at[3], a + w * 3, at[1], 2], [a + w * 3, at[1], b, at[3], 3]]) { const l = Math.hypot(r - p, s - q), dx = (-(s - q) / l) * 0.045, dy = ((r - p) / l) * 0.045; for (const [k, z] of [[0.034, 1], [-0.034, -1]]) m.flat(g, [[p - dx, k, q - dy], [r - dx, k, s - dy], [r + dx, k, s + dy], [p + dx, k, q + dy]].map(lean), [0, z, 0], wood(n, 'u')); }
  if (latch) m.box(g, L + 0.06, L + 0.2, -0.07, 0.07, y[1] - 0.4, y[1] + latch, of('boards', tones[3]), { back: true });
}

// A board of weathered wood cut to a point at one end and nailed across a post, a word painted on both its faces (PRIVATE, by the gateway on Gugh, P1666). u, o: the post; y: [the ground, the board's middle, the post's head]; turn: which way the board's tip points, round from +u; back, tip: how far it reaches from the post; word: in lettering.py, `cap` high and `wide` across.
export function pointedSign(m, f, u, o, [y, mid, head], { turn = 0, back = 0.3, tip = 1.3, high = 0.24, fall = 0, word, cap = 0.13, wide = 0.9, face = 0xc9c6bb, ink = 0x24262a, post = 0.05 } = {}) {
  m.mesh.bar(f.at(u, o, y - 0.3), f.at(u, o, head), post, of('boards', 0x8a8378), m.level > 2 ? 10 : 4); const g = new Frame(f.at(u, o, 0)[0], f.at(u, o, 0)[2], f.t[0] * Math.cos(turn) - f.n[0] * Math.sin(turn), f.t[1] * Math.cos(turn) - f.n[1] * Math.sin(turn)), P = [[-back, mid - high / 2], [tip - high * 0.6, mid - high / 2], [tip, mid], [tip - high * 0.6, mid + high / 2], [-back, mid + high / 2]].map(([a, h]) => [a, h - a * fall]), look = { ...of('boards', face), whole: true };
  for (const [s, d] of [[1, post + 0.03], [-1, post]]) m.flat(g, P.map(([a, h]) => [a, d, h]), [0, s, 0], look); if (m.level < 2) return; P.forEach(([a, h], i) => { const [b, k] = P[(i + 1) % 5]; m.flat(g, [[a, post, h], [b, post, k], [b, post + 0.03, k], [a, post + 0.03, h]], [k - h, 0, a - b], look); });
  if (word) for (const way of [1, -1]) { const q = way > 0 ? g : g.back(0, 0), c = way * ((tip - high * 0.6 - back) / 2); lettering(m, q, word, { mid: c, o: way > 0 ? post + 0.032 : -post + 0.002, y: mid - cap / 2 - way * c * fall, high: cap, wide, look: gloss(ink, 'black') }); }
}

const GREEN_MESH = of('render', 0x2f6f63), GREEN_FOLD = of('render', 0x3a8072);
// A tall screen of green netting stretched between poles, such as shelters a garden or stands round a court (on Gugh, P1667). a, b: its two ends [u, o]; y: the ground at each; high: how tall at each; poles: metres between them; cloth, fold: its colour, and that of every other width of it.
export function netScreen(m, f, a, b, y, { high = [3.5, 3.5], poles = 3, cloth = GREEN_MESH, fold = GREEN_FOLD } = {}) {
  const [g, L] = stretch(f, a, b), n = m.level > 1 ? Math.max(1, Math.round(L / poles)) : 1, at = (u, t) => y[0] + ((y[1] - y[0]) * u) / L + t * (high[0] + ((high[1] - high[0]) * u) / L), K = m.level > 2 ? 4 : 1;
  for (let i = 0; i < n * K; i++) { const p = (L * i) / (n * K), q = (L * (i + 1)) / (n * K), d = (u) => (K > 1 ? 0.06 * Math.sin((u / L) * n * Math.PI) ** 2 : 0); for (const s of [1, -1]) m.flat(g, [[p, d(p) + s * 0.004, at(p, 0.02)], [q, d(q) + s * 0.004, at(q, 0.02)], [q, d(q) + s * 0.004, at(q, 1)], [p, d(p) + s * 0.004, at(p, 1)]], [0, s, 0], { ...(Math.floor(i / K) % 2 ? fold : cloth), whole: true }); }
  if (m.level > 1) { for (let i = 0; i <= n; i++) { const u = (L * i) / n; m.mesh.bar(g.at(u, -0.06, at(u, 0) - 0.3), g.at(u, -0.06, at(u, 1) + 0.08), 0.035, of('boards', 0x77756a), m.level > 2 ? 8 : 4); } for (const t of [0.26, 1]) m.mesh.bar(g.at(0, 0.03, at(0, t)), g.at(L, 0.03, at(L, t)), 0.012, of('render', 0x7fae9f), 4); }
}

const WINDNET = of('render', 0x4f86ad);
// A fence of woven windbreak netting on wooden posts, such as gardens and fowl runs near the shore have (round the pen on Bryher's north track, P94). line: [u, o, ground] at each corner; high: of the netting; gap: from post to post; net: its look, blue if not said.
// Close to, each stretch hangs a little between its posts and the weave shows in bands; from far off it is one sheet, seen from both sides.
export function windbreakFence(m, f, line, { high = 1.2, gap = 2.4, net = WINDNET, wood = of('boards', 0x8d8371), seed = 1 } = {}) {
  const near = m.level > 2, fine = m.level > 1;
  for (let i = 1; i < line.length; i++) { const [A, B] = [line[i - 1], line[i]], n = fine ? Math.max(1, Math.round(Math.hypot(B[0] - A[0], B[1] - A[1]) / gap)) : 1, out = [A[1] - B[1], B[0] - A[0], 0], l = Math.hypot(...out), P = (t, h) => [0, 1, 2].map((k) => A[k] + (B[k] - A[k]) * t + (k === 2 ? h : 0));
    for (let k = 0; k < n; k++) { const S = near ? 4 : 1, R = near ? 5 : 1; for (let a = 0; a < S; a++) for (let b = 0; b < R; b++) { const q = (x, h) => P((k + x / S) / n, 0.06 + (high - 0.06) * (h / R) - (near && h === R ? 0.05 * Math.sin((x / S) * Math.PI) : 0)), c = [q(a, b), q(a + 1, b), q(a + 1, b + 1), q(a, b + 1)], look = { ...(near ? tint(net, seed + i * 7 + k * 3.1 + b * 1.7, 0.16) : net), whole: true }; for (const s of [-1, 1]) m.flat(f, c.map(([u, o, y]) => [u + (s * out[0] * 0.006) / l, o + (s * out[1] * 0.006) / l, y]), out.map((v) => v * s), look); } }
    if (fine) for (let k = i > 1 ? 1 : 0; k <= n; k++) { const p = P(k / n, 0); m.mesh.bar(f.at(p[0], p[1], p[2] - 0.3), f.at(p[0], p[1], p[2] + high + 0.08), 0.04, tint(wood, seed + k * 2.3 + i), near ? 7 : 4); }
  }
}

const ON_END = [0x8b8376, 0x7e776c, 0x968c7c, 0x857a6b, 0x9a8b76, 0x777269].map(lin), TARRED_BY_TIDE = lin(0x24221f), BELOW_TIDE = lin(0x6b5d49), ON_END_MORTAR = of('concrete', 0x3f3b34);
// The face of an old harbour wall whose squared stones all stand on end, as the sea could not work them loose (the old quay at Hugh Town, P1161): from u0 to u1, its foot at y0, its head at top; black: [from, to] the heights between which the tide's lichens have blackened it, brown and mixed under that; high: [least, most] of a stone, upright; wide: the same across. Only close to: give it a plain wall behind, its stones stand `out` off that.
export function uprightStones(m, f, u0, u1, y0, top, { o = 0, out = 0.02, black = [1.3, 2.7], high = [0.45, 1.0], wide = [0.26, 0.46], lean = 0, tones = ON_END, seed = 1 } = {}) {
  if (m.level < 3 || u1 - u0 < 0.1) return; const L = u1 - u0, rows = []; for (let y = y0, k = 0; y < top - 0.05; k++) { let h = high[0] + (high[1] - high[0]) * chance(seed + k * 3.7); if (top - y - h < 0.3) h = top - y; rows.push([y, y + h]); y += h; }
  const g = { ...f, t: f.t, n: f.n, at: (u, d, y) => f.at(u, o + d + (top - y) * lean, y) }; m.flat(g, [[u0, 0.002, y0], [u1, 0.002, y0], [u1, 0.002, top], [u0, 0.002, top]], [0, 1, 0], ON_END_MORTAR);
  rows.forEach(([a, b], k) => { for (let u = u0, i = 0; u < u1 - 0.02; i++) {
    const q = (n) => chance(seed * 2.3 + k * 17.1 + i * 3.9 + n * 7.7); let w = wide[0] + (wide[1] - wide[0]) * q(1); if (u1 - u - w < 0.16) w = u1 - u; const v = u + w, j = 0.012, stones = q(2) > 0.8 ? [[a, a + (b - a) * (0.35 + 0.3 * q(3))], [a + (b - a) * (0.35 + 0.3 * q(3)), b]] : [[a, b]];
    for (const [c, d] of stones) { const s = (n) => 0.028 * (q(n) - 0.5), r = 0.035, lo = c + (k ? 0.05 * (q(8) - 0.5) : 0) + j, hi = d + j * 0.2, mid = (c + d) / 2, p = [[u + j + r, lo], [v - j - r, lo + s(4)], [v - j, lo + r], [v - j + s(5), hi - r], [v - j - r, hi], [u + j + r, hi - Math.abs(s(6))], [u + j, hi - r], [u + j + s(7), lo + r]], t = (e) => Math.min(1, Math.max(0, e)), edge = 0.35 * (noise((u + 50) * 0.9, mid * 0.8, seed) - 0.5), dark = 0.92 * t((black[1] + edge - mid) / 0.35) * t((mid - black[0] - edge) / 0.5 + 0.35), low = 0.6 * t((black[0] - mid) / 0.6), base = tones[Math.floor(q(9) * tones.length)].map((x) => x * (0.8 + 0.4 * q(10)));
      hewn(m, g, p, { color: base.map((x, n) => { const y = x + (BELOW_TIDE[n] - x) * low; return y + (TARRED_BY_TIDE[n] - y) * dark * (0.75 + 0.25 * q(11)); }) }, { seed: seed + k * 9.1 + i * 1.3, out: out + 0.03 * q(12), cell: 0.16, rough: 2, pale: mid > black[1] ? 0.3 : 0, orange: mid > black[1] + 1.2 ? 0.1 : 0, moss: mid < 0.4 ? 0.3 : 0, pits: 0.8 }); }
    u = v; } });
}

// Two or more low steps down from paving, each a tread of slabs cast like old timber on a riser of stones in mortar (Gem and Sophie, P1247, P1308). u0 to u1, the paving's edge at o; tops: the height of each level from the paving down; deep: of one tread; foot: where the stones start; face: the stones, as `laidWall` takes them; tread: looks.
export function timberSlabSteps(m, f, u0, u1, o, tops, { foot, deep = 0.62, face, tread, seed = 1 }) {
  tops.slice(0, -1).forEach((y, i) => { const e = o + i * deep, a = i ? e - deep : o - 0.5; m.box(f, u0 + 0.02, u1 - 0.02, a, e - 0.03, foot, y - 0.055, face.look); m.box(f, u0 + 0.01, u1 - 0.01, a, e - 0.02, y - 0.3, y - 0.056, face.look);
    const g = new Frame(...xz(f, 0, e), ...f.t); laidWall(m, g, { u0, u1, y0: foot, top: [[u0, y - 0.05], [u1, y - 0.05]] }, face, 1, seed + i);
    const n = m.level > 2 ? 3 : 1, L = u1 - u0 + 0.06; for (let k = 0; k < n; k++) for (let j = 0, c = m.level > 2 ? Math.max(1, Math.round(L / 0.9)) : 1; j < c; j++) { const d = (e - a + 0.05) / n, t = tread[Math.floor(chance(seed + i * 3.1 + k * 5.3 + j * 7.7) * tread.length)]; m.box(f, u0 - 0.03 + (L * j) / c + 0.004, u0 - 0.03 + (L * (j + 1)) / c - 0.004, a + k * d, a + (k + 1) * d - 0.006, y - 0.055, y + 0.006 * chance(k + j), t, { under: true }); } });
}

const STOCK_WOOD = [0xa39c8e, 0x8f887b, 0xb3ab9b, 0x7d766b], STOCK_WIRE = gloss(0x8d8f8c, 'grey');
// A stock fence: round stakes gone grey, each leaning its own way and no two as tall, with plain wires from stake to stake (round the hut in a field on Tresco, P106). posts: [u, o, ground] of each stake; closed: the last is wired to the first; lone: [u, o, ground] of stakes that stand by themselves; high: how tall; wires: how high each is, as a share of that; lean: how far a head may lean out. Stakes alone from further off.
export function stockFence(m, f, posts, { high = 1.15, wires = [0.25, 0.48, 0.7, 0.9], r = 0.045, lean = 0.2, closed = false, lone = [], tones = STOCK_WOOD, wire = STOCK_WIRE, seed = 1 } = {}) {
  const near = m.level > 2, all = [...posts, ...lone].map(([u, o, y], i) => { const c = (k) => chance(seed + i * 2.3 + k * 1.7), h = high * (0.84 + 0.3 * c(1)), a = c(2) * 6.28, q = lean * c(3) ** 1.6, foot = f.at(u, o, y); return { foot, top: [foot[0] + Math.cos(a) * q, foot[1] + h, foot[2] + Math.sin(a) * q], look: { ...of('boards', tones[Math.floor(c(4) * tones.length)]), whole: true }, thick: r * (0.85 + 0.4 * c(5)) }; });
  for (const p of all) m.mesh.bar([p.foot[0], p.foot[1] - 0.25, p.foot[2]], p.top, near ? p.thick : Math.max(p.thick, 0.06), p.look, near ? 8 : 3);
  if (!near) return; const n = posts.length, at = (p, t) => p.foot.map((v, k) => v + (p.top[k] - v) * t);
  for (let i = 0; i < (closed ? n : n - 1); i++) wires.forEach((t, j) => { const a = at(all[i], t), b = at(all[(i + 1) % n], t), drop = 0.02 + 0.06 * chance(seed + i * 3.1 + j), mid = a.map((v, k) => (v + b[k]) / 2 - (k === 1 ? drop : 0)); m.mesh.bar(a, mid, 0.0035, wire, 3); m.mesh.bar(mid, b, 0.0035, wire, 3); });
}

// A white wooden arch over the way through a garden hedge: two square posts each side with rungs between, a round head of laths over them (the white house behind Seaspray, Tresco, P106). u0, u1: its outer sides; o0, o1: back and front; y: the ground; spring, top: where the round head begins and its crown. From further off the same shape in a few thicker pieces.
export function hedgeArch(m, f, { u0, u1, o0, o1, y, spring = 1.65, top = 2.25, look = gloss(0xe6e6e1), wide = 0.07 }) {
  const near = m.level > 2, mid = (u0 + u1) / 2, half = (u1 - u0) / 2 - wide / 2, n = near ? 14 : m.level > 0.5 ? 6 : 4, w = near ? wide : Math.max(wide, 0.16), on = { ...look, whole: true };
  const at = (i) => { const a = Math.PI * (1 - i / n); return [mid + Math.cos(a) * half, y + spring + Math.sin(a) * (top - spring)]; };
  for (const o of near ? [o0, o1] : [(o0 + o1) / 2]) {
    for (const u of [u0 + wide / 2, u1 - wide / 2]) m.box(f, u - w / 2, u + w / 2, o - w / 2, o + w / 2, y - 0.3, y + spring, on, { back: true });
    for (let i = 0; i < n; i++) { const a = at(i), b = at(i + 1); m.mesh.bar(f.at(a[0], o, a[1]), f.at(b[0], o, b[1]), w * 0.55, on, 4); }
  }
  if (!near) { const d = (o1 - o0) / 2, c = (o0 + o1) / 2; for (let i = 0; i < n; i++) { const a = at(i), b = at(i + 1); m.flat(f, [[a[0], c - d, a[1]], [a[0], c + d, a[1]], [b[0], c + d, b[1]], [b[0], c - d, b[1]]], [(a[0] + b[0]) / 2 - mid, 0, (a[1] + b[1]) / 2 - y - spring + 0.1], on); } return; }
  for (let v = 0.28; v < spring; v += 0.27) for (const u of [u0 + wide / 2, u1 - wide / 2]) m.box(f, u - 0.012, u + 0.012, o0, o1, y + v, y + v + 0.035, look, { back: true, under: true });
  for (let i = 0; i <= n; i++) { const a = at(i); m.mesh.bar(f.at(a[0], o0 - 0.06, a[1] + 0.05), f.at(a[0], o1 + 0.06, a[1] + 0.05), 0.02, look, 4); }
}

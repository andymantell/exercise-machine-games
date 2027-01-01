// The stone house with the red tiled roof beside the Seven Stones, Lower Town, St Martin's, and the long wing on its west end with a strip of glass under the eave.
// Read from P787 (the west end and the front, from the lane, after a storm) and P1003 (the front, from the field), solved together with the pub and the laser survey; P951 and P994 show the east gable and the roof from far off.
// Q: the house, u along its front from its west corner, o out (south). W: the wing, which stands a metre back and turned a little. Heights are metres over mean sea.
// Judged: both backs, the east gable (plain, as it looks from 400 m), what stands in the wing's porch behind the shrub, the feet of the ground floor windows and whatever door the front has (shrubs hide them), how the wing's last panes run on behind the fallen tree of P787.
import { boulder, carriageLamp, gutter, pipe, ridge } from '../kit.js';
import { Frame, lin } from '../parts.js';
import { LAYER } from '../textures.js';
import { boulderWall } from '../drywall.js';
import { blunt, hewn } from '../hewn.js';
import { granite, lichen, pantiles, slated } from '../recipes.js';
import { built, edged, gloss, hexes, of, outward, sheet } from '../kit/basics.js';
import { hoopGate } from '../kit/metal.js';
import { grow, mat, set } from '../kit/planting.js';
import { bargeLine } from '../kit/roofs.js';
import { battenBoards, tonedBoards } from '../kit/walls.js';
import { lightStrip } from '../kit/windows.js';

const Q = new Frame(1650.07, -6220.48, 0.9475, -0.3197), W = new Frame(1642.99, -6218.98, 0.9377, -0.3474), box = edged(0.005);
const WHITE = gloss(0xf0eeea), CREAM = gloss(0xe9e4d6), BLACK = gloss(0x26262a, 'black'), SAGE = of('boards', 0x8d927a), DARK = of('render', 0x1b1b19), RED = of('concrete', 0xa4523a), LINTEL = 0xa79c8a, SLAB = of('slate', 0x5a5850);
// The house: weathered rubble, brown and grey under white lichen. The wing: squarer stones, warm and pale.
const RUBBLE = { tones: hexes([0xa08a69, 0xb39c78, 0x8a7759, 0xc4b08f, 0xa88f6a, 0x7b6a50, 0xbba98c]), look: of('coursed', 0xa48f6e), mortar: of('concrete', 0x655a49), high: [0.13, 0.34], long: [0.18, 0.62], rag: 0.06, joint: 0.009, swell: 0.024, rough: 0.015, split: 0.5, vary: 0.3 };
const SQUARER = { ...RUBBLE, tones: hexes([0xb09a74, 0xa08a65, 0xc0ab86, 0x94805e, 0xb5a07c, 0xa69274]), look: of('coursed', 0xa8946f), mortar: of('concrete', 0x86724f), high: [0.16, 0.3], long: [0.24, 0.66], split: 0.3, swell: 0.02 };
const L = 9.5, FOOT = 15.2, A = { top: [-2.4, 22.96], front: [0.1, 20.99], back: [-5.1, 21.02], rear: -5.0 }, B = { top: [-2.88, 21.27], front: [0.05, 19.56], back: [-5.25, 19.8], rear: -5.1 };
const on = (r, o) => { const e = o > r.top[0] ? r.front : r.back; return r.top[1] + ((e[1] - r.top[1]) * (o - r.top[0])) / (e[0] - r.top[0]); };
const stone = (m, f, w, how, seed) => (m.level > 1 ? granite(m, f, w, 'coursed', { ...how, seed }) : sheet(m, how.look)(f, w));
// An end wall at u looking along `way`, under roof r, from o0 to o1; holes in o.
function end(m, f, u, way, r, how, seed, holes = [], [o0, o1] = [r.rear, 0], y0 = FOOT) {
  const { g, s } = outward(f, u, way), top = [o0, ...(o0 < r.top[0] && o1 > r.top[0] ? [r.top[0]] : []), o1].map((o) => [s * o, on(r, o) - 0.05]).sort((p, q) => p[0] - q[0]);
  stone(m, g, { u0: top[0][0], u1: top.at(-1)[0], y0, top, holes: holes.map((h) => ({ ...h, u0: Math.min(s * h.u0, s * h.u1), u1: Math.max(s * h.u0, s * h.u1) })) }, how, seed); return { g, s };
}
const light = (u0, u1, y0, y1, more) => ({ u0, u1, y0, y1, style: { split: [], curtains: false }, make: 'casement', paint: WHITE, look: WHITE, frame: 0.085, deep: 0.09, sill: false, ajar: false, ...more });

function house(m) {
  const near = m.level > 2, fine = m.level > 1, T = on(A, 0) - 0.05, cell = near ? 0.05 : 0.15;
  const wins = [light(1.83, 2.35, 19.88, 20.56), light(6.97, 7.48, 19.86, 20.54), light(1.68, 2.62, 17.95, 19.03, { style: { split: [0.5], curtains: false } }), light(4.18, 4.6, 18.4, 19.05)], slit = { u0: 3.2, u1: 3.38, y0: 18.1, y1: 19.1, style: null, deep: 0.2, sill: false };
  stone(m, Q, { u0: 0, u1: L, y0: FOOT, top: [[0, T], [L, T]], holes: [...wins, slit] }, RUBBLE, 3); m.flat(Q, [[3.2, -0.2, 18.1], [3.38, -0.2, 18.1], [3.38, -0.2, 19.1], [3.2, -0.2, 19.1]], [0, 1, 0], DARK);
  stone(m, Q.back(0, A.rear), { u0: -L, u1: 0, y0: FOOT + 2.4, top: [[-L, on(A, A.rear) - 0.05], [0, on(A, A.rear) - 0.05]] }, RUBBLE, 5);
  const attic = light(-2.77, -2.13, 20.84, 21.74, { style: { split: [0.5], curtains: false }, paint: gloss(0xcdbaa8), look: gloss(0xcdbaa8), frame: 0.075, deep: 0.13 }), { g, s } = end(m, Q, 0, -1, A, RUBBLE, 7, [attic]); end(m, Q, L, 1, A, RUBBLE, 9);
  // brown tiles with lichen over them, a red ridge, tiles laid up the verges
  const a = -0.1, b = L + 0.1, how = { u0: a, u1: b, top: A.top, wide: 0.25, gauge: 0.3, clay: [0x6b4238, 0x764a3f, 0x5f3a33, 0x80544a], growth: [0x8d7a52, 0x9a8660, 0x7b6b4c, 0xa39070] };
  pantiles(m, Q, { ...how, foot: A.front, grown: lichen({ ridge: 0.15, all: 0.16, left: 0.25, long: L, seed: 4 }), seed: 2 }); pantiles(m, Q, { ...how, foot: A.back, grown: lichen({ ridge: 0.2, all: 0.28, long: L, seed: 8 }), seed: 6 });
  if (near) ridge(m, Q, a, b, A.top[0], A.top[1] + 0.06, 0.75, RED, { long: 0.42 }); else for (const k of [1, -1]) m.flat(Q, [[a, A.top[0], A.top[1] + 0.13], [b, A.top[0], A.top[1] + 0.13], [b, A.top[0] + k * 0.25, A.top[1] - 0.08], [a, A.top[0] + k * 0.25, A.top[1] - 0.08]], [0, k, 1], RED);
  if (m.level < 1) return;
  for (const [u, way] of [[a, -1], [b, 1]]) { const e = outward(Q, u, way); bargeLine(m, e.g, [A.back[0], A.top[0], A.front[0]].map((o) => [e.s * o, on(A, o) + 0.045]).sort((p, q) => p[0] - q[0]), 0, 0.09, of('concrete', 0x7d4a38)); }
  box(m, Q, a + 0.04, b - 0.04, 0.0, 0.07, 20.85, 20.96, WHITE); if (near) { gutter(m, Q, a, b, 0.07, A.front[1] - 0.04, BLACK); gutter(m, Q.back(0, 0), -b, -a, -A.back[0] - 0.03, A.back[1] - 0.04, BLACK); } else if (fine) box(m, Q, a, b, 0.07, 0.19, 20.87, 20.97, BLACK);
  const run = Math.hypot(2.5, 1.97); m.skylight(Q, { u0: 3.78, u1: 4.34, mid: A.top[0], ridge: A.top[1], o: A.front[0], y: A.front[1], from: 1.18 / run, to: 1.72 / run, sash: BLACK });
  if (!fine) return;
  // long stones over the windows, set in the rubble
  for (const [u0, u1, y0, y1, k] of [[1.6, 2.62, 20.58, 20.8, 1], [6.75, 7.78, 20.56, 20.8, 2], [1.55, 2.95, 19.06, 19.5, 3], [4.05, 4.78, 19.07, 19.28, 4]]) hewn(m, Q, blunt(u0, u1, y0, y1, k), { color: lin(LINTEL) }, { seed: 30 + k, out: 0.026, pale: 0.16, cell });
  for (const w of wins) box(m, Q, w.u0 - 0.05, w.u1 + 0.05, -0.1, 0.045, w.y0 - 0.05, w.y0, SLAB);
  hewn(m, g, blunt(...[s * -2.95, s * -1.95].sort((p, q) => p - q), 21.76, 22.08, 5), { color: lin(0x9d9484) }, { seed: 41, out: 0.03, pale: 0.3, cell }); box(m, g, ...[s * -2.82, s * -2.08].sort((p, q) => p - q), -0.1, 0.05, 20.77, 20.84, of('boards', 0xb7a592));
}

// Its panes as P787 has them, no two gaps alike; the last three run on behind the tree.
const PANES = [[0.13, 0.4], [0.55, 0.81], [0.94, 1.24], [1.36, 1.67], [1.78, 2.1], [2.26, 2.5], [2.68, 2.94], [3.07, 3.38], [3.5, 3.8], [3.92, 4.23], [4.4, 4.65], [4.84, 5.1], [5.24, 5.55], [5.68, 6.0], [6.12, 6.4], [6.55, 6.82], [6.95, 7.22]];
function wing(m) {
  const near = m.level > 2, fine = m.level > 1, E = 7.95, IN = 1.5, SILL = 18.57, HEAD = 19.47;
  stone(m, W, { u0: 0, u1: E, y0: FOOT, top: [[0, SILL - 0.02], [E, SILL - 0.02]] }, SQUARER, 13); stone(m, W.back(0, B.rear), { u0: -E, u1: 0, y0: FOOT + 2, top: [[-E, on(B, B.rear) - 0.05], [0, on(B, B.rear) - 0.05]] }, SQUARER, 15);
  lightStrip(m, W, 0, { u0: 0.06, u1: E, y0: SILL, y1: HEAD, panes: PANES, look: CREAM, slab: SLAB, rail: 0.14 }); m.box(W, 0, E, -0.07, 0.0, HEAD, HEAD + 0.1, of('boards', 0x5b5348));
  // the west end: a low wall, a boarded return, a dark porch behind, and over it a gable of old green boards with two curves cut in its foot
  const low = { ...B, top: [-9, SILL], front: [0, SILL], back: [-9.1, SILL] }; end(m, W, 0, -1, low, SQUARER, 17, [], [-1.25, 0]); end(m, W, 0, -1, low, SQUARER, 18, [], [B.rear, -2.5]);
  const back = outward(W, IN, -1), line = [B.rear, B.top[0], 0].map((o) => [back.s * o, on(B, o) - 0.06]).sort((p, q) => p[0] - q[0]); m.wall(back.g, { u0: line[0][0], u1: line.at(-1)[0], y0: FOOT, top: line, look: of('boards', 0x6c6a5a) }); m.flat(W, [[0, B.rear, 17.1], [IN, B.rear, 17.1], [IN, -0.05, 17.1], [0, -0.05, 17.1]], [0, 0, 1], of('concrete', 0x77716a));
  const { g, s } = outward(W, 0, -1), top = [B.rear, B.top[0], -0.02].map((o) => [s * o, on(B, o) - 0.03]).sort((p, q) => p[0] - q[0]);
  const foot = [[-5.1, 19.45], [-4.7, 19.97], [-3.0, 19.98], [-2.95, 19.9], [-2.75, 19.98], [-1.5, 19.98], [-1.35, 19.9], [-1.33, 19.66], [-1.2, 19.68], [-1.12, 19.9], [-0.95, 19.95], [-0.7, 19.86], [-0.5, 19.72], [-0.3, 19.56], [-0.02, 19.5]].map(([o, y]) => [s * o, Math.min(y, on(B, o) - 0.12)]).sort((p, q) => p[0] - q[0]);
  battenBoards(m, g, { top, foot, o: 0.03, look: SAGE, wide: 0.15, seed: 3 }); for (const o of [-1.29, -2.9]) box(m, g, s * o - 0.06, s * o + 0.06, -0.1, 0.02, o < -2 ? 17.1 : SILL - 0.05, 19.95, SAGE);
  tonedBoards(m, g, { u0: Math.min(0, s * -0.26), u1: Math.max(0, s * -0.26), o: 0, y0: SILL - 0.02, top: 19.52, hex: 0xb5a78f, seed: 5, wide: 0.085 }); if (fine) carriageLamp(m, g, s * -2.33, 0.05, 20.52, 0.13);
  // dark slates going green, a red ridge, black iron
  const a = -0.06, how = { top: B.top, wide: 0.26, gauge: 0.19, slate: [0x4d4d4b, 0x575652, 0x434442, 0x62605a], growth: [0x7c7c3e, 0x8b8a50, 0x6b6c3c, 0x97925f], vary: 0.28 };
  slated(m, W, { ...how, left: () => a, right: () => E - 0.4, foot: B.front, grown: lichen({ ridge: 0.45, all: 0.2, long: 8, seed: 12 }), seed: 21 }); slated(m, W, { ...how, left: () => a, right: () => E - 0.9, foot: B.back, grown: lichen({ ridge: 0.3, all: 0.3, long: 8, seed: 14 }), seed: 23 });
  if (near) ridge(m, W, a, E - 0.5, B.top[0], B.top[1] + 0.04, 0.6, of('concrete', 0xb25a3e), { long: 0.45, r: 0.12 }); else for (const k of [1, -1]) m.flat(W, [[a, B.top[0], B.top[1] + 0.1], [E - 0.5, B.top[0], B.top[1] + 0.1], [E - 0.5, B.top[0] + k * 0.25, B.top[1] - 0.05], [a, B.top[0] + k * 0.25, B.top[1] - 0.05]], [0, k, 1], of('concrete', 0xb25a3e));
  if (m.level < 1) return; if (near) gutter(m, W, a, 7.3, 0.05, B.front[1] - 0.03, BLACK); else if (fine) box(m, W, a, 7.3, 0.03, 0.15, 19.43, 19.54, BLACK); if (fine) pipe(m, W, 0.05, 0, 16.2, 19.5, BLACK, 0.1);
}

// The lane below: a wall of great old stones that holds the garden up, an iron gate by its end, the stone that stands across the way.
const WALL = [[-6.45, 6.75, 13.6, 15.85], [-6.1, 7.0, 13.6, 15.95], [-4.6, 6.85, 13.7, 15.95], [-3.1, 6.5, 13.8, 15.85], [-1, 5.9, 13.95, 15.7], [2, 5.3, 14.2, 15.3], [4.4, 5.2, 14.4, 15.05], [7, 4.9, 14.55, 15.15], [10, 4.4, 14.75, 15.3], [12.2, 3.7, 14.85, 15.25]];
const face = (u) => { let i = 1; while (i < WALL.length - 1 && u > WALL[i][0]) i++; const [a, b] = [WALL[i - 1], WALL[i]], t = Math.max(0, Math.min(1, (u - a[0]) / (b[0] - a[0]))); return [1, 3].map((k) => a[k] + (b[k] - a[k]) * t); };
const bank = (u, o) => { const [edge, top] = face(u), t = Math.max(0, Math.min(1, (edge - o) / edge)), house = u < 7 ? 16.75 : 16.75 - (u - 7) * 0.24; return top - 0.22 + (house - top + 0.1) * t; };
function lane(m) {
  if (m.level < 1) return; const looks = hexes([0xa89b86, 0x94866f, 0xb9ac96, 0x857861, 0xa99879]).map((color) => ({ layer: LAYER.ashlar, color }));
  for (let i = 1; i < WALL.length; i++) { const [a, p, y, t] = WALL[i - 1], [b, q, , v] = WALL[i], A1 = W.at(a, p, 0), B1 = W.at(b, q, 0), g = new Frame(A1[0], A1[2], B1[0] - A1[0], B1[2] - A1[2]); m.box(g, 0, Math.hypot(B1[0] - A1[0], B1[2] - A1[2]), -0.6, -0.12, y, Math.min(t, v) - 0.15, of('rubble', 0x7d7361), { back: true }); }
  boulderWall(m, W, WALL, { looks, side: 1, wide: 0.7, size: 0.72, seed: 5 }); boulderWall(m, W, [[-6.3, 4.4, 14, 15.9], [-6.3, 6.6, 13.6, 15.85]], { looks, side: 1, wide: 0.6, size: 0.6, seed: 9 });
  mat(m, W, [-6.2, 11.8], (u) => (u < 0 ? -0.6 : u < 7.6 ? 0.06 : 1.25), (u) => face(u)[0] - 0.15, bank, { rough: 0.4, tall: 0.06, long: 0.24 });
  // on the bank behind it, along its top and down its face
  const up = (kind, u, o, size, turn = 0, lift = 0) => [kind, u, o, bank(u, o) + lift, size, turn], down = (kind, u, drop, size, turn = 0) => { const [o, top] = face(u); return [kind, u, o + 0.25, top - drop, size, turn]; };
  set(m, W, [up('cordyline', 7.75, 2.0, 4.6, 2), up('laurel', -3.1, 1.3, 1.9, 1, 0.3), up('laurel', -3.6, 3.0, 1.4, 3), up('laurel', -5.0, 1.6, 1.9, 5, 0.3), up('strawtussock', -0.2, 5.1, 1.0, 1), up('strawtussock', 0.9, 4.8, 1.15, 2), up('strawtussock', 2.2, 4.7, 1.0, 4), up('roundbush', 8.6, 3.0, 1.45, 2), up('roundbush', 6.6, 3.5, 1.25, 5),
    ...(m.level > 1 ? [up('straps', -5.4, 5.2, 0.6, 1), up('straps', -4.6, 5.6, 0.5, 3), up('euryops', -5.1, 6.2, 0.2, 1), up('greenaeonium', -3.7, 6.4, 0.6, 1), up('greenaeonium', -3.0, 6.2, 0.7, 2), up('agapanthus', 9.9, 2.7, 0.8, 1), up('agapanthus', 10.9, 2.4, 0.8, 4),
      ...[[-6.25, 0.05, 0.34], [-6.3, 0.5, 0.36], [-6.28, 0.95, 0.34], [-6.3, 1.4, 0.34], [-6.2, 1.8, 0.3]].map(([u, d, r], i) => down('ivy', u, d, r, i)), down('freshivy', -5.6, 0.1, 0.22, 4), down('freshivy', -5.5, 0.4, 0.15, 5), down('russetivy', -4.7, 0.75, 0.2, 3),
      ...[[-4.1, 0.35, 0.34], [-4.0, 0.85, 0.36], [-1.7, 0.4, 0.38], [-0.9, 0.45, 0.42], [-1.3, 0.9, 0.38]].map(([u, d, r], i) => down('russetivy', u, d, r, i)), ...[[-3.4, 0.25, 0.55], [-2.8, 0.45, 0.6], [-3.0, 0.8, 0.5], [-2.6, 1.0, 0.45]].map(([u, d, r], i) => down('aeoniumfall', u, d, r * 0.62, i)),
      ...[[-3.6, 1.4, 0.4], [-2.9, 1.45, 0.42], [-2.1, 1.35, 0.4], [-3.3, 1.8, 0.38], [-2.5, 1.75, 0.38], [3.4, 0.3, 0.3]].map(([u, d, r], i) => down('freshivy', u, d, r, i)),
      ...[[-4.9, 7.75], [-4.3, 7.7], [-3.7, 7.5], [-3.1, 7.35]].map(([u, o], i) => ['greenaeonium', u, o, 13.95, 0.75, i]), ['lushstraps', 1.6, 10.2, 14.3, 0.6, 1], ['lushstraps', -1.2, 10.6, 14.0, 0.6, 2], ['strawtussock', 2.0, 9.7, 14.5, 0.85, 2], ['strawtussock', 3.3, 10.6, 14.6, 1.0, 4], ['strawtussock', 4.6, 10.2, 14.7, 0.95, 5], ['strawtussock', 6.0, 10.6, 14.8, 1.0, 6]] : [])]);
  const RUST = of('concrete', 0x713d24); hoopGate(m, W, [-7.35, 6.75], [-6.62, 7.0], 14.15, 1.5, RUST); hoopGate(m, W, [0.45, 9.55], [1.5, 9.85], 14.2, 1.0, RUST);
  boulder(m, W, -0.1, 8.95, 14.5, [0.36, 0.3, 0.95], 0.3, 12, { tones: hexes([0x9c9484, 0x8b8372]), sides: m.level > 2 ? [14, 8] : [8, 5], square: 0.75 }); boulderWall(m, W, [[0.1, 9.15, 14.0, 14.7], [0.5, 9.4, 14.0, 14.6]], { looks, side: -1, wide: 0.4, size: 0.28, seed: 14 });
}
export const TILED_HOUSE = { 233561745: built(house, wing, lane, (m) => grow(m, 'tiledhouse')) };

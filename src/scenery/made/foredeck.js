// The Foredeck, Silver Street, Hugh Town, as it was about 2010 (P219): a clothes shop in a row of old granite houses, everything painted dark green. Left to right from the street: the lower house with the door, the
// blackboard and the hanging board (OpenStreetMap 992434215), the shop's glass corner, the gabled house with two bow windows over the street (992434206) and the lower one up the hill (992434207).
// One photograph, its camera solved with both houses' corners; depths and ridges by the laser survey. P1600 shows the same blinds from the far end.
// The backs from the air: the shop's rooflight (P1403, P24), the upper house's pale render with one small window (P1403). Judged: the rest of the backs, what stands in the windows but the coloured coats and bags, the words chalked on the blackboard. Left out: cars. The grey slate front at the
// far left of P219 belongs to the curved building next door, the flat-roofed block at the top of the row is in silverstreettop.js.
// Each frame: u along the front, left to right from the street, o out from it; heights are above mean sea level.
import OWN from './own.gen.js';
import { block } from '../kit.js';
import { Frame } from '../parts.js';
import { lichen } from '../recipes.js';
import { built, gloss, hexes, of } from '../kit/basics.js';
import { bentPipe, chalkedBoard, hoopedBlind, hungBoard, ovalSign } from '../kit/fittings.js';
import { kerbedPavement } from '../kit/ground.js';
import { gabledBlock, wallFace, wallFlank } from '../kit/walls.js';
import { bowSash, lightPane, shopGoods, stoneAndSlate } from '../kit/windows.js';

const K = new Frame(291.628, -512.826, 0.774, 0.633), N = new Frame(285.1, -518.5, 6.4, 3.7), P = (f, u, o) => { const [x, , z] = f.at(u, o, 0); return [x, z]; };
const [bx, bz] = P(K, 6.7, 0), [cx, cz] = P(K, 15.5, -0.25), B = new Frame(bx, bz, cx - bx, cz - bz), BL = 8.8;
const GREEN = gloss(0x1f5045, 'sage'), WHITE = gloss(0xe9ebe8), GREY = gloss(0x8d9396, 'grey'), PIPE = gloss(0xb5b8b4), BROWN = gloss(0x4a3026, 'brown'), BLACK = gloss(0x222426, 'black'), LEAD = of('render', 0x7c8184), INSIDE = gloss(0x3a2b22, 'brown'), FOOT = 3.1;
const stones = (list, mortar, more) => ({ tones: hexes(list), look: of('coursed', list[0]), mortar: of('concrete', mortar), high: [0.13, 0.3], long: [0.16, 0.55], rag: 0.02, joint: 0.009, vary: 0.2, swell: 0.007, rough: 0.016, split: 0.4, ...more });
const TAN = stones([0x7f7668, 0x736a5d, 0x8a8071, 0x84735f, 0x6a6358, 0x8f8678], 0x776e61), GABLE = stones([0x877e70, 0x7b7264, 0x938a7b, 0x8c7a65, 0x736b60, 0x99907f], 0x7a7266, { high: [0.16, 0.36], long: [0.22, 0.7] });
const SKIN = { slate: [0x66635d, 0x5c5a55, 0x716e67, 0x56544f], growth: [0x8d8763, 0x9a8c5c, 0x7f7a5c], grown: lichen({ ridge: 0.3, all: 0.1, seed: 4 }), wide: 0.25, gauge: 0.18 }, COVER = of('slate', 0x625f59), CAPS = of('concrete', 0x77736a);
// A green window of small panes, `n` across by `k`.
const panes = (u0, u1, y0, y1, n, k, more) => ({ u0, u1, y0, y1, style: { split: [], grid: [n, k], curtains: false }, make: 'casement', paint: GREEN, frame: 0.055, deep: 0.12, ajar: false, sill: false, ...more });
const GOODS = [0x2f3b5c, 0x74302b, 0x4d6a30, 0xb5aea0, 0x25262a, 0x8a5733, 0x464a51].map((c) => of('render', c));
// Coats and shirts on hangers in a shop window, a finger's breadth before its dark glass at o, close to only: [u, top, wide, long, which of GOODS, of GOODS for stripes].
const coats = (m, f, o, list) => { if (m.level > 2) for (const [u, y, w, l, i, j] of list) { const q = (pts, k, up = 0) => m.flat(f, pts.map(([a, b]) => [u + a * w, o + up, y - b * l]), [0, 1, 0], GOODS[k]), body = (b) => 0.3 - 0.03 * Math.sin(b * 3.1); q([[-0.1, 0], [0.1, 0], [0.38, 0.1], [body(0.3), 0.3], [-body(0.3), 0.3], [-0.38, 0.1]], i); const n = j === undefined ? 1 : 7; for (let k = 0; k < n; k++) { const a = 0.3 + (0.7 * k) / n, b = 0.3 + (0.7 * (k + 1)) / n; q([[-body(a), a], [body(a), a], [body(b), b], [-body(b), b]], k % 2 ? j : i); } for (const s of [-1, 1]) q([[s * 0.38, 0.1], [s * 0.53, 0.72], [s * 0.42, 0.75], [s * 0.3, 0.3]], i, 0.003); q([[-0.07, 0], [0.07, 0], [0, 0.1]], 4, 0.003); } };

const A = 6.7;
function shop(m) {
  const fine = m.level > 1, near = m.level > 2, holes = [panes(0.15, 2.05, 4.0, 5.6, 6, 5), panes(3.65, 5.1, 4.05, 5.5, 5, 4), { u0: 2.9, u1: 3.6, y0: 3.66, y1: 5.55, style: 'door', leaf: 'farm', panes: [3, 4], paint: GREEN, frame: GREEN, deep: 0.14, step: false, lock: 'left', sill: false }];
  gabledBlock(m, K, { u0: 0, u1: A, ridge: [-3.04, 9.98], front: { o: 0, eave: [0.2, 7.97] }, back: { o: -7.0, eave: [-7.18, 7.9] }, over: [0.1, 0.02], foot: FOOT, cover: COVER, slates: SKIN, crest: CAPS, spout: GREY, seed: 3, walls: { front: { stone: TAN, holes }, back: { look: of('coursed', 0x857b6c) }, left: { stone: GABLE }, right: { look: of('coursed', 0x857b6c) } } });
  if (fine) for (const h of holes.slice(0, 2)) m.box(K, h.u0 - 0.06, h.u1 + 0.06, -0.05, 0.07, h.y0 - 0.1, h.y0, of('slate', 0x55585a), { under: true }); coats(m, K, -0.07, [[0.5, 5.45, 0.42, 0.75, 1], [0.95, 5.4, 0.4, 0.8, 4], [1.45, 5.45, 0.42, 0.7, 3], [4.0, 5.35, 0.4, 0.7, 0], [4.5, 5.35, 0.4, 0.75, 1]]); shopGoods(m, K, -0.065, { sill: [0.3, 1.95, 4.1, 0.35], seed: 5 }); shopGoods(m, K, -0.065, { sill: [3.75, 5.0, 4.13, 0.3], seed: 9 });
  m.skylight(K, { u0: 1.38, u1: 2.02, mid: -3.04, ridge: 9.98, o: -7.18, y: 7.9, from: 0.72, to: 0.93 });
  // the gable's edge: a mortared line of slates, and green boards closing the eave (P219)
  const { mid, top } = { mid: -3.04, top: 9.98 }; for (const [o, y] of [[0.16, 7.99], [-7.14, 7.92]]) { const n = near ? 9 : 1; for (let i = 0; i < n; i++) { const a = i / n, b = (i + 1) / n - 0.004, q = (t) => [mid + (o - mid) * t, top + (y - top) * t]; const [p0, y0] = q(a), [p1, y1] = q(b); m.flat(K, [[-0.13, p0, y0 - 0.19], [-0.13, p1, y1 - 0.19], [-0.13, p1, y1 + 0.02], [-0.13, p0, y0 + 0.02]], [-1, 0, 0], of('slate', i % 3 ? 0x6d6a63 : 0x7d7a71)); } m.flat(K, [[-0.13, mid, top - 0.19], [0, mid, top - 0.19], [0, o, y - 0.19], [-0.13, o, y - 0.19]], [0, 0, -1], CAPS); }
  m.flat(K, [[-0.14, 0.24, 7.92], [-0.14, -0.45, 8.33], [-0.14, -0.45, 7.9], [-0.14, 0.2, 7.72]], [-1, 0, 0], GREEN); m.box(K, -0.13, A, 0.0, 0.17, 7.72, 7.86, GREEN, { under: true });
  // two bow windows over the street, on brown brackets
  for (const [a, b, k] of [[0.08, 1.72, 1], [3.18, 4.82, 7]]) { bowSash(m, K, { a, b, y0: 6.42, y1: 7.5, rise: 0.24, n: 5, rows: 4, post: 0.06, band: 0.14, foot: 6.32, lid: 0.06, side: 0.05, look: GREEN, lead: GREEN, seed: k }); if (fine) for (const u of [a + 0.3, b - 0.42]) { block(m, K, u, u + 0.12, 0, 0.2, 6.18, 6.32, BROWN, { c: 0.02, back: true }); block(m, K, u, u + 0.12, 0, 0.11, 6.02, 6.18, BROWN, { c: 0.03, back: true }); } if (m.level > 0.5) m.box(K, a + 0.15, b - 0.15, 0, 0.15, 6.24, 6.32, BROWN, { under: true }); }
  for (const [a, b] of [[0.02, 0.82], [0.84, 1.64], [1.66, 2.46], [2.76, 4.1], [4.13, 5.5]]) hoopedBlind(m, K, { u0: a, u1: b, y0: 5.5, y1: 6.1, out: 0.5, words: ['foredeck blind', 0.09, 0.6] });
  bentPipe(m, K, [[A - 0.6, 0.24, 7.8], [A - 0.6, 0.06, 7.3], [A - 0.6, 0.06, 3.6]], GREY, 0.04);
}

// The glass corner: small green panes on two sides over a low stone wall, a brown boarded roof falling to the street.
function corner(m) {
  const fine = m.level > 1, a = -2.78, b = -0.45, o = -0.08, d = -1.6, G = K.across(a, 0, -1); wallFace(m, K, { u0: a, u1: 0, o, y0: FOOT, top: [[a, 3.9], [0, 3.9]], stone: GABLE, seed: 7 }); wallFlank(m, K, a, -1, { o0: d, o1: o, y0: FOOT, top: 3.9, stone: GABLE, seed: 11 }); wallFace(m, K, { u0: b, u1: 0, o, y0: 3.88, top: [[b, 5.9], [0, 5.9]], stone: GABLE, seed: 13 });
  m.window(K, o - 0.06, panes(a + 0.03, b, 3.95, 5.62, 7, 5)); m.window(G, -0.06, panes(d, o - 0.03, 3.95, 5.62, 4, 4)); m.box(K, a - 0.05, b + 0.02, d, o + 0.05, 3.88, 3.97, GREEN, { under: true }); m.box(K, a - 0.02, a + 0.08, o - 0.08, o + 0.02, 3.95, 5.7, GREEN, { back: true }); m.box(K, a + 0.12, 0, d, o - 0.12, 3.5, 3.9, INSIDE); m.box(K, a, 0, -2.12, d, FOOT, 6.3, of('coursed', 0x857b6c), { back: true });
  // its lean-to: boards of the end, slates, a white gutter along the street
  const up = 6.42, lo = 5.84, back = -2.1; m.flat(K, [[a - 0.12, back, up], [0, back, up], [0, o + 0.14, lo + 0.05], [a - 0.12, o + 0.14, lo + 0.05]], [0, 0.3, 1], of('slate', 0x5d5b56)); m.flat(K, [[a - 0.12, back, 5.6], [a - 0.12, o + 0.12, 5.6], [a - 0.12, o + 0.12, lo + 0.03], [a - 0.12, back, up - 0.02]], [-1, 0, 0], of('boards', 0x45322a)); m.flat(K, [[a - 0.12, back, 5.62], [0, back, 5.62], [0, o + 0.12, 5.62], [a - 0.12, o + 0.12, 5.62]], [0, 0, -1], of('boards', 0x3a2a23)); m.box(K, a - 0.12, 0, o, o + 0.12, 5.62, lo, of('boards', 0x45322a), { under: true }); m.box(K, a - 0.15, 0, o + 0.12, o + 0.23, lo - 0.05, lo + 0.06, WHITE, { under: true, back: true });
  if (fine) { for (let y = 5.72; y < 6.4; y += 0.12) { const q = y < lo ? o + 0.12 : o + 0.14 - ((y - lo) / (up - lo)) * (o + 0.14 - back); m.box(K, a - 0.126, a - 0.12, back, q - 0.02, y, y + 0.008, of('boards', 0x2c201b)); } bentPipe(m, K, [[-0.3, 0.1, lo], [-0.25, 0.05, 5.5], [-0.25, 0.05, 3.5]], PIPE, 0.045); }
  for (const [p, q] of [[-2.55, -1.36], [-1.33, -0.14]]) hoopedBlind(m, K, { u0: p, u1: q, y0: 5.5, y1: 6.02, o: 0.1, out: 0.5, words: ['foredeck blind', 0.09, 0.6] });
  // what hangs and stands in it (P219): a dark jacket, a bright green one, a striped jersey, boards on stands, a red bag
  coats(m, G, -0.012, [[-1.3, 5.35, 0.42, 0.95, 4], [-0.85, 5.45, 0.42, 0.9, 2], [-0.4, 5.45, 0.4, 0.75, 1, 3]]); coats(m, K, o - 0.012, [[-2.3, 5.4, 0.42, 0.9, 0], [-1.7, 5.4, 0.42, 0.85, 6], [-1.1, 5.4, 0.42, 0.9, 5]]); if (m.level > 2) { m.box(G, -0.38, -0.18, -0.03, -0.01, 4.02, 4.22, GOODS[1]); for (const [u, w, h] of [[-1.05, 0.26, 0.45], [-0.66, 0.28, 0.5]]) m.box(G, u - w / 2, u + w / 2, -0.03, -0.01, 4.02, 4.02 + h, GOODS[3]); m.flat(G, [[-1.5, -0.012, 4.02], [-1.36, -0.012, 4.02], [-1.36, -0.012, 4.4], [-1.5, -0.012, 4.4]], [0, 1, 0], GOODS[0]); }
}

// The lower house up the hill: two small windows under little slate roofs breaking the eave, two shop windows, a blue and white board of another business.
function upper(m) {
  const fine = m.level > 1, holes = [panes(0.65, 1.9, 4.5, 5.85, 4, 4), panes(5.25, 6.5, 4.6, 5.95, 4, 4)], gaps = [[1.58, 2.42], [4.18, 4.92]];
  gabledBlock(m, B, { u0: 0, u1: BL, ridge: [-2.7, 9.68], front: { o: 0, eave: [0.17, 7.6] }, back: { o: -5.5, eave: [-5.68, 7.5] }, over: [0, 0.08], gaps, foot: FOOT, cover: COVER, slates: { ...SKIN, grown: lichen({ ridge: 0.35, all: 0.14, seed: 8 }) }, crest: CAPS, spout: GREY, seed: 23, walls: { front: { stone: TAN, holes, sill: 7.02 }, back: { look: of('render', 0xc9c3b6), holes: [lightPane(7.2, 7.62, 5.35, 5.78, WHITE)] }, right: { stone: TAN } } });
  for (const [a, b] of gaps) m.dormer(B, 0.02, { u0: a + 0.07, u1: b - 0.07, y0: 7.04, y1: 7.82, style: { split: [0.5], grid: [1, 2] }, make: 'casement', paint: GREEN, frame: 0.05, ajar: false, sill: false, wide: 0.07, eave: 0.06, foot: 0.02, into: 0.9, look: GREEN, cheeks: of('slate', 0x55585a) });
  if (fine) for (const h of holes) stoneAndSlate(m, B, 0, h, 0.12); coats(m, B, -0.07, [[1.0, 5.7, 0.4, 0.7, 5], [1.5, 5.7, 0.4, 0.75, 0], [5.6, 5.8, 0.4, 0.7, 2], [6.1, 5.8, 0.4, 0.7, 4]]);
  for (const [a, b] of [[0.4, 2.2], [5.2, 6.8]]) hoopedBlind(m, B, { u0: a, u1: b, y0: 5.95, y1: 6.6, out: 0.55, words: ['foredeck blind', 0.1, 0.7] });
  bentPipe(m, B, [[3.5, 0.2, 7.5], [3.5, 0.06, 7.1], [3.5, 0.06, 4.0]], BLACK, 0.04); ovalSignOut(m);
  // the wall of the alley beyond, with its brown door
  const door = { u0: 8.98, u1: 9.85, y0: 4.3, y1: 6.0, style: 'door', leaf: 'boards', paint: BROWN, frame: BROWN, deep: 0.1, step: false, sill: false }; wallFace(m, B, { u0: BL, u1: 10.6, o: -0.05, y0: FOOT, top: [[BL, 6.5], [10.6, 6.5]], holes: [door], stone: TAN, seed: 29 }); m.box(B, BL, 10.6, -0.4, -0.055, 6.3, 6.5, of('coursed', 0x857b6c), { back: true });
}
const ovalSignOut = (m) => { const g = B.across(2.5, 0, 1), BLUE = gloss(0x3b86b5, 'blue'); ovalSign(m, g, -0.55, 0, 6.9, [0.8, 0.5], { face: BLUE, rim: WHITE, words: [['foredeck gallery', -0.06, 0.14, 0.52]] }); m.mesh.bar(B.at(2.5, 0, 7.2), B.at(2.5, 0.98, 7.2), 0.016, WHITE, 5); };

// The lower house on the left, with the door to the street.
const NL = 5.75;
function lower(m) {
  const fine = m.level > 1, near = m.level > 2, holes = [{ u0: 0.6, u1: 1.35, y0: 3.55, y1: 5.3, style: 'door', leaf: 'boards', paint: gloss(0x3c3a36, 'brown'), frame: gloss(0x3c3a36, 'brown'), deep: 0.4, step: false, straps: false, sill: false }, panes(2.4, 2.95, 6.4, 7.12, 2, 3), panes(2.5, 3.15, 4.02, 5.3, 2, 4)];
  gabledBlock(m, N, { u0: -0.3, u1: NL, ridge: [-3.2, 9.95], front: { o: 0, eave: [0.17, 7.62] }, back: { o: -6.4, eave: [-6.56, 7.6] }, over: [0, 0.06], foot: FOOT, cover: COVER, slates: { ...SKIN, grown: lichen({ ridge: 0.3, all: 0.12, seed: 2 }) }, crest: CAPS, spout: GREY, seed: 43, walls: { front: { stone: TAN, holes }, back: { look: of('coursed', 0x857b6c) }, left: { look: of('coursed', 0x857b6c) }, right: { look: of('coursed', 0x8b8171) } } });
  m.box(N, -0.3, NL, 0, 0.13, 7.4, 7.5, GREEN, { under: true }); m.box(N, 0.6, 1.35, -0.38, 0.05, FOOT, 3.55, of('concrete', 0x827b70)); if (fine) for (const h of holes.slice(1)) m.box(N, h.u0 - 0.1, h.u1 + 0.1, -0.05, 0.1, h.y0 - 0.1, h.y0, of('concrete', 0x86806f), { under: true });
  hoopedBlind(m, N, { u0: 2.35, u1: 3.45, y0: 5.2, y1: 5.8, out: 0.42, words: ['foredeck blind', 0.09, 0.6] }); bentPipe(m, N, [[NL - 0.25, 0.2, 7.5], [NL - 0.25, 0.07, 7.15], [NL - 0.25, 0.07, 6.3]], WHITE, 0.045);
  chalkedBoard(m, N, -0.25, 0.45, 4.05, 5.5, [[0.3, 0x2c2a29], [0.7, 0x23262b, 0xb9c6d6, 0.07]], { edge: BROWN, rim: 0.03, o: 0.025, seed: 5 });
  // the hanging board: two gig oars crossed over the O
  const oars = (g, mid) => { const W = gloss(0xeeeee8), y = 5.935, R = 0.128, n = near ? 28 : 10; for (let i = 0; i < n; i++) { const a = (i / n) * 6.2832, b = ((i + 1) / n) * 6.2832, q = (t, r, k) => [mid + Math.cos(t) * r * 1.02, 0, y - 0.02 + Math.sin(t) * r * k]; m.flat(g, [q(a, R, 0.92), q(b, R, 0.92), q(b, R - 0.03, 0.96), q(a, R - 0.03, 0.96)], [0, 1, 0], W); }
    for (const s of [-1, 1]) { const d = [s * 0.72, 0.69], e = [-0.69, s * 0.72], at = (k, w) => [mid + d[0] * k + e[0] * w, 0.002, y - 0.01 + d[1] * k + e[1] * w]; m.flat(g, [at(-0.2, -0.007), at(-0.2, 0.007), at(0.1, 0.01), at(0.1, -0.01)], [0, 1, 0], W); m.flat(g, [at(0.08, -0.01), at(0.125, -0.03), at(0.21, -0.03), at(0.21, 0.03), at(0.125, 0.03), at(0.08, 0.01)], [0, 1, 0], W); } };
  hungBoard(m, N, 0.5, { o0: 0.15, o1: 0.78, y0: 5.735, y1: 6.11, face: of('boards', 0x3b2920), words: [['foredeck i', 0.055, 0.24, 0.1, undefined, -0.215], ['foredeck s', 0.055, 0.24, 0.17, undefined, 0.215]], draw: oars, arm: 6.24 }); hungBoard(m, N, 0.5, { o0: 0.15, o1: 0.78, y0: 5.555, y1: 5.72, face: of('boards', 0x3b2920), words: [['foredeck the foredeck', 0.062, 0.078, 0.56], ['foredeck from', 0.018, 0.026, 0.52]], arm: null });
}

// The pavement up the street, worn grey, and its granite kerb.
function street(m) { const line = (name) => OWN.gardens[`foredeck ${name}`].map(([, x, z, y, , , h]) => { const dx = x - K.x, dz = z - K.z; return [dx * K.t[0] + dz * K.t[1], dx * K.n[0] + dz * K.n[1], y + h]; }); kerbedPavement(m, K, line('wall'), line('kerb'), { look: of('concrete', 0x858178), stone: of('concrete', 0x8b8479), wide: 0.2, drop: 0.11 }); }
export const FOREDECK = { 992434206: built(shop, corner, street), 992434207: built(upper), 992434215: built(lower) };

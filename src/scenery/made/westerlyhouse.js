// The most westerly house of Bryher, white under slates, behind the turf bank over its beach (OpenStreetMap 232374838), with the older part behind it under one look (1025182519).
// Read from P38 (from the bank; its camera found with P94's and the laser survey's roofs) and P94 (from the air, some years later: the long side, the roofs, the garden room's roof).
// K: along the house from its north-west gable, towards the south-east; o runs out to the south-west, where the sea is; heights are metres over mean sea.
// Judged, for no photograph shows them: the whole north-east side with the far side of the porch wing, the back part's far gable and windows, the flat-roofed room's sides away from the camera.
import { Frame } from '../parts.js';
import { corrugated } from '../kit.js';
import { lichen } from '../recipes.js';
import { built, gloss, hexes, landTable, of, outward } from '../kit/basics.js';
import { blockStack, chimneyPot } from '../kit/chimneys.js';
import { domedTree, forkedPalm, leafMound, redTipShrub } from '../kit/planting.js';
import { clearDoor, clearLights } from '../kit/porches.js';
import { seaCobbles } from '../kit/ground.js';
import { sward } from '../thicket.js';
import { gabledBlock, gabledCross, laidFlank, laidWall, leanBlock, TAWNY_RUBBLE } from '../kit/walls.js';
import { casement } from '../kit/windows.js';

const K = new Frame(-2591.44, -4725.58, 0.4869, 0.8734), W = 4.55, FOOT = 2.7;
const WHITE = of('render', 0xf2f2ec), CREAM = of('render', 0xeedaa6), UPVC = gloss(0xf1f1ee), DARK = of('slate', 0x3d3b38), SILL = of('slate', 0x4b4844), COVER = of('slate', 0x6e6f70), DWARF = of('rubble', 0x6d665e);
const slates = (slate, ridge, all, seed, growth = [0x8c8a7d, 0x99947f, 0x7f7c6f]) => ({ slate, growth, wide: 0.29, gauge: 0.2, vary: 0.12, grown: lichen({ ridge, all, seed }) });
const NEW = slates([0x777a7e, 0x6f7276, 0x80838a, 0x74777b], 0.25, 0.04, 2), OLD = slates([0x74716a, 0x6b6862, 0x7d7a71, 0x65625c], 0.7, 0.28, 3, [0x9a9680, 0xa8a38a, 0x8a866f]), BROWN = slates([0x6b5d50, 0x62564b, 0x75675a, 0x5a5049], 0.6, 0.22, 4, [0x8f7f66, 0x9b8a6e, 0x7d6f5b]), LEAN = slates([0x7b7e82, 0x73767a, 0x84878c, 0x6c6f73], 0.1, 0.05, 5);
const light = (u0, u1, y0, y1, split = [0.5], more) => casement(u0, u1, y0, y1, { split }, { paint: UPVC, ledge: SILL, ...more });

function house(m) {
  const some = m.level > 0.5, fine = m.level > 1, H = (list) => (some ? list : []), w = (holes, more) => ({ look: WHITE, holes: H(holes), ...more });
  // the front block, its gable to the north-west, french doors under a window of three lights
  gabledBlock(m, K, { u0: 0, u1: 5.55, ridge: [2.35, 9.15], front: { o: W, eave: [W + 0.14, 7.55] }, back: { o: 0, eave: [-0.14, 7.55] }, foot: FOOT, over: [0.05, 0.03], cover: COVER, slates: NEW, crest: of('concrete', 0x8b857b), barge: { look: DARK, high: 0.09 }, fascia: UPVC, spout: UPVC, seed: 3, walls: {
    left: w([light(1.6, 2.95, 6.33, 7.45, [0.34, 0.66]), { u0: 1.65, u1: 2.95, y0: 3.55, y1: 5.6, style: { split: [0.5] }, make: 'casement', paint: UPVC, frame: 0.11, deep: 0.09, ajar: false, sill: false }], { lines: [5.87] }),
    front: w([light(1.75, 2.55, 6.5, 7.3), light(3.75, 4.55, 6.5, 7.3)]), back: w([light(1.6, 2.5, 6.4, 7.3), light(3.6, 4.3, 4.5, 5.4)]), right: w([]) } });
  // the older block behind, mossy, and the lean-to along its sunny side
  gabledBlock(m, K, { u0: 5.55, u1: 13.54, ridge: [2.32, 8.73], front: { o: W, eave: [W + 0.02, 7.08] }, back: { o: 0, eave: [-0.16, 7.05] }, foot: FOOT, cover: COVER, slates: OLD, crest: of('concrete', 0x99937f), spout: UPVC, seed: 7, walls: { front: w([]), back: w([light(6.1, 6.9, 5.8, 6.7), light(12.0, 12.8, 5.8, 6.7), light(12.0, 12.8, 3.9, 4.9)]) } });
  leanBlock(m, K, { u0: 5.24, u1: 13.54, o0: W, o1: 7.61, top: [W - 0.05, 7.12], foot: [7.75, 5.86], base: FOOT, slates: LEAN, grown: LEAN.grown, spout: UPVC, seed: 11, walls: { left: { look: CREAM, holes: H([light(6.24, 6.66, 4.9, 5.6, [], { bars: 0 })]) }, right: w([]), long: w([light(6.2, 7.0, 4.72, 5.5), light(8.4, 9.2, 4.72, 5.5), light(11.1, 11.9, 4.72, 5.5)]) } });
  // the porch wing on the other side
  gabledCross(m, K, { way: -1, mid: 9.73, half: 1.72, from: 0, to: -2.95, top: 6.32, eave: [1.86, 5.3], foot: FOOT - 0.2, cover: COVER, slates: OLD, crest: of('concrete', 0x8b857b), over: 0.07, barge: { look: UPVC, high: 0.1 }, spout: UPVC, seed: 13, walls: { low: w([]), high: w([light(-2.0, -1.2, 3.9, 4.75)]), end: w([{ u0: 9.3, u1: 10.16, y0: 2.85, y1: 4.85, style: 'door', leaf: 'half', paint: UPVC, frame: UPVC, deep: 0.1 }]) } });
  blockStack(m, K, 5.28, 2.3, 0.5, 0.52, 8.3, 9.57, WHITE); blockStack(m, K, 5.28, 2.3, 0.66, 0.68, 9.57, 9.64, of('concrete', 0xb5b1a6)); chimneyPot(m, K, 5.28, 2.3, 9.64, 0.27, of('concrete', 0x3a3633), 0.13);
  if (!fine) return; const { g, s } = outward(K, 0, -1); m.box(g, s * 1.3 - 0.09, s * 1.3 + 0.09, 0, 0.12, 5.54, 5.74, of('render', 0x8d9292), { under: true }); m.box(g, s * 2.22 - 0.015, s * 2.22 + 0.015, 0, 0.03, 8.5, 8.72, DARK, { under: true }); // the lamp, and the small iron under the peak
}

// The garden room, looked right through: white posts on a low stone wall, a half-glazed door, a ribbed cream roof
function room(m) {
  const A = 1.09, B = 5.24, O = 7.37, T = 6.27, E = 5.92, SILL_Y = 4.42, HEAD = 5.7, y = (o) => T + ((E - T) * (o - W)) / (O - W), { g, s } = outward(K, A, -1), fine = m.level > 1, V = (o) => s * o, span = (a, b) => [Math.min(V(a), V(b)), Math.max(V(a), V(b))], F = new Frame(K.at(0, O, 0)[0], K.at(0, O, 0)[2], ...K.t);
  const end = (a, b, more) => { const [u0, u1] = span(a, b); clearLights(m, g, 0, { u0, u1, y0: SILL_Y, y1: HEAD, paint: UPVC, ...more }); };
  for (const [a, b] of [[W, 5.37], [6.15, O]]) { const [u0, u1] = span(a, b); laidWall(m, g, { u0, u1, y0: FOOT, top: [[u0, SILL_Y], [u1, SILL_Y]] }, { look: DWARF }); end(a + 0.02, b - 0.02); }
  laidWall(m, K, { u0: A, u1: B, o: O, y0: FOOT, top: [[A, SILL_Y], [B, SILL_Y]] }, { look: DWARF }); clearLights(m, F, 0, { u0: A, u1: B, y0: SILL_Y, y1: E - 0.12, posts: [0.2, 0.4, 0.6, 0.8].map((t) => [A + (B - A) * t, 0.08]), paint: UPVC });
  { const [a, b] = span(W, O); m.box(g, a, b, -0.05, 0.02, HEAD - 0.03, HEAD + 0.06, UPVC, { under: true, back: true }); } // over it the wall is open up to the roof's white edge
  { const [a, b] = span(5.37, 6.15); clearDoor(m, g, 0, { u0: a, u1: b, y0: 3.56, y1: HEAD, sill: 4.5, paint: UPVC, hand: s > 0 ? -1 : 1 }); laidWall(m, g, { u0: a, u1: b, y0: FOOT, top: [[a, 3.56], [b, 3.56]] }, { look: DWARF }); }
  m.box(K, A, B, W, O, 3.4, 3.56, of('concrete', 0x8a5a44)); m.box(K, A + 0.05, B, W, W + 0.02, 3.56, T - 0.05, CREAM, { back: false });
  const rib = of('render', 0xe9e3cb); if (fine) corrugated(m, K, { u0: A - 0.08, u1: B, o0: W, y0: T, o1: O + 0.16, y1: y(O + 0.16) }, rib, { pitch: 0.2, deep: 0.02, seed: 3 }); else m.flat(K, [[A - 0.08, W, T], [B, W, T], [B, O + 0.16, y(O + 0.16)], [A - 0.08, O + 0.16, y(O + 0.16)]], [0, 0.12, 1], rib); m.flat(K, [[A, W, T - 0.04], [B, W, T - 0.04], [B, O, E - 0.04], [A, O, E - 0.04]], [0, 0, -1], rib);
  m.flat(K, [[A - 0.09, W, T + 0.03], [A - 0.09, O + 0.17, y(O + 0.17) + 0.03], [A - 0.09, O + 0.17, y(O + 0.17) - 0.14], [A - 0.09, W, T - 0.14]], [-1, 0, 0], UPVC); m.box(K, A - 0.09, B, O + 0.12, O + 0.18, E - 0.15, E + 0.02, UPVC, { under: true });
}

// The back part: brown slates, a gable hung with dark slate over the older block, a dark stack with two pots; the flat-roofed room beside it
function back(m) {
  const some = m.level > 0.5, w = (holes, more) => ({ look: WHITE, holes: some ? holes : [], ...more }), A = 13.56;
  gabledBlock(m, K, { u0: A, u1: 27.5, ridge: [2.32, 9.12], front: { o: 4.63, eave: [4.78, 7.42] }, back: { o: -0.2, eave: [-0.35, 7.42] }, foot: FOOT, over: [0.09, 0.05], cover: of('slate', 0x6b6158), slates: BROWN, crest: of('concrete', 0x7d7364), barge: { look: DARK, high: 0.1 }, seed: 17, walls: {
    left: { look: DARK }, right: w([light(1.8, 2.9, 4.4, 5.5)]), front: w([light(21.4, 22.3, 4.1, 5.1), light(24.4, 25.3, 4.1, 5.1)]), back: w([light(15.2, 16.1, 4.0, 5.0), light(19.6, 20.5, 4.0, 5.0), light(24.4, 25.3, 4.0, 5.0)]) } });
  const STACK = of('rubble', 0x4f4a42), POT = of('concrete', 0x38322d); blockStack(m, K, 21.8, 2.42, 0.5, 0.72, 8.5, 9.72, STACK); for (const o of [2.24, 2.6]) chimneyPot(m, K, 21.8, o, 9.72, 0.26, POT, 0.12);
  const P = 13.8, Q = 19.8, O0 = 4.63, O1 = 12.0, y = (o) => 6.7 + 0.143 * (o - 5.2), top = [[O0, y(O0)], [O1, y(O1)]], FELT = of('render', 0x46564c), GREY = of('render', 0xdfe0dc);
  laidFlank(m, K, P, -1, { o0: O0, o1: O1, y0: FOOT, top }, { look: GREY }); laidFlank(m, K, Q, 1, { o0: O0, o1: O1, y0: FOOT, top }, w([light(8.2, 9.3, 4.4, 5.5)])); laidWall(m, K, { u0: P, u1: Q, o: O1, y0: FOOT, top: [[P, y(O1)], [Q, y(O1)]] }, w([light(15.2, 16.4, 5.2, 6.2), light(17.4, 18.6, 5.2, 6.2)]));
  const a = P - 0.12, b = Q + 0.12, e = O1 + 0.14, t = 0.13; m.flat(K, [[a, O0, y(O0) + t], [b, O0, y(O0) + t], [b, e, y(e) + t], [a, e, y(e) + t]], [0, -0.15, 1], FELT); for (const [u, k] of [[a, -1], [b, 1]]) m.flat(K, [[u, O0, y(O0) - 0.02], [u, e, y(e) - 0.02], [u, e, y(e) + t], [u, O0, y(O0) + t]], [k, 0, 0], SILL); m.flat(K, [[a, e, y(e) - 0.02], [b, e, y(e) - 0.02], [b, e, y(e) + t], [a, e, y(e) + t]], [0, 1, 0], SILL);
}

const LAND = landTable([-46, -42, -38, -34, -30, -26, -22, -18, -14, -10, -6, -2, 2, 6, 10, 14, 18, 22, 26, 30, 34], [4.0, 6.0, 8.0, 10.0, 12.0, 14.0, 16.0, 18.0, 20.0, 22.0, 24.0, 26.0, 28.0, 30.0, 32.0], [[4.51, 4.12, 4.08, 4.11, 3.93, 3.76, 3.68, 3.58, 3.54, 3.51, 3.55, 3.54, 3.6, 3.53, 3.45, 3.39, 3.33, 3.29, 3.33, 4.42, 4.57], [4.73, 4.51, 4.23, 4.21, 4.14, 3.93, 3.78, 3.66, 3.63, 3.59, 3.61, 3.62, 3.69, 3.67, 3.61, 3.64, 3.85, 4.08, 4.12, 4.5, 4.81], [4.31, 4.75, 4.55, 4.34, 4.3, 4.21, 3.97, 3.74, 3.71, 3.68, 3.69, 3.68, 3.79, 3.8, 3.78, 3.82, 4.17, 4.5, 4.6, 4.54, 4.83], [3.61, 4.63, 4.99, 4.62, 4.47, 4.44, 4.28, 3.89, 3.77, 3.9, 3.94, 3.96, 4.17, 4.22, 4.33, 4.39, 4.59, 4.9, 4.88, 4.83, 4.74], [3.08, 4.05, 5.04, 4.81, 4.72, 4.58, 4.59, 4.24, 3.91, 4.05, 4.25, 4.43, 4.54, 4.67, 4.8, 5.03, 5.13, 5.09, 5.09, 5.08, 4.88], [3.0, 3.58, 4.47, 4.56, 4.87, 4.77, 4.73, 4.65, 4.31, 4.3, 4.65, 4.76, 4.75, 4.82, 4.93, 5.29, 5.38, 5.13, 5.34, 5.49, 5.03], [3.08, 3.39, 3.85, 3.94, 4.47, 4.84, 4.82, 4.81, 4.83, 4.83, 4.84, 4.89, 4.89, 4.93, 4.93, 5.26, 5.35, 5.12, 5.48, 5.65, 5.1], [2.99, 3.32, 3.4, 3.5, 3.87, 4.34, 4.71, 4.84, 4.9, 4.93, 4.92, 4.95, 4.96, 5.16, 4.99, 5.19, 5.37, 5.21, 5.42, 5.49, 5.1], [2.91, 3.26, 3.33, 3.2, 3.42, 3.8, 4.15, 4.52, 4.95, 4.88, 4.78, 4.76, 4.87, 4.96, 5.11, 5.23, 5.47, 5.31, 5.41, 5.41, 5.13], [2.8, 3.22, 3.6, 3.12, 3.15, 3.33, 3.58, 3.91, 4.35, 4.78, 4.85, 4.77, 4.72, 4.73, 5.01, 5.31, 5.38, 5.25, 5.5, 5.39, 5.21], [2.75, 3.02, 3.39, 3.06, 2.98, 2.99, 3.17, 3.41, 3.72, 4.22, 4.6, 4.84, 4.87, 4.7, 4.82, 5.12, 5.09, 5.1, 5.39, 5.3, 5.21], [2.48, 2.86, 3.11, 2.95, 2.9, 2.76, 2.92, 3.09, 3.31, 3.64, 4.03, 4.47, 4.81, 4.92, 4.83, 4.81, 4.85, 5.02, 5.24, 5.16, 5.07], [2.09, 2.78, 2.79, 2.92, 2.93, 2.55, 2.68, 2.83, 3.03, 3.25, 3.54, 3.93, 4.31, 4.72, 4.86, 4.89, 4.73, 4.86, 4.99, 4.95, 4.88], [1.49, 2.62, 2.66, 2.91, 3.08, 2.35, 2.43, 2.6, 2.78, 2.96, 3.19, 3.46, 3.72, 4.08, 4.54, 4.97, 4.93, 4.93, 4.99, 4.91, 4.82], [1.31, 2.35, 2.26, 2.61, 3.27, 2.14, 2.17, 2.35, 2.52, 2.7, 2.91, 3.13, 3.32, 3.59, 3.95, 4.58, 4.95, 5.11, 5.29, 5.19, 4.92]]); // the ground from the garden's edge over the bank to the beach, the survey's heights
const TURF = [0x466c26, 0x52792c, 0x3c6224, 0x5f8532, 0x355820, 0x778043].map((h) => of('render', h));
// The walled court on the bank, its stones laid flat; the great evergreen behind it, the cabbage palm, the shrubs by the path
const COURT = { ...TAWNY_RUBBLE, tones: hexes([0xb5a180, 0xa69272, 0xc2b08e, 0x97866a, 0xad9a7c, 0x8c7f69]), mortar: of('concrete', 0x8c7c62), size: [0.36, 0.13], small: 0.3, joint: 0.02, cell: 0.1 };
const OLIVE = [0x3f5026, 0x4b5d2d, 0x33431f, 0x566a33, 0x465628].map((h) => of('render', h));
const GLOSSY = [0x34491d, 0x3f5824, 0x2a3c17, 0x4b662c, 0x374f20].map((h) => of('render', h)), WHORLS = [0x3f5a28, 0x344c21, 0x4d6a30, 0x5f7c3b, 0x2c431a, 0x7a8a42];
function garden(m) {
  const fine = m.level > 1, [a, b, c, d] = [-6.2, 1.4, 11.25, 16.2], wide = 0.42, G = K.back(0, 0), top = (q, r) => [[q, 5.42], [r, 5.42]], w = { worn: COURT }, cope = of('concrete', 0xc7b795);
  if (m.level > 0) {
    laidFlank(m, K, a, -1, { o0: c, o1: d, y0: 4.0, top: [[c, 5.4], [d, 5.44]] }, w, 3); laidFlank(m, K, a + wide, 1, { o0: c, o1: d, y0: 3.8, top: [[c, 5.4], [d, 5.44]] }, w, 4); laidFlank(m, K, b, 1, { o0: c, o1: d, y0: 3.8, top: [[c, 5.55], [d, 5.55]] }, w, 5); laidFlank(m, K, b - wide, -1, { o0: c, o1: d, y0: 3.8, top: [[c, 5.55], [d, 5.55]] }, w, 6);
    laidWall(m, K, { u0: a, u1: b, o: d, y0: 4.0, top: [[a, 5.44], [b, 5.55]] }, w, 1, 7); laidWall(m, G, { u0: -b, u1: -a, o: wide - d, y0: 3.8, top: [[-b, 5.55], [-a, 5.44]] }, w, -1, 8); laidWall(m, G, { u0: -b, u1: -a, o: -c, y0: 3.6, top: [[-b, 5.55], [-a, 5.4]] }, w, -1, 9); laidWall(m, K, { u0: a, u1: b, o: c + wide, y0: 3.8, top: [[a, 5.4], [b, 5.55]] }, w, 1, 10);
    for (const [p, q, r, s, y0, y1] of [[a, a + wide, c, d, 5.38, 5.47], [b - wide, b, c, d, 5.52, 5.6]]) { const n = fine ? 9 : 1; for (let i = 0; i < n; i++) { const o = r + ((s - r) * i) / n, e = r + ((s - r) * (i + 1)) / n - (fine ? 0.015 : 0); m.box(K, p - 0.03, q + 0.03, o, e, y0, y1 - 0.015 * (i % 3), cope, { back: true }); } } for (const [o, e] of [[c, c + wide], [d - wide, d]]) { const n = fine ? 14 : 1; for (let i = 0; i < n; i++) { const t = i / n, u = a + (b - a) * t, v = a + (b - a) * (t + 1 / n) - (fine ? 0.015 : 0), y = 5.38 + 0.14 * t; m.box(K, u, v, o - 0.03, e + 0.03, y, y + 0.08 - 0.012 * (i % 3), cope, { back: true }); } }
    m.box(K, a + wide, b - wide, c + wide, d - wide, 3.9, 4.42, of('sand', 0xc9b083)); m.mesh.bar(K.at(-7, 10.6, 4.3), K.at(-6.7, 11.6, 5.85), 0.035, of('boards', 0xa29a8c), 6);
  }
  const E = (u, o, y, how) => { const [x, , z] = K.at(u, o, 0); domedTree(m, [x, z, y], { looks: OLIVE, many: 430, ...how }); };
  E(8.8, 15.2, 4.7, { r: 4.5, high: 7.1, clear: 0.6, clumps: 15, stems: 7, seed: 3 }); E(14.6, 19.2, 5.0, { r: 3.7, high: 5.7, clear: 0.4, clumps: 12, seed: 5 }); E(15.6, 11.6, 4.2, { r: 3.2, high: 6.2, clear: 0.5, clumps: 11, seed: 7 }); E(5.2, 10.6, 4.0, { r: 1.9, high: 3.7, clear: 0.1, clumps: 8, stems: 4, seed: 9 }); E(6.5, 18.6, 4.9, { r: 2.3, high: 3.6, clear: 0.1, clumps: 8, stems: 4, seed: 11 });
  forkedPalm(m, K, { at: [29.5, 6.3], foot: 3.2, fork: 7.5, r: 0.17, heads: [[29.5, 5.5, 9.1, 2.1], [29.2, 6.5, 9.8, 2.3], [29.8, 7.5, 9.1, 2.1], [30.3, 6.2, 9.3, 2.0], [28.8, 6.9, 9.2, 2.0], [29.0, 5.8, 9.3, 1.9], [30.0, 7.0, 9.6, 2.0]] });
  m.box(K, -2.1, 0, -1.6, 4.9, 3.0, 3.53, of('slate', 0x5c5a58)); // the dark paving before the gable
  for (const [i, [u, o, r, h]] of [[-31.9, 7.7, 1.0, 1.45], [-30.6, 8.3, 0.95, 1.2], [-31.2, 6.2, 1.5, 2.0], [-29.3, 7.7, 1.25, 1.75], [-28.2, 6.6, 1.6, 2.15], [-26.6, 7.4, 1.3, 1.6], [-26.0, 5.6, 1.9, 2.2], [-33.0, 5.0, 1.5, 1.9], [-30.9, 7.2, 1.2, 1.6]].entries()) { const [x, , z] = K.at(u, o, 0); leafMound(m, [x, z, LAND(u, o) - 0.05], r, h, { looks: GLOSSY, afar: GLOSSY, many: 1900, size: 0.055, core: 0.8, inside: GLOSSY[2], seed: i + 3 }); }
  if (m.level < 1) return; redTipShrub(m, K, [-34.6, 11.2, LAND(-34.6, 11.2)], { r: 0.95, high: 1.45, base: 0.45, heads: 110, leaf: 0.075, looks: WHORLS, wood: 0x8f8266, seed: 4 }); redTipShrub(m, K, [-34.3, 12.1, LAND(-34.3, 12.1)], { r: 0.65, high: 0.8, base: 0.4, heads: 60, leaf: 0.075, looks: WHORLS, wood: 0x8f8266, seed: 7 });
  // long grass on the bank, trodden short along the path on its crest, and the beach's white cobbles below it
  const path = (u) => 11.2 + (u + 30) * 0.47 - 0.0035 * (u + 30) ** 2, strip = (ring, more) => sward(m, K, { ring, floor: LAND, looks: TURF, fine: true, ...more }); strip([[-36.4, 4], [-36.4, 15], [-30, 15.4], [-24, 17], [-18, 19], [-18, 7], [-25, 3.5]], { many: 230, high: [0.07, 0.3], wide: 0.006, thin: 0.15, seed: 3 }); strip([[-18, 7], [-18, 19], [-9, 21.4], [-2, 22.5], [-2, 16.6], [-6.6, 16.6], [-6.6, 9.5], [-10, 5.5]], { many: 90, high: [0.1, 0.32], wide: 0.011, thin: 0.1, seed: 5 });
  seaCobbles(m, K, [[-38, 15.2], [-28, 16.4], [-22, 18.4], [-17, 19.8], [-10, 22], [0, 24.4], [10, 26], [16, 27], [16, 32], [0, 31.5], [-12, 29], [-24, 26.5], [-38, 23]], LAND, { many: 4.5, thin: (u, o) => Math.min(1, 0.4 + (o - path(u) - 4) * 0.3), seed: 2 });
}

export const WESTERLY_HOUSE = { 232374838: built(house, room, garden), 1025182519: built(back) };

// Plains, the grey rendered house by the Island Hall, St Martin's: three windows over a glass garden room, a wing behind under a higher ridge, low roofs round that, three brick chimneys, and its garden gate on the lane with the name on it.
// Read from P1681 (from the lane, through the gate) and P1660 (from the west-south-west, over the gorse), solved together with the laser survey of 2023, which alone shows the roofs behind (photo-tools/house).
// S: u east along its south front from the west corner, o south towards the lane. Metres over mean sea.
// Judged: every opening behind and on the east side, what closes the low roofs at the back, the glass room's low wall (plants hide it), its side panes, the right end of the front (a palm hides it) and the garden between the gate and the gorse. Left out: what hangs on the garden wall before the palm, a round black thing that can't be made out.
import { boulder, brickStack } from '../kit.js';
import { Frame, lin } from '../parts.js';
import { lichen } from '../recipes.js';
import { built, edged, gloss, hexes, of } from '../kit/basics.js';
import { chimneyPot } from '../kit/chimneys.js';
import { meterBox } from '../kit/fittings.js';
import { flowerpot, teakChair } from '../kit/furniture.js';
import { lettering } from '../kit/lettering.js';
import { forkedPalm, grow, leafMound } from '../kit/planting.js';
import { gabledGlass } from '../kit/porches.js';
import { gabledBlock, gabledCross, leanBlock, lichenFreckles, tracedWall } from '../kit/walls.js';
import { boxSash, casement, sills } from '../kit/windows.js';
import { lineWall, pointedGate } from '../kit/yardwalls.js';

const S = new Frame(2471.6, -5953.31, 0.9817, 0.1903), box = edged(0.006), out = (o, u = 0) => { const [x, , z] = S.at(u, o, 0); return new Frame(x, z, ...S.t); };
const WHITE = gloss(0xf1f1ee), BLACK = gloss(0x26282a, 'black'), GREY = of('render', 0x857f70), DARKER = of('render', 0x736d60), SILL = of('concrete', 0x9a9080), CLAY = of('concrete', 0x77503f);
const WORN = { look: GREY, stain: { marks: [0x6b665a, 0x767062, 0x918a7a], much: 0.42, cell: 0.1 } }, LOW = { look: DARKER, stain: { marks: [0x5e594e, 0x6a6457, 0x7d7667], much: 0.45, cell: 0.1 } };
const COVER = of('slate', 0x4f4b4b), SLATE = { slate: [0x504b4b, 0x575252, 0x484444, 0x5d5856], growth: [0x7a7264, 0x82795f], wide: 0.27, gauge: 0.19, vary: 0.1 }, slates = (ridge, long, seed, all = 0.03) => ({ ...SLATE, grown: lichen({ ridge, all, long, seed }) });
const two = (u0, u1, y0, y1) => boxSash(u0, u1, y0, y1, 2, { paint: WHITE, deep: 0.06, sill: false }), one = (u0, u1, y0, y1) => casement(u0, u1, y0, y1, 'one', { paint: WHITE, deep: 0.08, sill: false }), leaf = (u0, u1, y0, y1, leaf = 'half') => ({ u0, u1, y0, y1, style: 'door', leaf, paint: WHITE, frame: WHITE, deep: 0.1, sill: false, step: false });
const BRICKS = [0x6f4435, 0x5f3b30, 0x7a4f3e, 0x57392f, 0x80604e].map((h) => of('brick', h)), FOOT = 31.0, H = { L: 10.24, r: -2.35, yr: 37.37, ye: 35.76, b: -4.7, mid: 5.45, top: 37.6 };

function front(m) {
  const up = [2.83, 5.03, 7.03].map((u) => two(u, u + 0.94, 34.42, 35.47)), low = [2.83, 7.03].map((u) => two(u, u + 0.94, 32.62, 33.7)), french = { u0: 5.12, u1: 6.0, y0: 31.72, y1: 33.78, style: { split: [0.5], vent: [0.72, 0.72] }, make: 'casement', paint: gloss(0xb9b8ac), frame: 0.05, deep: 0.1, sill: false }, roof = { cover: COVER, crest: CLAY, spout: BLACK, foot: FOOT };
  gabledBlock(m, S, { ...roof, u0: 0, u1: H.L, ridge: [H.r, H.yr], front: { o: 0, eave: [0.17, H.ye] }, back: { o: H.b, eave: [H.b - 0.17, H.ye] }, over: [0.11, 0.11], barge: { look: of('slate', 0x3c3a3a), high: 0.09 }, fascia: WHITE, slates: slates(0.2, 10, 3), seed: 5, walls: { front: { ...WORN, holes: [...up, ...low, french] }, back: { look: GREY }, left: { ...WORN, holes: [] }, right: { look: GREY, holes: [one(-1.9, -1.2, 34.5, 35.4)] } } });
  sills(m, S, [...up, ...low], SILL, 0.07);
  { const a = 3.87, b = 7.07, at = (u) => 34.5 - Math.abs(u - 5.47) * 0.624, pale = of('render', 0xb7b59f); for (const [p, q] of [[a, 5.12], [5.12, 6.0], [6.0, b]]) if (m.level > 1) m.flat(S, [[p, 0.008, p === 5.12 ? 33.78 : 31.4], [q, 0.008, p === 5.12 ? 33.78 : 31.4], [q, 0.008, at(q)], ...(p === 5.12 ? [[5.47, 0.008, 34.5]] : []), [p, 0.008, at(p)]], [0, 1, 0], pale); if (m.level > 1) m.box(S, a, b, 0, 0.05, 33.85, 33.91, of('render', 0xd0cdb8)); } // the wall inside the glass room, painted pale, and a white rail over its door
  // the old plaque over the glass room, and the ledge at the right end where the wall grows thicker
  if (m.level > 1) { box(m, S, 4.06, 4.6, 0, 0.012, 34.53, 34.76, of('concrete', 0xa18a68)); m.box(S, 8.12, H.L, 0, 0.07, FOOT, 33.79, DARKER); }
  // the west gable is built out below a line that falls from the eave to the low roof behind, with slates laid along it
  const g = S.across(0, 0, -1), line = [[H.b - 0.1, 34.15], [0, 35.66]], t = 0.12; m.wall(g, { u0: H.b - 0.1, u1: 0, o: t, y0: FOOT, top: line, look: DARKER }); for (const [o, n, y] of [[0, 1, 35.66], [H.b - 0.1, -1, 34.15]]) m.flat(S, [[0, o, FOOT], [-t, o, FOOT], [-t, o, y], [0, o, y]], [0, n, 0], DARKER);
  m.flat(g, [[line[0][0], 0, line[0][1] + 0.05], [0, 0, 35.71], [0, t + 0.05, 35.69], [line[0][0], t + 0.05, line[0][1] + 0.03]], [0, 0, 1], BLACK); m.flat(g, [[line[0][0], t + 0.05, line[0][1] + 0.03], [0, t + 0.05, 35.69], [0, t + 0.05, 35.61], [line[0][0], t + 0.05, line[0][1] - 0.05]], [0, 1, 0], BLACK);
  // gutter to ground at the west corner
  if (m.level > 1) m.pipe(S, H.L - 0.25, 0.12, FOOT + 0.6, H.ye - 0.05, BLACK);
  gabledGlass(m, S, { mid: 5.47, half: 1.65, out: 4.35, foot: 31.3, sill: 32.12, eave: 33.55, top: 34.58, posts: [4.2, 4.62, 5.06, 5.47, 5.92, 6.36, 6.8], look: WHITE, wall: of('render', 0xcfcabc), spout: BLACK });
}

// The wing behind under the higher ridge, a slated lean-to on either side of it, a short low wing at its end and the long low range along the west (the survey's roofs).
function behind(m) {
  const roof = { cover: COVER, crest: CLAY, spout: BLACK, foot: FOOT }, plain = { look: GREY };
  gabledCross(m, S, { ...roof, way: -1, mid: H.mid, half: 2.5, from: H.b, to: -9.95, top: H.top, eave: [2.64, 35.9], over: 0.1, barge: { look: of('slate', 0x3c3a3a), high: 0.09 }, slates: slates(0.2, 5, 7), seed: 15, walls: { low: { ...WORN, holes: [two(-7.4, -6.6, 34.72, 35.6)] }, high: { ...plain, holes: [two(-8.9, -8.0, 34.7, 35.5)] }, end: plain } });
  const lean = (u0, u1, yt, yf, o0, o1, holes, seed) => { const way = u1 < u0 ? -1 : 1, g = S.across(u0, 0, way), A = (o) => (way > 0 ? -o : o), a = Math.min(A(o0), A(o1)), b = Math.max(A(o0), A(o1)), d = Math.abs(u1 - u0); leanBlock(m, g, { u0: a, u1: b, o0: 0, o1: d, top: [0, yt], foot: [d + 0.14, yf], base: FOOT, over: [0.03, 0.03], spout: WHITE, slates: SLATE, grown: lichen({ ridge: 0.1, all: 0.06, long: 4, seed }), seed, walls: { left: plain, right: plain, long: { look: DARKER, holes } } }); };
  lean(H.mid - 2.5, 0.1, 34.65, 34.08, H.b, -9.95, [one(-8.3, -7.5, 32.8, 33.6)], 21); lean(H.mid + 2.5, 9.75, 34.05, 33.15, H.b, -7.5, [leaf(5.3, 6.2, 31.95, 33.0 + 0.0)], 23);
  gabledCross(m, S, { ...roof, way: -1, mid: 6.05, half: 2.15, from: -9.9, to: -14.3, top: 35.4, eave: [2.28, 34.4], over: 0.06, slates: slates(0.15, 4, 9), seed: 25, walls: { low: plain, high: { ...plain, holes: [leaf(-11.6, -10.7, 32.2, 34.1), two(-13.6, -12.6, 33.0, 34.0)] }, end: plain } });
  gabledCross(m, S, { ...roof, way: -1, mid: 2.3, half: 2.1, from: -9.95, to: -24.6, top: 35.85, eave: [2.24, 34.35], over: 0.06, slates: slates(0.3, 14, 11, 0.1), seed: 35, walls: { low: { ...LOW, holes: [two(-13.2, -12.2, 33.1, 34.0), two(-19.6, -18.6, 33.1, 34.0)] }, high: { look: DARKER, holes: [leaf(-17.4, -16.4, 32.3, 34.15, 'boards'), two(-21.4, -20.4, 33.0, 33.9)] }, end: LOW } });
}

// Old brick stacks: a thin one on the west gable with a yellow pot, a broad one on the east with a black cowl, a short rendered one at the wing's end.
function stacks(m) {
  const B = { bricks: BRICKS, mortar: of('concrete', 0xa3937f), pots: 0, footing: of('concrete', 0xbdb5a4) }, lid = (u, o, w, l, y) => m.level > 1 && box(m, S, u - w / 2 - 0.03, u + w / 2 + 0.03, o - l / 2 - 0.03, o + l / 2 + 0.03, y, y + 0.06, of('concrete', 0x8d8360));
  for (const [u, o, w, l, y0, y1, seed] of [[0.32, H.r, 0.42, 0.62, 36.6, 38.36, 3], [9.88, H.r + 0.05, 0.5, 0.86, 36.6, 38.3, 5], ...(m.level > 2 ? [] : [[H.mid, -9.62, 0.72, 0.5, 36.9, 38.2, 7]])]) { brickStack(m, S, { ...B, u, o, y0, y1, w, l, foot: u < 1 ? 0.52 : 0.5, seed }); lid(u, o, w, l, y1); }
  if (m.level > 2) { box(m, S, H.mid - 0.36, H.mid + 0.36, -9.87, -9.37, 36.9, 38.12, of('render', 0x8a8071)); box(m, S, H.mid - 0.42, H.mid + 0.42, -9.93, -9.31, 38.0, 38.14, of('concrete', 0x8a8164)); }
  if (m.level > 0.5) { chimneyPot(m, S, 0.32, H.r, 38.4, 0.34, of('render', 0xd8c68f), 0.11); chimneyPot(m, S, H.mid, -9.62, 38.24, 0.5, of('render', 0xcfc4a6), 0.09); chimneyPot(m, S, 9.88, H.r + 0.05, 38.34, 0.2, BLACK, 0.12); chimneyPot(m, S, 9.88, H.r + 0.05, 38.52, 0.24, BLACK, 0.17); }
}

// --- the garden's front on the lane
const RUBBLE = { tones: hexes([0x8b8171, 0x7b7264, 0x9a907f, 0x6f675a, 0xa59b88, 0x857663]), look: of('coursed', 0x857b6c), mortar: of('concrete', 0x3a352c), size: [0.27, 0.17], joint: 0.02, rough: 0.02 };
const SQUARED = { tones: hexes([0xa18f72, 0x94866f, 0xad9d80, 0x8c7c64]), look: of('coursed', 0x9a8b72), mortar: of('concrete', 0x8b8069), size: [0.3, 0.2], joint: 0.02 };
const G = 21.84, GATE = [4.93, 6.2], Y = 30.5;
function gateway(m) {
  const near = m.level > 2, face = (o, wall, stones, how, seed) => { const g = out(o); if (near) tracedWall(m, g, wall, stones, { ...how, look: undefined, seed }); else m.wall(g, { ...wall, look: how.look }); };
  // left of the gate: field stones with earth between them, big squared ones at the gate
  const top = [[-0.9, 31.5], [0.7, 31.5], [2.8, 31.62], [3.9, 31.6], [4.4, 31.7], [4.8, 31.7]];
  face(G, { u0: -0.9, u1: 4.8, y0: 30.1, top, holes: [] }, [[4.47, 4.79, 30.42, 31.05, 0xa9a292], [4.36, 4.79, 31.08, 31.42, 0xa7a08f], [4.44, 4.79, 31.45, 31.7, 0xaaa392], [2.9, 3.4, 30.42, 30.78, 0x9b907d], [2.94, 3.32, 30.81, 31.04, 0x9d937f], [2.9, 3.2, 31.1, 31.4, 0x8d8371], [3.4, 3.86, 31.38, 31.52, 0xa0967f], [2.5, 2.86, 30.45, 30.72, 0x94897a], [3.95, 4.33, 30.86, 31.02, 0xa3927c], [3.72, 4.42, 30.42, 30.56, 0x988b73], [3.42, 3.68, 30.42, 30.66, 0xa59d8d], [1.6, 2.1, 30.42, 30.74, 0x968b78], [0.5, 1.1, 30.42, 30.78, 0x9d927e], [-0.5, 0.0, 30.4, 30.7, 0x93887a]], RUBBLE, 7);
  const back = out(G - 0.62).back(0, 0); m.wall(back, { u0: -4.8, u1: 0.9, y0: 30.3, top: top.map(([u, y]) => [-u, y]).reverse(), look: RUBBLE.look }); for (let i = 1; i < top.length; i++) m.flat(S, [[top[i - 1][0], G, top[i - 1][1]], [top[i][0], G, top[i][1]], [top[i][0], G - 0.62, top[i][1]], [top[i - 1][0], G - 0.62, top[i - 1][1]]], [0, 0, 1], of('render', 0x5b5140)); for (const [u, s, y] of [[4.8, 1, 31.7], [-0.9, -1, 31.5]]) m.flat(S, [[u, G, 30.1], [u, G - 0.62, 30.1], [u, G - 0.62, y], [u, G, y]], [s, 0, 0], RUBBLE.look);
  if (m.level > 1) [[4.6, 0.36, 0.2], [4.15, 0.34, 0.18], [3.8, 0.22, 0.2], [3.3, 0.3, 0.17], [2.6, 0.42, 0.16], [2.0, 0.36, 0.18], [1.3, 0.44, 0.17], [0.5, 0.36, 0.2], [-0.3, 0.4, 0.17]].forEach(([u, l, h], i) => boulder(m, S, u, G - 0.22 - 0.05 * (i % 3), 31.55 + (u > 3.8 ? 0.17 : 0.04), [l, 0.36, h], 0.3 * ((i % 4) - 1.5), i * 3 + 2, { tones: [0xa19987, 0x948b7a, 0xaaa290].map(lin), lichen: { color: lin(0xb9b6a8), much: 0.16 }, square: 0.3 }));
  // right of it: great squared blocks, whitened with lichen, and the high wall that runs back from them beside the path
  const P = { u0: 6.35, u1: 8.12, y0: 30.1, top: [[6.35, 31.78], [8.12, 31.8]], holes: [] };
  face(G, P, [[6.36, 6.68, 31.55, 31.77, 0xa2937a], [6.71, 7.33, 31.56, 31.78, 0xa5967b], [6.36, 6.68, 31.28, 31.52, 0xb0a385], [6.71, 7.33, 31.27, 31.53, 0xa89573], [7.36, 8.1, 31.3, 31.79, 0xab9c7d], [6.36, 7.18, 30.4, 31.25, 0xa48d6b], [7.21, 8.1, 31.0, 31.27, 0xa8987a], [7.21, 7.58, 30.68, 30.97, 0xa7825b], [7.61, 8.1, 30.64, 30.97, 0xa29377], [7.21, 8.1, 30.38, 30.62, 0x968a74]], SQUARED, 11);
  if (near) { lichenFreckles(m, out(G + 0.022), { u0: 6.4, u1: 7.16, y0: 30.45, top: [[6.4, 31.2], [7.16, 31.2]] }, { many: 90, black: 0, pale: [0xd6d0bd, 0xcfc9b6, 0xc4bfae], big: 1, seed: 3 }); lichenFreckles(m, out(G + 0.022), { u0: 7.2, u1: 8.1, y0: 30.4, top: [[7.2, 31.7], [8.1, 31.7]] }, { many: 22, black: 0, pale: [0xcfc9b6, 0xbdb8a8], big: 1, seed: 5 }); lichenFreckles(m, out(G + 0.022), { u0: 2.4, u1: 4.78, y0: 30.45, top: [[2.4, 31.5], [4.78, 31.6]] }, { many: 34, black: 0.35, big: 0.7, seed: 9 }); }
  const q = out(G - 0.7).back(0, 0); m.wall(q, { u0: -8.12, u1: -6.35, y0: 30.3, top: [[-8.12, 31.8], [-6.35, 31.78]], look: SQUARED.look }); m.flat(S, [[6.35, G, 31.78], [8.12, G, 31.8], [8.12, G - 0.7, 31.8], [6.35, G - 0.7, 31.78]], [0, 0, 1], of('render', 0x5b5140)); m.flat(S, [[8.12, G, 30.1], [8.12, G - 0.7, 30.1], [8.12, G - 0.7, 31.8], [8.12, G, 31.8]], [1, 0, 0], SQUARED.look);
  const r = S.across(6.35, G, -1), L = { u0: -5.3, u1: 0, y0: 30.2, top: [[-5.3, 32.35], [-2.6, 32.36], [-0.6, 31.95], [0, 31.78]], holes: [] }; if (near) tracedWall(m, r, L, [], { ...RUBBLE, look: undefined, tones: hexes([0x8f877a, 0x827a6d, 0x9b9386, 0x777063]), mortar: of('concrete', 0x8a8273), size: [0.3, 0.2], seed: 13 }); else m.wall(r, { ...L, look: RUBBLE.look });
  m.wall(S.across(6.95, G, 1), { u0: 0.6, u1: 5.3, y0: 30.4, top: [[0.6, 31.95], [2.6, 32.36], [5.3, 32.35]], look: RUBBLE.look }); const T = [[0, 31.78], [0.6, 31.95], [2.6, 32.36], [5.3, 32.35]]; for (let i = 1; i < T.length; i++) m.flat(S, [[6.35, G - T[i - 1][0], T[i - 1][1]], [6.95, G - T[i - 1][0], T[i - 1][1]], [6.95, G - T[i][0], T[i][1]], [6.35, G - T[i][0], T[i][1]]], [0, 0, 1], RUBBLE.look); m.flat(S, [[6.35, G - 5.3, 30.4], [6.95, G - 5.3, 30.4], [6.95, G - 5.3, 32.35], [6.35, G - 5.3, 32.35]], [0, -1, 0], RUBBLE.look);
  if (m.level > 1) flowerpot(m, S, 3.95, G - 0.35, 31.66, 0.42);
  // the black gate, its name on a dark board, the long stone before it
  pointedGate(m, S, GATE[0], GATE[1], G - 0.1, Y, { high: 0.98 });
  if (m.level > 1) { box(m, S, 5.3, 5.68, G - 0.085, G - 0.065, 31.1, 31.29, gloss(0x2c2e2f, 'black')); lettering(m, S, 'plains', { mid: 5.485, o: G - 0.062, y: 31.15, high: 0.082, wide: 0.27 }); m.box(S, 4.88, 6.3, G - 0.15, G + 0.28, 30.1, 30.43, of('concrete', 0x8d8370), { back: true }); }
}

// Before the house: the chairs, the white boxes, boulders along the foot of the glass room, the rounded stones that edge the lawn.
function yard(m) {
  if (m.level < 2) return; meterBox(m, S, 1.82, 2.12, 32.38, 32.84); meterBox(m, S, 2.3, 2.66, 32.62, 32.98); for (const [u, o, t] of [[2.35, 2.6, 0.3], [2.95, 2.0, -0.5]]) teakChair(m, S, u, o, 31.68, t, 0x7d6b58);
  const tones = [0xaaa08c, 0x9b917e, 0xb5ab97].map(lin), pale = { color: lin(0xc9c4b2), much: 0.2 }; [[4.5, 0.6, 0.45], [5.15, 0.7, 0.5], [5.85, 0.8, 0.52], [6.55, 0.6, 0.5], [7.15, 0.65, 0.42], [7.8, 0.6, 0.4]].forEach(([u, l, h], i) => boulder(m, S, u, 5.05 + 0.08 * (i % 2), 31.5 + h / 2 - 0.02, [l, 0.45, h], 0.12 * ((i % 3) - 1), i * 5 + 4, { tones, lichen: pale, square: 0.55 }));
  for (let i = 0; i < (m.level > 2 ? 26 : 13); i++) { const t = i / (m.level > 2 ? 25 : 12), o = 5.6 + 9.6 * t; boulder(m, S, 6.38 + 0.08 * Math.sin(i * 2.3), o, 31.53 - 0.5 * t + 0.04, [0.3, 0.24, 0.2], i * 1.3, i + 40, { tones, lichen: pale }); }
}

// The gorse over the squared wall, the big glossy shrub, the brown heath by the path, the palm behind the wall: leaf by leaf, as they fill P1681.
const leaves = (...list) => list.map((c) => of('render', c)), far = (...list) => list.map((c) => ({ ...of('render', c), whole: true }));
function shrubs(m) {
  const at = (u, o, y) => { const [x, , z] = S.at(u, o, 0); return [x, z, y]; }, GORSE = { looks: leaves(0x39452a, 0x465232, 0x2f3b24, 0x525c38), thick: 1.5, flowers: 0.06, flower: gloss(0xe6b52c, 'yellow'), petal: 0.045, size: 0.05, many: 2600, loose: 2, inside: of('render', 0x151b0e), afar: far(0x3d4a2c, 0x4a5533) };
  for (const [u, o, y, r, h, seed] of [[7.35, G - 0.35, 31.35, 0.95, 1.35, 1], [8.3, G - 0.7, 31.3, 1.0, 1.45, 2], [7.0, G - 1.6, 31.5, 0.7, 1.15, 3], [8.9, G - 2.0, 30.9, 1.3, 1.9, 4], [10.0, G - 2.8, 30.8, 1.3, 1.9, 5], [8.2, G - 2.9, 31.0, 1.1, 1.7, 6]]) leafMound(m, at(u, o, y), r, h, { ...GORSE, seed });
  leafMound(m, at(3.0, 19.2, 30.7), 0.55, 2.35, { looks: leaves(0x3f5a2a, 0x4c6a33, 0x344c24, 0x6b8548), many: 1300, size: 0.075, loose: 2, inside: of('render', 0x233016), afar: far(0x4f6c31, 0x5f7c3c), seed: 7 });
  for (const [u, o, r, h, seed, copper] of [[3.3, 21.3, 0.3, 0.6, 11], [2.85, 21.0, 0.45, 0.9, 12, true], [2.35, 21.1, 0.5, 0.95, 13], [1.6, 20.9, 0.55, 0.95, 14, true], [0.8, 21.0, 0.6, 0.85, 15], [0, 21.0, 0.55, 0.85, 16]]) leafMound(m, at(u, o, 31.35), r, h, { looks: copper ? leaves(0x8a5f3c, 0x9a6f46, 0x5f6a38, 0x6f4c32) : leaves(0x42602c, 0x527336, 0x36502a, 0x688a44), many: 1700, size: 0.055, loose: 2, inside: of('render', 0x1d2813), afar: far(0x4a6532, 0x5a6a36), seed });
  for (const [u, o, r, h, seed] of [[4.75, 14.2, 0.75, 0.95, 8], [4.2, 13.2, 0.8, 0.9, 9]]) leafMound(m, at(u, o, 31.0), r, h, { looks: leaves(0x6b5636, 0x7b623d, 0x59482f, 0x6a6a3c), many: 1500, size: 0.05, loose: 2, inside: of('render', 0x372b1b), afar: far(0x6b5838, 0x7a6340), seed });
  forkedPalm(m, S, { at: [7.45, 14], foot: 31.1, fork: [7.0, 14, 33.4], r: 0.12, heads: [[6.75, 14, 34.05, 2.0], [7.7, 14.3, 34.3, 2.1]], afar: 0x52643a });
}
export const PLAINS_HOUSE = { 233562839: built(front, behind, stacks, gateway, yard, shrubs, (m) => grow(m, 'plainshouse')) };

// The two houses at the top of the Town, Bryher: the long stone house with its glazed room and gabled porch towards the sea (OpenStreetMap 232369779), and the big cream one above it, two roofs crossing (232354917).
// Read from P146 (spring, about 2009), P624 (August 2011) and, for the cream house's other gable, P1662 and P354: cameras solved together with the laser survey, corners within 1.5 pixels in the first two. Their fronts look north-east, to the sea.
// Each frame runs along a front from its left end, o out towards the sea; heights are metres over mean sea.
// Judged, for no photograph shows them: both backs (their roofs are the survey's), the cream house's own windows, which the stone one hides, and every door.
import { Frame } from '../parts.js';
import { lichen } from '../recipes.js';
import { built, gloss, hexes, of, outward } from '../kit/basics.js';
import { squareStack } from '../kit/chimneys.js';
import { slatePitch } from '../kit/roofs.js';
import { gabledBlock, gabledCross, GREY_RUBBLE, jambStones, levelBoards, wallFace, wallFlank } from '../kit/walls.js';
import { boxSash, casement } from '../kit/windows.js';

const E = new Frame(-2059.4, -5130.25, 12.9, -3.3), F = new Frame(-2078.2, -5144.55, 10.0, -1.7);
const WHITE = gloss(0xe6e7e3), BLACK = gloss(0x1e2022, 'black'), NAVY = gloss(0x3d4654, 'grey'), TEAL = gloss(0xa9bcc0, 'grey'), CREAM = of('render', 0xe2dece), CREST = of('concrete', 0x8b8272);
const slates = (slate, ridge, all, seed) => ({ slate, growth: [0x85826f, 0x8f8868, 0x7c7a6b, 0x958b66], wide: 0.3, gauge: 0.22, vary: 0.06, grown: lichen({ ridge, all, seed }) }), some = (m, list) => (m.level > 0.5 ? list : []);
const PINK = { ...GREY_RUBBLE, tones: hexes([0xa08a74, 0x8f7b68, 0xb39c82, 0x85756a, 0xa8876c, 0x95887c, 0xbba58a]), look: of('rubble', 0x9b8773), mortar: of('concrete', 0x8f8375) }, BLOCK = of('squared', 0xa4937f);
const two = (u0, u1, y0, y1, more) => casement(u0, u1, y0, y1, { split: [0.5] }, { paint: WHITE, ...more });

// The stone house: small sashes set deep under its eaves, two gabled wings and a low lean-to behind
function stoneHouse(m) {
  const FOOT = 22.6, cover = of('slate', 0x626a70), set = slates([0x5f676e, 0x656d74, 0x59616a, 0x6b7379], 0.12, 0.04, 3), sash = (a, b) => boxSash(a, b, 27.12, 28.06, 1, { paint: WHITE, deep: 0.16 }), up = [[1.7, 2.4], [3.7, 4.35], [7.2, 7.85], [9.5, 10.2], [11.65, 12.3]].map(([a, b]) => sash(a, b)), low = [[9.4, 10.5], [11.5, 12.6]].map(([a, b]) => two(a, b, 24.5, 25.7));
  const wall = (h) => ({ stone: PINK, holes: some(m, h), blocks: m.level > 1 ? jambStones(h, { over: 0.2, high: 0.36 }) : [], block: BLOCK }), plain = (h) => ({ stone: PINK, holes: some(m, h) });
  for (const [u0, u1, down, over, hs, seed] of [[0.5, 5.3, 0.13, [0.07, 0], up.slice(0, 2), 5], [5.3, 13.25, 0, [0.02, 0.07], [...up.slice(2), ...low], 7]])
    gabledBlock(m, E, { u0, u1, ridge: [-2.69, 30.04 - down], front: { o: 0, eave: [0.15, 28.3 - down] }, back: { o: -5.15, eave: [-5.3, 28.3 - down] }, foot: FOOT, cover, slates: set, crest: CREST, over, barge: { look: WHITE, high: 0.14 }, fascia: WHITE, spout: WHITE, seed, walls: { front: wall(hs), back: wall(u0 < 5 ? [] : [two(8.4, 9.3, 26.9, 27.9), two(11, 11.9, 26.9, 27.9)]), ...(u0 < 5 ? { left: { stone: PINK } } : { right: { stone: PINK } }) } });
  for (const [mid, seed] of [[2.05, 11], [6.9, 13]]) gabledCross(m, E, { way: -1, mid, half: 2.35, from: -3.6, to: -8.7, top: 29.7, eave: [2.45, 28.2], foot: FOOT, cover, slates: set, crest: CREST, over: 0.08, barge: { look: WHITE, high: 0.14 }, spout: WHITE, seed, walls: { low: { stone: PINK }, high: { stone: PINK }, end: plain([two(mid - 0.55, mid + 0.55, 26.7, 27.8), two(mid - 0.6, mid + 0.6, 24.4, 25.6)]) } });
  slatePitch(m, E, { u0: 9.25, u1: 13.25, top: [-5.1, 27.7], foot: [-8.2, 26.45], kind: set, grown: set.grown, seed: 15, fascia: WHITE, spout: WHITE }); wallFlank(m, E, 13.2, 1, { o0: -8, o1: -5.1, y0: FOOT, top: [[-8, 26.4], [-5.1, 27.6]], stone: PINK, seed: 17 }); wallFace(m, E.back(0, 0), { u0: -13.2, u1: -9.2, o: 8, y0: FOOT, top: [[-13.2, 26.45], [-9.2, 26.45]], stone: PINK, seed: 18, holes: some(m, [two(-12.4, -11.3, 24.6, 25.7), { u0: -10.6, u1: -9.75, y0: 23.9, y1: 25.95, style: 'door', leaf: 'half', paint: NAVY, frame: WHITE, deep: 0.1 }]) });
  squareStack(m, E, 0.85, -2.69, 0.8, 29.2, 30.35, 0.7, of('concrete', 0x8f8a80), 0); squareStack(m, E, 12.85, -2.69, 0.72, 29.3, 30.72, 0.7, of('rubble', 0x9a7f66), 1);
  // the glazed room, dark blue frames under a pale lean-to roof
  const a = 0.75, b = 5.35, O = 2.55, n = 8, step = (b - a) / n, panes = Array.from({ length: n }, (_, i) => casement(a + i * step + 0.03, a + (i + 1) * step - 0.03, 24.45, 26.1, { split: [] }, { paint: NAVY, frame: 0.05, deep: 0.03 }));
  m.wall(E, { u0: a, u1: b, o: O, y0: FOOT, top: [[a, 26.18], [b, 26.18]], look: NAVY, holes: some(m, panes) }); wallFace(m, E, { u0: a - 0.03, u1: b, o: O + 0.06, y0: FOOT, top: [[a - 0.03, 24.4], [b, 24.4]], stone: PINK, seed: 21 });
  wallFlank(m, E, a, -1, { o0: 0, o1: O, y0: FOOT, top: [[0, 26.82], [O, 26.18]], look: NAVY, holes: some(m, [casement(0.15, 2.4, 24.45, 26.05, { split: [0.34, 0.67] }, { paint: NAVY, frame: 0.06, deep: 0.03 })]) });
  if (m.level > 0.5) m.box(E, a, b, O, O + 0.045, 25.62, 25.68, NAVY, { under: true });
  const P = [[a - 0.12, 0, 26.88], [b, 0, 26.88], [b, O + 0.2, 26.22], [a - 0.12, O + 0.2, 26.22]]; m.flat(E, P, [0, 0.25, 0.97], of('sheet', 0xb4b8b6)); m.flat(E, P.map(([u, o, y]) => [u, o, y - 0.05]), [0, -0.25, -0.97], WHITE); m.box(E, a - 0.13, b, O + 0.16, O + 0.22, 26.06, 26.24, WHITE, { under: true, back: true });
  if (m.level > 1) for (let i = 1; i < n; i++) m.mesh.bar(E.at(a + i * step, 0.02, 26.9), E.at(a + i * step, O + 0.2, 26.24), 0.02, of('sheet', 0x9ba09f), 4);
  // the porch
  gabledCross(m, E, { way: 1, mid: 6.9, half: 1.5, from: 0, to: 2.9, top: 26.8, eave: [1.66, 25.95], foot: FOOT, cover, slates: slates([0x666665, 0x6d6c6a, 0x5f5f5f], 0.2, 0.05, 4), crest: CREST, over: 0.14, barge: { look: WHITE, high: 0.17 }, spout: BLACK, seed: 23, walls: { low: { stone: PINK }, high: { stone: PINK, holes: some(m, [{ u0: 0.9, u1: 1.8, y0: 23.5, y1: 25.5, style: 'door', leaf: 'half', paint: NAVY, frame: WHITE, deep: 0.1 }]) }, end: plain([two(6.35, 7.45, 24.75, 25.8)]) } });
  if (m.level > 1) { m.pipe(E, 0.62, 0.02, FOOT, 28.0, BLACK); m.pipe(E, 13.1, 0.02, FOOT, 28.1, BLACK); }
}

// The cream house: a long wing to the sea with boards up in its gable, and a higher range across its back whose east gable is set in behind deep boards, red timber in its head
function creamHouse(m) {
  const FOOT = 25.6, cover = of('slate', 0x98a09f), set = slates([0x959d9c, 0x9ca4a2, 0x8d9696, 0xa3aaa7], 0.03, 0.01, 6), w = 3.47, half = 2.9, slope = (33.96 - 31.15) / 3.05;
  gabledBlock(m, F, { u0: -0.3, u1: 10.0, ridge: [-3.88, 34.46], front: { o: -0.5, eave: [-0.3, 31.3] }, back: { o: -7.3, eave: [-7.5, 31.25] }, foot: FOOT, cover, slates: set, crest: of('concrete', 0x8f9694), over: [0.1, 0.42], barge: { look: TEAL, high: 0.24 }, spout: BLACK, seed: 31, walls: { front: { look: CREAM, holes: some(m, [two(7.4, 9, 29.6, 31), two(7.4, 9, 26.6, 28)]) }, back: { look: CREAM, holes: some(m, [two(7.2, 8.6, 29.4, 30.7), two(7.2, 8.6, 26.9, 28.2)]) }, left: { look: CREAM, holes: some(m, [two(-4.5, -3.2, 29.6, 30.9)]) }, right: { look: CREAM, holes: some(m, [two(-4.9, -2.9, 27, 28.6)]) } } });
  const { g, s } = outward(F, 10.0, 1), under = (o) => 34.46 - 0.24 - Math.abs(o + 3.88) * 0.885; levelBoards(m, g, { u0: Math.min(-7.3 * s, -0.5 * s), u1: Math.max(-7.3 * s, -0.5 * s), o: 0.06, y0: 30.9, y1: 34.2, top: [-7.3, -3.88, -0.5].map((o) => [s * o, under(o)]).sort((p, q) => p[0] - q[0]), look: of('boards', 0x8f5f45), high: 0.17, seed: 5 });
  gabledCross(m, F, { way: 1, mid: w, half, from: -3.9, to: 0.15, top: 33.96, eave: [3.05, 31.15], foot: FOOT, cover, slates: set, crest: of('concrete', 0x8f9694), over: 0.16, barge: { look: WHITE, high: 0.2 }, spout: BLACK, seed: 33, walls: { low: { look: CREAM }, high: { look: CREAM }, end: { look: CREAM, holes: some(m, [two(2.2, 4.7, 26.6, 28.5), two(2.6, 4.3, 29.7, 31.1)]) } } });
  gabledCross(m, F, { way: -1, mid: w, half, from: -3.9, to: -10.9, top: 33.96, eave: [3.05, 31.15], foot: FOOT, cover, slates: set, crest: of('concrete', 0x8f9694), over: 0.16, barge: { look: WHITE, high: 0.2 }, spout: BLACK, seed: 35, walls: { low: { look: CREAM }, high: { look: CREAM }, end: { look: CREAM, holes: some(m, [two(2.4, 4.5, 29.4, 30.8), two(2.4, 4.5, 26.9, 28.2)]) } } });
  levelBoards(m, F, { u0: w - half, u1: w + half, o: 0.19, y0: 31.3, y1: 33.9, top: [[w - half, 33.96 - half * slope - 0.1], [w, 33.86], [w + half, 33.96 - half * slope - 0.1]], holes: [], look: of('boards', 0xdedcd2), high: 0.17, seed: 7 });
  if (m.level > 1) for (const o of [-3.05, 3.05]) m.skylight(F.across(w, 0, -1), { u0: -1.75, u1: -0.85, mid: 0, ridge: 33.96, o, y: 31.15, from: 0.3, to: 0.72 });
}

export const BRYHER_TOWN_HILL = { 232369779: built(stoneHouse), 232354917: built(creamHouse) };

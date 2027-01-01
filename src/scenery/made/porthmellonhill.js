// Three houses on the slope over Porthmellon, St Mary's: the granite house behind the beach road (OpenStreetMap 233007290) and the white house above it (232699465), both in P457 from the far end of the beach, and the peach house above Leumeah (232961114), whose upper corner is close to in P1524 and P1502. P84 has all three from the air, older and far off.
// Measured from those four together with the laser survey, within 1.5 pixels. In each, u runs along the front from its left end as seen from outside, o outward; heights are above mean sea level. The fronts look north-east over the beach, but the white house's looks north-west.
// Judged, as no photograph shows them: every back; the granite house's ground floor (a few dark patches in P84) and the round dark thing under its eave, made as a dish; the white house's ground floor on its north-west side; the peach house's side to the lane, and its window behind the tree in P84.
import { Frame } from '../parts.js';
import { gutter } from '../kit.js';
import { lichen } from '../recipes.js';
import { built, gloss, hexes, of } from '../kit/basics.js';
import { laidStack } from '../kit/chimneys.js';
import { downpipe, swanPipe, wallDish } from '../kit/fittings.js';
import { boardedLean, hippedRoof, tileSlope, vergeBed } from '../kit/roofs.js';
import { uprightBlinds } from '../kit/windows.js';
import { gabledBlock, laidFlank, laidWall } from '../kit/walls.js';
import { barRail } from '../kit/metal.js';
import { fitted } from '../hewn.js';

const G = new Frame(759.567, -655.764, -0.5688, -0.8224), W = new Frame(751.935, -649.891, -0.8309, 0.5565), P = new Frame(830.22, -574.59, -0.5276, -0.8495);
const UPVC = gloss(0xf1f2f2), WHITE = of('render', 0xe9ebec), BROWN = gloss(0x4d372b, 'brown'), FELT = of('concrete', 0x77756f);
const pane = (u0, u1, y0, y1, split = [], more = {}) => ({ u0, u1, y0, y1, style: { split: split.map((s) => (s - u0) / (u1 - u0)) }, make: 'casement', paint: UPVC, frame: 0.065, deep: 0.1, ajar: false, sill: false, ledge: UPVC, ...more });
const door = (u0, u1, y0, y1, more = {}) => ({ u0, u1, y0, y1, style: 'door', leaf: 'half', paint: UPVC, frame: UPVC, deep: 0.1, sill: false, step: false, ...more });
const solid = (m, f) => (a, b, p, q, y, z, look) => m.box(f, a, b, p, q, y, z, { ...look, whole: true }, { under: true, back: true });

// --- The granite house: an old cottage, a lower-eaved piece added at its left, and a flat-roofed part let into the slope behind
const STONE = { worn: { tones: hexes([0x887f72, 0x8f8678, 0x80776b, 0x968b7b, 0x867c6e, 0x7b7368, 0x8d816e, 0x87837a]), mortar: of('concrete', 0x8c8373), far: of('rubble', 0x837c72), lay: fitted, size: [0.36, 0.21], big: 0.24, small: 0.4, joint: 0.028, pale: 0.2, cell: 0.1 } }, UNSEEN = { worn: { ...STONE.worn, size: [0.56, 0.32], cell: 0.5 } };
const DARK = { slate: [0x4d4f53, 0x54565a, 0x474a4e, 0x5c5d5f], growth: [0x77735f, 0x857d62], wide: 0.3, gauge: 0.22 };
function graniteHouse(m) {
  const f = G, some = m.level > 0.5, fine = m.level > 1, l = (v) => (some ? v : []), box = solid(m, f), R = -2.5, TOP = 12.2, FLAT = 10.64;
  const roof = { cover: of('slate', 0x4d4f53), crest: of('concrete', 0x5c5a56), spout: UPVC, fascia: UPVC, foot: 4.8 }, sashed = { style: { split: [], rails: [0.5] } };
  gabledBlock(m, f, { ...roof, u0: 0, u1: 9.45, ridge: [R, TOP], front: { o: 0, eave: [0.15, 10.34] }, back: { o: -5.0, eave: [-5.06, 10.72] }, over: [0, 0.05], slates: { ...DARK, grown: lichen({ ridge: 0.2, all: 0.06, seed: 3 }) }, seed: 5, walls: {
    front: { ...STONE, holes: l([pane(2.3, 3.0, 9.85, 10.2, [2.6]), pane(4.4, 5.3, 9.35, 10.2, [4.85], sashed), pane(6.85, 7.65, 9.2, 10.2, [], { style: { split: [], rails: [0.34, 0.67] } }), door(3.2, 4.1, 6.15, 8.15, { paint: BROWN }), pane(5.0, 6.1, 7.0, 8.2, [5.55]), pane(7.3, 8.3, 7.0, 8.2, [7.8])]) },
    right: { ...STONE, holes: l([pane(-4.45, -3.85, 8.95, 9.75, [], sashed)]) }, back: UNSEEN, left: UNSEEN } });
  gabledBlock(m, f, { ...roof, u0: -5.09, u1: 0, ridge: [R, TOP - 0.06], front: { o: -0.5, eave: [-0.33, 10.84] }, back: { o: -5.4, eave: [-5.55, 10.3] }, over: [0.06, 0], slates: { ...DARK, grown: lichen({ ridge: 0.25, all: 0.08, seed: 6 }) }, seed: 9, walls: {
    front: { ...STONE, holes: l([pane(-3.2, -2.4, 9.95, 10.5), pane(-1.85, -1.05, 9.95, 10.5), pane(-4.4, -3.6, 6.9, 8.3, [-4.0]), door(-3.25, -2.4, 6.35, 8.35, { paint: UPVC }), pane(-2.05, -1.2, 6.9, 8.3, [-1.62])]) },
    left: { ...UNSEEN, holes: l([pane(-3.4, -2.3, 7.2, 8.3, [-2.85])]) }, back: { ...UNSEEN, holes: l([pane(-3.2, -2.1, 8.9, 9.8, [-2.65])]) }, right: null } });
  // the old gable's head under its mortar, from the stack down to the gutter where the newer roof meets it
  if (fine) vergeBed(m, f, -0.02, [[0.1, 10.42], [R, TOP + 0.04], [-5.0, 10.8]], { w: 0.2, look: of('concrete', 0xa09c92) });
  // the part behind, its flat roof under a white board
  const A = { u0: 0, u1: 9.0, o0: -5.0, o1: -8.5 }, top = FLAT - 0.16;
  laidFlank(m, f, A.u1, 1, { o0: A.o1, o1: A.o0, y0: 5.2, top }, { ...STONE, holes: l([pane(-6.55, -5.75, 9.0, 10.15, [], { ...sashed }), pane(-5.6, -5.15, 6.9, 7.85, [], { paint: BROWN, ledge: BROWN })]) }, 21);
  laidFlank(m, f, A.u0, -1, { o0: A.o1, o1: A.o0, y0: 6, top }, UNSEEN, 23); laidWall(m, f.back(0, A.o1), { u0: -A.u1, u1: -A.u0, y0: 6.6, top: [[-A.u1, top], [-A.u0, top]] }, { ...UNSEEN, holes: l([pane(-7.6, -6.5, 9.0, 10.0, [-7.05]), door(-5.1, -4.25, 8.1, 10.1), pane(-2.9, -1.8, 9.0, 10.0, [-2.35])]) }, 1, 25);
  boardedLean(m, f, { u0: -0.12, u1: 9.14, high: [A.o0 + 0.1, FLAT + 0.02], low: [A.o1 - 0.14, FLAT], felt: FELT });
  // two stacks: one of the house's stone on the far gable, one in cement and old brick where the two roofs meet
  laidStack(m, f, { u0: 8.85, u1: 9.47, o0: -3.25, o1: -2.05, y0: 11.3, y1: 12.9 }, STONE, { look: of('concrete', 0x99907d), high: 0.16, hip: 0.05, over: 0.07 }, [], null, 31);
  laidStack(m, f, { u0: 0.0, u1: 0.68, o0: -2.85, o1: -2.15, y0: 11.4, y1: 12.62 }, { look: of('concrete', 0xaaa79f) }, { look: of('concrete', 0x8f8a80), high: 0.06, over: 0.05 }, [], null, 33);
  box(-0.03, 0.71, -2.88, -2.12, 12.66, 13.1, of('render', 0x8a6547)); box(-0.07, 0.75, -2.92, -2.08, 13.08, 13.16, of('concrete', 0x8f8467)); { const [x, , z] = f.at(0.3, -2.5, 0), clay = of('pantile', 0x7a4636); m.mesh.lathe({ x, z, sides: fine ? 12 : 6, rings: [[0.13, 13.12], [0.11, 13.3], [0.11, 13.55], [0.14, 13.58], [0.14, 13.66], [0.09, 13.66]], ...clay }); }
  if (fine) { wallDish(m, f, -0.3, -0.5, 10.15, gloss(0x2a2c2e, 'black'), 0.26); downpipe(m, f, 9.25, 0, 6.2, 10.2, UPVC); downpipe(m, f, -4.95, -0.5, 6.4, 10.7, UPVC); }
}

// --- The white house: gable to the beach, brown tiles that have gone orange on the side away from the sea, and a flat-roofed room at its left
const TILE = { far: 0x4f4038, tones: [0x54443c, 0x4c3d36, 0x5d4c42, 0x57463e], wide: 0.3, gauge: 0.34, growth: { tones: [0x8a7352, 0x9a7a48], grown: lichen({ ridge: 0.2, all: 0.025, seed: 12 }) } }, GOLDEN = { ...TILE, tones: [0x7d5a3e, 0x8a6240, 0x725039, 0x93693f], growth: { tones: [0x946641, 0x9c6f48, 0x8a5f3f], grown: lichen({ ridge: 0.5, all: 0.35, seed: 14 }) } };
function whiteHouse(m) {
  const f = W, some = m.level > 0.5, fine = m.level > 1, near = m.level > 2, l = (v) => (some ? v : []), box = solid(m, f), L = 7.53, D = -7.14, R = -3.37, TOP = 17.14, look = WHITE, back = [D - 0.3, 15.62];
  gabledBlock(m, f, { u0: 0, u1: L, ridge: [R, TOP], front: { o: 0, eave: [0.3, 15.54] }, back: { o: D, eave: back }, foot: 7.6, over: [0.28, 0.28], cover: of('slate', TILE.far), lay: (k, g, { u0, u1, top, foot, seed }) => tileSlope(k, g, { left: () => u0, right: () => u1, top, foot, kind: foot[0] < R ? GOLDEN : TILE, seed }), crest: of('concrete', 0x94703f), spout: UPVC, fascia: UPVC, barge: { look: UPVC, high: 0.2 }, seed: 61, walls: {
    front: { look, holes: l([pane(0.9, 2.55, 13.85, 15.2, [1.35], { style: { split: [0.28], vent: [0.74, null] } }), pane(4.5, 6.15, 13.85, 15.2, [5.55], { style: { split: [0.64], vent: [null, 0.74] } }), pane(0.9, 2.55, 11.3, 12.6, [1.72]), pane(4.5, 6.15, 11.3, 12.6, [5.32])]) },
    left: { look, holes: l([pane(-2.05, -0.85, 14.85, 15.25, [-1.45]), pane(-6.2, -5.15, 11.95, 12.85, [-5.68]), pane(-2.9, -1.2, 12.3, 12.8, [-2.33, -1.77])]) }, right: { look, holes: l([pane(-2.4, -1.3, 13.9, 15.0, [-1.85]), pane(-5.9, -4.8, 13.9, 15.0, [-5.35]), door(-4.2, -3.3, 10.75, 12.75), pane(-2.4, -1.3, 11.6, 12.7, [-1.85])]) },
    back: { look, holes: l([pane(5.6, 6.9, 13.9, 15.1, [6.25]), pane(0.9, 2.2, 13.9, 15.1, [1.55])]) } } });
  if (!near) { const q = (o) => TOP + 0.045 - ((o - R) * (TOP - back[1])) / (back[0] - R); m.flat(f, [[-0.28, R - 0.05, q(R - 0.05)], [L + 0.28, R - 0.05, q(R - 0.05)], [L + 0.28, back[0], q(back[0])], [-0.28, back[0], q(back[0])]], [0, -(TOP - back[1]), R - back[0]], { ...of('slate', 0x94603a), whole: true }); } // its lichen, where tiles are not laid one by one
  // the room at the left under a pale flat roof that falls away from the house
  const A = { u0: 0.4, u1: 6.3, o0: D, o1: -9.6 }, y = (o) => 13.25 - (A.o0 - o) * 0.1, line = [[A.o1, y(A.o1) - 0.18], [A.o0, y(A.o0) - 0.18]];
  laidFlank(m, f, A.u0, -1, { o0: A.o1, o1: A.o0, y0: 8, top: line }, { look, holes: l([pane(-9.25, -8.5, 11.75, 12.7), pane(-8.1, -7.5, 11.5, 12.7)]) }, 63); laidFlank(m, f, A.u1, 1, { o0: A.o1, o1: A.o0, y0: 9, top: line }, { look }, 65);
  laidWall(m, f.back(0, A.o1), { u0: -A.u1, u1: -A.u0, y0: 8, top: [[-A.u1, y(A.o1) - 0.18], [-A.u0, y(A.o1) - 0.18]] }, { look, holes: l([pane(-5.4, -3.8, 11.6, 12.7, [-4.6]), pane(-2.6, -1.2, 11.6, 12.7, [-1.9])]) }, 1, 67);
  boardedLean(m, f, { u0: A.u0 - 0.15, u1: A.u1 + 0.1, high: [A.o0, y(A.o0)], low: [A.o1 - 0.15, y(A.o1 - 0.15)] });
  box(6.85, 7.45, R - 0.3, R + 0.3, 16.5, 17.5, of('render', 0xa48b62)); box(6.8, 7.5, R - 0.35, R + 0.35, 17.46, 17.54, of('concrete', 0x8d7c5c));
  if (fine) { downpipe(m, f, 0.12, 0, 10.2, 15.35, UPVC); downpipe(m, f, L - 0.1, 0, 10.4, 15.35, UPVC); for (const [a, b, v] of [[0.84, 2.62, 13.85], [4.44, 6.22, 13.85]]) box(a, b, 0, 0.07, v - 0.06, v, UPVC); }
}

// --- The peach house: three floors to the beach, two to the lane, under a hipped roof of brown slates
const PEACH = of('render', 0xf3dcba), SLATE = { slate: [0x5a5552, 0x625d59, 0x524e4b, 0x69645f], growth: [0x6f6b60, 0x7a7566], wide: 0.3, gauge: 0.2 }, GREY = of('concrete', 0x9b968d), PLINTH = of('render', 0x6a5a4a);
function peachHouse(m) {
  const f = P, some = m.level > 0.5, fine = m.level > 1, l = (v) => (some ? v : []), box = solid(m, f), L = 12.08, D = -6.82, HEAD = 16.93, EAVE = 17.0, TOP = 18.65, flat = (a, b) => [[a, HEAD], [b, HEAD]], DECK = 12.15, T = 1.0;
  const big = (u0, u1, y0) => pane(u0, u1, y0, 16.84, [], { frame: 0.045, deep: 0.06, style: { split: [], curtains: false } });
  laidWall(m, f, { u0: 0, u1: L, y0: 9, top: flat(0, L) }, { look: PEACH, holes: l([big(0.45, 2.55, 15.5), big(4.45, 6.55, 15.5), big(8.85, 10.95, 15.5), pane(0.55, 2.65, 13.1, 14.35, [1.6]), ...[4.85, 5.57, 6.29].map((u) => door(u, u + 0.7, DECK + 0.02, 14.35, { leaf: 'glazed' })), pane(9.0, 10.9, 13.1, 14.35, [9.95])]) }, 1, 71);
  laidFlank(m, f, L, 1, { o0: D, o1: 0, y0: 9, top: HEAD }, { look: PEACH, holes: l([big(-2.68, -0.9, 15.5), big(-5.45, -3.65, 15.5)]) }, 73);
  laidFlank(m, f, 0, -1, { o0: D, o1: 0, y0: 9, top: HEAD }, { look: PEACH, holes: l([pane(-4.2, -2.6, 15.5, 16.7, [-3.4]), pane(-4.2, -2.6, 13.1, 14.35, [-3.4])]) }, 75);
  laidWall(m, f.back(0, D), { u0: -L, u1: 0, y0: 10.5, top: flat(-L, 0) }, { look: PEACH, holes: l([pane(-10.9, -9.3, 15.5, 16.7, [-10.1]), pane(-6.7, -5.5, 15.7, 16.7, [-6.1]), pane(-2.8, -1.2, 15.5, 16.7, [-2.0]), pane(-10.9, -9.3, 13.3, 14.5, [-10.1]), door(-6.6, -5.65, 12.45, 14.5), pane(-2.8, -1.2, 13.3, 14.5, [-2.0])]) }, 1, 77);
  for (const [g, list] of [[f, [[0.45, 2.55], [4.45, 6.55], [8.85, 10.95]]], [f.across(L, 0, 1), [[0.9, 2.68], [3.65, 5.45]]]]) for (const [a, b] of list) uprightBlinds(m, g, 0.004, { u0: a + 0.05, u1: b - 0.05, y0: 15.55, y1: 16.79 });
  if (fine) for (const [g, list] of [[f, [1.5, 5.5, 9.9]], [f.across(L, 0, 1), [1.79, 4.55]]]) for (const u of list) m.box(g, u - 0.012, u + 0.012, 0.01, 0.03, 15.54, 16.8, { ...UPVC, whole: true }); // where the sliding panes meet
  hippedRoof(m, f, { u0: 0, u1: L, o0: 0, o1: D, R: [[3.0, D / 2], [L - 3.1, D / 2]], top: TOP, eave: EAVE, over: 0.5, ...SLATE, grown: lichen({ ridge: 0.15, all: 0.06, seed: 21 }), fascia: UPVC, hips: GREY, seed: 79 });
  box(-0.46, L + 0.46, D - 0.46, 0.46, 16.86, 16.9, of('render', 0xd9c29c));
  if (some) for (const [g, a, b] of [[f, 0, L], [f.back(0, D), -L, 0], [f.across(L, 0, 1), 0, -D], [f.across(0, 0, -1), D, 0]]) gutter(m, g, a - 0.5, b + 0.5, 0.5, 17.0, UPVC);
  if (some) { box(L, L + 0.015, D, 0, 11, 12.1, PLINTH); box(L, L + 0.03, -1.62, -1.5, 13.08, 13.4, of('render', 0xd8b883)); }
  // the lowest floor stands forward and carries a terrace with a thin rail
  const a = -0.45, b = 9.25; laidWall(m, f, { u0: a, u1: b, o: T, y0: 8.4, top: [[a, DECK - 0.2], [b, DECK - 0.2]] }, { look: PEACH, holes: l([pane(1.1, 2.7, 10.65, 11.7, [1.9]), door(4.7, 5.5, 9.75, 11.7, { leaf: 'glazed' }), pane(6.15, 7.4, 10.65, 11.7, [6.78])]) }, 1, 81);
  for (const [u, n] of [[a, -1], [b, 1]]) laidFlank(m, f, u, n, { o0: n < 0 ? -0.3 : 0, o1: T, y0: 8.4, top: DECK - 0.2 }, { look: PEACH }, 83); box(a - 0.08, b + 0.08, -0.02, T + 0.1, DECK - 0.22, DECK, of('concrete', 0xc9c0ab)); laidWall(m, f.back(0, -0.3), { u0: 0, u1: -a, y0: 8.4, top: [[0, DECK - 0.2], [-a, DECK - 0.2]] }, { look: PEACH }, 1, 85);
  if (some) barRail(m, f, [[a, -0.25, DECK], [a, T, DECK], [2.4, T, DECK], [4.8, T, DECK], [7.1, T, DECK], [b, T, DECK], [b, 0.02, DECK]], { high: 0.95, look: gloss(0x8f9494, 'grey') });
  if (fine) { swanPipe(m, f.across(L, 0, 1), 0.14, 0, 11.6, 16.86, 0.46, UPVC); swanPipe(m, f, 0.15, 0, DECK, 16.86, 0.46, UPVC); swanPipe(m, f.back(0, D), -0.15, 0, 12.2, 16.86, 0.46, UPVC); }
}
export const PORTHMELLON_HILL = { 233007290: built(graniteHouse), 232699465: built(whiteHouse), 232961114: built(peachHouse) };

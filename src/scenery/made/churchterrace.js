// The granite terrace on Church Street, Hugh Town, that runs on east from Shearwater's narrow neighbour: five houses whose one front bends a little at every join (OpenStreetMap 992433964 with two hipped dormers and a front garden, then 992433963, 992433962, 992433961 and 992433960 straight on the pavement).
// P1140 from the Park and P24 from the air (2018), solved together on windows, pipes and eaves to about a pixel; P365 agrees. Roofs from the laser survey, less the 0.26 m it reads too high here; backs in P22 and P92.
// The map's outlines lie about 0.75 m too far north. Not seen, so judged: 992433963's ground floor (a roof in P24 and shrubs in P1140 hide it), most openings at the back, doors' panels. A blue tarpaulin in a yard (P22) is left out as passing.
// The last house, 992433960: its three sashes upstairs, the window below the right-hand one, the white pipes at both joins, two stacks and the white flat-roofed parts behind are seen (P24, P1140, P22, P92); its door and the other window downstairs are judged, a van and a sign hide them, and so are the openings towards its two courts. The survey has its stacks and back rooms 1.2 to 1.5 m further east than the photographs do against this front: they stand where the photographs have them, in the survey's shapes.
// u runs west along Shearwater's front line from left to right as seen from the street, so every house here lies at u < 0; o out to the street; heights are above mean sea level.
import { ashlar, hippedDormer, pipe, ridge } from '../kit.js';
import { Frame } from '../parts.js';
import { lichen } from '../recipes.js';
import { built, gloss, hexes, of } from '../kit/basics.js';
import { partyStack, pipeStem, plainPot, taperPot, wornStack } from '../kit/chimneys.js';
import { gutterEither } from '../kit/fittings.js';
import { kerbedPavement } from '../kit/ground.js';
import { leafMound } from '../kit/planting.js';
import { flatRoom } from '../kit/porches.js';
import { hippedSlope } from '../kit/roofs.js';
import { backWing, wallFlank, wallRear } from '../kit/walls.js';
import { boxSash, casedTriple, halfDoor, sills } from '../kit/windows.js';
import { GREY_PANELS, copedBank, ironGate, panelFence } from '../kit/yardwalls.js';

const ROW = new Frame(391.84, -510.53, -0.9992, 0.0389), FOOT = 3.6, WALL = 9.08;
const WHITE = gloss(0xeef0ee), BLACK = gloss(0x1c1d1f, 'black'), PALE = gloss(0xc9d6dc, 'white'), GREEN = gloss(0x2f4a3c, 'green'), YELLOW = gloss(0xc9a94a), CREAM = of('render', 0xd9d0b8), WASH = of('render', 0xe4e1d8), TAN = of('coursed', 0x94897a), LIMED = of('render', 0xd8d3c6), CEMENT = of('render', 0x8c8474), OLD = of('concrete', 0x8c8372), SILL = of('slate', 0x55534e), HUNG = of('slate', 0x9a968c), SLATE = of('slate', 0x5f5c56), STEP = of('concrete', 0x97907f), EARTH = of('concrete', 0x5b5142), IRON = gloss(0x3a3d3e, 'black');
const POTDARK = of('pantile', 0x6b4a3c), POTRED = of('pantile', 0x94553d), POTPALE = of('concrete', 0xd2cbb9);
const granite = (tones, far) => ({ tones: hexes(tones), look: of('squared', far), mortar: of('concrete', 0x75695a), high: [0.22, 0.36], long: [0.35, 0.95], joint: 0.007, rag: 0.024, vary: 0.14, swell: 0, fill: true });
const WARM = granite([0x8d8172, 0x978a7a, 0x837869, 0xa19484, 0x8b8074, 0x7b7063, 0x9a8e80], 0x8f8474), DUN = granite([0x8a7d6c, 0x948675, 0x807465, 0x9c8e7c, 0x877b6e, 0x7a6f61], 0x8b7f6e);
const BROWN = { slate: [0x66625c, 0x6e6a64, 0x5e5a55, 0x767168], growth: [0x7e704f, 0x776b51, 0x887852, 0x716852], gauge: 0.2 }, BLUE = { slate: [0x565d65, 0x5f666e, 0x4f565e, 0x6a7178], growth: [0x7d7a68, 0x74735f, 0x86806a, 0x6c6c60], gauge: 0.22, wide: 0.3 };
const upper = (...at) => at.map((c) => boxSash(c - 0.46, c + 0.46, 7.45, 8.78, 3, { paint: WHITE })), low = (u0, u1, y0, y1, n = 2) => boxSash(u0, u1, y0, y1, n, { paint: WHITE }), door = (u0, u1, y0, y1, leaf, paint) => ({ u0, u1, y0, y1, style: 'door', leaf, paint, frame: WHITE, deep: 0.1, step: false, sill: false }), back = (u, y0 = 7.0, y1 = 8.1, w = 0.9) => boxSash(u - w / 2, u + w / 2, y0, y1, 2, { paint: WHITE, deep: 0.08 });

// a, b: the joins with the next houses on ROW's u, and how far out the front stands there; ridge: [o, y] behind the front; fall: of the front slope; tail: the back of the roof in stretches [u0, u1, [o, y] of the eave], with what wall stands under each and its openings.
const HOUSES = {
  992433964: { a: [-9.11, 0.31], b: [0, 0], ridge: [-3.53, 11.35], fall: 0.6, stone: WARM, slates: BROWN, gold: [0.55, 0.1], spout: BLACK, seed: 3, up: upper(-5.91, -3.84, -1.85), low: [], door: door(-4.26, -3.4, 4.5, 6.56, 'twin', PALE),
    tail: [[-9.11, 0, [-7.4, 8.91], WASH, [back(-7.6, 7.3, 8.3)]]] },
  992433963: { a: [-18.72, 0.52], b: [-9.11, 0.31], ridge: [-2.6, 10.8], fall: 0.607, stone: WARM, slates: BLUE, gold: [0.1, 0.04], spout: BLACK, seed: 17, up: upper(-15.43, -12.96, -10.47), low: [low(-15.95, -14.95, 4.9, 6.62), low(-10.95, -9.97, 4.9, 6.62)], door: door(-13.4, -12.54, 4.46, 6.68, 'panel', WHITE),
    tail: [[-18.72, -13.5, [-5.2, 9.2], TAN, [back(-14.6, 7.6, 8.6)]], [-13.5, -9.11, [-7.9, 7.5], TAN, [back(-12.9, 5.0, 6.3)]]] },
  992433962: { a: [-27.91, 1.01], b: [-18.72, 0.52], ridge: [-2.25, 10.6], fall: 0.6, stone: DUN, slates: BROWN, gold: [0.3, 0.1], spout: BLACK, seed: 31, up: upper(-25.49, -23.05, -20.51), low: [low(-26.0, -25.0, 4.87, 6.6), low(-21.46, -20.46, 4.87, 6.68)], door: door(-23.74, -22.88, 4.53, 6.76, 'panel', YELLOW),
    tail: [[-27.91, -25.3, [-7.9, 7.75], WASH, [back(-26.6, 5.1, 6.4)]], [-25.3, -18.72, [-5.2, 9.1], TAN, [back(-19.5, 7.5, 8.5, 0.7)]]] },
  992433961: { a: [-38.31, 1.42], b: [-27.91, 1.01], ridge: [-2.4, 10.6], fall: 0.56, stone: DUN, slates: BROWN, gold: [0.35, 0.12], spout: WHITE, seed: 47, up: upper(-35.18, -32.5, -29.93), low: [low(-35.95, -34.8, 5.1, 6.6), { ...low(-30.78, -29.1, 4.82, 6.64), make: 'casement', style: { split: [0.5] }, frame: 0.1 }], door: door(-32.95, -32.1, 4.6, 6.62, 'half', GREEN),
    tail: [[-38.31, -27.91, [-4.7, 9.28], TAN, []]] },
  992433960: { a: [-48.77, 1.87], b: [-38.31, 1.42], ridge: [-2.4, 10.62], fall: 0.56, stone: DUN, slates: BROWN, gold: [0.35, 0.12], spout: WHITE, stem: 0.38, seed: 71, up: upper(-45.33, -43.05, -40.47), low: [low(-45.85, -44.8, 5.05, 6.62), low(-41.0, -39.95, 5.0, 6.62)], door: door(-43.5, -42.62, 4.66, 6.74, 'panel', WHITE),
    tail: [[-48.77, -38.31, [-4.6, 9.3], TAN, []]] },
};
for (const h of Object.values(HOUSES)) { // each house its own frame along its own stretch of front, keeping ROW's u
  const P = ROW.at(h.a[0], h.a[1], 0), Q = ROW.at(h.b[0], h.b[1], 0), l = Math.hypot(Q[0] - P[0], Q[2] - P[2]), t = [(Q[0] - P[0]) / l, (Q[2] - P[2]) / l]; h.f = new Frame(Q[0] - t[0] * h.b[0], Q[2] - t[1] * h.b[0], ...t); h.u = [h.a[0], h.b[0]];
}
const fallen = (h, o) => h.ridge[1] - h.fall * (o - h.ridge[0]), backOf = (h, e) => (o) => h.ridge[1] + ((e[1] - h.ridge[1]) * (o - h.ridge[0])) / (e[0] - h.ridge[0]);

// Front wall, both slopes of the roof, party walls, the walls behind, gutters and the pipe at the join.
function shell(m, h, soft = true) {
  const { f, u: [a, b], ridge: [R, Y] } = h, fine = m.level > 1, holes = [...h.up, ...h.low, h.door], wall = { u0: a, u1: b, y0: FOOT, top: [[a, WALL], [b, WALL]], holes };
  if (m.level < 1) { m.wall(f, { ...wall, look: h.stone.look, holes: [] }); for (const w of holes) m.window(f, 0.02, w); } else if (fine) ashlar(m, f, wall, { ...h.stone, seed: h.seed }); else m.wall(f, { ...wall, look: h.stone.look }); sills(m, f, [...h.up, ...h.low], SILL);
  const grown = lichen({ ridge: h.gold[0], all: h.gold[1], left: 0.3, right: 0.3, long: b - a, seed: h.seed }), eave = [0.2, fallen(h, 0.2)]; hippedSlope(m, f, a, b, h.ridge, eave, { ...h.slates, grown, seed: h.seed + 1 }); if (fine) ridge(m, f, a, b, R, Y + 0.08, 0.62, OLD);
  if (m.level > 0.5) m.box(f, a, b, 0, 0.1, WALL - 0.07, eave[1] - 0.02, h.spout === WHITE ? WHITE : BLACK, { under: true }); else m.box(f, a, b, 0, 0.2, WALL - 0.22, eave[1], BLACK, { under: true }); gutterEither(m, f, a, b, 0.1, eave[1] - 0.03, h.spout);
  for (const [i, [u0, u1, e, look, wins]] of h.tail.entries()) {
    const at = backOf(h, e), lip = e[0] - 0.14; hippedSlope(m, f, u0, u1, h.ridge, [lip, at(lip)], { ...h.slates, grown, seed: h.seed + 5 + i }); wallRear(m, f, { u0, u1, o: e[0], y0: FOOT, top: [[u0, e[1] - 0.04], [u1, e[1] - 0.04]], look, holes: m.level < 1 ? [] : wins }); if (soft) m.box(f, u0, u1, lip + 0.02, e[0], at(lip) - 0.16, at(lip) - 0.01, h.spout, { under: true, back: true }); gutterEither(m, f, u0, u1, lip + 0.02, at(lip) - 0.04, h.spout, -1);
    for (const [u, w] of [[u0, -1], [u1, 1]]) wallFlank(m, f, u, w, { o0: e[0], o1: u === a || u === b ? 0 : R, y0: FOOT, top: u === a || u === b ? [[e[0], e[1] - 0.05], [R, Y - 0.06], [0, fallen(h, 0) - 0.06]] : [[e[0], e[1] - 0.05], [R, Y - 0.06]], look });
  }
  if (fine) m.box(f, h.door.u0 - 0.06, h.door.u1 + 0.06, 0, 0.16, FOOT, h.door.y0, STEP, { under: true });
  const u = a + (h.stem ?? 0.09); if (m.level > 2) pipe(m, f, u, 0, 4.4, WALL, h.spout, 0.13); else if (fine) m.pipe(f, u, 0.05, 4.4, WALL, h.spout);
}
const lights = (m, h, e, us, from, to) => { if (m.level > 0.5) for (const u of us) m.skylight(h.f.back(0, 0), { u0: -u - 0.35, u1: -u + 0.35, mid: -h.ridge[0], ridge: h.ridge[1], o: -e[0], y: e[1], from, to }); };
const plain = (u, y0, y1, w = 1.0) => ({ u0: -u - w / 2, u1: -u + w / 2, y0, y1, style: { split: [0.5] }, make: 'casement', paint: WHITE, frame: 0.07, deep: 0.08, ajar: false, sill: false }); // for a wall behind, in its own u

function gardenHouse(m) { // 992433964
  const h = HOUSES[992433964], f = h.f, near = m.level > 2, fine = m.level > 1, e = h.tail[0][2]; shell(m, h);
  casedTriple(m, f, -6.86, -4.98, { y0: 4.82, y1: 6.72, look: WHITE }); casedTriple(m, f, -2.85, -0.9, { y0: 4.82, y1: 6.72, look: WHITE });
  const hip = { look: WHITE, cheeks: HUNG, cover: SLATE, make: 'sash', rise: 0.36 }; for (const c of [-5.9, -2.15]) hippedDormer(m, f, -0.5, { ...hip, a0: c - 0.54, a1: c + 0.54, u0: c - 0.54, u1: c + 0.54, y0: 9.49, step: 9.6, eave: 10.87, glass: [c - 0.4, c + 0.4, 9.66, 10.77], roof: (o) => (o < h.ridge[0] ? 99 : fallen(h, o)), style: { split: [], grid: [3, 4] } });
  const at = backOf(h, e), c = 4.9, o = -6.7; hippedDormer(m, f.back(0, 0), -o, { ...hip, a0: c - 0.6, a1: c + 0.6, u0: c - 0.6, u1: c + 0.6, y0: at(o) - 0.05, step: at(o) + 0.1, eave: 10.55, glass: [c - 0.42, c + 0.42, at(o) + 0.16, 10.44], roof: (p) => (p < -h.ridge[0] ? 99 : at(-p)), style: { split: [], grid: [2, 2] } }); lights(m, h, e, [-1.9, -6.5], 0.14, 0.36);
  flatRoom(m, f, -6, -0.05, 7.3, 16, FOOT, 9.15, WASH, [plain(-1.5, 7.2, 8.3), plain(-4.4, 7.2, 8.3), plain(-1.5, 4.9, 6.1), halfDoor(3.6, 4.5, 4.35, 6.4, WHITE)]); flatRoom(m, f, -9.05, -6, 7.3, 15, FOOT, 6.8, WASH, [plain(-7.5, 4.9, 6.0)]);
  // the broad stack on the wall it shares with the next house, two dark pots on it and a tall pipe beside them
  wornStack(m, f, [-8.95, -7.8, -4.45, -2.95, 10.2, 12.25], { look: CEMENT }); for (const y of [-4.1, -3.55]) plainPot(m, f, -8.58, y, 12.25, { high: 0.42, look: POTDARK }); taperPot(m, f, -8.0, -3.2, 12.25, 0.62, 0.1, POTPALE);
  if (near) pipe(m, f, -0.2, 0, 4.4, WALL, BLACK, 0.13); else if (fine) m.pipe(f, -0.2, 0.05, 4.4, WALL, BLACK);
  // the garden behind its low wall: a path, panels of grey boards on the coping, shrubs
  const y = 4.38, g = [-1.75, -0.85], W = -8.9; if (m.level > 0.5) { m.flat(ROW, [[-9.1, 0, y], [0, 0, y], [0, 3.15, y - 0.03], [-9.1, 3.15, y - 0.03]], [0, 0, 1], EARTH); m.flat(ROW, [[-4.3, 0.1, y + 0.02], [-3.2, 0.1, y + 0.02], [-3.2, 1.2, y + 0.02], [-4.3, 1.2, y + 0.02]], [0, 0, 1], STEP); m.flat(ROW, [[-4.3, 1.2, y + 0.02], [-3.2, 1.2, y + 0.02], [g[1], 3.4, y - 0.02], [g[0], 3.4, y - 0.02]], [0, 0, 1], STEP); }
  for (const [a, b] of [[W, g[0]], [g[1], 0]]) { copedBank(m, ROW, a, b, { top: 4.8, foot: 4.3, tones: WARM.tones }); panelFence(m, ROW, [[a + 0.05, 3.24], [b - 0.05, 3.24]], 4.77, { high: 0.62, tones: GREY_PANELS }); } ironGate(m, ROW, g[0] + 0.03, g[1] - 0.03, { y0: 4.36, y1: 5.35, look: IRON });
  wallFlank(m, ROW, W, -1, { o0: 0.3, o1: 3.36, y0: FOOT, top: 4.8, look: WARM.look }); wallFlank(m, ROW, W + 0.28, 1, { o0: 0.3, o1: 3.1, y0: FOOT, top: 4.8, look: WARM.look }); m.flat(ROW, [[W, 0.3, 4.8], [W + 0.28, 0.3, 4.8], [W + 0.28, 3.1, 4.8], [W, 3.1, 4.8]], [0, 0, 1], OLD);
  const bush = (u, v, r, high, looks, seed, more) => { const [x, , z] = ROW.at(u, v, 0); leafMound(m, [x, z, y - 0.05], r, high, { looks: looks.map((k) => gloss(k, 'green')), many: 1500, thick: m.level > 2 ? 1 : 0.65, size: 0.065, seed, afar: [of('leaves', looks[0])], ...more }); };
  bush(-5.9, 2.0, 1.05, 2.95, [0x4c6a2c, 0x5b7834, 0x3e5a26, 0x6f8a3c], 2); bush(-4.75, 2.35, 0.8, 2.5, [0x7a6a3a, 0x6c7a38, 0x8a6f3c, 0x556c30], 5); bush(-7.7, 1.9, 0.95, 1.3, [0x35492a, 0x2c3f23, 0x425a33], 9); bush(-2.75, 2.3, 0.75, 2.2, [0x4f6c30, 0x86903e, 0x5d7a36, 0x6f6034], 7); bush(-0.4, 2.0, 0.6, 1.7, [0x47632b, 0x5c7435, 0x39522a], 12);
}

function blueHouse(m) { // 992433963
  const h = HOUSES[992433963], f = h.f; shell(m, h);
  flatRoom(m, f, -18.68, -15.6, 5.15, 9.6, FOOT, 7.15, WASH, [plain(-17.1, 5.0, 6.2)]); flatRoom(m, f, -12.3, -9.3, 7.85, 17, FOOT, 6.3, WASH, [plain(-10.8, 4.9, 5.8)], [halfDoor(-12, -11.1, 4.3, 6.1, WHITE), { ...plain(0, 4.9, 5.8), u0: -15.5, u1: -14.3 }]);
  wornStack(m, f, [-18.4, -17.75, -2.95, -1.9, 9.8, 11.72], { look: CEMENT }); pipeStem(m, f, -14.85, -0.9, 9.6, 10.05, 0.05, WHITE);
}

function wingHouse(m) { // 992433962
  const h = HOUSES[992433962], f = h.f; shell(m, h);
  backWing(m, f, { mid: -22.7, half: 2.5, top: 10.58, eave: 9.15, o0: -13.4, o1: h.ridge[0] - 0.02, look: CREAM, slates: BROWN, foot: FOOT, seed: 63, end: m.level < 1 ? [] : [{ ...plain(22.7, 6.9, 8.0, 2.6), style: { split: [0.25, 0.5, 0.75] } }, back(-22.7, 4.9, 6.1, 1.4)], side: m.level < 1 ? [] : [{ ...back(0, 7.2, 8.2), u0: -9.6, u1: -8.7 }], other: m.level < 1 ? [] : [{ ...back(0, 7.2, 8.2), u0: -11.4, u1: -10.5 }] });
  wornStack(m, f, [-27.85, -27.15, -3.4, -2.05, 9.8, 12.0], { look: CEMENT }); for (const o of [-3.15, -2.3]) plainPot(m, f, -27.5, o, 12.0, { high: 0.36, look: POTRED }); pipeStem(m, f, -24.3, -0.7, 9.5, 9.98, 0.055, WHITE);
}

// A second roof behind the first, from a to b, a lead valley between: V, R, E: the valley, its ridge and its eave, each [o, y].
function secondRoof(m, h, { a, b, over = 0, V, R, E, seed, holes = [] }) {
  const f = h.f, fine = m.level > 1, grown = lichen({ ridge: 0.35, all: 0.12, long: b - a, seed }); hippedSlope(m, f, a, b + over, R, V, { ...BROWN, grown, seed: seed + 2 }); hippedSlope(m, f, a, b + over, R, [E[0] - 0.14, E[1] - 0.07], { ...BROWN, grown, seed: seed + 4 }); if (fine) ridge(m, f, a, b + over, R[0], R[1] + 0.08, 0.55, OLD); if (m.level > 0.5) m.box(f, a, b, V[0] - 0.1, V[0] + 0.1, V[1] - 0.05, V[1] + 0.03, of('render', 0x74787a));
  for (const [u, w] of [[b, 1], [a, -1]]) wallFlank(m, f, u, w, { o0: E[0], o1: V[0], y0: FOOT, top: [[E[0], E[1] - 0.05], [R[0], R[1] - 0.06], [V[0], V[1] - 0.05]], look: WASH });
  wallRear(m, f, { u0: a, u1: b, o: E[0], y0: FOOT, top: [[a, E[1] - 0.04], [b, E[1] - 0.04]], look: WASH, holes: m.level < 1 ? [] : holes }); gutterEither(m, f, a, b, E[0] - 0.12, E[1] - 0.1, WHITE, -1); if (m.level > 0.5) m.box(f, a, b, E[0] - 0.12, E[0], E[1] - 0.2, E[1] - 0.07, WHITE, { under: true, back: true });
}

function doubleHouse(m) { // 992433961
  const h = HOUSES[992433961], f = h.f, a = -38.31, R = [-6.8, 10.45], E = [-9.3, 9.2]; shell(m, h);
  secondRoof(m, h, { a, b: -29.7, over: 0.12, V: [-4.7, 9.28], R, E, seed: 51, holes: [back(-30.95, 7.25, 7.95), back(-33.3, 7.25, 7.95, 0.6), back(-36.2, 7.25, 7.95, 0.6)] });
  if (m.level > 0.5) m.skylight(f.back(0, 0), { u0: 30.1, u1: 32.2, mid: -R[0], ridge: R[1], o: -E[0], y: E[1], from: 0.12, to: 0.5, bar: true });
  flatRoom(m, f, a, -30, 9.2, 12.5, FOOT, 7.0, WASH, [plain(-36.3, 5.0, 6.2, 1.4), plain(-32.0, 5.0, 6.2, 1.4), halfDoor(33.7, 34.6, 4.5, 6.5, WHITE)]);
  wornStack(m, f, [-37.6, -36.95, -4.0, -3.0, 9.3, 11.55], { look: CEMENT }); partyStack(m, f, -38.0, [-7.1, -5.9], 10.4, 11.3, CEMENT, { pots: 0 }); taperPot(m, f, -30.2, -3.2, 10.2, 1.3, 0.11, POTPALE);
  if (m.level > 2) pipe(m, f, -28.0, 0, 4.4, WALL, BLACK, 0.13);
}

function courtHouse(m) { // 992433960: two roofs as next door, then white flat-roofed rooms round two small courts
  const h = HOUSES[992433960], f = h.f, [a, b] = h.u, at = (u) => a + u, top = 9.36, glass = (u, w, y0, y1, n) => ({ ...plain(at(u), y0, y1, w), style: { split: Array.from({ length: n - 1 }, (_, i) => (i + 1) / n) } }); shell(m, h);
  secondRoof(m, h, { a, b, V: [-4.6, 9.3], R: [-6.5, 10.42], E: [-8.9, 9.24], seed: 81, holes: [back(at(1.5), 7.2, 8.2)] });
  flatRoom(m, f, at(4.1), at(7.9), 8.85, 15.65, FOOT, top, WASH, [glass(6.0, 3.0, 7.1, 8.7, 4), halfDoor(-at(7.4), -at(6.5), 4.85, 6.85, WHITE), glass(5.3, 1.1, 5.4, 6.5, 2)]);
  flatRoom(m, f, at(1.6), at(4.12), 12.4, 18.4, FOOT, top + 0.02, WASH); flatRoom(m, f, at(7.88), at(10.4), 10.7, 17.3, FOOT, top + 0.02, WASH, [glass(9.1, 1.0, 7.3, 8.4, 2), glass(9.1, 1.0, 5.3, 6.5, 2)]); flatRoom(m, f, at(7.88), at(10.3), 8.85, 10.7, FOOT, 7.3, WASH);
  for (const [u0, u1, o, y] of [[1.6, 4.1, -12.4, FOOT], [7.9, 10.4, -10.7, 7.2]]) m.wall(f, { u0: at(u0), u1: at(u1), o, y0: y, top: [[at(u0), top], [at(u1), top]], look: WASH, holes: [] }); // the two walls that look back into the courts
  // a broad white stack on the front ridge by the east join, a tall narrow one on the ridge behind it, two small vents
  wornStack(m, f, [at(0.95), at(1.75), -2.85, -1.95, 9.9, 11.72], { look: LIMED }); wornStack(m, f, [at(1.2), at(1.65), -6.75, -6.25, 9.9, 11.95], { look: LIMED }); for (const u of [6.15, 7.2]) pipeStem(m, f, at(u), -0.95, 9.5, 10.05, 0.07, WHITE);
}

// The pavement: from the garden wall before the first house, then from the walls themselves; concrete behind worn granite kerbs and a yellow line, rising to the east.
const high = (u) => 4.24 - 0.0073 * u, KERB = [[0, 5.45], [-9.11, 5.1], [-18.72, 4.9], [-27.91, 4.75], [-38.31, 4.6], [-48.77, 4.5]], FLAGS = of('concrete', 0xa39c8e);
const between = (line, u) => { for (let i = 1; i < line.length; i++) if (u >= line[i][0] - 1e-6) { const [p, a] = line[i - 1], [q, b] = line[i]; return a + ((b - a) * (u - p)) / (q - p); } return line.at(-1)[1]; };
function pave(m, h) {
  const [a, b] = h.u, n = Math.round((b - a) / 1.9), us = Array.from({ length: n + 1 }, (_, i) => a + ((b - a) * i) / n), wall = (u) => (b === 0 ? 3.3 : h.a[1] + ((h.b[1] - h.a[1]) * (u - a)) / (b - a) - 0.02);
  kerbedPavement(m, ROW, us.map((u) => [u, wall(u), high(u)]), us.map((u) => [u, between(KERB, u), high(u) - 0.05]), { look: FLAGS, stone: of('concrete', 0x8f8b81), wide: 0.15, drop: 0.09, line: 0.22 });
}
export const CHURCH_TERRACE = Object.fromEntries([[992433964, gardenHouse], [992433963, blueHouse], [992433962, wingHouse], [992433961, doubleHouse], [992433960, courtHouse]].map(([id, draw]) => [id, built((m) => { draw(m); pave(m, HOUSES[id]); })]));

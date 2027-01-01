// The white house at the top of the lane under Buzza Hill, Hugh Town (OpenStreetMap 232911342), and the small store with a red tiled roof below it (233013903).
// P102 (from across the harbour) shows the front, the south gable and the store's door end, P446 and P1151 the roof and gable over other roofs, P1186 (about 2024) and the older P1360 the store's long side behind Monaveen; P84 and P79 from the air the roofs.
// The house was solved from P102, P446 and P1151 together with the laser survey, within 0.7 pixels; the store stands on P102's camera and the survey.
// Not in any photograph, so judged: the back of the house and its openings, the north gable's finish close to, the terrace's steps, the store's back and far gable, what its long side is made of, and the rooms. The map calls the store a shed with a roof of sheets, as P1360 has it: since then it has red tiles.
// M: u runs along the house's front from north to south, o out towards the town. G: u runs along the store from its back to its door, o out to Monaveen. Heights are metres above mean sea level.
import { Frame, lin } from '../parts.js';
import { built, gloss, of, outward } from '../kit/basics.js';
import { coursedStack, plainPot } from '../kit/chimneys.js';
import { downpipe } from '../kit/fittings.js';
import { leafMound } from '../kit/planting.js';
import { laidUpBoat } from '../kit/quayside.js';
import { edgedFelt, lappedTiles, tileSlope } from '../kit/roofs.js';
import { gabledBlock, laidWall, levelBoards } from '../kit/walls.js';
import { casement, panelGarage } from '../kit/windows.js';

const M = new Frame(548.55, -413.74, -0.5872, 0.8095), G = new Frame(539.55, -418.26, -0.527, 0.85);
const WALL = of('render', 0xefeff0), GREY = of('render', 0xb9b6ae), WHITE = gloss(0xf2f3f3), TILES = of('slate', 0x50483f), CREST = of('concrete', 0x7a6040), EDGE = gloss(0x918f8d, 'grey'), FELT = of('concrete', 0xb5b3ac), DARK = gloss(0x35373a, 'black'), SILL = of('render', 0xe2e2e0), CREAM = of('render', 0xe3ddc8), PALE = gloss(0xd3d2cc), CLOTH = of('render', 0xeceae4), SLAB = of('concrete', 0x9d988c);
const RIDGE = [-7.32, 17.59], FRONT = -3.4, BACK = -11.1, N = -3.36, S = 7.61, FOOT = 8.2, FLOOR = 9.6;
const A = 0, B = 7.3, OUT = -0.9, UNDER = 11.95, LOW = -1.25, A2 = 0.4, HEAD = 13.93, LID = 14.28;
const win = (u0, u1, y0, y1, seed, more) => casement(u0, u1, y0, y1, { split: [0.5], vent: [0, 0] }, { ledge: SILL, frame: 0.07, seed, ajar: false, ...more });
const CURTAINED = { u0: 6.13, u1: 7.2, y0: FLOOR, y1: 11.5, style: null, deep: 0.16, sill: false }; // the glazed doors
const ONE = { split: [], vent: [] };
// A slope of flat brown tiles, gone orange with lichen along the ridge; from further off in courses of two tones, or in three bands.
const tiled = (m, f, { u0, u1, top: [p, y], foot: [q, z] }) => {
  const s = Math.sign(q - p), out = [0, (s * (y - z)) / Math.abs(q - p), 1], at = (k, h = 0) => [p + (q - p) * k, y + (z - y) * k + h];
  if (m.level > 2) { lappedTiles(m, f, (u, k, h) => [u, ...at(k, h)], { out, down: [0, s, 0], u0, u1, courses: 16, hex: 0x5f564c, edge: 0x352f2a, side: 0, crown: 0.2, grow: 0.6, gold: [0x7a5c36, 0x866139, 0x6c553b, 0x75644a] }); return; }
  const n = 16, rows = m.level > 1 ? Array.from({ length: n }, (_, i) => [i / n, (i + 1) / n, i < 2 ? [0x7d5c30, 0x6f5433][i] : i < 4 ? [0x5d4c38, 0x665440][i % 2] : [0x494139, 0x564d43][i % 2]]) : [[0, 0.1, 0x7a5a30], [0.1, 0.24, 0x63503a], [0.24, 1, 0x50483f]];
  for (const [a, b, hex] of rows) m.flat(f, [[u0, ...at(a)], [u1, ...at(a)], [u1, ...at(b)], [u0, ...at(b)]], out, { ...of('slate', hex), whole: true });
};

function house(m) {
  const fine = m.level > 1, some = m.level > 0.5, list = (l) => (some ? l : []);
  gabledBlock(m, M, { u0: N, u1: S, ridge: RIDGE, front: { o: FRONT, eave: [-3.17, 14.4] }, back: { o: BACK, eave: [-11.35, 14.36] }, foot: FOOT, over: [0.05, 0.05], cover: TILES, lay: tiled, crest: CREST, spout: WHITE, seed: 3,
    walls: { front: { look: WALL }, left: { look: GREY },
      back: { look: WALL, holes: list([win(-2.3, -1.2, 12.9, 13.85, 31), { u0: 0.4, u1: 1.3, y0: 11.95, y1: 13.95, style: 'door', leaf: 'half', paint: WHITE, frame: WHITE, deep: 0.1, sill: false, step: false }, win(2.4, 3.6, 12.95, 13.85, 32), win(5.2, 6.4, 13.05, 13.85, 33)]) },
      right: { look: WALL, holes: list([win(-7.8, -6.8, 15.78, 16.92, 11, { style: ONE, frame: 0.05 }), win(-5.9, -4.48, 13.05, 14.06, 12, { style: ONE }), win(-9.74, -8.55, 13.3, 14.2, 13, { style: ONE })]) } } });
  if (m.level <= 2) for (const foot of [[-3.17, 14.44], [-11.35, 14.4]]) tiled(m, M, { u0: N - 0.05, u1: S + 0.05, top: [RIDGE[0], RIDGE[1] + 0.04], foot }); // gabledBlock lays them only close to
  m.box(M, S, S + 0.05, -6.32, -5.93, 13.05, 14.06, PALE, { under: true, back: true }); // a pale leaf beside the gable's window
  if (some) for (const [u0, u1] of [[-2.5, -0.95], [1.7, 2.6], [4.85, 6.0]]) m.skylight(M, { u0, u1, mid: RIDGE[0], ridge: RIDGE[1], o: -3.17, y: 14.4, from: 0.235, to: 0.42, sash: of('render', 0x3a3d40) });
  coursedStack(m, M, 3.9, 4.9, -8.3, -7.5, 16.6, 18.62, [], { band: 0, seed: 7, how: { tones: [0x93876f, 0x847967, 0x9d937d, 0x787061].map(lin), look: of('rubble', 0x95876e), mortar: of('concrete', 0x8c8371), rag: 0.04, joint: 0.012, swell: 0.02, vary: 0.2 } });
  for (const u of [4.18, 4.62]) plainPot(m, M, u, -7.9, 18.58, { high: 0.3, look: of('render', 0xcfc8b6) });

  // the flat-roofed block along the front: the upper floor stands out over the lower one
  const side = (u, way, o0, o1, y0, y1, holes = []) => { const { g, s } = outward(M, u, way), q = [s * o0, s * o1].sort((a, b) => a - b); laidWall(m, g, { u0: q[0], u1: q[1], y0, top: [[q[0], y1], [q[1], y1]] }, { look: WALL, holes: list(holes) }, s, 5 + u); };
  const lights = (u0, u1, seed) => win(u0, u1, 12.64, 13.52, seed);
  laidWall(m, M, { u0: A, u1: B, o: OUT, y0: UNDER, top: [[A, HEAD], [B, HEAD]] }, { look: WALL, holes: list([lights(2.4, 4.39, 21), lights(4.75, 6.77, 22)]) });
  side(A, -1, FRONT, OUT, UNDER, HEAD); side(B, 1, FRONT, OUT, FOOT, HEAD, [casement(-2.8, -0.97, 12.68, 13.8, { split: [0.5], vent: [0.28, 0.28] }, { ledge: SILL, frame: 0.07, seed: 23 }), win(-3.1, -1.5, 10.5, 11.55, 24, { deep: 0.14 })]);
  m.box(M, A - 0.05, B + 0.05, FRONT, OUT + 0.06, HEAD, LID - 0.02, EDGE, { under: true }); if (some) edgedFelt(m, M, { u0: A, u1: B, o0: FRONT, o1: OUT, y: LID, look: FELT, edge: EDGE, sides: [true, false, true, true] }); else m.flat(M, [[A, FRONT, LID], [B, FRONT, LID], [B, OUT, LID], [A, OUT, LID]], [0, 0, 1], FELT);
  m.flat(M, [[A, FRONT, UNDER], [B, FRONT, UNDER], [B, OUT, UNDER], [A, OUT, UNDER]], [0, 0, -1], WALL);
  laidWall(m, M, { u0: A2, u1: B, o: LOW, y0: FOOT, top: [[A2, UNDER], [B, UNDER]] }, { look: WALL, holes: list([{ u0: 1.0, u1: 1.85, y0: FLOOR, y1: 11.52, style: 'door', leaf: 'half', paint: DARK, frame: WHITE, deep: 0.12, sill: false, step: false }, casement(4.46, 6.0, 10.3, 11.5, { split: [0.5], vent: [0.4, 0.4] }, { ledge: SILL, frame: 0.06, paint: gloss(0xc9cacb), seed: 25 }), CURTAINED]) });
  side(A2, -1, FRONT, LOW, FOOT, UNDER);
  // the glazed doors: white curtains drawn, but for a gap in the middle
  if (some) { const { u0, u1, y0, y1 } = CURTAINED, mid = (u0 + u1) / 2, box = (a, b, p, q, y, z, look) => m.box(M, a, b, LOW - p, LOW - q, y, z, look); m.flat(M, [[u0, LOW - 0.16, y0], [u1, LOW - 0.16, y0], [u1, LOW - 0.16, y1], [u0, LOW - 0.16, y1]], [0, 1, 0], DARK); for (const [a, b] of [[u0 + 0.06, mid - 0.1], [mid + 0.1, u1 - 0.06]]) if (fine) for (let i = 0, n = 6, w = (b - a) / n; i < n; i++) box(a + i * w, a + (i + 1) * w, 0.16, 0.13 + 0.015 * (i % 2), y0 + 0.1, y1 - 0.05, CLOTH); else box(a, b, 0.16, 0.13, y0, y1, CLOTH); for (const [a, b, y, z] of [[u0, u0 + 0.07, y0, y1], [u1 - 0.07, u1, y0, y1], [mid - 0.035, mid + 0.035, y0, y1], [u0, u1, y1 - 0.07, y1], [u0, u1, y0, y0 + 0.14]]) box(a, b, 0.13, 0.08, y, z, WHITE); }
  m.box(M, A, B, OUT - 0.05, OUT + 0.02, UNDER - 0.1, UNDER + 0.04, of('concrete', 0x77757a), { under: true }); if (fine) downpipe(m, M, 0.18, FRONT, 8.9, 14.2, WHITE);
}

// The terrace before the front: a slab held by a low wall, cream pieces of parapet on it with a gap between, and steps down to the yard.
function terrace(m) {
  const o1 = 1.5, box = (a, b, p, q, y, z, look) => m.box(M, a, b, p, q, y, z, look, { under: true, back: true });
  box(0.2, 7.7, LOW, o1, 8.0, FLOOR, SLAB); for (const [a, b] of [[5.5, 5.9], [6.3, 7.1]]) box(a, b, o1 - 0.2, o1 + 0.02, 8.0, 10.35, CREAM); box(5.2, 7.7, o1 - 0.18, o1, 8.0, 9.98, CREAM); 
  if (m.level > 1) for (let i = 0; i < 4; i++) box(0.5, 1.9, o1 + i * 0.3, o1 + (i + 1) * 0.3, 8.0, FLOOR - 0.2 * (i + 1), SLAB);
  // the round green bush at the corner of the parapet
  const [x, , z] = M.at(5.3, 2.7, 0); leafMound(m, [x, z, 8.7], 1.05, 2.2, { looks: [0x3f5f2c, 0x4b6c31, 0x35522a, 0x58773a].map((c) => of('render', c)), afar: [0x3f5a2d].map((c) => of('render', c)), many: 1100, core: 0.9, seed: 4 });
}

// The grey-green coats of the great shrubs at the house's south end and by its north corner, seen from near; from further off the game's own bushes inside them (tools/scenery/own/buzzalanehouse.json) stand alone. Their tops are the survey's.
const SAGE = [0x55634a, 0x4a583e, 0x647158, 0x3c4930, 0x6e7a64].map((c) => of('render', c));
const SHRUBS = [[11.4, -9.9, 11.9, 2.6, 6.2], [14.6, -11.4, 12.6, 2.7, 6.0], [11.3, -14.4, 13.6, 2.6, 5.2], [15.4, -15.2, 14.6, 2.7, 3.9], [10.3, -5.7, 10.6, 1.8, 2.9], [18.2, -9.4, 12.4, 2.5, 3.6], [-5.6, -1.4, 9.3, 1.7, 3.5], [-5.8, -4.2, 9.9, 1.6, 3.5]];
function shrubs(m) { if (m.level > 1) for (const [i, [u, o, y, r, h]] of SHRUBS.entries()) { const [x, , z] = M.at(u, o, 0); leafMound(m, [x, z, y - 0.3], r, h + 0.3, { looks: SAGE, many: 420, size: 0.07, core: 0.88, seed: 20 + i }); } }

const LONG = 7.2, WIDE = 3.2, RED = { far: 0x6e4b42, tones: [0x724c43, 0x69463d, 0x7a5449, 0x644339], wide: 0.3, gauge: 0.3, high: 0.03 }, TAN = of('render', 0xa8937a);
function store(m) {
  const f = G, near = m.level > 2, eave = 9.5, door = { u0: -2.9, u1: -0.35, y0: 7.55, y1: 9.42, style: null, sill: false, deep: 0.1 };
  const lay = (m, f, { u0, u1, top, foot, seed }) => tileSlope(m, f, { left: () => u0, right: () => u1, top, foot, kind: RED, seed: Math.round(Math.abs(seed)) + 1 });
  gabledBlock(m, f, { u0: 0, u1: LONG, ridge: [-WIDE / 2, 10.45], front: { o: 0, eave: [0.16, eave] }, back: { o: -WIDE, eave: [-WIDE - 0.16, eave] }, foot: 6.4, over: [0.1, 0.12], cover: of('slate', 0x6e4b42), lay, crest: of('concrete', 0x8a5240), barge: { look: WHITE, high: 0.15 }, spout: near ? gloss(0x6b6a68, 'grey') : null, seed: 41,
    walls: { front: { look: TAN }, back: { look: TAN }, left: { look: TAN }, right: { look: of('render', 0xe9e6da), holes: m.level > 0.5 ? [door] : [] } } });
  if (near) for (const [g, a, b] of [[f, 0, LONG]]) levelBoards(m, g, { u0: a, u1: b, o: 0.005, y0: 6.5, y1: eave - 0.1, look: TAN, high: 0.22, seed: 6, vary: 0.14 });
  const { g, s } = outward(f, LONG, 1), q = [s * door.u0, s * door.u1].sort((a, b) => a - b); if (m.level > 0.5) { panelGarage(m, g, { u0: q[0], u1: q[1], y0: door.y0, y1: door.y1, rows: 2, cols: 5, joint: 0.08, look: WHITE }); m.box(g, q[0] - 0.12, q[1] + 0.12, 0, 0.05, 9.42, 9.62, gloss(0x8f9090, 'grey'), { under: true }); }
  // the pier at its right, its white cap, and the low wall on from it
  const W = new Frame(...[0, 2].map((i) => f.at(LONG - 0.05, 0, 0)[i]), 0.85, 0.527); m.box(W, 3.55, 4.05, -0.35, 0.05, 7.2, 9.15, CREAM, { back: true }); m.box(W, 3.48, 4.12, -0.42, 0.12, 9.15, 9.25, WALL, { back: true, under: true }); m.box(W, 4.05, 5.3, -0.25, 0, 7.2, 8.9, of('render', 0xbdb2a2), { back: true });
}

// What lies by the lane: small boats turned over, one under a white cover, one bare and cream, one under a blue sheet, and a blue sheet on something low (P1151, P102).
function boats(m) {
  if (m.level < 1) return; const E = new Frame(516.6, -405.4, 0, 1);
  const over = (u, o, y, hex, more) => laidUpBoat(m, E, u, o, y, { over: true, beam: 1.3, look: of('render', hex), ...more });
  over(1.0, 0, 6.35, 0xc4c8c8, { long: 3.0, deep: 0.6, seed: 2 }); over(3.7, -1.7, 6.4, 0xddd2b4, { long: 3.1, deep: 0.5, seed: 3 }); over(0.2, -3.9, 6.55, 0x3d6c88, { long: 2.7, deep: 0.5, seed: 4 }); over(2.5, 1.5, 6.2, 0x54809b, { long: 2.9, deep: 0.26, seed: 5 });
}

export const BUZZA_LANE_HOUSE = { 232911342: built(house, terrace, shrubs), 233013903: built(store, boats) };

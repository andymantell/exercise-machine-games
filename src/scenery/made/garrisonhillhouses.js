// Two white houses above the Atlantic on Garrison Hill, Hugh Town: the tall one at the top with the long boarded dormer (OpenStreetMap 992434111), and the one before it with two flat-lidded dormers (233006482).
// Read from P464 (both from the beach, 2015), P1385 and P109 (the tall one's north end), P928 (its front) and P22, P183 (the lower one from the south and north); cameras solved together with the laser survey.
// Judged, for no photograph shows them: both backs, which are left without windows, the lower house's west wing, and what stands on the tall one's veranda.
// u runs along each front from its south (left-hand) end, o out towards the harbour; metres over mean sea level.
import { block } from '../kit.js';
import { Frame } from '../parts.js';
import { lichen } from '../recipes.js';
import { built, gloss, hexes, of } from '../kit/basics.js';
import { barRail } from '../kit/metal.js';
import { boxDormer } from '../kit/roofs.js';
import { gabledBlock, GREY_RUBBLE, laidFlank, laidWall, paintedBoards } from '../kit/walls.js';
import { casement } from '../kit/windows.js';
import { forkedPalm, grow, palmMops } from '../kit/planting.js';

const WALL = of('render', 0xeff0ed), WHITE = gloss(0xf1f3f2), BLACK = gloss(0x23262a, 'black'), TIMBER = gloss(0x3d3835, 'brown'), SLATE = of('slate', 0x4a4b50), CREST = of('concrete', 0x7b4a3c), GREY = of('concrete', 0x6a6b69), SILL = of('render', 0xe3e5e2), FELT = of('concrete', 0x8b8d8d), FLOOR = of('concrete', 0x9a958b), LEADGREY = of('concrete', 0x767b7e);
const SLATES = { slate: [0x4b4d52, 0x54565b, 0x44464b, 0x5c5e62], growth: [0x77745f, 0x686653, 0x86826c], wide: 0.3, gauge: 0.21, vary: 0.14, grown: lichen({ ridge: 0.2, all: 0.04, seed: 8 }) };
const BANK = { ...GREY_RUBBLE, swell: 0, tones: hexes([0x6f6a62, 0x7b7468, 0x645f59, 0x847c6f, 0x756c60]), look: of('coursed', 0x746d63), mortar: of('concrete', 0x6a655d) };
const light = (u0, u1, y0, y1, style, more) => casement(u0, u1, y0, y1, style, { paint: WHITE, frame: 0.06, deep: 0.09, ledge: SILL, ...more });

// ---- the tall house
const T = new Frame(120.35, -627.64, -0.2411, -0.9705), TL = 10.12, RIDGE = [-3.81, 24.94], EAVE = [0.12, 21.2], BACK = [-7.5, 21.25];
const NORTH = [light(-4.41, -3.21, 22.32, 23.19, { split: [0.52], vent: [0.5, 0] }), light(-2.79, -1.1, 19.8, 20.9, { split: [] }), light(-6.3, -4.7, 19.7, 20.95, { split: [0.34, 0.67] }, { paint: TIMBER })], SOUTH = [light(-4.0, -3.1, 22.5, 23.3, { split: [], vent: [0.6] }), light(-2.7, -2.1, 21.5, 22.25, { split: [] })];
const LOFT = [light(1.55, 2.65, 23.1, 23.62, { split: [0.5] }, { paint: TIMBER, ledge: false }), light(2.78, 3.86, 22.2, 23.62, { split: [], vent: [0.76] }, { ledge: false }), { u0: 4.1, u1: 4.82, y0: 22.15, y1: 23.62, style: 'door', leaf: 'half', paint: WHITE, frame: WHITE, deep: 0.08, sill: false }, light(5.0, 5.98, 22.2, 23.62, { split: [], vent: [0.76] }, { ledge: false }), light(6.1, 7.25, 22.2, 23.62, { split: [0.5], vent: [0.76, 0.76] }, { ledge: false })];
function tall(m) {
  const fine = m.level > 1, some = m.level > 0.5;
  gabledBlock(m, T, { u0: 0, u1: TL, ridge: RIDGE, front: { o: -0.03, eave: EAVE }, back: { o: -7.35, eave: BACK }, foot: 16.6, cover: SLATE, slates: SLATES, crest: CREST, fascia: WHITE, spout: BLACK, barge: { look: WHITE, high: 0.15 }, over: [0.1, 0.1], seed: 5, walls: { front: { look: WALL, holes: [{ ...light(8.0, 9.4, 19.9, 20.9, { split: [0.33, 0.67] }) }] }, back: { look: WALL }, left: { look: WALL, holes: SOUTH }, right: { look: WALL, holes: NORTH } } });
  if (fine) { const n = T.across(TL, 0, 1); m.box(n, 1.0, 6.4, -0.01, 0.02, 20.98, 21.1, WALL, { under: true }); }
  // the long dormer: white boards laid level, dark posts between its lights, a flat lid
  const D = { u0: 0.13, u1: 9.98, o: -0.88, foot: 21.95, lid: 24.02 }; boxDormer(m, T, { ...D, slope: [RIDGE, EAVE], holes: LOFT, look: WALL, cheeks: WALL, edge: WHITE, cover: FELT, over: 0.16, thick: 0.13, to: -3.6 });
  if (m.level > 2) paintedBoards(m, T, D.o + 0.012, D.u0, D.u1, D.foot, D.lid, WHITE, LOFT.map((h) => ({ ...h, style: null, sill: false, deep: 0.01 })));
  if (fine) for (const u of [2.7, 3.98, 4.91, 6.04, 7.32]) m.box(T, u - 0.045, u + 0.045, D.o, D.o + 0.05, 22.1, 23.66, TIMBER);
  if (some) { m.box(T, 2.7, 7.32, D.o, D.o + 0.06, 23.6, 23.68, TIMBER, { under: true }); const a = 2.85, b = 7.25, p = -0.42, y0 = 21.55, y1 = 22.1; m.flat(T, [[a + 0.2, p, y0], [b - 0.2, p, y0], [b, p, y1], [a, p, y1]], [0, 1, 0], WHITE); m.flat(T, [[a, p, y1], [b, p, y1], [b, D.o, y1], [a, D.o, y1]], [0, 0, 1], LEADGREY); for (const [u, k, s] of [[a, a + 0.2, -1], [b, b - 0.2, 1]]) m.flat(T, [[k, p, y0], [u, p, y1], [u, D.o, y1], [u, D.o, y0]], [s, 0, 0], WHITE); }
  // the stack on the ridge, white, a short flue on it
  block(m, T, 5.0, 5.7, RIDGE[0] - 0.32, RIDGE[0] + 0.32, 24.5, 25.35, WALL, { c: fine ? 0.02 : 0, back: true }); if (fine) { m.box(T, 4.94, 5.76, RIDGE[0] - 0.38, RIDGE[0] + 0.38, 25.35, 25.43, SILL, { under: true, back: true }); m.mesh.bar(T.at(5.35, RIDGE[0], 25.4), T.at(5.35, RIDGE[0], 25.62), 0.11, of('concrete', 0x8e9292), 10); }
  veranda(m);
}
// Before the ground floor: a room let out a little way, and south of it a veranda under a flat white roof, its deck on a white wall
function veranda(m) {
  const fine = m.level > 1, some = m.level > 0.5, out = 1.45, deck = 19.05, roof = 21.1;
  const R = { a: 4.5, b: 7.7, o: 0.42 }; laidWall(m, T, { u0: R.a, u1: R.b, o: R.o, y0: 16.6, top: [[R.a, roof], [R.b, roof]] }, { look: WALL, holes: [{ u0: 4.75, u1: 5.55, y0: deck + 0.04, y1: 20.95, style: 'door', leaf: 'glazed', paint: WHITE, frame: WHITE, deep: 0.08, sill: false }, light(5.95, 7.3, 19.9, 21.0, { split: [0.5] })] }, 1, 2); for (const [u, w] of [[R.a, -1], [R.b, 1]]) laidFlank(m, T, u, w, { o0: -0.05, o1: R.o, y0: 16.6, top: roof }, { look: WALL }, 3);
  m.box(T, 0.1, R.b + 0.12, -0.1, out + 0.12, roof, roof + 0.24, WHITE, { under: true }); m.flat(T, [[0.1, out + 0.12, roof + 0.245], [R.b + 0.12, out + 0.12, roof + 0.245], [R.b + 0.12, -0.1, roof + 0.245], [0.1, -0.1, roof + 0.245]], [0, 0, 1], FELT);
  m.box(T, 0.1, R.b, 0, out, 16.4, deck, WALL); m.flat(T, [[0.1, out, deck + 0.005], [R.b, out, deck + 0.005], [R.b, 0, deck + 0.005], [0.1, 0, deck + 0.005]], [0, 0, 1], FLOOR);
  for (const u of [0.16, 1.6, 3.05, 4.5, 6.1, 7.62]) if (some || u < 1 || u > 7) m.box(T, u - 0.06, u + 0.06, out - 0.13, out - 0.01, deck, roof, WHITE, { back: true });
  if (some) { const g = T, holes = [light(1.1, 2.7, deck + 0.05, 20.95, { split: [0.5] }, { ledge: false }), light(3.2, 4.1, 19.9, 20.9, { split: [] })]; for (const h of holes) m.window(g, 0.0, { ...h, frame: 0.06 }); }
  if (fine) barRail(m, T, [[0.16, out - 0.06, deck], [4.5, out - 0.06, deck], [R.b - 0.1, out - 0.06, deck]], { high: 0.95, look: WHITE, gap: 0.14 }); else if (some) m.box(T, 0.16, R.b - 0.1, out - 0.09, out - 0.04, deck + 0.82, deck + 0.95, { ...WHITE, whole: true }, { under: true, back: true });
}

// ---- the lower house
const F = new Frame(137.95, -622.93, -0.1223, -0.9925), FL = 10.73, TOP = [-4.0, 20.45], LOW = [0.2, 17.6], REAR = [-8.2, 17.6];
const wide = (u0, u1, y0, y1, more) => light(u0, u1, y0, y1, { split: [0.34, 0.67] }, { ledge: false, ...more });
function lower(m) {
  const fine = m.level > 1, some = m.level > 0.5;
  const front = [light(1.3, 2.0, 15.3, 17.3, { split: [], vent: [0.42] }), { u0: 2.05, u1: 3.62, y0: 15.25, y1: 17.3, style: null, deep: 0.9, sill: false }, light(3.7, 4.2, 15.3, 17.3, { split: [], vent: [0.42] }), light(5.25, 5.8, 16.3, 17.3, { split: [] })];
  gabledBlock(m, F, { u0: 0, u1: FL, ridge: TOP, front: { o: 0, eave: LOW }, back: { o: -8, eave: REAR }, foot: 11.6, cover: SLATE, slates: { ...SLATES, grown: lichen({ ridge: 0.1, all: 0.03, seed: 3 }) }, crest: of('concrete', 0x55565a), fascia: WHITE, spout: WHITE, barge: { look: WHITE, high: 0.15 }, over: [0.08, 0.08], seed: 31, walls: { front: { look: WALL, holes: front }, back: { look: WALL }, left: { look: WALL, holes: [light(-5.0, -4.55, 16.5, 17.5, { split: [] }), light(-3.0, -2.0, 16.5, 17.5, { split: [0.5] })] }, right: { look: WALL } } });
  m.flat(F, [[2.0, -0.89, 15.2], [3.65, -0.89, 15.2], [3.65, -0.89, 17.35], [2.0, -0.89, 17.35]], [0, 1, 0], of('render', 0x7f8a7d)); // the porch let into the front, grey-green inside
  for (const [a, b] of [[1.0, 3.7], [6.4, 9.2]]) boxDormer(m, F, { u0: a, u1: b, o: -1.16, foot: 18.45, lid: 19.62, slope: [TOP, LOW], holes: [wide(a + 0.15, b - 0.15, 18.62, 19.52)], look: WHITE, cheeks: WALL, edge: WHITE, cover: FELT, over: 0.28, thick: 0.17, to: -3.3 });
  if (some) m.skylight(F, { u0: 4.35, u1: 5.05, mid: TOP[0], ridge: TOP[1], o: LOW[0], y: LOW[1], from: 0.22, to: 0.44 });
  // the west wing, from the map and the survey alone
  laidWall(m, F.back(0, 0), { u0: -6.6, u1: -1.3, o: 9.9, y0: 14.6, top: [[-6.6, 17.45], [-1.3, 17.45]] }, { look: WALL }, -1, 4); for (const [u, w] of [[1.3, -1], [6.6, 1]]) laidFlank(m, F, u, w, { o0: -9.9, o1: -7.9, y0: 14.6, top: 17.45 }, { look: WALL }, 6); m.box(F, 1.2, 6.7, -10.0, -7.9, 17.45, 17.62, WHITE, { under: true, back: true }); m.flat(F, [[1.2, -7.9, 17.625], [6.7, -7.9, 17.625], [6.7, -10, 17.625], [1.2, -10, 17.625]], [0, 0, 1], FELT);
  // the terrace: a stone wall, a floor level with the doors, a dark rail
  const out = 2.1, y = 15.2; laidWall(m, F, { u0: -0.3, u1: FL, o: out, y0: 11.3, top: [[-0.3, y], [FL, y]] }, { stone: BANK }, 1, 7); for (const [u, w] of [[-0.3, -1], [FL, 1]]) laidFlank(m, F, u, w, { o0: -0.1, o1: out, y0: 11.3, top: y }, { stone: BANK }, 8); m.flat(F, [[-0.3, out, y], [FL, out, y], [FL, -0.05, y], [-0.3, -0.05, y]], [0, 0, 1], FLOOR);
  if (fine) { m.box(F, -0.36, FL + 0.06, out - 0.3, out + 0.05, y, y + 0.08, GREY, { under: true, back: true }); barRail(m, F, [[-0.2, out - 0.1, y + 0.08], [2.8, out - 0.1, y + 0.08], [5.7, out - 0.1, y + 0.08], [8.3, out - 0.1, y + 0.08], [FL - 0.05, out - 0.1, y + 0.08]], { high: 0.78, gap: 0.13, look: TIMBER }); } else if (some) m.box(F, -0.2, FL, out - 0.13, out - 0.07, y + 0.7, y + 0.86, { ...TIMBER, whole: true }, { under: true, back: true });
}
// A low thick cabbage palm on the bank before the terrace (P464), and shrubs along it
const PALM = [[6.9, 3.2, 16.6, 1.5], [7.7, 3.7, 17.3, 1.6], [8.5, 3.1, 16.8, 1.5], [7.4, 2.7, 15.6, 1.3], [8.3, 3.8, 15.7, 1.3], [7.1, 3.9, 15.0, 1.1]];
const garden = (m) => {
  grow(m, 'garrisonhill'); forkedPalm(m, F, { at: [7.7, 3.3], foot: 12.5, fork: 14.4, r: 0.16, heads: PALM });
  if (m.level === 1) palmMops(m, PALM.map(([u, o, y, s]) => { const [x, , z] = F.at(u, o, y); return [x, z, y, s * 1.3]; }), 40);
};
export const GARRISON_HILL = { 992434111: built(tall), 233006482: built(lower, garden) };

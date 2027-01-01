// Dial Rocks, Coastguard's Cottage and North End Cottage, Tresco: one long white row facing south over its gardens, slates from end to end, each garden behind its own wall of boulders with a dark green gate.
// Read from P1232, P1327 (Dial Rocks), P1226 (Coastguard's) and P1266 (North End), solved together with the laser survey (photo-tools/house). P1266 is the older photograph: where two show the same thing the newer one holds, so the chimney between the first two is the cement one of today.
// T: u along the front from Dial Rocks' west corner to North End's east one, o out to the south, metres over mean sea. Plants, paths and the ground: tools/scenery/own/dialrocks.json.
// Judged: all that looks north (only its roofs are known, from the survey, so its walls are left without openings), how far Dial Rocks' brown glazed doors run back on the west side, and the paving of North End's terrace.
import { Frame } from '../parts.js';
import { block } from '../kit.js';
import { lichen } from '../recipes.js';
import { built, gloss, of, outward } from '../kit/basics.js';
import { cementStack, lichenedStack, plainPot } from '../kit/chimneys.js';
import { aerial, wallDish as dish, meterBox, nameplate } from '../kit/fittings.js';
import { adirondack, kettleGrill, steamer, sunshade, teakChair, teakTable } from '../kit/furniture.js';
import { deck, flags } from '../kit/ground.js';
import { grow, plumedPalm as palm } from '../kit/planting.js';
import { bargeLine, crest, slatePitch, slateSlope } from '../kit/roofs.js';
import { granitePier, OLD_RUBBLE, PAINTED_RUBBLE, wallFace, wallFlank, wallRear } from '../kit/walls.js';
import { boxSash, casement, ledges } from '../kit/windows.js';
import { dryWall, palingGate, standingStone } from '../kit/yardwalls.js';

const T = new Frame(-1125.346, -5417.595, 0.97366, -0.22799), END = 28.98, CRACK = 10.3, NORTH = 20.5;
const LIME = of('render', 0xeeefec), BLACK = gloss(0x24262a, 'black'), BROWN = gloss(0x3b2a20, 'brown'), GREEN = gloss(0x0f2f2c, 'green'), LEAD = of('concrete', 0x868d93), CEMENT = of('render', 0xb9b6ab), BUFF = of('render', 0xd0a25a), RED = of('render', 0x8a4a36), DARK_SILL = of('slate', 0x34363a), GREY_SILL = of('concrete', 0x8c8b86), CABLE = of('render', 0xd3d4d2), IVORY = of('render', 0xe9e7df), BOX = of('render', 0xe2e3e1);
const TAN_SLATE = { slate: [0x3b342f, 0x413934, 0x362f2b, 0x463d37], growth: [0x6e5632, 0x5b4c35, 0x7a5d30, 0x554a39], thick: 0.018 }, NEW_SLATE = { slate: [0x48454a, 0x4e4a4f, 0x424044, 0x545055], growth: [0x7a5a2c, 0x66593c, 0x86602a, 0x5f563f], thick: 0.018 }, OLD_SLATE = { slate: [0x585047, 0x625a50, 0x4d463f, 0x6b6257], growth: [0x7d7565, 0x6f6852, 0x877f6e, 0x655f48] };
// the front's stones, soft under their paint, and the gable's, rougher and smaller
const FRONT = { ...PAINTED_RUBBLE, swell: 0.011, rough: 0.012, rag: 0.085, high: [0.13, 0.34], split: 0.55 }, GABLE = { ...PAINTED_RUBBLE, swell: 0.022, rough: 0.02, rag: 0.09, high: [0.1, 0.28], long: [0.16, 0.6], split: 0.6 };
// the roof's section: its ridge, its eaves before and behind, and where the slates behind bend to a flatter fall
const S = { o: -2.43, y: 21.75, front: [0.19, 19.69], valley: [-4.49, 20.04], back: [-5.42, 19.69], knee: [-5.0, 20.0], low: [-7.45, 19.03] }, WING = { o: -6.57, y: 21.46, back: [-9.1, 19.82] };
const on = (a, b) => (o) => a[1] + ((b[1] - a[1]) * (o - a[0])) / (b[0] - a[0]) - 0.05, fore = on([S.o, S.y], S.front), RUN = Math.hypot(S.front[0] - S.o, S.y - S.front[1]), HEAD = fore(0);
const level = (a, b, y) => [[a, y], [b, y]], slates = (seed, all, ridge = 0.35) => ({ grown: lichen({ ridge, all, seed }), seed, wide: 0.3, gauge: 0.2, fascia: BLACK, spout: BLACK });
const wire = (m, pts, o = 0.03) => { if (m.level > 2) for (let i = 1; i < pts.length; i++) m.mesh.bar(T.at(pts[i - 1][0], o, pts[i - 1][1]), T.at(pts[i][0], o, pts[i][1]), 0.007, CABLE, 4); };
const sash = (u0, u1, y0, y1, more) => boxSash(u0, u1, y0, y1, 2, { deep: 0.13, ledge: DARK_SILL, ...more });
// a small metal vent lying among the slates
const vent = (m, u, v) => { if (m.level < 3) return; const y = S.y - ((S.y - S.front[1]) * v) / RUN, o = S.o + ((S.front[0] - S.o) * v) / RUN, k = (S.y - S.front[1]) / (S.front[0] - S.o), q = (a, b, d) => [[u - a, o + b, y - k * b + d], [u + a, o + b, y - k * b + d]]; m.flat(T, [...q(0.14, -0.09, 0.06), ...q(0.14, 0.08, 0.1).reverse()], [0, k, 1], of('concrete', 0xc2c2bf)); m.flat(T, [...q(0.14, 0.08, 0.03), ...q(0.14, 0.08, 0.1).reverse()], [0, 1, 0], BLACK); };
const sheetRidge = (m, a, b) => crest(m, T, [a, S.o, S.y + 0.03], [b, S.o, S.y + 0.03], of('concrete', 0x5a4d3b), 0.085);

// --- Dial Rocks: smooth, with its porch, the lean-to at its west end and a wing behind
function dialRocks(m) {
  const f = T, fine = m.level > 1, holes = [sash(2.28, 3.35, 18.27, 19.52), sash(2.28, 3.35, 16.19, 17.52), sash(7.18, 8.26, 18.27, 19.52)];
  wallFace(m, f, { u0: 0, u1: CRACK, y0: 14.4, top: level(0, CRACK, HEAD), holes: [holes[0], holes[1], holes[2]].sort((a, b) => a.u0 - b.u0), look: LIME });
  const gable = [[-4.49, S.valley[1] - 0.05], [S.o, S.y - 0.05], [0, HEAD]], W = wallFlank(m, f, 0, -1, { o0: -4.49, o1: 0, y0: 14.4, top: gable, holes: [sash(-2.9, -1.95, 18.93, 20.12, { ledge: false })], look: LIME });
  slateSlope(m, f, { top: [S.o, S.y], foot: S.front, left: () => -0.06, right: (v) => 11.8 - (0.9 * v) / RUN, kind: TAN_SLATE, gold: lichen({ ridge: 0.4, all: 0.03, seed: 3 }), seed: 3, wide: 0.3, gauge: 0.2, eave: BLACK });
  slatePitch(m, f, { u0: -0.06, u1: 8.8, top: [S.o, S.y], foot: S.valley, kind: TAN_SLATE, ...slates(5, 0.05), trough: false, high: 0.02 }); sheetRidge(m, -0.05, 9.6); vent(m, 4.95, 0.75);
  const eaves = (g, s, line, o) => bargeLine(m, g, line.map(([a, y]) => [s * a, y]).sort((p, q) => p[0] - q[0]), o, 0.2, BLACK); if (m.level > 0.5) { eaves(W.g, W.s, [[S.o, S.y + 0.03], [S.front[0], S.front[1] + 0.03]], 0.07); eaves(W.g, W.s, [[S.valley[0], S.valley[1] + 0.03], [S.o, S.y + 0.03]], 0.07); }
  // the wing behind: its own ridge, a valley between, and a white stack on its gable
  { const a = 0.44, b = 8.8, top = [[WING.back[0] + 0.1, WING.back[1] - 0.02], [WING.o, WING.y - 0.05], [S.valley[0], S.valley[1] - 0.05]], back = top[0][0], G = wallFlank(m, f, a, -1, { o0: back, o1: S.valley[0], y0: 14.9, top, holes: [casement(-8.5, -7.95, 19.0, 19.6, 'one', { deep: 0.1 })], look: LIME }); wallFlank(m, f, b, 1, { o0: back, o1: S.valley[0], y0: 15.4, top, look: LIME }); wallRear(m, f, { u0: a, u1: b, o: back, y0: 15.2, top: level(a, b, WING.back[1] + 0.02), look: LIME });
    slatePitch(m, f, { u0: a - 0.06, u1: b + 0.06, top: [WING.o, WING.y], foot: S.valley, kind: TAN_SLATE, ...slates(7, 0.06), trough: false, high: 0.02 }); slatePitch(m, f, { u0: a - 0.06, u1: b + 0.06, top: [WING.o, WING.y], foot: WING.back, kind: TAN_SLATE, ...slates(8, 0.06) }); crest(m, f, [a, WING.o, WING.y + 0.03], [b, WING.o, WING.y + 0.03], of('concrete', 0x5a4d3b), 0.085);
    if (m.level > 0.5) { eaves(G.g, G.s, [[WING.back[0], WING.back[1] + 0.03], [WING.o, WING.y + 0.03]], 0.07); eaves(G.g, G.s, [[WING.o, WING.y + 0.03], [S.valley[0], S.valley[1] + 0.03]], 0.07); m.pipe(G.g, G.s * -4.62, 0, 18.7, 19.95, BLACK); }
    m.box(f, a + 0.004, a + 0.62, -7.42, -6.86, 20.2, 22.68, LIME, { back: true }); if (fine) m.box(f, a - 0.07, a + 0.66, -7.46, -6.82, 22.55, 22.72, IVORY, { back: true, under: true }); plainPot(m, f, a + 0.3, -7.14, 22.72, { high: 0.68, look: BUFF }); aerial(m, f, a + 0.72, -6.95, 21.6, 0.9); }
  // the low slope north of it, which only the survey shows
  { const a = -1, b = 3, y = on([-9, 18.2], [-11.6, 17.05]), o = -11.45; slatePitch(m, f, { u0: a - 0.05, u1: b + 0.05, top: [-9, 18.2], foot: [-11.6, 17.05], kind: TAN_SLATE, ...slates(9, 0.1) }); wallRear(m, f, { u0: a, u1: b, o, y0: 15.2, top: level(a, b, y(o)), look: LIME }); for (const [u, w] of [[a, -1], [b, 1]]) wallFlank(m, f, u, w, { o0: o, o1: -9, y0: 15, top: [[o, y(o)], [-9, y(-9)]], look: LIME }); m.wall(f, { u0: a, u1: 0.5, o: -9, y0: 15.2, top: level(a, 0.5, 18.14), look: LIME }); }
  // the lean-to at the west end, which falls away from the gable: a sash to the south, brown glazed doors to the west
  { const A = -3.04, O = -0.13, B = -6.3, Y = (u) => 18.84 + (1.13 * u) / 3.04, { g, s } = outward(f, 0, -1), k = (o) => s * o, line = [[A, Y(A)], [0, Y(0)]], H = [sash(-1.98, -0.92, 16.3, 17.5, { deep: 0.07 })];
    wallFace(m, f, { u0: A, u1: 0, o: O, y0: 14.4, top: line, holes: H, look: LIME }); wallRear(m, f, { u0: A, u1: 0, o: B, y0: 14.8, top: line, look: LIME });
    const glazed = { u0: -5.0, u1: -1.5, y0: 15.0, y1: 17.25, style: { split: [0.25, 0.5, 0.75] }, make: 'casement', paint: BROWN, frame: 0.08, deep: 0.08, sill: false, ajar: false }, V = wallFlank(m, f, A, -1, { o0: B, o1: O, y0: 14.4, top: Y(A), holes: [glazed], look: LIME });
    slatePitch(m, g, { u0: Math.min(k(B), k(O + 0.07)), u1: Math.max(k(B), k(O + 0.07)), top: [0, Y(0) + 0.05], foot: [-A + 0.14, Y(A - 0.14) + 0.05], kind: TAN_SLATE, ...slates(11, 0.1, 0), fascia: BROWN });
    if (m.level > 0.5) { m.flat(f, [[A - 0.14, O + 0.075, Y(A - 0.14) - 0.03], [0, O + 0.075, Y(0) - 0.03], [0, O + 0.075, Y(0) + 0.09], [A - 0.14, O + 0.075, Y(A - 0.14) + 0.09]], [0, 1, 0], of('slate', 0x4f4a42)); m.pipe(V.g, V.s * -0.55, 0, 14.9, Y(A) - 0.1, BLACK); m.box(f, A, 0, O - 0.02, O + 0.02, 14.5, 15.1, BLACK); }
    if (fine) { m.box(f, -2.05, -0.85, O - 0.02, O + 0.07, 17.5, 17.56, LIME, { under: true }); } }
  // the porch, its old slates gone pale
  { const a = 3.95, b = 7.12, D = 1.92, y = on([0, 18.39], [2.02, 17.23]), L = [[0, y(0)], [D, y(D)]], H = [casement(4.5, 5.98, 16.0, 17.1, { split: [], grid: [4, 2] }, { deep: 0.1, frame: 0.06, ledge: DARK_SILL })];
    wallFace(m, f, { u0: a, u1: b, o: D, y0: 14.4, top: level(a, b, y(D)), holes: H, look: LIME }); ledges(m, f, H, D); wallFlank(m, f, a, -1, { o0: 0, o1: D, y0: 14.4, top: L, holes: [casement(0.5, 1.07, 16.38, 17.12, 'one', { deep: 0.02, frame: 0.09 })], look: LIME }); wallFlank(m, f, b, 1, { o0: 0, o1: D, y0: 14.4, top: L, look: LIME });
    slatePitch(m, f, { u0: a - 0.12, u1: b + 0.12, top: [0, 18.42], foot: [2.06, 17.24], kind: OLD_SLATE, ...slates(13, 0.3, 0.5), wide: 0.22, gauge: 0.16, high: 0.15 }); if (fine) { m.pipe(f, 4.2, D, 15.1, 17.2, BLACK); m.box(f, a - 0.1, b + 0.1, 0, 0.05, 18.38, 18.5, LEAD); } }
  ledges(m, f, holes); if (m.level > 0.5) m.pipe(f, 0.28, 0, 15.15, 19.62, BLACK); if (fine) { block(m, f, 8.34, 8.46, 0, 0.1, 19.3, 19.48, BOX); wire(m, [[8.36, 19.3], [8.25, 19.1], [8.25, 17.0]]); }
  cementStack(m, f, 9.65, 10.83, -2.86, -2.23, { foot: 21.0, band: 21.98, top: 22.43, look: CEMENT, inn: 0.02, rise: 0.05 }); m.box(f, 9.53, 10.95, -2.98, -2.11, 22.44, 22.58, CEMENT, { back: true, under: true }); if (fine) m.box(f, 9.62, 10.86, -2.89, -2.2, 21.1, 21.98, LEAD, { back: true }); for (const u of [9.98, 10.5]) plainPot(m, f, u, -2.55, 22.58, { high: 0.16, look: RED });
}

// --- The cottages: rough stone under white paint, and the long low slope behind them
function cottages(m, [a, b], holes, list) {
  const f = T; wallFace(m, f, { u0: a, u1: b, y0: 14.9, top: level(a, b, HEAD), holes, stone: FRONT, seed: list.seed }); ledges(m, f, holes);
  slateSlope(m, f, { top: [S.o, S.y], foot: S.front, left: list.ragged ? (v) => 11.8 - (0.9 * v) / RUN - (m.level > 2 ? 0 : 0.5) : () => a, right: () => (b === END ? END + 0.08 : b), kind: m.level > 2 ? NEW_SLATE : { ...NEW_SLATE, thick: 0.006 }, gold: lichen({ ridge: 0.55, all: 0.02, seed: list.seed }), seed: list.seed, wide: 0.3, gauge: 0.2, eave: BLACK });
}
// behind, from a to b: the catslide and its wall
function catslide(m, a, b, seed, ends) {
  const f = T, y = on(S.knee, S.low), o = -7.3; slatePitch(m, f, { u0: a, u1: b, top: [S.o, S.y], foot: S.knee, kind: NEW_SLATE, ...slates(seed, 0.05), trough: false, high: 0 }); slatePitch(m, f, { u0: a, u1: b, top: S.knee, foot: S.low, kind: NEW_SLATE, ...slates(seed + 1, 0.06, 0) });
  wallRear(m, f, { u0: a, u1: b, o, y0: 15.6, top: level(a, b, y(o)), look: PAINTED_RUBBLE.look }); for (const [u, way, from] of ends) wallFlank(m, f, u, way, { o0: o, o1: from, y0: 15.6, top: [[o, y(o)], [S.knee[0], y(S.knee[0])], ...(from > S.knee[0] ? [[from, y(S.knee[0])]] : [])], look: PAINTED_RUBBLE.look });
}
function coastguards(m) {
  const f = T, fine = m.level > 1, grey = { ledge: GREY_SILL }, door = { u0: 14.4, u1: 15.3, y0: 15.9, y1: 17.68, style: 'door', leaf: 'half', panes: [1, 1], paint: gloss(0xf3f4f3), frame: gloss(0xf3f4f3), sill: false, deep: 0.12, step: false, lock: 'left' };
  cottages(m, [CRACK, NORTH], [sash(12.5, 13.34, 18.5, 19.5, grey), sash(12.44, 13.34, 16.7, 17.7, grey), casement(14.6, 15.03, 18.57, 19.5, 'one', { deep: 0.06, ...grey }), door, sash(17.14, 18.03, 18.5, 19.5, grey), sash(17.1, 18.03, 16.7, 17.7, grey)].sort((p, q) => p.u0 - q.u0 || p.y0 - q.y0), { seed: 21, ragged: true });
  catslide(m, 8.8, NORTH, 23, [[8.8, -1, -5]]); sheetRidge(m, 10.9, 19.4); vent(m, 15.4, 0.7);
  lichenedStack(m, f, 19.43, 20.81, -2.78, -2.1, { foot: 21.1, top: 22.32, seed: 5 }); plainPot(m, f, 19.85, -2.44, 22.32, { high: 0.24, look: of('render', 0xa5472f) }); plainPot(m, f, 20.35, -2.44, 22.32, { high: 0.24, look: BUFF });
  if (m.level < 0.6) return; m.pipe(f, 19.4, 0, 15.9, 19.62, BLACK); if (!fine) return; meterBox(m, f, 15.6, 16.06, 16.35, 16.96); block(m, f, 15.42, 15.6, 0, 0.1, 19.32, 19.5, BOX); wire(m, [[15.45, 19.32], [15.43, 18.2], [15.46, 16.95]]); wire(m, [[12.38, 19.6], [12.36, 18.0], [12.37, 16.9], [12.3, 16.0]]); wire(m, [[12.4, 19.62], [15.5, 19.6]]);
  nameplate(m, f, 13.5, 14.22, 17.18, 17.42, [['coastguards', 17.315, 0.6], ['cottage', 17.222, 0.4]], 0.06); m.box(f, 14.35, 15.35, 0, 0.5, 15.7, 15.87, of('concrete', 0x6a6259));
}
function northEnd(m) {
  const f = T, fine = m.level > 1, grey = { ledge: GREY_SILL }, door = { u0: 24.25, u1: 25.25, y0: 15.95, y1: 17.9, style: 'door', leaf: 'half', paint: BROWN, frame: gloss(0xf3f4f3), sill: false, deep: 0.35, step: false, lock: 'left' };
  cottages(m, [NORTH, END], [sash(22.58, 23.42, 18.54, 19.56, grey), sash(22.66, 23.44, 16.85, 17.86, grey), casement(24.66, 25.25, 18.87, 19.6, 'one', { deep: 0.02, ajar: true, ...grey }), door, sash(26.28, 27.12, 18.54, 19.56, grey), sash(26.32, 27.12, 16.8, 17.9, grey)].sort((p, q) => p.u0 - q.u0 || p.y0 - q.y0), { seed: 31 });
  const R = -5.3, top = [[R, on([S.o, S.y], S.back)(R)], [S.o, S.y - 0.05], [0, HEAD]], E = wallFlank(m, f, END, 1, { o0: R, o1: 0, y0: 14.9, top, stone: GABLE, seed: 37 });
  catslide(m, NORTH, 26.8, 33, [[26.8, 1, R]]); slatePitch(m, f, { u0: 26.8, u1: END + 0.08, top: [S.o, S.y], foot: S.back, kind: NEW_SLATE, ...slates(35, 0.05) }); wallRear(m, f, { u0: 26.8, u1: END, o: R, y0: 15.6, top: level(26.8, END, top[0][1]), look: PAINTED_RUBBLE.look }); sheetRidge(m, 20.85, 28.15); vent(m, 25.6, 1.0); vent(m, 26.4, 0.8);
  // the low store behind the gable
  { const a = 26.8, y = on([R, 18.95], [-8.6, 17.95]), o = -8.45; slatePitch(m, f, { u0: a, u1: END + 0.04, top: [R, 18.95], foot: [-8.6, 17.95], kind: NEW_SLATE, ...slates(36, 0.1) }); wallRear(m, f, { u0: a, u1: END - 0.02, o, y0: 15.8, top: level(a, END - 0.02, y(o)), look: LIME }); for (const [u, w] of [[a, -1], [END - 0.02, 1]]) wallFlank(m, f, u, w, { o0: o, o1: R, y0: 15.6, top: [[o, y(o)], [R, y(R)]], look: LIME }); }
  if (m.level > 0.5) for (const line of [[[S.o, S.y + 0.03], [S.front[0], S.front[1] + 0.03]], [[S.back[0], S.back[1] + 0.03], [S.o, S.y + 0.03]]]) bargeLine(m, E.g, line.map(([o, y]) => [E.s * o, y]).sort((p, q) => p[0] - q[0]), 0.1, 0.2, BLACK);
  m.box(f, END - 0.1, END + 0.05, -2.95, -1.9, 20.75, 21.84, LIME, { back: true }); lichenedStack(m, f, 28.3, END - 0.03, -2.88, -1.97, { foot: 20.9, slab: 21.86, top: 22.28, seed: 9 }); plainPot(m, f, 28.64, -2.42, 22.28, { high: 0.26, look: of('render', 0x9c4a33) });
  dish(m, E.g, E.s * -1.75, 0.06, 19.9, gloss(0xfbfbf8), 0.52, E.s * 0.55, of('concrete', 0x8b8d8c)); if (!fine) return;
  meterBox(m, f, 23.5, 24.1, 16.9, 17.5); nameplate(m, f, 25.44, 26.04, 17.3, 17.56, [['northend', 17.45, 0.42], ['cottage', 17.34, 0.38]], 0.065);
}

// --- The gardens: paving, deck, walls, gates and what stands about. Lines are [u, o, foot, top]; each wall shows the side you meet it from.
const YARD = 14.95, PATIO = 15.83, TERRACE = 15.9, green = { paint: GREEN };
// the boulders of Dial Rocks' walls, split and pinkish, and North End's, round and brown
const PINK = { looks: [0x9a8674, 0x86735f, 0xa8937f, 0x75675a, 0x9d8062, 0x8e8475].map((h) => of('concrete', h)), core: of('rubble', 0x6e6051), half: 0.07 }, ROUND = { looks: [0x8d7b66, 0x7c6b58, 0x99866f, 0x6e6254, 0x8f7654].map((h) => of('concrete', h)), core: of('rubble', 0x655846), round: true, half: 0.07 };
const one = (m, line, side, seed, size, how = PINK) => dryWall(m, T, line, side, seed, size, how), both = (m, line, seed, size, how) => { one(m, line, 1, seed, size, how); one(m, line, -1, seed + 7, size, how); };
function dialGarden(m) {
  flags(m, T, [[-3.0, 0.9], [-1.3, 0], [3.9, 0], [3.9, 1.95], [10.1, 1.95], [10.1, 5.2], [7.2, 6.1], [2.4, 5.7], [-1.2, 5.7], [-3.6, 4.6]], YARD, 3);
  deck(m, T, [[-0.8, -0.1], [-1.27, 2.67], [3.33, 2.46], [3.94, 2.0], [3.94, 0]], 15.18);
  both(m, [[-3.0, 1.45, 14.7, 16.35], [-4.5, 1.6, 14.6, 16.4], [-6.0, 0.75, 14.6, 16.35], [-7.5, -0.3, 14.6, 16.3], [-9.2, -1.6, 14.6, 16.25]], 41, 0.36); both(m, [[-4.6, 3.3, 14.6, 15.4], [-4.9, 4.25, 14.5, 15.7]], 43, 0.36);
  one(m, [[6.9, 6.15, 14.8, 15.95], [4.6, 5.95, 14.75, 15.9], [2.5, 5.85, 14.7, 15.85], [0, 5.95, 14.6, 15.85], [-1.6, 5.95, 14.55, 15.8], [-3.7, 5.3, 14.45, 15.7]], -1, 45, 0.36); one(m, [[-3.7, 5.2, 14.9, 15.7], [0, 5.85, 14.9, 15.8], [2.5, 5.75, 14.9, 15.8], [6.9, 6.05, 14.9, 15.9]], -1, 47, 0.36);
  palingGate(m, T, [-4.72, 4.45], [-3.9, 5.1], 14.72, 0.86, { ...green, pales: 6, arch: 0.1 }); palingGate(m, T, [7.02, 6.25], [7.85, 6.5], 15.1, 0.95, { ...green, pales: 6, arch: 0.08 });
  granitePier(m, T, 10.02, 10.68, 0, 0.62, 14.9, 17.25, 51, OLD_RUBBLE);
  if (m.level > 1) { adirondack(m, T, 2.55, 0.75, 15.18, -0.5); adirondack(m, T, 3.42, 0.95, 15.18, -0.42); }
  grow(m, 'dialrocks');
}
const MANY = [[0, 0, 0.9, 1.5], [-0.5, 0.3, 1.5, 1.6], [0.45, 0.25, 1.35, 1.6], [0.05, -0.3, 2.2, 1.7], [-0.75, -0.2, 2.5, 1.6]], at = (y, l) => l.map(([a, b, h, s]) => [a, b, y + h, s]);
function coastguardGarden(m) {
  flags(m, T, [[10.75, 0.05], [19.3, 0.05], [18.2, 4.9], [15.3, 5.5], [14.3, 5.5], [11.2, 4.9]], PATIO, 5); granitePier(m, T, 19.48, 20.12, 0, 0.75, 15.4, 17.45, 53, OLD_RUBBLE);
  one(m, [[14.2, 6.05, 15.0, 15.7], [13.0, 5.9, 15.0, 15.95], [11.4, 5.95, 15.0, 16.05], [9.6, 6.2, 14.95, 16.05], [7.95, 6.55, 14.9, 16.05]], -1, 55, 0.36); one(m, [[20.2, 5.9, 15.1, 16.35], [18.6, 5.85, 15.1, 16.3], [17.2, 5.9, 15.1, 16.2], [16.15, 6.0, 15.05, 16.05]], -1, 57, 0.36);
  palingGate(m, T, [14.36, 6.15], [15.32, 6.15], 15.28, 0.88, { ...green }); standingStone(m, T, 15.86, 5.98, 15.1, 16.56, { wide: 0.5, deep: 0.3, rust: [0.85, 1.22], seed: 3 });
  palm(m, T, 11.45, 5.0, PATIO, [[0, 0, 17.0, 1.5], [-0.35, 0.25, 17.5, 1.5], [0.35, 0.2, 17.2, 1.5], [0.05, -0.3, 17.9, 1.5], [0.25, 0.3, 16.6, 1.4]], [], 0.3, { thick: 0.095 }); palm(m, T, 15.92, 4.5, PATIO, [[-0.1, 0, 18.9, 1.35], [0.32, 0.1, 19.0, 1.3], [0.12, -0.15, 19.15, 1.25]], [], 0.72, { thick: 0.095 }); palm(m, T, 19.15, 4.4, 15.95, [[-0.35, 0, 18.7, 1.35], [0.6, 0.1, 18.9, 1.35], [0.1, -0.2, 19.05, 1.2]], [], 0.72, { thick: 0.095 });
  if (m.level > 1) { kettleGrill(m, T, 12.45, 4.1, PATIO); steamer(m, T, 12.35, 2.4, PATIO, -0.55); steamer(m, T, 13.1, 2.3, PATIO, -0.6); teakTable(m, T, 16.5, 3.1, 1.7, 0.95, PATIO); for (const [u, o, t] of [[15.35, 3.1, -1.57], [16.1, 2.3, 0], [16.8, 2.3, 0], [16.15, 3.9, 3.14], [16.85, 3.9, 3.14], [17.7, 3.1, 1.57]]) teakChair(m, T, u, o, PATIO, t); }
  sunshade(m, T, 16.55, 3.15, PATIO, { top: 2.2, r: 1.5, turn: 0.1 }); grow(m, 'coastguards');
}
function northGarden(m) {
  flags(m, T, [[19.6, 0.05], [28.6, 0.05], [28.6, 3.7], [25.5, 4.6], [20.0, 4.8]], TERRACE, 9);
  both(m, [[28.9, 0.55, 15.5, 16.55], [28.92, 1.6, 15.5, 16.65], [28.9, 2.6, 15.5, 16.55]], 61, 0.28, ROUND); both(m, [[28.9, 3.78, 15.4, 16.5], [28.95, 4.6, 15.35, 16.5], [28.5, 5.35, 15.3, 16.4]], 63, 0.31, ROUND); one(m, [[28.5, 5.8, 15.2, 16.5], [26.5, 5.95, 15.2, 16.2], [23.5, 5.9, 15.2, 16.1], [20.3, 5.9, 15.15, 16.3]], -1, 65, 0.44, ROUND);
  both(m, [[30.5, 0.2, 15.7, 16.5], [32.5, -0.1, 15.7, 16.5], [35, -0.8, 15.7, 16.45]], 67, 0.32, ROUND); palingGate(m, T, [28.92, 3.7], [28.9, 2.72], 15.82, 0.9, green); palingGate(m, T, [31.0, -3.65], [29.1, -3.6], 16.15, 0.9, { ...green, pales: 12, arch: 0 }); palingGate(m, T, [34.4, -3.8], [31.1, -3.65], 16.2, 0.88, { ...green, pales: 21, arch: 0 });
  palm(m, T, 26.16, 0.8, TERRACE, [[0, 0, 16.9, 1.45]], [], 0.9, { thick: 0.095 });
  if (m.level > 1) { teakTable(m, T, 25.2, 2.8, 2.4, 1.05, TERRACE); for (const [u, o, t] of [[23.6, 2.8, -1.57], [24.6, 1.85, 0], [25.7, 1.85, 0], [24.6, 3.7, 3.14], [25.7, 3.7, 3.14], [26.8, 2.5, 1.5]]) teakChair(m, T, u, o, TERRACE, t, 0x8d8375); }
  sunshade(m, T, 25.2, 2.8, TERRACE, { top: 2.4, r: 1.35, turn: 0.25, canvas: of('render', 0x3d7460) }); grow(m, 'northend');
}
export const DIAL_ROCKS = { 493955741: built(dialRocks, dialGarden), 493955740: built(coastguards, coastguardGarden), 493955739: built(northEnd, northGarden) };

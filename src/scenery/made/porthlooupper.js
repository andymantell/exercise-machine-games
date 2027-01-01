// Houses in the gardens above Porthloo, St Mary's, round Grenofen: the long white house with three dormers (OpenStreetMap 233103584, with its flat-roofed rooms behind 1140836855 and its shed 1140836854),
// the white house on the rise whose slates and dormer show through the branches in P505 (233113392), and the shed and greenhouse in the garden between them (1140836845, 1140836844).
// The long house is P505 (May 2016, from the coast path) and P125 (from across the harbour), solved together with the laser survey within about 1.5 pixels. The shed and greenhouse are P1523's foreground.
// Of 233113392 only the north-west corner is in a photograph: its roofs are the laser survey's, and every window but the west dormer's is judged.
// Also judged: the long house's back and its rooms behind, and the closed white front between u 2.3 and 4.8, which P125 shows only as a pale panel.
// Heights are above mean sea level.
import { corrugated, glazing } from '../kit.js';
import { Frame } from '../parts.js';
import { lichen } from '../recipes.js';
import { built, gloss, hexes, of } from '../kit/basics.js';
import { downpipe } from '../kit/fittings.js';
import { boxDormer, slatedDormer } from '../kit/roofs.js';
import { flatBlock, gabledBlock, gabledCross, uprightBoards } from '../kit/walls.js';
import { casement, ledges } from '../kit/windows.js';

const WHITE = gloss(0xf1f3f2), CREAM = of('render', 0xe9e6da), SHADE = of('render', 0xe6e6e0), SILL = of('render', 0xf0efe8), FELT = of('concrete', 0x85888a), DARK = gloss(0x34383b, 'black');
const COVER = of('slate', 0x565a60), SLATES = { slate: [0x565a60, 0x5f6368, 0x4e5259, 0x64676a], growth: [0x6d6a58, 0x77725c], grown: lichen({ ridge: 0.08, all: 0.03 }) }, CHEEK = of('slate', 0x8fa0a9), RIDGE = of('concrete', 0x5d6063);
const win = (a, b, p, q, split = [0.5], more) => casement(a, b, p, q, { split }, { paint: WHITE, ledge: SILL, ...more });
const door = (a, b, p, q, more) => ({ u0: a, u1: b, y0: p, y1: q, style: 'door', leaf: 'half', paint: WHITE, frame: WHITE, deep: 0.1, step: false, sill: false, ...more });
const ring = (f, pts) => pts.map(([u, o]) => { const [x, , z] = f.at(u, o, 0); return [x, z]; });

// ---- the long house. u runs along the front from its north end, o out to the south-west
const M = new Frame(926.363, -1081.709, 0.4954, 0.8687), L = 14.06, TOP = [-4.32, 14.57], EAVE = [0.33, 11.89], BACK = -8.9, FOOT = 8.3;
const OUT = 1.3, A = 1.9, B = 10.04, BREAK = [-2.1, 13.29], LOW = [OUT + 0.3, 11.89], fore = (o) => BREAK[1] + ((LOW[1] - BREAK[1]) * (o - BREAK[0])) / (LOW[0] - BREAK[0]);
function longHouse(m) {
  const fine = m.level > 1, near = m.level > 2, top = { split: [0.5], vent: [0.34, 0.34] };
  gabledBlock(m, M, { u0: 0, u1: L, ridge: TOP, front: { o: 0, eave: EAVE }, back: { o: BACK, eave: [BACK - 0.25, 11.85] }, foot: FOOT, over: [0.1, 0.12], cover: COVER, slates: SLATES, crest: RIDGE, barge: { look: DARK, high: 0.16 }, fascia: WHITE, spout: WHITE, seed: 5, walls: {
    front: { look: CREAM, holes: [casement(10.25, 11.75, 10.15, 11.35, top, { paint: WHITE, ledge: SILL })] }, left: { look: SHADE, holes: [] }, right: { look: SHADE, holes: [door(-2.4, -1.5, 9.3, 11.3)] },
    back: { look: CREAM, holes: [win(11.2, 12.4, 10.1, 11.3)] } } });
  // the light high in its south gable, cut to the slope at both sides, on a white ledge
  { const g = M.across(L, 0, 1), y0 = 12.88, head = 13.62, line = [[2.85, 13.3], [3.12, head], [5.55, head], [5.85, 13.3]]; if (fine) { glazing(m, g, 0.03, { u0: 2.85, u1: 5.85, y0, top: line, at: [3.72, 4.95], rails: [13.34], look: WHITE, w: 0.08, seed: 6 }); m.box(g, 2.75, 5.95, 0, 0.1, y0 - 0.09, y0, WHITE, { under: true }); } else m.flat(g, [[2.85, 0.03, y0], [5.85, 0.03, y0], [5.85, 0.03, 13.3], [5.55, 0.03, head], [3.12, 0.03, head], [2.85, 0.03, 13.3]], [0, 1, 0], of('render', 0x6d7a80)); }
  // the part that stands forward, under the main slates drawn out flatter
  const fronts = [win(5.55, 6.9, 10.2, 11.3, [0.5], { style: top }), win(7.95, 9.0, 10.1, 11.2, [], { style: { split: [], vent: [0.34] } }), { u0: 2.3, u1: 4.8, y0: 9.3, y1: 11.35, style: null, deep: 0.1, sill: false }];
  m.wall(M, { u0: A, u1: B, o: OUT, y0: FOOT, top: [[A, 11.9], [B, 11.9]], look: CREAM, holes: fronts }); if (fine) ledges(m, M, fronts, OUT);
  m.box(M, 2.3, 4.8, OUT - 0.14, OUT - 0.06, 9.3, 11.35, WHITE, { under: true }); if (fine) for (let i = 1; i < 6; i++) m.box(M, 2.33, 4.77, OUT - 0.07, OUT - 0.045, 9.3 + i * 0.34, 9.32 + i * 0.34, SHADE, { under: true });
  for (const [u, s] of [[A, -1], [B, 1]]) { m.flat(M, [[u, 0, FOOT], [u, OUT, FOOT], [u, OUT, fore(OUT) - 0.05], [u, 0, fore(0) - 0.05]], [s, 0, 0], CREAM); m.flat(M, [[u, 0, 11.8], [u, 0, fore(0) - 0.05], [u, BREAK[0], BREAK[1] - 0.08], [u, BREAK[0], 12.9]], [s, 0, 0], CREAM); }
  const slope = { u0: A - 0.1, u1: B + 0.1, mid: BREAK[0], ridge: BREAK[1] - 0.06, front: [OUT, fore(OUT) - 0.1], back: null, cover: COVER, eaves: 0.3, spout: WHITE, tiles: null }; m.roof(M, slope);
  if (near) slatedOver(m); for (const [u, s] of [[A - 0.1, -1], [B + 0.1, 1]]) m.flat(M, [[u, BREAK[0], BREAK[1] - 0.14], [u, LOW[0], LOW[1] - 0.16], [u, LOW[0], LOW[1] + 0.01], [u, BREAK[0], BREAK[1] + 0.02]], [s, 0, 0], WHITE);
  m.box(M, A - 0.1, B + 0.1, OUT, OUT + 0.2, 11.68, 11.84, WHITE, { under: true });
  // three dormers, white, two narrow lights in each
  for (const c of [3.37, 5.37, 11.01]) { const light = (a) => casement(c + a, c + a + 0.37, 12.99, 13.66, { split: [] }, { paint: WHITE, frame: 0.04, deep: 0.05 }); slatedDormer(m, M, { mid: c, half: 0.8, face: -1.2, back: -3.8, foot: 12.4, eave: 13.78, top: 14.28, win: { half: 0.5, y0: 12.95, y1: 13.66 }, holes: [light(-0.47), light(0.1)], clad: WHITE, cheeks: CHEEK, slates: SLATES, board: WHITE, ridge: RIDGE, lip: 0.08, over: 0.08, seed: c * 3 }); }
  for (const [u, o] of [[A + 0.15, OUT], [B - 0.15, OUT], [L - 0.15, 0]]) downpipe(m, M, u, o, 9.2, 11.75, WHITE);
  if (fine) m.box(M, A, B, OUT, OUT + 0.05, FOOT, 9.5, of('render', 0xf2f1ec), { under: true });
}
function slatedOver(m) { const g = { ...SLATES }; gabledBlock(m, M, { u0: A, u1: B, ridge: BREAK, front: { o: OUT, eave: LOW }, back: { o: BREAK[0] - 0.02, eave: [BREAK[0] - 0.05, BREAK[1] - 0.03] }, foot: FOOT, over: [0.1, 0.1], cover: COVER, slates: g, spout: WHITE, seed: 12, walls: {} }); }

// Its flat-roofed rooms behind, and the gabled wing beyond them.
function roomsBehind(m) {
  flatBlock(m, ring(M, [[-2.92, -8.4], [3.9, -8.4], [3.9, -15], [-2.92, -15]]), { y0: FOOT, top: 11.98, look: CREAM, sunk: 0.05, roof: FELT, cope: WHITE, walls: [{ holes: () => [win(1.05, 2.62, 10.25, 11.28, [0.5])] }] });
  flatBlock(m, ring(M, [[3.9, -9.1], [9.5, -9.1], [9.5, -13], [3.9, -13]]), { y0: FOOT, top: 11.7, look: CREAM, sunk: 0.05, roof: FELT, cope: WHITE, walls: [{}, { holes: (s) => [door(s.long - 1.4, s.long - 0.5, 9.8, 11.5)] }, { holes: () => [win(1.6, 2.9, 10.5, 11.4)] }] });
  gabledCross(m, M, { way: -1, mid: 1.6, half: 2.7, from: -14.4, to: -20.2, top: 13.5, eave: [2.95, 11.95], foot: FOOT, cover: COVER, slates: SLATES, crest: RIDGE, fascia: WHITE, spout: WHITE, seed: 9, walls: { low: { look: CREAM, holes: [win(-18.5, -17.2, 10.4, 11.5)] }, high: { look: CREAM, holes: [win(-18.5, -17.2, 10.4, 11.5)] }, end: { look: CREAM, holes: [win(0.9, 2.3, 10.5, 11.6)] } } });
  // the low slope of slates against the back wall, and the small room off the south end (P125 sees its white front)
  m.flat(M, [[9.9, -9.0, 12.3], [14.0, -9.0, 12.3], [14.0, -11.5, 11.4], [9.9, -11.5, 11.4]], [0, -0.35, 1], { ...COVER, whole: true }); m.wall(M.back(0, 0), { u0: -14.0, u1: -9.9, o: 11.35, y0: FOOT, top: [[-14.0, 11.42], [-9.9, 11.42]], look: CREAM, holes: m.level > 0.5 ? [win(-12.7, -11.5, 10.1, 11.1)] : [] }); for (const [u, s] of [[9.9, -1], [14.0, 1]]) m.flat(M, [[u, BACK, FOOT], [u, -11.35, FOOT], [u, -11.35, 11.42], [u, BACK, 12.25]], [s, 0, 0], CREAM);
  gabledBlock(m, M, { u0: 14.5, u1: 17.7, ridge: [-10.1, 12.6], front: { o: -8.5, eave: [-8.3, 11.7] }, back: { o: -11.7, eave: [-11.9, 11.7] }, foot: FOOT, over: [0, 0.1], cover: COVER, slates: SLATES, crest: RIDGE, fascia: WHITE, spout: WHITE, seed: 13, walls: { front: { look: CREAM, holes: [win(15.5, 16.55, 10.55, 11.25, [0.5])] }, right: { look: CREAM }, back: { look: CREAM }, left: { look: CREAM } } });
}
// The low white shed at its south end.
function lowShed(m) {
  const a = 14.56, b = 18.0, o0 = -4.2, o1 = 0.7, y = (o) => 10.5 + ((10.86 - 10.5) * (o - o1)) / (o0 - o1), F = of('render', 0xf0f0ea), plan = ring(M, [[a, o1], [b, o1], [b, o0], [a, o0]]);
  flatBlock(m, plan, { y0: 8.3, top: 10.35, look: F, sunk: 0, cope: F, roof: FELT, walls: [{}, { holes: (s) => [door(s.long - 2.0, s.long - 1.1, 9.1, 10.3, { leaf: 'plank' })] }] });
  m.flat(M, [[a - 0.1, o1 + 0.12, y(o1) + 0.05], [b + 0.1, o1 + 0.12, y(o1) + 0.05], [b + 0.1, o0 - 0.1, y(o0) + 0.05], [a - 0.1, o0 - 0.1, y(o0) + 0.05]], [0, 0.07, 1], { ...of('concrete', 0xb9bab4), whole: true }); m.box(M, a - 0.1, b + 0.1, o1 + 0.04, o1 + 0.13, 10.3, 10.55, WHITE, { under: true }); for (const [u, s] of [[a - 0.1, -1], [b + 0.1, 1]]) m.flat(M, [[u, o0 - 0.1, 10.3], [u, o1 + 0.12, 10.3], [u, o1 + 0.12, y(o1) + 0.05], [u, o0 - 0.1, y(o0) + 0.05]], [s, 0, 0], WHITE); m.flat(M.back(0, 0), [[-b - 0.1, -o0 + 0.1, 10.3], [-a + 0.1, -o0 + 0.1, 10.3], [-a + 0.1, -o0 + 0.1, y(o0) + 0.05], [-b - 0.1, -o0 + 0.1, y(o0) + 0.05]], [0, 1, 0], WHITE);
}

// ---- the house on the rise. u runs along its west side from the north end, o out to the west, the sea
const R = new Frame(965.5, -998.4, 0, 1), LONG = 14.5, CROWN = [0, 18.0], WEST = [5.0, 15.02], EAST = [-5.0, 15.25], DOWN = 7.6, GREY = of('slate', 0x6a6d72);
function riseHouse(m) {
  const panes = [0.34, 0.67], RS = { ...SLATES, slate: [0x6a6d72, 0x73767a, 0x62656b, 0x797b7c] };
  gabledBlock(m, R, { u0: 0, u1: LONG, ridge: CROWN, front: { o: 4.9, eave: WEST }, back: { o: -4.9, eave: EAST }, foot: DOWN, over: [0.08, 0.08], cover: GREY, slates: RS, crest: RIDGE, barge: { look: WHITE, high: 0.14 }, fascia: WHITE, spout: WHITE, seed: 21, walls: {
    front: { look: CREAM, foot: 14 }, left: { look: CREAM, holes: [win(-0.7, 0.7, 15.4, 16.6)] }, right: { look: CREAM, holes: [win(-0.7, 0.7, 15.4, 16.6), win(-3.6, -2.2, 13.2, 14.4)] },
    back: { look: CREAM, holes: [win(1.6, 3.0, 12.7, 13.9), win(5.6, 7.0, 12.7, 13.9), win(9.6, 11.0, 13.3, 14.4), win(1.6, 3.0, 9.9, 11.1)] } } });
  for (const [u0, u1, s, o] of [[2.7, 6.1, 1, 3.55], [8.6, 11.6, 1, 3.55], [2.7, 5.4, -1, 3.7], [8.9, 12.4, -1, 3.7]]) { const f = s > 0 ? R : R.back(0, 0), a = s > 0 ? u0 : -u1, b = s > 0 ? u1 : -u0; boxDormer(m, f, { u0: a, u1: b, o, foot: 15.7, lid: 17.35, slope: [[0, CROWN[1]], [5, s > 0 ? WEST[1] : EAST[1]]], holes: [win(a + 0.3, b - 0.3, 16.1, 17.2, panes)], look: WHITE, cheeks: GREY, edge: WHITE, cover: FELT, over: 0.12 }); }
  // the lower rooms run on to the west and north under flat roofs
  flatBlock(m, ring(R, [[-2.6, 7.4], [LONG - 0.1, 7.4], [LONG - 0.1, 4.4], [-2.6, 4.4]]), { y0: DOWN, top: 14.72, look: CREAM, sunk: 0.05, roof: FELT, cope: WHITE, walls: [{ holes: () => [win(1.2, 2.6, 12.3, 13.7), win(4.2, 6.6, 12.3, 13.7, panes), { ...win(8.0, 10.4, 12.3, 13.9, panes) }, win(12.6, 14.2, 12.9, 13.9), win(1.2, 2.6, 9.4, 10.7), door(4.6, 5.5, 8.9, 11.0), win(7.0, 9.0, 9.9, 11.1, [0.5])] }] });
  flatBlock(m, ring(R, [[-2.6, 4.4], [0, 4.4], [0, 0.5], [-2.6, 0.5]]), { y0: DOWN, top: 14.72, look: CREAM, sunk: 0.05, roof: FELT, cope: WHITE, walls: [{}, {}, {}, { holes: (s) => [win(1.1, 2.5, 12.3, 13.6), win(1.1, 2.5, 9.5, 10.7)].filter((h) => h.u1 < s.long) }] });
  // the wing to the north-east, under a low ridge
  wing(m);
}
function wing(m) { // its own frame: u from its east end to the west along the north side
  const N = new Frame(976.3, -1003.1, -1, 0); gabledBlock(m, N, { u0: 0, u1: 10.8, ridge: [-2.3, 14.35], front: { o: 0, eave: [0.2, 13.55] }, back: { o: -4.7, eave: [-4.9, 13.55] }, foot: DOWN, over: [0.1, 0], cover: GREY, slates: SLATES, crest: RIDGE, barge: { look: WHITE, high: 0.12 }, fascia: WHITE, spout: WHITE, seed: 27, walls: { front: { look: CREAM, holes: [win(1.4, 2.8, 11.6, 12.9), win(4.6, 6.0, 11.6, 12.9), win(7.8, 9.2, 11.6, 12.9), win(1.4, 2.8, 9.2, 10.4), door(5.0, 5.9, 8.75, 10.8), win(7.8, 9.2, 9.2, 10.4)] }, left: { look: CREAM, holes: [win(-3.0, -1.7, 11.6, 12.9)] }, right: { look: CREAM }, back: { look: CREAM } } });
}

// ---- the shed in the garden: brown boards under one slope of pale sheets, higher at its back
const S = new Frame(929.83, -999.78, -0.1151, -0.9934), SHEETS = of('concrete', 0xb9bdbb), BOARDS = hexes([0x5f554c, 0x675c52, 0x574e46, 0x6d6157]);
function shed(m) {
  const w = 3.4, d = -4.7, low = 11.05, high = 11.78, foot = 8.7, look = of('boards', 0x5f554c), P = (g, u0, u1, o, top, seed, holes = []) => uprightBoards(m, g, { u0, u1, o, y0: foot, top, holes, tones: [0x5f554c, 0x675c52, 0x574e46, 0x6d6157], look, wide: 0.15, seed });
  P(S, 0, w, 0, [[0, low - 0.06], [w, low - 0.06]], 1, [{ u0: 1.2, u1: 2.1, y0: 9.3, y1: 10.95, style: 'door', leaf: 'plank', paint: look, step: false, sill: false, deep: 0.04 }]); P(S.back(0, 0), -w, 0, -d, [[-w, high - 0.06], [0, high - 0.06]], 2); P(S.across(0, 0, -1), d, 0, 0, [[d, high - 0.06], [0, low - 0.06]], 3); P(S.across(w, 0, 1), 0, -d, 0, [[0, low - 0.06], [-d, high - 0.06]], 4);
  corrugated(m, S, { u0: -0.12, u1: w + 0.12, o0: d - 0.15, y0: high + 0.01, o1: 0.2, y1: low - 0.03 }, SHEETS, { seed: 3, grown: null }); const PALE = gloss(0xc9ccc8);
  for (const [u, s] of [[-0.12, -1], [w + 0.12, 1]]) m.flat(S, [[u, d - 0.15, high - 0.14], [u, 0.2, low - 0.18], [u, 0.2, low - 0.02], [u, d - 0.15, high + 0.02]], [s, 0, 0], { ...look, whole: true }); m.box(S, -0.05, 0.05, -0.05, 0.05, foot, low - 0.1, PALE, { under: true });
}

// The greenhouse beside it: ribbed clear sheets gone pale, white sides, its gable of bare timber and glass.
const G = new Frame(936.37, -1000.75, -0.2679, -0.9634);
function greenhouse(m) {
  const w = 3.2, d = -4.9, mid = w / 2, top = 11.79, eave = 10.5, foot = 8.6, WOOD = of('boards', 0x9a7a52), SKIN = of('concrete', 0xcfd6d4), fine = m.level > 1, roof = (way) => { const g = G.across(mid, 0, way), s = Math.sign((g.at(1, 0, 0)[0] - g.at(0, 0, 0)[0]) * G.n[0] + (g.at(1, 0, 0)[2] - g.at(0, 0, 0)[2]) * G.n[1]), a = Math.min(s * (d - 0.1), s * 0.2), b = Math.max(s * (d - 0.1), s * 0.2); corrugated(m, g, { u0: a, u1: b, o0: 0, y0: top, o1: mid + 0.16, y1: eave - 0.1 }, SKIN, { pitch: 0.3, deep: 0.03, seed: 4 + way, vary: 0.06, under: of('render', 0xb9c2c0) }); };
  for (const way of [-1, 1]) roof(way); m.box(G, mid - 0.07, mid + 0.07, d - 0.1, 0.22, top + 0.0, top + 0.07, SHEETS);
  m.flat(G, [[0, d, foot], [0, 0, foot], [0, 0, eave], [0, d, eave]], [-1, 0, 0], WHITE); m.flat(G, [[w, d, foot], [w, 0, foot], [w, 0, eave], [w, d, eave]], [1, 0, 0], WHITE); m.flat(G, [[0, d, foot], [w, d, foot], [w, d, eave], [mid, d, top - 0.03], [0, d, eave]], [0, -1, 0], WHITE);
  const line = [[0, eave], [mid, top - 0.04], [w, eave]]; if (!fine) { m.flat(G, [[0, 0, foot], [w, 0, foot], [w, 0, eave], [mid, 0, top - 0.04], [0, 0, eave]], [0, 1, 0], of('boards', 0x6b5a46)); return; }
  m.flat(G, [[0, 0, foot], [w, 0, foot], [w, 0, 9.55], [0, 0, 9.55]], [0, 1, 0], WOOD); glazing(m, G, 0, { u0: 0, u1: w, y0: 9.55, top: line, at: [0.55, 1.1, 2.1, 2.65], rails: [10.72], look: WOOD, w: 0.09, seed: 8, bare: true });
  for (const [q, s] of [[0, 1], [w, -1]]) m.flat(G, [[q - s * 0.16, 0.21, eave - 0.3], [mid, 0.21, top - 0.12], [mid, 0.21, top + 0.04], [q - s * 0.16, 0.21, eave - 0.1]], [0, 1, 0], of('concrete', 0x9fb0b8));
}

export const PORTHLOO_UPPER = { 233103584: built(longHouse), 1140836855: built(roomsBehind), 1140836854: built(lowShed), 233113392: built(riseHouse), 1140836845: built(shed), 1140836844: built(greenhouse) };

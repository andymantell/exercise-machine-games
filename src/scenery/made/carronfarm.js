// Carron Farm, Higher Town, St Martin's: the farmhouse of pale granite blocks with its glazed porch, and the red-tiled barns and open shed behind it.
// Read from P838 (2019, the yard), with P224, P840, P337, P54 and P1434 from further off, solved together with the laser survey (photo-tools/house).
// M, the farmhouse: u along its front from the west corner, o out (south-east) from it. S, the barns: u east along their north side, o south from it. Metres over mean sea.
// Judged: everything behind the farmhouse but its roofs (the survey's), the barns' north sides and insides, the lean-to's far wall.
import { ridge } from '../kit.js';
import { blunt, hewn, oldwall } from '../hewn.js';
import { Frame } from '../parts.js';
import { lichen, pantiles, slated } from '../recipes.js';
import { built, edged, gloss, hexes, of, outward, tint } from '../kit/basics.js';
import { laidStack } from '../kit/chimneys.js';
import { bentPipe, ovalSign } from '../kit/fittings.js';
import { boxPlanter } from '../kit/furniture.js';
import { wallFlue } from '../kit/metal.js';
import { grow, hedgeAlong, set } from '../kit/planting.js';
import { flatRoom, hippedPorch } from '../kit/porches.js';
import { solarPanels } from '../kit/roofs.js';
import { gabledBlock, laidWall, tonedBoards } from '../kit/walls.js';
import { boxSash, casement, sills } from '../kit/windows.js';
import { cobbleTopWall, roughWall } from '../kit/yardwalls.js';
import { boulder, corrugated } from '../kit.js';

const M = new Frame(2869.36, -5391.43, 0.8648, -0.5021), S = new Frame(2832.67, -5407.09, 0.9638, -0.2665), J = 5.3, L = 14.76, WING = M.across(13.31, 0, 1), box = edged(0.006);
const BROWN = gloss(0x3b2a24, 'brown'), GREY = gloss(0xb9bcb8, 'grey'), FASCIA = of('boards', 0xa9a79f), BLACK = of('boards', 0x2b2a29), PALE = of('concrete', 0xa39a8b), RENDER = of('render', 0x6f675c), TIMBER = of('boards', 0x8d8272);
// the front, big squared blocks close together; the gable and what is behind, brown stones in broad smeared pointing; the yard's walls
const BLOCKS = { tones: hexes([0x968d7e, 0x8b8375, 0x9f9688, 0x827a6e, 0x958877, 0x8d887f]), look: of('squared', 0x908779), mortar: of('concrete', 0x736c60), high: [0.3, 0.52], long: [0.42, 1.15], rag: 0.02, joint: 0.01, swell: 0.012, rough: 0.012, split: 0.1, vary: 0.17 };
const RUBBLE = { tones: hexes([0x67594d, 0x5b4e44, 0x736454, 0x6c5e54, 0x5f544d, 0x7a6c5c]), look: of('coursed', 0x73685c), mortar: of('concrete', 0x8e877b), high: [0.17, 0.36], long: [0.22, 0.66], rag: 0.035, joint: 0.022, swell: 0.014, rough: 0.014, split: 0.22, vary: 0.24 };
const WALL = { hewn: { tones: BLOCKS.tones, mortar: BLOCKS.mortar, high: [0.34, 0.52], long: [1.1, 2.7], slips: 0.3, joint: 0.01, pale: 0.16, cell: 0.13 }, stone: BLOCKS, look: BLOCKS.look }, GABLE = { hewn: { tones: RUBBLE.tones, mortar: RUBBLE.mortar, high: [0.15, 0.37], long: [0.95, 2.0], slips: 0.6, joint: 0.045, pale: 0.1, cell: 0.1 }, stone: RUBBLE, look: RUBBLE.look };
const YARD = { tones: hexes([0x706655, 0x655b4a, 0x796f5d, 0x5a5244, 0x6c5f4e]), look: of('coursed', 0x685e4e), mortar: of('concrete', 0x4a4236), high: [0.16, 0.34], long: [0.25, 0.8], rag: 0.05, joint: 0.016, swell: 0.026, rough: 0.022, split: 0.3, vary: 0.28 };
const BARN = { tones: hexes([0x84786d, 0x766b62, 0x8f8379, 0x6c6158, 0x7d705f]), look: of('coursed', 0x7c7268), mortar: of('concrete', 0x70665c), high: [0.18, 0.36], long: [0.24, 0.7], rag: 0.05, joint: 0.012, swell: 0.014, rough: 0.012, split: 0.3, vary: 0.24 };
const COVER = of('slate', 0x57565a), SLATE = { slate: [0x565559, 0x5f5e61, 0x4d4c50, 0x666466], growth: [0x8c6f3c, 0x9a7a40, 0x7d7050], wide: 0.27, gauge: 0.2, vary: 0.16 }, CREST = of('concrete', 0xa37f55);
const CLAY = { clay: [0x884939, 0x7e4234, 0x925240, 0x743d30], growth: [0x936243, 0x86583c, 0x735745] }, TILED = of('pantile', 0x86493a), BUFF = of('render', 0xb0956c), STONECAP = of('concrete', 0x88806f);
const sash = (u0, u1, y0, y1, deep = 0.24, more) => boxSash(u0, u1, y0, y1, 2, { paint: BROWN, deep, frame: 0.08, ...more });
const tiles = (m, f, { u0, u1, top, foot, seed }) => pantiles(m, f, { u0, u1, top, foot, ...CLAY, grown: lichen({ ridge: 0.45, all: 0.14, seed }), seed });

function farmhouse(m) {
  const ups = [sash(7.0, 7.85, 24.03, 24.9), sash(9.25, 9.95, 24.13, 25.1), sash(11.6, 12.5, 23.65, 24.78)], low = [sash(11.62, 12.58, 21.75, 23.08)], left = [sash(1.95, 2.85, 24.1, 24.88), sash(1.92, 2.85, 22.3, 23.28)];
  const roof = { cover: COVER, crest: CREST, spout: GREY, fascia: FASCIA, barge: { look: BLACK, high: 0.22 } };
  gabledBlock(m, M, { ...roof, u0: J, u1: L, ridge: [-2.49, 27.2], front: { o: 0, eave: [0.16, 25.36] }, back: { o: -4.37, eave: [-4.52, 25.56] }, foot: 20.9, over: [0.02, 0.1], slates: { ...SLATE, grown: lichen({ ridge: 0.75, all: 0.05, long: L - J, seed: 4 }) }, seed: 5, walls: {
    front: { ...WALL, block: PALE, holes: [...ups, ...low] }, back: { look: RUBBLE.look, foot: 22 }, left: { look: BLOCKS.look, foot: 24.9 },
    right: { ...GABLE, block: of('concrete', 0x8d8272), blocks: [[-0.62, 0, 21.1, 21.5], [-0.4, 0, 21.52, 21.95], [-0.7, 0, 21.97, 22.38], [-0.42, 0, 22.4, 22.86], [-0.75, 0, 22.88, 23.3], [-0.45, 0, 23.32, 23.78], [-0.66, 0, 23.8, 24.2], [-0.4, 0, 24.22, 24.66], [-0.6, 0, 24.68, 25.04]] } } });
  gabledBlock(m, M, { ...roof, u0: 0, u1: J, ridge: [-2.49, 26.92], front: { o: 0, eave: [0.16, 25.14] }, back: { o: -4.37, eave: [-4.52, 25.3] }, foot: 20.9, over: [0.08, 0], slates: { ...SLATE, grown: lichen({ ridge: 0.6, all: 0.05, long: J, seed: 9 }) }, seed: 11, walls: {
    front: { ...WALL, holes: left }, back: { look: RUBBLE.look, foot: 22 }, left: { look: of('limewash', 0xe4ddcb) } } });
  sills(m, M, [...left, ...low, ups[0], ups[1]], PALE, 0.07); if (m.level > 0.5) box(m, M, 11.35, 12.58, -0.1, 0.13, 23.49, 23.65, PALE);
  if (m.level > 1) bentPipe(m, M, [[J + 0.04, 0.2, 25.2], [J + 0.04, 0.09, 25.0], [J + 0.04, 0.09, 21.5]], GREY, 0.045);
  // the chimneys: a rendered one on the west gable, the stone one over the join
  laidStack(m, M, { u0: 0.02, u1: 0.68, o0: -2.95, o1: -2.05, y0: 26.1, y1: 27.9 }, { look: of('render', 0x847e73) }, { look: STONECAP, high: 0.16, over: 0.06 }, [[0.35, -2.5, 'ringed']], BUFF, 21);
  laidStack(m, M, { u0: 4.6, u1: 5.45, o0: -2.88, o1: -2.06, y0: 26.1, y1: 27.55 }, { stone: { ...BLOCKS, high: [0.2, 0.3], long: [0.3, 0.5] }, look: BLOCKS.look }, { look: STONECAP, high: 0.42, over: 0.05 }, [[5.02, -2.47, 'ringed']], BUFF, 24);
  hippedPorch(m, M, { u0: 8.55, u1: 11.3, out: 1.75, foot: 20.9, sill: 21.78, rail: 22.43, head: 22.94, eave: 23.06, over: 0.24, top: 24.12, crest: [9.55, 10.6], lights: [8, 3, 5], wall: RENDER, door: [1, 0.16, 0.92, 21.27, 22.94] });
  wallFlue(m, M, 11.44, { off: 0.12, y0: 21.3, bend: 24.9, clear: 0.3, aside: -0.05, y1: 26.3, clips: [22.95, 23.85, 24.6] });
  oval(m);
}
// The little enamelled sign by the window: a pale sky over a blue sea, and something orange between them, too small in P838 to read.
function oval(m) { ovalSign(m, M, 13.08, 0.03, 22.6, [0.52, 0.36], { face: gloss(0xc9d6dc) }); if (m.level < 2) return; const e = (v, k) => 0.245 * k * Math.sqrt(Math.max(0, 1 - ((v - 22.6) / 0.168) ** 2)), strip = (a, b, look, k, o) => m.flat(M, [[13.08 - e(a, k), o, a], [13.08 + e(a, k), o, a], [13.08 + e(b, k), o, b], [13.08 - e(b, k), o, b]], [0, 1, 0], look); strip(22.5, 22.56, gloss(0x35618a), 0.96, 0.052); strip(22.45, 22.5, gloss(0x35618a), 0.96, 0.052); strip(22.57, 22.64, gloss(0xc77a3a), 0.8, 0.052); }

// The wing that runs back from the east end, its rendered face to the yard, and what leans on it.
function wing(m) {
  const win = casement(1.54, 2.49, 23.5, 24.85, { split: [], vent: [0.44] }, { paint: BROWN, deep: 0.12, frame: 0.085 }), slates = { ...SLATE, grown: lichen({ ridge: 0.9, all: 0.05, long: 5, seed: 7 }) };
  gabledBlock(m, WING, { u0: 5.02, u1: 10, ridge: [0, 26.96], front: { o: 2.93, eave: [3.05, 24.86] }, back: { o: -2.3, eave: [-2.42, 25.28] }, foot: 21.2, over: [0.05, 0.08], cover: COVER, slates, crest: CREST, spout: GREY, seed: 31, barge: { look: of('render', 0x7f7b71), high: 0.12 }, walls: { front: { look: RENDER }, back: { look: RUBBLE.look }, left: { look: RENDER, holes: [win], drip: null }, right: { look: RUBBLE.look } } });
  // its roof goes on over the house's back slope, and the gable's stones up to it
  for (const s of [1, -1]) { const e = s > 0 ? [1.4, 25.99] : [-2.42, 25.28], t = [0, 26.93]; if (m.level > 2) slated(m, WING, { left: () => 2.75, right: () => 5.0, top: t, foot: e, ...slates, seed: 35 + s }); else m.flat(WING, [[2.75, t[0], t[1] - 0.03], [5.0, t[0], t[1] - 0.03], [5.0, e[0], e[1] - 0.03], [2.75, e[0], e[1] - 0.03]], [0, s * 0.7, 1], COVER); } if (m.level > 2) ridge(m, WING, 2.75, 5.0, 0, 27.0, 0.7, CREST, { r: 0.12, long: 0.42 });
  { const { g, s } = outward(M, L, 1); laidWall(m, g, { u0: Math.min(s * -5.02, s * -4.37), u1: Math.max(s * -5.02, s * -4.37), y0: 21.2, top: [[Math.min(s * -5.02, s * -4.37), 25.6], [Math.max(s * -5.02, s * -4.37), 25.6]] }, GABLE, 1, 41); }
  if (m.level > 1) { bentPipe(m, M, [[14.8, -4.94, 25.95], [16.5, -4.94, 24.8]], gloss(0x8a8c87, 'grey'), 0.05); m.box(M, 15.85, 16.3, -5.02, -4.985, 23.4, 23.46, PALE); box(m, M, 14.78, 15.87, -5.1, -4.95, 23.42, 23.5, PALE); }
  laidStack(m, M, { u0: 12.9, u1: 13.72, o0: -10.0, o1: -9.35, y0: 26.2, y1: 28.0 }, { stone: { ...BLOCKS, high: [0.2, 0.3], long: [0.3, 0.5] }, look: BLOCKS.look }, { look: STONECAP, high: 0.16, over: 0.07 }, [[13.31, -9.67, 'red']], BUFF, 44);
  // the shed on its east side: old sheets, rubble under them, a dark red post at the corner
  const E = M.across(16.25, 0, 1), W = 2.75, y = (o) => 24.92 - (o * 0.62) / W, a = 5.1, b = 9.9, front = (o) => [[16.25, y(0) - 0.12], [16.25 + W, y(W) - 0.12]];
  corrugated(m, E, { u0: a - 0.28, u1: b + 0.1, o0: -0.02, y0: y(0), o1: W + 0.18, y1: y(W + 0.18) }, of('sheet', 0x8d7c6a), { seed: 4 }); laidWall(m, M, { u0: 16.25, u1: 16.25 + W, o: -a, y0: 21.3, top: front() }, { stone: YARD }, 1, 47);
  laidWall(m, outward(M, 16.25 + W, 1).g, { u0: a, u1: b, y0: 21.3, top: [[a, y(W) - 0.12], [b, y(W) - 0.12]] }, { look: YARD.look }, 1, 48); m.wall(M.back(0, -b), { u0: -16.25 - W, u1: -16.25, y0: 21.3, top: front().map(([u, v]) => [-u, v]).reverse(), look: YARD.look });
  m.flat(M, [[16.2, -a + 0.3, y(0) - 0.01], [16.43 + W, -a + 0.3, y(W + 0.18) - 0.01], [16.43 + W, -a + 0.3, y(W + 0.18) - 0.18], [16.2, -a + 0.3, y(0) - 0.19]], [0, 1, 0], TIMBER); if (m.level > 1) m.box(M, 16.38, 16.46, -a + 0.02, -a + 0.1, 21.4, 24.72, gloss(0x3c1d19, 'brown'), { back: true });
  // behind the house: a long slated lean-to, and a low flat-roofed building at the west end
  const R = [[-4.3, 25.1], [-7.0, 23.55]], q = { slates: { ...SLATE, grown: lichen({ ridge: 0.1, all: 0.12, seed: 3 }) } }; if (m.level > 2) slated(m, M, { left: () => 1.4, right: () => 10.95, top: R[0], foot: R[1], ...q.slates, seed: 51 }); else m.flat(M, [[1.4, ...R[0]], [10.95, ...R[0]], [10.95, ...R[1]], [1.4, ...R[1]]], [0, -0.5, 1], COVER);
  m.wall(M.back(0, -6.85), { u0: -10.85, u1: -1.5, y0: 21.4, top: [[-10.85, 23.6], [-1.5, 23.6]], look: RUBBLE.look, holes: [casement(-9.4, -8.3, 22.4, 23.3, 2), casement(-4.6, -3.5, 22.4, 23.3, 2)] }); { const { g } = outward(M, 1.5, -1), p = [[-6.85, 23.55], [-4.3, 25.02]]; m.wall(g, { u0: p[0][0], u1: p[1][0], y0: 21.4, top: p, look: RUBBLE.look }); }
  flatRoom(m, M, -0.6, 4, 6.9, 10.8, 21.2, 24.4, RENDER); m.wall(M, { u0: -0.6, u1: 4, o: -6.9, y0: 21.2, top: [[-0.6, 24.3], [4, 24.3]], look: RENDER });
}

// The barns: two under red tiles, a low link between them, a flat-roofed shed of boards before the first, and the open shed with the sun panels.
function barns(m) {
  const red = { cover: TILED, lay: tiles, crest: of('render', 0x9c5c42), barge: { look: of('concrete', 0xb0a48f), high: 0.13 }, spout: gloss(0x4a4844, 'grey') }, stone = { stone: BARN, look: BARN.look }, hole = (u0, u1, y0, y1) => ({ u0, u1, y0, y1, style: 'one', paint: of('boards', 0x3a342e), frame: 0.05, deep: 0.28, sill: false });
  gabledBlock(m, S, { ...red, u0: 0.31, u1: 7.15, ridge: [2.42, 28.82], front: { o: 4.58, eave: [4.7, 26.74] }, back: { o: 0.3, eave: [0.17, 26.78] }, foot: 24.0, over: [0.05, 0.05], seed: 61, walls: { front: stone, back: { look: BARN.look }, left: { look: BARN.look }, right: { look: BARN.look } } });
  const B = S.across(12.04, 0, -1); gabledBlock(m, B, { ...red, u0: 0, u1: 11.12, ridge: [0, 29.4], front: { o: 2.56, eave: [2.68, 27.79] }, back: { o: -2.47, eave: [-2.6, 27.84] }, foot: 23.7, over: [0.05, 0.06], seed: 67, walls: { front: { look: BARN.look }, back: { look: BARN.look }, left: { look: BARN.look }, right: { ...stone, holes: [hole(-0.4, 0.42, 27.72, 28.22), hole(-0.08, 0.45, 26.6, 27.15), hole(-1.85, -1.3, 26.5, 27.05)] } } });
  const dark = of('concrete', 0x1f1c19), white = of('render', 0xe3e1da), dull = of('sheet', 0x77756f), old = of('boards', 0x93887a);
  // the link, open to the yard
  m.box(S, 7.1, 9.55, 1.0, 4.1, 26.45, 26.72, white, { under: true, back: true }); m.flat(S, [[7.15, 3.1, 24], [9.5, 3.1, 24], [9.5, 3.1, 26.45], [7.15, 3.1, 26.45]], [0, 1, 0], dark); m.wall(S.back(0, 1.05), { u0: -9.5, u1: -7.15, y0: 24, top: [[-9.5, 26.45], [-7.15, 26.45]], look: BARN.look });
  // the shed of boards: closed to the south, open on its east side
  m.box(S, -0.05, 4.1, 4.5, 11.1, 26.22, 26.42, dull, { under: true, back: true }); if (m.level > 1) m.box(S, -0.08, 4.13, 11.05, 11.14, 26.18, 26.44, white, { under: true });
  tonedBoards(m, S, { u0: 0, u1: 4, o: 11, y0: 23.6, top: 26.22, hex: 0xb09c80, seed: 5, wide: 0.17 }); m.wall(outward(S, 0, -1).g, { ...span(S, 0, -1, 4.6, 11), y0: 23.6, top: span(S, 0, -1, 4.6, 11).top(26.22), look: old });
  { const p = span(S, 3.1, 1, 4.6, 10.95), g = outward(S, 3.1, 1).g; m.flat(g, [[p.u0, 0, 23.6], [p.u1, 0, 23.6], [p.u1, 0, 26.22], [p.u0, 0, 26.22]], [0, 1, 0], dark); for (const o of [6.7, 8.85]) m.box(S, 3.86, 4, o - 0.07, o + 0.07, 23.6, 26.22, old, { back: true }); }
  // the open shed: a sheet roof falling to the south, boards on its south side, nothing on its east
  const a = 14.95, b = 22.6, o0 = 0.95, o1 = 7.4, y = (o) => 27.9 - ((o - 1) * 0.6) / 6.31; corrugated(m, S, { u0: a, u1: b, o0, y0: y(o0), o1, y1: y(o1) }, { ...of('sheet', 0xdad9d3) }, { pitch: 0.15, deep: 0.03, seed: 2, vary: 0.06 });
  solarPanels(m, S, { u0: 16.35, u1: b - 0.1, top: [1.2, y(1.2) + 0.02], foot: [6.1, y(6.1) + 0.02], across: 4, down: 4 });
  for (const [u, w] of [[a - 0.01, -1], [b + 0.01, 1]]) m.flat(S, [[u, o0, y(o0) + 0.03], [u, o1, y(o1) + 0.03], [u, o1, y(o1) - 0.25], [u, o0, y(o0) - 0.25]], [w, 0, 0], white); for (const [o, w] of [[o0 - 0.01, -1], [o1 + 0.01, 1]]) m.flat(S, [[a, o, y(o) + 0.02], [b, o, y(o) + 0.02], [b, o, y(o) - 0.24], [a, o, y(o) - 0.24]], [0, w, 0], white);
  tonedBoards(m, S, { u0: 16, u1: 22.3, o: 7.25, y0: 23.6, top: y(7.25) - 0.05, hex: 0x8f8578, seed: 9, wide: 0.2 });
  m.wall(S.back(0, 1.0), { u0: -22.5, u1: -a, y0: 24, top: [[-22.5, y(1) - 0.02], [-a, y(1) - 0.02]], look: old }); { const p = span(S, a + 0.05, -1, 1, 7.25), g = outward(S, a + 0.05, -1).g; m.wall(g, { u0: p.u0, u1: p.u1, y0: 23.6, top: p.top(y(7.25) - 0.04), look: old }); }
  m.flat(S, [[a + 0.1, 1.2, 23.8], [a + 0.1, 1.2, 27.7], [b - 0.1, 1.2, 27.7], [b - 0.1, 1.2, 23.8]], [0, 1, 0], dark); for (const o of [1.1, 4.1, 7.15]) m.box(S, b - 0.22, b - 0.04, o - 0.09, o + 0.09, 23.6, y(o) - 0.02, old, { back: true }); m.box(S, b - 0.2, b - 0.06, 1.05, 7.2, y(7.2) - 0.32, y(7.2) - 0.08, of('boards', 0xb8ae9b), { under: true, back: true });
}
// The stretch from o = p to q of a wall that faces along u at `u`, in that wall's own frame.
function span(f, u, way, p, q) { const { s } = outward(f, u, way), u0 = Math.min(s * p, s * q), u1 = Math.max(s * p, s * q); return { u0, u1, top: (y) => [[u0, y], [u1, y]] }; }

const END = hexes([0x8d8373, 0x948a7a, 0x867c6d, 0x918778]);
// The yard before the gable: the end of the garden wall, built of great stones with a round head, and rubble on from it.
function yard(m) {
  if (m.level < 1) { m.box(M, 16.7, 22, -1.9, -1.35, 20.8, 23.15, YARD.look, { back: true }); return; }
  const near = m.level > 2, [x, , z] = M.at(16.95, -1.3, 0), g = new Frame(x, z, ...M.t), big = [0x6f6659, 0x7b7163, 0x665d51, 0x857a6b].map((h) => of('concrete', h));
  const great = [[0.5, 1.5, 20.9, 21.38], [0.48, 1.35, 21.92, 22.38], [0.5, 1.75, 21.4, 21.9], [0.5, 1.95, 22.4, 22.9], [1.38, 2.0, 21.94, 22.36]].map(([u0, u1, y0, y1]) => ({ u0, u1, y0, y1 })), top = [[0.46, 23.0], [2.6, 23.08], [6.2, 23.3]];
  roughWall(m, g, [[0.4, -0.04, 21.1, 23.1], [2.6, -0.04, 21.2, 23.15], [6.2, -0.04, 21.5, 23.35]], { thick: 0.48, how: YARD, seed: 6 }); // its back and its top; the face to the yard goes before it
  if (near) { oldwall(m, g, { u0: 0.46, u1: 6.2, y0: 20.9, top }, { tones: YARD.tones, mortar: YARD.mortar, high: [0.1, 0.26], long: [1.2, 3.2], slips: 0.7, joint: 0.018, pale: 0.12, moss: 0.15, cell: 0.1, seed: 8, skip: great }); great.forEach((q, i) => hewn(m, g, blunt(q.u0, q.u1, q.y0, q.y1, i + 2), big[i % 4], { seed: i * 2.3 + 1, pale: 0.1, moss: 0.1, out: 0.03, cell: 0.08 })); }
  // the end of it: one block on another, squared and worn, a round one on top
  [[0, 0.5, 20.9, 21.42], [0.02, 0.45, 21.43, 22.0], [0.0, 0.49, 22.01, 22.45], [0.03, 0.47, 22.46, 22.98]].forEach(([a, b, y, v], i) => { if (!near) { box(m, g, a, b, -0.55, 0.03, y, v, big[(i + 1) % 4]); return; } m.box(g, a + 0.03, b - 0.02, -0.53, 0.0, y, v, big[0], { back: true }); hewn(m, g, blunt(a, b, y, v, i + 9), { color: END[i] }, { seed: i * 3.7, out: 0.03, pale: 0.3, cell: 0.07 }); const E = outward(g, a, -1).g; hewn(m, E, blunt(-0.03, 0.55, y, v, i + 5), { color: END[i] }, { seed: i * 2.9 + 4, out: 0.0, pale: 0.35, cell: 0.07 }); });
  boulder(m, g, 0.25, -0.26, 23.08, [0.48, 0.58, 0.66], 0, 14, { tones: END, sides: near ? [16, 9] : [8, 5], square: 0.6 });
  // the dry wall from the porch round to the lane, and the bush kept clipped behind it, gold on its sunny side
  cobbleTopWall(m, M, [[7.75, 1.95], [7.25, 3.2], [5.4, 4.0], [1.3, 8.0]], { foot: () => 21.15, high: 0.9, wide: 0.5, seed: 3 });
  if (m.level > 0.5) hedgeAlong(m, M, [[5.0, 0.6], [5.1, 2.3]], 21.3, { high: 2.1, wide: 1.9, leaf: 0.6, coat: 1.6, tint: [0xcaa536, 0xd9b53c, 0x8c8434, 0xb89a36], under: 0x3c3a1a });
  if (m.level > 1) { { const h = 0.02; for (const o of [2.45, 2.62, 2.79]) m.box(M, 2.0, 3.5, o, o + 0.14, 21.92 + h, 21.96 + h, of('boards', 0xcdbfa6), { under: true }); m.box(M, 1.95, 3.55, 2.38, 3.0, 21.84, 21.93, gloss(0x2f7a4c, 'green'), { under: true, back: true }); for (const u of [2.1, 3.4]) for (const o of [2.44, 2.94]) m.mesh.bar(M.at(u, o, 21.1), M.at(u, o, 21.86), 0.03, gloss(0x2f7a4c, 'green'), 5); } boxPlanter(m, M, 11.95, 2.3, 21.12, { turn: 0.12 }); set(m, M, [['leafy', 11.95, 2.3, 21.5, 0.42, 1], ['fern', 11.8, 2.4, 21.5, 0.5, 2]]); set(m, g, [[0.8, 0.8, 1], [1.35, 0.9, 2], [1.95, 0.85, 4], [2.5, 0.65, 5], [3.7, 0.85, 1], [4.3, 0.95, 3], [4.95, 0.8, 2]].flatMap(([u, k, t]) => [['valerian', u, -0.16, 23.04, k, t], ['valerian', u + 0.25, 0.02, 23.0, k * 0.55, t + 2], ['freshivy', u + 0.1, 0.02, 23.0 - 0.12 * k, 0.5 * k, t]])); }
}
export const CARRON_FARM = { 233939254: built(farmhouse, wing, yard, (m) => grow(m, 'carronfarm')), 233939250: built(barns, (m) => grow(m, 'carronbarns')) };

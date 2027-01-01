// The Bishop & Wolf, Hugh Town's pub at the foot of Silver Street (OpenStreetMap 232777163), and the shop joined to its right (992433994), as in June 2018 (P1602; Andy's choice, 2026-12-31). Their shapes are from P114 (about 2011, when the shop
// was Woodcock & Mumford's) and P1602, with P113 for the pub's left end; the cameras of all three, with P45 and P1124, were solved together with the fronts, within 1 to 3 pixels.
// Judged: everything behind (plans and heights from the map and the laser survey), the shop's end wall but for its pipe, what lies behind the glass; the shop's right half, which P1602 does not reach: its arch is as in 2011, its second window painted as the first;
// the smaller words on the boards by the door, and the picture on the hanging board beyond its shapes and colours. Left out: cars, the green litter bin, bunting, the day's poster in the front room's window.
// The photographs put the pavement 0.2 m lower than the survey's ground while the roofs agree: all is set 0.15 m higher than measured, and the ground is let down the rest (own/bishopandwolf.json).
// u runs along both fronts, left to right from the street, o out from them; heights are above mean sea level.
import { block, gutter, hippedDormer, rolltiles, shiplap } from '../kit.js';
import { Frame } from '../parts.js';
import { lichen, slated } from '../recipes.js';
import { between, built, gloss, hexes, of, outward, raised } from '../kit/basics.js';
import { lichenedStack, plainPot } from '../kit/chimneys.js';
import { plant } from '../garden.js';
import { bentPipe, hungBoard, sillBox } from '../kit/fittings.js';
import { flowerpot } from '../kit/furniture.js';
import { kerbedPavement } from '../kit/ground.js';
import { lettering } from '../kit/lettering.js';
import { slatedDormer } from '../kit/roofs.js';
import { backBlock, flatBlock, gabledBlock, gabledCross, hungSlates, roundedCorner, uprightBoards } from '../kit/walls.js';
import { archStones, boxSash, roundArch, shopGoods, windowPapers } from '../kit/windows.js';

const F = new Frame(274.71, -521.75, -0.841, -0.541), FOOT = 2.9, UP = 0.15, PL = 12.2, WL = 23.3, P = (u, o) => { const [x, , z] = F.at(u, o, 0); return [x, z]; };
const WHITE = gloss(0xeeefec), BLACK = gloss(0x1e1f21, 'black'), GREY = gloss(0x4b4f52, 'grey'), BROWN = gloss(0x3d2823, 'brown'), IRON = gloss(0x25262a, 'black'), LEAD = of('render', 0x8a8f90), GOLD = gloss(0xe6d9a8, 'cream'), DULLGOLD = gloss(0xa08a58, 'cream'), STEP = of('concrete', 0x7b776f), SLAB = of('concrete', 0x8d826a), CLAY = of('concrete', 0xa04f35), FELT = of('concrete', 0x7b7f80), LIME = of('render', 0xe6e4dc);
// The pub's granite: even blocks in level courses, tan and grey, hardly any joint to be seen.
const STONE = { tones: hexes([0x8f8171, 0x857767, 0x9a8b79, 0x7d7164, 0x94826d, 0xa09282, 0x8a7d70]), look: of('squared', 0x8d7f70), mortar: of('concrete', 0x756a5d), high: [0.29, 0.35], long: [0.5, 1.05], rag: 0.01, joint: 0.006, vary: 0.2, swell: 0.008, rough: 0.008, split: 0.06 }, BACKSTONE = of('squared', 0x8d7f70);
const SLATES = { slate: [0x4b4d50, 0x54565a, 0x434548, 0x5a5b5c], growth: [0x6a6450, 0x625e4c, 0x746a4c], grown: lichen({ ridge: 0.25, all: 0.05, seed: 6 }), wide: 0.26, gauge: 0.18, vary: 0.24, mid: [1.3, 0.9] }, COVER = of('slate', 0x4f5154);

const RIDGE = [-5.2, 12.59], EAVE = [0.15, 8.97], roofAt = (o) => RIDGE[1] - ((RIDGE[1] - EAVE[1]) / (EAVE[0] - RIDGE[0])) * (o - RIDGE[0]);
const upper = (a, b) => boxSash(a, b, 7.5, 8.52, 3, { frame: 0.075, deep: 0.05, style: { net: false } });

function pub(m) {
  const fine = m.level > 1, near = m.level > 2, sashes = [[1.8, 2.63], [3.55, 4.4], [5.6, 6.44], [7.7, 8.55], [9.48, 10.32]].map(([a, b]) => upper(a, b)), bare = { u0: 9.1, u1: 10.25, y0: FOOT, y1: 5.9, style: null, sill: false, deep: 0.02 };
  sashes[3] = { ...sashes[3], style: { split: [], vent: [0.5], grid: [3, 2], head: [1, 1] }, make: 'casement' }; // one has lost the bars of its upper half
  const stone = near ? STONE : { ...STONE, swell: 0, split: 0, rough: 0, high: [0.33, 0.4], long: [0.65, 1.2] }; gabledBlock(m, F, { u0: 0, u1: PL, ridge: RIDGE, front: { o: 0, eave: EAVE }, back: { o: -9.3, eave: [-9.46, 9.63] }, over: [0.06, 0], foot: FOOT, cover: COVER, slates: SLATES, crest: of('concrete', 0x66665f), spout: GREY, seed: 3, walls: { front: { stone, holes: [...sashes, bare] }, left: { stone }, back: { look: LIME, holes: [{ u0: 1.2, u1: 2.1, y0: 7.2, y1: 8.3, style: 'cross' }] } } });
  for (const h of sashes) sillBox(m, F, h.u0 - 0.17, h.u1 + 0.17, 7.55, { out: 0.3, high: 0.22 });
  for (const [a, b] of [[3.63, 4.57], [7.67, 8.62]]) hippedDormer(m, F, -0.89, { a0: a, a1: b, u0: a, u1: b, y0: 9.55, step: 9.58, eave: 10.9, rise: 0.36, glass: [a + 0.13, b - 0.13, 9.82, 10.78], roof: roofAt, look: WHITE, cheeks: of('boards', 0x77756e), cover: of('slate', 0x55564f), cap: of('concrete', 0x66645a), style: { split: [], grid: [3, 4] }, lip: 0.09 });
  // two stacks of the same granite under thick slabs gone gold with lichen
  for (const [a, b, top, pots] of [[0.04, 0.8, 12.98, [-4.35, -4.85]], [11.45, 12.18, 12.98, [-4.6]]]) { lichenedStack(m, F, a, b, -5.15, -4.1, { foot: 11.4, top, how: { ...STONE, tones: hexes([0x857a69, 0x7a6f60, 0x91836c, 0x958358]) }, seed: a * 3 }); block(m, F, a - 0.07, b + 0.07, -5.22, -4.03, top - 0.02, top + 0.27, SLAB, { back: true, c: 0.05 }); if (fine) for (const o of pots) plainPot(m, F, (a + b) / 2, o, top + 0.26, { high: 0.24, look: CLAY }); }
  bayFront(m); doorway(m); if (!fine) { m.box(F, 10.45, 11.4, 0, 0.05, 4.3, 5.78, BLACK); m.box(F, 0.2, 1.45, 0, 0.06, 7.48, 8.46, BLACK, { under: true }); return; }

  // its name in pale gold on a black board, a lamp on an iron arm and a smaller one below it
  m.box(F, 0.2, 1.45, 0, 0.05, 7.48, 8.46, of('boards', 0x4a423c), { under: true }); m.box(F, 0.27, 1.38, 0.05, 0.056, 7.55, 8.39, BLACK); for (const [name, y, high, wide] of [['bishop', 8.13, 0.185, 0.74], ['and', 7.93, 0.12, 0.34], ['wolf', 7.64, 0.185, 0.6]]) lettering(m, F, `bishop wolf ${name}`, { mid: 0.83, o: 0.062, y, high, wide, look: GOLD });
  board(m); m.box(F, 11.86, 11.94, 0, 0.03, 7.6, 7.85, IRON, { under: true }); m.mesh.bar(F.at(11.9, 0.02, 7.8), F.at(11.9, 0.46, 7.62), 0.016, IRON, 6); m.mesh.bar(F.at(11.9, 0.02, 7.62), F.at(11.9, 0.24, 7.71), 0.011, IRON, 5); { const [x, , z] = F.at(11.9, 0.48, 0), [p, , q] = F.at(11.62, 0.11, 0); m.mesh.lathe({ x, z, sides: 10, rings: [[0.02, 7.46], [0.085, 7.5], [0.075, 7.58], [0.03, 7.66], [0.001, 7.67]], ...IRON }); m.mesh.lathe({ x: p, z: q, sides: 10, rings: [[0.001, 7.08], [0.055, 7.08], [0.055, 7.36], [0.001, 7.36]], ...IRON }); m.box(F, 11.6, 11.64, 0, 0.07, 7.2, 7.26, IRON, { under: true }); }
  bentPipe(m, F, [[11.98, 0.05, 5.85], [11.98, 0.05, 3.35]], BLACK, 0.035); block(m, F, 11.89, 12.07, 0, 0.13, 5.8, 6.0, BLACK, { c: 0.02 }); bentPipe(m, F.across(0, 0, -1), [[-0.35, 0.06, 8.9], [-0.35, 0.06, 3.5]], WHITE, 0.04); if (near) m.mesh.bar(F.at(2.35, 0, 6.98), F.at(2.35, 0.14, 6.92), 0.03, IRON, 6);
  // the tall black board beside the door with the bill of fare on it, a white poster next to it, and a flowerpot on the step
  m.box(F, 10.45, 11.4, 0, 0.05, 4.3, 5.78, BLACK, { under: true }); lettering(m, F, 'bishop wolf bishop', { mid: 10.72, o: 0.056, y: 5.5, high: 0.085, wide: 0.34, look: DULLGOLD }); lettering(m, F, 'bishop wolf and', { mid: 10.97, o: 0.056, y: 5.515, high: 0.055, wide: 0.11, look: DULLGOLD }); lettering(m, F, 'bishop wolf wolf', { mid: 11.17, o: 0.056, y: 5.5, high: 0.085, wide: 0.22, look: DULLGOLD });
  windowPapers(m, F, 0.056, [[10.68, 11.2, 4.44, 5.26, 0xdfe2e6, 0x8c93a2], [10.68, 11.2, 5.1, 5.3, 0xa4602f], [10.8, 10.95, 5.14, 5.27, 0xd9a24a], [11.0, 11.12, 5.13, 5.25, 0x5d7a34], [10.86, 11.0, 4.72, 4.92, 0x5a76b0]]); m.box(F, 11.45, 11.88, 0, 0.05, 4.36, 5.26, gloss(0xe6e7e9), { under: true }); windowPapers(m, F, 0.052, [[11.48, 11.85, 4.78, 5.1, 0xe6e7e9, 0x3a3b42], [11.46, 11.87, 4.38, 4.72, 0x8a5a44], [11.52, 11.7, 4.42, 4.62, 0xe9e5dc], [11.7, 11.85, 4.5, 4.68, 0x4c2a24]]);
  if (near) flowerpot(m, F, 11.28, 0.35, 3.42, 0.5);
}

// The glazed front room under its own lean of slates: white windows of small panes between black posts on a low wall of upright slabs, open at its right end over the door.
const B = [1.0, 9.05], BO = 0.96, ROW = [4.1, 6.08], LEAN = { top: 6.9, low: 6.13, out: 1.17, u: [0.72, 11.0], crest: [2.26, 9.96] };
function bayFront(m) {
  const fine = m.level > 1, near = m.level > 2, [a, b] = B, L = F.across(a - 0.1, 0, -1), R = F.across(b, 0, 1), light = (u0, u1, n, more) => ({ u0, u1, y0: ROW[0], y1: ROW[1], style: { split: [], vent: [0.755], grid: [n, 3], head: [n, 1], curtains: false }, make: 'casement', paint: WHITE, frame: 0.05, ajar: false, ...more });
  for (const [p, q, n] of [[1.02, 2.45, 3], [2.62, 4.45, 4], [4.6, 6.9, 5], [7.05, 8.9, 4]]) { m.window(F, BO - 0.07, light(p, q, n)); }
  m.window(L, -0.05, light(0.05, BO - 0.1, 2)); m.window(R, -0.05, light(-BO + 0.08, -0.34, 2)); for (const [p, q] of [[a - 0.12, a + 0.02], [2.45, 2.62], [4.45, 4.6], [6.9, 7.05], [8.9, 9.08]]) m.box(F, p, q, BO - 0.14, BO + 0.02, 3.9, 6.13, BLACK, { back: true });
  uprightBoards(m, F, { u0: a - 0.14, u1: b + 0.04, o: BO - 0.02, y0: FOOT, top: [[a - 0.14, 3.9], [b + 0.04, 3.9]], tones: [0x807d76, 0x75726b, 0x8a877f, 0x6c6a64], look: of('concrete', 0x7d7a73), wide: 0.3, joint: of('concrete', 0x55534e), seed: 5 });
  for (const [g, s] of [[L, 1], [R, -1]]) { const p = [0, BO].map((o) => s * o).sort((i, j) => i - j); m.wall(g, { u0: p[0], u1: p[1], y0: FOOT, top: [[p[0], 3.9], [p[1], 3.9]], look: of('concrete', 0x7d7a73) }); }
  m.box(F, a - 0.17, b + 0.08, 0, BO + 0.05, 3.86, 4.09, BLACK, { under: true }); m.box(F, a - 0.12, LEAN.u[1] - 0.1, BO - 0.12, BO + 0.05, 6.06, 6.16, BLACK, { under: true, back: true });
  // three of the top lights stand open, hung from above
  const pane = of('render', 0xb9c2c6); if (fine) for (const [p, q, n] of [[3.03, 3.98, 2], [5.06, 6.44, 3], [7.5, 8.43, 2]]) { const P = (u, t, d = 0) => F.at(u, BO + 0.01 + 0.24 * t + d, 6.04 - 0.42 * t + d * 0.5), line = (a, b) => m.mesh.bar(a, b, 0.024, WHITE, 4); m.flat(F, [[p, BO + 0.01, 6.04], [q, BO + 0.01, 6.04], [q, BO + 0.25, 5.62], [p, BO + 0.25, 5.62]], [0, 1, 0.5], pane); m.flat(F, [[p, BO + 0.005, 6.03], [q, BO + 0.005, 6.03], [q, BO + 0.245, 5.61], [p, BO + 0.245, 5.61]], [0, -1, -0.5], pane); for (const t of [0, 1]) line(P(p, t), P(q, t)); for (let i = 0; i <= n; i++) line(P(p + ((q - p) * i) / n, 0), P(p + ((q - p) * i) / n, 1)); }
  // the long trough of flowers before them, red, yellow, white and a few purple, with what hangs over its edge
  m.box(F, 0.8, 8.72, BO + 0.05, BO + 0.3, 3.66, 3.95, of('boards', 0x2a2622), { under: true }); if (fine) { const row = (u, i) => [u, BO + 0.14 + 0.07 * ((i * 7) % 3)]; for (let u = 1.0, i = 0; u < 8.7; u += 0.17, i++) { const [x, z] = P(...row(u, i)), k = ['redpetunias', 'bush', 'goldpetunias', 'redpetunias', 'bush', 'redpetunias', 'purplepetunias', 'bush', 'goldpetunias', 'redpetunias', 'bush'][(i * 4 + (i >> 3)) % 11]; plant(m.mesh, [['bush', x, z, 3.84, 0.36, i], ...(k === 'bush' ? [] : [[k, x, z, 3.97 - 0.05 * (i % 3), 0.32, i * 1.7]])], m.level, true); } }
  // the door's end: a round black column, slabs to stand on
  const [x, , z] = F.at(10.85, BO - 0.02, 0); m.mesh.lathe({ x, z, sides: near ? 12 : 6, rings: [[0.11, 3.35], [0.11, 3.42], [0.065, 3.46], [0.06, 5.9], [0.09, 5.98], [0.1, 6.1]], ...BLACK }); m.box(F, b + 0.05, 11.0, -0.35, BO + 0.12, FOOT, 3.5, STEP, { under: true });
  // the slates, hipped at both ends, black boards along their foot and a pale flashing where they meet the granite
  const { top, low, out, u: [u0, u1], crest: [c0, c1] } = LEAN, run = Math.hypot(out, top - low), skin = { slate: [0x63625b, 0x6c6a62, 0x57564f, 0x757268], growth: [0x8b876a, 0x7f7c60, 0x989377], grown: lichen({ ridge: 0.2, all: 0.22, seed: 9 }), wide: 0.25, gauge: 0.15, thick: 0.022, backed: true };
  slated(m, F, { left: (v) => c0 + ((u0 - c0) * v) / run, right: (v) => c1 + ((u1 - c1) * v) / run, top: [0, top], foot: [out, low], ...skin, seed: 4 });
  for (const [c, e, way] of [[c0, u0, -1], [c1, u1, 1]]) { const { g, s } = outward(F, c, way), long = Math.abs(e - c), r = Math.hypot(long, top - low), line = (v) => [0, (s * out * v) / r].sort((i, j) => i - j); slated(m, g, { left: (v) => line(v)[0], right: (v) => line(v)[1], top: [0, top], foot: [long, low], ...skin, seed: 7 + way }); if (fine) { m.mesh.bar(F.at(c, 0.02, top + 0.02), F.at(e, out, low + 0.02), 0.035, LEAD, 6); m.mesh.bar(F.at(c, 0.01, top + 0.02), F.at(e, 0.01, low + 0.02), 0.03, LEAD, 5); m.flat(F, [[e, 0, low], [e, out, low], [e, out, low - 0.13], [e, 0, low - 0.13]], [way, 0, 0], BLACK); } }
  m.box(F, u0, u1, out - 0.03, out, low - 0.13, low + 0.005, BLACK, { under: true, back: true }); m.flat(F, [[u0, 0, low - 0.06], [u1, 0, low - 0.06], [u1, out, low - 0.06], [u0, out, low - 0.06]], [0, 0, -1], BLACK); if (fine) m.box(F, c0, c1, 0, 0.03, top - 0.03, top + 0.09, LEAD);
}

// The way in: a white wall slanting in from the front room with an oval plate on it, and a dark door with a light over it set back behind a white post.
function doorway(m) {
  const fine = m.level > 1, o = -0.5, { f: g, long } = between(P(9.06, 0.34), P(9.46, o)); m.wall(g, { u0: 0, u1: long, y0: 3.3, top: [[0, 6.1], [long, 6.1]], look: WHITE });
  m.flat(F, [[9.4, o, 3.3], [10.3, o, 3.3], [10.3, o, 6.0], [9.4, o, 6.0]], [0, 1, 0], of('render', 0xd8d7d2)); const s = F.across(10.25, 0, -1); m.flat(s, [[o, 0, 3.3], [0.02, 0, 3.3], [0.02, 0, 6.0], [o, 0, 6.0]], [0, 1, 0], WHITE); m.box(F, 10.24, 10.4, -0.02, 0.06, 3.4, 5.95, WHITE); m.flat(F, [[9.1, o, 5.9], [10.25, o, 5.9], [10.25, 0.3, 5.9], [9.1, 0.3, 5.9]], [0, 0, -1], WHITE);
  m.opening(F, o + 0.01, { u0: 9.5, u1: 10.2, y0: 3.5, y1: 5.3, style: 'door', leaf: 'boards', paint: BROWN, frame: BROWN, deep: 0.02, step: false, straps: false, lock: 'right', sill: false }, WHITE); m.window(F, o + 0.01, { u0: 9.5, u1: 10.2, y0: 5.38, y1: 5.8, style: { split: [], curtains: false }, make: 'casement', paint: BROWN, ajar: false });
  if (!fine) return; m.box(g, long * 0.66, long * 0.95, 0, 0.05, 4.7, 5.3, BLACK, { under: true }); if (m.level > 2) windowPapers(m, g, 0.052, [[long * 0.71, long * 0.9, 4.78, 5.22, 0x6a6255, 0x2a2824]]); const c = long * 0.36, ring = Array.from({ length: 16 }, (_, i) => [c + 0.1 * Math.cos(i * 0.3927), 0.02, 4.98 + 0.17 * Math.sin(i * 0.3927)]); m.flat(g, ring, [0, 1, 0], of('render', 0x2a2724)); m.box(F, 10.28, 10.36, 0.06, 0.1, 4.55, 4.85, BLACK, { under: true });
}

// The hanging board (P1602): the bishop in his mitre before a blue sky, white bands at his neck, robes of red and brown, the crook in one hand and the brown back of the wolf at his side. Read off forty pixels: shapes and colours, no more. Points are in tenths of the board, from its lower left.
function board(m) {
  const C = (h) => of('render', h), draw = (g, mid) => {
    let up = 0.001; const fan = (hex, ...pts) => { for (let i = 2; i < pts.length; i++) m.flat(g, [pts[0], pts[i - 1], pts[i]].map(([s, t]) => [mid + (s / 10 - 0.5) * 0.87, up, 7.24 + (t / 10) * 1.19]), [0, 1, 0], C(hex)); up += 0.0008; };
    fan(0x3f97c6, [0.1, 0.1], [9.9, 0.1], [9.9, 5.4], [0.1, 4.4]); fan(0x5a6a55, [0.1, 0.1], [9.9, 0.1], [9.9, 1.9], [7.6, 2.5], [4, 1.8], [0.1, 1.4]); // sky, paler low down, and ground
    fan(0x6b5f4c, [0.2, 1.0], [4.6, 0.5], [4.5, 4.4], [3.5, 5.2], [2.6, 4.1], [1.2, 2.5]); fan(0x8f8372, [0.3, 1.1], [2.2, 1.4], [3.0, 3.9], [2.5, 3.9], [1.2, 2.5]); fan(0x4a3c2e, [2.9, 1.2], [4.4, 1.0], [4.4, 3.8], [3.5, 4.6]); // the wolf
    fan(0xa79a82, [2.35, 8.9], [3.5, 3.8], [3.7, 3.8], [2.6, 8.9]); fan(0xa79a82, [2.0, 8.3], [2.3, 9.2], [2.9, 9.3], [3.1, 8.7], [2.8, 9.0], [2.4, 8.9]); // the crook
    fan(0x7c3528, [4.2, 0.6], [8.3, 0.5], [7.6, 2.8], [6.9, 4.2], [4.5, 4.3]); fan(0x9a4a34, [4.9, 0.7], [6.3, 0.6], [6.1, 3.9], [5.1, 4.0]); fan(0x5a261e, [6.9, 0.6], [7.6, 0.6], [7.0, 3.2], [6.6, 3.9]); // robes
    fan(0x2a3038, [3.9, 4.1], [6.9, 4.1], [7.2, 5.1], [6.2, 6.6], [5.9, 7.0], [4.6, 7.0], [4.2, 6.2]); fan(0xe3e0d8, [4.9, 5.1], [5.5, 5.0], [5.7, 6.5], [5.0, 6.6]); fan(0xdcd6ca, [7.0, 4.3], [7.5, 4.4], [8.1, 2.5], [7.7, 2.3]); fan(0xd9d2c4, [4.3, 4.0], [6.8, 3.9], [6.8, 4.2], [4.3, 4.3]);
    fan(0xb98a70, [4.9, 6.8], [5.7, 6.8], [5.9, 7.5], [5.6, 7.8], [5.0, 7.8], [4.75, 7.5]); fan(0x9b4636, [4.7, 7.7], [5.95, 7.7], [6.1, 8.6], [5.35, 9.4], [4.6, 8.6]); fan(0xc98a4a, [5.24, 7.7], [5.44, 7.7], [5.44, 9.1], [5.24, 9.1]); // face and mitre
  };
  hungBoard(m, F, 5.0, { o0: 0.25, o1: 1.15, y0: 7.24, y1: 8.43, thick: 0.05, face: C(0x2f83b8), edge: BLACK, draw, arm: 8.62, iron: IRON }); m.mesh.bar(F.at(5.0, 0.02, 8.9), F.at(5.0, 0.75, 8.63), 0.014, IRON, 5); m.box(F, 4.96, 5.04, 0, 0.03, 8.4, 8.92, IRON);
}

// Behind the pub: a long wing under its own ridge and a flat-roofed block in the yard (the survey; seen in no photograph).
function behind(m) {
  const W = between([270.9, -512.7], [263.5, -516.1]), f = W.f, win = (a, b, y0, y1, more) => ({ u0: a, u1: b, y0, y1, style: 'cross', paint: WHITE, ...more }), wall = (holes) => ({ look: LIME, holes });
  gabledCross(m, f, { way: -1, mid: 3.95, half: 4.1, from: 0, to: -17.9, top: 10.6, eave: [4.25, 8.85], foot: FOOT, cover: COVER, crest: of('concrete', 0x66665f), spout: BLACK, seed: 31, walls: { low: wall([-3.5, -7.5, -11.5, -15.3].flatMap((o) => [win(o - 0.5, o + 0.5, 6.9, 8.0), win(o - 0.5, o + 0.5, 4.3, 5.5)])), high: wall([-4, -9, -14].map((o) => win(o - 0.5, o + 0.5, 6.9, 8.0))), end: wall([win(2.3, 3.3, 6.9, 8.0), win(5.0, 6.0, 6.9, 8.0)]) } });
  m.wall(f, { u0: -0.15, u1: 8.05, y0: FOOT, top: [[-0.15, 8.8], [3.95, 10.5], [8.05, 8.8]], look: LIME });
  flatBlock(m, [[259.2, -521.3], [253.6, -512.5], [259.7, -508.8], [263.9, -517.0]], { y0: FOOT, top: 9.3, look: LIME, sunk: 0.1, roof: FELT, cope: of('concrete', 0x8f8c84), walls: [{ holes: (s) => [2.5, 5, 7.5].map((u) => win(u, u + 1, 6.9, 8.0)) }, { holes: (s) => [win(2.2, 3.2, 6.9, 8.0), win(4.4, 5.4, 6.9, 8.0)] }] });
}

// The shop next door: smooth pale grey paint (pebbledash until about 2011), its shop windows in pale green, a corner rounded off, brown tiles, three white dormers.
const END = (([x, z], [p, q]) => new Frame(x, z, p - x, q - z))(P(WL, 0), P(WL + 0.9, -12.1)), BEND = roundedCorner(F, END, 1.5), DASH = of('render', 0xcbc8c5), FOOTING = of('concrete', 0xaaa08a), MINT = gloss(0x8db6a2, 'green'), MINTGLASS = of('render', 0x7f9a90), SILLS = of('concrete', 0x827c72), TILES = { tones: hexes([0x40352f, 0x483b35, 0x3a302b, 0x4e423a]), far: of('pantile', 0x4d423b), wide: 0.3, high: 0.03, vary: 0.45 }, CREST = of('concrete', 0x4e403a);
const S = { mid: -6.3, ridge: 13.9, eave: [0.2, 9.1], back: [-12.25, 9.86] }, slope = (o) => S.ridge - ((S.ridge - S.eave[1]) / (S.eave[0] - S.mid)) * (o - S.mid), edge = (o) => (o > -1.5 ? 22.95 + ((0.2 - o) / 1.7) * 0.6 : WL + 0.14 - o * 0.0744);
function woodcock(m) {
  const fine = m.level > 1, near = m.level > 2, glass = (a, b, y0, y1, split, more) => ({ u0: a, u1: b, y0, y1, style: { split: split.map((u) => (u - a) / (b - a)) }, make: 'casement', paint: WHITE, frame: 0.07, deep: 0.1, ajar: false, sill: false, ...more }), arch = roundArch({ c: 17.38, r: 0.96, foot: FOOT, spring: 5.47, rise: 0.22 });
  const ups = [glass(13.55, 15.35, 7.62, 8.7, [14.13, 14.85]), glass(17.05, 17.95, 7.62, 8.7, [17.5]), glass(19.6, 21.45, 7.62, 8.7, [20.2, 20.95])], shop = (a, b, y0, y1) => glass(a, b, y0, y1, [], { paint: MINT, style: { split: [], vent: [0.735], head: [1, 1], curtains: false } }), shops = [shop(13.2, 15.5, 4.13, 5.76), shop(19.35, 21.7, 4.13, 5.76)], last = BEND.after(12.1), side = [[3.4, 4.4, 7.3, 8.4], [7.6, 8.6, 7.3, 8.4], [4.6, 5.4, 4.4, 5.4]].map(([a, b, c, d]) => glass(BEND.after(a), BEND.after(b), c, d, [BEND.after((a + b) / 2)], { sill: true }));
  BEND.draw(m, (w, f) => {
    w.wall(f, { u0: PL, u1: last, y0: FOOT, top: [[PL, 9.06], [last, 9.06]], look: DASH, holes: [...ups, ...shops, ...arch.holes, ...side] }); const box = (...q) => w.box(f, ...q, { under: true });
    box(PL, BEND.start + (BEND.after(0.5) - BEND.start) * 0.4, 0, 0.15, 9.03, 9.14, WHITE); if (!fine) return; box(PL, 16.3, 0, 0.035, 3.0, 3.44, FOOTING); box(18.45, BEND.start, 0, 0.035, 3.0, 3.4, FOOTING);
    for (const h of ups) box(h.u0 - 0.06, h.u1 + 0.06, -0.05, 0.05, 7.55, 7.62, SILLS); box(13.0, 15.6, -0.05, 0.08, 4.0, 4.13, SILLS); box(19.15, 21.75, -0.05, 0.08, 4.0, 4.13, SILLS); for (const h of shops) { box(h.u0 - 0.02, h.u1 + 0.02, 0, 0.015, h.y1, h.y1 + 0.04, MINT); const W = h.u1 - h.u0; if (near) for (const t of [0.17, 0.83]) w.box(f, h.u0 + W * t - 0.035, h.u0 + W * t + 0.035, -0.1, -0.03, 5.3, h.y1, MINT); m.flat(F, [[h.u0 + W * 0.18, -0.06, 5.4], [h.u0 + W * 0.82, -0.06, 5.4], [h.u0 + W * 0.82, -0.06, 5.7], [h.u0 + W * 0.18, -0.06, 5.7]], [0, 1, 0], MINTGLASS); }
  });
  if (fine) gutter(m, F, PL, BEND.start + 0.3, 0.14, 9.14, WHITE);
  // the gable over the slanting end, and the end of the pub's side above its roof
  const G = (o, y) => [WL - o * 0.0744, o, y], up = (o) => (o > S.mid ? slope(o) : S.ridge - ((S.ridge - S.back[1]) / (S.mid - S.back[0])) * (S.mid - o)) - 0.06; m.flat(F, [G(-12.1, 9.0), G(-0.9, 9.0), G(-0.9, up(-0.9)), G(S.mid, up(S.mid)), G(-12.1, up(-12.1))], [1, 0, 0], DASH); m.flat(F, [[PL, -12.1, FOOT], [PL, 0, FOOT], [PL, 0, up(0)], [PL, S.mid, up(S.mid)], [PL, -12.1, up(-12.1)]], [-1, 0, 0], DASH); m.wall(F.back(0, 0), { u0: -(WL + 0.9), u1: -PL, o: 12.1, y0: FOOT, top: [[-(WL + 0.9), up(-12.1)], [-PL, up(-12.1)]], look: DASH, holes: [14.2, 18.4, 21.6].flatMap((u) => [{ u0: -u - 0.5, u1: -u + 0.5, y0: 7.2, y1: 8.3, style: 'pair', paint: WHITE }]) });
  { const lid = Array.from({ length: 7 }, (_, i) => { const g = BEND.at(BEND.start + ((BEND.after(0.5) - BEND.start) * i) / 6, 0.1), d = [g.x - F.x, g.z - F.z]; return [d[0] * F.t[0] + d[1] * F.t[1], d[0] * F.n[0] + d[1] * F.n[1], 9.15]; }); for (let i = 1; i < 7; i++) m.flat(F, [[22.2, -1.6, 9.15], lid[i - 1], lid[i]], [0, 0, 1], LEAD); }
  // tiles on both slopes, white boards up the gable and a boxed foot to it
  for (const [[o, y], n] of [[S.eave, 1], [S.back, 2]]) { const k = m.level > 1 ? 15 : 3, at = (t) => [S.mid + (o - S.mid) * t, S.ridge + (y - S.ridge) * t]; for (let j = 0; j < k; j++) { const [p, h] = at(j / k), [q, v] = at((j + 1) / k); m.flat(F, [[PL - 0.05, p, h - 0.05], [edge(p), p, h - 0.05], [edge(q), q, v - 0.05], [PL - 0.05, q, v - 0.05]], [0, 0, 1], { ...TILES.far, whole: true }); m.flat(F, [[PL - 0.05, p, h - 0.09], [edge(p), p, h - 0.09], [edge(q), q, v - 0.09], [PL - 0.05, q, v - 0.09]], [0, 0, -1], WHITE); m.flat(F, [[edge(p), p, h - 0.24], [edge(q), q, v - 0.24], [edge(q), q, v], [edge(p), p, h]], [1, 0, 0], WHITE); if (near) m.flat(F, [[edge(p) - 0.14, p, h - 0.24], [edge(q) - 0.14, q, v - 0.24], [edge(q), q, v - 0.24], [edge(p), p, h - 0.24]], [0, 0, -1], WHITE); }
    if (fine) { const c = 15, row = (j) => S.mid + (o - S.mid) * (1 - j / c); rolltiles(m, F, { u0: PL - 0.05, u1: WL + 0.95, mid: S.mid, ridge: S.ridge, o, y, ...TILES, courses: c, to: (j) => Math.min(edge(row(j)), edge(row(j + 1))), seed: n }); } }
  m.mesh.bar(F.at(PL - 0.05, S.mid, S.ridge + 0.01), F.at(edge(S.mid), S.mid, S.ridge + 0.01), 0.11, CREST, near ? 10 : 4); m.box(F, 22.35, 23.02, -0.5, 0.16, 9.0, 9.12, WHITE, { under: true, back: true }); m.flat(F, [[23.02, -0.5, 9.1], [23.02, 0.16, 9.1], [23.02, -0.5, 9.5]], [1, 0, 0], WHITE);
  if (!fine) { const d = -12.1; m.box(F, PL, WL, d - 0.15, d, 9.66, 9.8, WHITE, { under: true, back: true }); } else gutter(m, F.back(0, 0), -WL - 0.9, -PL, 12.22, 9.82, WHITE);
  for (const [mid, k] of [[13.78, 1], [17.13, 2], [20.5, 3]]) dormer(m, mid, k);
  // the granite arch and the dark way in behind it
  const o = -0.8, q = FOOT; m.flat(F, [[16.3, o, q], [18.45, o, q], [18.45, o, 5.9], [16.3, o, 5.9]], [0, 1, 0], of('render', 0x6f675c)); m.box(F, 16.42, 18.34, o, 0.16, FOOT, 3.34, STEP, { under: true }); for (const [u, s] of [[16.42, 1], [18.34, -1]]) m.flat(F, [[u, o, q], [u, 0, q], [u, 0, 5.4], [u, o, 5.4]], [s, 0, 0], BACKSTONE); m.flat(F, [[16.3, o, 5.72], [18.45, o, 5.72], [18.45, -0.01, 5.72], [16.3, -0.01, 5.72]], [0, 0, -1], of('concrete', 0x5c554a));
  m.window(F, o + 0.06, { u0: 17.2, u1: 18.3, y0: 5.25, y1: 5.68, style: { split: [0.5], curtains: false }, make: 'casement', paint: BROWN, ajar: false }); m.opening(F, o + 0.06, { u0: 17.24, u1: 18.26, y0: 3.34, y1: 5.22, style: 'door', leaf: 'half', panes: [1, 1], paint: BROWN, frame: BROWN, deep: 0.02, step: false, lock: 'left', sill: false }, BROWN); if (fine) archStones(m, F, arch, { deep: 0.8, ring: 0.37, tones: STONE.tones, sill: false, seed: 4, mortar: DASH }); if (near) windowPapers(m, F, o + 0.1, [[17.5, 17.75, 4.45, 4.8, 0xe4e1d6, 0x55504a], [17.78, 18.02, 4.5, 4.85, 0xd8d4c6, 0x4b4846]]);
  if (!fine) return;
  // what stands in the shop's windows: books, cards and small boxes, a green picture, a wooden chest of drawers
  const mixed = [0xe5e2da, 0xc96a3c, 0xd99a3a, 0xc9506a, 0xd8d4c4, 0x3a6f9a, 0x8fa86a, 0x6b4a34].map((c) => of('render', c)); shopGoods(m, F, -0.08, { sill: [13.45, 15.3, 4.2, 0.22], tones: mixed, seed: 3 }); shopGoods(m, F, -0.08, { sill: [19.7, 21.5, 4.2, 0.24], tones: mixed, seed: 11 });
  if (near) windowPapers(m, F, -0.074, [[13.85, 14.35, 4.3, 4.62, 0xdfe0da], [13.88, 14.32, 4.33, 4.59, 0x2f7d45], [14.75, 15.25, 4.25, 4.75, 0xa8703a], [14.9, 15.08, 4.5, 5.05, 0xdfe2e8, 0xa9adb5]]);
  const g = BEND.at(BEND.after(1.6), 0); bentPipe(m, g, [[0, 0.14, 9.1], [0, 0.06, 8.7], [0, 0.06, 5.2], [0.9, 0.06, 4.85], [0.9, 0.06, 3.2]], WHITE, 0.045); hoodedWire(m);
}
const hoodedWire = (m) => { if (m.level > 2) m.mesh.bar(F.at(12.75, 0.012, 8.95), F.at(12.68, 0.012, 7.65), 0.006, IRON, 4); }; // a cable down the wall (P114, P1602)

function dormer(m, mid, k) {
  const half = 0.89, face = -1.32, back = -4.05, foot = 10.12, eave = 11.44, top = 12.2, win = { half: 0.62, y0: 10.36, y1: 11.4, more: { make: 'casement', ajar: false, frame: 0.07 } }, CHEEK = of('slate', 0x66706c);
  slatedDormer(m, F, { mid, half, face, back, foot, eave, top, win, clad: of('boards', 0xe9eae8), cheeks: CHEEK, board: WHITE, ridge: CREST, lip: 0.1, over: 0.12, seed: k, lay: (g, { u0, u1, foot: e, y, top: t, seed }) => { m.flat(g, [[u0, 0, t], [u1, 0, t], [u1, e, y], [u0, e, y]], [0, t - y, e], TILES.far); if (m.level > 2) rolltiles(m, g, { u0, u1, mid: 0, ridge: t, o: e, y, ...TILES, seed }); } });
  if (m.level < 3) return; shiplap(m, F, { o: face, y0: foot, y1: top, span: (y) => { const w = y <= eave ? half : (half * (top - y)) / (top - eave); return [mid - w + 0.005, mid + w - 0.005]; }, holes: [{ u0: mid - win.half, u1: mid + win.half, y0: win.y0, y1: win.y1 }] }, WHITE, { high: 0.15, thick: 0.016 }); for (const s of [-1, 1]) m.box(F, mid + s * (half - 0.05) - 0.055, mid + s * (half - 0.05) + 0.055, face, face + 0.03, foot, eave, WHITE);
  for (const s of [-1, 1]) { const { g, s: w } = outward(F, mid + s * half, s), a = w * face, e = w * -2.95, [p, q] = [Math.min(a, e), Math.max(a, e)]; hungSlates(m, g, { u0: p, u1: q, y0: foot, y1: eave, holes: [], seed: k * 5 + s, size: [0.3, 0.2], uneven: 0.1, tones: [[of('slate', 0x66706c).color, 0.5], [of('slate', 0x5b6561).color, 0.3], [of('slate', 0x727c77).color, 0.2]], hung: CHEEK }); }
}

// The pavement along both fronts from Silver Street's to the corner, its worn granite kerb and the yellow line; and the broken lines where the street meets the road before the pub (P1602).
const INNER = [[-0.42, -3.6, 3.46], [-0.1, -2.2, 3.44], [0, -0.9, 3.43], [0, 0, 3.42], [0.9, 0, 3.41], [3, 0, 3.4], [6, 0, 3.37], [9, 0, 3.36], [12, 0, 3.35], [14.5, 0, 3.33], [17, 0, 3.29], [19, 0, 3.21], [21, 0, 3.15], [22, -0.1, 3.12], [22.9, -0.6, 3.1], [23.2, -1.0, 3.09], [23.4, -1.6, 3.09]], KERB = [[-0.66, -1.9, 3.42], [-0.68, -1.1, 3.41], [-0.66, -0.3, 3.4], [-0.58, 0.6, 3.38], [-0.2, 1.55, 3.36], [1.2, 2.3, 3.34], [5, 2.65, 3.3], [9, 2.72, 3.28], [12, 2.78, 3.26], [14.5, 2.95, 3.22], [17, 3.35, 3.17], [19, 3.5, 3.12], [20.8, 3.5, 3.1], [22, 2.95, 3.08], [22.9, 1.7, 3.07], [23.3, 0.2, 3.07], [23.5, -1.55, 3.07]];
const street = (m) => kerbedPavement(m, F, INNER, KERB, { look: of('concrete', 0x827e76), stone: of('concrete', 0x8f887c), wide: 0.2, drop: 0.1, line: 0.22 });

export const BISHOP_AND_WOLF = { 232777163: built(raised(UP, pub, behind, street)), 992433994: built(raised(UP, woodcock)) };

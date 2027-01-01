// Lemon Hall, Hugh Town (OpenStreetMap 232776301): a pale green house of about 1800 behind its parapet, a low slated wing each side, and its front garden with the iron railings on the street. P1142 (the newest: colours, hedge, palm), P1601 (the old trees and the wall), P80 (the back), P1568 (the garden's west end: the taller wall, the evergreen and the pollard by the museum's drive).
// Cameras of P1142 and P1601, the front and the garden wall were solved together, the laser survey's roofs as ties; the house had been drawn about twice as wide as it is.
// Not seen, so judged: the wings' windows, the flat-roofed part behind (survey), the path and the ground between the hedges, the garden's east end, where the west wall begins behind a parked van. The palm's distance from the front is not sure to a metre. The trees stand as in P1601, in early spring. Left out: the cars, a paper tied to the railings.
// u runs along the front from its west corner, left to right as seen from the street, o out to the street; heights are above mean sea level.
import { ashlar, block, pipe } from '../kit.js';
import { Frame } from '../parts.js';
import { lichen } from '../recipes.js';
import { built, gloss, hexes, of } from '../kit/basics.js';
import { hCowl, taperPot, wornStack } from '../kit/chimneys.js';
import { gutterEither } from '../kit/fittings.js';
import { kerbedPavement } from '../kit/ground.js';
import { roundBars } from '../kit/metal.js';
import { forkedPalm, hedgeAlong, leafMound, oldTree, set } from '../kit/planting.js';
import { flatRoom } from '../kit/porches.js';
import { hippedRoof } from '../kit/roofs.js';
import { lichenPatches, steppedCornice, streaks, wallFlank, wallRear } from '../kit/walls.js';
import { doorSlab, halfDoor, paintedReveal, pilasterDoorcase } from '../kit/windows.js';
import { lattice } from '../kit/yardwalls.js';

const L = new Frame(500.01, -545.94, 0.9656, -0.2599), W = 13.21, D = -8, FOOT = 4.9, GROUND = 5.42;
const MINT = of('render', 0xdeebe5), WHITE = of('render', 0xecebe5), GLOSS = gloss(0xf1f2ef), GREY = of('render', 0xa9a8a0), WEATHER = [0xc9cac5, 0xe2e2dc, 0xb2b3ae, 0xa2a39e].map((h) => of('render', h)), GREENDOOR = gloss(0x16402f, 'green'), IRON = gloss(0x1d2b29, 'black'), DARKGREEN = gloss(0x2d4239, 'green'), SLATEY = of('slate', 0x5d5e5c), STEP = of('concrete', 0x8f897c), TILE = of('concrete', 0x6f4636), TAN = of('concrete', 0x9c774b);
const SLATES = { slate: [0x54565a, 0x5d5f62, 0x4b4d51, 0x66676a], growth: [0x857a4b, 0x77704a, 0x8f8450, 0x6f6c50] }, WING = { slate: [0x56534f, 0x605c57, 0x4c4a47, 0x69655f], growth: [0x77704a, 0x6f6c50, 0x80764c, 0x66634f] };
const SQUARED = { tones: hexes([0x7f766a, 0x756c61, 0x8a8073, 0x6c645a, 0x908577, 0x82765f, 0x7c7368]), look: of('coursed', 0x7e7569), mortar: of('concrete', 0x504a41), high: [0.15, 0.19], long: [0.36, 0.62], joint: 0.008, rag: 0.012, vary: 0.2, swell: 0.004, rough: 0.006 };
const PALESTONE = { ...SQUARED, tones: hexes([0xa0937b, 0x958870, 0xaea085, 0x8b7f6a, 0xb5a88e, 0xa39173, 0x978c78]), look: of('coursed', 0x9d9078), mortar: of('concrete', 0x6e6452), high: [0.17, 0.25], long: [0.3, 0.75], rag: 0.02, vary: 0.24 }; // the wall by the museum's drive
const plain = (u0, u1, y0, y1) => ({ u0, u1, y0, y1, style: { split: [0.5] }, make: 'casement', paint: GLOSS, frame: 0.07, deep: 0.1, ajar: false, sill: false });

// ---- the house

const UP = [[2.79, 3.87], [6.21, 7.2], [9.475, 10.54]].map(([u0, u1]) => ({ u0, u1, y0: 9.68, y1: 11.5 })), DOWN = [[2.7, 3.86], [9.4, 10.58]].map(([u0, u1]) => ({ u0, u1, y0: 6.55, y1: 8.55 })), DOOR = { u0: 6.1, u1: 7.2, y0: 5.62, y1: 8.33 }, PIL = [[0, 0.82], [12.42, W]], HEAD = 12.3, EAVE = 12.42;
function house(m) {
  const f = L, fine = m.level > 1, some = m.level > 0.5, hole = (h) => ({ ...h, style: null, sill: false, deep: 0.17 }), rooms = [...UP, ...DOWN];
  if (m.level < 1) { m.wall(f, { u0: 0, u1: W, y0: FOOT, top: [[0, HEAD], [W, HEAD]], look: MINT }); for (const h of rooms) m.window(f, 0.02, { ...h, style: { split: [1 / 3, 2 / 3], grid: [1, 4] }, look: GLOSS }); m.window(f, 0.02, { ...DOOR, style: 'door', leaf: 'panel', paint: GREENDOOR }); }
  else { m.wall(f, { u0: 0, u1: W, y0: FOOT, top: [[0, HEAD], [W, HEAD]], look: MINT, holes: [...rooms.map(hole), { ...hole(DOOR), deep: 0.32 }] }); for (const h of rooms) { paintedReveal(m, f, h, GLOSS, { across: 3, deep: 0.17, style: { curtains: false } }); m.box(f, h.u0 - 0.1, h.u1 + 0.1, -0.02, 0.1, h.y0 - 0.1, h.y0 + 0.005, WHITE, { under: true }); } }
  if (some) { for (const [a, b] of PIL) m.box(f, a, b, 0, 0.12, FOOT, 12.0, WHITE); m.box(f, PIL[0][1], PIL[1][0], 0, 0.05, 9.15, 9.38, WHITE, { under: true }); }
  steppedCornice(m, f, { u0: 0, u1: W, y0: 11.93, y1: HEAD, steps: [[0.07, 0], [0.17, 0.3], [0.26, 0.52], [0.36, 0.68]], breaks: PIL, turn: 0.45, look: WHITE, looks: WEATHER, cope: GREY }); if (fine) m.box(f, 0.82, 12.42, 0, 0.035, 11.84, 11.94, WHITE, { under: true });
  // the parapet: a block over each pilaster and a raised length over the door, all run with weather
  const P = (a, b, y, o) => { m.box(f, a, b, -0.32, o, HEAD - 0.05, y, WHITE, { back: true }); m.box(f, a - 0.015, b + 0.015, -0.34, o + 0.02, y, y + 0.045, GREY, { back: true, under: true }); if (m.level > 2) streaks(m, f, { top: [[a + 0.05, y - 0.01], [b - 0.05, y - 0.01]], foot: y - 0.42, o: o + 0.003, many: Math.round((b - a) * 7), tones: [0xd4d2c8, 0xc7c5bb, 0xdcdad2].map((h) => of('render', h)), seed: a * 3 + 1 }); };
  P(0.83, 5.6, 12.8, 0.02); P(7.65, 12.42, 12.83, 0.02); P(5.6, 7.65, 12.95, 0.05); P(0, 0.83, 12.9, 0.1); P(12.42, W, 13.0, 0.1);
  entrance(m, f);
  // the sides and the back, which has no parapet (P80)
  wallFlank(m, f, W, 1, { o0: D, o1: 0, y0: FOOT, top: EAVE, look: WHITE }); wallFlank(m, f, 0, -1, { o0: D, o1: 0, y0: FOOT, top: EAVE, look: MINT });
  wallRear(m, f, { u0: 0, u1: W, o: D, y0: FOOT, top: [[0, EAVE], [W, EAVE]], look: MINT, holes: [{ u0: 2.95, u1: 3.85, y0: 10.0, y1: 11.55, style: { split: [], grid: [2, 4] }, make: 'sash', paint: GLOSS, frame: 0.08, deep: 0.12, ajar: false, sill: false }, plain(9.3, 10.2, 10.0, 11.5), plain(9.3, 10.2, 6.6, 8.0)] });
  hippedRoof(m, f, { u0: 0.06, u1: W - 0.06, o0: -0.4, o1: D, R: [[4.04, -4.0], [9.13, -4.0]], top: 14.25, eave: EAVE, over: 0.12, ...SLATES, grown: lichen({ ridge: 0.2, all: 0.1 }), fascia: GLOSS, hips: TILE, seed: 5 });
  m.skylight(f, { u0: 6.2, u1: 8.82, mid: -4.0, ridge: 14.25, o: -0.4, y: EAVE, from: 0.28, to: 0.7 });
  if (fine) { const b = f.back(0, 0); if (m.level > 2) pipe(m, b, -0.53, -D + 0.02, 5.6, 12.3, GREY); else m.pipe(b, -0.53, -D, 5.6, 12.3, GREY); m.mesh.bar(f.at(5.8, D - 0.12, 11.0), f.at(5.8, D - 0.12, 12.75), 0.035, IRON, 6); m.mesh.bar(f.at(5.8, D - 0.12, 12.75), f.at(5.8, D - 0.12, 13.15), 0.06, GLOSS, 6); m.box(f, 2.25, 2.45, D - 0.1, D, 10.75, 10.95, GREY, { under: true, back: true }); } // the rain pipe, the vent and a small box by the window
  wornStack(m, f, [12.72, 13.24, -4.5, -2.95, 11.8, 14.6], { look: WHITE, slump: 0.02 }); hCowl(m, f, 12.98, -3.4, 14.6, { high: 1.1 }); for (const o of [-3.85, -4.22]) taperPot(m, f, 12.98, o, 14.6, 0.62, 0.13, TAN);
  wornStack(m, f, [-0.02, 0.47, -5.2, -3.7, 11.8, 14.65], { look: WHITE, slump: 0.02 }); for (const o of [-3.95, -4.28, -4.62, -4.95]) taperPot(m, f, 0.22, o, 14.65, 0.75, 0.13, TAN);
}
// The doorway: white pilasters, a deep hood joined to the string course, and a green panelled door set back under a light crossed with lattice.
function entrance(m, f) {
  const { u0, u1, y0, y1 } = DOOR, E = -0.32; if (m.level < 1) return; pilasterDoorcase(m, f, { u0: 5.84, u1: 7.36, foot: 5.45, head: 8.6, top: 9.33, pil: 0.32, out: 0.12, over: 0.56, deep: 0.48, look: WHITE });
  for (const [u, s] of [[u0 + 0.004, 1], [u1 - 0.004, -1]]) m.flat(f, [[u, 0.005, y0], [u, E, y0], [u, E, y1], [u, 0.005, y1]], [s, 0, 0], WHITE); m.flat(f, [[u0, 0, y1 - 0.004], [u1, 0, y1 - 0.004], [u1, E, y1 - 0.004], [u0, E, y1 - 0.004]], [0, 0, -1], WHITE);
  m.window(f, E + 0.01, { u0, u1, y0, y1: 7.98, style: 'door', leaf: 'panel', paint: GREENDOOR, frame: GLOSS, step: false, lock: 'left', leaves: 1 }); m.window(f, E + 0.01, { u0, u1, y0: 7.98, y1, style: { split: [] }, make: 'casement', paint: GLOSS, frame: 0.06, ajar: false }); if (m.level > 2) lattice(m, f, u0 + 0.06, u1 - 0.06, 8.04, 8.28, E + 0.09, 0.15);
  doorSlab(m, f, u0, u1, y0, 5.2, STEP, 0.05); m.box(f, u0 - 0.35, u1 + 0.35, 0, 0.75, 5.1, 5.52, STEP); if (m.level > 1) m.box(f, 5.14, 5.44, 0, 0.02, 7.03, 7.3, gloss(0xdfe0da), { under: true });
}
function wings(m) {
  const f = L, how = { ...WING, grown: lichen({ ridge: 0.15, all: 0.12 }), fascia: GLOSS, hips: SLATEY };
  const wing = (a, b, o0, o1, eave, top, side, seed) => { const mid = (o0 + o1) / 2, in1 = (o0 - o1) * 0.36, R = side > 0 ? [[a, mid], [b - in1, mid]] : [[a + in1, mid], [b, mid]];
    m.wall(new Frame(...[0, 2].map((i) => f.at(0, o0, 0)[i]), ...f.t), { u0: a, u1: b, y0: FOOT, top: [[a, eave], [b, eave]], look: MINT, holes: [plain((a + b) / 2 - 0.9, (a + b) / 2 + 0.5, 6.3, 7.5)] }); wallRear(m, f, { u0: a, u1: b, o: o1, y0: FOOT, top: [[a, eave], [b, eave]], look: MINT, holes: [plain((a + b) / 2 - 0.6, (a + b) / 2 + 0.5, 6.4, 7.5)] }); wallFlank(m, f, side > 0 ? b : a, side, { o0: o1, o1: o0, y0: FOOT, top: eave, look: MINT });
    hippedRoof(m, f, { u0: a, u1: b, o0, o1, R, top, eave, over: 0.2, ...how, sides: side > 0 ? ['front', 'right', 'back'] : ['front', 'left', 'back'], seed }); gutterEither(m, f, a + 0.05, b - 0.05, o0 + 0.19, eave - 0.06, DARKGREEN); };
  wing(W, 18.1, -3.8, -8.8, 8.1, 9.78, 1, 31); wing(-7.9, 0, -3.3, -8.6, 8.15, 9.7, -1, 37); flatRoom(m, f, 3.35, 7.5, -D - 0.02, 11.7, FOOT, 8.65, MINT, [plain(-5.2, -4.2, 6.6, 7.7), halfDoor(-7.0, -6.1, 5.55, 7.55, GLOSS, { deep: 0.08 })]);
}

// ---- the garden

const WALL = 6.5, WEST = -7.6, EAST = 20.2, JOIN = 12.93, TURN = -1.37, START = -5.9, WESTTOP = 6.86, LOWTOP = 5.84, TALLTOP = 6.72, WALK = 5.34;
function street(m) {
  const g = new Frame(...[0, 2].map((i) => L.at(0, WALL, 0)[i]), ...L.t), b = g.back(0, -0.34), stone = (q, a, c, top, seed, how) => (m.level < 1 ? m.wall(q, { u0: a, u1: c, y0: 4.9, top: [[a, top], [c, top]], look: how.look }) : ashlar(m, q, { u0: a, u1: c, y0: 4.95, top: [[a, top], [c, top]] }, { ...how, seed }));
  for (const [a, c, top, n] of [[START, TURN, WESTTOP - 0.13, 5], [TURN, JOIN, LOWTOP - 0.17, 3], [JOIN, EAST, TALLTOP - 0.15, 9]]) { stone(g, a, c, top, n, n === 5 ? PALESTONE : SQUARED); m.wall(b, { u0: -c, u1: -a, y0: 4.95, top: [[-c, top], [-a, top]], look: SQUARED.look });
    for (const [u, s] of [[a, -1], [c, 1]]) m.flat(g, [[u, 0, 4.95], [u, -0.34, 4.95], [u, -0.34, top], [u, 0, top]], [s, 0, 0], SQUARED.look); const cap = top + (n === 3 ? 0.17 : n === 5 ? 0.13 : 0.15), k = m.level > 2 ? Math.round((c - a) / 1.15) : 1; for (let i = 0; i < k; i++) { const p = a + ((c - a) * i) / k, q = a + ((c - a) * (i + 1)) / k, look = { ...of('concrete', 0x8b8273), color: (n === 5 ? PALESTONE : SQUARED).tones[(i * 5 + n) % 7] }; if (m.level > 2) block(m, g, p + 0.004, q - 0.004, -0.36, 0.02, top, cap, look, { c: 0.025, back: true }); else m.box(g, p, q, -0.36, 0.02, top, cap, look, { back: true, under: true }); } }
  roundBars(m, g, [[TURN + 0.03, -0.17, LOWTOP, 6.38], [JOIN - 0.03, -0.17, LOWTOP, 6.38]], { gap: 0.13, r: 0.0085, rail: 0.013, spears: true, look: IRON }); if (m.level === 1) m.box(g, TURN, JOIN, -0.18, -0.16, 6.34, 6.4, IRON, { back: true, under: true });
  if (m.level > 1) for (let u = TURN + 0.1; u < JOIN; u += 2.57) { m.mesh.bar(g.at(u, -0.17, LOWTOP), g.at(u, -0.17, 6.5), 0.017, IRON, m.level > 2 ? 8 : 4); if (m.level > 2) { const [x, , z] = g.at(u, -0.17, 0); m.mesh.lathe({ x, z, sides: 8, rings: [[0.017, 6.48], [0.038, 6.52], [0.03, 6.57], [0.014, 6.6], [0.022, 6.64], [0.001, 6.7]], ...IRON }); } }
  const n = m.level > 1 ? 16 : 4, us = Array.from({ length: n + 1 }, (_, i) => WEST + ((EAST - WEST) * i) / n); kerbedPavement(m, L, us.map((u) => [u, WALL, WALK + 0.05]), us.map((u) => [u, 8.65, WALK]), { look: of('concrete', 0x6c675e), stone: of('concrete', 0x8c7f6c), wide: 0.16, drop: 0.09 });
  if (m.level > 2) for (const [a, c, top] of [[WEST, JOIN, LOWTOP], [JOIN, EAST, TALLTOP]]) lichenPatches(m, g, { u0: a, u1: c, o: 0.008, y0: 5.5, y1: top - 0.03, n: 220, size: [0.01, 0.05], tones: [0x9c978b, 0x8f8a7e, 0xa8a397].map((h) => of('concrete', h)), seed: 4 });
  // grass in the corner between wall and pavement
  if (m.level > 1) set(m, L, [[-1.5, 0.3], [3.2, 0.25], [7.9, 0.3], [9.4, 0.2], [14.4, 0.35], [15.1, 0.3], [16.2, 0.4], [17, 0.35], [17.6, 0.4]].map(([u, s], i) => ['longgrass', u, WALL + 0.08, WALK + 0.02, s, i * 1.3]));
}
const DEEPGREEN = { tint: [0x2f4a22, 0x3a5628, 0x27401d, 0x466330], under: 0x1b2914 }, BROWNED = { tint: [0x6e4a33, 0x7d5638, 0x5c3d2b, 0x56512f], under: 0x33241a }, LOOSE = { tint: [0x3d5a28, 0x4b6a30, 0x324b22, 0x5a7838], under: 0x202f17 };
function planting(m) {
  const f = L, H = (line, high, wide, how, fine = 2.2) => hedgeAlong(m, f, line, GROUND - 0.05, { high, wide, coat: m.level > 2 ? fine : 1.5, leaf: 0.95, ...how });
  H([[3.3, 2.6], [6.0, 2.5]], 1.65, 1.3, DEEPGREEN); H([[6.8, 2.5], [8.15, 2.5]], 1.55, 1.25, DEEPGREEN); // the clipped hedge before the house, a gap to each side of it
  H([[8.85, 5.55], [9.15, 5.55]], 1.5, 1.1, DEEPGREEN, 5); H([[9.15, 5.5], [11.15, 5.45]], 1.62, 1.25, BROWNED, 5); H([[11.15, 5.45], [13.3, 5.45]], 1.68, 1.25, DEEPGREEN, 5); H([[13.3, 5.4], [14.6, 5.3]], 1.95, 1.5, LOOSE); H([[14.6, 5.35], [15.9, 5.25]], 1.62, 1.3, LOOSE); H([[15.9, 5.3], [17.7, 5.3]], 1.86, 1.55, LOOSE); H([[17.7, 5.3], [19.7, 5.35]], 1.7, 1.4, LOOSE); // along the street, one length of it gone brown
  H([[-1.3, 5.3], [3.1, 5.2]], 1.5, 1.4, DEEPGREEN); H([[19.5, 4.5], [19.6, 0], [19.3, -3.2]], 1.9, 1.4, LOOSE); H([[13.7, -2.9], [14.9, -2.6]], 2.4, 1.3, DEEPGREEN);
  forkedPalm(m, f, { at: [9.3, 2.5], foot: 5.4, fork: [9.25, 2.5, 7.7], r: 0.07, heads: [[9.2, 2.5, 8.45, 1.55], [9.42, 2.62, 8.2, 1.2]], plumes: [] }); if (m.level > 1) set(m, f, [['darkcrown', 8.8, 2.55, 7.1, 1.05, 1], ['darkcrown', 9.92, 2.5, 7.1, 1.15, 2.4]]);
  if (m.level > 1) { m.mesh.bar(f.at(9.2, 2.5, 5.4), f.at(8.8, 2.55, 7.1), 0.05, of('concrete', 0x7b6d5b), 6); m.mesh.bar(f.at(9.4, 2.5, 5.4), f.at(9.92, 2.5, 7.1), 0.05, of('concrete', 0x7b6d5b), 6);
    // behind the railings: pink in flower at the west, then heath and low shrubs going gold
    const rows = []; for (let i = 0; i < 9; i++) rows.push(['magentamound', 6.1 + i * 0.25, 5.35 + 0.35 * (i % 2), GROUND - 0.02, 0.42 + 0.08 * (i % 3), i * 1.9]); for (let i = 0; i < 10; i++) rows.push([['tuft', 'oliveheath', 'yellowcrop', 'longgrass'][i % 4], 6.6 + (i % 5) * 0.42, 4.6 + 0.55 * (i % 3), GROUND, 0.42 + 0.08 * (i % 3), i * 2.3]); for (let i = 0; i < 6; i++) rows.push(['golddaisies', 10.4 + i * 0.5, 4.3 - 0.3 * (i % 2), GROUND, 0.45, i * 1.1]); for (const [i, u] of [1.2, 3.2, 4.6, 8.3, 11.3, 12.2].entries()) rows.push([['hydrangea', 'leafy'][i % 2], u, 0.55, GROUND, 0.5, i * 1.7]); set(m, f, rows); }
  trees(m, f); westEnd(m, f);
}
// Two old pollarded trees by the wall, bare in early spring: [u, y] of each limb as P1601 has it, read off a plane 2 m before the front's line; `near` brings them along their sight lines to where P1142 doesn't see them, `OUT` before it.
const STEMS = [[[15.64, 5.3, 0.4], [15.58, 7.1, 0.33], [15.54, 7.7, 0.3]], [[15.52, 7.6, 0.24], [15.24, 8.61, 0.2], [15.44, 9.55, 0.17], [15.63, 10.25, 0.17], [16.23, 10.66, 0.15], [16.48, 10.94, 0.14], [16.84, 10.89, 0.07]], [[15.7, 7.35, 0.22], [16.34, 7.67, 0.2], [16.56, 8.66, 0.17], [16.59, 8.99, 0.17], [17.01, 9.11, 0.16], [17.25, 9.66, 0.13]], [[15.45, 7.8, 0.19], [15.01, 8.54, 0.16], [14.75, 9.23, 0.14], [14.72, 10.12, 0.13], [14.32, 10.52, 0.08]], [[15.08, 8.27, 0.13], [14.68, 8.47, 0.12], [14.55, 8.68, 0.1]]];
const SHOOTS = [[[14.32, 10.52], [13.88, 11.07], [13.29, 12.75]], [[14.39, 10.49], [14.49, 11.87], [14.97, 13.97]], [[14.72, 10.12], [14.83, 11.57], [15.23, 13.73]], [[14.75, 9.64], [13.53, 10.67], [12.75, 11.15]], [[14.55, 8.54], [13.9, 9.2], [13.1, 9.55]], [[14.55, 8.68], [13.88, 10.09], [12.67, 10.93]], [[14.72, 10.2], [15.09, 11.89], [14.83, 13.36]], [[15.6, 10.25], [15.35, 11.93], [15.42, 13.36]], [[15.79, 10.41], [15.8, 11.9], [15.1, 12.92]], [[16.23, 10.66], [16.18, 12.0], [16.31, 14.06]], [[16.42, 10.91], [15.8, 12.5], [15.62, 13.41]], [[16.48, 10.94], [16.61, 12.62], [17.46, 14.1]], [[16.6, 11.0], [16.91, 12.59], [17.69, 13.87]], [[16.84, 10.89], [17.09, 12.05], [18.26, 13.41]], [[16.48, 10.51], [16.84, 11.28], [15.99, 12.35]], [[17.01, 9.44], [16.17, 10.33], [15.86, 11.22]], [[17.25, 9.66], [17.02, 11.27], [16.97, 12.39]], [[17.25, 9.66], [17.56, 11.36], [18.04, 14.01]], [[17.31, 9.69], [17.9, 11.08], [18.42, 12.62]], [[17.34, 9.62], [18.01, 9.92], [18.46, 9.96]]];
const SECOND = [[[18.0, 5.3, 0.25], [17.95, 7.25, 0.2], [17.73, 7.88, 0.17], [17.71, 8.84, 0.16], [17.83, 8.97, 0.12]], ...[[[17.83, 8.97], [17.66, 10.32], [17.91, 11.97]], [[17.83, 8.97], [18.23, 10.23], [18.47, 11.67]], [[17.74, 8.84], [17.49, 9.55], [17.67, 10.58]], [[17.83, 8.9], [18.5, 9.9], [19.1, 11.2]]].map((s) => s.map(([u, y], i) => [u, y, [0.045, 0.028, 0.012][i]]))];
const OUT = 3.9, K = (18.6 - OUT) / (18.6 - 2), near = (s) => s.map(([u, o, y, r]) => [16.27 + (u - 16.27) * K, o + OUT - 2, y < 5.5 ? y : 8.18 + (y - 8.18) * K, r * K]); // P1601 stood at u 16.27, o 18.6, 8.18 m up
function trees(m, f) {
  const lean = (s, k) => s.map(([u, y, r], i) => [u, 2 + (k % 2 ? 1 : -1) * 0.28 * (k % 5) * (i / 2), y, r]), thin = SHOOTS.map((s) => s.map(([u, y], i) => [u, y, [0.045, 0.028, 0.012][i]])), how = { twigs: 2, reach: 0.9, up: 0.55, from: 0.35, every: 0.6, leaves: 3, leaf: 0.05, bare: 0.8, bark: 0x574c3f, twig: 0x463c32, rough: 0.16 };
  if (m.level === 1) { const B = of('concrete', how.bark); for (const s of [...STEMS, SECOND[0]]) { const q = near(s.map(([u, y, r]) => [u, 2, y, r])); q.slice(1).forEach((b, i) => m.mesh.bar(f.at(q[i][0], q[i][1], q[i][2]), f.at(b[0], b[1], b[2]), (q[i][3] + b[3]) / 2, B, 4)); } return; } // from the middle distance: every length of its limbs, where `oldTree` keeps only two to each; the shoots are too thin to draw
  oldTree(m, f, { ...how, stems: [...STEMS.map((s) => s.map(([u, y, r]) => [u, 2, y, r])), ...thin.map(lean)].map(near), seed: 3 }); oldTree(m, f, { ...how, stems: SECOND.map((s, k) => near(k ? lean(s, k) : s.map(([u, y, r]) => [u, 2, y, r]))), seed: 8 });
}

// The garden's west end, over the taller wall: a round evergreen gone gold on its sunny side, ivy on the wall's head, and an old tree pollarded at two heights, bare (P1568; how far the evergreen runs back, from the survey).
const EVERGREEN = [0x46602a, 0x59702f, 0x3b5426, 0x74803a, 0x4d682d].map((h) => of('render', h));
const POLLARD = [[[-2.2, 5.6, 5.3, 0.4], [-2.15, 5.6, 7.3, 0.35], [-2.1, 5.55, 8.5, 0.38]], [[-2.1, 5.55, 8.4, 0.3], [-2.55, 5.6, 9.1, 0.24], [-2.7, 5.6, 9.85, 0.26]], [[-2.1, 5.55, 8.4, 0.3], [-1.95, 5.45, 9.2, 0.25], [-1.85, 5.4, 9.9, 0.27]], [[-2.2, 5.6, 7.9, 0.2], [-3.0, 5.5, 8.55, 0.16], [-3.9, 5.4, 9.2, 0.19]]];
const WANDS = [...[-3.9, -3.5, -3.2, -2.9, -2.6, -2.35].map((u, i) => [[-2.7, 5.6, 9.75], [-2.7 + (u + 2.7) * 0.75, 5.6 + 0.3 * ((i % 3) - 1), 11.2], [u, 5.6 + 0.5 * ((i % 3) - 1), 12.9 + 0.25 * (i % 4)]]), ...[-2.5, -2.15, -1.8, -1.4, -1.0, -0.6].map((u, i) => [[-1.85, 5.4, 9.8], [-1.85 + (u + 1.85) * 0.75, 5.4 + 0.3 * ((i % 3) - 1), 11.3], [u, 5.4 + 0.5 * ((i % 3) - 1), 13.0 + 0.3 * (i % 3)]]), ...[[-5.9, 9.6], [-5.8, 10.3], [-5.3, 11.0], [-4.7, 11.5], [-4.1, 11.6], [-5.6, 8.7]].map(([u, y], i) => [[-3.9, 5.4, 9.15], [-3.9 + (u + 3.9) * 0.55, 5.4 + 0.25 * ((i % 3) - 1), 9.15 + (y - 9.15) * 0.65], [u, 5.4 + 0.45 * ((i % 3) - 1), y]])].map((s) => s.map((p, i) => [...p, [0.045, 0.028, 0.012][i]]));
function westEnd(m, f) {
  const at = (u, o, y) => { const [x, , z] = f.at(u, o, 0); return [x, z, y]; };
  for (const [i, [u, o, r, h]] of [[-5.5, 4.3, 1.45, 2.75], [-6.0, 2.3, 1.7, 3.05], [-6.0, 0.3, 1.5, 2.8]].entries()) leafMound(m, at(u, o, 5.15), r, h, { looks: EVERGREEN, loose: 1.3, size: 0.07, many: 1500, crown: 0.5, seed: 21 + i });
  for (const [i, [u, r, h]] of [[-3.7, 0.8, 1.85], [-2.9, 0.7, 1.8], [-1.5, 0.75, 1.9]].entries()) leafMound(m, at(u, 5.5, 5.2), r, h, { looks: IVYGREEN, loose: 1.4, size: 0.065, many: 1500, crown: 0.5, seed: 31 + i });
  if (m.level < 1) return; if (m.level === 1) { const B = of('concrete', 0x5f5444); for (const s of POLLARD) s.slice(1).forEach((b, i) => m.mesh.bar(f.at(...s[i].slice(0, 3)), f.at(...b.slice(0, 3)), (s[i][3] + b[3]) / 2, B, 4)); return; }
  oldTree(m, f, { stems: [...POLLARD, ...WANDS], twigs: 2, reach: 0.9, up: 0.5, from: 0.3, every: 0.8, leaves: 3, leaf: 0.05, bare: 0.75, bark: 0x5f5444, twig: 0x54483a, rough: 0.18, seed: 12 });
}
const IVYGREEN = [0x2f4a22, 0x3a5628, 0x27401d, 0x466330].map((h) => of('render', h));

export const LEMON_HALL = { 232776301: built((m) => { house(m); wings(m); street(m); planting(m); }) };

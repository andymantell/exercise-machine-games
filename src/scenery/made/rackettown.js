// Racket Town Bungalow, Tresco: an old stone cottage under red-brown tiles, its south gable run out as a boarded porch over a new terrace, and a cedar wing under new orange tiles with solar panels; round it a wall of great boulders, a nikau palm, a lawn and a hut.
// Read from P1281 (from the east), P1347 (from the south-west, from the air) and P1282 (the porch), solved together with the laser survey, which is older than the porch, the terrace and the wing.
// u runs along the front from its west end, o out from it to the south. Metres over mean sea. Trees, hedges and ground: tools/scenery/own/rackettown.json.
// Judged, not seen: the back of the house and of the wing (no openings drawn), the east wall behind the dish, the paving east of the wing beyond what P1281 shows.
import { chance } from '../kit.js';
import { Frame, lin } from '../parts.js';
import { lichen } from '../recipes.js';
import { fitted, laid } from '../hewn.js';
import { built, gloss, hexes, landTable, of, outward, turnedAt } from '../kit/basics.js';
import { downpipe, drumLamp, wallDish } from '../kit/fittings.js';
import { caneChair, kettleGrill, lounger, slatArmchair, slatTable, sunshade } from '../kit/furniture.js';
import { flags, steppingSlabs } from '../kit/ground.js';
import { looseSteps, slateSteps, stoveFlue } from '../kit/metal.js';
import { grow, hedgeAlong, leafMound, mat, mownLawn, nikauPalm, set, thriftCushion } from '../kit/planting.js';
import { boardedGable } from '../kit/porches.js';
import { crest, eaveBoards, hipTiles, solarPanels, tileSlope } from '../kit/roofs.js';
import { boardedBarn, jambStones, laidFlank, laidWall, post, uprightBoards } from '../kit/walls.js';
import { casement, openDoorway, openLeaf } from '../kit/windows.js';
import { beddedWall, stoneBedEdge } from '../kit/yardwalls.js';

export const RACKET = [-716.05, -4915.3, 0.9994, 0.0342];
const WING = [-716.14, -4918.27, 0.9994, 0.035], main = () => new Frame(...RACKET), wing = () => new Frame(...WING);
const R = 4.71, TOP = 14.98, K = 0.58, W = 9.41, D = -16.42, FL = 9.79, FOOT = 9.3, BACK = -2.56, E = 9.18, IN = 8.75, EAST = 17.55, roof = (u) => TOP - K * Math.abs(u - R), under = (u) => roof(u) - 0.25;
const WHITE = gloss(0xeceae4), BLACK = gloss(0x232427, 'black'), CREAM = of('boards', 0xc2b09b), SILL = of('concrete', 0xc9bfae), GREY = gloss(0x9b9c9c, 'grey');
const OLD = { far: 0x7a5147, tones: [0x7d5248, 0x744a41, 0x865b50, 0x6c463e, 0x80574d], wide: 0.3, gauge: 0.34, high: 0.055, growth: { tones: [0x82604f, 0x866859, 0x735449], grown: lichen({ ridge: 0.35, all: 0.14, long: 16, seed: 4 }) } }, NEW = { far: 0xa4605a, tones: [0xa8625b, 0x9d5952, 0xb06a63, 0xa25e57], wide: 0.3, gauge: 0.34, high: 0.055 };
const OLD_CAP = of('concrete', 0x8a655a), NEW_CAP = of('concrete', 0xbd7460), FLASH = of('render', 0x85898c);
const CLAD = [0xb9977a, 0xa98667, 0xc7a88c, 0x9d7a5c, 0xb58f6e, 0xcdb298, 0xa47f60], PALE = [0xc2a58a, 0xb39376, 0xd0b69d, 0xa88768, 0xbd9d80, 0xd6bfa8, 0xad8c6d], CEDAR = { boards: { tones: CLAD, look: of('boards', 0xb18e70), wide: 0.145, vary: 0.2 } }, FRESH = { boards: { tones: PALE, look: of('boards', 0xbfa186), wide: 0.145, vary: 0.2 } };
const STONE = [0xb3a594, 0xa59683, 0xc0b3a2, 0x97897a, 0xb0998a, 0xa8a094, 0xc4ae98, 0x8f857a], BUFF = of('concrete', 0xc2ae90), RUBBLE = { block: of('concrete', 0xb5a796), look: of('rubble', 0xb0a190), stone: { tones: hexes(STONE), look: of('rubble', 0xb0a190), mortar: BUFF, high: [0.12, 0.28], long: [0.18, 0.5], rag: 0.05, joint: 0.03, swell: 0.01, rough: 0.02, split: 0.3, vary: 0.2 }, hewn: { tones: hexes(STONE), mortar: BUFF, lay: fitted, size: [0.34, 0.2], big: 0.2, small: 0.35, joint: 0.045, pale: 0.25, cell: 0.1 } };
const PIER = { block: of('concrete', 0xb5a796), look: of('coursed', 0xb9ab99), stone: { ...RUBBLE.stone, look: of('coursed', 0xb9ab99), high: [0.24, 0.42], long: [0.35, 0.9] }, hewn: { tones: hexes(STONE), mortar: BUFF, high: [0.24, 0.44], long: [1.1, 2.1], slips: 0.25, joint: 0.035, pale: 0.25, cell: 0.12 } };
const PLAIN = { look: RUBBLE.look, stone: RUBBLE.stone };
const gap = (u0, u1, y0, y1) => ({ u0, u1, y0, y1, style: null, sill: false, deep: 0.1 }), pane = (a, b, c, d, split = []) => casement(a, b, c, d, { split }, { paint: WHITE, frame: 0.075, deep: 0.05 }), LEAF = { style: { split: [], curtains: false }, make: 'casement', look: WHITE, paint: WHITE, frame: 0.1, ajar: false };

// A pair of glazed doors thrown open, a curtain drawn back inside.
function thrown(m, f, o, [a, b, y0, y1], t, swing = [1, 1]) {
  openDoorway(m, f, o, { u0: a, u1: b, y0, y1 }, { frame: WHITE, wide: 0.07 }); if (m.level < 2) return; const w = (b - a) / 2 - 0.07;
  if (swing[0]) openLeaf(m, f, a + 0.05, o + 0.05, w, y0 + 0.03, y1 - 0.06, t[0], -1, LEAF); if (swing[1]) openLeaf(m, f, b - 0.05, o + 0.05, w, y0 + 0.03, y1 - 0.06, t[1], 1, LEAF);
  for (let i = 0; i < 5; i++) for (const [u, s] of [[a + 0.09, 1], [b - 0.09, -1]]) m.box(f, Math.min(u + s * i * 0.06, u + s * (i + 1) * 0.06), Math.max(u + s * i * 0.06, u + s * (i + 1) * 0.06), o - 0.095, o - (i % 2 ? 0.07 : 0.05), y0 + 0.04, y1 - 0.08, of('render', i % 2 ? 0xd8d0c0 : 0xe6dfd1));
}

function roofs(m) {
  const f = main(), n = wing(), fine = m.level > 1, slope = (way, o0, o1, half, seed) => { const { g, s } = outward(f, R, way), a = Math.min(s * o0, s * o1), b = Math.max(s * o0, s * o1); tileSlope(m, g, { left: () => a, right: () => b, top: [0, TOP], foot: [half, TOP - K * half], kind: OLD, seed }); return [g, a, b]; };
  // the old roof: its west slope comes down lower over a stretch in the middle
  for (const [o0, o1, half, s] of [[0, -9, R, 1], [-9, -12.2, 5.45, 2], [-12.2, D, R - 0.3, 3]]) { const [g, a, b] = slope(-1, o0, o1, half, s); eaveBoards(m, g, a, b, half, TOP - K * half, { deep: 0.2, inn: 0.36, look: CREAM, spout: BLACK }); }
  const [g, a, b] = slope(1, 0, D, W - R, 5); eaveBoards(m, g, a, b, W - R, roof(W), { deep: 0.2, look: CREAM, spout: BLACK }); hipTiles(m, f, [R, 0.02, TOP + 0.02], [R, D, TOP + 0.02], { look: OLD_CAP, r: 0.12, long: 0.45, joint: of('concrete', 0xa79a86), seed: 3 }); if (!fine) crest(m, f, [R, 0, TOP], [R, D, TOP], OLD_CAP, 0.12);
  boardedGable(m, f, { mid: R, half: R, top: TOP, pitch: K, o0: BACK - 0.02, o1: 0, truss: { o: -1.1, tie: 12.62, king: 4.86 }, wood: [0xc2ad96, 0xb8a28a, 0xcbb8a2, 0xb19b84], tones: [0xa67c59, 0x9a714f, 0xb38a68, 0x8d6545], seed: 7 });
  { const B = f.back(0, 0); m.flat(B, [[-R, -D + 0.01, TOP - 0.02], [-0.3, -D + 0.01, roof(0.3) - 0.02], [-0.3, -D + 0.01, roof(0.3) - 0.3], [-R, -D + 0.01, TOP - 0.32]], [0, 1, 0], { ...CREAM, whole: true }); m.flat(B, [[-R, -D + 0.01, TOP - 0.02], [-W, -D + 0.01, roof(W) - 0.02], [-W, -D + 0.01, roof(W) - 0.3], [-R, -D + 0.01, TOP - 0.32]], [0, 1, 0], { ...CREAM, whole: true }); }
  // the new wing, hipped at its east end, running into the old slope in a valley
  const H = 14.33, e = 12.22, M = -3.24, meet = (t) => R + (TOP - (H - (H - e) * t)) / K, RE = 14.58, EE = 17.65;
  for (const [o, s] of [[0, 1], [2 * M, 2]]) { tileSlope(m, n, { left: (t) => meet(t) - 0.03, right: (t) => RE + (EE - RE) * t, top: [M, H], foot: [o, e], kind: NEW, seed: 20 + s }); eaveBoards(m, n, W + 0.02, EE, o, e, { deep: 0.2, look: CREAM, spout: BLACK, way: s > 1 ? -1 : 1 }); if (fine) m.mesh.bar(n.at(meet(0), M, H + 0.02), n.at(meet(1), o, e + 0.03), 0.06, FLASH, 6); }
  { const { g: q, s } = outward(n, EE, 1), c = s * M, p = Math.min(0, s * 2 * M), r = Math.max(0, s * 2 * M); tileSlope(m, q, { left: (t) => c + (p - c) * t, right: (t) => c + (r - c) * t, top: [RE - EE, H], foot: [0, e], kind: NEW, seed: 27 }); eaveBoards(m, q, p, r, 0, e, { deep: 0.2, look: CREAM, spout: BLACK }); }
  for (const [p, q] of [[[meet(0), M, H + 0.02], [RE, M, H + 0.02]], [[RE, M, H + 0.03], [EE, 0, e + 0.05]], [[RE, M, H + 0.03], [EE, 2 * M, e + 0.05]]]) hipTiles(m, n, p, q, { look: NEW_CAP, r: 0.155, long: 0.44, joint: of('concrete', 0xb06a50), seed: 5 });
  // the panels, a strip of lead at their foot
  const L = Math.hypot(H - e, M), at = (v) => [(M * v) / L, e + ((H - e) * v) / L], CELL = gloss(0x17191f, 'black', 70); solarPanels(m, n, { u0: 9.05, u1: 13.68, top: at(3.52), foot: at(1.9), across: 4, cells: CELL }); solarPanels(m, n, { u0: 9.86, u1: 14.55, top: at(1.86), foot: at(0.2), across: 4, cells: CELL }); for (const [a, b, p, q] of [[9.07, 13.66, 3.5, 1.92], [9.88, 14.53, 1.84, 0.22]]) { const [o0, y0] = at(p), [o1, y1] = at(q); m.flat(n, [[a, o0 + 0.03, y0 + 0.08], [b, o0 + 0.03, y0 + 0.08], [b, o1 + 0.03, y1 + 0.08], [a, o1 + 0.03, y1 + 0.08]], [0, 1, 1], BLACK); }
  if (fine) m.flat(n, [[9.7, at(0.22)[0], at(0.22)[1] + 0.05], [14.7, at(0.22)[0], at(0.22)[1] + 0.05], [14.7, at(0.02)[0], at(0.02)[1] + 0.05], [9.7, at(0.02)[0], at(0.02)[1] + 0.05]], [0, 1, 1], FLASH);
  stoveFlue(m, f, 5.25, -4.74, 14.4, 15.96, BLACK, 0.085); if (fine) { const [x, , z] = f.at(5.25, -4.74, 0); m.mesh.lathe({ x, z, sides: 14, rings: [[0.16, 15.93], [0.17, 15.98], [0.02, 16.03]], ...BLACK }); }
  // two slipped tiles by the valley, bedded in mortar
  if (m.level > 2) for (const [u, o] of [[6.6, -3.0], [6.75, -3.2], [6.95, -2.95]]) m.box(f, u - 0.1, u + 0.1, o - 0.1, o + 0.08, roof(u) + 0.02, roof(u) + 0.07, of('concrete', 0xb5b0a6));
}

const box4 = (m, f, [a, b, p, q], y0, how, s, sides = 'flrb') => { const t = (u) => [u, under(u)], w = { y0 }; if (sides.includes('f')) laidWall(m, f, { u0: a, u1: b, o: q, ...w, top: [t(a), t(b)] }, how, 1, s); if (sides.includes('b')) laidWall(m, f.back(0, 0), { u0: -b, u1: -a, o: -p, ...w, top: [[-b, under(b)], [-a, under(a)]] }, how, -1, s + 1); if (sides.includes('l')) laidFlank(m, f, a, -1, { o0: p, o1: q, y0, top: under(a) }, how, s + 2); if (sides.includes('r')) laidFlank(m, f, b, 1, { o0: p, o1: q, y0, top: under(b) }, how, s + 3); };

function walls(m) {
  const f = main(), n = wing(), fine = m.level > 1, some = m.level > 0.5, list = (l) => (some ? l : []);
  // the porch: two piers and the end of the east wall, all of granite in buff mortar
  box4(m, f, [0.28, 0.98, -0.58, -0.1], FOOT, PIER, 31); box4(m, f, [0.3, 0.75, BACK - 0.3, -2.1], FOOT, PIER, 41, 'flr'); box4(m, f, [IN, E, -2.95, -0.1], FOOT, { ...PIER, hewn: { ...PIER.hewn, slips: 0.25 } }, 51, 'fl'); laidFlank(m, f, E, 1, { o0: -3.2, o1: -0.1, y0: FOOT, top: under(E) }, { ...RUBBLE, blocks: [[-0.62, -0.1, 9.9, 10.22], [-0.45, -0.1, 10.26, 10.6], [-0.75, -0.1, 10.64, 10.96], [-0.42, -0.1, 11.0, 11.36], [-0.66, -0.1, 11.4, 11.74]] }, 57);
  if (fine) post(m, f, 0.34, 0.62, -2.1, -0.58, under(0.34) - 0.28, under(0.34), 0xa78767, 'o');
  // the wall at the back of the porch, boards below and above a broad band
  const D1 = [2.12, 3.79, FL + 0.01, 12.05], D2 = [5.55, 7.32, FL + 0.01, 12.05], BAND = [12.1, 12.34], lo = (u) => Math.min(BAND[0], under(u));
  laidWall(m, f, { u0: 0.35, u1: IN, o: BACK, y0: FOOT, top: [[0.35, lo(0.35)], [IN, lo(IN)]] }, { ...CEDAR, holes: [gap(...D1), gap(...D2)] }, 1, 61); const c = (TOP - 0.25 - BAND[1]) / K; laidWall(m, f, { u0: R - c, u1: R + c, o: BACK + 0.01, y0: BAND[1] - 0.02, top: [[R - c, BAND[1]], [R, TOP - 0.25], [R + c, BAND[1]]] }, CEDAR, 1, 67);
  const q = (TOP - 0.25 - BAND[0]) / K; m.wall(f, { u0: R - q, u1: R + q, o: BACK + 0.012, y0: BAND[0] - 0.01, top: [[R - q, BAND[0]], [R - c, BAND[1]], [R + c, BAND[1]], [R + q, BAND[0]]], look: of('boards', 0xa07c5c) }); if (fine) { m.box(f, 0.5, IN, BACK, BACK + 0.05, BAND[0], BAND[1] - 0.03, of('boards', 0xab8665), { under: true }); drumLamp(m, f, 4.62, BACK + 0.03, 11.72, { r: 0.07, look: BLACK }); }
  thrown(m, f, BACK, D1, [1.45, 1.3]); thrown(m, f, BACK, D2, [1.45, 1.4]);
  // the old stone walls; the back is not in any photograph
  const w1 = pane(-4.5, -3.7, 10.85, 11.8), w2 = pane(-8.15, -6.45, 10.75, 11.68, [0.5]), stones = (l) => jambStones(l, { long: [0.42, 0.24], high: 0.3, over: 0.2 });
  laidFlank(m, f, 0.35, -1, { o0: -9, o1: BACK - 0.3, y0: FOOT, top: under(0.35) }, { ...RUBBLE, holes: list([w1, w2]), blocks: stones([w1, w2]) }, 71); laidFlank(m, f, -0.5, -1, { o0: -12.1, o1: -9.1, y0: FOOT, top: roof(-0.5) - 0.25 }, RUBBLE, 73); laidFlank(m, f, 0.4, -1, { o0: D + 0.1, o1: -12.1, y0: FOOT, top: under(0.45) }, RUBBLE, 75);
  laidWall(m, f, { u0: -0.5, u1: 0.4, o: -9.1, y0: FOOT, top: [[-0.5, roof(-0.5) - 0.2], [0.4, under(0.4)]] }, RUBBLE, 1, 77); laidWall(m, f.back(0, 0), { u0: -0.45, u1: 0.5, o: 12.1, y0: FOOT, top: [[-0.45, under(0.45)], [0.5, roof(-0.5) - 0.2]] }, RUBBLE, 1, 78);
  laidWall(m, f.back(0, 0), { u0: -E, u1: -0.4, o: -D - 0.1, y0: FOOT, top: [[-E, under(E)], [-R, TOP - 0.25], [-0.4, under(0.4)]] }, PLAIN, 1, 79); laidFlank(m, f, E, 1, { o0: D + 0.1, o1: -9.2, y0: FOOT, top: under(E) }, PLAIN, 81);
  if (fine) for (const [o0, o1] of [[w1.u0, w1.u1], [w2.u0, w2.u1]]) m.box(f, 0.26, 0.42, o0 - 0.08, o1 + 0.08, 10.68, o0 > -6 ? 10.85 : 10.75, SILL, { under: true, back: true });
  // the wing, all of pale cedar
  const a1 = pane(10.07, 10.68, 10.81, 11.98), a2 = pane(12.26, 13.0, 10.81, 11.98), D3 = [14.55, 16.4, FL + 0.01, 12.0], high = 12.06;
  laidWall(m, n, { u0: E - 0.1, u1: EAST, o: -0.14, y0: FOOT, top: [[E - 0.1, high], [EAST, high]] }, { ...FRESH, holes: [...list([a1, a2]), gap(...D3)] }, 1, 91); laidFlank(m, n, EAST, 1, { o0: -6.34, o1: -0.14, y0: FOOT, top: high }, FRESH, 93); laidWall(m, n.back(0, 0), { u0: -EAST, u1: -E, o: 6.34, y0: FOOT, top: [[-EAST, high], [-E, high]] }, FRESH, 1, 95);
  thrown(m, n, -0.14, D3, [1.75, 1.15]); if (!fine) return;
  for (const [a, b] of [[10.07, 10.68], [12.26, 13.0]]) m.box(n, a - 0.05, b + 0.05, -0.14, -0.05, 10.75, 10.81, WHITE, { under: true }); downpipe(m, n, 11.35, -0.13, FL, 11.85, BLACK); { const { g, s } = outward(f, 0.35, -1); downpipe(m, g, s * -2.95, 0, FL, 11.85, BLACK); }
  for (const u of [14.5, 16.5]) m.box(n, u - 0.05, u + 0.05, 0.68, 0.78, FL, FL + 0.28, of('boards', 0xa8825e), { under: true }); // props under the doors' corners
  { const { g, s } = outward(f, EAST, 1); wallDish(m, g, s * -5.3, 0.02, 12.1, GREY, 0.36, 0.5); }
}

// Two lines of places walked in the same number of steps, for the earth between a wall and the paving.
const even = (line, n) => { const L = [0]; for (let i = 1; i < line.length; i++) L.push(L[i - 1] + Math.hypot(line[i][0] - line[i - 1][0], line[i][1] - line[i - 1][1])); return Array.from({ length: n + 1 }, (_, k) => { const d = (L.at(-1) * k) / n; let i = 1; while (i < line.length - 1 && d > L[i]) i++; const t = (d - L[i - 1]) / (L[i] - L[i - 1]); return [0, 1].map((v) => line[i - 1][v] + (line[i][v] - line[i - 1][v]) * t); }); };
const inset = (line, d) => line.map((p, i) => { const a = line[Math.max(0, i - 1)], b = line[Math.min(line.length - 1, i + 1)], l = Math.hypot(b[0] - a[0], b[1] - a[1]); return [p[0] + ((b[1] - a[1]) / l) * d, p[1] - ((b[0] - a[0]) / l) * d]; });
const OUTER = [[2.95, 0], [3.65, 0.9], [4.55, 1.85], [5.6, 2.65], [6.7, 3.15], [8.2, 3.18], [9.8, 3.02], [11.4, 2.88], [13.4, 2.7], [15.5, 2.42], [17.4, 1.9], [18.9, 1.2], [20, 0.55], [20.5, -0.5], [20.48, -1.7], [20.3, -3.1]], EDGE = [[2.95, -0.2], [4.15, 0.7], [5, 1.3], [7.6, 1.2], [9.8, 0.55], [13, 0.7], [15.5, 0.6], [17.1, 0.6], [18.4, 0.1], [18.7, -0.7], [18.7, -2.4], [18.5, -3.4]];
const BED = [[9.3, 3.45], [9.8, 4.6], [11.2, 5.5], [12.4, 5.8], [13.8, 5.7], [15.2, 5.2], [16.2, 4.5], [17.1, 3.5], [17.35, 2.5]], PLANTER = [[-0.1, -0.7], [0.3, 0.8], [1.1, 2], [1.8, 3.35], [2.8, 4.35], [3.35, 3.75], [2.3, 1.95], [1.15, 0.2]];
const GRANITE = [0xa89c8e, 0x988c7f, 0xb8ac9e, 0x8b8177, 0xa9998c, 0x9e978d, 0xbcab9b, 0x837a72], BOULDERS = { look: of('rubble', 0x9f9488), stone: { ...RUBBLE.stone, tones: hexes(GRANITE), look: of('rubble', 0x9f9488), mortar: of('concrete', 0x6e6355), high: [0.25, 0.5], long: [0.35, 0.85] }, hewn: { tones: hexes(GRANITE), mortar: of('concrete', 0x4b4339), lay: laid, high: [0.22, 0.46], long: [0.85, 1.8], slips: 0.4, joint: 0.05, pale: 0.3, cell: 0.16, rough: 3, out: 0.05 } }, CAPS = [0xaba092, 0x9c9184, 0xb9ae9f, 0x8f867b];
const SOIL = of('render', 0x7d6a55), DARKSOIL = of('render', 0x6a5a48), FLAG = [0xb7b0a8, 0xada69f, 0xc0b9b1, 0xa5a09b].map((h) => of('concrete', h));
const lawn = (u, o) => 8.5 - 0.085 * Math.max(0, o - 4.5), sheetBetween = (m, f, a, b, y, look) => { for (let i = 1; i < a.length; i++) m.flat(f, [[...a[i - 1], y], [...a[i], y], [...b[i], y], [...b[i - 1], y]], [0, 0, 1], look); }, fan = (m, f, ring, y, look) => { const c = [0, 1].map((v) => ring.reduce((s, p) => s + p[v], 0) / ring.length); ring.forEach((p, i) => { const q = ring[(i + 1) % ring.length]; m.flat(f, [[...c, y], [...p, y], [...q, y]], [0, 0, 1], look); }); };

function terrace(m) {
  const f = main(), fine = m.level > 1, near = m.level > 2;
  flags(m, f, [[0.3, -2.6], [0.3, -0.3], [1.55, 0.12], [2.9, -0.15], ...EDGE.slice(1), [19.4, -4.6], [20.6, -6.4], [20.6, -9.4], [EAST, -9.4], [EAST, -3.05], [E, -3.05], [E, -2.6]], FL, 3, FLAG); flags(m, f, [[-3.2, -12.4], [0.35, -12.4], [0.35, -2.2], [-1.5, -2.2], [-3.2, -4.2]], FL + 0.02, 8, FLAG);
  const n = fine ? 30 : 8, out = inset(OUTER, 0.3); sheetBetween(m, f, even(EDGE, n), even(out, n), FL + 0.05, SOIL); beddedWall(m, f, inset(OUTER, 0.18).map(([u, o]) => [u, o, 9.98 + 0.03 * Math.sin(u * 2.7)]), { foot: 8.0, wide: 0.5, face: BOULDERS, caps: CAPS, bed: of('concrete', 0x6a5f50), seed: 5 });
  // the planter west of the steps
  const P = PLANTER; beddedWall(m, f, inset(P, -0.2).map(([u, o]) => [u, o, 9.72]), { foot: 7.4, wide: 0.44, face: BOULDERS, caps: CAPS, bed: of('concrete', 0x6a5f50), seed: 15 }); fan(m, f, P, 9.66, SOIL);
  slateSteps(m, turnedAt(f, 2.05, -0.15, 0.58), -0.86, 0.86, 0, FL - 0.01, ...(m.level < 1 ? [3, 0.45, 1.23] : [10, 0.135, 0.37]), { seed: 3 });
  // the steps up the bank behind the west lawn
  looseSteps(m, turnedAt(f, -0.5, -21.9, -0.17), -0.9, 0.9, 0, 12.98, ...(m.level < 1 ? [4, 0.725, 2.5] : [20, 0.145, 0.5]));
  if (m.level >= 1) mownLawn(m, f, [-7.6, -3.2], -14.6, -7.5, FL + 0.06, { seed: 3 });
  // the bed below the wall, and the slabs laid round it and through the lawn
  fan(m, f, [...BED, [14, 2.7], [11, 2.9]], lawn(12, 4) + 0.12, DARKSOIL); stoneBedEdge(m, f, BED, lawn, { high: 0.3, seed: 4 });
  steppingSlabs(m, f, [[20.78, 1.97, 0.55], [20.98, 1.41, 0.44], [21.17, 0.76, 0.36], [21.27, 0.14, 0.28], [21.32, -0.55, 0.2], [21.34, -1.27, 0.12], [21.25, -2.0, 0.09], [21.05, -2.72, 0.05], [20.9, -3.45, 0], [20.75, -4.15, -0.05]], lawn, { long: 1.02, wide: 0.34, proud: 0.02 }); steppingSlabs(m, f, [[5.16, 3.73, -1.55], [5.94, 4.66, -1.9], [7.09, 5.64, -1.9], [8.06, 6.48, -2.0], [9.18, 7.18, -1.95], [10.23, 7.96, -1.83], [11.03, 8.88, -1.8], [11.45, 9.86, -1.74], [11.79, 11.05, -1.72], [12.0, 12.2, -1.7]], lawn, { long: 0.88, wide: 0.5, proud: 0.02 });
  if (!fine) return;
  // what stands out on it
  const WICKER = { weave: 0x4a3f38, pad: 0xe9e2d6, skirt: 0.03, thick: 0.12 }; lounger(m, f, 11.0, -0.75, FL, 0.42, WICKER); lounger(m, f, 13.15, -1.4, FL, 0.42, WICKER); m.box(turnedAt(f, 12.1, -1.05, 0.42), -0.3, 0.3, -0.3, 0.3, FL, FL + 0.36, of('boards', 0xa89c8c), { back: true }); sunshade(m, f, 11.87, -1.65, FL, { top: 2.38, r: 1.06, canvas: of('render', 0xeee6da) });
  for (const [u, a] of [[7.5, 0.25], [8.25, -0.15]]) caneChair(m, f, u, -2.6 + u * 0.1, FL, a);
  const TEAK = [0xb98a55, 0xa97a48, 0xc79963]; slatTable(m, f, -1.35, -6.5, FL + 0.02, { long: 1.9, wide: 0.95, turn: 1.45, wood: TEAK }); for (const [u, o, t] of [[-0.4, -6.0, 1.57], [-0.4, -7.0, 1.57], [-2.3, -6.0, -1.57], [-2.3, -7.0, -1.57], [-1.3, -5.1, 3.14], [-1.4, -7.9, 0]]) slatArmchair(m, f, u, o, FL + 0.02, t, TEAK); sunshade(m, f, -1.35, -6.5, FL, { top: 2.5, r: 1.5, canvas: of('render', 0xe9e1d6) }); kettleGrill(m, f, -0.75, -3.6, FL + 0.02);
  if (near) { m.box(f, 8.0, 8.35, -2.3, -2.05, FL, FL + 0.3, of('render', 0xb9a98f)); }
}

// The hut at the foot of the garden: dark stained boards, grey sheets, open to the south, with a wide opening without glass in its west gable that looks over the fields. Its ridge is nearer the back.
function hut(m) {
  const g = turnedAt(main(), 7.915, 11.093, 0.47), DARK = [0x6a4c33, 0x5a402a, 0x78593d, 0x4c3524, 0x735341], DIM = of('boards', 0x2a201a), hole = { u0: -0.74, u1: 0.84, y0: 8.45, y1: 9.48, style: null, deep: 0.1, sill: false }; boardedBarn(m, g, { u0: -1.1, u1: 1.1, ridge: [0, 10.64], front: { o: 1.83, eave: [1.92, 9.64] }, back: { o: -1.02, eave: [-1.1, 9.98] }, foot: 7.1, cover: { sheet: of('sheet', 0x8b9189) }, tones: DARK, look: of('boards', 0x624732), wide: 0.15, verge: BLACK, cap: BLACK, over: 0.05, spout: null, seed: 5, walls: { left: { holes: [hole] }, front: { open: true } } });
  if (m.level < 2) return; m.box(g, 1.04, 1.07, -0.97, 1.8, 7.3, 9.7, DIM, { back: true }); m.box(g, -1.05, 1.05, -0.97, -0.94, 7.3, 9.9, DIM, { back: true }); m.box(g, -1.05, 1.05, -0.94, -0.55, 7.75, 7.8, of('boards', 0x5a4634), { under: true });
  const { g: l, s } = outward(g, -1.1, -1), a = Math.min(s * hole.u0, s * hole.u1), b = a + 1.58, F = [0xa98a68, 0xb99b78]; for (const [p, q, y, z, w] of [[a - 0.06, b + 0.06, 8.37, 8.45, 'u'], [a - 0.06, b + 0.06, 9.48, 9.54, 'u'], [a - 0.06, a, 8.45, 9.48, 'y'], [b, b + 0.06, 8.45, 9.48, 'y']]) post(m, l, p, q, 0, 0.05, y, z, F[w === 'y' ? 0 : 1], w);
  for (const u of [-1.06, 1.06]) post(m, g, u - 0.04, u + 0.04, 1.75, 1.84, 7.3, 9.6, 0x8a6a48); uprightBoards(m, g, { u0: 0.45, u1: 1.1, o: 1.84, y0: 7.3, top: [[0.45, 8.3], [1.1, 8.3]], tones: DARK, look: of('boards', 0x624732), wide: 0.15, seed: 8 }); m.box(g, 0.42, 1.12, 1.78, 1.9, 8.3, 8.35, of('boards', 0x8a6a48), { back: true, under: true }); m.box(g, -1.14, 1.14, -1.06, 1.88, 6.7, 7.32, of('concrete', 0xa49c90), { back: true });
}

// The bank below the hedge, its heights from the survey, overgrown with low shrubs (P1347).
const BANK = landTable([-14, -8, -2, 4], [-2, 0, 4, 8, 12, 16], [[9.11, 9.21, 9.47, 9.38], [8.81, 8.88, 9.09, 9.01], [8.34, 8.35, 8.35, 8.39], [7.9, 7.97, 7.98, 8.07], [7.53, 7.6, 7.61, 7.71], [7.19, 7.27, 7.28, 7.37]]);
const ESCALLONIA = [0x4a5c2c, 0x3d4f26, 0x586a36, 0x33431f, 0x6a5a38], green = (l) => l.map((h) => of('render', h));
function garden(m) {
  const f = main(), fine = m.level > 1, near = m.level > 2, some = m.level > 0.5, Y = FL + 0.05;
  nikauPalm(m, f, { at: [11.25, 3.85], foot: 8.5, neck: 10.35, crown: 10.95, reach: 2.75, lean: 0.62, seed: 3 });
  // the big clipped hedge round the west garden
  hedgeAlong(m, f, [[-0.9, -2.1], [-4, -2.5], [-7.2, -3.0], [-9.4, -3.4]], 9.0, { high: 1.85, wide: 2.7, tint: ESCALLONIA, leaf: 1.1, coat: near ? 2 : 0.5 }); hedgeAlong(m, main(), [[-9.2, -3.0], [-9.4, -9], [-9.6, -15], [-9.3, -22.5]].map(([u, o]) => [u, o]), 9.9, { high: 1.9, wide: 2.6, tint: ESCALLONIA, leaf: 1.1, coat: near ? 2 : 0.5 });
  const mound = (u, o, y, r, h, looks, more) => !some && r < 1.15 ? null : leafMound(m, [...[0, 2].map((i) => f.at(u, o, 0)[i]), y], r, h, { looks: green(looks), afar: green([looks[0], looks[1]]), many: 420, size: 0.05, seed: Math.round(Math.abs(u * 31 + o * 17)) + 1, ...more }), GREY = [0x8a937c, 0x77816a, 0x9aa28c, 0x6c7660], OLIVE = [0x5d6b36, 0x4c5a2c, 0x6f7d42, 0x3f4c26], DARK = [0x3c4b2a, 0x4a5a34, 0x324024, 0x5a6a40], GOLD = [0x8a8a34, 0xa39c3c, 0x74782e, 0xb9ac3e];
  if (some) mat(m, f, [-13.5, 1.6], () => -0.9, (u) => Math.min(13.5, 12 - u * 0.15), (u, o) => BANK(u, o) + 0.12, { rough: 1.25, thick: 60, tall: 0.02, leaves: [0x4a5c2c, 0x3d4f26, 0x586a36, 0x5f5a34], under: [0x2f3c1c, 0x3a4823, 0x27321a], blades: [0x6d6a44], leaf: 1.3 });
  // daisies, euryops and the clipped square bush beside the steps
  if (some) for (const [u, o, y, r, h] of [[-5.8, -15.3, 10.2, 0.95, 0.8], [-4.4, -15.6, 10.3, 0.7, 0.6], [-6.4, -18.9, 11.6, 1.1, 0.9], [-4.9, -19.2, 11.8, 1.0, 0.9], [-3.6, -19.6, 12, 0.9, 0.8], [-7.6, -17.3, 11.0, 0.9, 0.8], [-3.0, -15.6, 10.3, 0.5, 0.5]]) mound(u, o, y, r, h, OLIVE, { flowers: 0.45, flower: of('render', 0xf1efec), petal: 0.05 });
  for (const [u, o, y, r, h] of [[-7.7, -14.9, 10.3, 1.0, 1.1], [-3.5, -26.5, 13.6, 1.3, 1.6], [-5, -25.6, 13.5, 1.1, 1.3]]) mound(u, o, y, r, h, GOLD, { flowers: 0.3, flower: of('render', 0xe0c23c), petal: 0.045 });
  hedgeAlong(m, f, [[0.6, -19.8], [2.6, -20.1]], 11.4, { high: 2.2, wide: 2.4, tint: [0x46602c, 0x3a5226, 0x567036, 0x2f4520], leaf: 1.1 });
  for (const [u, o, y, r, h] of [[4.2, -20.5, 11.2, 1.4, 1.7], [6.6, -21.4, 11.5, 1.5, 1.9], [9.2, -21, 11.6, 1.5, 1.7], [12.2, -20.4, 11.8, 1.6, 1.8], [15.2, -18.6, 11.6, 1.5, 1.7], [18.2, -17.6, 11.5, 1.5, 1.6]]) mound(u, o, y, r, h, u > 11 ? OLIVE : DARK);
  // shrubs along the field's side of the slabs, and the young ones in the bed
  if (some) for (const [u, o, r, h, l] of [[3.4, 6.1, 0.8, 1.1, GREY], [4.9, 6.9, 0.9, 1.2, DARK], [5.9, 8.0, 0.85, 1.0, OLIVE], [6.2, 9.3, 0.6, 0.7, GREY], [5.2, 9.2, 0.8, 0.9, DARK], [14.6, 12.2, 0.45, 0.6, OLIVE], [17.2, 13.1, 0.7, 0.9, OLIVE], [18.0, 12.6, 0.6, 0.8, GREY]]) mound(u, o, lawn(u, o) - 0.05, r, h, l, { loose: 1.5 });
  for (const [u, o, r, h, l] of [[10.6, 15.6, 1.75, 3.9, OLIVE], [8.6, 16.2, 1.6, 3.1, DARK], [17.6, 15.6, 1.5, 2.2, OLIVE], [20.3, 14.6, 1.3, 1.9, OLIVE]]) mound(u, o, lawn(u, o) - 0.3, r, h, l, { loose: 1.6, many: 330, size: 0.06 });
  if (some) grow(m, 'rackettown'); if (!fine) return;
  // thrift, rosemary and lavender in the earth behind the wall
  const a = even(EDGE, 46), b = even(inset(OUTER, 0.45), 46), rows = []; for (let i = 0; i <= 46; i++) for (let j = 0; j < 2; j++) { const q = chance(i * 3.3 + j * 7.1), t = 0.35 + 0.6 * chance(i * 1.9 + j * 5), [u, o] = [0, 1].map((v) => a[i][v] + (b[i][v] - a[i][v]) * t); rows.push(q < 0.45 ? ['seapink', u, o, Y, 0.26 + 0.1 * q, i] : q < 0.78 ? ['rosemary', u, o, Y, 0.3 + 0.2 * (q - 0.45), i] : ['lavender', u, o, Y, 0.34, i]); }
  for (const [k, u, o, s] of [['rosemary', 0.5, 0.2, 0.4], ['seapink', 0.9, 1.0, 0.32], ['rosemary', 1.5, 1.6, 0.42], ['seapink', 2.0, 2.4, 0.34], ['lavender', 2.6, 3.1, 0.38], ['seapink', 1.2, 0.5, 0.3], ['rosemary', 2.9, 3.4, 0.35]]) rows.push([k, u, o, 9.68, s, u]);
  for (const [i, [k, u, o, y, s]] of rows.entries()) if (k === 'seapink') thriftCushion(m, f, u, o, y, { r: s * 0.45, heads: 9 + (i % 7), seed: i + 1 }); set(m, f, rows.filter((r) => r[0] !== 'seapink'));
  const g = lawn(12, 4) + 0.1; set(m, f, [['lavender', 10.1, 3.7, g, 0.5], ['lavender', 10.5, 4.6, g, 0.5, 1], ['rosemary', 11.9, 4.9, g, 0.45, 2], ['bronzeflax', 12.6, 4.0, g, 0.75, 1], ['tuft', 12.2, 3.5, g, 0.6], ['lavender', 13.2, 5.0, g, 0.55, 3], ['rosemary', 13.9, 3.9, g, 0.5, 4], ['tuft', 14.3, 4.9, g, 0.5, 2], ['bronzeflax', 15.1, 3.6, g, 0.7, 2], ['lavender', 15.6, 4.3, g, 0.45], ['tuft', 16.3, 3.4, g, 0.5, 1], ['lavender', 11.4, 3.2, g, 0.45, 2]]);
  set(m, f, Array.from({ length: 13 }, (_, i) => { const p = even(inset(OUTER, -0.45).slice(8), 12)[i]; return ['lushstraps', p[0], p[1], lawn(...p), 0.55 + 0.15 * chance(i * 3), i * 1.3]; }));
  set(m, f, [['flax', 8.9, 9.1, lawn(0, 9.1), 0.9, 1], ['flax', 10.6, 10.5, lawn(0, 10.5), 0.75, 2], ['tuft', 7.6, 7.6, lawn(0, 7.6), 0.5], ['lavender', 9.5, 8.6, lawn(0, 8.6), 0.4], ['tuft', 8.2, 8.2, lawn(0, 8.2), 0.45, 2]]);
}

export const RACKET_TOWN = { 257593957: built(roofs, walls, terrace, hut, garden) };

// High Barn, Higher Town, St Martin's: a granite barn made into a house, on the lane down to Par Beach.
// Read from P555 (2025, from its gate), solved with the laser survey. H: u along the front from its west corner, o out (south) from it. Heights are metres over mean sea.
// Judged: the back wing (its roofs are the survey's, its walls no photograph shows, so they stand plain), the west end, how far the boarded lean-to runs back, the gate's hinge side (out of the picture).
import { boulder, chance, gutter, pipe, ridge } from '../kit.js';
import { Frame, lin } from '../parts.js';
import { LAYER } from '../textures.js';
import { granite, slated } from '../recipes.js';
import { blunt, hewn } from '../hewn.js';
import { built, edged, gloss, hexes, of, outward, sheet } from '../kit/basics.js';
import { ironWheel, nameSlate, roundLamp, steelFlue } from '../kit/fittings.js';
import { grow, set } from '../kit/planting.js';
import { bargeLine } from '../kit/roofs.js';
import { levelBoards, tonedBoards } from '../kit/walls.js';
import { barGate, dryWall } from '../kit/yardwalls.js';

const H = new Frame(3233.82, -5634.73, 0.9969, -0.0787), box = edged(0.005);
const WHITE = gloss(0xf1f1ee), BLACK = gloss(0x222327, 'black'), SILL = of('slate', 0x55564f), BOARD = of('boards', 0x7f7a76), CAP = of('concrete', 0x8a8578);
const STONE = { tones: hexes([0x9a907d, 0x8a7f6b, 0xaaa193, 0x7c725f, 0xa1947b, 0xb2a999, 0x93856c]), look: of('coursed', 0x877d6b), mortar: of('concrete', 0x786b5a), high: [0.2, 0.44], long: [0.22, 0.8], rag: 0.052, joint: 0.012, swell: 0.016, rough: 0.014, split: 0.34, vary: 0.24 };
const L = 8.64, TOP = [-2.17, 40.1], FRONT = [0.2, 38.11], BACK = [-5.02, 38.0], FOOT = 33.2, FLOOR = 34.53;
const at = (o) => (o > TOP[0] ? TOP[1] + ((FRONT[1] - TOP[1]) * (o - TOP[0])) / (FRONT[0] - TOP[0]) : TOP[1] + ((BACK[1] - TOP[1]) * (TOP[0] - o)) / (TOP[0] - BACK[0]));
// The pale slates among the dark, course by course from the gutter up, as P555 has them: [from, to] along the roof.
const PALE = [[[8.35, 8.7]], [[0, 0.35], [0.95, 1.2], [3.8, 5], [5.3, 6.1], [7.05, 7.3], [8.2, 8.5]], [[0.25, 0.5], [3.95, 5.1], [5.4, 6.2]], [[0, 0.65], [4.1, 5.25], [5.85, 6.4], [7.9, 8.15]], [[0.25, 0.5], [3.4, 3.65], [4.55, 6], [8.3, 8.7]], [[0, 1.25], [5, 6.1], [6.4, 6.7]], [[0.25, 1.4], [5.4, 6.5], [8.3, 8.7]], [[0, 1.5], [2.7, 2.95], [3.35, 3.8], [4.4, 6.7]], [[1.3, 3.65], [5.1, 5.4], [5.7, 6.8], [7.15, 7.4], [8.3, 8.7]], [[0, 0.4], [1.3, 4.1], [5.25, 5.8], [6.1, 7], [7.3, 7.5], [8.4, 8.7]], [[1.5, 4.25], [5.8, 6.6], [7.4, 8.7]], [[0, 0.4], [5.5, 6.1], [7.25, 8.6]], [[0, 0.8], [7, 8.6]], [[0, 2.5], [5.6, 8.7]]];
const FAR = { wide: 0.25, slate: [0x676569, 0x6c6a6c], growth: [0x6c6a6c], vary: 0.1 }, SLATES = { wide: 0.25, slate: [0x57555a, 0x605e62, 0x4f4d52, 0x69676a], growth: [0x85817d, 0x7a7774, 0x8f8b86], vary: 0.16 };
const pane = (u0, u1, y0, y1, split = []) => ({ u0, u1, y0, y1, style: { split, grid: split.length ? [1, 2] : [2, 2] }, make: 'casement', paint: WHITE, look: WHITE, deep: 0.07, sill: false, ajar: false });

function house(m) {
  const near = m.level > 2, fine = m.level > 1, T = at(0) - 0.05;
  const wins = [pane(2.07, 2.73, 37.17, 38.0), pane(3.87, 4.88, 37.17, 38.0, [0.5]), pane(6.0, 6.67, 37.17, 38.0), pane(2.08, 2.73, 35.72, 36.46), pane(6.83, 7.55, 35.8, 36.5)], way = { u0: 4.87, u1: 5.72, y0: FLOOR, y1: 36.5, style: null, deep: 0.1, sill: false };
  const wall = (f, w, seed) => (fine ? granite(m, f, w, 'coursed', { ...STONE, seed }) : sheet(m, STONE.look)(f, w)), line = [[BACK[0], at(BACK[0]) - 0.05], [TOP[0], TOP[1] - 0.05], [0, T]];
  wall(H, { u0: 0, u1: L, y0: FOOT, top: [[0, T], [L, T]], holes: [...wins, way] }, 5);
  wall(H.back(0, BACK[0]), { u0: -L, u1: 0, y0: FOOT, top: [[-L, line[0][1]], [0, line[0][1]]] }, 9);
  for (const [u, w] of [[0, -1], [L, 1]]) { const { g, s } = outward(H, u, w), top = line.map(([o, y]) => [s * o, y]).sort((p, q) => p[0] - q[0]); wall(g, { u0: top[0][0], u1: top.at(-1)[0], y0: FOOT, top }, 11 + w); }
  // slates, every course; bare boards white at the two ends
  const run = Math.hypot(FRONT[0] - TOP[0], TOP[1] - FRONT[1]), a = -0.07, b = L + 0.07;
  slated(m, H, { left: () => a, right: () => b, top: TOP, foot: FRONT, gauge: run / 15, ...(near ? SLATES : FAR), grown: (u, v) => { if (!near) return 0; const r = PALE[Math.min(13, Math.floor(((run - v) / run) * 15))] ?? []; return r.some(([p, q]) => u >= p && u <= q) ? 1 : 0; }, seed: 3 });
  slated(m, H, { left: () => a, right: () => b, top: TOP, foot: [BACK[0] - 0.2, at(BACK[0] - 0.2)], gauge: 0.21, ...(near ? SLATES : FAR), grown: (u, v) => (near && chance(Math.floor(v / 0.21) * 7.3 + Math.floor(u / 0.9) * 3.1) > 0.62 ? 1 : 0), seed: 4 });
  if (near) ridge(m, H, a, b, TOP[0], TOP[1] + 0.03, 0.75, CAP, { long: 0.4 }); else for (const s of [1, -1]) m.flat(H, [[a, TOP[0], TOP[1] + 0.07], [b, TOP[0], TOP[1] + 0.07], [b, TOP[0] + s * 0.25, TOP[1] - 0.14], [a, TOP[0] + s * 0.25, TOP[1] - 0.14]], [0, s, 1], CAP);
  if (m.level < 1) { m.box(H, way.u0, way.u1, -0.05, 0.01, FLOOR, 36.5, BOARD); return; }
  for (const [u, w] of [[a, -1], [b, 1]]) { const { g, s } = outward(H, u, w); bargeLine(m, g, [BACK[0] - 0.18, TOP[0], FRONT[0] - 0.02].map((o) => [s * o, at(o)]).sort((p, q) => p[0] - q[0]), 0, 0.15, WHITE); }
  if (near) { gutter(m, H, a - 0.05, b + 0.03, FRONT[0] - 0.02, FRONT[1] - 0.01, BLACK); gutter(m, H.back(0, 0), -b, -a, -(BACK[0] - 0.2) - 0.02, at(BACK[0] - 0.2) - 0.01, BLACK); } box(m, H, a, b, 0.0, 0.08, 37.99, FRONT[1] - 0.02, BLACK);
  m.skylight(H, { u0: 7.27, u1: 7.7, mid: TOP[0], ridge: TOP[1], o: FRONT[0], y: FRONT[1], from: 1 - 1.58 / run, to: 1 - 1.05 / run, sash: BLACK }); steelFlue(m, H, 0.9, -1.55, at(-1.55), 40.3, 0.082);
  if (!fine) { m.box(H, way.u0, way.u1, -0.1, -0.05, FLOOR, 36.5, BOARD); return; }
  { const E = outward(H, L, 1).g; pipe(m, E, 0.42, 0, 33.6, 37.72, BLACK); if (near) m.mesh.bar(H.at(L + 0.07, 0.24, 38.02), H.at(L + 0.07, -0.42, 37.72), 0.034, BLACK, 8); }
  for (const w of wins) box(m, H, w.u0 - 0.06, w.u1 + 0.07, -0.08, 0.06, w.y0 - 0.055, w.y0, SILL);
  // the door: silver boards on two long hinges, an iron ring; the great stones over it and over the low window
  tonedBoards(m, H, { u0: way.u0, u1: way.u1, o: -0.09, y0: FLOOR + 0.02, top: 36.5, hex: 0x8d8681, seed: 4, wide: 0.14 }); for (const y of [35.87, 35.0]) box(m, H, 4.84, 5.27, -0.075, -0.055, y - 0.022, y + 0.022, gloss(0x8fa0a8, 'grey'));
  if (near) { for (let i = 0; i < 10; i++) { const p = (k) => H.at(5.6 + 0.045 * Math.cos(k * 0.628), -0.04, 35.47 + 0.045 * Math.sin(k * 0.628)); m.mesh.bar(p(i), p(i + 1), 0.008, BLACK, 4); } box(m, H, 5.56, 5.76, -0.07, -0.045, 35.52, 35.56, BLACK); }
  const cell = near ? 0.05 : 0.14; for (const [u0, u1, y0, y1, hex, s] of [[4.7, 5.92, 36.52, 36.88, 0xb3a78f, 5], [2.0, 2.98, 36.5, 36.83, 0xa59a86, 6], [7.8, 8.6, 36.15, 36.55, 0xb7b09f, 7], [7.65, 8.55, 37.05, 37.45, 0xb29a78, 8], [5.05, 5.75, 37.25, 37.62, 0xa89d88, 9]]) hewn(m, H, blunt(u0, u1, y0, y1, s), { color: lin(hex) }, { seed: 50 + s, out: 0.022, pale: 0.08, cell });
  if (near) { roundLamp(m, H, 4.68, 36.26, 0.03); nameSlate(m, H, 'high barn', 4.62, 0.02, 36.02, 0.24); }
  for (const [i, u] of [1.42, 2.52, 3.55].entries()) ironWheel(m, H, u, 0.2, 34.64, 0.405, { spokes: 6, turn: i * 0.4 });
}

// What stands behind: the long low wing under its own ridge, and the boarded lean-to on the east end.
function behind(m) {
  const look = STONE.look, far = -9.95, W = [[0.1, 36.05], [4.9, 37.95], [8.1, 36.85]], o1 = BACK[0] + 0.05, slates = of('slate', 0x5c5a60);
  m.wall(H.back(0, far), { u0: -8.1, u1: -0.1, y0: FOOT, top: W.map(([u, y]) => [-u, y - 0.03]).reverse(), look });
  for (const [u, w, y] of [[0.1, -1, 36.02], [8.1, 1, 36.82]]) { const { g, s } = outward(H, u, w), q = [s * far, s * o1].sort((p, r) => p - r); m.wall(g, { u0: q[0], u1: q[1], y0: FOOT, top: [[q[0], y], [q[1], y]], look }); }
  for (const [p, q] of [[W[1], W[0]], [W[1], W[2]]]) { const s = Math.sign(q[0] - p[0]), e = q[0] + s * 0.15, y = q[1] - 0.06; m.flat(H, [[p[0], o1 + 0.2, p[1] + 0.04], [p[0], far - 0.1, p[1] + 0.04], [e, far - 0.1, y], [e, o1 + 0.2, y]], [s * 0.4, 0, 1], slates); if (m.level > 0.5) m.flat(H, [[e, o1, y], [e, far - 0.1, y], [e, far - 0.1, y - 0.14], [e, o1, y - 0.14]], [s, 0, 0], BLACK); }
  const a = L, b = 10.0, f0 = -1.0, f1 = -4.6, y = (u) => 37.5 - (u - 8.7) * 0.61, F = new Frame(...[H.at(0, f0, 0)].map((p) => p[0]), H.at(0, f0, 0)[2], ...H.t), low = of('boards', 0x8f8d86);
  levelBoards(m, F, { u0: a, u1: b, y0: FOOT, top: [[a, y(a)], [b, y(b)]], look: low, high: 0.14, seed: 3 }); levelBoards(m, outward(H, b, 1).g, { u0: -f0, u1: -f1, y0: FOOT, y1: y(b), look: low, high: 0.14, seed: 8 }); m.wall(H.back(0, f1), { u0: -b, u1: -a, y0: FOOT, top: [[-b, y(b)], [-a, y(a)]], look: low });
  m.flat(H, [[a, f0 + 0.08, y(a) + 0.09], [b + 0.1, f0 + 0.08, y(b + 0.1) + 0.09], [b + 0.1, f1, y(b + 0.1) + 0.09], [a, f1, y(a) + 0.09]], [0.5, 0, 1], of('slate', 0x67666a)); m.flat(H, [[a, f0 + 0.08, y(a) + 0.08], [b + 0.1, f0 + 0.08, y(b + 0.1) + 0.08], [b + 0.1, f0 + 0.08, y(b + 0.1) - 0.05], [a, f0 + 0.08, y(a) - 0.05]], [0, 1, 0], WHITE);
}

// Before it: a bed edged with flat stones, the rough gatepost on the left, the field gate.
function yard(m) {
  if (m.level < 1) return; const near = m.level > 2;
  if (m.level > 1) { dryWall(m, H, [[-0.35, 0.55, 34.3, 34.6], [2.2, 0.62, 34.3, 34.62], [4.7, 0.6, 34.3, 34.6]], 1, 7, 0.3); m.flat(H, [[-0.3, 0, 34.6], [4.75, 0, 34.6], [4.7, 0.5, 34.6], [-0.3, 0.45, 34.6]], [0, 0, 1], of('concrete', 0x9a9486)); box(m, H, 4.75, 5.95, -0.1, 0.5, 34.1, FLOOR, of('concrete', 0xa59777)); }
  boulder(m, H, -0.95, 0.1, 34.95, [0.36, 0.4, 1.9], 0.2, 12, { tones: hexes([0x6f6a5c, 0x5e5a4d, 0x827b6a]), sides: near ? [14, 8] : [8, 5], square: 0.7 });
  barGate(m, H, 4.25, 7.54, 10.4, 34.47, { high: 1.22, mid: 6.91, rails: 4, stout: 0.062 });
  if (m.level > 1) set(m, H, [['straps', 0.45, 0.3, 34.62, 0.38], ['straps', 2.95, 0.34, 34.62, 0.4, 2], ['straps', 4.45, 0.34, 34.6, 0.42, 4], ['gazania', 1.55, 0.36, 34.62, 0.5], ['gazania', 1.95, 0.34, 34.62, 0.34, 3], ['goldmat', 3.75, 0.32, 34.62, 0.34], ['montbretia', 6.3, 0.35, 34.45, 0.62, 1], ['straps', 6.62, 0.55, 34.45, 0.66, 2], ['montbretia', 7.15, 0.4, 34.45, 0.6, 5], ['straps', 7.6, 0.45, 34.45, 0.7, 3]]);
}
export const HIGH_BARN = { 233644826: built(house, behind, yard, (m) => grow(m, 'highbarn')) };

// The beach cafe at Old Grimsby, Tresco: two pairs of old boat sheds under red clay tiles, their gables boarded and glazed to the sea between piers of rubble, a fifth shed of upright boards over the lane, and the terrace behind its fence of split logs.
// Read from P1557 (from the water, before the fifth shed was made longer), P1349 (from the rocks), P1230 (the roofs from behind) and P87, solved together with the laser survey (photo-tools/house).
// B, C and D are the three fronts: u runs along each from its south end, o out from it to the sea, metres over mean sea. The map draws the fronts 2 m too far out.
// Judged: the backs and the walls between the lanes, seen only from far off: rubble, as at the piers; what stands inside.
import { Frame } from '../parts.js';
import { POINTING } from '../recipes.js';
import { ridge, timber } from '../kit.js';
import { built, gloss, hexes, of } from '../kit/basics.js';
import { granitePier, laidWall, sideWall, tonedBoards, uprightBoards } from '../kit/walls.js';
import { bargeLine, tileSlope } from '../kit/roofs.js';
import { oakLight } from '../kit/windows.js';
import { terraceRail } from '../kit/metal.js';
import { logFence } from '../kit/yardwalls.js';
import { flatRing } from '../kit/ground.js';
import { flagstaff, steelFlue } from '../kit/fittings.js';
import { cantedParasol, slattedChair, slatTable } from '../kit/furniture.js';
import { grow } from '../kit/planting.js';

const B = [-699.191, -5782.992, 0.42031, -0.90738], C = [-696.303, -5793.747, 0.56365, -0.82602], D = [-687.641, -5801.789, 0.52407, -0.85168], FALL = 0.939, FLOOR = 4.5, FOOT = 3.9, OVER = 0.25;
const TILES = { far: 0x9c5440, tones: [0xa0553f, 0x964e3b, 0xa85d47, 0x8d4a39, 0xa0653f, 0xa45943, 0x9b523e], wide: 0.34, gauge: 0.36 }, CAPS = of('concrete', 0xa2583f), SILVER = [0x999389, 0x928b82, 0x9f998f, 0x8d867d], BOARDS = of('boards', 0x9c948a), BARGE = of('boards', 0xb9b2a8), DARK = of('boards', 0x4c443b), OAK = gloss(0x9a8d7b, 'brown'), GOLD = gloss(0xa87a4c, 'brown');
const STONE = { tones: hexes([0xa3937b, 0x93846e, 0xb2a38c, 0x857864, 0xab9877, 0xbcb09c]), look: of('rubble', 0xa0917a), mortar: POINTING.brown, high: [0.14, 0.32], long: [0.18, 0.5], split: 0.75, swell: 0.02, fill: true };
const glass = (a, b, y1, split, more) => oakLight(a, b, FLOOR + 0.03, y1, split, { paint: OAK, frame: 0.1, deep: 0.16, ...more });
// One shed: its ridge at c, y; left and right, how far each slope runs and whether it falls into a valley; long; beam: the height its front gable of boards starts at.
function shed(m, f, { c, y, left, right, long, beam, front, seed }) {
  const g = f.across(c, 0, -1), at = (h) => y - FALL * h, back = -long;
  for (const [s, h] of [[1, left], [-1, right]]) {
    tileSlope(m, g, { left: () => back - 0.12, right: () => OVER, top: [0, y], foot: [s * h, at(h)], kind: TILES, seed: seed + s }); m.flat(g, [[back - 0.1, 0, y - 0.07], [OVER - 0.01, 0, y - 0.07], [OVER - 0.01, s * h, at(h) - 0.07], [back - 0.1, s * h, at(h) - 0.07]], [0, 0, -1], DARK);
    m.flat(g, [[back - 0.1, s * h, at(h) - 0.08], [OVER, s * h, at(h) - 0.08], [OVER, s * h, at(h) + 0.02], [back - 0.1, s * h, at(h) + 0.02]], [0, s, 0], DARK);
  }
  ridge(m, g, back - 0.12, OVER, 0, y + 0.05, FALL, CAPS, { r: 0.13 }); if (m.level === 2) m.box(g, back - 0.12, OVER, -0.12, 0.12, y - 0.02, y + 0.09, CAPS);
  const a = c - left, b = c + right, low = (h) => at(h) - 0.09, line = [[a + 0.02, low(left)], [c, low(0)], [b - 0.02, low(right)]], yl = Math.min(low(left), low(right)); for (const [o, look] of [[OVER, BARGE]]) bargeLine(m, f, [[a, at(left) + 0.02], [c, y + 0.02], [b, at(right) + 0.02]], o + 0.012, 0.24, look);
  // the boards over the beam, as wide as the roof is there, and the front under it
  const cut = (v) => { const h = (y - 0.09 - v) / FALL; return [Math.max(a + 0.02, c - h), Math.min(b - 0.02, c + h)]; }, [p, q] = cut(beam), gable = [[p, Math.max(beam, low(c - p))], [c, low(0)], [q, Math.max(beam, low(q - c))]];
  uprightBoards(m, f, { u0: p, u1: q, o: 0.03, y0: beam, top: gable, tones: SILVER, look: BOARDS, wide: 0.15, seed }); m.box(f, p, q, -0.02, 0.1, beam - 0.16, beam + 0.02, timber(f, 0xb0a89c, 'u'), { under: true });
  if (m.level > 1) { m.box(f, c - 0.17, c + 0.17, 0.03, 0.06, y - 1.0, y - 0.62, DARK); for (let i = 0; i < 5; i++) m.box(f, c - 0.15, c + 0.15, 0.06, 0.085, y - 0.98 + i * 0.07, y - 0.94 + i * 0.07, BOARDS, { under: true }); }
  uprightBoards(m, f, { u0: a + 0.15, u1: b - 0.15, y0: FOOT, top: [[a + 0.15, Math.min(beam, low(left - 0.15))], [b - 0.15, Math.min(beam, low(right - 0.15))]], tones: SILVER, look: BOARDS, wide: 0.13, seed: seed + 3, holes: front });
  laidWall(m, f.back(0, 0), { u0: -b + 0.1, u1: -a - 0.1, o: long, y0: FOOT, top: line.map(([u, v]) => [-Math.min(b - 0.1, Math.max(a + 0.1, u)), v]).reverse() }, { stone: STONE }, 1, seed + 5); bargeLine(m, f.back(0, 0), [[-b, at(right) + 0.02], [-c, y + 0.02], [-a, at(left) + 0.02]], long + 0.13, 0.2, BARGE); return yl;
}
const flank = (m, f, u, way, long, y, seed) => { const g = f.across(u, 0, way), s = -way; laidWall(m, g, { u0: Math.min(0, s * -long), u1: Math.max(0, s * -long), y0: FOOT, top: [[Math.min(0, s * -long), y], [Math.max(0, s * -long), y]] }, { stone: STONE }, 1, seed); };
function south(m) { // the first two
  const f = new Frame(...B), v = 3.058; shed(m, f, { c: 0.496, y: 9.143, left: 2.68, right: v - 0.496, long: 7.64, beam: 6.85, seed: 3, front: [glass(-1.5, -0.62, 6.66, []), glass(-0.55, 1.05, 6.66, [0.5]), glass(1.12, 1.75, 6.66, [])] });
  shed(m, f, { c: 4.835, y: 8.406, left: 4.835 - v, right: 2.3, long: 7.5, beam: 6.72, seed: 13, front: [glass(3.75, 4.15, 6.5, []), glass(4.2, 6.0, 6.5, [0.33, 0.67]), glass(6.05, 6.5, 6.4, [])] });
  flank(m, f, -2.02, -1, 7.64, 6.68, 21); flank(m, f, 6.98, 1, 7.5, 6.3, 23); granitePier(m, f, 2.3, 2.95, -0.5, 0.16, 4.0, 6.72, 5); granitePier(m, f, -2.1, -1.62, -0.4, 0.14, 4.0, 6.6, 6); m.box(f, v - 0.1, v + 0.1, -7.6, OVER + 0.05, 6.66, 6.73, of('render', 0x6d7276), { under: true });
}
function north(m) { // the second two
  const f = new Frame(...C), v = 2.1; shed(m, f, { c: -0.143, y: 8.876, left: 1.904, right: v + 0.143, long: 8.0, beam: 6.9, seed: 33, front: [glass(-1.3, -0.45, 6.72, []), { u0: -0.4, u1: 0.85, y0: FLOOR, y1: 6.72, style: { split: [] }, make: 'casement', paint: OAK, frame: 0.05, deep: 1.2, sill: false, ajar: false }, glass(0.9, 1.72, 6.72, [], { paint: GOLD })] });
  shed(m, f, { c: 4.713, y: 9.224, left: 4.713 - v, right: 2.77, long: 10.61, beam: 6.62, seed: 43, front: [glass(2.85, 4.05, 6.44, [0.5]), glass(4.1, 5.1, 6.44, [], { paint: OAK }), glass(5.15, 6.8, 6.44, [0.34, 0.67])] });
  flank(m, f, -1.9, -1, 8.0, 7.0, 51); flank(m, f, 7.34, 1, 10.61, 6.68, 53); granitePier(m, f, 1.78, 2.5, -0.5, 0.2, 4.0, 6.62, 7); granitePier(m, f, 6.88, 7.44, -0.6, 0.2, 4.0, 6.6, 8); m.box(f, v - 0.1, v + 0.1, -8, OVER + 0.05, 6.7, 6.77, of('render', 0x6d7276), { under: true });
  if (m.level > 1) { m.skylight(f.across(4.713, 0, -1), { u0: -6.2, u1: -5.5, mid: 0, ridge: 9.224, o: -2.77, y: 6.62, from: 0.25, to: 0.5 }); const W = f.back(0, 0); m.box(W, -4.9, -4.55, 10.61, 10.66, 7.9, 8.25, DARK); steelFlue(m, f, 4.3, -9.6, 8.85, 9.75, 0.08); }
}
function over(m) { // the fifth, over the lane: upright silver boards, a long window to the sea over a shelf, a green sign
  const f = new Frame(...D), c = 2.058, h = 2.115, y = 8.927, long = 12.46, g = f.across(c, 0, -1), e = y - FALL * h, a = c - h + 0.16, b = c + h - 0.16, low = y - 0.09 - FALL * (h - 0.16), W = f.back(0, 0), near = m.level > 2;
  for (const s of [1, -1]) { tileSlope(m, g, { left: () => -long - 0.2, right: () => 0.3, top: [0, y], foot: [s * h, e], kind: TILES, seed: 60 + s }); m.flat(g, [[-long - 0.18, 0, y - 0.07], [0.29, 0, y - 0.07], [0.29, s * h, e - 0.07], [-long - 0.18, s * h, e - 0.07]], [0, 0, -1], DARK); m.box(g, -long - 0.2, 0.3, s > 0 ? h - 0.05 : -h, s > 0 ? h : 0.05 - h, e - 0.16, e - 0.02, BARGE, { back: true, under: true }); }
  ridge(m, g, -long - 0.2, 0.3, 0, y + 0.05, FALL, CAPS, { r: 0.13 }); if (m.level === 2) m.box(g, -long - 0.2, 0.3, -0.12, 0.12, y - 0.02, y + 0.09, CAPS);
  const top = [[a, low], [c, y - 0.1], [b, low]], win = oakLight(0.5, 3.65, 5.72, 6.95, [0.2, 0.4, 0.6, 0.8], { paint: OAK, frame: 0.09, deep: 0.1 }); uprightBoards(m, f, { u0: a, u1: b, y0: FOOT, top, tones: SILVER, look: BOARDS, wide: 0.14, seed: 61, holes: [win] });
  m.box(f, 0.4, 3.75, 0, 0.32, 5.6, 5.68, of('boards', 0xa59c90), { under: true }); m.box(f, 1.4, 2.72, 0.02, 0.06, 7.1, 7.32, gloss(0x2f5a44, 'green')); for (const [F, o] of [[f, 0.3], [W, long + 0.2]]) bargeLine(m, F, (F === f ? [[c - h, e], [c, y], [c + h, e]] : [[-c - h, e], [-c, y], [-c + h, e]]).map(([u, v]) => [u, v + 0.02]), o + 0.012, 0.22, BARGE);
  uprightBoards(m, W, { u0: -b, u1: -a, o: long, y0: FOOT, top: top.map(([u, v]) => [-u, v]).reverse(), tones: SILVER, look: BOARDS, wide: 0.14, seed: 63 });
  for (const [u, way] of [[a, -1], [b, 1]]) { const holes = way < 0 ? [{ u0: -2.0, u1: -1.25, y0: 4.62, y1: 6.7, style: 'door', leaf: 'boards', straps: false, paint: gloss(0x7a5a42, 'brown'), frame: gloss(0x7a5a42, 'brown'), sill: false, deep: 0.08 }, { u0: -4.05, u1: -3.5, y0: 6.05, y1: 6.6, style: { split: [] }, make: 'casement', paint: gloss(0xe9e8e2), frame: 0.08, deep: 0.06, sill: false, ajar: false }] : [], s = sideWall(m, f, u, way, { o0: -long, o1: 0, y0: FOOT, y1: low, look: BOARDS, holes }); if (near) tonedBoards(m, s.g, { u0: s.a, u1: s.b, o: 0.022, y0: FOOT, top: low, holes: s.holes.map((q) => ({ ...q, style: null, sill: false, deep: 0.02 })), hex: 0xa0978c, seed: 65 + way, wide: 0.16 }); if (m.level > 1) m.pipe(s.g, s.s * -0.25, 0.02, 4.4, low, of('render', 0x8f8a84)); }
  if (m.level > 1) for (const o of [-2.1, -3.2]) steelFlue(m, f, 1.0, o, y - FALL * 1.058, y - FALL * 1.058 + 0.55, 0.09); // two flues on the slope to the lane
  if (m.level > 1) for (const o of [-9.2, -6.2]) m.skylight(g, { u0: o - 0.35, u1: o + 0.35, mid: 0, ridge: y, o: h, y: e, from: 0.3, to: 0.62 });
}
function terrace(m) {
  const f = new Frame(...B), fine = m.level > 1, edge = [[-0.9, 5.65], [7.7, 5.1], [17.5, 4.6], [17.25, 1.7]]; flatRing(m, f, [[-3.2, -1], [-1.0, 5.6], [7.7, 5.05], [17.45, 4.55], [17.2, 1.7], [18.4, -1]], FLOOR, of('concrete', 0xb0a691));
  logFence(m, f, edge.map(([u, o], i) => [u, o, i === 3 ? 4.0 : 3.1, i === 3 ? 4.95 : 4.9]), { seed: 3 }); logFence(m, f, [[-19.9, 10.0], [-16.3, 9.6], [-13.2, 8.9], [-10.9, 8.2], [-8.6, 7.6], [-6.3, 7.0], [-3.6, 6.5], [-0.9, 5.65]].map(([u, o]) => [u, o, 3.0, 4.75]), { seed: 9 });
  terraceRail(m, f, [[-2.6, 2.2, FLOOR], [-0.9, 5.45, FLOOR], [7.7, 4.9, FLOOR], [17.3, 4.4, FLOOR], [17.05, 1.7, FLOOR]], { high: 1.16 });
  flagstaff(m, f, 7.95, -1.8, FLOOR, 12.3, { flag: [1.75, 0.95], turn: 2.3, r: 0.06 });
  for (const [u, o, t] of [[0.7, 3.4, 0.2], [4.4, 3.1, 0.5], [9.3, 2.9, 0.1], [13.8, 2.6, 0.4]]) { cantedParasol(m, f, u, o, FLOOR, { r: 1.65, eave: 2.0, peak: 2.6, turn: t }); if (!fine) continue; slatTable(m, f, u + 0.05, o, FLOOR, { long: 1.3, wide: 0.8 }); for (const [a, b, q] of [[-0.35, 0.75, Math.PI], [0.4, 0.75, Math.PI], [-0.35, -0.75, 0], [0.4, -0.75, 0]]) slattedChair(m, f, u + a, o + b, FLOOR, q, 0xa08a6c); }
  grow(m, 'beachcafe');
}
export const BEACH_CAFE = { 232633761: built(south, terrace), 232633760: built(north), 232633759: built(over) };

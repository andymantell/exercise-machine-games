// The Watch House on the beach at Old Grimsby, Tresco: an old boathouse gable painted white, level boards over a wide glazed ground floor, all its frames bright blue, and a lean-to down each side.
// Read from P1316 (the front, close), P1315 (from the sea), P1349 (the north side) and P1348 (the back gable, over Raven's Cottage), solved together with the laser survey (photo-tools/house).
// u runs along the front from its south end, o out from it to the sea, metres over mean sea.
// Judged: the south side behind its hedge and the back wall's foot, hidden in every photograph; they are plain. The lower lean-to behind on the south is from the survey and P1315.
import { Frame } from '../parts.js';
import { lichen } from '../recipes.js';
import { bicycle } from '../kit-bicycle.js';
import { built, gloss, hexes, of } from '../kit/basics.js';
import { gabledBlock, laidWall, levelBoards, sideWall } from '../kit/walls.js';
import { lunetteVent } from '../kit/windows.js';
import { laidStack } from '../kit/chimneys.js';
import { stoveFlue } from '../kit/metal.js';
import { nameplate, wallDish, wire } from '../kit/fittings.js';
import { slateHooks, slatePitch } from '../kit/roofs.js';
import { boulderLine, boardGate, sleeperBed, wallCore } from '../kit/yardwalls.js';
import { forkedPalm, grow } from '../kit/planting.js';
import { flatRing } from '../kit/ground.js';

const AT = [-707.973, -5738.911, 0.16791, -0.9858], A = 2.93, M = 5.84, B = 8.785, C = 11.045, DEEP = -12.57, FOOT = 3.7, TOP = 10.71, EAVE = [3.05, 8.64];
const BLUE = gloss(0x14528a, 'blue'), WHITE = gloss(0xf0f0ee), LIME = of('render', 0xfbfbf8), BOARD = gloss(0xeeeeec), SILL = of('slate', 0x34383d), BLACK = gloss(0x22252a, 'black'), MORTAR = of('concrete', 0x8c8672);
const ROUGH = { tones: hexes([0xfcfcf9, 0xf6f7f5, 0xffffff, 0xf0f1ef, 0xf9f8f4]), look: LIME, mortar: of('render', 0xf0f1ee), high: [0.16, 0.36], long: [0.24, 0.72], split: 1, swell: 0.02, vary: 0.05, fill: true };
const SLATES = { slate: [0x30343c, 0x353a42, 0x2b2f37, 0x3a3e46], growth: [0x7c6a3c, 0x8a5f2c, 0x6f6340, 0x94672c], wide: 0.3, gauge: 0.215, vary: 0.16 }, COVER = of('slate', 0x343840), CREST = of('concrete', 0x6f5f4a);
const GRANITE = { tones: hexes([0x97907f, 0x8a8374, 0xa39c8b, 0x7f7869]), look: of('rubble', 0x918a7b), mortar: of('concrete', 0x8a8272), high: [0.2, 0.34], long: [0.3, 0.62], split: 0.5 };
const front = () => new Frame(...AT);
const sash = (u0, u1, y0, y1, more) => ({ u0, u1, y0, y1, style: { split: [], grid: [2, 2] }, make: 'sash', paint: WHITE, frame: 0.06, deep: 0.12, sill: false, ajar: false, ...more });
const lights = (u0, u1, y0, y1) => ({ u0, u1, y0, y1, style: { split: [0.335, 0.67], vent: [0.54, 0.54, 0.54] }, make: 'casement', paint: BLUE, frame: 0.085, deep: 0.11, sill: false, ledge: SILL, ajar: false });
const line = (u) => TOP - ((TOP - EAVE[1]) * Math.abs(u - M)) / EAVE[0] - 0.05;
const surround = (m, f, o, h, w = 0.085) => { if (m.level < 2) return; for (const [a, b, y, z] of [[h.u0 - w, h.u0, h.y0 - w, h.y1 + w], [h.u1, h.u1 + w, h.y0 - w, h.y1 + w], [h.u0, h.u1, h.y1, h.y1 + w], [h.u0, h.u1, h.y0 - w, h.y0]]) m.box(f, a, b, o - 0.1, o + 0.06, y, z, BLUE, { under: true }); };

function main(m) { // the boathouse: its roof and long walls lie along o
  const f = front(), fine = m.level > 1, g = f.across(M, 0, -1), gold = lichen({ ridge: 0.35, all: 0.03, long: -DEEP, seed: 3 });
  gabledBlock(m, g, { u0: DEEP, u1: 0, ridge: [0, TOP], front: { o: M - A, eave: EAVE }, back: { o: M - B, eave: [-EAVE[0], EAVE[1]] }, foot: FOOT, cover: COVER, slates: { ...SLATES, grown: gold, back: { grown: lichen({ ridge: 0.6, all: 0.12, right: 0.9, long: -DEEP, seed: 3 }) } }, crest: CREST, over: [0.06, 0.08], barge: { look: of('concrete', 0x77705f), high: 0.07 }, fascia: BLUE, spout: BLACK, seed: 21, walls: {
    front: { look: BOARD, holes: [[-10.4, -9.65], [-7.35, -6.6], [-4.9, -4.3]].map(([a, b]) => sash(a, b, 7.72, 8.4)) }, back: { stone: ROUGH }, left: { stone: ROUGH }, right: { open: true, look: BOARD } } });
  for (const [s, u] of [[1, 0], [-1, 1]]) slateHooks(m, g, { u0: DEEP, u1: 0, top: [0, TOP + 0.012], foot: [s * EAVE[0], EAVE[1] + 0.012], wide: 0.3, gauge: 0.215 });
  m.skylight(g, { u0: -3.3, u1: -2.55, mid: 0, ridge: TOP, o: EAVE[0], y: EAVE[1], from: 0.58, to: 0.9 });
  // the gable to the sea
  const up = [sash(4.985, 5.675, 7.455, 8.635, { ajar: 0 }), sash(6.065, 6.765, 7.455, 8.635)], o = 0.05, boards = { u0: 3.53, u1: 8.2, o, y0: 6.14, top: [[3.53, line(3.53)], [M, line(M)], [8.2, line(8.2)]], holes: up, look: BOARD, high: 0.155, vary: 0.02, thick: 0.02, seed: 4 };
  levelBoards(m, f, boards); for (const h of up) surround(m, f, o, h); if (fine) { m.box(f, 4.9, 6.85, o, o + 0.075, 7.33, 7.37, BLUE, { under: true }); m.box(f, 3.53, 8.2, 0, o + 0.03, 6.1, 6.15, WHITE, { under: true }); }
  for (const [u, w] of [[3.53, -1], [8.2, 1]]) m.box(f, u - 0.02, u + 0.02, 0, o + 0.03, 6.1, 8.52, BOARD);
  for (const [a, b] of [[A - 0.02, 3.53], [8.2, B + 0.02]]) m.flat(f, [[a, o, Math.min(8.68, line(a))], [b, o, Math.min(8.68, line(b))], [b, o, line(b)], [a, o, line(a)]], [0, 1, 0], BOARD);
  for (const [a, b] of [[2.86, 3.6], [8.17, 8.9]]) m.box(f, a, b, -0.05, 0.1, 8.51, 8.7, BLUE, { under: true });
  const low = [lights(4.14, 5.65, 4.9, 6.14), lights(6.03, 7.5, 4.9, 6.14)]; laidWall(m, f, { u0: 3.53, u1: 7.6, y0: FOOT, top: [[3.53, 6.15], [7.6, 6.15]] }, { look: LIME, holes: low }, 1, 31);
  laidWall(m, f, { u0: 7.6, u1: B, y0: FOOT, top: [[7.6, 6.15], [B, 6.15]] }, { stone: ROUGH }, 1, 32); laidWall(m, f, { u0: 8.2, u1: B, y0: 6.15, top: [[8.2, 8.53], [B, 8.53]] }, { stone: ROUGH }, 1, 33);
  // the lean-to on the left, under the same painted stones
  const vent = { u0: 2.12, u1: 2.62, y0: 7.385, y1: 7.665, style: null, sill: false, deep: 0.14 }, win = sash(0.78, 1.42, 5.38, 6.37, { ledge: SILL }), door = { u0: 2.05, u1: 2.86, y0: 4.2, y1: 6.42, style: 'door', leaf: 'boards', straps: false, paint: BLUE, frame: BLUE, sill: false, deep: 0.16 };
  laidWall(m, f, { u0: 0, u1: 3.53, y0: FOOT, top: [[0, 6.74], [A, 8.42], [A + 0.01, 8.53], [3.53, 8.53]] }, { stone: ROUGH, holes: [win, door, vent] }, 1, 34); surround(m, f, 0, win);
  lunetteVent(m, f, vent, { wall: LIME, look: BLUE, sill: SILL }); m.box(f, -0.04, 0.32, -0.05, 0.08, 6.68, 6.87, BLUE, { under: true });
  nameplate(m, f, 2.23, 2.85, 6.49, 6.64, [['watch house', 6.535, 0.52]], 0.062); if (fine) { wire(m, f, [[3.55, 0.09, 8.5], [3.56, 0.09, 6.9]]); m.box(f, 2.0, 2.92, 0, 0.3, 4.05, 4.2, MORTAR, { under: true }); }
  for (const [u, o2] of [[B, -0.14], [B, -2.2]]) m.pipe(f.across(B, 0, 1), -o2, 0, FOOT + 0.3, 8.5, BLACK);
}
function leans(m) {
  const f = front(), fine = m.level > 1, g = f.across(M, 0, -1), b = f.across(M, 0, 1), W = f.back(0, 0);
  const slope = (q, u0, u1, top, foot, seed) => { slatePitch(m, q, { u0, u1, top, foot, kind: SLATES, grown: lichen({ ridge: 0.1, all: 0.04 }), seed, wide: 0.3, gauge: 0.215, spout: BLACK, fascia: BLUE }); slateHooks(m, q, { u0, u1, top, foot, wide: 0.3, gauge: 0.215 }); };
  slope(g, -3.66, -0.3, [M - A, 8.38], [M + 0.14, 6.7], 41); slope(g, -12.05, -3.6, [M - A, 7.5], [M + 0.16, 6.08], 43); slope(b, 2.0, 9.98, [2.6, 8.985], [C - M + 0.12, 7.69], 45);
  { const d = (8.42 - 6.72) / A, p = [[-0.14, 6.72 - 0.14 * d], [A, 8.42]], T = 0.11; m.flat(f, [[p[0][0], 0.06, p[0][1] + T], [p[1][0], 0.06, p[1][1] + T], [p[1][0], -0.32, p[1][1] + T], [p[0][0], -0.32, p[0][1] + T]], [-d, 0, 1], of('concrete', 0xa39a6e)); for (const [o, s] of [[0.06, 1], [-0.32, -1]]) m.flat(f, [[p[0][0], o, p[0][1] - 0.02], [p[1][0], o, p[1][1] - 0.02], [p[1][0], o, p[1][1] + T], [p[0][0], o, p[0][1] + T]], [0, s, 0], MORTAR); } // the bed of mortar up its edge
  sideWall(m, f, 0, -1, { o0: -3.6, o1: 0, y0: FOOT, top: [[-3.6, 6.7], [0, 6.7]], look: LIME }); sideWall(m, f, 0, -1, { o0: -12, o1: -3.6, y0: FOOT, top: [[-12, 6.1], [-3.6, 6.1]], look: LIME });
  for (const [o, p, q] of [[-3.6, 6.68, 8.34], [-12, 6.06, 7.44]]) m.wall(W, { u0: -A, u1: 0, o: -o, y0: FOOT, top: [[-A, q], [0, p]], look: LIME });
  // the one on the right, set back
  const win = sash(9.67, 10.08, 5.68, 6.52, { ledge: SILL }); laidWall(m, f, { u0: B, u1: C, o: -2.055, y0: FOOT, top: [[B, 8.68], [C, 7.66]] }, { look: LIME, holes: [win] }, 1, 51); surround(m, f, -2.055, win); m.box(f, C - 0.28, C + 0.1, -2.1, -1.98, 7.48, 7.7, BLUE, { under: true }); m.box(f, B, C + 0.1, -2.055, -2.0, 7.7, 7.76, MORTAR, { way: 1 });
  const s = sideWall(m, f, C, 1, { o0: -9.92, o1: -2.055, y0: FOOT, top: [[-9.92, 7.66], [-2.055, 7.66]], look: LIME, holes: [sash(-6.35, -5.65, 6.9, 7.5)] }); for (const h of s.holes) surround(m, s.g, 0, h, 0.06); m.wall(W, { u0: -C, u1: -B, o: 9.92, y0: FOOT, top: [[-C, 7.64], [-B, 8.68]], look: LIME });
  if (fine) m.pipe(s.g, s.s * -2.75, 0, FOOT + 0.3, 7.55, BLACK);
  // the white stack on the north slope, its stove pipe, and the old granite one at the corner of the south lean-to
  laidStack(m, f, { u0: 8.35, u1: 9.05, o0: -9.25, o1: -8.35, y0: 8.0, y1: 10.38 }, { look: LIME }, { look: LIME, high: 0.14, over: 0.07 }, [], LIME, 61); stoveFlue(m, f, 8.7, -8.8, 10.5, 10.85, BLACK, 0.07);
  laidStack(m, f, { u0: 0.02, u1: 0.72, o0: -3.55, o1: -2.85, y0: 6.2, y1: 8.2 }, { stone: GRANITE }, { look: of('concrete', 0x8f897a), high: 0.15, over: 0.06 }, [], LIME, 65);
  wallDish(m, f, -0.05, -3.2, 7.7, of('render', 0x9aa0a4), 0.33, -0.5);
}
function garden(m) { // the raised bed before it, the boulder bank at its left, the bicycle against the beams and the gate at the right
  const f = front(); flatRing(m, f, [[1.35, 1.5], [1.6, 2.95], [5.7, 2.5], [5.7, 0.15], [3.1, 0.15], [3.0, 1.2]], 4.5, of('concrete', 0x5c4c3a)); flatRing(m, f, [[5.7, 0.15], [5.7, 1.9], [10.6, 1.25], [10.6, 0.15]], 4.46, of('concrete', 0x5c4c3a));
  sleeperBed(m, f, [[1.3, 1.45], [1.5, 3.1]], { y0: 3.72, top: 4.62, seed: 3, out: -1 }); sleeperBed(m, f, [[1.5, 3.1], [5.8, 2.6]], { y0: 3.72, top: 4.62, seed: 5 }); sleeperBed(m, f, [[5.8, 2.6], [5.8, 1.95]], { y0: 3.72, top: 4.62, seed: 7 }); sleeperBed(m, f, [[5.8, 1.95], [10.7, 1.3]], { y0: 3.72, top: 4.56, seed: 9 }); sleeperBed(m, f, [[10.7, 1.3], [10.7, 0.1]], { y0: 3.72, top: 4.56, seed: 11 });
  const bank = [[-5, 2.9, 5.0], [-2.5, 2.4, 5.2], [-0.9, 1.9, 5.3], [-0.05, 1.1, 5.15], [0.15, 0.2, 5.0]]; wallCore(m, f, bank, 3.8, 5.0); if (m.level > 1) boulderLine(m, f, bank, 3.8, 5.1, { size: 0.24, seed: 17 });
  if (m.level > 1) { boardGate(m, f, 9.1, 10.0, 0.0, 4.35, [0x9b958b, 0x8e887e, 0xa69f94]); bicycle(m, f, 0.3, 2.9, 3.88, { paint: gloss(0x26282b, 'black'), turn: 1.15, lean: 0.14 }); } grow(m, 'watchhouse');
  forkedPalm(m, f, { at: [3.35, 1.3], foot: 4.3, fork: [3.35, 1.3, 4.62], r: 0.07, heads: [[3.25, 1.35, 5.1, 1.0], [4.4, 1.2, 5.2, 0.7]] }); // the young palm by the door
  for (const [u, o, y, h] of [[-1.9, -5, 4.4, 8.3], [-6, -6.5, 4.6, 9.9]]) forkedPalm(m, f, { at: [u, o], foot: y, fork: [u + 0.1, o, y + (h - y) * 0.5], r: 0.13, heads: [[u - 0.5, o, h - 0.6, 0.95], [u + 0.6, o + 0.3, h - 0.3, 0.95], [u + 0.1, o - 0.4, h, 0.9]], plumes: [[u + 0.2, o + 0.2, h - 1]] });
}
export const WATCH_HOUSE = { 232633499: built(main, leans, garden) };

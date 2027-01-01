// Norrard, by the lane behind the beach at Old Grimsby, Tresco: an old granite house under brown slates, with a stone wing and a stone porch before it, a boulder wall along the lane and a gate that stands open.
// Read from P1265 (its front), P1355 (its back, from high up) and P1356 (from the beach), solved together with the laser survey (photo-tools/house).
// u runs along the front from its south end, o out from it to the lane. Metres over mean sea. The plants that stand on the land, the lane and the ground: tools/scenery/own/norrard.json.
// Judged, not seen: the porch's door (the path leads to its left side), the walls of the wing behind and of the low part beside it (the survey gives their roofs), the north gable, the rooms.
import { block, carriageLamp } from '../kit.js';
import { Frame } from '../parts.js';
import { lichen } from '../recipes.js';
import { built, gloss, hexes, of, outward } from '../kit/basics.js';
import { laidStack, oldStack, turnedPot } from '../kit/chimneys.js';
import { nameplate } from '../kit/fittings.js';
import { flags } from '../kit/ground.js';
import { forkedPalm, growTall, palmTree, set } from '../kit/planting.js';
import { slatePitch } from '../kit/roofs.js';
import { gabledBlock, gabledCross, laidWall, wallFlank, wallRear } from '../kit/walls.js';
import { halfDoor, hungSash, lightPane } from '../kit/windows.js';
import { dryWall, picketGate } from '../kit/yardwalls.js';
import { sward } from '../thicket.js';

export const NORRARD = [-683.97, -5651.08, -0.3068, -0.9518];
const FOOT = 2.9, L = 11.59, O = -2.43, D = -4.82;
const WHITE = gloss(0xf1f0ec), BLACK = gloss(0x24262a, 'black'), GREY = gloss(0x4a4f54, 'black'), BOARD = gloss(0x3a3431, 'black'), LEDGE = of('concrete', 0x94826c), THIN = of('slate', 0x77777a);
const STONE = { tones: hexes([0x98928a, 0x8c8780, 0xa39d95, 0x827d77, 0x9b9084, 0xa69683, 0x908b86, 0xada79e]), look: of('coursed', 0x96908a), mortar: of('concrete', 0x958e84), high: [0.2, 0.42], long: [0.26, 0.95], split: 0.35, rag: 0.03, joint: 0.004, swell: 0, rough: 0.012, vary: 0.2 };
const WORN = { tones: hexes([0xa49d93, 0x989288, 0xaea79c, 0x8f8a82, 0xa89b8b, 0xb0a08c, 0x9c9790, 0xb7b0a5]), far: of('coursed', 0x96918a), mortar: of('concrete', 0x969088), high: [0.2, 0.36], long: [1.2, 3.0], slips: 0.3, joint: 0.01, out: 0.007, grow: 0.01, pale: 0.34, moss: 0.03, cell: 0.1, fit: true }, DRESSED = { ...WORN, tones: hexes([0xae9b85, 0xa08f7b, 0xb8a78f, 0x978b7e, 0xa89f94, 0xbba78e]), far: of('coursed', 0xa0927f), high: [0.24, 0.38], long: [1.2, 2.4], slips: 0.15, pale: 0.25 }, SMALLER = { ...WORN, high: [0.13, 0.3], long: [1.1, 2.6], slips: 0.5 };
const LIMED = { look: of('render', 0xe9e8e3) };
const COVER = of('slate', 0x504e4e), SLATE = { slate: [0x4c4a4b, 0x555356, 0x444345, 0x5c5856], growth: [0x8a7440, 0x77694a, 0x94793c, 0x6c6350], wide: 0.24, gauge: 0.17, vary: 0.2 };
const ROUGH = of('slate', 0x545150), THICK = { slate: [0x54514f, 0x605c59, 0x474543, 0x6a6560], growth: [0x8f8a74, 0x7d7a5c, 0xa09a86], wide: 0.24, gauge: 0.15, thick: 0.045, vary: 0.4 };
const BLUE_COVER = of('slate', 0x4b5258), BLUES = { ...SLATE, slate: [0x485058, 0x525a61, 0x40484f, 0x5b6066] };
const POT = of('concrete', 0x6c382b), CAP = of('concrete', 0x7f796e), CREST = of('concrete', 0x8d7440);
const white = (a, b, c, d, more) => hungSash(a, b, c, d, WHITE, { frame: 0.085, ledge: null, deep: 0.09, ...more });

function house(m) {
  const f = new Frame(...NORRARD), near = m.level > 2, fine = m.level > 1;
  gabledBlock(m, f, { u0: 0, u1: L, ridge: [O, 9.04], front: { o: 0, eave: [0.15, 7.44] }, back: { o: D, eave: [D - 0.14, 7.38] }, foot: FOOT, cover: COVER, slates: { ...SLATE, grown: lichen({ ridge: 0.5, all: 0.09, long: L, seed: 4 }) }, crest: CREST, over: [0.05, 0.06], spout: GREY, seed: 11, walls: {
    front: { worn: WORN, holes: [white(1.0, 1.75, 6.03, 7.12, { deep: 0.04 }), white(5.0, 5.75, 6.17, 7.2), white(9.18, 9.95, 6.15, 7.17), white(4.95, 5.83, 4.27, 5.33, { deep: 0.06 }), white(9.18, 10.1, 4.3, 5.35, { deep: 0.06 })] },
    back: { worn: SMALLER, foot: 5.9 }, left: { worn: SMALLER }, right: { worn: SMALLER } } });
  wallRear(m, f, { u0: 0, u1: L, o: D, y0: FOOT, top: [[0, 5.9], [L, 5.9]], ...LIMED, holes: [white(0.7, 1.3, 4.65, 5.3), halfDoor(1.85, 2.6, 3.45, 5.3, WHITE)] });
  // the white reveals and stone sills of the front
  if (fine) { for (const [a, b, y, l] of [[4.9, 5.84, 6.16, LEDGE], [9.1, 10.02, 6.14, LEDGE], [4.84, 5.92, 4.26, LEDGE], [9.08, 10.2, 4.29, LEDGE]]) block(m, f, a, b, -0.1, 0.1, y - 0.13, y, l, { back: true, c: 0.015 }); block(m, f, 0.86, 1.92, -0.05, 0.1, 5.97, 6.02, THIN, { back: true, c: 0.006 }); for (const [a, b, c, d] of [[5.0, 5.75, 6.17, 7.2], [9.18, 9.95, 6.15, 7.17]]) for (const [p, q, r, s] of [[a - 0.07, a, c, d + 0.06], [b, b + 0.07, c, d + 0.06], [a, b, d, d + 0.06]]) m.box(f, p, q, -0.02, 0.008, r, s, LIMED.look, { under: true }); }
  // its two chimneys: a slim one with a course standing out, and a block worn round
  laidStack(m, f, { u0: 0.03, u1: 0.57, o0: O - 0.3, o1: O + 0.3, y0: 8.6, y1: 9.56 }, { stone: { ...STONE, tones: hexes([0x7f7a72, 0x736e67, 0x8a857c]), high: [0.2, 0.34], long: [0.3, 0.6] } }, { look: CAP, high: 0.3, hip: 0.07, over: 0.07 }, [], POT, 31); if (fine) turnedPot(m, f, 0.28, O, [[0.12, 9.8], [0.11, 10.16], [0.135, 10.18], [0.135, 10.28], [0.08, 10.29]], POT);
  oldStack(m, f, [10.9, 11.6, O - 0.36, O + 0.36, 8.5, 9.3], { seed: 3, far: of('concrete', 0x857d6c) }); oldStack(m, f, [10.95, 11.54, O - 0.31, O + 0.31, 9.2, 9.98], { seed: 8, far: of('concrete', 0x857d6c) });
  // the gabled wing in front, under old thick slates
  gabledCross(m, f, { way: 1, mid: 1.34, half: 1.37, from: 0, to: 2.43, top: 5.95, eave: [1.48, 5.06], foot: FOOT, cover: ROUGH, slates: { ...THICK, grown: lichen({ ridge: 0.55, all: 0.3, long: 2.4, seed: 2 }) }, crest: of('concrete', 0x77735c), barge: { look: of('boards', 0x74787a), high: 0.1 }, over: 0.05, seed: 17, walls: { low: { worn: DRESSED }, high: { worn: DRESSED }, end: { worn: DRESSED, holes: [white(0.95, 1.85, 4.1, 5.0, { deep: 0.05 })] } } });
  // the porch: a blind front with one light in it
  gabledCross(m, f, { way: 1, mid: 7.53, half: 0.94, from: 0, to: 1.27, top: 6.16, eave: [1.06, 5.42], foot: FOOT, cover: ROUGH, slates: { ...THICK, grown: lichen({ ridge: 0.5, all: 0.25, long: 1.3, seed: 6 }) }, crest: CAP, barge: { look: BOARD, high: 0.15 }, over: 0.06, spout: BLACK, seed: 23, walls: { low: { worn: DRESSED }, high: { worn: DRESSED }, end: { worn: DRESSED, holes: [lightPane(7.2, 7.9, 4.85, 5.44, WHITE, { deep: 0.05 })] } } });
  { const { g, s } = outward(f, 6.585, -1), a = s * 0.25, b = s * 1.05; laidWall(m, g, { u0: Math.min(a, b) - 0.06, u1: Math.max(a, b) + 0.06, o: 0.012, y0: 3.5, top: [[Math.min(a, b) - 0.06, 5.35], [Math.max(a, b) + 0.06, 5.35]] }, { look: DRESSED.far, holes: [halfDoor(Math.min(a, b), Math.max(a, b), 3.6, 5.3, WHITE)] }); }
  // the lean-to on the south gable
  { const { g, s } = outward(f, 0, -1), at = (o) => s * o, a = Math.min(at(0), at(D)), b = Math.max(at(0), at(D)); slatePitch(m, g, { u0: a - 0.05, u1: b + 0.05, top: [0.01, 5.95], foot: [1.82, 4.72], kind: BLUES, grown: lichen({ ridge: 0.3, all: 0.12, long: 4.8, seed: 5 }), seed: 41, spout: BLACK }); }
  const rake = [[-1.7, 4.66], [0, 5.82]]; laidWall(m, f, { u0: -1.7, u1: 0, o: 0, y0: FOOT, top: rake }, { stone: STONE }, 1, 43); wallFlank(m, f, -1.7, -1, { o0: D, o1: 0, y0: FOOT, top: 4.66, stone: STONE, seed: 44 }); wallRear(m, f, { u0: -1.7, u1: 0, o: D, y0: FOOT, top: rake, stone: STONE, seed: 45 });
  // behind: a wing under the survey's roof, and a low part in its lee
  gabledCross(m, f, { way: -1, mid: 6.4, half: 2.12, from: -3.2, to: -9.25, top: 8.62, eave: [2.27, 7.28], foot: FOOT, cover: COVER, slates: { ...SLATE, grown: lichen({ ridge: 0.3, all: 0.08, long: 6, seed: 7 }) }, crest: CREST, barge: { look: BOARD, high: 0.12 }, over: 0.06, spout: GREY, seed: 51, walls: { low: LIMED, high: LIMED, end: { ...LIMED, holes: [white(5.95, 6.8, 6.1, 7.15), white(5.9, 6.9, 4.1, 5.2)] } } });
  slatePitch(m, f, { u0: 8.5, u1: 10.66, top: [D - 0.02, 6.4], foot: [-8.35, 5.05], kind: SLATE, grown: lichen({ ridge: 0.3, all: 0.08, long: 2.1, seed: 9 }), seed: 61, spout: GREY }); wallFlank(m, f, 10.6, 1, { o0: -8.2, o1: D, y0: FOOT, top: [[-8.2, 5.03], [D, 6.32]], ...LIMED }); wallRear(m, f, { u0: 8.52, u1: 10.6, o: -8.2, y0: FOOT, top: [[8.52, 5.03], [10.6, 5.03]], ...LIMED, holes: [white(9.1, 9.9, 3.95, 4.8)] });
  if (!fine) return;
  m.pipe(f, 11.35, 0.02, FOOT + 0.5, 7.35, GREY); for (const u of [6.6, 8.5]) m.pipe(f, u, 1.28, FOOT + 0.5, 5.4, BLACK); nameplate(m, f, 5.94, 6.52, 4.8, 4.93, [['norrard', 4.837, 0.42]], 0.055);
  block(m, f, 7.08, 8.02, 1.2, 1.35, 4.77, 4.84, LEDGE, { back: true, c: 0.01 }); block(m, f, 0.86, 1.94, 2.36, 2.5, 4.02, 4.09, LEDGE, { back: true, c: 0.01 }); carriageLamp(m, f, 7.04, 1.27, 5.47, 0.13);
  m.box(f, 8.5, 8.98, 0, 0.3, 3.5, 5.0, of('render', 0xd9dcdc), { under: true });
}

// The wall along the lane bends to follow it: [u, o], the middle of its head.
const LEFT = [[-1.2, 8.1], [0.9, 7.5], [3.1, 6.75], [6.35, 5.95]], RIGHT = [[7.72, 5.5], [9.2, 5.15], [11.0, 4.75], [13.6, 4.4]], between = (l, u) => { for (let i = 1; i < l.length; i++) if (u <= l[i][0]) return l[i - 1][1] + ((l[i][1] - l[i - 1][1]) * (u - l[i - 1][0])) / (l[i][0] - l[i - 1][0]); return l.at(-1)[1]; };
const GREYS = [0xaaa59b, 0x99948b, 0xb8b2a7, 0x8b8780, 0xa49b8e].map((h) => of('concrete', h)), SLABS = [0x85857f, 0x797a76, 0x92908a, 0x6f706d].map((h) => of('concrete', h)), POSTS = of('boards', 0x8b8578);
const ON_WALL = [ // over the wall's head and down its face: [kind, u, out from the middle, height, size]
  ['daisybush', 1.0, -0.25, 4.1, 0.7], ['daisybush', 1.6, -0.3, 4.15, 0.8], ['daisybush', 2.2, -0.3, 4.1, 0.85], ['daisybush', 2.8, -0.3, 4.05, 0.7],
  ['russetivy', 0.3, 0.1, 4.25, 0.64], ['russetivy', 0.9, 0.3, 4.0, 0.8], ['russetivy', 1.4, 0.25, 4.1, 0.64], ['greenaeonium', 2.2, 0.4, 3.75, 0.7], ['freshaeonium', 2.7, 0.45, 3.72, 0.7], ['greenaeonium', 3.2, 0.5, 3.72, 0.6], ['russetivy', 3.5, 0.2, 4.1, 0.72], ['russetivy', 3.9, 0.35, 3.95, 0.72], ['russetivy', 4.3, 0.15, 4.25, 0.72], ['russetivy', 4.8, 0.3, 4.05, 0.8], ['russetivy', 5.2, 0.35, 3.9, 0.64], ['freshivy', 5.7, 0.2, 4.2, 0.55], ['freshivy', 6.0, 0.05, 4.4, 0.45], ['russetivy', 5.5, 0.4, 3.75, 0.7],
  ['russetivy', 8.5, 0.25, 4.05, 0.72], ['copperleaf', 8.9, 0.3, 3.95, 0.72], ['russetivy', 9.3, 0.15, 4.1, 0.64], ['silverbush', 8.2, 0.35, 3.7, 0.6], ['russetivy', 9.8, 0.3, 3.9, 0.56], ['greenaeonium', 7.95, 0.5, 3.72, 0.6], ['freshivy', 10.2, 0.2, 4.05, 0.45]];
const BENTS = [0x7d9a42, 0x93a850, 0xa9ab62, 0x6b8a38, 0xb9ae78].map((h) => of('concrete', h));
// How high the land lies there, from o 10.4 in steps of 0.6, at each u of ALONG.
const ALONG = [1, 4, 7, 9, 11, 13, 15, 18], LIES = [[3.82, 3.9, 3.98, 4.04, 3.98, 4.06, 4.19, 4.2], [3.86, 3.98, 4.07, 4.17, 4.06, 4.06, 4.27, 4.09], [3.94, 4.08, 4.17, 4.22, 4.12, 4.04, 4.16, 3.95], [4.04, 4.16, 4.25, 4.2, 4.07, 3.99, 4, 3.77], [4.14, 4.21, 4.3, 4.15, 3.9, 3.87, 3.83, 3.55], [4.22, 4.24, 4.11, 4.07, 3.71, 3.67, 3.64, 3.34]];
const BANK = (u, o) => { const t = Math.min(4.99, Math.max(0, (o - 10.4) / 0.6)), i = Math.floor(t), a = between(ALONG.map((v, k) => [v, LIES[i][k]]), u), b = between(ALONG.map((v, k) => [v, LIES[i + 1][k]]), u); return a + (b - a) * (t - i) - 0.02; };

function yard(m) {
  const f = new Frame(...NORRARD), near = m.level > 2, fine = m.level > 1;
  for (const [line, seed] of [[LEFT, 3], [RIGHT, 9]]) dryWall(m, f, line.map(([u, o], i) => [u, o, 3.55, 4.34 + 0.07 * Math.sin(i * 2.3 + seed)]), 1, seed, 0.42, { looks: GREYS });
  if (!fine) palmTree(m, f, { low: [1.3, 5.3, 3.5], fork: [1.3, 5.3, 7.0], r: 0.24, heads: [[0.5, 5.2, 9.2, 1.2], [2.0, 5.3, 8.8, 1.4]] }); else forkedPalm(m, f, { at: [1.3, 5.3], foot: 3.7, fork: 7.0, r: 0.1, kind: 'darkcrown', heads: [[0.5, 5.2, 9.3, 1.15], [1.7, 5.3, 8.95, 1.35], [2.4, 5.5, 8.65, 1.2], [1.95, 5.1, 8.0, 0.9], [1.3, 5.5, 7.25, 0.9], [1.05, 5.1, 6.75, 0.9]] });
  if (fine) forkedPalm(m, f, { at: [9.66, 1.6], foot: 3.6, fork: 5.75, r: 0.1, kind: 'crown', heads: [[10.05, 1.6, 7.6, 1.3]] });
  if (fine) { const B = of('concrete', 0x8d8274), limb = (...p) => { for (let i = 1; i < p.length; i++) m.mesh.bar(f.at(...p[i - 1]), f.at(...p[i]), 0.06 - i * 0.008, B, near ? 8 : 4); }; limb([9.66, 1.6, 5.7], [9.25, 1.6, 6.5], [8.7, 1.7, 6.8]); limb([9.25, 1.6, 6.45], [9.05, 1.5, 7.3]); limb([9.7, 1.6, 5.8], [10.35, 1.5, 6.8], [10.7, 1.5, 7.55]); set(m, f, [['saltcrown', 8.6, 1.7, 6.9, 0.9, 1], ['saltcrown', 10.72, 1.5, 7.65, 0.9, 3]]); }
  growTall(m, 'norrard', true); if (!fine) return;
  set(m, f, [['evergreen', 9.92, 3.45, 4.42, 2.35, 1], ['goldball', 9.92, 3.45, 4.42, 2.2, 2], ['evergreen', 9.92, 3.45, 4.4, 2.05, 3]]); // the clipped ball of a bush
  // great pale stones at the gate and along the wall
  set(m, f, ON_WALL.filter((r, i) => near || i % 2).map(([k, u, d, y, s], i) => [k, u, between(u < 7 ? LEFT : RIGHT, u) + d, y, s, i * 1.9]));
  for (const [u0, u1, o0, o1, y0, y1] of [[6.0, 6.55, 5.7, 6.25, 3.5, 4.0], [5.95, 6.5, 5.75, 6.2, 4.0, 4.3], [7.6, 8.35, 5.15, 5.75, 3.55, 4.06], [7.65, 8.55, 5.1, 5.65, 4.06, 4.4]]) { const q = { tones: hexes([0xa8a398, 0x99948a, 0xb5afa2]), moss: 0.1, pale: 0.6, ragged: 0.05, seed: u0 * 3 }; oldStack(m, f, [u0, u1, o0, o1, y0, y1], { ...q, far: GREYS[0] }); }
  // the gate, swung in
  const c = Math.cos(0.5), s = Math.sin(0.5), [x, , z] = f.at(6.72, 6.1, 0), g = new Frame(x, z, f.t[0] * c - f.n[0] * s, f.t[1] * c - f.n[1] * s); picketGate(m, g, 0.03, 0.95, 0, 3.72, { high: 0.98, rise: 0.17, paint: gloss(0x6e3a22), gap: 0.03, boards: 7 }); m.box(g, 0.34, 0.66, 0.012, 0.03, 4.4, 4.53, of('render', 0x2c5b36), { under: true });
  for (const [u, o] of [[6.66, 6.12], [7.58, 5.78]]) m.box(f, u - 0.05, u + 0.05, o - 0.05, o + 0.05, 3.4, 4.6, POSTS, { back: true });
  for (const [u0, u1, o0, o1, many] of [[1, 8, 11.0, 13.6, 90], [8, 12, 10.9, 12.9, 170], [12, 18, 10.3, 13.0, 90]]) sward(m, f, { ring: [[u0, o0], [u1, o0], [u1, o1], [u0, o1]], floor: BANK, many: near ? many : many / 6, high: [0.22, 0.6], wide: 0.009, thin: 0.5, looks: BENTS, fine: near, seed: u0 }); // long grass on the bank across the lane
  // grey slabs from the lane to the porch
  for (const [u, o, a, b, t] of [[7.15, 7.1, 0.6, 0.5, 0.1], [7.05, 6.45, 0.5, 0.42, -0.1], [6.85, 5.7, 0.45, 0.4, 0.2], [6.6, 4.9, 0.45, 0.36, -0.15], [6.4, 4.1, 0.46, 0.36, 0.1], [6.2, 3.3, 0.48, 0.36, 0], [6.05, 2.5, 0.48, 0.38, -0.1], [6.0, 1.7, 0.48, 0.38, 0.1], [6.0, 0.9, 0.48, 0.4, 0]]) flags(m, f, [[u - a, o - b + t * 0.3], [u + a, o - b - t * 0.3], [u + a, o + b - t * 0.3], [u - a, o + b + t * 0.3]], (o > 5 ? 3.745 : 3.63), Math.round(o * 7), SLABS);
}

export const NORRARD_HOUSE = { 232633789: built(house, yard) };

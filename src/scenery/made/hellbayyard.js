// The outbuildings of the Hell Bay Hotel, Bryher, and its pool: the pool barn (OpenStreetMap 232374343), the yard's long block with its red end and its blue wing (..344), the open shed (..350), the red-roofed shed (232374990), the slate barn with a balcony
// in its gable (..992), and the terrace over the Great Pool, which is drawn with the hotel. From P94 (from the air over the sea), P1461 (the hill to the east), P1463 (from the air) and P1464 (the terrace), the first three solved together with the survey.
// Each barn has a frame of its own: u along one long wall, o out of it. Heights are metres over mean sea level. T: u is x and o is z, for what has no wall to go by.
// Judged, for no photograph shows it near to: which of the dark places in the yard block's wall are doors and which windows, the blue wing's front windows, the barns' inner walls, the shed's posts, the slabs' size round the pool, the south end of the terrace, where its
// floor meets the hotel. Which building is the hotel's treatment shed is not known. Left out: the yard's tractors and loose gear, and lettering on the boards by the pool, which cannot be read.
import { Frame } from '../parts.js';
import { plant } from '../garden.js';
import own from './own.gen.js';
import { built as by, gloss, hexes, of } from '../kit/basics.js';
import { closeFence } from '../kit/yardwalls.js';
import { bigFlags, flags, poolRoller, raisedRound, SAND_SLABS, swimmingPool } from '../kit/ground.js';
import { lounger, poleParasol, tubTable } from '../kit/furniture.js';
import { pallets } from '../kit/quayside.js';
import { boardedBarn, OLD_RUBBLE, uprightBoards } from '../kit/walls.js';
import { casement } from '../kit/windows.js';
import { leanRoof } from '../kit/roofs.js';
import { corrugated } from '../kit.js';

const B = new Frame(-2436.21, -4819.33, 0.5521, -0.8338), Y = new Frame(-2441.75, -4854.99, -0.7729, 0.6346), Z = new Frame(-2450.86, -4836.92, 0.6278, 0.7783), K = new Frame(-2461.78, -4845.61, -0.7098, -0.7044), R = new Frame(-2448.66, -4780.27, -0.9369, 0.3495), S = new Frame(-2460.43, -4770.65, -0.8799, 0.4751), T = new Frame(0, 0, 1, 0);
const PALE = gloss(0xc9dbe2, 'blue'), TEAL = of('boards', 0x3f6f78), WHITE = gloss(0xefeee8), LIME = of('render', 0xeceae3), DARK = of('boards', 0x4b4946), DARKS = [0x4b4946, 0x434240, 0x53514d, 0x4a4643], BLUE = [0xa9c3d0, 0xa2bdcb, 0xb0c9d5, 0x9db8c6], SILVERED = of('boards', 0xa09d96), SILVERS = [0xa19e97, 0x96938c, 0xaba8a2, 0x8f8b84], EDGE = of('boards', 0x3d3a37);
const RED = of('sheet', 0x8e4236), BRICKRED = of('sheet', 0x8c4a3c), GREYROOF = of('sheet', 0x6e716e), GREEN = of('sheet', 0xb7cdbd), SLATES = { vary: 0.14, slate: [0x4f535c, 0x565a63, 0x4a4e57, 0x5b5f68], growth: [0x77745a, 0x8a7a50, 0x6d6c58] }, NIGHT = of('render', 0x1b1a19);
const light = (u0, u1, y0, y1, split = [], paint = PALE) => casement(u0, u1, y0, y1, { split }, { paint, deep: 0.05, frame: 0.08 }), door = (u0, u1, y0, y1, paint) => ({ u0, u1, y0, y1, style: 'door', leaf: 'plain', paint, frame: paint, sill: false, step: false, deep: 0.06 }), glass = (u0, u1, y0, y1) => casement(u0, u1, y0, y1, { split: [0.5] }, { paint: PALE, deep: 0.05, frame: 0.1 });

const FLOOR = 5.05, RIM = 0.32, END = Array.from({ length: 9 }, (_, i) => { const a = (i / 8) * Math.PI; return [20.35 - Math.sin(a) * 1.35, 5.85 + Math.cos(a) * 1.35]; });
function poolside(m) {
  boardedBarn(m, B, { u0: 0, u1: 16.94, ridge: [-3.18, 9.89], front: { o: 0.3, eave: [0.64, 7.71] }, back: { o: -7, eave: [-7.31, 7.28] }, foot: 4.3, cover: { sheet: GREYROOF, waves: { pitch: 0.2, deep: 0.02, vary: 0.05 } }, look: SILVERED, tones: SILVERS, verge: of('boards', 0x6b6762), cap: of('sheet', 0x8f928e), seed: 3, walls: {
    front: { holes: [light(3.6, 4.7, 6.1, 7.2, [0.5]), glass(8.3, 9.75, 5.06, 7.2), light(12.2, 13.5, 6.0, 7.24, [0.5]), light(13.85, 16.1, 6.0, 7.24, [0.33, 0.67])] },
    right: { holes: [door(-4.65, -3.7, 5.06, 7.3, TEAL)] }, back: { holes: [door(10.5, 12.1, 4.9, 6.9, DARK), light(6.8, 7.5, 6.2, 6.95)] } } });
  const g = B.across(16.94, 0, 1), some = m.level > 0.5, s = Math.sign(g.at(1, 0, 0)[0] - g.at(0, 0, 0)[0]) * Math.sign(B.n[0]); // the blue boards by the pool's door, a red ring, and a lamp high up
  if (some) { const at = (o0, o1, y0, y1, look, d = 0.05) => m.box(g, Math.min(s * o0, s * o1), Math.max(s * o0, s * o1), 0.01, d, y0, y1, look, { under: true }); at(-2.9, -2.2, 5.9, 6.9, gloss(0x3f86b5, 'blue')); at(-1.9, -1.2, 5.9, 6.9, gloss(0x3f86b5, 'blue')); at(-4.35, -4.05, 8.0, 8.25, WHITE, 0.16);
    const n = m.level > 2 ? 18 : 8, P = (i, r, d) => { const a = (i / n) * 6.2832; return [s * -5.5 + Math.cos(a) * r, d, 6.3 + Math.sin(a) * r]; }; for (let i = 0; i < n; i++) m.flat(g, [P(i, 0.37, 0.07), P(i + 1, 0.37, 0.07), P(i + 1, 0.22, 0.07), P(i, 0.22, 0.07)], [0, 1, 0], i % 4 ? gloss(0xc23a2a, 'red') : WHITE); m.box(B, 6.3, 7.9, -7.75, -7.1, 4.4, 5.8, TEAL, { back: true }); }
  // the paving: slabs in five pieces round the water, and corners filled in about its rounded steps
  const slab = (u0, u1, o0, o1, seed) => bigFlags(m, B, u0, u1, o0, o1, FLOOR, SAND_SLABS, { size: 0.62, seed }), a = 20.35 - 1.35 - RIM;
  slab(17.2, a, -5.5, 10.5, 1); slab(a, 22 - RIM, -5.5, 4.5 - RIM, 2); slab(a, 28.2 + RIM, 7.2 + RIM, 10.5, 3); slab(22 - RIM, 28.2 + RIM, -5.5, -2.3 - RIM, 4); slab(28.2 + RIM, 33.1, -5.5, 10.5, 5);
  const wide = END.map(([u, o]) => [20.35 + ((u - 20.35) * (1.35 + RIM)) / 1.35, 5.85 + ((o - 5.85) * (1.35 + RIM)) / 1.35]); for (let i = 1; i < wide.length; i++) m.flat(B, [[a, i > 4 ? 4.5 - RIM : 7.2 + RIM, FLOOR], [...wide[i - 1], FLOOR], [...wide[i], FLOOR]], [0, 0, 1], SAND_SLABS[i % 4]);
  const main = [[22, -2.3], [28.2, -2.3], [28.2, 7.2], [22, 7.2]], ring = [[22, -2.3], [28.2, -2.3], [28.2, 7.2], ...END, [22, 4.5]]; swimmingPool(m, B, ring, FLOOR, { wide: RIM, pieces: [main, [[22, 7.2], ...END, [22, 4.5]]] });
  poolRoller(m, B, [22.3, 8.15], [28, 8.15], FLOOR); if (m.level > 1) for (const o of [-4.4, -3.3, -0.9, 0.2, 2.6, 3.7, 6.2, 7.3]) lounger(m, B, 31.4, o, FLOOR, -Math.PI / 2);
  for (const [o, y] of m.level > 1 ? [[-3.85, 0], [3.15, 0]] : []) poleParasol(m, B, 32.6, o, FLOOR + y, { shut: true });
}

function yard(m) {
  boardedBarn(m, Y, { u0: 0, u1: 10.6, ridge: [-3.32, 9.3], front: { o: -0.45, eave: [-0.15, 6.82] }, back: { o: -6.3, eave: [-6.58, 6.87] }, foot: 4, cover: { sheet: RED }, look: SILVERED, tones: SILVERS, verge: of('boards', 0xd9d4cc), cap: of('sheet', 0xb5604f), seed: 11, walls: { right: { open: true }, left: { holes: [door(-3.9, -2.85, 4.9, 6.95, WHITE)] }, back: { look: of('boards', 0xd8d5cc), tones: [0xd8d5cc, 0xcdc9bf, 0xe0ddd5], holes: [light(2.2, 3.1, 5.9, 6.6, [], WHITE)] } } });
  if (m.level > 0.5) { const g = Y.across(0, 0, -1), s = Math.sign(g.t[0] * Y.n[0] + g.t[1] * Y.n[1]); m.box(g, Math.min(s * -3.65, s * -3), Math.max(s * -3.65, s * -3), 0.01, 0.06, 7.9, 8.55, WHITE, { under: true }); }
  boardedBarn(m, Y, { u0: 10.6, u1: 28.05, ridge: [-4.03, 10.2], front: { o: -0.45, eave: [-0.15, 7.2] }, back: { o: -8, eave: [-8.27, 7.17] }, foot: 4, cover: { slates: SLATES }, look: DARK, tones: DARKS, verge: EDGE, cap: of('concrete', 0x6e6c6a), spout: EDGE, seed: 13, over: 0.06, walls: { left: { look: LIME }, right: { look: LIME }, back: { look: LIME }, front: { holes: [door(18.3, 19.6, 4.75, 6.95, NIGHT), door(20.55, 21.45, 4.75, 6.85, EDGE), light(23.25, 24.05, 5.7, 6.7, [0.5], EDGE), light(13.2, 14.4, 5.7, 6.7, [0.5], EDGE)] } } });
  boardedBarn(m, Z, { u0: -2, u1: 9.18, ridge: [-3.32, 9.53], front: { o: -0.16, eave: [0.14, 7.16] }, back: { o: -6.7, eave: [-7.02, 7.16] }, foot: 4, cover: { slates: SLATES }, look: of('boards', 0xa6c0cd), tones: BLUE, verge: of('boards', 0x8fabb9), cap: of('concrete', 0x7a7876), spout: EDGE, seed: 17, walls: { right: { holes: [light(-4.25, -3.8, 6.25, 6.7, [], WHITE), door(-6.5, -5.55, 4.85, 6.6, of('boards', 0x2c3f4c))] }, front: { holes: [light(2, 3.1, 5.7, 6.75, [0.5], WHITE), light(5.7, 6.8, 5.7, 6.75, [0.5], WHITE)] } } });
  // the fenced plot by the gate, with pallets and a heap of planks in it
  closeFence(m, T, [[-2452.4, -4867.2], [-2445.2, -4874.8], [-2441.6, -4877.4], [-2437.4, -4876], [-2431.6, -4868.8]], 3.9, 6.1, 5, { look: of('boards', 0x8b8780), tones: [0x8b8780, 0x7f7b74, 0x96928a, 0x85817a] }); if (m.level > 1) { pallets(m, T, -2446.4, -4869.4, 4.35, { high: 7, seed: 2 }); pallets(m, T, -2447.6, -4867.6, 4.35, { high: 4, seed: 5, turn: 0.3 }); }
}

function openShed(m) {
  const L = 13.77, D = 6.1, w = m.level < 2 ? 0.14 : 0.09, top = (o) => 8.1 + (0.54 * o) / D, plank = (g, u0, u1, line, seed) => uprightBoards(m, g, { u0, u1, y0: 3.9, top: line, tones: DARKS, look: DARK, wide: 0.17, seed }), back = K.back(0, -D + 0.25);
  plank(back, -L, 0, [[-L, top(-D) - 0.06], [0, top(-D) - 0.06]], 3); for (const [u, way] of [[0, -1], [L, 1]]) { const g = K.across(u, 0, way), s = Math.sign(g.t[0] * K.n[0] + g.t[1] * K.n[1]), line = [[s * (-D + 0.25), top(-D) - 0.06], [0, top(0) - 0.06]].sort((a, b) => a[0] - b[0]); plank(g, line[0][0], line[1][0], line, 5 + way); const h = K.across(u - way * 0.1, 0, -way), e = [0, -s * (-D + 0.4)].sort((a, b) => a - b); m.wall(h, { u0: e[0], u1: e[1], y0: 3.9, top: [[e[0], 7.5], [e[1], 7.5]], look: NIGHT }); }
  m.wall(K, { u0: 0.1, u1: L - 0.1, o: -D + 0.4, y0: 3.9, top: [[0.1, 7.55], [L - 0.1, 7.55]], look: NIGHT }); leanRoof(m, K, -0.1, L + 0.1, [-0.15, top(0.15)], [D, top(-D)], GREEN, EDGE); corrugated(m, K, { u0: -0.1, u1: L + 0.1, o0: 0.15, y0: top(0.15) + 0.06, o1: -D, y1: top(-D) + 0.06 }, GREEN, { pitch: 0.15, deep: 0.028, seed: 4, vary: 0.06 });
  for (let i = 0; i < 5; i++) { const u = 0.1 + ((L - 0.2) * i) / 4; m.box(K, u - w, u + w, -0.02 - 2 * w, -0.02, 3.9, top(0) - 0.08, EDGE, { back: true }); }
  m.box(K, 0, L, -0.3, -0.03, top(0) - 0.34, top(0) - 0.07, EDGE, { under: true, back: true });
}

function redShed(m) {
  boardedBarn(m, R, { u0: 0, u1: 10.61, ridge: [-2.43, 8.48], front: { o: -0.25, eave: [0, 6.99] }, back: { o: -4.27, eave: [-4.52, 6.99] }, foot: 4.5, cover: { sheet: BRICKRED }, look: DARK, tones: DARKS, verge: EDGE, cap: of('sheet', 0xb8654f), seed: 21, walls: { right: { open: true } } });
  flags(m, R, [[10.6, -4.3], [13, -4.3], [13, -0.2], [10.6, -0.2]], 5.08, 3);
}

function slateBarn(m) {
  const L = 11.94, some = m.level > 0.5, near = m.level > 2, WOOD = of('boards', 0xa49c90), WOODS = [0xa49c90, 0x9a9286, 0xaea69a, 0x928a7e];
  boardedBarn(m, S, { u0: 0, u1: L, ridge: [-2.81, 11.67], front: { o: -0.15, eave: [0.12, 8.86] }, back: { o: -5.55, eave: [-5.8, 8.86] }, foot: 4, cover: { slates: SLATES }, look: SILVERED, tones: SILVERS, verge: of('boards', 0xb0a89c), cap: of('concrete', 0x9a6b48), spout: EDGE, seed: 31, over: 0.2, walls: { right: { open: true }, left: { holes: [light(-5.1, -4.85, 8.8, 9.3, [], EDGE)] }, front: { holes: [door(3.1, 4.7, 4.85, 6.95, EDGE)] } } });
  if (some) for (const [a, b] of [[1.1, 2.95], [4.95, 7.9]]) { m.box(S, a, b, -0.15, -0.07, 4.75, 6.95, WHITE, { under: true }); if (near) for (let u = a + 0.9; u < b - 0.3; u += 0.92) m.box(S, u, u + 0.02, -0.07, -0.062, 4.8, 6.9, EDGE); }
  // its west gable: the balcony's floor and front of pale boards under the roof, the ground floor dark and open beneath, the room behind with a glazed door
  const g = S.across(L, 0, 1), s = Math.sign(g.t[0] * S.n[0] + g.t[1] * S.n[1]), a = s > 0 ? -5.55 : 0.15, b = s > 0 ? -0.15 : 5.55, h = S.across(L - 1.7, 0, 1);
  uprightBoards(m, g, { u0: a, u1: b, y0: 7.0, top: [[a, 8.55], [b, 8.55]], tones: WOODS, look: WOOD, wide: 0.15, seed: 8 }); m.box(g, a, b, -1.7, 0, 6.95, 7.1, WOOD, { under: true }); m.box(g, a, b, -0.05, 0.08, 8.55, 8.62, WOOD, { under: true, back: true }); for (const u of [a, b - 0.18]) m.box(g, u, u + 0.18, -0.16, 0.03, 4, 8.95, WOOD, { back: true });
  const gable = [[a, 8.85], [(a + b) / 2, 11.45], [b, 8.85]]; uprightBoards(m, h, { u0: a, u1: b, y0: 7.1, top: gable, tones: DARKS, look: DARK, wide: 0.17, seed: 9, holes: some ? [glass((a + b) / 2 - 0.9, (a + b) / 2 + 0.9, 7.12, 9.2)] : [] });
  if (some) m.box(g, s > 0 ? -4.6 : 0.7, s > 0 ? -0.7 : 4.6, 0.5, 0.95, 4.5, 5.05, WHITE, { back: true });
}

// The terrace over the Great Pool (P1464): square slabs on two levels, the upper one with a round front of split stone, baskety chairs and tables, one cream parasol on it. Its places are laid off P1464 from where P94 has the parasols.
const LOW = 4.42, HIGH = 5.12, MID = [-2496.8, -4826], ROUND = Array.from({ length: 15 }, (_, i) => { const a = (-35 - i * 11) * (Math.PI / 180); return [MID[0] + Math.sin(a) * 3.9, MID[1] - Math.cos(a) * 3.9]; });
const U = new Frame(-2505, -4826, 0.914, 0.407), BUFF = [0xb5a894, 0xaa9d8a, 0xbfb29e, 0xa49885].map((h) => of('concrete', h)); // along the terrace's west edge, as its slabs lie
const STONE = { ...OLD_RUBBLE, tones: hexes([0xc4ab86, 0xb59c7a, 0xcdb793, 0xa98f70, 0xbfa98c, 0xd3c2a4]), look: of('coursed', 0xbfa786), mortar: of('concrete', 0xa18c6e), long: [0.18, 0.5], high: [0.09, 0.2] };
export function terrace(m) {
  const line = [[-2492.6, -4831.2], ...(m.level < 2 ? ROUND.filter((_, i) => i % 7 === 0) : ROUND), [-2497.5, -4819.6]]; raisedRound(m, T, line, [-2495.4, -4824.6], LOW, HIGH, { stone: STONE, seed: 3 });
  for (const [u0, u1, o0, o1] of m.level < 1 ? [[0.9, 7.6, -8.2, 8.4]] : [[-0.6, 5.6, -8.2, 0], [0.9, 8.2, 0, 4.2], [3, 9.2, 4.2, 8.4]]) bigFlags(m, U, u0, u1, o0, o1, LOW, BUFF, { size: 0.6, square: true, seed: 7, deep: 0.9 });
  if (m.level > 2) for (let z = MID[1] - 3.3; z < MID[1] + 3.2; z += 0.6) { const w = Math.sqrt(3.48 ** 2 - Math.max(Math.abs(z - MID[1]), Math.abs(z + 0.6 - MID[1])) ** 2); bigFlags(m, T, MID[0] - w, MID[0] + Math.max(w, 3.2), z, z + 0.6, HIGH + 0.012, BUFF, { size: 0.6, deep: 0.02, square: true, seed: 11 }); } // the upper floor's slabs, out to its rim
  if (m.level < 2) return; const q = Math.PI / 2, all = (t) => [t, t + q, t + 2 * q, t + 3 * q], near = m.level > 2;
  for (const [x, z, r, t] of [[-2503.6, -4824.5, 0.56, 0.4], [-2502.9, -4827.3, 0.55, 0.9], [-2501.7, -4829.5, 0.55, 0.2], [-2500.4, -4832.1, 0.5, 0.7]]) tubTable(m, T, x, z, LOW, { r, chairs: near ? all(t) : [t, t + 2 * q] });
  for (const [x, z, t] of [[-2500.9, -4825.3, 0.1], [-2500.4, -4828.2, -0.1], [-2500.6, -4822.8, 0.05]]) tubTable(m, T, x, z, LOW, { r: 0.4, square: true, turn: t, chairs: [0, 2 * q] });
  tubTable(m, T, -2498.1, -4826.5, HIGH, { r: 0.8, chairs: near ? all(0.5) : [0.5] }); for (const [x, z, y] of [[-2498.1, -4826.5, HIGH]]) poleParasol(m, T, x, z, y, { top: 2.5, r: 1.6, pole: gloss(0xdfe0dc, 'grey'), look: of('render', 0xf0e9da) });
  plant(m.mesh, near ? own.gardens.hellbayterrace : own.gardens.hellbayterrace.filter((_, i) => i % 2 === 0), m.level);
}

export const HELL_BAY_YARD = { 232374343: by(poolside), 232374344: by(yard), 232374350: by(openShed), 232374990: by(redShed), 232374992: by(slateBarn) };

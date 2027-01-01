// Glen, in its own garden on the north side of Tresco's middle: a two-storeyed cottage of squared granite blotched with white lichen, its slates white with it too, a blind stone porch under a slate slab, and a pair of old granite stacks with a tall horned pot.
// Read from P1248, its camera solved with the laser survey (photo-tools/house). The map's outline stands about 1.5 m too far out.
// G: u along the front from its north end, o out to the lawn. Metres over mean sea. Its garden: glengarden.js.
// Judged, not seen: the door (in the porch's north side, where its doorstep lies), the back, both ends, and the wing behind the south end, whose roof only the survey shows.
import { block } from '../kit.js';
import { Frame } from '../parts.js';
import { built, gloss, hexes, of } from '../kit/basics.js';
import { hornedPot, laidStack } from '../kit/chimneys.js';
import { slateLichen } from '../kit/roofs.js';
import { gabledBlock, gabledCross, laidWall, lichenFreckles, lichenRounds, wallFlank } from '../kit/walls.js';
import { boxSash, halfDoor } from '../kit/windows.js';
import { glenGarden } from './glengarden.js';

export const GLEN_FRAME = [-578.35, -5338.20, -0.335, 0.9422];
const FOOT = 4.5, L = 8.64, BACK = -6.6, R = -2.47, TOP = 10.1, OUT = 1.38, A = 3.47, B = 5.05;
const WHITE = gloss(0xf3f4f4), BLACK = gloss(0x1e2022, 'black'), LEDGE = of('slate', 0x70757a), LINTEL = of('concrete', 0x9d9286), PALE = of('render', 0xd4d2ca), SLAB = of('concrete', 0x747a78), PLASTIC = gloss(0xe4e6ea, 'grey');
const SQUARED = { tones: hexes([0xa09a90, 0x948e85, 0xaba397, 0x8a857c, 0xa8998b, 0x9c968c, 0xb3ab9f, 0x908a80]), look: of('coursed', 0x9c958a), mortar: of('concrete', 0x9a9184), high: [0.17, 0.36], long: [0.22, 0.85], split: 0.25, rag: 0.022, joint: 0.006, swell: 0.008, rough: 0.012, vary: 0.24 };
const SHADED = { ...SQUARED, tones: hexes([0x8b847a, 0x807a71, 0x979085, 0x76716a, 0x8f8478]), look: of('coursed', 0x857e74) };
const RUBBLE = { tones: hexes([0xaaa093, 0xb0a292, 0x9e968a, 0xb5a290, 0xa8a196, 0xb9afa1]), look: of('coursed', 0xa89d8f), mortar: of('concrete', 0x9f9485), high: [0.2, 0.44], long: [0.24, 0.66], split: 0.22, rag: 0.05, joint: 0.012, swell: 0.034, rough: 0.02, vary: 0.2 };
const COVER = of('slate', 0x8c8984), run = Math.hypot(R - 0.15, TOP - 8.5);
// white lichen on the slates: a little by the ridge, over half of them towards the eaves
const white = (u, v) => Math.min(0.95, 0.05 + 0.6 * Math.min(1, Math.max(0, v / run - 0.22)) ** 1.1 * (0.75 + 0.3 * Math.sin(u * 2.3 + v) * Math.sin(u * 0.9 - v * 2.1)));
const SLATES = { slate: [0x6f6c6e, 0x7a7778, 0x656366, 0x84807e, 0x75716f], growth: [0xd0cabd, 0xc3bcae, 0xdbd6ca, 0xb5ada0], wide: 0.3, gauge: 0.19, vary: 0.2, grown: white };
const sash = (u0, u1, y0, y1) => boxSash(u0, u1, y0, y1, 2, { paint: WHITE, frame: 0.1, deep: 0.1, ledge: LEDGE });
const STACK = { ...SQUARED, tones: hexes([0x857b6c, 0x6f675b, 0x938a7a, 0x5f594f, 0x9a8f7e]), look: of('coursed', 0x7f7668), high: [0.18, 0.3], long: [0.22, 0.5] };

function house(m) {
  const f = new Frame(...GLEN_FRAME), near = m.level > 2, fine = m.level > 1;
  gabledBlock(m, f, { u0: 0, u1: L, ridge: [R, TOP], front: { o: 0, eave: [0.15, 8.5] }, back: { o: BACK, eave: [BACK - 0.15, 7.6] }, foot: FOOT, cover: COVER, slates: { ...SLATES, back: { grown: (u, v) => 0.55 * white(u, v * 0.7) } }, crest: of('concrete', 0x6b6763), over: [0.06, 0.06], barge: { look: BLACK, high: 0.15 }, seed: 13, walls: {
    front: { stone: SQUARED, block: LINTEL, holes: [sash(1.87, 2.52, 7.28, 8.24), sash(3.95, 4.6, 7.28, 8.24), sash(6.0, 6.7, 7.28, 8.24), sash(1.83, 2.53, 5.7, 6.7), sash(5.95, 6.77, 5.62, 6.68)], blocks: [[1.62, 2.86, 6.72, 7.02], [5.78, 7.0, 6.71, 7.06]] },
    back: { stone: SHADED, holes: [sash(1.2, 1.95, 6.0, 7.0), sash(3.6, 4.35, 6.0, 7.0)] }, left: { stone: SHADED }, right: { stone: SHADED } } });
  // the wing behind the south end, its ridge running back: known from the survey alone
  gabledCross(m, f, { way: -1, mid: 8.9, half: 2.65, from: -4.4, to: -9.7, top: 9.05, eave: [2.8, 7.6], foot: FOOT, cover: COVER, slates: { ...SLATES, grown: (u, v) => 0.5 * white(u, v) }, crest: of('concrete', 0x6b6763), over: 0.06, barge: { look: BLACK, high: 0.14 }, seed: 29, walls: {
    low: { stone: SHADED, holes: [halfDoor(-8.9, -8.05, 5.55, 7.45, WHITE)] }, high: { stone: SHADED, holes: [sash(-8.2, -7.4, 6.2, 7.2)] }, end: { stone: SHADED, holes: [sash(8.5, 9.3, 6.3, 7.3)] } } });
  m.wall(f.back(0, 0), { u0: -11.55, u1: -L, o: 4.4, y0: FOOT, top: [[-11.55, 7.66], [-8.9, 8.98], [-L, 8.85]], look: SHADED.look }); laidWall(m, f, { u0: L, u1: 11.55, o: -4.4, y0: FOOT, top: [[L, 8.85], [8.9, 8.98], [11.55, 7.66]] }, { stone: SHADED }, 1, 33);
  // the porch: rough blocks, no opening to the lawn, one great slab of slates for a roof
  laidWall(m, f, { u0: A, u1: B, o: OUT, y0: FOOT, top: [[A, 6.96], [B, 6.96]] }, { stone: RUBBLE }, 1, 41);
  wallFlank(m, f, A, -1, { o0: 0, o1: OUT, y0: FOOT, top: 7.04, stone: RUBBLE, seed: 43, holes: [{ u0: 0.3, u1: 1.08, y0: 4.95, y1: 6.85, style: 'door', leaf: 'boards', paint: WHITE, sill: false, deep: 0.14 }] }); wallFlank(m, f, B, 1, { o0: 0, o1: OUT, y0: FOOT, top: 7.04, stone: RUBBLE, seed: 47 });
  m.box(f, A - 0.1, B + 0.1, 0, OUT + 0.14, 7.06, 7.17, SLAB, { under: true }); if (fine) { m.box(f, A - 0.02, B + 0.02, OUT, OUT + 0.05, 6.93, 7.06, WHITE, { under: true }); m.box(f, A - 0.06, B + 0.06, 0, 0.16, 7.17, 7.23, of('concrete', 0x8c9093)); }
  stack(m, f, -0.06, 0.62, 10.34, 10.8); stack(m, f, 8.06, 8.66, 10.44, 10.92);
  if (m.level < 1) return;
  hornedPot(m, f, 8.36, R + 0.02, 10.88, { high: 0.68, r: 0.125, look: of('concrete', 0x96483a), turn: 0.35, horn: 1.5 });
  { const [x, , z] = f.at(0.28, R + 0.02, 0); m.mesh.lathe({ x, z, sides: near ? 14 : 6, rings: [[0.12, 10.76], [0.105, 11.02], [0.125, 11.03], [0.12, 11.08]], ...of('concrete', 0x96483a) }); m.mesh.lathe({ x, z, sides: near ? 14 : 6, rings: [[0.12, 11.07], [0.105, 11.15], [0.06, 11.15], [0.001, 11.1]], ...of('concrete', 0xb3aa98) }); }
  if (!fine) return;
  // the white soil pipe up the front and round the gutter, with its branches from the porch
  const pipe = (pts, r = 0.055) => { for (let i = 1; i < pts.length; i++) m.mesh.bar(f.at(...pts[i - 1]), f.at(...pts[i]), r, PLASTIC, near ? 12 : 6); }; const U = 5.37;
  pipe([[U, 0.09, 4.7], [U, 0.09, 8.22], [U - 0.04, 0.26, 8.4], [U - 0.04, 0.26, 9.28]]); for (const y of [6.62, 7.02, 8.12, 8.42]) m.mesh.bar(f.at(U - (y > 8.3 ? 0.04 : 0), y > 8.3 ? 0.26 : 0.09, y), f.at(U - (y > 8.3 ? 0.04 : 0), y > 8.3 ? 0.26 : 0.09, y + 0.11), 0.064, PLASTIC, near ? 12 : 6);
  pipe([[U, 0.1, 6.93], [B + 0.07, 0.12, 6.96]], 0.045); pipe([[B + 0.05, 0.3, 6.94], [B + 0.05, 0.3, 6.66], [U, 0.1, 6.66]], 0.018); pipe([[B + 0.2, 0.12, 6.9], [B + 0.2, 0.12, 6.45], [U, 0.1, 6.45]], 0.02);
  // the meter box on the porch's side, the cable from it down a crack in the stones, and the loose black one low on the front
  { const g = f.across(B, 0, 1), s = Math.sign(g.at(1, 0, 0)[0] - g.at(0, 0, 0)[0]) === Math.sign(f.n[0]) ? 1 : -1, box = (a, b, o0, o1, y0, y1, l) => m.box(g, Math.min(s * a, s * b), Math.max(s * a, s * b), o0, o1, y0, y1, l, { under: true }); box(0.34, 0.74, 0, 0.17, 5.72, 6.36, gloss(0xb9bcbd, 'grey')); if (near) { box(0.535, 0.545, 0.17, 0.172, 5.75, 6.33, gloss(0x7c8082, 'grey')); }
    const bar = (p, r = 0.012) => { for (let i = 1; i < p.length; i++) m.mesh.bar(g.at(s * p[i - 1][0], p[i - 1][2] ?? 0.03, p[i - 1][1]), g.at(s * p[i][0], p[i][2] ?? 0.03, p[i][1]), r, BLACK, 5); }; bar([[0.62, 5.73], [0.66, 5.55], [0.78, 5.44], [0.8, 5.1], [0.77, 4.7]], 0.016); bar([[0.46, 5.73], [0.5, 5.6], [0.62, 5.52], [0.74, 5.46]]); }
  const cable = [[6.95, 5.53], [7.25, 5.44], [7.6, 5.43], [8.05, 5.5], [8.5, 5.38]]; for (let i = 1; i < cable.length; i++) m.mesh.bar(f.at(cable[i - 1][0], 0.03, cable[i - 1][1]), f.at(cable[i][0], 0.03, cable[i][1]), 0.009, BLACK, 4);
  m.pipe(f, 0.06, 0.03, FOOT, 8.45, BLACK);
  m.box(f, A - 0.75, A - 0.05, 0.25, 1.2, 4.5, 4.79, of('concrete', 0x8b9094), { back: true });
  slateLichen(m, f, { u0: 0, u1: L, top: [R, TOP], foot: [0.14, 8.5], many: 190, size: [0.03, 0.17], bare: [[6.9, 7.7]], seed: 3 });
  if (!near) return;
  lichenRounds(m, f, [[1.1, 6.9, 0.3], [1.28, 6.86, 0.2], [2.98, 6.88, 0.3], [0.5, 7.7, 0.26], [0.42, 7.25, 0.16], [2.95, 8.25, 0.14], [7.25, 7.55, 0.16], [7.68, 7.68, 0.38], [7.82, 7.56, 0.24], [7.05, 6.55, 0.42], [7.3, 6.5, 0.26], [8.2, 7.9, 0.2], [8.35, 7.0, 0.24], [8.44, 6.62, 0.2], [7.9, 7.15, 0.13], [7.75, 6.05, 0.11], [6.95, 8.1, 0.16], [5.05, 7.75, 0.14], [4.95, 7.95, 0.1], [3.2, 7.45, 0.12], [3.3, 7.3, 0.1], [0.9, 8.0, 0.18], [8.5, 5.75, 0.16], [8.1, 5.3, 0.14], [3.3, 6.45, 0.18], [8.4, 8.2, 0.22], [7.55, 8.2, 0.14]]);
  lichenFreckles(m, f, { u0: 0, u1: L, y0: 4.9, top: [[0, 8.4], [L, 8.4]], holes: [{ u0: A - 0.1, u1: B + 0.1, y0: 4, y1: 7.3 }, { u0: 1.7, u1: 2.7, y0: 5.6, y1: 8.4 }, { u0: 3.85, u1: 4.7, y0: 7.2, y1: 8.4 }, { u0: 5.85, u1: 6.9, y0: 5.5, y1: 8.4 }] }, { many: 18, black: 0, pale: [0xb9b6ab, 0xc6c3b8, 0xa9a79a], big: 1.7, seed: 5 });
}

// One of its stacks: squared stones, a course standing out near the top, then a narrower head of cement drawn in round the pot; white lime where the slates meet it.
function stack(m, f, a, b, band, top) {
  const o0 = R - 0.3, o1 = R + 0.34; laidStack(m, f, { u0: a, u1: b, o0, o1, y0: 9.3, y1: band }, { stone: STACK }, { look: of('concrete', 0x8a8071), high: 0.1, over: 0.065 }, [], BLACK, 51 + a);
  laidStack(m, f, { u0: a + 0.03, u1: b - 0.03, o0: o0 + 0.03, o1: o1 - 0.03, y0: band + 0.1, y1: top - 0.16 }, { look: of('concrete', 0x8b8272) }, { look: of('concrete', 0x8d8677), high: 0.17, hip: 0.14, over: 0 }, [], BLACK, 57);
  if (m.level > 1) { block(m, f, a - 0.05, b + 0.05, R + 0.02, o1 + 0.05, 9.7, 9.95, PALE, { back: true, c: 0.02 }); block(m, f, a - 0.05, b + 0.05, o0 - 0.05, R, 9.7, 9.95, PALE, { back: true, c: 0.02 }); }
}

export const GLEN_HOUSE = { 232616554: built(house, glenGarden) };

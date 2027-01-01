// Townshill, Tresco: a granite house with its front to the lane, its end painted white, a rendered wing behind, new blue slates over all of it, and a deck inside a dry stone wall above the field.
// Read from P1313 (its front) and P1314 (its south-west side and its wing), with its north-east end and roofs from P1203 and P1285, solved together with the laser survey (photo-tools/house).
// u runs along the front from its south-west end, o out from it to the lane. Metres over mean sea. The plants that stand on the land, and the ground: tools/scenery/own/townshill.json.
// Judged, not seen: the north-east end and the walls behind it (only their roofs show): granite at the end, render behind, without openings but a door and two windows in the wing.
import { block } from '../kit.js';
import { Frame } from '../parts.js';
import { lichen } from '../recipes.js';
import { built, gloss, hexes, of, outward } from '../kit/basics.js';
import { laidStack, turnedPot } from '../kit/chimneys.js';
import { nameplate, ovalLamp, slackWire } from '../kit/fittings.js';
import { adirondack, kettleGrill, steamer, sunshade, teakSet } from '../kit/furniture.js';
import { deck } from '../kit/ground.js';
import { boughTree, forkedPalm, growBig, palmTree, set } from '../kit/planting.js';
import { vergeSlates } from '../kit/roofs.js';
import { gabledBlock, gabledCross, jambStones, wallRear } from '../kit/walls.js';
import { boxSash, oakLight } from '../kit/windows.js';
import { barGate, dryWall, paleFence } from '../kit/yardwalls.js';

export const TOWNSHILL = [-1004.65, -5374.37, 0.6093, -0.7929];
const L = 8.64, O = -2.34, TOP = 18.76, D = -6.94, END = -11.61, FOOT = 12.1, DECK = 12.56, W0 = 0.96, W1 = 5.77, MID = 3.365;
const WHITE = gloss(0xf3f4f2), BLACK = gloss(0x24262a, 'black'), FASCIA = gloss(0xc9cfd0, 'grey'), BLUE = gloss(0x7199b4, 'blue'), LIMED = of('render', 0xf0f0ec), BUFF = of('render', 0xcac4ba), OAK = of('boards', 0xa9692f), SLATY = of('slate', 0x6d747a), CLAY = of('render', 0xa0553c), CEMENT = of('concrete', 0x9a937f);
const TONES = hexes([0xa1917f, 0xad9e8f, 0x94857a, 0xb9ac9f, 0x9b8d82, 0xa99787, 0x8b7c72, 0xbdafa1]), PINK = of('concrete', 0x84746a);
const ROCKY = { look: of('coursed', 0xa59585), stone: { tones: TONES, look: of('coursed', 0xa59585), mortar: PINK, high: [0.14, 0.34], long: [0.24, 0.8], rag: 0.03, joint: 0.03, swell: 0, rough: 0.014, split: 0.35, vary: 0.2 }, block: of('concrete', 0xa18f80), hewn: { tones: TONES, mortar: PINK, high: [0.15, 0.33], long: [1.1, 2.8], slips: 0.5, joint: 0.03, pale: 0.25, cell: 0.1, out: 0.02, fit: true } };
const COVER = of('slate', 0x66737c), SLATE = { slate: [0x64717a, 0x6a7780, 0x5f6b74, 0x707c84], growth: [0x7d8272, 0x8a8468], wide: 0.3, gauge: 0.215, thick: 0.014, vary: 0.1, grown: () => 0.02 }, CREST = of('slate', 0x343a42);
const sash = (a, b, c, d, more) => boxSash(a, b, c, d, 2, { paint: WHITE, frame: 0.085, deep: 0.1, ledge: WHITE, ...more }), thin = (a, b, c, d) => sash(a, b, c, d, { ledge: of('slate', 0xa9a79f) }), inner = (a, b, c, d) => sash(a, b, c, d, { deep: 0.15, ledge: SLATY });

function house(m) {
  const f = new Frame(...TOWNSHILL), near = m.level > 2, fine = m.level > 1, door = { u0: 4.18, u1: 5.04, y0: 12.78, y1: 14.78, style: 'door', leaf: 'boards', paint: BLUE, frame: BLUE, deep: 0.1, sill: false, step: false, lock: 'right', straps: false }, roof = { foot: FOOT, cover: COVER, slates: SLATE, crest: CREST, spout: BLACK };
  const front = [sash(2.13, 2.98, 15.76, 16.84), sash(6.13, 6.98, 15.76, 16.84), sash(2.13, 3.0, 13.74, 14.94), sash(6.15, 7.02, 13.74, 14.94), door];
  gabledBlock(m, f, { ...roof, u0: 0, u1: L, ridge: [O, TOP], front: { o: 0, eave: [0.1, 17.25] }, back: { o: D, eave: [D - 0.09, 16.84] }, over: [0.02, 0.05], fascia: FASCIA, barge: { look: FASCIA, high: 0.1 }, seed: 3, walls: {
    front: { ...ROCKY, holes: front, blocks: [...jambStones(front, { long: [0.5, 0.26], high: 0.4, over: 0.34, keep: [0, L] })] },
    left: { look: LIMED, holes: [inner(-5.95, -5.2, 15.55, 16.5), inner(-2.7, -1.9, 15.4, 16.48), inner(-2.65, -1.9, 13.55, 14.48), oakLight(-6.08, -5.0, DECK + 0.1, 14.6, [0.5], { deep: 0.2, style: { split: [0.5], grid: [1, 1] } })] },
    right: ROCKY } });
  const plain = { look: BUFF }; wallRear(m, f, { u0: 0, u1: W0, o: D, y0: FOOT, top: [[0, 16.84], [W0, 16.84]], ...plain }); wallRear(m, f, { u0: W1, u1: L, o: D, y0: FOOT, top: [[W1, 16.84], [L, 16.84]], ...plain });
  // the wing behind
  gabledCross(m, f, { ...roof, way: -1, mid: MID, half: (W1 - W0) / 2, from: -3.1, to: END, top: 18.48, eave: [2.47, 17.1], over: 0.07, fascia: WHITE, barge: { look: WHITE, high: 0.17 }, seed: 13, walls: {
    low: { ...plain, holes: [thin(-10.3, -9.42, 15.65, 16.75), thin(-8.9, -8.02, 15.65, 16.75), oakLight(-10.35, -7.85, DECK + 0.1, 14.64, [0.29, 0.58, 0.9], { deep: 0.1, style: { split: [0.29, 0.58, 0.9], vent: [0.42, 0.42, 0, 0] } })] },
    high: { ...plain, holes: [thin(-10.2, -9.35, 15.65, 16.75), thin(-10.2, -9.35, 13.75, 14.85)] },
    end: { ...plain, holes: [inner(3.8, 4.85, 15.6, 16.95), inner(1.5, 2.35, 13.55, 14.55)] } } });
  const { g, s } = outward(f, W0, -1), at = (a, b) => [Math.min(s * a, s * b), Math.max(s * a, s * b)];
  // the stacks
  laidStack(m, f, { u0: -0.01, u1: 0.62, o0: O - 0.35, o1: O + 0.32, y0: 18.1, y1: 19.0 }, (k) => (k === 'left' ? { look: LIMED } : { look: LIMED }), { look: CEMENT, high: 0.06, over: 0.06 }, [], CLAY, 31); m.box(f, 0, 0.62, O - 0.34, O + 0.31, 19.0, 19.34, CEMENT, { back: true });
  const gold = { look: of('concrete', 0x9b8350), stone: { ...ROCKY.stone, tones: hexes([0xa98a45, 0x8f8267, 0xb08c3a, 0x857a66]), look: of('concrete', 0x9b8350), high: [0.3, 0.42], long: [0.35, 0.65] }, hewn: { tones: hexes([0xa98a45, 0x8f8267, 0xb08c3a, 0x857a66]), mortar: CEMENT, high: [0.3, 0.42], long: [1.2, 2], slips: 0, joint: 0.01, moss: 0.3, pale: 0.3, cell: 0.1 } };
  laidStack(m, f, { u0: 8.02, u1: 8.6, o0: O - 0.33, o1: O + 0.33, y0: 18.2, y1: 18.96 }, gold, { look: of('concrete', 0x93804f), high: 0.07, over: 0.05 }, [], CLAY, 35); laidStack(m, f, { u0: 7.99, u1: 8.62, o0: O - 0.35, o1: O + 0.35, y0: 19.02, y1: 19.28 }, gold, { look: of('concrete', 0x9a8858), high: 0.03, over: 0.02 }, [], CLAY, 37);
  laidStack(m, f, { u0: 3.1, u1: 3.68, o0: END, o1: END + 0.56, y0: 17.9, y1: 19.08 }, { look: of('render', 0xe4dfd2) }, { look: of('render', 0xcac5b8), high: 0.045, over: 0.05 }, [], CLAY, 39);
  if (fine) { for (const [u, y] of [[0.3, 19.33], [8.3, 19.3], [3.39, 19.12]]) turnedPot(m, f, u, u === 3.39 ? END + 0.28 : O, [[0.14, y], [0.12, y + 0.17], [0.15, y + 0.18], [0.15, y + 0.25], [0.1, y + 0.25], [0.09, y + 0.1]], CLAY); m.box(f, 7.98, 8.64, O - 0.37, O + 0.37, 18.2, 18.72, of('concrete', 0x9aa0a2), { back: true }); }
  if (m.level > 0.5) { m.pipe(f, 0.22, 0, 12.7, 17.15, of('concrete', 0x3a3532)); }
  if (!fine) return;
  // the render steps in below a line round the wing, and again across its gable
  const back = f.back(0, 0); m.box(g, ...at(END, D), 0, 0.016, 14.63, 14.68, BUFF, { under: true }); m.box(back, -W1, -W0, -END, -END + 0.016, 14.63, 14.68, BUFF, { under: true }); m.box(back, -W1, -W0, -END, -END + 0.014, 16.98, 17.02, BUFF, { under: true });
  const end = outward(f, 0, -1), A = [-6.99, 16.9], B = [O, TOP - 0.03], [a, b] = end.s > 0 ? [A, B] : [[-B[0], B[1]], [-A[0], A[1]]]; vergeSlates(m, end.g, a, b, 5, { deep: 0.2 }); // the long back verge is hung with slates
  m.pipe(g, s * -7.03, 0, DECK, 17.0, BLACK);
  ovalLamp(m, f, 3.95, 14.75); ovalLamp(m, end.g, end.s * -5.5, 14.78); ovalLamp(m, g, s * -8.2, 14.78); nameplate(m, f, 5.35, 5.87, 14.29, 14.43, [['townshill', 14.332, 0.42]], 0.056);
  block(m, f, 3.48, 3.62, 0, 0.12, 17.0, 17.14, BLACK); block(m, f, 8.3, 8.75, 0, 0.04, 16.7, 16.74, of('concrete', 0x5b3a28)); block(m, f, 4.05, 5.18, 0, 0.3, 12.55, 12.78, of('concrete', 0x8e8176), { back: true, c: 0.02 });
  const e = (o) => end.s * o; block(m, end.g, e(-0.9) - 0.05, e(-0.9) + 0.05, 0, 0.1, 14.78, 14.9, gloss(0x8b9092, 'grey')); block(m, end.g, Math.min(e(-6.15), e(-4.93)), Math.max(e(-6.15), e(-4.93)), 0, 0.14, DECK, DECK + 0.1, SLATY, { c: 0.01 });
  if (near) { m.mesh.bar(end.g.at(e(-0.5), 0, 16.83), end.g.at(e(-0.5), 0.22, 16.83), 0.012, BLACK, 6); for (const d of [0.1, 0.2]) m.mesh.bar(end.g.at(e(-0.5), d, 16.84), end.g.at(e(-0.5), d, 16.93), 0.025, WHITE, 8); }
}

const WALLSIDE = 1, FIELDSTONES = [0xb39a84, 0xa78d78, 0xbfab97, 0x9c8a7a, 0xc4b2a0, 0xa99c8c, 0xb58f78].map((h) => of('concrete', h)), SOIL = of('concrete', 0x5d4c3b), BOARDS = [0xb88a5c, 0xc49768, 0xad8054, 0xbe9062, 0xb48558];

function yard(m) {
  const f = new Frame(...TOWNSHILL), near = m.level > 2, fine = m.level > 1, { g, s } = outward(f, 0, -1);
  // the dry wall that holds the terrace, a bed behind it, and the other one that holds the lawn behind the wing
  const wall = (line, side, seed, y0, y1) => dryWall(m, f, line.map(([u, o], i) => [u, o, y0, y1 + 0.05 * Math.sin(i * 2.1 + seed)]), side, seed, 0.36, { looks: FIELDSTONES, round: true });
  wall([[-12.2, -5.0], [-9.5, -6.4], [-7.0, -7.6], [-3.4, -7.75]], WALLSIDE, 3, 11.9, 12.88); wall([[-3.35, -7.7], [-3.3, -10.0], [-3.15, -11.9], [-2.6, -12.8], [-1.5, -13.2]], -WALLSIDE, 5, 11.9, 12.95); wall([[-1.5, -13.2], [1.6, -12.9], [3.7, -13.4], [5.2, -13.9]], -WALLSIDE, 7, 12.0, 12.85); wall([[8.35, -14.6], [7.95, -12.5], [8.2, -10.8], [9.6, -9.2]], WALLSIDE, 9, 12.2, 13.55);
  for (const p of [[[-3.3, -7.7], [-1.62, -7.7], [-1.62, -10.9], [-3.2, -11.6]], [[-3.2, -11.6], [-1.62, -10.9], [0.9, -11.0], [0.9, -11.7], [-1.4, -13.1], [-2.6, -12.7]], [[0.9, -11.7], [5.0, -11.7], [5.0, -13.7], [3.7, -13.3], [1.6, -12.8], [-1.4, -13.1]]]) m.flat(f, p.map(([u, o]) => [u, o, 12.68]), [0, 0, 1], SOIL);
  deck(m, f, [[-1.6, -10.9], [0.96, -10.9], [0.96, -6.94], [0, -6.94], [0, -0.55], [-1.6, -0.55]], DECK, { tones: BOARDS, seed: 4 });
  // cabbage palms: one by the south-west corner, others on the lawn behind and up the bank
  const palm = (at, foot, fork, heads, more) => (fine ? forkedPalm(m, f, { at, foot, fork, heads, r: 0.1, kind: 'darkcrown', ...more }) : palmTree(m, f, { low: [...at, foot], fork: [...at, fork], r: 0.18, heads: heads.slice(0, m.level < 1 && (at[1] > 10 || at[0] > 24.9) ? 1 : 2) }));
  palm([-3.0, 1.68], 12.3, 15.4, [[-3.0, 1.2, 16.1, 2.38]], { r: 0.12 }); palm([0.75, 11.0], 14.4, 15.9, [[0.75, 11.0, 17.0, 1.7], [0.6, 11.2, 16.1, 1.5]]); palm([16.0, -13.4], 13.7, 16.2, [[16.1, -13.4, 16.9, 2.38]], { r: 0.13 });
  palm([12.3, -10.7], 13.6, 15.9, [[13.5, -10.7, 18.3, 1.82], [12.6, -10.5, 17.3, 1.68], [11.6, -10.9, 17.7, 1.68]]); palm([10.6, -9.6], 13.4, 16.2, [[9.7, -9.9, 18.6, 1.82], [10.9, -9.4, 17.9, 1.68], [9.9, -9.2, 17.0, 1.54]]); palm([-3.6, 8.3], 13.6, 16.8, [[-2.5, 8.0, 18.1, 1.82], [-3.6, 8.2, 18.2, 1.82], [-4.5, 8.3, 18.0, 1.82]]); palm([13.6, -4.5], 13.6, 16.0, [[13.2, -4.5, 17.8, 1.82], [14.4, -4.6, 18.6, 1.82], [13.9, -4.2, 17.2, 1.54]]);
  palm([24.5, -14.4], 14.6, 17.3, [[24.5, -14.4, 18.5, 2.1]], { r: 0.15 }); palm([25, -17.6], 14.6, 17.2, [[24.6, -17.6, 18.7, 1.7], [25.6, -17.3, 18.9, 1.7]]); palm([24, -18.9], 14.6, 19.0, [[24, -18.8, 20.2, 1.9]]); palm([25.5, -12.4], 14.8, 17.5, [[25.4, -12.3, 19.0, 1.8]]);
  boughTree(m, f, { at: [0.55, 8.9], foot: 13.8, fork: 15.4, heads: [[0.3, 8.9, 18.1, 0.5], [0.9, 8.7, 18.3, 0.45], [1.3, 8.9, 17.8, 0.42], [0.1, 9.0, 17.3, 0.5], [0.8, 9.0, 17.3, 0.5], [1.5, 8.8, 17.1, 0.36], [0.3, 8.8, 16.5, 0.5], [0.95, 8.9, 16.6, 0.45], [0.5, 9.0, 15.9, 0.42], [-0.2, 8.9, 16.9, 0.5], [-0.3, 8.8, 17.8, 0.5]] });
  { const k = outward(f, 20, -1); barGate(m, k.g, Math.min(k.s * -14.4, k.s * -13.1), Math.max(k.s * -14.4, k.s * -13.1), 0, 14.4, { high: 0.75 }); paleFence(m, f, [24, -11.6], [24, -7.6], 14.6, 1.3, 30, 5); }
  growBig(m, 'townshill');
  // chairs, a table under its parasol, two steamers by the corner
  const T = outward(f, -0.35, -1), a = Math.min(T.s * -9.1, T.s * -10.6), b = Math.max(T.s * -9.1, T.s * -10.6); if (fine) teakSet(m, T.g, a, b, 0.02, 0.98, DECK, { side: 2, hex: 0x8d7a68 }); sunshade(m, f, -0.85, -9.85, DECK, { top: 2.4, r: 1.5, turn: 0.35 });
  if (!fine) return; for (const [u, o] of [[-0.95, -2.3], [-0.95, -3.35]]) steamer(m, f, u, o, DECK, -0.6); kettleGrill(m, f, -1.3, -4.3, DECK); m.box(g, Math.min(s * -5.95, s * -5.1), Math.max(s * -5.95, s * -5.1), 0.2, 0.7, DECK, DECK + 0.012, of('render', 0x3a3a3c));
  adirondack(m, f, 14.6, -11.9, 13.78, 2.3); adirondack(m, f, 14.2, -11.1, 13.76, 2.5);
  // what grows in the bed, and boulders at the house's corner
  set(m, f, [['daisybush', 2.2, -12.3, 12.68, 1.0, 1], ['mirrorbush', -2.3, -8.3, 12.68, 0.55, 2], ['greenaeonium', -2.1, -9.1, 12.68, 0.6, 3], ['latehydrangea', -2.35, -10.1, 12.68, 0.8, 4], ['mirrorbush', -2.5, -11.0, 12.68, 0.6, 5], ['leafy', -1.6, -11.7, 12.68, 0.65, 6], ['heathery', -0.6, -12.2, 12.68, 0.55, 7], ['mirrorbush', 0.5, -12.0, 12.68, 0.5, 8], ['featherbush', 3.3, -12.6, 12.68, 0.6, 9], ['leafy', 4.3, -12.7, 12.68, 0.55, 10], ['straps', -2.0, -7.6, 12.6, 0.55, 11], ['mirrorbush', -2.5, -6.6, 12.35, 0.7, 12], ['pelargonium', -2.1, -5.6, 12.35, 0.5, 13], ['leafy', -2.6, -4.7, 12.35, 0.7, 14], ['featherbush', -3.3, -5.9, 12.35, 0.9, 15], ['mirrorbush', -3.5, -3.4, 12.35, 0.9, 16], ['leafy', -2.5, -2.6, 12.35, 0.7, 17]].filter((r, i) => near || i % 2 === 0));
  for (const [u, o, r, i] of [[-0.35, 0.3, 0.24, 1], [-0.75, 0.55, 0.19, 2], [-0.2, 0.75, 0.17, 3]]) block(m, f, u - r, u + r, o - r, o + r, 12.3, 12.55 + r * 0.7, FIELDSTONES[i], { back: true, c: 0.07 });
  // the two wires that cross over the front
  if (near) for (const d of [0, 0.28]) slackWire(f.at(-9, 4.5, 18.6 + d), f.at(26, 4.5, 23.2 + d), 0.5, 0.011);
}

export const TOWNSHILL_HOUSE = { 232609985: built(house, yard) };

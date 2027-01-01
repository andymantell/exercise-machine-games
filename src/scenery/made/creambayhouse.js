// The big old house with two bays among the trees above Old Town, St Mary's (OpenStreetMap 233164336): grey roughcast, a hipped roof of slates gone gold along its hips, two storeys of white glass in each square bay, a white dormer with a round head between them, a stack at either end.
// P1178 looks at its west front over the field from 130 m away, P128 at the top of its roof from across the bay; the roof's planes come from the laser survey, and both photographs and the survey agree that the walls stand 0.3 to 0.6 m south and east of the map's line.
// Seen by the survey alone: the one-storey wing to the north, the flat-roofed part to the east, the dormer at the back (made like the one in front). No photograph shows the walls to the north, east and south, so they have no windows or doors here. Judged: the ground floor's sills, which stand behind shrubs; whether the grey wall is roughcast or stone.
// u runs along the south wall from the west, o out of it (south); heights are above mean sea level.
import { Frame } from '../parts.js';
import { built, gloss, of } from '../kit/basics.js';
import { gabledBlock, laidWall } from '../kit/walls.js';
import { archedDormer, hippedRoof } from '../kit/roofs.js';
import { storeyedBay } from '../kit/windows.js';
import { laidStack } from '../kit/chimneys.js';
import { lichen } from '../recipes.js';

const F = new Frame(1503.5, -453.6, 0.9754, -0.2203), W = F.across(0, 0, -1), E = F.across(0, 0, 1), FOOT = 8.9, [U0, U1, O0, O1] = [0.2, 12.95, -10.4, 0.6], EAVE = 16.43, TOP = 20.15, OVER = 0.25;
const GREY = of('render', 0x8d8c90), WALL = { look: GREY, stain: { marks: [0x7b7977, 0x9a9796, 0x716e6b], much: 0.5, cell: 0.1, dash: 0.014 } }, WHITE = gloss(0xeff0ee), EAVES = gloss(0xc9cacb), GOLD = of('concrete', 0xa08860), LEAD = of('render', 0x8f9294);
const SLATES = { slate: [0x6b6665, 0x605d5e, 0x75706e, 0x68625f], growth: [0x91733f, 0xa27d45, 0x80704a, 0x987446], wide: 0.3, gauge: 0.22, soffit: EAVES, fascia: EAVES, bed: of('slate', 0x4a4745) };
const flat = (a, b, y) => [[a, y], [b, y]], plain = (m, g, u0, u1, o, y0, top, seed) => laidWall(m, g, { u0, u1, o, y0, top }, WALL, 1, seed);

function house(m) {
  plain(m, W, O0, O1, -U0, FOOT, flat(O0, O1, EAVE), 1); plain(m, E, -O1, -O0, U1, FOOT, flat(-O1, -O0, EAVE), 2); plain(m, F, U0, U1, O1, FOOT, flat(U0, U1, EAVE), 3); plain(m, F.back(0, 0), -U1, -U0, -O0, FOOT, flat(-U1, -U0, EAVE), 4);
  hippedRoof(m, F, { u0: U0, u1: U1, o0: O1, o1: O0, R: [[5.05, -4.9], [8.2, -4.9]], top: TOP, eave: EAVE, over: OVER, ...SLATES, hips: GOLD, grown: lichen({ ridge: 0.5, all: 0.13, left: 0.5, right: 0.5, seed: 3 }), seed: 2 });
  const slope = (o) => TOP + ((-o - 5.05) * (TOP - EAVE)) / (5.05 - U0), rear = (o) => TOP - ((o - 8.2) * (TOP - EAVE)) / (U1 - 8.2), win = { half: 0.64, y0: 17.17, y1: 18.6, grid: [1, 2] };
  archedDormer(m, W, { mid: -5.15, half: 0.92, face: -0.85, slope, foot: 16.95, spring: 18.5, top: 19.15, win, clad: WHITE, lead: LEAD, seed: 3 }); archedDormer(m, E, { mid: 4.95, half: 0.92, face: 12.05, slope: rear, foot: 16.95, spring: 18.4, top: 19.05, win, clad: WHITE, lead: LEAD, seed: 9 });
}

const BAYS = [[-9.3, -6.1], [-4.1, -1.0]], OUT = 0.75;
function bays(m) {
  BAYS.forEach(([a, b], i) => {
    storeyedBay(m, W, { u0: a, u1: b, out: OUT, foot: FOOT, head: EAVE, storeys: [[10.85, 12.22], [13.6, 15.74]], lights: [1, 1.5, 1.05], wall: GREY, paint: WHITE, lay: (g, w, k, n) => laidWall(m, g, w, n === 'head' ? { look: EAVES } : WALL, 1, 11 + i * 20 + k * 5 + n), seed: 5 + i * 31 });
    const mid = (a + b) / 2, h = (b - a) / 2, fall = (EAVE - TOP) / (U0 - 5.05), top = EAVE + h * fall; hippedRoof(m, W, { u0: a, u1: b, o0: OUT, o1: -U0 - 0.05, R: [[mid, OUT - h], [mid, -U0 - h - 0.1]], top, eave: EAVE, over: OVER, ...SLATES, sides: ['front', 'left', 'right'], hips: (side, k) => (side === 'front' || side === 'ridge' ? GOLD : null), grown: lichen({ ridge: 0.5, all: 0.15, left: 0.6, right: 0.6, seed: 8 + i }), seed: 12 + i * 9 });
  });
}

const BRICK = { look: of('render', 0x74594b), stain: { marks: [0x60483d, 0x84695a, 0x574439], much: 0.6, cell: 0.07 } }, PALE = { look: of('render', 0xb09a90), stain: { marks: [0x9a8378, 0xbfaba1, 0x8b7a70], much: 0.5, cell: 0.09 } }, BUFF = of('concrete', 0xcbb997), POT = of('concrete', 0xd6c7a2);
function stacks(m) { // the north one of brown brick with buff pots, the south one paler (P128)
  laidStack(m, F, { u0: 3.5, u1: 4.5, o0: O0 - 0.15, o1: O0 + 0.55, y0: 16.2, y1: 19.15 }, BRICK, { look: BUFF, high: 0.14, over: 0.07 }, [[3.77, O0 + 0.2, 'tall'], [4.23, O0 + 0.2, 'tall']], POT, 5);
  laidStack(m, F, { u0: 4.0, u1: 5.0, o0: O1 - 0.6, o1: O1 + 0.05, y0: 16.2, y1: 19.75 }, PALE, { look: BUFF, high: 0.12, over: 0.07 }, [[4.27, O1 - 0.27, 'red'], [4.73, O1 - 0.27, 'red']], POT, 7);
}

function wings(m) { // as the survey has them
  gabledBlock(m, W, { u0: -18.0, u1: O0, ridge: [-4.2, 13.83], front: { o: -1.3, eave: [-1.1, 11.5] }, back: { o: -6.7, eave: [-6.8, 11.88] }, foot: FOOT, over: [0.1, 0], cover: of('slate', 0x68635f), slates: { slate: SLATES.slate, growth: SLATES.growth, grown: lichen({ ridge: 0.5, all: 0.2, seed: 6 }), wide: 0.3, gauge: 0.22 }, crest: GOLD, seed: 7, walls: { front: WALL, back: WALL, left: WALL, right: { ...WALL, none: true } } });
  const lid = (u0, u1, o0, o1, top) => { plain(m, E, -o1, -o0, u1, FOOT, flat(-o1, -o0, top), 31); plain(m, F, u0, u1, o1, FOOT, flat(u0, u1, top), 32); plain(m, F.back(0, 0), -u1, -u0, -o0, FOOT, flat(-u1, -u0, top), 33); m.box(F, u0, u1 + 0.1, o0 - 0.1, o1 + 0.1, top - 0.16, top + 0.04, { ...EAVES, whole: true }, { under: true, back: true }); m.flat(F, [[u0, o0, top + 0.06], [u1, o0, top + 0.06], [u1, o1, top + 0.06], [u0, o1, top + 0.06]], [0, 0, 1], of('concrete', 0x7d7d7b)); };
  lid(6.5, 8.3, -18.0, O0, 12.1); lid(U1, 15.1, -9.2, -0.6, 15.72);
}

export const CREAM_BAY_HOUSE = { 233164336: built(house, bays, stacks, wings) };

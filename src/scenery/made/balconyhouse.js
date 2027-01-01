// The house with the long balcony beside the Garrison's road, St Mary's, next above Trinity Cottages (OpenStreetMap 233004447): one storey over a garden store, a low roof of dark tiles with a deep verge, glass from end to end behind a white rail, and its garden wall with board gates on the road.
// P1697 (2018) shows its front and east end from the road; its camera was solved with the laser survey, which gives the roof. The photograph is small (640 points wide) and stands 20 m off.
// Judged: the west half of the front, hidden by trees and taken to go on as the seen half does; the back and its windows; what is under the balcony, a dark space in the photograph; how the terrace's east side runs back.
// u runs along the front from west to east, o out towards the cottages; heights are above mean sea level.
import { cannon } from '../cannon.js';
import { ridge } from '../kit.js';
import { Frame } from '../parts.js';
import { built, gloss, hexes, of } from '../kit/basics.js';
import { coursedStack } from '../kit/chimneys.js';
import { whiteChair } from '../kit/furniture.js';
import { flags, flatRing, torSlab } from '../kit/ground.js';
import { uprightBars } from '../kit/metal.js';
import { forkedPalm, grow, plumedPalm } from '../kit/planting.js';
import { bargeBoard, tileSlope } from '../kit/roofs.js';
import { evenWindows, GREY_RUBBLE, granitePier, wallFlank, wallRear } from '../kit/walls.js';
import { plankDoors } from '../kit/windows.js';
import { beddedWall } from '../kit/yardwalls.js';
import { fitted } from '../hewn.js';
import { granite } from '../recipes.js';

const B = new Frame(83.0, -394.96, 0.9876, -0.1572), MAP = new Frame(0, 0, 1, 0); // MAP: u is the map's x, o its z
const L = 0.5, R = 11.55, EAST = 10.98, WEST = 0.9, RIDGE = [-5.31, 26.28], EAVE = [-1.36, 24.59], REAR = [-9.32, 24.51], FRONT = -2.2, BACK = -8.75, FLOOR = 22, EDGE = 0.42, FOOT = 18;
const WALL = of('render', 0x8b7f72), WHITE = gloss(0xf0f0ec), FRAME = gloss(0x2c2622, 'brown'), PANEL = of('render', 0xa09a90), FASCIA = gloss(0xc9cbc8), DECK = of('boards', 0x8d877c), DARK = of('concrete', 0x3a3733), TILES = { far: 0x4e4a46, tones: [0x4f4b47, 0x47433f, 0x59544e, 0x524d46], wide: 0.3, gauge: 0.34 };
const TAN = { ...GREY_RUBBLE, tones: hexes([0x75695d, 0x695d52, 0x837667, 0x5f564d, 0x887a66]), mortar: of('concrete', 0x685d50), look: of('rubble', 0x706459), high: [0.1, 0.2], long: [0.15, 0.4] };
const fall = (RIDGE[1] - EAVE[1]) / (EAVE[0] - RIDGE[0]), under = (o) => (o > RIDGE[0] ? RIDGE[1] - fall * (o - RIDGE[0]) : RIDGE[1] - ((RIDGE[1] - REAR[1]) * (RIDGE[0] - o)) / (RIDGE[0] - REAR[0])) - 0.12;

function house(m) {
  const near = m.level > 2, fine = m.level > 1, some = m.level > 0.5, bays = [1.2, 2.15, 3.1, 4.05, 5.0, 6.0, 7.0, 7.98, 8.93, 10.62], head = 24.06;
  const low = bays.slice(1).map((b, i) => ({ u0: bays[i] + (i === 8 ? 0.1 : 0.05), u1: b - 0.05, y0: FLOOR + 0.06, y1: head, style: { split: i === 8 ? [0.5] : [] }, look: FRAME, paint: FRAME, frame: 0.05, deep: 0.05, sill: false })), strip = bays.slice(1).map((b, i) => ({ u0: bays[i] + 0.05, u1: b - 0.05, y0: head + 0.08, y1: 24.56, style: null, deep: 0.05, sill: false }));
  // the front: dark posts with glass between them down to the floor, a pale board over each light, and a plain piece of wall at the east end
  m.wall(B, { u0: 1.15, u1: 10.66, o: FRONT, y0: FLOOR - 0.15, top: [[1.15, under(FRONT)], [10.66, under(FRONT)]], look: FRAME, holes: [...low, ...strip] }); for (const s of strip) m.flat(B, [[s.u0, FRONT - 0.05, s.y0], [s.u1, FRONT - 0.05, s.y0], [s.u1, FRONT - 0.05, s.y1], [s.u0, FRONT - 0.05, s.y1]], [0, 1, 0], PANEL);
  for (const [a, b] of [[WEST, 1.15], [10.66, EAST]]) m.wall(B, { u0: a, u1: b, o: FRONT, y0: FLOOR - 0.15, top: [[a, under(FRONT)], [b, under(FRONT)]], look: WALL }); m.wall(B, { u0: WEST, u1: EAST, o: FRONT, y0: FOOT, top: [[WEST, FLOOR], [EAST, FLOOR]], look: DARK });
  const ends = [[BACK, under(BACK)], [RIDGE[0], under(RIDGE[0])], [FRONT, under(FRONT)]]; wallFlank(m, B, EAST, 1, { o0: BACK, o1: FRONT, y0: FOOT, top: ends, look: WALL }); wallFlank(m, B, WEST, -1, { o0: BACK, o1: FRONT, y0: FOOT, top: ends, look: WALL });
  wallRear(m, B, { u0: WEST, u1: EAST, o: BACK, y0: FOOT, top: [[WEST, under(BACK)], [EAST, under(BACK)]], look: WALL, holes: some ? evenWindows(EAST - WEST, 22.9, 1.05, [0], 2, 3.2).map((h) => ({ ...h, u0: h.u0 + WEST, u1: h.u1 + WEST, paint: WHITE })) : [] });
  for (const [foot, seed] of [[EAVE, 3], [REAR, 8]]) { const way = Math.sign(foot[0] - RIDGE[0]), f = way > 0 ? B : B.back(0, 0), s = way; tileSlope(m, f, { left: () => (s > 0 ? L : -R), right: () => (s > 0 ? R : -L), top: [s * RIDGE[0], RIDGE[1]], foot: [s * foot[0], foot[1]], kind: TILES, seed }); // its slopes, and the boards under them as far as they stand out
    m.flat(B, [[L, RIDGE[0], RIDGE[1] - 0.1], [R, RIDGE[0], RIDGE[1] - 0.1], [R, foot[0], foot[1] - 0.1], [L, foot[0], foot[1] - 0.1]], [0, -way * fall, -1], of('boards', 0x4a443d)); bargeBoard(m, B, [L, foot[0], foot[1]], [R, foot[0], foot[1]], [0, way, 0], FASCIA, 0.2); for (const [u, w] of [[R, 1], [L, -1]]) bargeBoard(m, B, [u + 0.01 * w, ...RIDGE], [u + 0.01 * w, ...foot], [w, 0, 0], FASCIA, 0.2); }
  ridge(m, B, L, R, RIDGE[0], RIDGE[1] + 0.06, fall, of('concrete', 0x8d867a));
  coursedStack(m, B, 7.7, 8.5, -6.5, -5.85, 25.6, 27.28, [[8.1, -6.18]], { how: TAN, band: 27.12, high: 0.24, seed: 5 });
}

// The balcony on its posts, and the terrace it runs on to at the east end, held by a wall, with a stone pillar at the corner.
function balcony(m) {
  const near = m.level > 2, fine = m.level > 1, some = m.level > 0.5, a = 1.0, b = 12.65, e = 14.62, IN = -2.2;
  m.flat(B, [[a, IN, FLOOR], [e, IN, FLOOR], [e, EDGE, FLOOR], [a, EDGE, FLOOR]], [0, 0, 1], DECK); m.flat(B, [[a, IN, FLOOR - 0.2], [b, IN, FLOOR - 0.2], [b, EDGE, FLOOR - 0.2], [a, EDGE, FLOOR - 0.2]], [0, 0, -1], DARK); m.box(B, a, b, EDGE - 0.06, EDGE, FLOOR - 0.26, FLOOR + 0.01, FASCIA, { under: true, back: true }); m.box(B, a - 0.05, a, IN, EDGE, FLOOR - 0.26, FLOOR + 0.01, FASCIA, { under: true, back: true });
  if (some) for (const u of [1.3, 4.1, 6.9, 9.7, 12.4]) m.box(B, u - 0.06, u + 0.06, EDGE - 0.34, EDGE - 0.22, FOOT, FLOOR - 0.2, DARK, { back: true });
  m.box(B, b, e, EDGE - 0.24, EDGE, 17.8, FLOOR, WALL); m.wall(B.across(b, 0, -1), { u0: IN, u1: EDGE, y0: 17.8, top: [[IN, FLOOR], [EDGE, FLOOR]], look: DARK }); m.wall(B.across(e, 0, 1), { u0: -EDGE, u1: -IN, y0: 17.8, top: [[-EDGE, FLOOR], [-IN, FLOOR]], look: WALL }); m.wall(B.back(0, 0), { u0: -e, u1: -EAST, o: -IN, y0: 17.8, top: [[-e, FLOOR], [-EAST, FLOOR]], look: WALL });
  const CAP = of('render', 0xeeede8); m.box(B, b, e, EDGE - 0.16, EDGE, FLOOR, FLOOR + 0.46, CAP, { back: true }); m.box(B, e - 0.16, e, IN, EDGE, FLOOR, FLOOR + 0.46, CAP, { back: true });
  uprightBars(m, B, [[a, IN], [a, EDGE - 0.05], [b, EDGE - 0.05]], FLOOR, { high: 1.0, gap: 0.13, look: WHITE }); uprightBars(m, B, [[b, EDGE - 0.08], [e - 0.08, EDGE - 0.08], [e - 0.08, IN], [EAST, IN]], FLOOR + 0.42, { high: 0.58, gap: 0.13, look: WHITE });
  granitePier(m, B, 14.64, 15.42, -0.1, 0.56, 18, 23.34, 4, TAN); m.box(B, 14.6, 15.46, -0.14, 0.6, 23.34, 23.42, of('slate', 0x5d5953), { under: true, back: true });
  if (fine) for (const [u, t] of [[9.2, 0.3], [10.15, -0.25]]) whiteChair(m, B, u, -0.9, FLOOR, t, gloss(0xa4473a, 'red'));
}

const ROADSIDE = { look: of('rubble', 0x8d8172), hewn: { tones: hexes([0x85796a, 0x756a5d, 0x94866f, 0x6c6358, 0x9c8e7a, 0x80705b]), mortar: of('concrete', 0x6b6153), lay: fitted, size: [0.4, 0.27], big: 0.25, small: 0.35, joint: 0.035, pale: 0.2, cell: 0.13 } };
// The boulders at the foot of the rock garden, [x, z, half as wide, foot, top] as P1697 has them, and the shapes they are turned out of.
const ROCKS = [[106.35, -379.35, 0.36, 17.75, 18.2], [105.95, -380.05, 0.3, 17.9, 18.33], [105.7, -380.95, 0.37, 18.1, 18.78], [105.2, -382.9, 0.28, 18.4, 18.72], [104.85, -383.9, 0.33, 18.55, 18.9], [104.3, -385.6, 0.4, 18.7, 19.1], [103.95, -386.9, 0.36, 18.8, 19.25], [103.5, -388.3, 0.5, 18.9, 19.5], [103.0, -389.6, 0.55, 19.0, 19.65]];
const ROUGH = [[[-1, 0], [-0.95, 0.55], [-0.55, 0.9], [0.1, 1], [0.7, 0.82], [1, 0.4], [0.95, 0]], [[-0.9, 0], [-1, 0.45], [-0.7, 1], [0.05, 0.9], [0.5, 0.72], [1, 0.6], [1, 0]], [[-0.85, 0], [-0.8, 0.6], [-0.35, 0.96], [0.3, 1], [0.85, 0.75], [1, 0.3], [0.9, 0]]];
// The garden wall on the road, with a pair of close-boarded gates between two piers of it, and what stands inside.
function garden(m) {
  const fine = m.level > 1, gate = new Frame(98.33, -381.77, 1.85, -0.75), l = Math.hypot(1.85, 0.75);
  beddedWall(m, MAP, [[90.5, -381.3, 20.3], [94, -381.7, 20.1], [97.0, -381.75, 20.0], [98.25, -381.95, 20.12]], { foot: 18.1, wide: 0.5, face: ROADSIDE, seed: 3 }); beddedWall(m, MAP, [[100.16, -382.68, 20.22], [100.85, -383.1, 20.25], [100.72, -384.9, 20.35], [100.05, -389.5, 20.55], [99.1, -395.4, 20.75], [98.2, -400, 20.95]], { foot: 18.1, wide: 0.5, face: ROADSIDE, seed: 7 });
  plankDoors(m, gate, { u0: 0.02, u1: l - 0.02, y0: 18.47, y1: 19.88, o: 0, deep: 0.3, leaves: [l / 2], wide: 0.1, tones: [0x8f5526, 0x824b21, 0x9a602c, 0x895125, 0x9f6a35], seed: 4 }); m.wall(gate.back(0, 0), { u0: -l, u1: 0, o: 0.33, y0: 18.3, top: [[-l, 19.87], [0, 19.87]], look: of('boards', 0x8a5526) });
  plumedPalm(m, B, 13.7, -3.1, 19.8, [[0, 0, 26.6, 1.9], [0.9, 0.2, 26.0, 1.7], [-0.9, -0.1, 26.2, 1.7], [0.3, 0.7, 25.4, 1.7], [-0.5, 0.7, 25.1, 1.6], [1.3, -0.5, 25.1, 1.6], [0.2, -0.9, 25.7, 1.7], [-0.9, 0.3, 24.6, 1.5], [0.8, 0.6, 24.6, 1.5]], [[-1.1, 0.4, 26.5, 0.75], [0.2, 0.7, 25.9, 0.7], [0.8, 0.5, 26.3, 0.75], [-0.4, 0.9, 25.7, 0.65], [1.5, 0.3, 25.5, 0.6], [0.5, 1.0, 25.0, 0.6], [-0.2, 0.3, 26.8, 0.7]], 0.45, { thick: 0.2 });
  // the rock garden across the road: weathered boulders along its foot, below the battery's wall
  if (fine) ROCKS.forEach(([x, z, w, foot, top], i) => torSlab(m, new Frame(x, z, 1, 0), ROUGH[i % ROUGH.length].map(([u, y]) => [u * w, foot - 0.25 + y * (top - foot + 0.25)]), { o0: w * 0.75, o1: -w * 0.8, lean: 0.25, round: 0.55, rough: 0.1, tones: [0x8d8377, 0x9a8f83, 0x7c7268], n: i + 2 }));
  if (fine) grow(m, 'balconyhouse');
}

const PARAPET = { ...GREY_RUBBLE, tones: hexes([0x9a9488, 0x8c867a, 0xa8a295, 0x817b70]), mortar: of('concrete', 0x6f695e), look: of('squared', 0x989285), high: [0.24, 0.26], long: [0.7, 1.5], split: 0, swell: 0 }, TURF = of('render', 0x66723a);
// Across the road, on the battery over the cottages (P232): a ship's gun on its truck carriage, on a pad of worn flags, and two cabbage palms standing in long grass before the parapet.
function battery(m) {
  flags(m, MAP, [[112.35, -383.9], [115.15, -383.1], [115.4, -386.0], [113.9, -386.35], [112.4, -386.1]], 20.38, 5, [0xa39c8e, 0x958e80, 0xb0a99b, 0x8a8376].map((h) => of('concrete', h))); cannon(m, MAP, 114.735, -384.655, 20.39, { turn: -0.31, up: -0.018, size: 0.94, high: 0.85, iron: true, woods: [0x6a625b, 0x776e65, 0x6a6058] });
  // the parapet's inner face, great squared blocks over smaller stone, and the lawn level up to it
  const P = new Frame(117.1, -382.68, -1, 0); granite(m, P, { u0: 0, u1: 9.3, y0: 20.0, top: [[0, 20.46], [9.3, 20.46]] }, 'coursed', { ...PARAPET, high: [0.16, 0.26], long: [0.25, 0.7], seed: 3 }); granite(m, P, { u0: 0, u1: 9.3, o: 0.03, y0: 20.46, top: [[0, 20.95], [9.3, 20.98]] }, 'coursed', { ...PARAPET, seed: 7 }); m.box(P, 0, 9.3, -0.95, 0.05, 20.95, 21.05, of('concrete', 0x857f70), { back: true });
  flatRing(m, MAP, [[106.5, -382.68], [117.1, -382.68], [117.1, -384.5], [106.5, -384.5]], 20.3, TURF);
  forkedPalm(m, MAP, { at: [110.45, -384.45], foot: 20.3, fork: [110.56, -384.44, 21.9], r: 0.062, heads: [[110.6, -384.42, 22.5, 1.0]] }); forkedPalm(m, MAP, { at: [110.2, -384.95], foot: 20.3, fork: [110.14, -385.0, 21.75], r: 0.09, heads: [[110.34, -384.68, 23.5, 0.85], [110.0, -385.27, 23.25, 0.95], [110.25, -384.88, 22.65, 1.1], [110.02, -385.1, 22.35, 0.8]], plumes: [[110.05, -385.15, 22.2]], plume: 0.3 });
  if (m.level > 1) grow(m, 'balconybattery');
}

export const BALCONY_HOUSE = { 233004447: built(house, balcony, garden, battery) };

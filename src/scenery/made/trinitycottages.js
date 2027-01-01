// Trinity Cottages on the Garrison, St Mary's: two alike white pairs of two storeys that Trinity House built for its keepers' families, end to end behind a tarred yard, the north one (OpenStreetMap 233006736) and the south one (232913847), with the yard's garages,
// wall, gateposts and flagpole. P698 (2018) looks in at the gate, P232 (2026) over the Garrison wall from the battery above; both cameras were solved together with the laser survey (1.4 pixels).
// Judged: all of the backs, which no photograph shows, from the survey's heights and the map's outline (flat-roofed blocks behind the north pair, four gabled wings and two outshoots behind the south pair), and how far south the garages run: two doors of them are seen.
// Left out: parked cars, a small tractor, a dog, washing and toys.
// u runs along the fronts from the south end to the north, o out to the yard; heights are above mean sea level.
import { gutter, ridge } from '../kit.js';
import { Frame } from '../parts.js';
import { built, gloss, hexes, of, turnedAt, xz } from '../kit/basics.js';
import { blackStack } from '../kit/chimneys.js';
import { bareBracket, flagpole, slackWire, trinityArms, wallAerial } from '../kit/fittings.js';
import { adirondack, bookBox, picnicTable, tubChair } from '../kit/furniture.js';
import { lettering } from '../kit/lettering.js';
import { grow, hedgeOrBlock } from '../kit/planting.js';
import { lodgePorch } from '../kit/porches.js';
import { gableCopings, mouldedKneelers, slateSlope, solarPanels } from '../kit/roofs.js';
import { backBlock, backWing, evenWindows, wallRear } from '../kit/walls.js';
import { blankWindows, boxSash, paintedSills, sillsAt } from '../kit/windows.js';
import { boulderLine, roughcastPier, roundTopWall } from '../kit/yardwalls.js';
import { lichen } from '../recipes.js';

const NORTH = new Frame(82.772, -345.515, 0.1912, -0.9816), SOUTH = new Frame(76.146, -311.942, 0.192, -0.9814);
const L = 18.24, G = 18.35, EAVE = [0.13, 23.64], RIDGE = [-2.62, 25.67], REAR = [-5.37, 23.64], BACK = -5.24, FALL = (RIDGE[1] - EAVE[1]) / (EAVE[0] - RIDGE[0]), HEAD = RIDGE[1] + FALL * RIDGE[0] + 0.05, STACKFOOT = 25.3, TARRED = of('render', 0x3b3c3f);
const WHITE = of('render', 0xeeedea), COPE = of('concrete', 0xd6d2c6), TEAL = gloss(0x41a592, 'green'), DARKFOOT = gloss(0x2f4a40, 'green'), DOOR = gloss(0x2f9479, 'green'), GREYGREEN = gloss(0x64746a, 'grey'), BLACK = gloss(0x1c1d20, 'black'), RIDGES = of('concrete', 0x827f77), LAMP = gloss(0xf4f2ea), STEEL = gloss(0x3a3b3d, 'black');
const SLATES = { slate: [0x686665, 0x5f5d5d, 0x716e6c, 0x585757], growth: [0x93763f, 0xa07c35, 0x877a4f, 0xb0853a] }, NEWER = { slate: [0x6f7880, 0x667078, 0x778189, 0x5f6971], growth: [0x7f7c5c, 0x8a8460, 0x757862, 0x938a58] }, MOSSY = { slate: [0x4b4744, 0x413e3c, 0x55504c, 0x393735], growth: [0x5f6238, 0x6c6a3d, 0x565c38, 0x75693c] };
const DEEP = 0.17, UP = [[1.6, 2.45], [6.65, 7.5], [10.75, 11.6], [15.75, 16.65]].map(([a, b]) => boxSash(a, b, 22.25, 23.47, 3, { deep: DEEP })), LOW = [[6.6, 7.55], [15.75, 16.65]].map(([a, b]) => boxSash(a, b, 19.55, 21.1, 3, { deep: DEEP })), BLANK = [[4.2, 4.85], [13.45, 14.1]].map(([u0, u1]) => ({ u0, u1, y0: 22.25, y1: 23.47, style: null, sill: false, deep: 0.1 }));
// The top of a gable: up the slope to its stack's foot, level under that, and down; way: -1 where the wall's u runs inward.
const cut = (way, s) => { const y = (o) => RIDGE[1] + 0.05 - FALL * Math.abs(o - RIDGE[0]), P = [[s.o0, y(s.o0)], [s.o0, STACKFOOT], [s.o1, STACKFOOT], [s.o1, y(s.o1)]].filter(([, h], i) => i === 1 || i === 2 || h < STACKFOOT); return way > 0 ? P : P.map(([o, h]) => [-o, h]).reverse(); };
const PORCHES = [4.54, 13.81], HALF = 0.83, OUT = 1.53;

// One pair: its front, gables, roof, stacks and porches. doors: what hangs in each porch; stacks: as `blackStack` takes them; behind: how far up the rear slope the north gable's coping runs before a wing meets it.
function pair(m, f, { doors, stacks, slates, grown, behind = false, low = TEAL, sills = TEAL, porchSlates = [SLATES, MOSSY] }) {
  const near = m.level > 2, fine = m.level > 1, some = m.level > 0.5, N = f.across(L, 0, 1), S = f.across(0, 0, -1);
  m.wall(f, { u0: 0, u1: L, y0: G - 0.6, top: [[0, HEAD], [L, HEAD]], look: WHITE, holes: [...UP, ...LOW, ...BLANK] }); blankWindows(m, f, 0, BLANK, 0.1, WHITE); paintedSills(m, f, 0, [...UP, ...LOW], sills); paintedSills(m, f, 0, BLANK, WHITE, { more: 0.1, out: 0.06, high: 0.09 });
  for (const [a, b] of [[0, PORCHES[0] - HALF], [PORCHES[0] + HALF, PORCHES[1] - HALF], [PORCHES[1] + HALF, L]]) if (some) m.box(f, a, b, 0, 0.014, G - 0.3, 18.8, low);
  m.wall(N, { u0: 0, u1: -BACK, y0: G - 0.6, top: [[0, HEAD], ...cut(-1, stacks.at(-1)), [-BACK, HEAD]], look: WHITE }); m.wall(S, { u0: BACK, u1: 0, y0: G - 0.6, top: [[BACK, HEAD], ...cut(1, stacks[0]), [0, HEAD]], look: WHITE }); if (some) m.box(N, 0, -BACK, 0, 0.014, G - 0.3, 18.75, low);
  for (const [s, u0, u1] of [[stacks[0], 0.05, 0.8], [stacks.at(-1), L - 0.8, L - 0.05]]) m.box(f, u0, u1, s.o0 + 0.02, s.o1 - 0.02, 24.4, STACKFOOT + 0.02, TARRED, { back: true });
  wallRear(m, f, { u0: 0, u1: L, o: BACK, y0: G - 0.6, top: [[0, HEAD], [L, HEAD]], look: WHITE });
  const gold = (u, v) => Math.min(1, lichen({ ridge: 0.15, all: 0.04, left: 0.4, long: L, seed: 4 })(u, v) + (u > 7.4 && u < 10.4 ? 0.5 * Math.exp(-(((v - 0.9) / 1.1) ** 2)) : 0)) * grown, side = { left: () => 0.28, right: () => L - 0.28 };
  slateSlope(m, f, { ...side, top: RIDGE, foot: EAVE, kind: slates, gold, seed: 3, trough: false, lip: 0.1 }); slateSlope(m, f, { ...side, top: RIDGE, foot: REAR, kind: slates, gold: lichen({ ridge: 0.2, all: 0.05, seed: 5 }), seed: 5, trough: !behind, lip: 0.1 }); ridge(m, f, 0.3, L - 0.3, RIDGE[0], RIDGE[1] + 0.07, FALL, RIDGES);
  if (near) gutter(m, f, 0.1, L - 0.1, EAVE[0] - 0.04, EAVE[1] - 0.02, BLACK); if (some) m.box(f, 0.05, L - 0.05, 0, EAVE[0] - (near ? 0.05 : -0.04), EAVE[1] - 0.17, EAVE[1] - 0.02, BLACK, { under: true });
  const cope = { thick: 0.13, back: -0.34, front: 0.05, look: COPE, ends: false }; for (const [g, rear, s] of [[N, 1, stacks.at(-1)], [S, 0, stacks[0]]]) { const off = [s.o1 - RIDGE[0], RIDGE[0] - s.o0]; const e = rear && behind ? 2.2 : -RIDGE[0] - 0.12, a = -RIDGE[0] - 0.12, wide = rear ? [a, e] : [e, a], mid = rear ? -RIDGE[0] : RIDGE[0];
    gableCopings(m, g, { ...cope, mid, half: wide, eave: wide.map((v) => RIDGE[1] + 0.05 - FALL * v), top: RIDGE[1] + 0.05, off: rear ? off : [off[1], off[0]] }); mouldedKneelers(m, g, { mid, half: -RIDGE[0], y: 23.96, out: rear ? [0.36, 0.14] : [0.14, 0.36], high: 0.5, look: COPE, back: -0.34, front: 0.05, sides: rear ? (behind ? [-1] : [1, -1]) : (behind ? [1] : [1, -1]) }); }
  for (const [i, s] of stacks.entries()) blackStack(m, f, { top: 26.74, foot: i % 2 ? 24.6 : STACKFOOT, look: TARRED, ...s });
  for (const [i, u] of PORCHES.entries()) {
    lodgePorch(m, f, { u, half: HALF, out: OUT, foot: G - 0.15, eave: 20.82, top: 21.74, peak: 21.8, tip: 21.02, span: 1.06, wall: WHITE, cope: COPE, foots: low, plinth: 18.82, slates: porchSlates[i], seed: 7 + i, holes: [boxSash(u - 0.31, u + 0.31, 19.5, 20.58, 2, { deep: 0.1, style: { split: [], grid: [2, 4] } })], door: { way: 1, o0: 0.28, o1: 1.15, y0: 18.45, y1: 20.52, ...doors[i] } });
    const g = turnedAt(f, 0, OUT, 0); paintedSills(m, g, 0, [{ u0: u - 0.31, u1: u + 0.31, y0: 19.5, deep: 0.1 }], sills, { more: 0.1, out: 0.07, high: 0.1 }); trinityArms(m, g, u - 0.03, 0.012, 21.02, { w: 0.27 });
  }
  m.pipe(f, 0.2, 0, G, EAVE[1] - 0.1, BLACK); m.pipe(f, 17.75, 0, G, EAVE[1] - 0.1, BLACK); if (near) for (const u of [7.45, 11.0]) wallAerial(m, f, u, 0.12, 22.4, 0.7);
}

const STACKS = { south: { u0: 0, u1: 0.8, o0: -3.4, o1: -1.7, joint: 25.9, pots: [[0.4, -3.0, 0.3], [0.4, -2.55, 0.34], [0.4, -2.1, 0.3]] }, middle: { u0: 8.7, u1: 9.54, o0: -3.05, o1: -1.84, plinth: [8.55, 9.62, -3.2, -1.72, 25.85], pots: [[9.1, -2.75, 0.3], [9.15, -2.42, 0.36, 'u'], [9.1, -2.1, 0.28]] }, north: { u0: L - 0.8, u1: L, o0: -3.29, o1: -1.93, pots: [[L - 0.4, -2.95, 0.3], [L - 0.4, -2.55, 0.28, 'u'], [L - 0.4, -2.2, 0.3]] } };
const DOORS = [{ leaf: 'slit', door: 'slit', pane: null, plate: [1.0, 1.06], paint: DOOR }, { leaf: 'glazed', door: 'glazed', paint: GREYGREEN }], BACKPAINT = gloss(0xf0efea), plain = (u0, u1, y, high = 1.05) => evenWindows(u1 - u0, y, high, [0], 2, 2.6).map((h) => ({ ...h, u0: h.u0 + u0, u1: h.u1 + u0, sill: false, paint: BACKPAINT }));

function north(m) {
  const f = NORTH, some = m.level > 0.5, fine = m.level > 1, near = m.level > 2; pair(m, f, { doors: [DOORS[0], DOORS[0]], stacks: [STACKS.south, STACKS.middle, STACKS.north], slates: SLATES, grown: 1 });
  // behind: a two-storey block between two lower ones, all under flat roofs, and a low wing out from its middle
  backBlock(m, f, 4.8, 13.8, -8.5, BACK, 24.13, 24.13, WHITE, { foot: 18, holes: some ? plain(5, 13.6, 22.3) : [] }); backBlock(m, f, 0, 4.8, -8.4, BACK, 21.28, 21.28, WHITE, { foot: 18, holes: some ? plain(0.4, 4.4, 19.4) : [] }); backBlock(m, f, 13.8, L - 0.02, -8.4, BACK, 21.28, 21.28, WHITE, { foot: 18, holes: some ? plain(14.2, 17.8, 19.4) : [] }); backBlock(m, f, 7, 12, -12.3, -8.5, 21.13, 21.13, WHITE, { foot: 18, holes: some ? plain(7.3, 11.7, 19.4) : [] });
  if (near) { for (const s of [-1, 1]) bareBracket(m, f.across(PORCHES[1] + HALF, 0, 1), s > 0 ? -1.33 : -0.14, 0, 20.5); } // one each side of the north door
  if (fine) { const [x, z] = xz(f, PORCHES[1] + HALF + 0.14, 0.7); m.mesh.lathe({ x, z, sides: near ? 14 : 7, rings: [[0.02, 20.58], [0.09, 20.62], [0.115, 20.7], [0.09, 20.78], [0.03, 20.82], [0.001, 20.82]], ...LAMP }); m.box(f, PORCHES[1] + HALF, PORCHES[1] + HALF + 0.14, 0.67, 0.73, 20.76, 20.82, LAMP); }
  adirondack(m, f, 16.0, 0.75, G, 0.25, [0xa9a79f, 0x9c9a92, 0xb5b3ab]); adirondack(m, f, 16.95, 0.8, G, -0.1, [0xa9a79f, 0x9c9a92, 0xb5b3ab]); if (fine) for (const [u, o, a] of [[10.2, 0.65, 0.2], [11.15, 0.7, -0.3]]) tubChair(m, f, u, o, G, a, 0.36, { look: gloss(0x8d9091, 'grey'), seat: gloss(0x7d8081, 'grey') });
  yard(m, f);
}

function south(m) {
  const f = SOUTH; pair(m, f, { doors: [DOORS[0], DOORS[1]], stacks: [{ ...STACKS.south, pots: [], lid: of('concrete', 0x8e8c86) }, { ...STACKS.middle, pots: STACKS.middle.pots.slice(0, 2) }, { ...STACKS.north, pots: STACKS.north.pots.slice(0, 2) }], slates: NEWER, grown: 0.4, behind: true, low: DARKFOOT, sills: WHITE, porchSlates: [NEWER, NEWER] });
  const on = (d) => [RIDGE[0] + d, RIDGE[1] - FALL * d]; for (const [u0, u1, a, b, across, down] of [[1.5, 7.6, 0.35, 2.3, 6, 2], [7.6, 10.5, 1.33, 2.3, 3, 1], [10.5, 14.5, 0.35, 2.3, 4, 2], [14.5, 15.5, 1.33, 2.3, 1, 1]]) solarPanels(m, f, { u0, u1, top: on(a), foot: on(b), across, down });
  for (const [i, mid] of [2.28, 6.84, 11.4, 15.96].entries()) backWing(m, f, { mid, half: i > 2 ? 2.1 : i ? 2.26 : 2.2, over: i > 2 ? 0.05 : 0.14, trough: i < 3, lip: i > 2 ? 0.03 : 0.1, top: 25.35, eave: 23.95, o0: -9.3, o1: -3.06, look: WHITE, slates: NEWER, foot: 17.8, seed: 11 + i, end: m.level > 0.5 ? plain(mid - 1.5, mid + 1.5, 22.1, 1.1) : [] });
  m.wall(f.across(L, 0, 1), { u0: 4.6, u1: 9.3, y0: 17.8, top: [[4.6, 24], [9.3, 24]], look: WHITE }); m.box(f, L - 0.3, L + 0.05, -9.36, -4.75, 23.94, 24.07, COPE, { under: true, back: true }); // the north wing stands flush with the gable, under the same coping
  backBlock(m, f, 2.2, 6.2, -11, -9.3, 20.5, 21.3, WHITE, { foot: 17.8 }); backBlock(m, f, 11.6, 16.1, -11, -9.3, 20.5, 21.3, WHITE, { foot: 17.8 });
  // the garages across the corner of the yard, four pairs of green boarded doors under a flat roof
  const A = 20.5, B = 32.3, o = -4.7, H = [0, 1, 2, 3].map((i) => ({ u0: A + 0.5 + i * 2.72, u1: A + 2.65 + i * 2.72, y0: 18.35, y1: 20.25, style: 'door', leaf: 'garage', door: 'garage', straps: false, paint: DOOR, sill: false, deep: 0.1, step: false })); m.wall(f, { u0: A, u1: B, o, y0: 17.9, top: [[A, 20.6], [B, 20.6]], look: WHITE, holes: H }); backBlock(m, f, A, B, o - 5, o, 20.55, 20.62, WHITE, { foot: 17.8, roof: of('concrete', 0x6f6e6a) });
  if (m.level > 0.5) m.box(f, A - 0.06, B + 0.06, o - 0.02, o + 0.08, 20.25, 20.68, STEEL, { under: true });
}

const LICHENED = { look: of('rubble', 0x86837a), tones: hexes([0x87847a, 0x7f7c72, 0x8f8b80, 0x77746a, 0x96928a]), mortar: of('concrete', 0x7d796e), high: [0.14, 0.3], long: [0.2, 0.55], split: 0.5 }, DARKER = { ...LICHENED, look: of('rubble', 0x5f5b52), tones: hexes([0x67635a, 0x5b574e, 0x6f6a5f, 0x534f47]), mortar: of('concrete', 0x5b574d) };
const WALL = [[31.85, 10.42, 18.3, 19.42], [31.86, 12.05, 18.25, 19.4], [31.55, 12.36, 18.25, 19.37], [24, 12.45, 18, 19.0], [16, 12.6, 17.5, 18.5], [8, 12.7, 17, 18.05], [0, 12.78, 16.5, 17.6], [-12, 12.86, 16, 17.15], [-22, 12.94, 15.7, 16.85], [-31.9, 13, 15.5, 16.55]];
// The yard before both pairs: its long wall down the path, gateposts, the notice, books for sale, the flagpole on its block, a picnic table, the boulders round the planted bank north of the house.
function yard(m, f) {
  const near = m.level > 2, fine = m.level > 1; roundTopWall(m, f, WALL, { how: LICHENED, wide: 0.36, seed: 3, cap: of('concrete', 0x8b887d), high: 0.13 }); for (const [u, o, , top] of WALL.slice(1, 3)) { const [x, z] = xz(f, u, o); m.mesh.lathe({ x, z, sides: near ? 20 : 8, rings: [[0.19, 17.9], [0.185, top - 0.08], [0.15, top - 0.02], [0.08, top + 0.035], [0.001, top + 0.05]], ...of('concrete', 0x8a867b) }); } // its corner is round
  roundTopWall(m, f, [[32.1, 7.1, 18.45, 19.36], [32.0, 6.0, 18.5, 19.34]], { how: DARKER, wide: 0.3, seed: 8, cap: of('concrete', 0x77736a), high: 0.06 }); m.box(f, 31.75, 32.3, 5.5, 6.08, 18, 19.44, of('rubble', 0x6b665b), { back: true });
  const pier = { over: 0.055, paint: TEAL, look: of('render', 0xe9e8e3) }; roughcastPier(m, f, 31.57, 10.13, 0.49, { ...pier, foot: 18.25, band: 18.47, top: 19.46, cap: [19.61, 19.7] }); roughcastPier(m, f, 32.22, 7.42, 0.46, { ...pier, foot: 18.35, band: 18.64, top: 19.34, cap: [19.47, 19.56] });
  if (near) { const X = 32.22 + 0.23; m.box(f, X, X + 0.05, 7.33, 7.53, 19.02, 19.05, BLACK, { under: true, back: true }); m.box(f, X, X + 0.05, 7.41, 7.44, 18.95, 19.12, BLACK, { under: true, back: true }); } // the gate's old latch
  { const g = f.across(31.85 + 0.19, 0, 1), P = [-11.84, -11.46, 18.78, 19.13]; if (fine) m.box(g, P[0], P[1], -0.02, 0.085, P[2], P[3], gloss(0x1e2236, 'navy'), { under: true, back: true }); if (near) ['no', 'or', 'allowed', 'beyond', 'point'].forEach((w, i) => lettering(m, g, `novehicles ${w}`, { mid: -11.65, o: 0.088, y: 19.065 - i * 0.062, high: 0.032, look: gloss(0xb08f4e) })); }
  bookBox(m, f, 33.38, 11.1, 18.27, { turn: 1.5, tub: BLACK, tray: gloss(0xe2e7e6), high: 0.24, seed: 4 });
  const P = turnedAt(f, -6.68, 7.43, 0); { const u = 0, o = 0, K = of('concrete', 0xb9b5a8); m.box(P, u - 0.38, u + 0.38, o - 0.38, o + 0.38, 17.8, 19.08, K, { back: true }); flagpole(m, P, u, o, 19.0, 30.77, { r: 0.1, look: { ...gloss(0xd3cec0), whole: true } }); if (near) for (const [a, b, y] of [[3.6, 4.4, 17.9], [-4.2, 3.6, 17.5], [-3, -3.5, 18.3]]) slackWire(m, P.at(u, o, 26.6), P.at(u + a, o + b, y), 0.1, 0.008); }
  boulderLine(m, f, [[18.9, 0.7], [20.6, 2.5], [23.4, 3.25], [25.6, 3.95], [28.4, 5.2], [30.2, 5.9], [31.6, 6.1]].map(([u, o], i) => [u, o, 18.56 + 0.02 * i]), 18.1, 18.6, { wide: 0.35, size: 0.21 });
  picnicTable(m, f, -5.4, 6.25, G);
  const hedge = [[86.1, -366.6, 18.9], [87, -370, 18.9], [88, -373.6, 18.8], [88.9, -377, 18.8]]; hedgeOrBlock(m, hedge, { high: 2.9, wide: 1.5, tint: [0x3d4f27, 0x344522, 0x4b5b30, 0x2b3a1e], under: 0x222c17 });
  if (fine) grow(m, 'trinitycottages');
}

// The low store in the bank behind the north pair: the survey has a flat roof 21 m up, and P698 shows nothing of it over the hedge, where the map's rule gave it a gable.
function store(m) { const f = new Frame(75.1, -368.7, 6.5, 1.2), W = 6.6, D = 3; m.box(f, 0, W, 0, D, 18, 20.95, WHITE, { back: true }); m.box(f, -0.08, W + 0.08, -0.08, D + 0.08, 20.95, 21.07, of('concrete', 0x77756f), { under: true, back: true }); }

// 991175169, up the slope behind it, is on the map alone: the survey has bare ground there, and neither photograph shows it.
export const TRINITY_COTTAGES = { 233006736: built(north), 232913847: built(south), 991175168: built(store), 991175169: built() };

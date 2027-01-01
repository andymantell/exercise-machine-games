// The pink terrace at the east end of the Strand, Hugh Town, by the lifeboat station: six houses of about 1960 under one roof (OpenStreetMap 992434287, 232763269, 992434286, 992434285, 992434284, 992434290, from the shop's end to number 12's).
// P131 sees its front square on, P124, P597 and P463 from the west; solved together with the laser survey and the houses on both sides. The map has the sixth house too far back, over the passage beside it.
// Judged: both end walls and the back, which no photograph shows (the survey gives the back's place and its eave). Left out: parked cars and what stood about on the day.
// u runs along the front from the end by the shop, o out to the harbour; heights are above mean sea level.
import { Frame } from '../parts.js';
import { built, gloss, hexes, mirrored, of } from '../kit/basics.js';
import { cappedStack, chimneyPot } from '../kit/chimneys.js';
import { wallDish } from '../kit/fittings.js';
import { plankBench, seat } from '../kit/furniture.js';
import { sharedPorch, slabCanopy } from '../kit/porches.js';
import { steppedRoof } from '../kit/roofs.js';
import { casement, sillsAt } from '../kit/windows.js';
import { granite } from '../recipes.js';

export const P = new Frame(611.3, -660.76, -0.8316, 0.5554);
const L = 23.86, N = 6, W = L / N, FOOT = 5.7, FLOOR = 6.5, ROOF = 11.72, STEP = [-6.12, 13.0], BACK = [-10.85, 11.87], OUT = 1.3, CANOPY = [4.35, 19.35], HEAD = 8.85;
const PINK = of('render', 0xd0c1b6), CREAM = of('render', 0xdcd3c4), WHITE = gloss(0xf1f2f0), SILL = of('concrete', 0x8f8880), STACK = of('render', 0xe6e5e1), BROWN = of('pantile', 0x6e4a3c), YELLOW = gloss(0xe6b64e), DISH = gloss(0x35383b, 'grey'), PIPE = gloss(0xeceeec), CABLE = of('concrete', 0x6f6660);
const STONE = { tones: hexes([0x9a866f, 0x8b7862, 0xa6937a, 0x7f6d59, 0x95816b, 0x8f8371]), look: of('coursed', 0xa08c74), high: [0.09, 0.2], long: [0.14, 0.42], swell: 0.008, seed: 7 };
// Three lights, the middle one a casement with a small light over it; the last house has two plain ones. Each house's window upstairs, [from, to], and the one below it; the row of three under the upper roof.
const three = { split: [0.34, 0.74], vent: [0, 0.74, 0] }, two = { split: [0.33] }, UP = [[1.45, 3.2], [4.95, 6.7], [9.42, 11.18], [12.84, 14.62], [17.35, 19.1], [20.9, 22.6]], STRIP = [[0.05, 3.4], [4.15, 7.65], [8.0, 11.5], [12.1, 15.6], [15.85, 19.3], [20.05, 23.4]];
const DOORS = { 1: [[6.7, 9.25], [WHITE, YELLOW]], 3: [[14.65, 17.2], [WHITE, WHITE]] }, STACKS = { 0: 4.03, 2: 11.95, 4: 19.87 }, PIERS = { 1: 4.8, 2: 11.72 };

const house = (k) => (m) => {
  const a = k * W, b = a + W, some = m.level > 0.5, fine = m.level > 1, near = m.level > 2, back = P.back(0, 0), style = k === 5 ? two : three, [u, v] = UP[k], first = !k, last = k === N - 1, top = ROOF - 0.16;
  // from afar each front laps 2 cm past its party walls, which stop 25 cm short of it (the depth is that coarse 400 m off), or a pale thread shows at every join
  const lap = m.level <= 1 ? 0.02 : 0, f0 = first ? a : a - lap, f1 = last ? b : b + lap;
  const holes = [casement(u, v, 10.24, 11.27, style), casement(u, v, 7.57, 8.77, style)]; m.wall(P, { u0: f0, u1: f1, y0: FOOT, top: [[f0, top], [f1, top]], look: PINK, holes }); sillsAt(m, P, 0, holes, SILL);
  const mid = a + W / 2, rear = [casement(mid - 1.5, mid - 0.1, 9.9, 11, { split: [0.5] }), casement(mid + 0.5, mid + 1.3, 10.1, 11, { split: [] }), casement(mid - 1.5, mid, 7.5, 8.6, { split: [0.5] }), { u0: mid + 0.5, u1: mid + 1.35, y0: FLOOR + 0.1, y1: 8.6, style: 'door', leaf: 'half', paint: WHITE, sill: false, deep: 0.08, step: false }], behind = mirrored(rear);
  m.wall(back, { u0: -b, u1: -a, o: -BACK[0], y0: FOOT, top: [[-b, BACK[1] - 0.1], [-a, BACK[1] - 0.1]], look: PINK, holes: behind }); sillsAt(m, back, -BACK[0], behind.slice(0, 3), SILL);
  const [s0, s1] = STRIP[k]; steppedRoof(m, P, { u0: a, u1: b, front: [0, ROOF], step: STEP, back: BACK, holes: [casement(s0, s1, 12.03, 12.8, { split: [0.335, 0.67] }, { deep: 0.06, frame: 0.07 })], ends: [first ? of('concrete', 0x6a6560) : null, last ? WHITE : null] });
  // its ends; from afar its party walls too, for each house is drawn by itself
  for (const [at, s, on] of [[a, -1, first], [b, 1, last]]) if (on || m.level <= 1) {
    const g = P.across(at, 0, s), short = on ? 0 : 0.25, line = [[short, top], [-STEP[0], top], [-STEP[0], STEP[1] - 0.1], [-BACK[0] - short, BACK[1] - 0.1]], order = s > 0 ? line : line.map(([o, y]) => [-o, y]).reverse(), door = { y0: FLOOR + 0.1, y1: 8.65, style: 'door', leaf: 'half', paint: WHITE, sill: false, deep: 0.08, step: false };
    m.wall(g, { u0: order[0][0], u1: order.at(-1)[0], y0: FOOT, top: order, look: PINK, holes: on ? [s > 0 ? { ...door, u0: 4.4, u1: 5.3 } : { ...door, u0: -5.3, u1: -4.4 }] : [] });
  }
  if (STACKS[k]) { const c = STACKS[k]; cappedStack(m, P, { u: c, o: -2.3, l: 0.56, w: 0.76, y0: ROOF - 0.1, y1: 14.25, look: STACK, cap: STACK }); if (some) chimneyPot(m, P, c, -2.3, 14.25, 0.22, BROWN, 0.11); }
  // the canopy over the four in the middle, the dwarf piers that carry it, the porches their doors are in
  const c0 = Math.max(a, CANOPY[0]), c1 = Math.min(b, CANOPY[1]); if (c1 > c0 + 0.5) { slabCanopy(m, P, { u0: c0, u1: c1, out: 1.6, low: HEAD, top: HEAD + 0.17, wall: 9.2, ends: [c0 === CANOPY[0], c1 === CANOPY[1]] }); }
  if (PIERS[k]) m.box(P, PIERS[k], PIERS[k] + 0.3, 0.9, OUT, FOOT, HEAD, CREAM, { back: true });
  if (DOORS[k]) { const [[p, q], paints] = DOORS[k]; sharedPorch(m, P, { u0: p, u1: q, out: OUT, foot: FOOT, floor: FLOOR, head: HEAD, side: CREAM, at: [0.18, 1.08], stone: (g, w) => granite(m, g, w, 'coursed', { ...STONE, seed: STONE.seed + k }), doors: paints.map((look) => ({ leaf: 'half', paint: look })) }); }
  if (k === 4) m.box(P, 19.05, 19.3, 0, 0.1, FOOT, HEAD, CREAM);
  // what hangs and stands against it
  if (k === 1) m.pipe(P, 4.42, 0, 9.15, ROOF - 0.2, PIPE); if (k === 4) m.pipe(P, 19.62, 0, FLOOR, ROOF - 0.2, PIPE); if (first && near) m.box(P, 3.23, 3.26, 0, 0.03, 9.1, ROOF - 0.2, CABLE);
  if (first && fine) wallDish(m, P.across(4.31, 0, 1), 2.45, 0, 13.5, DISH, 0.3);
  if (k === 4) plankBench(m, P, 17.45, 18.95, 0.35, 0.8, FLOOR - 0.14, 0xa87748); if (last) seat(m, P, 21.65, 0.42, FLOOR - 0.15, { wide: 1.5, wood: 0x6b3f33 });
};

export const PINK_TERRACE = Object.fromEntries([992434287, 232763269, 992434286, 992434285, 992434284, 992434290].map((id, k) => [id, built(house(k))]));

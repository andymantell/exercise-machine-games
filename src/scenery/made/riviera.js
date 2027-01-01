// Riviera House (OpenStreetMap 992434246) and the shop joined to it (992434247), east of the Park in Hugh Town: P1141 and P1362 from before it, P112 (older, "Sports Mode" over the shop), P365 (its two striped awnings out); the backs also from the air, P24 and P92.
// Solved together with the houses along both sides of the Park, within 1 or 2 pixels in each. One front of squared granite 20 m long under one roof of old slates, a brick stack where they meet.
// The shop is shown as P365 has it, with the awnings, which is later than the sign. Judged: what is behind the shop's glass, the windows at the back (the slated wings there are the survey's, and P24 and P92 show them) and the garden behind its wall.
// u runs along the front from left to right as seen from the Park, o out from it; heights are above mean sea level.
import OWN from './own.gen.js';
import { plant } from '../garden.js';
import { ashlar, block, brickStack, chance, cobble, gutter, hippedDormer, pipe, ridge, timber } from '../kit.js';
import { Frame, lin } from '../parts.js';
import { lichen } from '../recipes.js';
import { BLACK, CEMENT, FOOT, PAVE, SILL, WHITE, behind } from './parade.js';
import { aerial } from '../kit/fittings.js';
import { boxSash as sash, sills } from '../kit/windows.js';
import { built as made, gloss, of } from '../kit/basics.js';
import { chimneyPot as pot, shaft } from '../kit/chimneys.js';
import { crossSlope, hippedSlope as side } from '../kit/roofs.js';
import { flatRoom } from '../kit/porches.js';
import { wallFlank, wallRear } from '../kit/walls.js';

const F = new Frame(395.19, -545.62, 0.2161, 0.9764), B = F.back(0, 0), N = -1.01, JOIN = 10.59, S = 20.55, WALL = 9.16, FALL = 0.655, RIDGE = 10.83, MID = -2.38, REAR = -6.2, BACKFALL = 0.7, LOW = RIDGE + (REAR - MID) * BACKFALL, YARD = 4.15, STREET = 3.85;
const slope = (o) => 9.27 - FALL * o, roofed = (o) => (o < MID ? 99 : slope(o));
const BIG = [0x968b7b, 0x9e9281, 0x8d8373, 0x9b8b79, 0xa3988a, 0x918879, 0x998a76].map(lin), SMALL = [0x9b907f, 0x938977, 0xa59a88, 0x8a8172, 0xa49072, 0x988d7d, 0x918777, 0xa09583].map(lin), STONE = of('squared', 0x9b8d7b), MORTAR = of('concrete', 0x8f8475), SLATE = of('slate', 0x5d5b57), HUNG = of('slate', 0x4b4c4d);
const RENDER = of('render', 0xbdb3a1), GARDENWALL = of('render', 0xa79c89), BACK = of('render', 0xc9c1b1), BRICKS = [0x8f5644, 0x9b614c, 0x824c3c, 0xa56c52, 0x895142].map((c) => of('concrete', c)), LIME = of('concrete', 0xa3917c), TERRA = of('concrete', 0x84402f), BLUE = gloss(0x2e86a8, 'blue'), BROWN = 0x4a2822, DARK = of('concrete', 0x3a2420);
const WINGSLATE = { slate: [0x4e5154, 0x565a5d, 0x46494c, 0x5d6164], growth: [0x6e6a56, 0x63604f, 0x787154, 0x5c5b50] }, LIMEWASH = of('render', 0xd9d7cf);
const SLATES = { slate: [0x5a5550, 0x625d57, 0x53504c, 0x69635b], growth: [0x8f6c33, 0x7d6845, 0x9c7636, 0x746450], wide: 0.3, gauge: 0.19 };
const RIVIERA = [sash(1.2, 2.33, 7.02, 8.31, 4), sash(3.72, 4.74, 7.02, 8.31, 4), sash(6.55, 7.68, 7.02, 8.31, 4), sash(1.2, 2.33, 4.72, 5.95, 4), sash(6.55, 7.66, 4.72, 5.95, 4)], SHOP = [sash(12.82, 13.75, 7.59, 8.94), sash(15.16, 16.23, 7.19, 8.94), sash(17.45, 18.5, 7.19, 8.94)];

function shell(m, a, b, holes, stones, grown) {
  const near = m.level > 2, some = m.level > 0.5, fine = m.level > 1; ashlar(m, F, { u0: a, u1: b, y0: FOOT, top: [[a, WALL], [b, WALL]], holes }, { look: STONE, mortar: MORTAR, joint: 0.007, rag: 0.026, vary: 0.11, swell: 0.014, fill: true, ...stones });
  side(m, F, a, b, [MID, RIDGE], [0.14, slope(0.14)], { ...SLATES, grown, seed: a + 9 }); side(m, F, a, b, [MID, RIDGE], [REAR - 0.12, LOW - 0.12 * BACKFALL], { ...SLATES, grown, seed: a + 4 });
  if (fine) ridge(m, F, a, b, MID, RIDGE + 0.09, 0.67, of('concrete', 0x6d6759));
  if (some) { m.box(F, a, b, 0, 0.05, 9.13, 9.2, WHITE, { under: true }); m.box(F, a, b, REAR - 0.16, REAR - 0.06, LOW - 0.14, LOW - 0.05, BLACK, { under: true, back: true }); } if (near) gutter(m, F, a, b, 0.05, 9.27, WHITE); else if (some) m.box(F, a, b, 0.05, 0.16, 9.18, 9.27, WHITE, { under: true });
}
const gable = (m, u, way, look) => { const g = F.across(u, 0, way), t = [[REAR, LOW - 0.02], [MID, RIDGE - 0.02], [0, 9.25]].map(([o, y]) => [-way * o, y]).sort((p, q) => p[0] - q[0]); m.wall(g, { u0: t[0][0], u1: t[2][0], y0: FOOT, top: t, look }); };

// A wing behind under slates: top, left, right are [u, y] of its ridge and of its two eaves; it runs from under the main roof back to o = end. wins: the openings of its gable (in u) and of its north wall (in metres back).
function wing(m, top, left, right, end, wins, seed) {
  const how = { kind: WINGSLATE, gold: lichen({ ridge: 0.15, all: 0.08, seed }), trough: false, lip: 0.12 }, meet = (y) => MID - (RIDGE - y) / BACKFALL;
  for (const [e, w] of [[left, -1], [right, 1]]) crossSlope(m, F, top[0], w, [0, top[1]], [Math.abs(e[0] - top[0]), e[1]], end - 0.08, (t) => meet(top[1] + (e[1] - top[1]) * t) + 0.02, { ...how, seed: seed + w });
  const inL = left[0] + 0.12, inR = right[0] - 0.12, yl = left[1] - 0.06, yr = right[1] - 0.06; wallRear(m, F, { u0: inL, u1: inR, o: end, y0: FOOT, top: [[inL, yl], [top[0], top[1] - 0.08], [inR, yr]], look: LIMEWASH, holes: wins.end.map((h) => ({ ...h, u0: -h.u1, u1: -h.u0 })) });
  wallFlank(m, F, inL, -1, { o0: end, o1: REAR + 0.8, y0: FOOT, top: yl, look: LIMEWASH, holes: wins.low.map((h) => ({ ...h, u0: -h.u1, u1: -h.u0 })) }); wallFlank(m, F, inR, 1, { o0: end, o1: REAR + 0.8, y0: FOOT, top: yr, look: LIMEWASH });
  if (m.level > 1) m.mesh.bar(F.at(top[0], end - 0.06, top[1] + 0.03), F.at(top[0], meet(top[1]), top[1] + 0.03), 0.07, of('concrete', 0x6d6759), 6);
}

// The door stands in a shallow porch of pale cement under a little gable hung with slates (P1141).
function porch(m) {
  const near = m.level > 2, fine = m.level > 1, O = 0.42, a = 3.42, b = 5.16, d0 = 3.84, d1 = 4.76, H = 6.08, c = 4.29, T = 6.72; for (const [p, q] of [[a, d0], [d1, b]]) m.box(F, p, q, 0, O, FOOT, H, RENDER);
  m.box(F, d0, d1, 0, O, 6.03, H, RENDER, { under: true }); m.flat(F, [[a, O + 0.01, H], [b, O + 0.01, H], [c, O + 0.01, T]], [0, 1, 0], of('render', 0x8f8f8b));
  if (near) for (let i = 0; i < 5; i++) { const y = H + 0.02 + i * 0.12, k = 1 - (y - H) / (T - H), n = Math.max(1, Math.round(k * 7)), p = c + (a - c) * k, q = c + (b - c) * k; for (let j = 0; j < n; j++) { const u = p + ((q - p) * j) / n, v = p + ((q - p) * (j + 1)) / n, t = 0x7c + Math.round(28 * chance(i * 3.1 + j * 7.7)); block(m, F, u + 0.004, v - 0.004, O, O + 0.018 + 0.006 * chance(i + j), y, y + 0.125 * Math.min(1, k * 4), of('concrete', (t << 16) | (t << 8) | t), { c: 0.003 }); } }
  for (const [u, s] of [[a - 0.09, -1], [b + 0.09, 1]]) { const y = H - 0.05; m.flat(F, [[c, 0, T + 0.05], [c, O + 0.07, T + 0.05], [u, O + 0.07, y], [u, 0, y]], [s, 0, 1], SLATE); m.flat(F, [[c, O + 0.07, T], [c, O + 0.07, T + 0.05], [u, O + 0.07, y], [u, O + 0.07, y - 0.05]], [0, 1, 0], HUNG); m.flat(F, [[c, 0, T - 0.01], [c, O + 0.07, T - 0.01], [u, O + 0.07, y - 0.05], [u, 0, y - 0.05]], [-s, 0, -1], HUNG); }
  m.door(F, O - 0.13, { u0: d0, u1: d1, y0: YARD + 0.05, y1: 6.03, kind: 'slit', pane: [0.09, 0.98, 1.36], look: BLUE, frame: WHITE, step: false, lock: 'right' }); if (!fine) return;
  // on the blue leaf a tall lozenge of leaded glass and an arch drawn in studs over it
  const o = O - 0.085, m0 = 4.3, pts = [[0, 5.68], [0.07, 5.56], [0.11, 5.42], [0.11, 5.12], [0.07, 5.02], [-0.07, 5.02], [-0.11, 5.12], [-0.11, 5.42], [-0.07, 5.56]].map(([u, y]) => [m0 + u, o, y]); m.flat(F, pts, [0, 1, 0], gloss(0x1b2023, 'black')); if (!near) return;
  const bar = (p, q, r, look) => m.mesh.bar(F.at(p[0], o + 0.005, p[1]), F.at(q[0], o + 0.005, q[1]), r, look, 5), EDGE = gloss(0x1f6f8e, 'blue'), LEADS = gloss(0x8d9294, 'grey'); pts.forEach((p, i) => { const q = pts[(i + 1) % pts.length]; bar([p[0], p[2]], [q[0], q[2]], 0.012, EDGE); });
  for (let i = -3; i < 6; i++) { const y = 5.1 + i * 0.09; if (y > 5.05 && y < 5.5) { bar([m0 - 0.1, y], [m0 + 0.1, y + 0.09], 0.003, LEADS); bar([m0 + 0.1, y], [m0 - 0.1, y + 0.09], 0.003, LEADS); } }
  for (let i = 0; i <= 12; i++) { const t = i / 12, s = i < 6 ? -1 : 1, k = Math.abs(t - 0.5) * 2, u = m0 + s * 0.3 * Math.sqrt(k), y = 5.88 - 0.42 * k * k - 0.05 * k; bar([u, y], [u, y - 0.022], 0.008, EDGE); }
  block(m, F, 4.86, 5.09, O, O + 0.018, 5.62, 5.78, of('slate', 0x66696c), { c: 0.004 }); for (const y of [5.67, 5.72]) m.box(F, 4.9, 5.05, O, O + 0.02, y, y + 0.012, of('concrete', 0xb4b4ae)); // its name on a slate, too small to read in any photograph
}

function dormer(m, c) { hippedDormer(m, F, -0.1, { a0: c - 0.56, a1: c + 0.56, u0: c - 0.56, u1: c + 0.56, y0: 9.42, step: 9.62, eave: 10.8, rise: 0.42, glass: [c - 0.38, c + 0.38, 9.6, 10.68], roof: roofed, look: WHITE, cheeks: HUNG, cover: SLATE, style: { split: [], grid: [3, 4] }, make: 'sash' }); }

function riviera(m) {
  const near = m.level > 2, fine = m.level > 1, some = m.level > 0.5, orange = lichen({ ridge: 0.5, all: 0.1, left: 0.25, right: 0.9, long: JOIN - N, seed: 3 });
  shell(m, N, JOIN, RIVIERA, { tones: BIG, high: [0.22, 0.4], long: [0.4, 1.15], seed: 17 }, orange); sills(m, F, RIVIERA.slice(0, 3)); gable(m, N, -1, STONE); porch(m); for (const c of [2.37, 6.58]) dormer(m, c);
  // the cement stack on the north gable with one red pot, and the brick one in two blocks set corner to corner on the wall shared with the shop
  shaft(m, F, N + 0.03, N + 0.72, -3.2, -1.95, 9.9, 12.0, of('concrete', 0x7f7a70)); pot(m, F, N + 0.38, -2.35, 12.0, 0.42, TERRA); aerial(m, F, N + 0.95, -2.7, 11.0, 2.0, -1);
  const s = { bricks: BRICKS, mortar: LIME, pots: 0, foot: 0.12, footing: gloss(0x83868a, 'grey'), seed: 4 }; brickStack(m, F, { u: 10.12, o: -2.3, w: 0.45, l: 1.1, y0: 10.2, y1: 12.3, ...s }); brickStack(m, F, { u: 10.68, o: -2.85, w: 0.46, l: 0.9, y0: 10.4, y1: 12.28, ...s, seed: 8 });
  for (const [u, o, h] of [[10.12, -1.95, 0.6], [10.12, -2.3, 0.6], [10.12, -2.65, 0.6], [10.68, -2.65, 0.6], [10.68, -3.05, 0.6]]) pot(m, F, u, o, 12.3, h, TERRA, 0.105); if (fine) { const [x, , z] = F.at(10.12, -2.3, 0); m.mesh.lathe({ x, z, sides: near ? 12 : 6, rings: [[0.1, 12.88], [0.13, 12.93], [0.13, 13.19], [0.1, 13.21], [0.001, 13.23]], ...gloss(0x8f9496, 'grey') }); }
  if (near) { const g = gloss(0x7d8184, 'grey'); m.mesh.bar(F.at(10.9, -2.6, 11.3), F.at(11.15, -2.45, 11.35), 0.015, g, 5); const f = Array.from({ length: 14 }, (_, i) => { const t = (i / 14) * 6.2832; return [11.18 + 0.2 * Math.cos(t), -2.42, 11.42 + 0.24 * Math.sin(t)]; }); m.flat(F, f, [0, 1, 0], g); m.flat(F, f.map(([u, o, y]) => [u, o - 0.01, y]), [0, -1, 0], g); }
  // two gutters' pipes meet in a white hopper beside the join (P1141)
  if (near) { const bar = (p, q, r = 0.036) => m.mesh.bar(F.at(p[0], 0.07, p[1]), F.at(q[0], 0.07, q[1]), r, WHITE, 8); bar([10.36, 9.2], [10.36, 9.0]); bar([10.36, 9.0], [10.5, 8.85]); bar([10.5, 8.85], [10.5, 8.66]); bar([10.66, 9.2], [10.6, 9.0]); bar([10.6, 9.0], [10.6, 8.66]); block(m, F, 10.44, 10.74, 0, 0.14, 8.48, 8.67, WHITE, { c: 0.01 }); pipe(m, F, 10.57, 0, YARD, 8.5, WHITE); } else if (some) m.box(F, 10.53, 10.61, 0.02, 0.1, YARD, 9.2, WHITE);
  // behind: a two-storey wing under slates, its top level with the ridge almost, and a lean beside it
  behind(m, F, N + 0.2, 3.2, -8.2, REAR, 5.4, 6.8, BACK, { roof: SLATE }); wing(m, [5.9, 10.2], [3.65, 8.45], [8.15, 8.95], -12.0, { end: [sash(-7.6, -6.7, 6.9, 7.9)], low: [sash(7.4, 8.2, 6.5, 7.6), sash(9.4, 10.2, 6.5, 7.6)] }, 51);
  // a cement stack with one buff pot stands on that wing's far gable (P24)
  shaft(m, F, 5.75, 6.3, -11.98, -11.28, 9.6, 10.85, of('concrete', 0x9c9281)); pot(m, F, 6.03, -11.63, 10.85, 0.42, of('concrete', 0xb58a5a));
  m.wall(B, { u0: -JOIN, u1: -N, o: -REAR, y0: FOOT, top: [[-JOIN, LOW - 0.02], [-N, LOW - 0.02]], look: BACK, holes: [sash(-10.1, -9.2, 6.3, 7.4)] });
  yard(m);
}

// The garden before it: a wall of rough cement, a round-topped gate of old boards, plants hanging over (P1141).
const GATE = [3.6, 4.72], G = 4.4, TOP = 4.62, WOOD = 0x6b655a;
function yard(m) {
  const near = m.level > 2, fine = m.level > 1, w = 0.28, bit = (u0, u1, o0, o1) => (fine ? block(m, F, u0, u1, o0, o1, STREET - 0.5, TOP, GARDENWALL, { c: 0.04, back: true }) : m.box(F, u0, u1, o0, o1, STREET - 0.5, TOP, GARDENWALL, { back: true }));
  bit(N - 0.3, GATE[0], G - w, G); bit(GATE[1], JOIN - 0.25, G - w, G); bit(JOIN - 0.25, JOIN + 0.03, 0, G); bit(N - 0.3, N, 0, G - w);
  m.flat(F, [[N, 0, YARD], [JOIN - 0.25, 0, YARD], [JOIN - 0.25, G - w, YARD - 0.05], [N, G - w, YARD - 0.05]], [0, 0, 1], of('concrete', 0x5a4f3f)); m.flat(F, [[3.35, 0.4, YARD + 0.015], [4.85, 0.4, YARD + 0.015], [4.72, G, YARD - 0.03], [3.6, G, YARD - 0.03]], [0, 0, 1], of('concrete', 0x8a857b));
  if (fine) { const [a, b] = [GATE[0] + 0.02, GATE[1] - 0.02], c = (a + b) / 2, R = (b - a) / 2, n = near ? 8 : 4, top = (u) => 4.62 + 0.38 * Math.sqrt(Math.max(0, 1 - ((u - c) / R) ** 2 * 0.92)); for (let i = 0; i < n; i++) { const p = a + ((b - a) * i) / n + 0.004, q = a + ((b - a) * (i + 1)) / n - 0.004, k = 0.8 + 0.35 * chance(i * 4.7), look = timber(F, WOOD, 'y', i); look.color = look.color.map((v) => v * k); block(m, F, p, q, G - 0.12, G - 0.09, STREET + 0.04, 5, look, { back: true, c: 0.003, way: ([u, o, y]) => [u, o, y > 4.5 ? top(u) : y] }); }
    for (const y of [4.1, 4.6]) m.box(F, a, b, G - 0.16, G - 0.12, y, y + 0.09, timber(F, WOOD, 'u'), { back: true, under: true }); }
  plant(m.mesh, OWN.gardens.riviera, m.level); park(m);
  // the street lamp by its north corner, on a black post
  if (fine) { const [u, o] = [N - 0.75, 4.9]; m.mesh.bar(F.at(u, o, STREET - 0.1), F.at(u, o, 4.9), 0.07, BLACK, near ? 10 : 5); m.mesh.bar(F.at(u, o, 4.9), F.at(u, o, 7.15), 0.045, BLACK, near ? 10 : 5); if (near) { m.mesh.bar(F.at(u - 0.28, o, 6.95), F.at(u + 0.28, o, 6.95), 0.018, BLACK, 6); } lantern(m, u, o, 7.2); }
}
// The bed of the Park across the road, as P1362 looks over it: a forked cabbage palm, a bench by the lawn, a plinth of granite with a sloping board on it, a gate of pale boards, rubble along the edge.
const EDGE = [[8.0, 22.6], [9.1, 21.0], [10.0, 19.5], [10.8, 18.1], [12, 16.9], [13.1, 16.4]], LAWN = 3.93, PALM = of('rubble', 0x8f8069);
function park(m) {
  const near = m.level > 2, fine = m.level > 1; plant(m.mesh, OWN.gardens.park, m.level); const n = near ? 9 : fine ? 5 : 3, y = LAWN;
  for (const [p, q, r] of [[[10.5, 10.7, y - 0.2], [10.45, 10.7, y + 3.3], 0.09], [[10.45, 10.7, y + 3.2], [10.1, 10.75, y + 5.3], 0.06], [[10.45, 10.7, y + 3.2], [10.85, 10.6, y + 5.4], 0.06]]) m.mesh.bar(F.at(...p), F.at(...q), r, PALM, n);
  if (!fine) return;
  const g = new Frame(...(([x, , z]) => [x, z])(F.at(9.75, 18.55, 0)), F.t[0] * 0.95 + F.n[0] * -0.3, F.t[1] * 0.95 + F.n[1] * -0.3), GR = [0xb0a390, 0xa69885, 0xb9ad9b].map(lin); ashlar(m, g, { u0: 0, u1: 1.05, o: 0, y0: y - 0.2, top: [[0, y + 0.72], [1.05, y + 0.72]] }, { tones: GR, look: of('squared', 0xb0a390), mortar: MORTAR, high: [0.3, 0.34], long: [0.35, 0.6], rag: 0.02, seed: 2 }); block(m, g, 0, 1.05, -0.7, -0.01, y - 0.2, y + 0.73, of('concrete', 0xaa9d8a), { c: 0.01, back: true });
  block(m, g, 0.06, 0.99, -0.62, 0.02, 0, 0.05, WHITE, { back: true, c: 0.006, way: ([u, o, v]) => [u, o, y + 0.78 + (0.02 - o) * 0.75 + v] }); m.flat(g, [[0.14, -0.05, y + 0.888], [0.91, -0.05, y + 0.888], [0.91, -0.55, y + 1.263], [0.14, -0.55, y + 1.263]], [0, 0.75, 1], gloss(0x39454c, 'black')); // its board, dark, too small to read
  // the gate across the way in from the road, open boards on two rails and a brace
  const pale = (i) => { const l = timber(F, 0xb08a5c, 'y', i), k = 0.88 + 0.25 * chance(i * 5.1); l.color = l.color.map((v) => v * k); return l; }, a = 12.95, b = 13.95, o = 11; for (const u of [a - 0.12, b + 0.02]) block(m, F, u, u + 0.1, o - 0.05, o + 0.05, y - 0.2, y + 1.35, pale(u), { c: 0.008, back: true }); for (let i = 0; i < 9; i++) { const u = a + ((b - a) * i) / 9; block(m, F, u + 0.015, u + 0.095, o - 0.012, o + 0.008, y + 0.06, y + 1.2, pale(i), { c: 0.003, back: true }); } for (const v of [0.22, 0.98]) block(m, F, a, b, o + 0.008, o + 0.04, y + v, y + v + 0.1, pale(v * 9), { c: 0.004, back: true });
  if (near) m.mesh.bar(F.at(a + 0.05, o + 0.03, y + 0.3), F.at(b - 0.05, o + 0.03, y + 1.0), 0.035, pale(3), 4);
  // the bench, teak gone gold, its back to the bed
  const e = new Frame(...(([x, , z]) => [x, z])(F.at(7.0, 21.9, 0)), F.t[0] * 0.8 - F.n[0] * 0.6, F.t[1] * 0.8 - F.n[1] * 0.6), teak = (i) => { const l = timber(e, 0xa07a45, 'u', i); return l; }, L = 1.7, bit = (u0, u1, o0, o1, y0, y1, i) => block(m, e, u0, u1, o0, o1, y + y0, y + y1, teak(i), { c: 0.005, back: true });
  for (const u of [0, L / 2 - 0.03, L - 0.06]) { bit(u, u + 0.06, -0.5, -0.44, -0.1, 0.92, 1); bit(u, u + 0.06, -0.06, 0, -0.1, 0.62, 2); bit(u, u + 0.06, -0.5, 0, 0.36, 0.41, 3); if (u !== L / 2 - 0.03) bit(u - 0.01, u + 0.07, -0.5, 0.03, 0.62, 0.66, 4); } for (let i = 0; i < 5; i++) bit(0, L, -0.45 + i * 0.092, -0.375 + i * 0.092, 0.41, 0.435, i); bit(0, L, -0.5, -0.45, 0.85, 0.93, 6); bit(0, L, -0.5, -0.46, 0.5, 0.55, 7); if (near) for (let i = 0; i < 17; i++) bit(0.09 + i * 0.09, 0.13 + i * 0.09, -0.49, -0.465, 0.55, 0.86, i);
  if (near) for (let k = 1, i = 0; k < EDGE.length; k++) { const [p, q] = [EDGE[k - 1], EDGE[k]], len = Math.hypot(q[0] - p[0], q[1] - p[1]); for (let d = 0.15; d < len; i++) { const s = 0.24 + 0.2 * chance(i * 3.7), t = d / len, u = p[0] + (q[0] - p[0]) * t, o2 = p[1] + (q[1] - p[1]) * t; d += s; if (u < 9.3 || (u > 9.6 && u < 10.9)) continue; cobble(m, F, u, o2 - 0.2, y + 0.03, [s, 0.26, 0.24], i * 2.1, i, of('concrete', [0x9c9080, 0x877b6c, 0xaea292][i % 3])); } }
}
function lantern(m, u, o, y) { const q = (r, h) => [[u - r, o - r, h], [u + r, o - r, h], [u + r, o + r, h], [u - r, o + r, h]], lo = q(0.1, y), hi = q(0.2, y + 0.42), n = [[0, -1, 0], [1, 0, 0], [0, 1, 0], [-1, 0, 0]], tip = [u, o, y + 0.66]; for (let i = 0; i < 4; i++) { const j = (i + 1) % 4; m.flat(F, [lo[i], lo[j], hi[j], hi[i]], n[i], gloss(0xd8dcd6)); m.flat(F, [hi[i], hi[j], tip], [n[i][0], n[i][1], 0.5], BLACK); m.mesh.bar(F.at(...lo[i]), F.at(...hi[i]), 0.012, BLACK, 4); m.mesh.bar(F.at(...hi[i]), F.at(...hi[j]), 0.016, BLACK, 4); } m.mesh.bar(F.at(u, o, y - 0.08), F.at(u, o, y + 0.02), 0.09, BLACK, 8); m.mesh.bar(F.at(...tip), F.at(u, o, y + 0.8), 0.025, BLACK, 6); }

// The shop: a front of dark brown boards built out over the pavement, a fascia of upright boards, two striped awnings under it.
function shop(m) {
  const near = m.level > 2, fine = m.level > 1, some = m.level > 0.5, a = 11.97, b = 19.4, O = 1.6, T = 7.05, grown = lichen({ ridge: 0.2, all: 0.05, left: 0.7, right: 0.1, long: S - JOIN, seed: 6 });
  shell(m, JOIN, S, SHOP, { tones: SMALL, high: [0.16, 0.32], long: [0.26, 0.85], seed: 29 }, grown); sills(m, F, SHOP.slice(0, 1)); gable(m, S, 1, STONE);
  if (near) for (let i = 0; i < 9; i++) { const u = 18.72 + 0.085 * i, y = 8.95 - 0.17 * i; m.box(F, u, u + 0.03, 0.01, 0.03, y - 0.17, y, of('concrete', 0xcfc8ba), { under: true }); m.box(F, u, u + 0.115, 0.01, 0.03, y - 0.03, y, of('concrete', 0xcfc8ba), { under: true }); } // a crack once, stepping down through the joints, filled in white
  // its flat roof, the ends, the piers and glass between them, the door in the middle
  const wood = (h) => timber(F, h, 'y'), D = [14.65, 16.5], glass = gloss(0x1f2a30, 'black'), base = 4.45; m.box(F, a, b, 0, O + 0.12, T - 0.12, T + 0.04, DARK, { under: true }); m.box(F, a + 0.05, b - 0.05, 0, O, 6.32, T - 0.1, DARK, { under: true });
  if (near) for (let i = 0, n = 62; i < n; i++) { const u = a + 0.05 + ((b - a - 0.1) * i) / n, look = wood(BROWN), k = 0.85 + 0.3 * chance(i * 3.3); look.color = look.color.map((v) => v * k); block(m, F, u + 0.004, u + (b - a - 0.1) / n - 0.004, O, O + 0.018, 6.34, T - 0.13, look, { c: 0.004 }); }
  for (const [u, way] of [[a + 0.05, -1], [b - 0.05, 1]]) { const g = F.across(u, 0, way), p = way < 0 ? 0 : -O; m.wall(g, { u0: p, u1: p + O, y0: FOOT, top: [[p, 6.34], [p + O, 6.34]], look: wood(BROWN) }); }
  for (const [p, q] of [[a + 0.05, D[0]], [D[1], b - 0.05]]) {
    m.box(F, p, q, O - 0.08, O, FOOT, base, wood(BROWN)); m.flat(F, [[p, O - 0.06, base], [q, O - 0.06, base], [q, O - 0.06, 6.32], [p, O - 0.06, 6.32]], [0, 1, 0], glass); if (!some) continue; const n = 2; for (let i = 0; i <= n; i++) { const u = p + ((q - p - 0.08) * i) / n; m.box(F, u, u + 0.08, O - 0.09, O + 0.01, base, 6.32, wood(BROWN)); } m.box(F, p, q, O - 0.09, O + 0.04, base - 0.03, base + 0.05, wood(0x5a342b), { under: true });
  }
  m.flat(F, [[D[0], O - 0.5, YARD - 0.2], [D[1], O - 0.5, YARD - 0.2], [D[1], O - 0.5, 6.32], [D[0], O - 0.5, 6.32]], [0, 1, 0], glass); for (const [u, w] of [[D[0], -1], [D[1], 1]]) m.flat(F, [[u, O - 0.5, YARD - 0.2], [u, O, YARD - 0.2], [u, O, 6.32], [u, O - 0.5, 6.32]], [-w, 0, 0], wood(BROWN));
  if (some) for (const [p, q] of [[D[0], D[0] + 0.9], [D[0] + 0.94, D[1]]]) { for (const [u, v, y, z] of [[p, q, YARD - 0.1, YARD + 0.35], [p, q, 6.2, 6.32], [p, p + 0.09, YARD - 0.1, 6.3], [q - 0.09, q, YARD - 0.1, 6.3], [p, q, 5.0, 5.1]]) m.box(F, u, v, O - 0.5, O - 0.45, y, z, wood(BROWN), { under: true }); }
  if (fine) { const bar = (p, q, r = 0.034) => m.mesh.bar(F.at(...p), F.at(...q), r, WHITE, near ? 8 : 4); bar([a - 0.12, 0.08, 7.0], [a - 0.12, O - 0.1, 6.75]); bar([a - 0.12, O - 0.1, 6.75], [a - 0.12, O - 0.1, YARD - 0.2]); if (near) block(m, F, a - 0.22, a - 0.03, 0, 0.17, 6.98, 7.16, WHITE, { c: 0.01 }); } // a white rain pipe at its left end
  awning(m, 12.35, 15.45, O + 0.02); awning(m, 15.65, 19.2, O + 0.02);
  m.wall(B, { u0: -S, u1: -JOIN, o: -REAR, y0: FOOT, top: [[-S, LOW - 0.02], [-JOIN, LOW - 0.02]], look: BACK }); wing(m, [16.25, 9.25], [13.85, 8.35], [18.85, 8.3], -17.7, { end: [], low: [sash(8.2, 9.0, 7.15, 8.05)] }, 57); flatRoom(m, F, JOIN + 0.5, 13.85, 6.0, 17.5, FOOT, 7.0, BACK, [sash(-13, -12.1, 5.1, 6.2)]);
  // the stack where the shop ends, pale, with a beige pot (P365, P112)
  shaft(m, F, 19.75, 20.45, -1.8, -1.0, 9.8, 11.8, of('concrete', 0x827d73)); pot(m, F, 20.08, -1.4, 11.8, 0.55, of('concrete', 0xb39a7c));
  m.flat(F, [[JOIN + 0.03, 0, YARD - 0.16], [S, 0, YARD - 0.16], [S, 2.9, YARD - 0.27], [JOIN + 0.03, 2.9, YARD - 0.27]], [0, 0, 1], PAVE); if (some) block(m, F, JOIN + 0.03, S, 2.9, 3.05, YARD - 0.7, YARD - 0.26, CEMENT, { c: 0.02 });
}
// A blind on two folding arms: stripes of rose and white, a scalloped edge hanging from its front rail (P365).
function awning(m, a, b, o) {
  const near = m.level > 2, fine = m.level > 1, O = o + 1.25, y0 = 6.86, y1 = 6.2, ROSE = of('render', 0xd79a9c), PALE = of('render', 0xefe6df), n = fine ? Math.round((b - a) / 0.14) : 1;
  for (let i = 0; i < n; i++) { const p = a + ((b - a) * i) / n, q = a + ((b - a) * (i + 1)) / n, look = fine ? (i % 2 ? PALE : ROSE) : of('render', 0xe3c4c0); m.flat(F, [[p, o, y0], [q, o, y0], [q, O, y1], [p, O, y1]], [0, y0 - y1, O - o], look); m.flat(F, [[p, o, y0 - 0.01], [q, o, y0 - 0.01], [q, O, y1 - 0.01], [p, O, y1 - 0.01]], [0, 0, -1], look); if (fine) for (const s of [1, -1]) m.flat(F, near ? [[p, O, y1], [q, O, y1], [q, O, y1 - 0.12], [(p + q) / 2, O, y1 - 0.2], [p, O, y1 - 0.12]] : [[p, O, y1], [q, O, y1], [q, O, y1 - 0.16], [p, O, y1 - 0.16]], [0, s, 0], look); }
  if (near) { m.mesh.bar(F.at(a, O - 0.02, y1), F.at(b, O - 0.02, y1), 0.022, WHITE, 6); for (const u of [a + 0.3, b - 0.3]) { m.mesh.bar(F.at(u, o, 6.35), F.at(u + 0.35, (o + O) / 2, 6.28), 0.016, WHITE, 5); m.mesh.bar(F.at(u + 0.35, (o + O) / 2, 6.28), F.at(u, O - 0.03, 6.19), 0.016, WHITE, 5); } }
}

export const RIVIERA_HOUSE = { 992434246: made(riviera), 992434247: made(shop) };

// Harry's Lookout on Garrison Hill, Hugh Town (OpenStreetMap 992434112): a white house built into the bank, one storey to the path above and two to the lane below, its north gable hung with grey sheet metal.
// Read from P1385 (the lane side and north gable) and P1422 (the path side), both as it has looked since it was rebuilt, and P464 (from the beach, 2015); the cameras solved together with the laser survey.
// Judged: the south gable, the south side of the wing, the rooflights' exact places on the lane side, and how the garden runs on behind the hedge.
// u runs along the path side from its north (left-hand) end, o out to the path, so what looks down to the lane has o below nought; metres over mean sea level.
import { chance } from '../kit.js';
import { Frame, lin } from '../parts.js';
import { lichen } from '../recipes.js';
import { built, flipped, gloss, hexes, landTable, lineAt, of, outward, turnedAt, xz } from '../kit/basics.js';
import { bentPipe, cagedLamp, meterBox, ovalBoard, telegraphPole } from '../kit/fittings.js';
import { lettering } from '../kit/lettering.js';
import { deck } from '../kit/ground.js';
import { grow, hedgeAlong, leafMound, set } from '../kit/planting.js';
import { mossClumps } from '../kit/roofs.js';
import { gabledBlock, laidFlank, laidWall, seamedWall } from '../kit/walls.js';
import { casement } from '../kit/windows.js';
import { looseStone } from '../kit/yardwalls.js';

const F = new Frame(103.17, -645.67, 0.1818, 0.9833), B = F.back(0, 0), STEP = 4, L = 11.75, W = 5.02, MID = -2.41, FOOT = 15.9;
const WALL = of('render', 0xf5f2ec), WHITE = gloss(0xf3f4f2), BLACK = gloss(0x1e2023, 'black'), METAL = gloss(0x8d99a1, 'grey', 120), SILL = of('slate', 0x59666d), YELLOW = gloss(0xe6b233, 'cream'), OCHRE = gloss(0xc97a1d, 'brown'), BROWN = of('concrete', 0x8c7a6c), SLATE = of('slate', 0x9a958d), CREST = of('concrete', 0x5d463c), LEAD = of('concrete', 0x55636b), STAINED = of('concrete', 0x513630);
const SLATES = { slate: [0x9f9b94, 0xaba69c, 0x8f8b85, 0xb5b0a5], growth: [0xa59c6c, 0x6d6d4a, 0xb0a98c, 0x5d6044], wide: 0.24, gauge: 0.16, vary: 0.16, grown: lichen({ ridge: 0.3, all: 0.14, seed: 5 }) };
const light = (u0, u1, y0, y1, split = [], more) => casement(u0, u1, y0, y1, split.length === 1 ? { split: [], grid: [2, 1] } : { split }, { paint: WHITE, frame: 0.055, deep: 0.13, ledge: SILL, ...more });
// the path side
const PATH = [light(1.48, 1.95, 20.15, 21.05, [], { ajar: 0 }), light(5.22, 5.8, 20.15, 21.08, [0.5])], DOOR = { u0: 3.16, u1: 3.96, y0: 19.0, y1: 21.05, style: 'door', leaf: 'slit', pane: [0.15, 1.47, 1.7], boarded: true, metal: BLACK, paint: YELLOW, frame: WHITE, deep: 0.07, sill: false };
// the lane side and the gable, whose places are o
const LANE = [light(0.97, 1.47, 20.05, 21.0), light(0.87, 1.45, 17.95, 18.97, [0.5])], UPPER = light(5.15, 5.7, 20.1, 21.12, [], { style: { split: [], vent: [0.72] } }), GABLE = [light(-3.3, -1.44, 20.3, 21.27, [0.36, 0.68], { deep: 0.2, ledge: false }), light(-2.85, -1.95, 17.92, 18.97, [0.5], { deep: 0.15 })];
const CLAD = 20.25;

function house(m) {
  const fine = m.level > 1, near = m.level > 2, w = (holes = [], more) => ({ look: WALL, holes, ...more }), roof = { cover: SLATE, slates: SLATES, crest: CREST, fascia: WHITE, spout: BLACK, barge: { look: WHITE, high: 0.16 }, foot: FOOT };
  gabledBlock(m, F, { ...roof, u0: 0, u1: STEP, ridge: [MID, 22.56], front: { o: 0, eave: [0.14, 21.3] }, back: { o: -W, eave: [-W - 0.14, 21.24] }, over: [0.17, 0], seed: 3, walls: { front: w([PATH[0], DOOR]), back: w(LANE), left: w(GABLE) } });
  gabledBlock(m, F, { ...roof, u0: STEP, u1: L, ridge: [MID, 22.83], front: { o: 0, eave: [0.14, 21.6] }, back: { o: -W, eave: [-W - 0.14, 21.54] }, over: [0.07, 0.15], seed: 14, walls: { front: w([PATH[1]]), back: w([UPPER]), left: w([], { foot: 21 }), right: w() } });
  // the sheet metal over the gable, from the head of the lower storey up to the verge
  const g = F.across(0, 0, -1), fall = (o) => 22.5 - (o > MID ? 0.494 : 0.48) * Math.abs(o - MID) - 0.05;
  seamedWall(m, g, { u0: -W, u1: 0, o: 0.03, y0: CLAD, top: [[-W, fall(-W)], [MID, fall(MID)], [0, fall(0)]], holes: [GABLE[0]], from: -W + 0.15, look: METAL, seed: 2 });
  if (fine) m.box(g, GABLE[0].u0 - 0.03, GABLE[0].u1 + 0.03, -0.15, 0.06, GABLE[0].y0 - 0.03, GABLE[0].y0, METAL, { under: true });
  // rooflights, two to each side
  for (const [a, b, ridge, e, y] of [[1.85, 2.65, 22.56, 0.14, 21.3], [5.45, 6.25, 22.83, 0.14, 21.6], [0.6, 1.3, 22.56, -W - 0.14, 21.24], [6.25, 6.95, 22.83, -W - 0.14, 21.54]]) if (m.level > 0.5) m.skylight(F, { u0: a, u1: b, mid: MID, ridge, o: e, y, from: 0.3, to: 0.72 });
  if (near) for (const [list, y] of [[[[0.8, -0.5, 0.3, 4], [3.2, -0.35, 0.3, 5]], 21.37], [[[4.8, -0.4, 0.3, 4], [7.4, -0.5, 0.4, 5], [9.6, -0.35, 0.3, 4]], 21.67]]) mossClumps(m, F, list, (o) => y - 0.494 * o, { seed: 4 });
  // the path side: a lamp, the name on its slate, the meter's box, a brown plinth
  cagedLamp(m, F, 2.65, 20.93); meterBox(m, F, 6.3, 6.73, 19.3, 19.85);
  if (fine) {
    ovalBoard(m, F, 4.6, 20.95, null, { wide: 0.4, high: 0.25, look: of('slate', 0x4e403a) });
    for (const [n, y, h, long] of [['harrys lookout harrys', 20.985, 0.055, 0.21], ['harrys lookout lookout', 20.89, 0.055, 0.25]]) lettering(m, F, n, { mid: 4.6, o: 0.028, y, high: h, wide: long, look: WHITE });
    m.box(F, STEP - 0.02, L, -0.01, 0.014, 18.4, 19.12, BROWN, { under: true }); bentPipe(m, F, [[6.42, 0.05, 19.32], [6.42, 0.05, 18.9]], WHITE, 0.025);
    bentPipe(m, F, [[4.37, 0.0, 19.22], [4.37, 0.13, 19.22], [4.37, 0.13, 18.9]], WHITE, 0.035); m.box(F, 3.43, 3.69, -0.05, -0.022, 19.84, 19.93, BLACK, { under: true }); m.box(F, 3.1, 4.02, 0, 0.05, 18.95, 19.01, WHITE, { under: true });
    bentPipe(m, F, [[0.1, 0.2, 21.2], [0.1, 0.07, 21.0], [0.1, 0.07, 17.3]], BLACK, 0.037);
  }
  // the lane side: the pipe where the roof steps
  bentPipe(m, B, [[-4.06, W + 0.2, 21.45], [-4.06, W + 0.2, 21.25], [-4.12, W + 0.07, 21.0], [-4.12, W + 0.07, 19.75]], BLACK, 0.037);
}

// The box that stands out of the upper floor on the lane side, grey like the gable, its window in its face
const BAY = { a: 5.8, b: 8.35, o: -W - 0.75, y0: 19.75, y1: 21.28 };
function bay(m) {
  const { a, b, o, y0, y1 } = BAY, win = light(a + 0.75, b - 0.12, 20.1, 21.08, [0.5], { ledge: false, deep: 0.06 });
  seamedWall(m, B, { u0: -b, u1: -a, o: -o, y0, top: [[-b, y1], [-a, y1]], holes: [], look: METAL, seed: 5 }); m.window(B, -o + 0.03, { ...flipped(-1, [win])[0], frame: 0.07 });
  for (const [u, way] of [[a, -1], [b, 1]]) { const { g, s } = outward(F, u, way); seamedWall(m, g, { u0: Math.min(s * o, s * -W), u1: Math.max(s * o, s * -W), y0, top: [[Math.min(s * o, s * -W), y1], [Math.max(s * o, s * -W), y1]], look: METAL, seed: 8 }); }
  m.box(F, a - 0.07, b + 0.07, o - 0.08, -W + 0.1, y1, y1 + 0.1, LEAD, { under: true, back: true });
}

// The low wing toward the lane, and the lean-to with the front door in the corner between
const WING = { a: 3.73, b: 7.48, o: -9.97, top: 19.3 }, LEAN = { a: 2.35, o: -6.11 };
function wing(m) {
  const fine = m.level > 1, near = m.level > 2, { a, b, o, top } = WING, E = B, low = top - 0.02;
  laidFlank(m, F, a, -1, { o0: o, o1: -W, y0: FOOT, top: low }, { look: WALL, holes: [light(o + 1.4, o + 3.17, 17.68, 18.7, [0.34, 0.67])] }, 2); laidFlank(m, F, b, 1, { o0: o, o1: -W, y0: FOOT, top: low }, { look: WALL }, 2);
  laidWall(m, E, { u0: -b, u1: -a, o: -o, y0: FOOT, top: [[-b, low], [-a, low]] }, { look: WALL, holes: [light(b - 3.1, b - 1.85, 17.68, 18.72, [0.5])] }, -1, 3);
  // its roof: nearly flat, slates gone to moss along the edge, white boards and a black gutter under them
  const e = 0.16, y = (q) => top + 0.1 + 0.05 * Math.min(1, (q - o) / 2); m.flat(F, [[a - e, o - e, y(o) - 0.02], [b + e, o - e, y(o) - 0.02], [b + e, -W, y(-W) + 0.1], [a - e, -W, y(-W) + 0.1]], [0, 0, 1], { ...of('slate', 0x6a6459), whole: true });
  m.box(F, a - e, b + e, o - e, -W, top - 0.06, top + 0.085, WHITE, { under: true });
  if (fine) { for (const [f, u0, u1, q] of [[E, -b - e, -a + e, -o + e], [F.across(a, 0, -1), o - e, LEAN.o - 0.1, e]]) m.box(f, u0, u1, q - 0.02, q + 0.1, top - 0.02, top + 0.07, BLACK, { under: true }); bentPipe(m, F.across(a, 0, -1), [[LEAN.o - 0.35, 0.12, top], [LEAN.o - 0.35, 0.06, top - 0.3], [LEAN.o - 0.35, 0.06, 17.1]], BLACK, 0.037); }
  if (near) for (let i = 0; i < 46; i++) { const k = i / 46, along = k < 0.45, u = along ? a - e + 0.06 : a - e + ((k - 0.45) / 0.55) * (b - a + 2 * e), q = along ? o - e + (k / 0.45) * (LEAN.o - o) : o - e + 0.06, s = 0.07 + 0.09 * chance(i * 3.3); m.flat(F, Array.from({ length: 7 }, (_, j) => [u + s * 1.3 * Math.cos(j * 0.9), q + s * Math.sin(j * 0.9), top + 0.11 + 0.02 * chance(i)]), [0, 0, 1], { ...of('render', 0), color: lin([0x5d5a33, 0x6b5d3a, 0x4e5230][i % 3]) }); }
  // the lean-to
  const { a: c, o: d } = LEAN, hi = 19.86, lo = 19.3, slope = (q) => hi + ((lo - hi) * (-W - q)) / (-W - d);
  laidFlank(m, F, c, -1, { o0: d, o1: -W, y0: FOOT, top: [[d, lo - 0.05], [-W, hi - 0.05]] }, { look: WALL, holes: [light(d + 0.25, d + 0.57, 17.98, 18.9)] }, 4);
  laidWall(m, E, { u0: -a, u1: -c, o: -d, y0: FOOT, top: [[-a, lo - 0.05], [-c, lo - 0.05]] }, { look: WALL, holes: [{ u0: 2.78, u1: 3.56, y0: 17.0, y1: 19.02, style: 'door', leaf: 'farm', panes: [2, 3], metal: BLACK, paint: OCHRE, frame: OCHRE, deep: 0.1, sill: false }] }, -1, 5);
  const q = d - 0.13, edge = (u0, u1) => [[u0, q, slope(q)], [u1, q, slope(q)], [u1, -W, hi], [u0, -W, hi]]; m.flat(F, edge(c - 0.1, a).map(([u, p, v]) => [u, p, v + 0.06]), [0, -0.45, 0.9], { ...LEAD, whole: true }); m.flat(F, edge(c - 0.1, a).map(([u, p, v]) => [u, p, v - 0.06]), [0, 0.45, -0.9], WHITE);
  m.flat(F, [[c - 0.1, q, slope(q) - 0.14], [c - 0.1, -W, hi - 0.14], [c - 0.1, -W, hi + 0.06], [c - 0.1, q, slope(q) + 0.06]], [-1, 0, 0], WHITE); m.flat(F, [[c - 0.1, q, slope(q) - 0.12], [a, q, slope(q) - 0.12], [a, q, slope(q) + 0.06], [c - 0.1, q, slope(q) + 0.06]], [0, -1, 0], WHITE);
  if (fine) { const n = F.across(c, 0, -1); m.flat(n, [[q, 0.115, slope(q) + 0.03], [-W, 0.115, hi + 0.03], [-W, 0.115, hi + 0.1], [q, 0.115, slope(q) + 0.1]], [0, 1, 0], LEAD); m.box(E, -a, -c + 0.1, -q, -q + 0.09, slope(q) - 0.03, slope(q) + 0.05, BLACK, { under: true }); cagedLamp(m, n, d + 0.06 + 0.02, 18.86); m.box(E, -3.62, -2.72, -d, -d + 0.35, 16.6, 16.98, BROWN, { under: true }); }
}

// The bridge to the yellow door over the sunk strip before the wall, its stained rail, and the concrete path along the bank
const LAND = landTable([-1, 1, 3, 5, 8, 12.5], [0, 1.3, 4], [[18.2, 18.35, 18.5], [18.6, 18.75, 18.8], [19.02, 19.04, 19.04], [19.03, 19.03, 19.04], [19.05, 19.05, 19.1], [19.2, 19.2, 19.25]].reduce((t, r) => (r.forEach((v, j) => (t[j] ??= []).push(v)), t), []));
function path(m) {
  const fine = m.level > 1, look = of('concrete', 0xb3aca0), n = m.level > 1 ? 9 : 3;
  const strip = (u0, u1, o0, o1, k) => { for (let i = 0; i < k; i++) { const a = u0 + ((u1 - u0) * i) / k, b = u0 + ((u1 - u0) * (i + 1)) / k; m.flat(F, [[a, o0, LAND(a, o0)], [b, o0, LAND(b, o0)], [b, o1, LAND(b, o1)], [a, o1, LAND(a, o1)]], [0, 0, 1], look); for (const [o, s] of [[o0, -1], [o1, 1]]) m.flat(F, [[a, o, LAND(a, o) - 1.1], [b, o, LAND(b, o) - 1.1], [b, o, LAND(b, o)], [a, o, LAND(a, o)]], [0, s, 0], look); } };
  strip(-0.6, 3.97, 1.6, 3.3, n); strip(3.97, L + 0.6, 0.0, 3.3, n); m.flat(F, [[3.97, 0, 17.6], [3.97, 1.6, 17.6], [3.97, 1.6, 19.02], [3.97, 0, 19.02]], [-1, 0, 0], look); m.flat(F, [[-0.6, 1.6, 17], [-0.6, 3.3, 17], [-0.6, 3.3, LAND(-0.6, 3.3)], [-0.6, 1.6, LAND(-0.6, 1.6)]], [-1, 0, 0], look);
  if (m.level < 1) return; deck(m, F, [[2.8, 0], [3.97, 0], [4.3, 1.62], [3.36, 1.62]], 19.05, { deep: 0.14, tones: [0x75625a, 0x806b61, 0x6a5850] });
  const rail = (line) => m.railing(F, line, 19.06, { high: 1.0, gap: 0.115, board: 0.045, look: STAINED }); rail([[2.86, 0.06], [3.38, 1.6]]); rail([[3.38, 1.6], [2.2, 1.66]]);
  if (fine) { for (const [u, o] of [[2.88, 0.1], [3.38, 1.6], [2.2, 1.66]]) m.box(F, u - 0.045, u + 0.045, o - 0.045, o + 0.045, 18.7, 20.08, STAINED, { back: true }); m.box(F, 3.2, 3.95, 0.12, 0.62, 19.055, 19.07, of('concrete', 0x232325), { under: true }); }
}

// Below it: boulders set on the garden wall's head, the clipped hedge, the great cabbage palm by the wing's corner
// The garden's wall to the lane: old rubble flush in its mortar, white with lichen, under a rounded head of cement; u from its east end, which is the left as one stands in the lane
const ROCKS = [[1.72, 0.22, 0.17], [1.92, 0.15, 0.12], [2.16, 0.26, 0.16], [2.37, 0.1, 0.14], [2.51, 0.12, 0.1], [2.65, 0.12, 0.09]], LINE = [[0, 16.42], [0.86, 16.5], [1.7, 16.61], [2.9, 16.81], [5, 17.1], [8, 17.43], [14.5, 17.95]], LANE_WALL = new Frame(116.1, -649.12, -1, 0);
function laneWall(m) {
  const fine = m.level > 1, tones = hexes([0x8f776c, 0x7f6a62, 0x9a847a, 0x876f63, 0x74635d, 0x9c877a, 0x8f7469]), stone = { tones, mortar: of('concrete', 0x8b7f73), high: [0.2, 0.36], split: 0.15, swell: 0, look: of('coursed', 0x80706a) }, face = { hewn: { tones, mortar: of('concrete', 0x6f655e), high: [0.12, 0.26], long: [0.8, 1.9], slips: 0.5, joint: 0.022, fit: true, pale: 0.55, moss: 0.05, cell: 0.1 }, stone, look: stone.look };
  laidWall(m, LANE_WALL, { u0: 0, u1: 14.5, y0: 13.6, top: LINE }, face, 1, 6); laidWall(m, LANE_WALL.back(0, 0), { u0: -14.5, u1: 0, o: 0.5, y0: 15.2, top: LINE.map(([u, y]) => [-u, y]).reverse() }, { look: stone.look }, -1, 7); laidFlank(m, LANE_WALL, 0, -1, { o0: -0.5, o1: 0, y0: 13.6, top: 16.42 }, { look: stone.look }, 8);
  const cap = of('concrete', 0x8e857c), pts = fine ? [[0.012, -0.03], [-0.01, 0.025], [-0.12, 0.055], [-0.36, 0.055], [-0.49, 0.025], [-0.512, -0.03]] : [[0.02, -0.02], [0.02, 0.05], [-0.52, 0.05], [-0.52, -0.02]], n = fine ? 30 : 4, y = lineAt(LINE);
  for (let i = 0; i < n; i++) { const a = (14.5 * i) / n, b = (14.5 * (i + 1)) / n, tone = 0.9 + 0.2 * chance(i * 3.7), wob = (k) => (fine ? 0.02 * (chance(k * 5.3) - 0.5) : 0); for (let j = 1; j < pts.length; j++) { const [p, h] = pts[j - 1], [q, k] = pts[j]; m.flat(LANE_WALL, [[a, p, y(a) + h + wob(i)], [b, p, y(b) + h + wob(i + 1)], [b, q, y(b) + k + wob(i + 1)], [a, q, y(a) + k + wob(i)]], [0, (h + k) / 2 > 0.04 ? 0 : p + q > -0.5 ? 1 : -1, (h + k) / 2 > 0.04 ? 1 : 0.5], { ...cap, color: cap.color.map((v) => v * tone), whole: true }); } }
}

// The palm limb by limb, as P1385 has it: one stem, two boughs, and a head on every end, last year's flowers still among the leaves
function palm(m) {
  if (m.level < 1) return; const P = 2.25, BARK = of('concrete', 0x7f715f), near = m.level > 2, fine = m.level > 1, limb = (a, b, r) => m.mesh.bar(F.at(...a), F.at(...b), r, BARK, near ? 11 : 4);
  const fork = [P, -10.29, 18.2], left = [P - 0.1, -10.66, 19.35], right = [P + 0.15, -9.66, 19.7]; limb([P, -10.24, 15.9], [P, -10.26, 17.1], 0.235); limb([P, -10.26, 17.0], fork, 0.205); limb([P, -10.3, 18.05], left, 0.115); limb([P, -10.24, 18.05], right, 0.14);
  const heads = [[2.1, -11.65, 21.0, 1.55, left], [2.5, -11.0, 21.4, 1.6, left], [1.7, -11.0, 20.35, 1.45, left], [2.35, -9.35, 21.9, 1.8, right], [2.7, -8.45, 21.35, 1.7, right], [1.9, -9.05, 19.95, 1.15, right], [2.8, -10.15, 21.1, 1.6, right]];
  if (fine) for (const [u, o, y, , from] of heads) limb([from[0], from[1], from[2] - 0.08], [u, o, y - 0.05], 0.075);
  set(m, F, heads.filter((h, i) => fine || i % 2 === 0).map(([u, o, y, size], i) => ['darkcrown', u, o, y, size * (fine ? 1 : 1.2), i * 1.7]));
  if (fine) set(m, F, [[2.0, -11.6, 21.75], [2.4, -11.2, 22.15], [2.2, -10.7, 21.9], [2.4, -9.7, 22.35], [2.3, -9.2, 22.75], [2.6, -8.3, 22.1], [2.7, -8.8, 22.3]].flatMap(([u, o, y], i) => (near ? [0, 1, 2] : [0]).map((k) => ['tanplume', u + 0.25 * (chance(i + k * 3.1) - 0.5), o + 0.5 * (chance(i * 2.3 + k) - 0.5), y + 0.35 * (chance(i * 1.7 + k * 5) - 0.5), near ? 0.3 : 0.5, i + k])));
}

function garden(m) {
  const near = m.level > 2; grow(m, 'harryslookout');
  hedgeAlong(m, F, [[2.95, -10.7], [2.95, -7.45]], 16.5, { high: 1.5, wide: 1.0, tint: [0x4c632c, 0x5a7236, 0x425726, 0x688040], under: 0x2c3c1c, leaf: 1, coat: 1.2 });
  palm(m);
  const [x, z] = xz(F, 2.0, 3.9); telegraphPole(m, [x, z], 17.9, 27.25, { turn: 0.5 });
  // on the wall's head: small boulders, rosettes of houseleek trees and their yellow spikes
  if (m.level < 2) return; const head = lineAt(LINE), stones = hexes([0x86776a, 0x94795a, 0x8f8278, 0x7d736c]); ROCKS.forEach(([u, l, h], i) => looseStone(m, turnedAt(LANE_WALL, u, -0.24, 0.3 + i), head(u) + 0.03, { l, w: l * 0.75, h: h + 0.02 }, { ...of('concrete', 0), color: stones[i % 4] }, i + 3));
  set(m, LANE_WALL, [[0.86, -0.2], [1.0, -0.33], [1.12, -0.16], [1.27, -0.3], [1.4, -0.2], [1.52, -0.34], [0.7, -0.3], [1.98, 0.06, -0.12], [3.05, -0.05], [3.5, -0.08]].map(([u, o, d = 0.02], i) => ['greenaeonium', u, o, head(u) + d + 0.05, [0.3, 0.26, 0.32, 0.24, 0.28, 0.25, 0.3, 0.24, 0.1, 0.1][i], i * 1.9]));
  for (const [u, o, h] of [[0.94, -0.45, 0.5], [1.3, -0.45, 0.42], [0.8, -0.6, 0.45]]) leafMound(m, [...xz(LANE_WALL, u, o), head(u) + 0.06], 0.085, h, { looks: hexes([0x8d9a3c, 0xa3a03a]).map((color) => ({ ...of('render', 0), color })), flowers: 0.8, flower: hexes([0xd9c02e, 0xe6d04a]).map((color) => ({ ...of('render', 0), color })), many: near ? 2600 : 900, size: 0.03, petal: 0.03, inside: of('render', 0x9a9634), seed: 7 });
}
export const HARRYS_LOOKOUT = { 992434112: built(house, bay, wing, path, laneWall, garden) };

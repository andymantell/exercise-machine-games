// The Reading Room and Doctor's Cottage, Tresco: one old meeting house with a hipped roof of dark slates, lean-tos round three sides of it, two gardens; and Nurses, the long low cottage across the lane.
// Read from P1285 (over its north-east corner), P1207 (over its west side), P1284 (the east garden), P1203 (from far to the east, newer) and P1101 (the front door side, newer), solved together with the laser survey (photo-tools/house).
// M: u along the meeting house's front from west to east, o out to the south, where the lane runs. N: u along Nurses' lane side from east to west, o out to the north, so the two look at each other. Metres over mean sea. Plants, paths and the ground: tools/scenery/own/readingroom.json.
// Judged: the garden room's north half (behind palms in P1207), Nurses' south side and its low store's far side, which no photograph shows: those walls are left without openings. The words on the name slate by the gate can't be read, so it is left bare.
import { Frame } from '../parts.js';
import { block, glazing } from '../kit.js';
import { lichen } from '../recipes.js';
import { built, gloss, hexes, of, outward, tint, xz } from '../kit/basics.js';
import { plainPot } from '../kit/chimneys.js';
import { bentPipe, dishAt, telegraphPole, wallDish, wire } from '../kit/fittings.js';
import { binStore, boatBench, cushionBox, kettleGrill, steamer, sunshade, teakChair, teakTable } from '../kit/furniture.js';
import { bigFlags, deck, drainCover, flagPath, flags } from '../kit/ground.js';
import { flowerSpire, grow, growShrubs, mat, palmTree, plumedPalm } from '../kit/planting.js';
import { bargeLine, capTiles, crest, eaveBoards, paleRuns, slateSlope, slateVent, vergeBed } from '../kit/roofs.js';
import { granitePier, lichenRounds, wallFace, wallFlank, wallRear } from '../kit/walls.js';
import { boxSash, casement, oakLight } from '../kit/windows.js';
import { boulderCope, dryWall, palingGate, plankRail, roughWall } from '../kit/yardwalls.js';

const M = new Frame(-966.89, -5387.83, 0.9943, 0.1067), N = new Frame(-934.29, -5381.35, -0.9946, 0.1037);
const GREEN = gloss(0x14432a, 'green'), BLACK = gloss(0x24262a, 'black'), WHITE = gloss(0xf1f2f1), OAK = of('boards', 0xa8763f), CEMENT = of('render', 0x827e76), DASH = of('render', 0x8f8a80), BUFF = of('render', 0xa39781), LEAD = of('concrete', 0x6b7074), SILL = of('slate', 0x44484c), FELT = of('render', 0x10302a), LIMED = of('render', 0xd9d8d2);
// the meeting house's blocks of brown, grey and pink granite; the same laid rougher for the garden's walls; Nurses' greyer and smaller ones
const BLOCKS = { tones: hexes([0x736b62, 0x7c746a, 0x68615a, 0x837b71, 0x776c61, 0x635d57, 0x888077, 0x7a6b61]), look: of('coursed', 0x776c62), mortar: of('concrete', 0x60584f), high: [0.14, 0.3], long: [0.2, 0.6], rag: 0.026, joint: 0.002, swell: 0.005, rough: 0.009, split: 0.45, vary: 0.24 };
const FIELD = { ...BLOCKS, tones: hexes([0x94867a, 0x85776b, 0xa09284, 0x786c61, 0x98887a, 0x8b7e72, 0xa8998b]), look: of('coursed', 0x93826e), high: [0.1, 0.27], long: [0.15, 0.55], rag: 0.05, joint: 0.004, swell: 0.012, rough: 0.014, split: 0.5 };
const GREY = { ...BLOCKS, tones: hexes([0x7f7a72, 0x8a847b, 0x747069, 0x918b80, 0x6d6861, 0x867c70]), look: of('coursed', 0x807a71), high: [0.11, 0.23], long: [0.14, 0.42] };
const SLATES = { slate: [0x383e47, 0x3c424b, 0x353b44, 0x3f454e], growth: [0x6f5a3c, 0x635b48, 0x7a5f38, 0x5a5a50], thick: 0.02, vary: 0.13 }, OLD = { slate: [0x57504a, 0x5f5750, 0x4f4944, 0x665e56], growth: [0x7b6d50, 0x6d6450, 0x857556, 0x625c4c], thick: 0.022, vary: 0.18 };
const level = (a, b, y) => [[a, y], [b, y]], glass = (u0, u1, y0, y1, style, more) => casement(u0, u1, y0, y1, style, { ledge: SILL, ...more }), barred = { split: [0.5], vent: [0.52, 0.52] };

// The roof's lines: the ridge, its feet before and behind, the two hipped ends, and the lean-tos' eaves.
const R = { o: -3.96, y: 22.45, w: 4.1, e: 9.88 }, S = [0.22, 19.44], B = [-7.92, 19.6], HIP = 20.03, W = 0.87, E = 13.11, NE = [17.0, -12.35, 17.75], NW = [-2.8, -12.35, 17.75], HEAD = 19.5;
const gold = (seed, all = 0.03, ridge = 0.18) => lichen({ ridge, all, seed }), slates = (seed, more) => ({ kind: SLATES, gold: gold(seed), seed, wide: 0.3, gauge: 0.22, eave: GREEN, lip: 0.22, ...more });
const hip = (inner, outer, run) => { const k = Math.hypot(3.36, 3.36 * ((R.y - S[1]) / (S[0] - R.o))); return (v) => inner + ((outer - inner) * Math.min(v, k)) / k; }, KNEE = Math.hypot(3.36, 2.42);
const eastLean = (u) => 19.58 - (1.83 * (u - 13)) / 4, westLean = (u) => 19.58 - (1.78 * (0.9 - u)) / 3.7, northLean = (o) => 19.6 - 0.4176 * (-7.92 - o);

function meetingHouse(m) {
  const f = M, fine = m.level > 1, near = m.level > 2, { g: gw, s: sw } = outward(f, 0, -1), { g: ge, s: se } = outward(f, 0, 1);
  // the front, in one plane from the gate to the lean-to's far corner, its head falling with the lean-to
  const sashes = [boxSash(4.58, 5.76, 16.75, 18.49, 3, { deep: 0.14, head: true, ledge: SILL }), boxSash(8.72, 9.76, 16.75, 18.49, 3, { deep: 0.14, head: true, ledge: SILL }), boxSash(13.2, 13.95, 17.66, 18.83, 2, { deep: 0.14, ledge: SILL, style: { grid: [2, 2] } })];
  wallFace(m, f, { u0: 1.0, u1: 16.82, y0: 15.3, top: [[1.0, HEAD], [13.05, HEAD], [13.1, eastLean(13.1) - 0.07], [16.82, eastLean(16.82) - 0.07]], holes: sashes, stone: BLOCKS, seed: 3 });
  wallFlank(m, f, 1.0, -1, { o0: -7.9, o1: 0, y0: 15.3, top: [[-7.9, 19.56], [-7.3, 19.96], [-0.6, 19.96], [0, HEAD]], stone: BLOCKS, seed: 5 });
  wallFlank(m, f, 13.0, 1, { o0: -7.9, o1: 0, y0: 19.2, top: [[-7.9, 19.56], [-7.3, 19.96], [-0.6, 19.96], [0, HEAD]], stone: BLOCKS, seed: 7 });
  // the east end: stone as far as its door, pebbledash from there round the whole north side
  const door = { u0: -5.83, u1: -4.85, y0: 15.85, y1: 17.55, style: 'door', leaf: 'twin', paint: WHITE, frame: WHITE, sill: false, deep: 0.2, step: false }, glazed = { ...casement(-5.83, -4.85, 15.87, 17.55, { split: [], grid: [2, 1], vent: [0.5] }), deep: 0.2, frame: 0.11 };
  wallFlank(m, f, 16.82, 1, { o0: -4.85, o1: 0, y0: 15, top: 17.68, holes: [glass(-3.7, -2.3, 16.1, 17.42, barred)], stone: BLOCKS, seed: 9 });
  wallFlank(m, f, 16.82, 1, { o0: -12.17, o1: -4.85, y0: 14.6, top: 17.68, look: DASH, holes: [fine ? glazed : door, glass(-7.25, -6.72, 16.7, 17.45, { split: [], vent: [0.5] }), glass(-11.17, -9.9, 16.13, 17.45, barred)] });
  wallRear(m, f, { u0: -2.6, u1: 16.82, o: -12.17, y0: 14.3, top: level(-2.6, 16.82, 17.68), look: DASH, holes: [glass(-1.6, -0.4, 16.15, 17.4, barred), glass(3.6, 4.75, 16.15, 17.4, barred), { ...casement(6.25, 7.05, 15.35, 17.35, { split: [], grid: [2, 1], vent: [0.5] }), frame: 0.1 }, glass(8.25, 9.35, 16.15, 17.4, barred), glass(14.95, 15.65, 16.5, 17.4, { split: [], vent: [0.5] })] });
  // the slates: a hipped roof over the old room, and a flatter skirt of lean-tos round it
  slateSlope(m, f, { top: [R.o, R.y], foot: S, left: hip(R.w, 0.92), right: hip(R.e, 13.15), knees: [KNEE], ...slates(11) });
  slateSlope(m, f, { top: [R.o, R.y], foot: B, left: hip(R.w, W), right: hip(R.e, E), knees: [KNEE], ...slates(12), trough: false, lip: 0.02 });
  for (const [g, s, out, foot, seed] of [[gw, sw, -R.w, -W, 13], [ge, se, R.e, E, 14]]) { const run = Math.hypot(foot - out, R.y - HIP), a = [s * (R.o - 0.02), s * -7.32], b = [s * (R.o + 0.02), s * -0.6], [l, r] = s > 0 ? [a, b] : [b, a]; slateSlope(m, g, { top: [out, R.y], foot: [foot, HIP], left: (v) => l[0] + ((l[1] - l[0]) * v) / run, right: (v) => r[0] + ((r[1] - r[0]) * v) / run, ...slates(seed), lip: 0.2 }); }
  slateSlope(m, f, { top: B, foot: [NE[1], NE[2]], left: (v) => 0.9 - (3.7 * v) / Math.hypot(4.43, 1.85), right: (v) => 13 + (4 * v) / Math.hypot(4.43, 1.85), ...slates(15, { gold: gold(15, 0.07, 0.05) }) });
  { const run = Math.hypot(4, 1.83), lo = (v) => se * (-7.92 - (4.43 * v) / run), hi = () => se * 0.12; slateSlope(m, ge, { top: [13.0, 19.58], foot: [NE[0], NE[2]], left: se > 0 ? lo : hi, right: se > 0 ? hi : lo, ...slates(16, { gold: gold(16, 0.06, 0.05) }) }); }
  // clay caps down every hip, none of them along a valley; a strip of lead where the skirt meets the walls
  const up = 0.05, ends = [[R.w, R.o, R.y + up], [R.e, R.o, R.y + up]]; capTiles(m, f, ...ends, { seed: 2 });
  for (const [end, u, seed] of [[ends[0], W, 3], [ends[1], E, 5]]) for (const o of [-0.6, -7.32]) capTiles(m, f, [u, o, HIP + up], end, { seed: seed + o });
  capTiles(m, f, [NE[0] - 0.05, NE[1] + 0.05, NE[2] + up], [13.0, B[0], B[1] + up], { seed: 9 }); capTiles(m, f, [NW[0] + 0.05, NW[1] + 0.05, NW[2] + up], [0.9, B[0], B[1] + up], { seed: 10 });
  if (m.level > 0.5) { for (const [g, s, d] of [[ge, se, 13.0], [gw, sw, -1.0]]) m.flat(g, [[s * -7.9, d + 0.02, 19.66], [s * 0.05, d + 0.02, 19.66], [s * 0.05, d + 0.16, 19.54], [s * -7.9, d + 0.16, 19.54]], [0, 1, 1], LEAD);
    // the boards up the front's two raking ends, and the lean-to's dark verge over the lane
    for (const [g, s, d] of [[gw, sw, -0.9], [ge, se, 13.17]]) bargeLine(m, g, [[s * -0.62, HIP + 0.03], [s * S[0], S[1] + 0.03]].sort((p, q) => p[0] - q[0]), d, 0.22, GREEN);
    bargeLine(m, f, [[13.02, eastLean(13.02) + 0.03], [17.0, eastLean(17) + 0.03]], 0.13, 0.2, BLACK); }
  // what stands on the roof
  const slope = (v) => [R.o - (3.96 * (4.879 - v)) / 4.879, B[1] + (2.85 * v) / 4.879], back = f.back(0, 0), lights = [[2.8, 3.65, 0.6, 0.815], [4.2, 5.1, 0.6, 0.815], [7.3, 8.15, 0.6, 0.815], [10.5, 11.3, 0.6, 0.815]];
  if (m.level > 0.5) { for (const [a, b, from, to] of lights) m.skylight(back, { u0: -b, u1: -a, mid: -R.o, ridge: R.y + 0.03, o: -B[0], y: B[1] + 0.03, from, to }); m.skylight(back, { u0: -7.5, u1: -6.45, mid: -B[0], ridge: B[1] + 0.03, o: -NE[1], y: NE[2] + 0.03, from: 0.06, to: 0.4 }); }
  for (const u of [5.45, 6.65]) { const [o, y] = slope(2.75); slateVent(m, f, u, o, y + 0.05, 0.72); } slateVent(m, f, 10.85, NE[1] + 0.5, northLean(NE[1] + 0.5) + 0.05, 0.42); slateVent(m, f, 15.3, -6.8, eastLean(15.3) + 0.05, 0.3);
  m.box(f, 6.2, 6.8, -3.7, -2.76, 21.3, 22.86, CEMENT, { back: true }); m.box(f, 6.05, 6.95, -3.85, -2.61, 22.86, 23.0, CEMENT, { back: true, under: true });
  if (fine) { m.box(f, 6.17, 6.83, -3.73, -2.72, 21.3, 21.78, LEAD, { back: true }); plainPot(m, f, 6.5, -3.5, 23.0, { high: 0.16, look: of('render', 0x8a4632) }); plainPot(m, f, 6.5, -2.98, 23.0, { high: 0.16, look: of('render', 0x6d3a2c) }); }
  paleRuns(m, f, { top: [R.o, R.y], foot: S, u0: 6.15, u1: 7.0, from: 1.55, to: 4.3, many: 34, seed: 4 });
  // pipes, cables and what is fixed to the walls
  if (m.level > 0.5) { m.pipe(back, -0.6, 12.17, 15, 17.7, BLACK); m.pipe(back, -11.4, 12.2, 15, 18.45, WHITE); bentPipe(m, f, [[13.22, -4.3, 20.0], [13.14, -4.3, 19.75], [13.9, -4.3, eastLean(13.9) + 0.06]], BLACK, 0.03); }
  if (!near) { if (fine) { m.box(ge, Math.min(se * -8.1, se * -7.7), Math.max(se * -8.1, se * -7.7), 16.82, 16.9, 16.15, 16.75, WHITE); m.box(ge, Math.min(se * -8.95, se * -8.55), Math.max(se * -8.95, se * -8.55), 16.82, 16.9, 16.15, 16.75, WHITE); m.box(f, 5.8, 7.0, 0, 0.5, 16, 16.6, of('concrete', 0x85796d)); } return; }
  wire(m, f, [[6.7, 0.03, 19.3], [6.68, 0.03, 17.6], [6.72, 0.03, 16.3]], BLACK, 0.014); wire(m, f, [[8.5, 0.03, 16.6], [8.48, 0.03, 16.3]], BLACK, 0.01); wire(m, f, [[8.55, 0.03, 16.6], [8.62, 0.05, 16.45], [8.56, 0.03, 16.2]], BLACK, 0.008); block(m, f, 8.43, 8.58, 0, 0.09, 16.58, 16.72, WHITE);
  for (const u of [6.28, 6.42]) block(m, f, u - 0.06, u + 0.06, 0, 0.13, 17.22, 17.36, BLACK); block(m, f, 1.15, 1.5, 0, 0.025, 17.53, 17.78, of('slate', 0x5b5f63)); // the name slate
  wallFace(m, f, { u0: 5.8, u1: 7.0, o: 0.5, y0: 16, top: level(5.8, 7.0, 16.52), stone: BLOCKS, seed: 21 }); for (const [u, way] of [[5.8, -1], [7.0, 1]]) wallFlank(m, f, u, way, { o0: 0, o1: 0.5, y0: 16, top: 16.52, stone: BLOCKS, seed: 22 + way }); block(m, f, 5.72, 7.05, 0, 0.58, 16.52, 16.59, SILL, { c: 0.01 }); block(m, f, 6.3, 6.95, 0.05, 0.5, 16.59, 16.72, of('concrete', 0x8c8071), { c: 0.03 }); m.box(f, 6.62, 6.92, 0.5, 0.515, 16.2, 16.44, of('concrete', 0xb08a63)); for (let i = 0; i < 4; i++) m.box(f, 6.64, 6.9, 0.515, 0.52, 16.225 + i * 0.053, 16.25 + i * 0.053, BLACK);
  lichenRounds(m, f, [[1.9, 18.3, 0.08], [2.6, 17.1, 0.05], [3.1, 18.9, 0.1], [3.9, 18.5, 0.06], [4.3, 17.2, 0.045], [6.2, 18.8, 0.09], [7.3, 18.1, 0.07], [7.9, 17.5, 0.1], [7.6, 18.95, 0.12], [8.3, 18.6, 0.055], [10.4, 18.2, 0.085], [11.2, 17.3, 0.06], [11.9, 18.7, 0.1], [12.4, 17.8, 0.05], [14.6, 17.6, 0.07], [15.4, 17.0, 0.08]]);
  for (const [a, b] of [[-8.1, -7.7], [-8.95, -8.55]]) { const [p, q] = [Math.min(se * a, se * b), Math.max(se * a, se * b)]; block(m, ge, p, q, 16.8, 16.9, 16.15, 16.75, WHITE, { c: 0.015 }); m.box(ge, p + 0.03, q - 0.03, 16.9, 16.906, 16.18, 16.72, of('render', 0xe4e6e5)); }
  wallDish(m, ge, se * -1.9, 16.82, 17.45, gloss(0x5f6468, 'grey'), 0.36, -1.1, BLACK); m.box(ge, Math.min(se * -5.95, se * -4.75), Math.max(se * -5.95, se * -4.75), 16.62, 17.15, 15.72, 15.85, SILL); m.box(ge, Math.min(se * -5.7, se * -5.0), Math.max(se * -5.7, se * -5.0), 17.15, 17.6, 15.78, 15.8, BLACK);
}

// The garden room under the west lean-to: oak posts and glass over a low wall, a slate shelf outside it
function gardenRoom(m) {
  const f = M, { g, s } = outward(f, 0, -1), run = Math.hypot(3.7, 1.78), lo = (v) => s * (-7.92 - (4.43 * v) / run), hi = () => s * -1.38, U = -2.6, BASE = of('render', 0x8f8779);
  slateSlope(m, g, { top: [-0.9, 19.58], foot: [2.8, 17.8], left: s > 0 ? lo : hi, right: s > 0 ? hi : lo, ...slates(17, { gold: gold(17, 0.05, 0.05) }) });
  if (m.level > 0.5) bargeLine(m, f, [[-2.8, westLean(-2.8) + 0.03], [0.95, westLean(0.95) + 0.03]], -1.37, 0.24, GREEN);
  // its south end, which shows the fall of the roof
  wallFace(m, f, { u0: U, u1: 1.0, o: -1.5, y0: 15.3, top: level(U, 1.0, 16.5), look: BASE }); glazing(m, f, -1.5, { u0: U, u1: 1.0, y0: 16.5, top: [[U, westLean(U) - 0.08], [1.0, westLean(0.9) - 0.08]], at: [-1.35, -0.1], rails: [17.75], look: OAK, w: 0.11, seed: 71 });
  const a = Math.min(s * -6.5, s * -1.5), b = Math.max(s * -6.5, s * -1.5), posts = [-2.1, -2.75, -3.4, -4.05, -4.7, -5.3, -5.9].map((o) => s * o).sort((p, q) => p - q);
  wallFlank(m, f, U, -1, { o0: -6.5, o1: -1.5, y0: 15.3, top: 16.5, look: BASE }); glazing(m, g, 2.6, { u0: a, u1: b, y0: 16.5, top: level(a, b, 17.72), at: posts, rails: [16.95], look: OAK, w: 0.1, seed: 73 });
  wallFlank(m, f, U, -1, { o0: -12.17, o1: -6.5, y0: 14.6, top: 17.72, look: DASH });
  if (m.level < 2) return; for (const o of [-2.0, -4.2, -6.4]) m.box(f, -3.0, -2.6, o - 0.18, o + 0.18, 15.7, 16.3, of('concrete', 0x85796d)); m.box(f, -3.1, -2.58, -6.9, -1.7, 16.3, 16.36, SILL, { under: true, back: true });
}

// --- Nurses
const Q = { o: -2.99, y: 21.03, n: [-0.23, 19.1], s: [-5.76, 19.1], long: 14.26 }, fallN = (o) => Q.y - 0.6993 * Math.abs(o - Q.o);
function nurses(m) {
  const f = N, fine = m.level > 1, near = m.level > 2, F = -0.35, K = -5.66, y0 = 15.2, gable = [[K, fallN(K) - 0.08], [Q.o, Q.y - 0.07], [F, fallN(F) - 0.08]], pane = (u0, u1, a, b) => boxSash(u0, u1, a, b, 2, { deep: 0.1, ledge: of('concrete', 0x7c7a75) });
  wallFace(m, f, { u0: 0, u1: Q.long, o: F, y0, top: level(0, Q.long, fallN(F) - 0.08), stone: GREY, seed: 31, holes: [pane(2.5, 3.6, 17.5, 18.65), pane(6.1, 7.15, 17.55, 18.75), pane(11.9, 12.6, 17.95, 18.85)] });
  wallRear(m, f, { u0: 0, u1: Q.long, o: K, y0, top: level(0, Q.long, fallN(K) - 0.08), stone: GREY, seed: 33 });
  wallFlank(m, f, 0, -1, { o0: K, o1: F, y0, top: gable, stone: { ...GREY, tones: hexes([0xa29a8a, 0xafa797, 0x958c7c, 0xb5ad9e, 0x8b8272]), look: of('coursed', 0xa39a8a) }, seed: 35 }); wallFlank(m, f, Q.long, 1, { o0: K, o1: F, y0, top: gable, stone: GREY, seed: 37 });
  const old = (seed) => ({ kind: OLD, gold: lichen({ ridge: 0.5, all: 0.16, seed }), seed, wide: 0.34, gauge: 0.26, eave: of('boards', 0x4a4742), trough: false, lip: 0.1 });
  for (const [foot, seed] of [[Q.n, 41], [Q.s, 42]]) slateSlope(m, f, { top: [Q.o, Q.y], foot, left: () => -0.06, right: () => Q.long + 0.06, ...old(seed) });
  const PALE = of('concrete', 0xa9a396); crest(m, f, [-0.06, Q.o, Q.y + 0.03], [Q.long + 0.06, Q.o, Q.y + 0.03], PALE, 0.085); if (fine) for (const [u, side] of [[-0.06, -1], [Q.long + 0.06, 1]]) for (const foot of [Q.n, Q.s]) vergeBed(m, f, u, [[Q.o, Q.y + 0.03], [foot[0], foot[1] + 0.03]], { w: 0.12, look: PALE, side });
  if (m.level > 0.5) { eaveBoards(m, f, -0.04, Q.long, Q.n[0], Q.n[1] + 0.02, { deep: 0.1, inn: 0.1, look: WHITE, spout: WHITE }); bentPipe(m, f, [[11.7, -0.17, 19.0], [11.7, -0.29, 18.8], [11.7, -0.29, 16.2]], WHITE, 0.035); }
  // the stack on the ridge: cement, two tall red pots, a dish behind it
  m.box(f, 10.27, 10.97, -3.45, -2.5, 20.5, 21.95, of('render', 0x9a968c), { back: true }); m.box(f, 10.2, 11.04, -3.52, -2.43, 21.95, 22.08, of('render', 0x8f8b82), { back: true, under: true }); if (fine) m.box(f, 10.23, 11.01, -3.49, -2.46, 20.5, 21.05, LEAD, { back: true });
  if (m.level > 0.5) for (const o of [-3.22, -2.72]) plainPot(m, f, 10.62, o, 22.08, { high: 0.82, look: of('render', 0xa14a33) }); if (near) { const c = f.at(10.3, -4.15, 21.1), n = f.at(9.3, -4.9, 21.4); dishAt(m, c, n.map((v, i) => v - c[i]), gloss(0xdfe0de)); m.mesh.bar(f.at(10.5, -3.5, 21.0), c, 0.02, BLACK, 5); }
  // the shed at the east end: one rendered gable over the lane, a yard open to the sky between it and the house
  { const a = -2.07, b = -1.05, r = [-2.27, 20.04], lean = (o) => r[1] - 0.773 * Math.abs(o - r[0]), p = -0.72, q = -3.82, top = [[q, lean(q) - 0.07], [r[0], r[1] - 0.07], [p, lean(p) - 0.07]]; for (const [u, way] of [[a, -1], [b, 1]]) wallFlank(m, f, u, way, { o0: q, o1: p, y0: 15, top, look: BUFF });
    wallFace(m, f, { u0: a, u1: b, o: p, y0: 15, top: level(a, b, lean(p) - 0.07), look: BUFF }); wallRear(m, f, { u0: a, u1: b, o: q, y0: 15, top: level(a, b, lean(q) - 0.07), look: BUFF });
    for (const [o, seed] of [[-0.64, 43], [-3.9, 44]]) slateSlope(m, f, { top: r, foot: [o, lean(o)], left: () => a - 0.05, right: () => b + 0.04, ...old(seed) }); crest(m, f, [a - 0.05, r[0], r[1] + 0.03], [b + 0.04, r[0], r[1] + 0.03], PALE, 0.08); if (m.level > 0.5) m.pipe(f, a + 0.12, p, 15.6, 18.75, of('concrete', 0x8d9193));
    m.box(f, b, 0, p - 0.16, p, 15, 18.6, BUFF, { back: true }); m.box(f, b, 0, q, q + 0.16, 15, 18.6, BUFF, { back: true }); }
  // the flat roof at the west end, its stone wall rounded at the corner, and the slated store behind it, dug into the bank
  { const line = [[14.2, -0.42], [16.2, -0.42], [16.5, -0.55], [16.68, -0.9], [16.72, -2.6]]; roughWall(m, f, line.map(([u, o]) => [u, o, 15.6, 19.42]), { thick: 0.35, how: { ...GREY, rough: 0.012 }, cap: false, back: false, seed: 51 });
    m.flat(f, [[14.2, -0.4, 19.41], [16.2, -0.4, 19.41], [16.5, -0.53, 19.41], [16.7, -0.9, 19.41], [16.72, -8.0, 19.41], [14.2, -8.0, 19.41]], [0, 0, 1], of('concrete', 0x827d70)); m.box(f, 11.9, 16.72, -8.1, -8.0, 15.5, 19.45, DASH, { back: true });
    const o0 = -6.2, o1 = -2.56, r = 18.4; wallFlank(m, f, 16.72, -1, { o0: -8.0, o1: -2.6, y0: 19.3, top: 19.5, look: LIMED });
    for (const [way, foot, seed] of [[-1, 16.55, 45], [1, 20.25, 48]]) { const { g, s } = outward(f, 0, way), p = Math.min(s * o0, s * (o1 + 0.06)), q = Math.max(s * o0, s * (o1 + 0.06)); slateSlope(m, g, { top: [way * r, 20.52], foot: [way * foot, 19.48], left: () => p, right: () => q, ...old(seed) }); }
    wallFace(m, f, { u0: 16.68, u1: 20.1, o: o1, y0: 17, top: [[16.68, 19.44], [r, 20.44], [20.1, 19.5]], look: LIMED }); wallRear(m, f, { u0: 16.68, u1: 20.1, o: o0, y0: 17, top: [[16.68, 19.44], [r, 20.44], [20.1, 19.5]], look: DASH });
    roughWall(m, f, [[16.9, -1.0, 16.4, 19.9], [17.7, -0.85, 16.6, 20.15], [18.9, -0.9, 17, 19.9]], { thick: 0.4, how: { ...GREY, rough: 0.02, rag: 0.07 }, seed: 53 }); }
  // the room built out to the south in oak, glass to the east
  { const c = 12.05, a = 10.15, o1 = -8.25, top = (u) => 20.5 - (u < c ? 0.666 * (c - u) : 0.667 * (u - c)), { g, s } = outward(f, 0, -1), p = Math.min(s * o1, s * K), q = Math.max(s * o1, s * K), WOOD = of('boards', 0xb07c44);
    wallFlank(m, f, a, -1, { o0: o1, o1: K, y0: 15.8, top: 16.95, look: of('boards', 0xa47440) }); glazing(m, g, -a, { u0: p, u1: q, y0: 16.95, top: level(p, q, 19.12), at: [0.25, 0.5, 0.75].map((k) => p + (q - p) * k), rails: [18.5], look: WOOD, w: 0.13, seed: 81 });
    wallRear(m, f, { u0: a, u1: 13.75, o: o1, y0: 15.8, top: [[a, top(a) - 0.07], [c, 20.43], [13.7, 19.36], [13.75, 19.36]], look: DASH }); wallFlank(m, f, 13.75, 1, { o0: o1, o1: -7.9, y0: 15.8, top: 19.36, look: DASH });
    for (const [way, foot, y, seed, more] of [[-1, 10.0, 19.13, 46, { eave: WOOD, lip: 0.14 }], [1, 13.75, 19.38, 47, { trough: false, lip: 0.05 }]]) { const w = outward(f, 0, way), run = Math.hypot(foot - c, 20.5 - y), out = () => w.s * -8.38, inn = (v) => w.s * (-3.75 - ((v / run) * (20.5 - y)) / 0.6993); slateSlope(m, w.g, { top: [way * c, 20.5], foot: [way * foot, y], left: w.s > 0 ? out : inn, right: w.s > 0 ? inn : out, kind: SLATES, gold: gold(seed), seed, ...more }); }
    crest(m, f, [c, -8.38, 20.53], [c, -3.8, 20.53], PALE, 0.08); if (m.level > 0.5) bargeLine(m, f.back(0, 0), [[-13.75, 19.4], [-c, 20.53], [-10.0, 19.16]], 8.38, 0.18, WOOD); }
}

// --- The gardens. Lines are [u, o, foot, top].
const wall = (m, f, line, seed, more) => roughWall(m, f, line, { thick: 0.5, how: FIELD, seed, ...more });
const LOOSE = { looks: [0x7c746a, 0x6b645c, 0x8a8277, 0x746a60].map((h) => of('concrete', h)), core: of('concrete', 0x4a453f), half: 0.12 };
const palm = (m, f, low, fork, heads, kind = 'darkcrown') => palmTree(m, f, { low, fork, heads, kind, r: 0.075, bark: of('concrete', 0x776d62), skirt: 14 });
const SILVER = [0x9a9084, 0x8d8377, 0xa59b8e], BUFFS = [0xb9a788, 0xc4b392, 0xae9c7e, 0xbfad8f, 0xb3a387].map((h) => of('concrete', h));
function eastGarden(m) {
  const f = M;
  const COPE = { tones: hexes([0xa29282, 0x8f8070, 0xb0a08e, 0x82746a, 0xa58f79]), wide: 0.5 }, built = (line, seed, more) => { wall(m, f, line, seed, { cap: false }); boulderCope(m, f, line, { ...COPE, seed, ...more }); };
  built([[31.0, -2.5, 15.3, 16.5], [32.1, -4.5, 15.2, 16.3], [32.4, -7.5, 14.9, 16.15], [31.6, -10.4, 14.6, 16.1]], 61, { upright: 0.5 }); built([[31.6, -10.4, 14.6, 16.1], [29.2, -12.7, 14.7, 16.15], [25.2, -13.7, 14.9, 16.3], [22.0, -14.0, 14.9, 16.45]], 65, { upright: 0.6 }); built([[22.0, -14.0, 14.9, 17.0], [17, -13.9, 15.0, 17.05], [12.5, -14.3, 15.0, 16.75]], 67, { upright: 0.35 });
  built([[24.6, -1.9, 15.5, 16.55], [28, -2.2, 15.5, 16.4], [31.0, -2.5, 15.3, 16.5]], 71); built([[16.8, 0.1, 15.6, 17.55], [18.6, 0.14, 15.6, 17.35], [20.5, 0.14, 15.6, 17.5], [22.4, 0.14, 15.5, 17.3]], 73, { upright: 0.15 });
  granitePier(m, f, 22.2, 22.85, -0.5, 0.18, 15.3, 17.5, 75, FIELD); granitePier(m, f, 24.1, 24.75, -2.3, -1.65, 15.3, 17.4, 77, FIELD); palingGate(m, f, [22.85, -0.25], [24.15, -1.7], 15.82, 1.42, { paint: GREEN, pales: 15, arch: 0, post: 0.07 });
  flags(m, f, [[16.85, -3.5], [22.9, -0.9], [24.0, -2.0], [20.2, -4.9], [18.9, -6.3], [16.85, -6.3]], 15.8, 5); flagPath(m, f, 18.1, 19.0, [[-6.2, 15.79], [-9.2, 15.63], [-13.2, 15.4]], 7);
  if (m.level > 1) { teakTable(m, f, 24.6, -8.3, 1.75, 1.0, 15.48); for (const [u, o, t] of [[24.15, -7.35, 3.14], [25.05, -7.35, 3.14], [24.15, -9.25, 0], [25.05, -9.25, 0], [23.3, -8.3, -1.57], [25.95, -8.3, 1.57]]) teakChair(m, f, u, o, 15.46, t, 0x837b6f); steamer(m, f, 21.3, -7.9, 15.5, 1.15, false, FELT); steamer(m, f, 21.0, -9.0, 15.5, 1.1, false, FELT); kettleGrill(m, f, 21.1, -12.0, 15.38); cushionBox(m, f, 18.95, 20.15, -12.3, -11.6, 15.4, { look: of('boards', 0x6b5543), lid: of('render', 0xb9bdbb) }); }
  sunshade(m, f, 24.6, -8.3, 15.48, { top: 2.5, r: 1.75, turn: 0.15, canvas: of('render', 0xe6ddc4) });
  palm(m, f, [18.6, -4.3, 15.6], [18.35, -4.5, 18.3], [[17.7, -4.6, 19.95, 1.3], [18.2, -4.2, 20.0, 1.15], [17.1, -5.3, 19.3, 1.1], [17.6, -5.1, 18.9, 0.95]]); palm(m, f, [17.75, -2.3, 15.7], [17.8, -2.4, 18.0], [[17.85, -2.5, 19.8, 1.25], [17.3, -1.9, 18.75, 1.2], [18.2, -2.0, 18.95, 1.1], [17.3, -2.8, 19.1, 1.0]]); palm(m, f, [18.7, -3.5, 15.6], [18.65, -3.8, 17.3], [[18.62, -4.0, 18.5, 1.2]]);
  plumedPalm(m, f, 29.1, -4.1, 15.5, [[-0.5, 0.45, 18.55, 1.35], [0.15, 0.55, 18.9, 1.35], [0.5, -0.1, 18.4, 1.3], [-0.2, -0.3, 18.9, 1.25]], [[0.1, 0.3, 19.1, 0.45], [0.45, 0.2, 18.7, 0.45]], 0.5, { thick: 0.14 }); plumedPalm(m, f, 30.4, -6.3, 15.4, [[-0.1, 0.2, 19.1, 1.3], [0.4, -0.2, 18.7, 1.3], [-0.45, -0.1, 18.5, 1.3]], [[0.1, 0.2, 19.3, 0.45], [-0.4, 0.1, 18.8, 0.45]], 0.55, { thick: 0.14 }); palm(m, f, [21.4, -1.0, 15.6], [21.5, -0.95, 17.1], [[21.8, -0.8, 18.4, 1.1], [21.2, -1.1, 18.0, 1.1], [21.5, -0.6, 17.7, 1.0]]);
  // the yard at the back: walls white inside, a wedge of a screen against the wind, a green fence across its end
  const INNER = of('render', 0xe3e2dc), P = [[5.75, -13.9], [6.7, -16.0], [12.0, -14.7]], y1 = 16.1; flags(m, f, [[5.95, -12.2], [11.6, -12.2], [12.0, -14.6], [6.75, -15.9], [5.8, -13.9]], 15.32, 11);
  for (let i = 1; i < 3; i++) { const [A, B2] = [P[i - 1], P[i]].map(([u, o]) => f.at(u, o, 0)), g = new Frame(A[0], A[2], B2[0] - A[0], B2[2] - A[2]), l = Math.hypot(B2[0] - A[0], B2[2] - A[2]); m.wall(g, { u0: 0, u1: l, o: 0, y0: 14.6, top: level(0, l, y1), look: INNER }); m.wall(g.back(0, 0), { u0: -l, u1: 0, o: 0.2, y0: 14.3, top: level(-l, 0, y1), look: DASH }); m.box(g, -0.02, l + 0.02, -0.23, 0.03, y1, y1 + 0.06, CEMENT, { under: true, back: true }); }
  for (const way of [-1, 1]) wallFlank(m, f, 5.9 + way * 0.07, way, { o0: -13.95, o1: -12.17, y0: 14.8, top: [[-13.95, 16.2], [-12.17, 17.1]], look: way > 0 ? CEMENT : DASH }); m.flat(f, [[5.8, -13.97, 16.2], [6.0, -13.97, 16.2], [6.0, -12.17, 17.12], [5.8, -12.17, 17.12]], [0, -0.5, 1], CEMENT); m.flat(f, [[5.83, -13.95, 14.8], [5.97, -13.95, 14.8], [5.97, -13.95, 16.2], [5.83, -13.95, 16.2]], [0, -1, 0], CEMENT);
  palingGate(m, f, [12.35, -13.95], [11.65, -12.25], 15.35, 1.45, { paint: GREEN, pales: 14, arch: 0, post: 0.08 }); if (m.level > 1) { teakChair(m, f, 7.6, -14.6, 15.33, -0.5, 0x9a8f80); teakChair(m, f, 8.5, -14.9, 15.33, -0.1, 0x9a8f80); }
  // along the lane: two stores for the bins
  const bins = { wood: [0x8f867b, 0x9a9187, 0x837a70], deep: 1.0 }; binStore(m, f, 13.0, 16.4, 1.2, 15.98, 1.12, [[13.5, 14.5], [14.9, 15.9]], bins); binStore(m, f, 17.0, 19.3, 1.2, 15.9, 1.0, [[17.5, 18.7]], bins);
  if (m.level > 2) [[28.9, -4.75, 1.25], [28.75, -5.05, 1.35], [28.85, -5.35, 1.15], [28.7, -5.6, 1.25], [29.1, -5.95, 1.05], [29.15, -6.05, 0.95], [28.1, -4.6, 1.5], [28.4, -4.3, 1.45]].forEach(([u, o, h], i) => { const [x, z] = xz(f, u, o); flowerSpire(m, x, 15.5, z, h, i * 3 + 1); });
  grow(m, 'readingroom');
}
function westGarden(m) {
  const f = M, near = m.level > 2;
  // the gate at the corner of the house, the stack of stones it hangs from, and the path of buff slabs to the lane
  palingGate(m, f, [0.86, 1.28], [1.0, 0.1], 16.28, 1.5, { paint: GREEN, pales: 9, arch: 0.16 }); const heap = [[-3.2, 2.0, 15.9, 17.2], [-1.4, 1.75, 15.9, 17.5], [0.7, 1.6, 15.9, 17.55]]; dryWall(m, f, heap, 1, 81, 0.42, LOOSE); dryWall(m, f, heap, -1, 83, 0.42, LOOSE);
  const lie = (u, o) => { const P = [[0, 16.27], [1, 16.3], [3, 16.4], [5, 16.4], [7, 16.37], [9, 16.33], [10, 16.29]], i = Math.max(1, P.findIndex((p) => p[0] >= u)); const [a, b] = [P[i - 1], P[i]]; return a[1] + ((b[1] - a[1]) * (u - a[0])) / (b[0] - a[0]) - 0.03 * Math.max(0, o - 2) + 0.02; }; // the ground's own fall, so that the slabs lie in the grass
  const path = (a, b, half, seed, y) => { const A = f.at(...a, 0), B2 = f.at(...b, 0), g = new Frame(A[0], A[2], B2[0] - A[0], B2[2] - A[2]), l = Math.hypot(B2[0] - A[0], B2[2] - A[2]); bigFlags(m, g, 0, l, -half, half, (p, q) => { const k = p / l, w = q / l; return y + lie(a[0] + (b[0] - a[0]) * k - (b[1] - a[1]) * w, a[1] + (b[1] - a[1]) * k + (b[0] - a[0]) * w); }, BUFFS, { size: 0.55, deep: 0.5, seed }); };
  path([0.7, 0.7], [5.6, 1.75], 0.55, 3, 0.004); path([5.1, 1.6], [8.7, 3.8], 0.6, 5, 0); bigFlags(m, f, 6.9, 9.25, 0.06, 3.5, (u, o) => lie(u, o) + 0.008, BUFFS, { size: 0.45, deep: 0.47, seed: 7 });
  // the grassy mound between the path and the lane, and the bench on its far end
  const rise = (u, o) => 16.18 + 0.62 * Math.max(0, 1 - ((u + 0.6) / 6.6) ** 2) * Math.max(0, 1 - ((o - 4.3) / 2.6) ** 2); mat(m, f, [-6.6, 5.8], (u) => 1.75 + Math.max(0, u - 2) * 0.16, (u) => 6.9 - Math.max(0, u) * 0.38, rise, { rough: 0.07, thick: 420, tall: 0.01, long: 0.09, leaf: 0.3, leaves: [0x5d7a35, 0x6b8840, 0x4f6c2c, 0x7c8f4a], under: [0x56702f, 0x5f7a36, 0x6a8340], blades: [0x9aa05c, 0x87964c] });
  boatBench(m, f, -2.1, 7.0, 16.28, 0.72);
  // the deck behind, its table, and a rail of level boards
  deck(m, f, [[-4.2, -14.7], [-4.2, -12.3], [0.2, -12.3], [0.2, -14.3]], 15.45); plankRail(m, f, [[-4.15, -12.35], [-4.15, -14.65], [0.15, -14.3], [0.15, -12.9]], 15.45, { rows: [[0.08, 0.24], [0.28, 0.44], [0.48, 0.64], [0.68, 0.84]], high: 0.88, look: (a, i) => tint(of('boards', 0x8f867a), a * 9 + i, 0.3) });
  if (m.level > 1) { teakTable(m, f, -1.9, -13.4, 1.3, 0.9, 15.45); for (const [u, o, t] of [[-3.0, -13.4, -1.57], [-0.8, -13.4, 1.57], [-1.9, -12.75, 3.14]]) teakChair(m, f, u, o, 15.45, t, 0x8d8375); }
  plumedPalm(m, f, -5.9, -4.9, 15.9, [[-0.4, 0.2, 19.5, 2.0], [0.5, 0.35, 19.1, 2.0], [0.1, -0.5, 19.8, 2.0], [-0.8, -0.4, 18.6, 1.8], [0.7, -0.5, 18.5, 1.8], [-0.1, 0.7, 18.3, 1.8]], [[-0.1, 0, 19.9, 0.5], [0.8, 0.2, 18.7, 0.5], [-0.9, 0.1, 18.6, 0.5]], 0.45, { thick: 0.16 });
  plumedPalm(m, f, -7.3, 9.6, 15.9, [[0, 0, 18.6, 1.6], [0.9, 0.5, 17.7, 1.4], [-0.5, 0.9, 17.6, 1.4]], [[0.1, 0.1, 19.0, 0.5], [1.0, 0.7, 18.1, 0.5]], 0.5, { thick: 0.13 }); palm(m, f, [-9.1, -3.5, 15.8], [-9.0, -3.5, 18.3], [[-9.4, -3.3, 19.7, 1.5], [-8.6, -3.8, 19.9, 1.5], [-9.0, -3.0, 19.2, 1.4], [-9.3, -4.1, 19.1, 1.4]]);
  grow(m, 'doctors'); growShrubs(m, 'doctorsshrubs');
}
function nursesGarden(m) {
  const f = N; wall(m, f, [[-34.7, -7.1, 13.6, 15.4], [-22.3, -4.75, 14.6, 16.2], [-12.5, -2.9, 15.1, 16.6], [-6.4, -0.95, 15.3, 16.6], [-2.1, -0.5, 15.4, 16.7]], 91, { thick: 0.45, how: GREY });
  drainCover(m, f, -0.57, 1.5, 15.82, 1.05, 0.6); telegraphPole(m, xz(f, -15, -5.4), 15.2, 22.0, { turn: 0.3, r: 0.12 });
  if (m.level > 0.5) { block(m, f, 13.7, 15.25, 0.35, 1.1, 15.9, 16.72, of('concrete', 0x8d8579)); block(m, f, 13.6, 15.35, 0.28, 1.18, 16.72, 16.82, of('concrete', 0x989082)); }
  flags(m, f, [[6.3, -8.9], [6.3, -6.0], [10.0, -6.0], [10.0, -8.9]], 17.05, 13); if (m.level > 1) { teakTable(m, f, 8.3, -7.4, 1.5, 0.95, 17.06); for (const [u, o, t] of [[7.1, -7.4, -1.57], [9.5, -7.4, 1.57], [7.9, -6.6, 3.14], [8.7, -6.6, 3.14], [7.9, -8.2, 0], [8.7, -8.2, 0]]) teakChair(m, f, u, o, 17.06, t, 0x77705f); }
  plumedPalm(m, f, 3.6, -7.0, 16.6, [[0.2, 0, 19.6, 1.3], [-0.4, 0.4, 19.0, 1.3], [0.5, -0.5, 18.8, 1.2]], [[0.1, 0.2, 19.8, 0.45]], 0.5, { thick: 0.13 }); grow(m, 'nurses');
}
export const READING_ROOM = { 493871800: built(meetingHouse, eastGarden), 232609993: built(gardenRoom, westGarden), 232609984: built(nurses, nursesGarden) };

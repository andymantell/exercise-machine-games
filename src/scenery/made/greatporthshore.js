// What stands between the farmhouse at Great Porth, Bryher, and its beach: the slate-roofed house with a small gabled wing and a terrace (OpenStreetMap 232451393), the long low shed beside it (232451395), the grey shed with one pale slope by the lane (232451399), the white garden tunnel before it (232451402) and the boat shed on the beach under a half-round rusty roof (232541684). With them a small shed and a white-roofed hut that no map has.
// Read from P94 alone, from the air over the sea to the west at about 8 pixels to a metre, with the laser survey for the roofs; the two agree within about 0.2 m.
// Seen: every roof but the far slopes of the house and the low shed; the house's north-west side with its wing, and its gable to the terrace; the tunnel's near side; the boat shed's near side, its strip of glass and its mouth to the beach.
// Judged, for no photograph shows it: every wall that looks east or south, with its doors and windows; what the walls are made of (the house's long side is dark and mottled, and is laid here as stone); what fills the boat shed's mouth (slate blue, standing a little back: drawn as boarded doors); what lies heaped by the grey shed, black and white.
// A: the house, u from its north end, o out from its long north-west side. B: the low shed, o towards the lane. C: the grey shed, u from its west gable, o towards the lane. T: the tunnel, u from its north end. E: the boat shed, u from the lane to the beach. Heights are metres over mean sea.
import { plant } from '../garden.js';
import { Frame } from '../parts.js';
import { lichen } from '../recipes.js';
import { built, gloss, hexes, of } from '../kit/basics.js';
import { cappedStack } from '../kit/chimneys.js';
import { cantedParasol, slatTable, teakChair } from '../kit/furniture.js';
import { flags } from '../kit/ground.js';
import { archedLights, archedShelter, polytunnel } from '../kit/porches.js';
import { bulkBag, laidUpBoat, sheetedHeap } from '../kit/quayside.js';
import { oldSheets } from '../kit/roofs.js';
import { FAWN_RUBBLE, gabledBlock, gabledCross, pentBlock, uprightBoards } from '../kit/walls.js';
import { casement, sillsAt } from '../kit/windows.js';
import { copedWall } from '../kit/yardwalls.js';
import OWN from './own.gen.js';

const A = new Frame(-2421.92, -4716.47, -0.6668, 0.7452), B = new Frame(-2423.58, -4700.35, 0.7078, 0.7065), C = new Frame(-2398.91, -4681.24, 0.9343, 0.3565), T = new Frame(-2404.0, -4690.0, -0.2457, 0.9693), E = new Frame(-2408.37, -4674.33, -0.7113, 0.7029), HUT = new Frame(-2408.6, -4712.9, 0.741, 0.671);
const WHITE = gloss(0xefefeb), BLACK = gloss(0x25272a, 'black'), CREAM = of('render', 0xc9c5ba), CEMENT = of('concrete', 0x9a958b), TIMBER = of('boards', 0x8d877d), NIGHT = of('render', 0x1d1b1a), GREY = of('render', 0x8f929a), DARK = gloss(0x3a4046, 'varnish');
const SLATE = { slate: [0x8b9296, 0x848b90, 0x939a9d, 0x8e9391], growth: [0x9ba39b, 0xa4a594] }, PALE = { slate: [0xc2d6d1, 0xb9cdc9, 0xcbddd8, 0xbfd1cc], growth: [0xc4cdc2, 0xaebab4] }, LOW = { slate: [0x8f8c92, 0x88858c, 0x97949a, 0x928e93], growth: [0x9a948c, 0xa39a8e] };
const laid = (k, all, ridge, seed) => ({ ...k, wide: 0.27, gauge: 0.2, thick: 0.015, vary: 0.08, grown: lichen({ ridge, all, seed }) }), cover = (k) => of('slate', k.slate[0]), some = (m, list) => (m.level > 0.5 ? list : []);
const light = (u0, u1, y0, y1, split = [0.5], more = {}) => casement(u0, u1, y0, y1, { split, ...more }, { paint: WHITE, frame: 0.07, deep: 0.1 }), door = (u0, u1, y0, y1, paint, leaf = 'boards') => ({ u0, u1, y0, y1, style: 'door', leaf, paint, frame: paint, sill: false, step: false, straps: false, deep: 0.1 });
const STONE = { ...FAWN_RUBBLE, tones: hexes([0x7d7c7e, 0x727175, 0x88868a, 0x69696e, 0x807b78, 0x767479, 0x8e8b8c]), mortar: of('concrete', 0x77767a), far: of('rubble', 0x7b7a7d) }, LINTEL = of('squared', 0x9a958d), SLATEBLUE = of('boards', 0x66707c), SILVERED = [0x9a948c, 0x8f8a83, 0xa59f97, 0x948e88, 0xa09992];

// --- the house: one ridge, a little gabled wing to the sea, a boarded end beside it ---------------------------------------------------------------
const L = 13.24, EAVE = 7.86, TOP = 9.37, IN = -2.13, REAR = -4.3, W0 = 6.72, W1 = 9.82, OUT = 1.97;
function house(m) {
  const dull = { paint: of('boards', 0x8b8d8e), frame: 0.05, deep: 0.12 }, near = [casement(2.2, 3.0, 7.05, 7.5, { split: [0.5] }, dull), casement(4.0, 4.7, 6.5, 7.35, { split: [0.5] }, dull)], glass = casement(9.92, 10.62, 5.5, 7.5, { split: [], grid: [1, 2] }, { paint: DARK, frame: 0.05, deep: 0.16 });
  const rear = [light(1.2, 2.3, 6.45, 7.5), light(3.6, 4.6, 6.45, 7.5), light(6.3, 7.6, 6.45, 7.5), door(8.7, 9.6, 5.6, 7.55, WHITE, 'half'), light(10.9, 12.1, 6.45, 7.5)], gable = [casement(-3.1, -1.1, 5.55, 7.6, { split: [0.5], grid: [1, 2] }, { paint: WHITE, frame: 0.07, deep: 0.1 })];
  gabledBlock(m, A, { u0: 0, u1: L, ridge: [IN, TOP], front: { o: 0, eave: [0.14, EAVE] }, back: { o: REAR, eave: [-4.42, EAVE] }, foot: 4.5, cover: cover(SLATE), slates: laid(SLATE, 0.05, 0.12, 11), crest: of('concrete', 0x99978f), over: [0.1, 0.12], barge: { look: of('boards', 0xc9ccc6), high: 0.13 }, fascia: of('boards', 0xa9aca9), spout: gloss(0x7d8285), seed: 11, walls: { front: { worn: STONE, holes: some(m, [...near, glass]) }, back: { look: CREAM, holes: some(m, rear) }, left: { worn: STONE, holes: [] }, right: { look: CREAM, holes: some(m, gable) } } });
  sillsAt(m, A, 0, near, LINTEL, 0.06);
  gabledCross(m, A, { way: 1, mid: (W0 + W1) / 2, half: (W1 - W0) / 2, from: -1.25, to: OUT, top: 8.74, eave: [(W1 - W0) / 2 + 0.12, 7.62], over: 0.12, foot: 4.5, cover: cover(PALE), slates: laid(PALE, 0.05, 0.1, 15), crest: of('concrete', 0xb4bcb6), barge: { look: of('boards', 0xc2c6c8), high: 0.15 }, spout: BLACK, seed: 15, walls: { low: { look: SLATEBLUE, holes: [] }, high: { look: SLATEBLUE, holes: some(m, [door(0.55, 1.45, 5.4, 7.4, WHITE, 'half')]) }, end: { look: SLATEBLUE, holes: some(m, [casement(7.45, 9.05, 6.05, 7.25, { split: [0.5] }, { paint: of('boards', 0x8d98a6), frame: 0.07, deep: 0.1 })]) } } });
  // the end beside the wing: silver boards on the same wall
  uprightBoards(m, A, { u0: 10.7, u1: L, o: 0.03, y0: 5.2, top: [[10.7, EAVE - 0.06], [L, EAVE - 0.06]], tones: SILVERED, look: TIMBER, wide: 0.17, seed: 5, from: 2 }); if (m.level <= 1) m.flat(A, [[10.7, 0.06, 5.2], [L, 0.06, 5.2], [L, 0.06, EAVE - 0.06], [10.7, 0.06, EAVE - 0.06]], [0, 1, 0], TIMBER); if (m.level > 1) m.box(A, 12.25, 12.33, 0.02, 0.1, 5.3, EAVE - 0.1, BLACK);
  cappedStack(m, A, { u: L + 0.24, o: -2.95, l: 0.42, w: 0.46, y0: 4.9, y1: 9.12, look: CREAM });
  terrace(m);
}
// The ground before it: a flagged path along the wall, a bed and a dark court beyond, a low wall with a white gate, the terrace with its two parasols
const PINK = [0xc9b3a6, 0xd3beb1, 0xbda79b, 0xccb9ad].map((h) => of('concrete', h)), YARD = [0x55575f, 0x4d4f57, 0x5e6068, 0x51525a].map((h) => of('concrete', h)), RENDER = of('render', 0xbab7ae), COPE = of('concrete', 0xaba79d);
function terrace(m) {
  if (m.level < 0.5) return;
  const slab = (ring, y, look) => { m.flat(A, ring.map(([u, o]) => [u, o, y]), [0, 0, 1], look); for (let i = 0; i < ring.length; i++) { const [a, p] = ring[i], [b, q] = ring[(i + 1) % ring.length]; m.flat(A, [[a, p, y - 0.7], [b, q, y - 0.7], [b, q, y], [a, p, y]], [q - p, a - b, 0], RENDER); } };
  const path = [[0.1, 0.05], [W0 - 0.02, 0.05], [W0 - 0.02, 1.95], [0.1, 1.95]], deck = [[W1 + 0.03, 0.05], [L + 0.05, 0.05], [L + 3.1, 0.05], [L + 3.1, 1.6], [12.2, 2.3], [11.1, 3.5], [W1 + 0.03, 3.5]], side = [[L + 0.05, -4.2], [L + 2.9, -3.1], [L + 3.1, 0.05], [L + 0.05, 0.05]], court = [[5.0, 2.0], [W1, 2.0], [W1, 5.5], [5.0, 5.5]];
  slab(court, 5.3, YARD[1]); slab(path, 5.7, PINK[0]); slab(side, 5.5, PINK[0]); slab([deck[0], deck[1], [L + 0.05, 2.15], deck[4], deck[5], deck[6]], 5.5, PINK[0]); slab([deck[1], deck[2], deck[3], [L + 0.05, 2.15]], 5.495, PINK[0]);
  if (m.level > 2) { flags(m, A, path, 5.71, 3, PINK); flags(m, A, side, 5.51, 5, PINK); flags(m, A, [deck[0], deck[1], [L + 0.05, 2.15], deck[4], deck[5], deck[6]], 5.51, 7, PINK); flags(m, A, court, 5.31, 9, YARD); }
  copedWall(m, A, [[2.4, 5.7, 5.55], [9.3, 5.75, 5.5]], 4.2, 0.24, RENDER, COPE); copedWall(m, A, [[4.9, 2.0, 5.68], [4.9, 5.6, 5.52]], 4.4, 0.14, RENDER, COPE);
  copedWall(m, A, [[L + 3.2, 1.7, 6.0], [L + 3.25, 0.1, 6.15], [L + 3.0, -3.1, 6.15]], 4.2, 0.24, RENDER, COPE); copedWall(m, A, [[11.2, 3.6, 5.85], [12.3, 2.45, 5.9]], 4.3, 0.22, RENDER, COPE);
  m.box(A, 9.5, 10.75, 5.68, 5.76, 4.65, 5.75, of('boards', 0xdedfdc), { back: true }); for (const u of [9.42, 10.83]) m.box(A, u - 0.09, u + 0.09, 5.63, 5.81, 4.4, 5.9, RENDER, { back: true });
  if (m.level > 1) m.mesh.bar(A.at(2.95, 5.3, 4.6), A.at(2.95, 5.3, 7.35), 0.045, of('boards', 0xb9bbb2), 6);
  cantedParasol(m, A, L + 1.15, -1.5, 5.5, { r: 1.3, eave: 2.0, peak: 2.5, turn: 0.2 }); cantedParasol(m, A, L + 2.15, 0.95, 5.5, { r: 0.95, eave: 1.75, peak: 2.15, cloth: [0xe6e0de], turn: 0.5 });
  if (m.level > 1) { slatTable(m, A, L + 1.15, -1.5, 5.5, { long: 1.5, wide: 0.85, turn: 1.4 }); for (const [u, o, t] of [[L + 0.45, -1.7, 1.5], [L + 1.9, -1.7, -1.6], [L + 1.1, -2.5, 0], [L + 1.1, -0.55, 3.1]]) teakChair(m, A, u, o, 5.5, t); slatTable(m, A, L + 2.15, 0.95, 5.5, { round: true, long: 0.9, wide: 0.9 }); }
  if (m.level > 1) plant(m.mesh, OWN.gardens.greatporthshore ?? [], m.level);
}

// --- the long low shed, its ridge of red clay ---------------------------------------------------------------------------------------------------------
function lowShed(m) {
  const dark = { look: of('boards', 0x5d463f), holes: some(m, [{ u0: -2.5, u1: -0.8, y0: 4.7, y1: 6.7, style: 'door', leaf: 'boards', paint: NIGHT, frame: of('boards', 0x4b3a34), sill: false, step: false, straps: false, deep: 0.2 }]) };
  gabledBlock(m, B, { u0: 0, u1: 10.06, ridge: [-1.62, 8.31], front: { o: 0, eave: [0.14, 6.75] }, back: { o: -3.24, eave: [-3.38, 6.75] }, foot: 3.9, cover: cover(LOW), slates: laid(LOW, 0.06, 0.1, 23), crest: of('concrete', 0xb08a74), over: [0.12, 0.1], barge: { look: of('boards', 0x8c8078), high: 0.12 }, fascia: TIMBER, spout: null, seed: 23, walls: { front: { worn: STONE, holes: some(m, [light(3.0, 3.9, 5.5, 6.3), light(6.8, 7.7, 5.5, 6.3)]) }, back: { worn: STONE, holes: some(m, [light(2.6, 3.6, 5.5, 6.3), door(4.9, 6.1, 4.6, 6.5, of('boards', 0x6d6a62))]) }, left: dark, right: { worn: STONE, holes: [] } } });
}
// The small shed in the hedge's lee beyond it, and the little boat under a pale blue cover
function smallShed(m) {
  gabledBlock(m, B, { u0: 14.2, u1: 18.85, ridge: [-2.42, 6.9], front: { o: -1.45, eave: [-1.35, 6.1] }, back: { o: -3.39, eave: [-3.49, 6.1] }, foot: 4.1, cover: of('felt', 0x7b8a97), lay: null, over: [0.1, 0.1], barge: { look: of('boards', 0xa3a99c), high: 0.13 }, fascia: TIMBER, spout: null, seed: 27, walls: { front: { look: TIMBER, holes: some(m, [light(15.2, 16.1, 5.2, 5.85), door(17.2, 18.0, 4.6, 5.95, of('boards', 0x77736a))]) }, back: { look: TIMBER, holes: [] }, left: { look: TIMBER, holes: [] }, right: { look: TIMBER, holes: [] } } });
  laidUpBoat(m, B, 17.5, 0.15, 4.5, { long: 2.9, beam: 1.25, deep: 0.45, turn: 0.35, over: true, look: of('render', 0xb9d0dc), seed: 3 });
}

// --- the shed by the lane: a short grey slope to the garden, a long pale one to the lane ----------------------------------------------------------------
const WAVES = { pitch: 0.146, deep: 0.045, hollow: 0.35 }, DULL = [0x83868f, 0x7b7e87, 0x8a8c93, 0x80828a], BRIGHT = [0xa9b7c8, 0x9fb0c4, 0xb3bfcc, 0xa4aebb];
function greyShed(m) {
  const ridge = [-2.79, 8.64], low = [1.1, 6.69], high = [-5.03, 7.42], lay = (m2, f, { u0, u1, top, foot, seed }) => oldSheets(m2, f, { u0, u1, rows: [top, [(top[0] + foot[0]) / 2, (top[1] + foot[1]) / 2], foot], wide: 1.05, tones: foot[0] > top[0] ? BRIGHT : DULL, seed }, WAVES);
  gabledBlock(m, C, { u0: 0, u1: 9.07, ridge, front: { o: 0.98, eave: low }, back: { o: -4.9, eave: high }, foot: 4.2, cover: of('sheet', DULL[0]), lay, crest: of('concrete', 0x94877f), over: [0.1, 0.1], barge: { look: of('boards', 0x8d9098), high: 0.14 }, fascia: of('boards', 0xb9b9b0), spout: null, seed: 31, walls: { front: { look: GREY, holes: some(m, [light(1.6, 2.8, 5.45, 6.3), door(5.4, 7.6, 4.9, 6.45, of('boards', 0x6f747b))]) }, back: { look: GREY, holes: some(m, [light(2.1, 3.2, 5.9, 6.9), light(6.3, 7.4, 5.9, 6.9)]) }, left: { look: GREY, holes: some(m, [light(-1.1, -0.3, 5.45, 6.75, [], { grid: [1, 2] })]) }, right: { look: GREY, holes: some(m, [door(-3.4, -1.9, 5.15, 7.3, of('boards', 0x6f747b))]) } } });
  if (m.level < 3) m.flat(C, [[-0.1, -2.79, 8.68], [9.17, -2.79, 8.68], [9.17, low[0], low[1] + 0.04], [-0.1, low[0], low[1] + 0.04]], [0, 0.5, 1], of('sheet', BRIGHT[0])); // below the closest level one roof has one look
  for (const [u, o, l, w, high, t, s] of [[-1.2, 0.9, 2.3, 1.6, 2.0, 0.5, 2], [-1.5, 2.5, 1.7, 1.3, 1.3, 1.3, 3], [-0.9, -0.9, 1.5, 1.1, 1.1, 0.1, 4], [10.6, 0.2, 2.2, 1.5, 1.3, 1.1, 5], [12.2, -0.9, 1.9, 1.6, 1.1, 0.3, 8]]) { if (m.level > 0.5) sheetedHeap(m, C, u, o, 4.95, { l, w, high, turn: t, look: of('render', 0x2b2e35), seed: s }); else m.box(C, u - l * 0.36, u + l * 0.36, o - w * 0.36, o + w * 0.36, 4.2, 4.95 + high * 0.8, of('render', 0x2b2e35), { back: true }); }
  if (m.level > 0.5) for (const [u, o, k] of [[-2.5, 0.1, 1], [-2.65, 1.2, 2], [-2.7, 2.6, 3], [-2.3, -1.0, 5], [11.5, 1.2, 4]]) bulkBag(m, C, u, o, 4.9, { size: 0.7, high: 0.7, turn: k, seed: k });
}
function tunnel(m) { polytunnel(m, T, { u0: -0.05, u1: 7.45, o: -1.93, half: 1.93, y: [4.95, 4.5], high: 2.25, hoops: 8, ends: ['shut', 'shut'], skirt: 0.45, patch: [5.1, 7.5], seed: 3 }); }

// --- the boat shed on the beach: half a barrel of rusty sheets on low walls, glass along its crown --------------------------------------------------------
const MID = -1.65, R = 1.65, SPRING = 6.07, RUST = [0xa5776a, 0x9a6f63, 0xb07d6c, 0xb8806d, 0xa87464, 0x92705f], U0 = -0.1, U1 = 10.45;
function boatShed(m) {
  const side = of('render', 0x85888a), pale = of('render', 0xa9aca8), n = m.level > 2 ? 28 : m.level > 1 ? 16 : 8, arc = (r) => Array.from({ length: n + 1 }, (_, i) => { const a = Math.PI * (1 - i / n); return [Math.cos(a) * r, SPRING + Math.sin(a) * r]; });
  archedShelter(m, E, U0, U1, MID, SPRING, { r: R, high: R, tones: RUST, full: 1, pitch: 0.12, seed: 6 });
  for (const s of [1, -1]) m.box(E, U0, U1, Math.min(MID + s * (R + 0.04), MID + s * (R - 0.16)), Math.max(MID + s * (R + 0.04), MID + s * (R - 0.16)), 3.6, SPRING + 0.04, side, { back: true });
  archedLights(m, E, { u0: 3.1, u1: 7.0, o: MID, y: SPRING, r: R, from: 90, to: 150, bays: 9, rim: 0.42, seed: 4 });
  const g = E.across(U0 + 0.02, MID, -1), h = E.across(U1 - 0.45, MID, 1); m.wall(g, { u0: -R, u1: R, y0: 3.6, top: arc(R - 0.01), look: side, holes: [] });
  // its mouth: two boarded doors standing back under the roof's end, the arch edged with a pale band
  uprightBoards(m, h, { u0: -R + 0.1, u1: R - 0.1, y0: 3.6, top: arc(R - 0.1), tones: [0x5b6571, 0x54606c, 0x626c78, 0x58626d], look: of('boards', 0x5b6571), wide: 0.16, seed: 9, from: 2 }); if (m.level > 1) { m.box(h, -0.02, 0.02, 0, 0.03, 4.2, 7.5, NIGHT); for (const y of [4.7, 6.3]) for (const s of [-1, 1]) m.box(h, s < 0 ? -1.4 : 0.08, s < 0 ? -0.08 : 1.4, 0, 0.045, y, y + 0.14, of('boards', 0x4d5762), { under: true }); }
  const e = E.across(U1, MID, 1), P = arc(R + 0.05), Q = arc(R - 0.09); for (let i = 1; i <= n; i++) m.flat(e, [[P[i - 1][0], 0.02, P[i - 1][1]], [P[i][0], 0.02, P[i][1]], [Q[i][0], 0.02, Q[i][1]], [Q[i - 1][0], 0.02, Q[i - 1][1]]], [0, 1, 0], { ...pale, whole: true });
}

// --- the white-roofed hut in the garden above ---------------------------------------------------------------------------------------------------------------
function hut(m) {
  const wall = (holes = []) => ({ look: TIMBER, holes: some(m, holes) }); pentBlock(m, HUT, { u0: -1.6, u1: 1.6, high: [-1.5, 7.85], low: [0.05, 7.35], foot: 5.2, over: [0.08, 0.08, 0.05, 0.1], cover: of('sheet', 0xe4e0d8), verge: of('boards', 0xc9c3b6), seed: 41, walls: { front: wall(), back: wall(), left: wall(), right: wall() } });
}

export const GREAT_PORTH_SHORE = { 232451393: built(house, hut), 232451395: built(lowShed, smallShed), 232451399: built(greyShed), 232451402: built(tunnel), 232541684: built(boatShed) };

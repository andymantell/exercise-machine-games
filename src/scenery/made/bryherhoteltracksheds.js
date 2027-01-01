// The last white-roofed sheds of Bryher. In the overgrown plot between the lane north of Hell Bay and the grassy track: a shed under white sheets (OpenStreetMap 232451867) with a dark hut close beside it (1025182520), and a hut with a white roof among the bushes up the slope (1025182521); and by itself below the hotel's yard, the shed with a white roof and a dark blue gable (1025182548).
// From P94 alone (from the air over the sea to the west, 7 pixels to a metre), with the laser survey's roofs. Heights are metres over mean sea.
// W: the white shed, u from its west end, o out to the south, where its roof falls. B: the dark hut, the same way. U: the hut up the slope, u to the south-east. Q: the shed by the hotel, u along its ridge from the south.
// P94 shows the four roofs with the rust in the corner of the first, the dark side of the hut, the blue gable, and what lies about on the grass: a small white boat turned over, a blue sheet, a heap of pale things with something orange, two white bags by the track's end. What those things are is a guess from a few pixels each.
// Judged, for bushes hide it: every wall but the dark side and the blue gable, every door and window.
import { Frame } from '../parts.js';
import { built, gloss, of } from '../kit/basics.js';
import { bulkBag, laidUpBoat, sheetedHeap } from '../kit/quayside.js';
import { oldSheets } from '../kit/roofs.js';
import { gabledBlock, pentBlock } from '../kit/walls.js';
import { casement } from '../kit/windows.js';

const W = new Frame(-2397.9, -4771.0, 0.9874, -0.1581), B = new Frame(-2389.6, -4767.1, 0.958, -0.287), U = new Frame(-2370.4, -4761.0, 0.68, 0.73), Q = new Frame(-2503.8, -4794.1, -0.37, -0.929);
const some = (m, list) => (m.level > 0.5 ? list : []), boards = (tones) => ({ look: of('boards', tones[0]), boards: { tones, look: of('boards', tones[0]), wide: 0.16 } }), FADED = of('boards', 0x6c7276);
const door = (u0, u1, y0, y1, paint = FADED) => ({ u0, u1, y0, y1, style: 'door', leaf: 'boards', paint, frame: paint, sill: false, step: false, straps: false, deep: 0.08 }), win = (u0, u1, y0, y1) => casement(u0, u1, y0, y1, { split: [0.5] }, { paint: of('boards', 0xc9c9c2), frame: 0.06, deep: 0.08 });
const WEATHERED = boards([0x8d8a83, 0x827f79, 0x98948c, 0x87837b]), SOOTY = boards([0x4a464b, 0x423f44, 0x534f53, 0x464247]), SNOW = [0xe9eeea, 0xe2e9e6, 0xf0f2ee, 0xdfe7e2], RUST = [0xd9c9bb, 0xcdb6a3, 0xe2d6ca];
const sheets = (tones, wide = 1.0) => (m, f, { u0, u1, rows, top, foot, seed = 1 }) => oldSheets(m, f, { u0, u1, rows: rows ?? [top, foot], wide, tones, seed }, { pitch: 0.15, deep: 0.03, hollow: 0.2 });

function whiteShed(m) {
  const a = 0.3, r = 9.9, b = 11.85, y = (o) => 15.43 - 0.26 * (o + 1.07), hi = -3.25, lo = 1.1, part = (u0, u1, tones, over, walls, seed, lay = sheets(tones)) => pentBlock(m, W, { u0, u1, high: [hi, y(hi)], low: [lo, y(lo)], foot: 12.2, over, lay, cover: of('sheet', tones[0]), verge: of('boards', 0xb9bab4), deep: 0.13, seed, walls });
  part(a, r, SNOW, [0.1, 0, 0.1, 0.12], { front: { ...WEATHERED, holes: some(m, [win(2.0, 3.2, 13.7, 14.5), door(5.2, 7.6, 12.95, 14.65)]) }, back: WEATHERED, left: WEATHERED }, 3);
  const halved = (m2, f, { u0, u1, rows: [p, q] }) => { const t = [(p[0] + q[0]) / 2, (p[1] + q[1]) / 2]; sheets(RUST)(m2, f, { u0, u1, rows: [[t[0] - 0.06, t[1]], q], seed: 9 }); sheets(SNOW)(m2, f, { u0, u1, rows: [p, [t[0], t[1] + 0.02]], seed: 8 }); }; // rust only in its lower corner
  part(r, b, SNOW, [0, 0.1, 0.1, 0.12], { front: WEATHERED, back: WEATHERED, right: { ...WEATHERED, holes: some(m, [door(-1.9, -0.9, 13.6, 15.35)]) } }, 7, halved); if (m.level <= 1) m.flat(W, [[r, -1.0, y(-1.0) + 0.05], [b, -1.0, y(-1.0) + 0.05], [b, lo + 0.1, y(lo) + 0.02], [r, lo + 0.1, y(lo) + 0.02]], [0, 0.26, 1], of('sheet', RUST[0]));
}
function darkHut(m) { const GREY = [0x8b8b93, 0x82828b, 0x94949b]; pentBlock(m, B, { u0: -0.65, u1: 3.6, high: [-1.95, 15.62], low: [0, 15.28], foot: 12.6, over: [0.12, 0.12, 0.12, 0.14], lay: sheets(GREY, 0.9), cover: of('sheet', GREY[0]), verge: of('boards', 0x77757a), deep: 0.12, seed: 11, walls: { front: { ...SOOTY, holes: some(m, [door(0.9, 1.8, 13.45, 15.1, of('boards', 0x3a383c))]) }, back: SOOTY, left: SOOTY, right: SOOTY } }); }
function hut(m) { pentBlock(m, U, { u0: 0.1, u1: 3.7, high: [-1.85, 17.15], low: [0.2, 16.85], foot: 14.2, over: [0.1, 0.1, 0.1, 0.14], lay: sheets([0xeef0ef, 0xe7eaea, 0xf3f4f2], 0.9), cover: of('sheet', 0xeef0ef), verge: of('boards', 0xc9cac6), deep: 0.12, seed: 15, walls: { front: { ...WEATHERED, holes: some(m, [door(2.3, 3.2, 15.05, 16.7)]) }, back: WEATHERED, left: WEATHERED, right: WEATHERED } }); }
function hotelShed(m) {
  const NAVY = boards([0x343c52, 0x2e364a, 0x3b435a, 0x31394f]); gabledBlock(m, Q, { u0: 0, u1: 6.1, ridge: [-2.2, 6.85], front: { o: -0.1, eave: [0.05, 5.98] }, back: { o: -4.35, eave: [-4.5, 5.96] }, foot: 3.4, cover: of('sheet', SNOW[0]), lay: sheets([0xf0f1ef, 0xe9ebea, 0xf4f4f2]), crest: of('concrete', 0xe6e6e2), over: [0.1, 0.1], barge: { look: of('boards', 0xdcddd9), high: 0.13 }, fascia: of('boards', 0xdcddd9), spout: null, seed: 21, walls: { front: { ...NAVY, holes: some(m, [win(2.3, 3.4, 4.9, 5.7)]) }, back: { ...NAVY, holes: some(m, [win(2.3, 3.4, 4.9, 5.7)]) }, left: NAVY, right: { ...NAVY, holes: some(m, [door(-3.1, -1.3, 4.25, 6.05, of('boards', 0x2a3144))]) } } });
}
const at = (f, x, z) => { const [a, b] = [x - f.x, z - f.z]; return [a * f.t[0] + b * f.t[1], a * f.n[0] + b * f.n[1]]; };
// The plot's odds and ends, each where P94 has it
function plot(m) {
  if (m.level < 0.5) return; const put = (x, z) => at(W, x, z);
  laidUpBoat(m, W, ...put(-2378.1, -4757.9), 13.95, { long: 2.6, beam: 1.2, deep: 0.42, turn: 1.5, over: true, look: gloss(0xe9eceb), seed: 5 });
  sheetedHeap(m, W, ...put(-2382.8, -4760.4), 13.68, { l: 1.7, w: 1.2, high: 0.45, turn: 0.5, look: of('render', 0x4a63b0), seed: 3 }); sheetedHeap(m, W, ...put(-2380.3, -4761.3), 13.98, { l: 1.0, w: 0.7, high: 0.5, turn: 1.0, look: of('render', 0xc9692f), seed: 4 });
  for (const [x, z, l, h, c, n] of [[-2381.9, -4763.6, 1.9, 1.0, 0xd5d3d0, 7], [-2383.0, -4763.0, 1.5, 0.7, 0xe2e2de, 8], [-2383.6, -4761.7, 1.1, 0.45, 0xd6dcc4, 9], [-2381.1, -4762.6, 0.8, 0.9, 0x9d9a9c, 10]]) sheetedHeap(m, W, ...put(x, z), 13.9, { l, w: l * 0.75, high: h, turn: n * 1.3, look: of('render', c), seed: n });
}
// The pale thing beside the hut up the slope, and what lies where the track ends
function trackEnd(m) { if (m.level < 0.5) return; sheetedHeap(m, U, 4.9, 0.4, 14.95, { l: 1.7, w: 0.8, high: 0.7, turn: 0.2, look: of('render', 0xd5d9db), seed: 14 }); for (const [x, z, s, y] of [[-2361.0, -4747.0, 0.95, 14.9], [-2364.7, -4747.2, 0.95, 14.5], [-2358.4, -4747.0, 0.6, 15.2]]) bulkBag(m, U, ...at(U, x, z), y, { size: s, high: s * 0.9, turn: x, seed: Math.round(-x) }); sheetedHeap(m, U, ...at(U, -2362.0, -4751.0), 15.0, { l: 1.6, w: 1.1, high: 0.5, turn: 0.6, look: of('render', 0xa9c3d3), seed: 12 }); sheetedHeap(m, U, ...at(U, -2369.7, -4745.6), 14.0, { l: 1.5, w: 0.9, high: 0.7, turn: 0.2, look: of('render', 0x9a4f30), seed: 13 }); }
// The white tank beside the shed by the hotel
function tank(m) { const [u, o] = at(Q, -2509.5, -4800.8), [x, , z] = Q.at(u, o, 0), white = of('render', 0xe6e7e4); m.mesh.lathe({ x, z, sides: m.level > 2 ? 24 : m.level > 1 ? 14 : 7, rings: [[0.8, 3.6], [0.8, 5.2], [0.7, 5.35], [0.2, 5.48], [0.001, 5.5]], ...white }); }

export const BRYHER_HOTEL_TRACK_SHEDS = { 232451867: built(whiteShed, plot), 1025182520: built(darkHut), 1025182521: built(hut, trackEnd), 1025182548: built(hotelShed, tank) };

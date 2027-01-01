// Two long white houses joined end to end under the Garrison wall, Hugh Town: the taller one with a wide flat dormer (OpenStreetMap 233004745) and the low one on its south end (992434072).
// Read from P444 and P447 (2015), P762, P1430, P928, P1118, P109, P183 and P188, nine cameras solved together with the laser survey: corners came within about a pixel, at most three.
// The survey of 2023 no longer has the white chimney beside the front dormer; it is made as the photographs of 2015 have it.
// Judged, for no photograph shows them: every opening at the back, the back dormer's windows, the back wing's walls (its roof is surveyed), how the windows are divided, and what stands under the south house's terrace.
// u runs along the fronts from south to north, o out to the east; heights are above mean sea level.
import { Frame, lin } from '../parts.js';
import { lichen } from '../recipes.js';
import { built, gloss, of } from '../kit/basics.js';
import { cappedStack } from '../kit/chimneys.js';
import { pipeRun } from '../kit/fittings.js';
import { uncutWalls } from '../kit/parapets.js';
import { leafMound } from '../kit/planting.js';
import { pitchDormer } from '../kit/roofs.js';
import { backBlock, darkRoom, flatBlock, gabledBlock, gabledCross, partyWall, porchedFront } from '../kit/walls.js';
import { casement, sillsAt } from '../kit/windows.js';
import { lineWall } from '../kit/yardwalls.js';

const F = new Frame(102.5, -596.3, 0.29997, -0.95394), L = { om: -4.39, top: 28.25, back: -7.5, yard: 22.5, floor: 23.15 };
const WHITE = of('render', 0xf0eee9), WARM = of('render', 0xe9e4da), TRIM = gloss(0xf1f2f0), BOARD = gloss(0x5f6662, 'grey'), SPOUT = gloss(0x4f5552, 'grey'), CREST = of('concrete', 0x6a6152), PAVING = of('concrete', 0xa9a294), DUSK = of('render', 0x3b3d40);
const STACK = { ...WHITE, whole: true }, SILL = of('render', 0xe4e2dc), BAND = of('render', 0x5d4a45), LID = of('concrete', 0x9d9a80), LID_EDGE = gloss(0x54544e, 'grey');
const tiles = (seed, slate, ridge, all) => ({ slate, growth: [0x8f7c50, 0x9c8450, 0x7e6e4a], grown: lichen({ ridge, all, seed }), wide: 0.26, gauge: 0.2, vary: 0.2 });
const BROWN = [0x675d52, 0x71655a, 0x5c544b, 0x776a5b], DARK = [0x55504c, 0x5e5853, 0x4c4845, 0x66605a], GREY = [0x85837f, 0x8f8d88, 0x7b7975, 0x989590];
const light = (u0, u1, y0, y1, split = [0.5], vent = [0, 0.72]) => casement(u0, u1, y0, y1, { split, vent }), one = (u0, u1, y0, y1) => light(u0, u1, y0, y1, [], [0]), fixed = (u0, u1, y0, y1, split = []) => casement(u0, u1, y0, y1, { split });
const door = (u0, u1, y0) => ({ u0, u1, y0, y1: y0 + 2, style: 'door', leaf: 'half', panes: [1, 1], paint: TRIM, deep: 0.1, sill: false, step: false }), open = (u0, u1, y0, y1) => ({ u0, u1, y0, y1, style: null, deep: 0.15, sill: false });
const room = (m, { u0, u1, y0, y1 }, o, deep = 1.5) => darkRoom(m, F, { u0, u1, o0: o - deep, o1: o - 0.05, y0, y1, look: DUSK }); // what is seen through an opening without a door
const turned = (holes) => holes.map((h) => ({ ...h, u0: -h.u1, u1: -h.u0 }));

// ---- the tall house
function tall(level) {
  const m = uncutWalls(level), { om, top, back, yard, floor } = L, o = 0.06, eave = 25.05;
  const big = [fixed(1.15, 1.6, 23.42, 24.95), fixed(1.7, 3.0, 23.42, 24.95, [0.5]), fixed(3.1, 3.6, 23.42, 24.95)], high = fixed(11.9, 13.3, 24.42, 24.95, [0.5]);
  const cellar = open(0.5, 3.5, 21.7, 22.6), way = open(5.6, 6.95, floor, 24.9);
  const rear = [light(9.0, 10.2, 23.9, 25.0), door(11.1, 11.95, yard + 0.35), light(12.8, 14.2, 23.9, 25.0)];
  gabledBlock(m, F, { u0: 0.17, u1: 15.2, ridge: [om, top], front: { o, eave: [0.44, 25.0] }, back: { o: back, eave: [-7.66, 26.15] }, foot: 20.4, over: [0.05, 0.1], cover: of('slate', 0x675d52), slates: tiles(81, BROWN, 0.22, 0.13), crest: CREST, fascia: BOARD, spout: SPOUT, seed: 81,
    walls: { front: null, back: { look: WHITE, holes: rear }, left: { look: WHITE, verge: TRIM }, right: { look: WHITE, verge: TRIM, holes: [light(-5.2, -3.5, 26.5, 27.35, [0.34, 0.66], [0, 0.72]), one(-6.3, -5.6, 24.0, 24.6)] } } });
  // the front: a wide window over its white band, and the loggia
  porchedFront(m, F, { u0: 0.17, o, y0: 20.4, top: eave, floor, look: WHITE, paving: PAVING, seed: 82, under: [cellar], runs: [
    { u1: 5.3, holes: big }, { u1: 10.55, back: 1.2, look: WARM, holes: [way, fixed(7.1, 10.35, 24.05, 24.9, [0.25, 0.5, 0.75])] }, { u1: 15.2, holes: [high] }] });
  room(m, cellar, o); room(m, way, o - 1.2);
  if (m.level > 0.5) m.box(F, 7.05, 10.4, o - 1.2, o - 1.12, floor, 24.0, BAND);
  m.box(F, 0.45, 3.85, o, o + 0.28, 22.68, 23.36, WHITE, { under: true }); sillsAt(m, F, o, [high], SILL); if (m.level > 0.5) { sillsAt(m, F.back(0, 0), -back, turned(rear.filter((h) => h.style !== 'door')), SILL); pipeRun(m, F, [[15.0, o + 0.3, 24.85], [15.0, o + 0.06, 24.5], [15.0, o + 0.06, 21.3]], TRIM); }
  m.box(F, 10.9, 12.15, back - 1.1, back, yard - 0.3, yard + 0.34, PAVING, { back: true });
  // the two dormers: the front one seen in every photograph, the back one only in the survey
  pitchDormer(m, F, { u0: 5.25, u1: 11.05, o: -0.82, ridge: [om, top], eave: [0.44, 25.0], rise: 0.3, look: WHITE, cover: LID, edge: LID_EDGE, over: 0.28, high: 0.15, holes: [one(5.9, 6.5, 26.28, 26.95), fixed(8.3, 10.0, 26.28, 26.95, [0.34, 0.67])] });
  pitchDormer(m, F.back(0, 0), { u0: -14.2, u1: -8.5, o: 7.35, ridge: [-om, top], eave: [7.66, 26.15], rise: 0.24, look: WHITE, cover: LID, edge: LID_EDGE, over: 0.12, high: 0.1, holes: [light(-10.5, -9.3, 26.5, 27.25), light(-13.4, -12.2, 26.5, 27.25)] });
  cappedStack(m, F, { u: 4.86, o: -1.0, l: 0.5, w: 0.6, y0: 25.5, y1: 28.1, look: STACK, cap: STACK }); cappedStack(m, F, { u: 7.45, o: -6.55, l: 0.5, w: 0.5, y0: 26.6, y1: 28.8, look: STACK, cap: STACK });
  // the wing behind, two storeys under a pale roof that runs on over the house's own up to its ridge, and the flat-roofed block on its end
  gabledCross(m, F, { way: -1, mid: 4.3, half: 3.85, from: om, to: -15.5, top: 28.2, eave: [4.05, 26.85], over: 0.08, foot: 21.9, cover: of('slate', 0x85837f), slates: tiles(85, GREY, 0.1, 0.05), crest: of('concrete', 0x8b8984), fascia: TRIM, spout: SPOUT, seed: 85,
    walls: { low: { look: WHITE, holes: [light(-10.6, -9.4, 25.4, 26.5), light(-13.9, -12.7, 25.4, 26.5), light(-10.6, -9.4, 23.5, 24.6), light(-13.9, -12.7, 23.5, 24.6)] }, high: { look: WHITE, holes: [light(-10.6, -9.4, 25.4, 26.5), light(-13.9, -12.7, 25.4, 26.5), door(-9.7, -8.85, yard + 0.15), light(-13.9, -12.5, 23.5, 24.6)] }, end: { look: WHITE, verge: TRIM, holes: [light(3.5, 5.1, 25.6, 26.7)] } } });
  const P = (u, v) => { const [x, , z] = F.at(u, v, 0); return [x, z]; };
  flatBlock(m, [P(7, -15.45), P(7, -19.1), P(1.5, -19.1), P(1.5, -15.45)], { y0: 21.9, top: 24.7, look: WHITE, sunk: 0.05, cope: BOARD, walls: [{ holes: () => [door(1.5, 2.35, yard + 0.1)] }, { holes: () => [light(2.0, 3.4, 23.5, 24.3)] }, {}, { none: true }] });
  // the flat-roofed rooms on the north end, set askew
  flatBlock(m, [P(15.15, -0.7), P(22.2, -4.4), P(21.6, -7.1), P(15.15, -5.5)], { y0: 20.4, top: 23.55, look: WHITE, sunk: 0.05, cope: BOARD, walls: [{ holes: () => [light(1.6, 3.0, 22.3, 23.3), light(4.9, 6.3, 22.3, 23.3)] }, {}, { holes: () => [door(1.0, 1.85, 21.5), light(3.4, 4.6, 22.3, 23.2)] }, { none: true }] });
  terrace(m, o); bed(m);
}
// the raised bed of tan stone before the loggia
const TAN = { tones: [0xa38d7a, 0xae9884, 0x968272, 0xb7a28f, 0xa08c80].map(lin), look: of('coursed', 0xa48e7c), mortar: of('concrete', 0x857565), high: [0.16, 0.34], long: [0.22, 0.6], rag: 0.04, joint: 0.006, swell: 0.01, rough: 0.008, split: 0.2, vary: 0.24 };
function terrace(m, o) {
  const line = [[5.0, o], [5.0, 1.35], [12.5, 1.6], [12.5, o]]; m.flat(F, line.map(([u, v]) => [u, v, 23.06]), [0, 0, 1], PAVING);
  if (m.level > 1) lineWall(m, F, line, { foot: 20.3, top: [23.1, 23.0], wide: 0.4, seed: 88, how: TAN }); else m.box(F, 4.85, 12.65, o, 1.7, 20.3, 23.05, TAN.look);
}

// what grows on and before the bed: rust-red and yellow-green shrubs among dark ones, [u, o, foot, across, high, kind]
const RUST = [0x5f463a, 0x6d5140, 0x53403a, 0x625238], LIME = [0x66703a, 0x757b42, 0x56632f, 0x838249], DEEP = [0x3f5530, 0x4d6639, 0x34472a, 0x556b40];
const BED = [[5.6, 1.9, 21, 0.7, 1.5, DEEP], [6.5, 2, 21, 0.8, 1.85, RUST], [7.5, 2.5, 20.7, 1, 1.35, DEEP], [8.6, 1.9, 21, 0.7, 1.55, LIME], [9.5, 2.1, 20.9, 1, 1.95, RUST], [10.4, 2.7, 20.6, 0.9, 1.4, DEEP], [11.1, 1.95, 21, 0.8, 1.9, RUST], [12.1, 2.2, 20.9, 1, 1.65, LIME], [13.1, 2, 20.9, 0.8, 1.2, DEEP], [4.6, 1.8, 21, 0.9, 1.75, LIME], [3.6, 2.5, 20.7, 1.1, 1.55, LIME], [2.3, 2.3, 20.8, 0.8, 1.2, DEEP], [1.3, 2.8, 20.6, 1, 1.5, DEEP], [8.3, 0.95, 23, 0.5, 0.35, RUST], [9, 1.05, 23, 0.35, 0.25, LIME], [11.5, 0.95, 23, 0.5, 0.4, DEEP]];
function bed(m) {
  for (const [i, [u, o, y, r, h, tones]] of BED.entries()) { if (r < 0.6 && m.level < 2) continue; const [x, , z] = F.at(u, o, 0), looks = tones.map((c) => of('render', c)); leafMound(m, [x, z, y], r, h, { looks, many: 800, size: 0.075, loose: 1.5, crown: 0.7, inside: of('render', tones[2]), afar: looks.slice(0, 3).map((l) => ({ ...l, whole: true })), seed: 5 + i * 2 }); }
}

// ---- the low house on its south end, with the terrace on posts before it
function low(level) {
  const m = uncutWalls(level), o = 0.15, u0 = -9.2, u1 = 0.17, top = 25.75, om = -4.28, back = -8.75, floor = 23.1;
  const stores = [open(-8.2, -5.6, 20.6, 22.5), open(-2.6, -1.1, 20.6, 22.5)], rear = [light(-8.6, -7.4, 23.7, 24.7), door(-1.9, -1.05, 22.75)], bump = [light(-5.4, -3.8, 23.7, 24.3)];
  gabledBlock(m, F, { u0, u1: m.level <= 1 ? u1 + 0.05 : u1, ridge: [om, top], front: { o, eave: [0.7, 24.75] }, back: { o: back, eave: [-8.95, 24.8] }, foot: 20.2, over: [0.12, 0], cover: of('slate', 0x55504c), slates: tiles(91, DARK, 0.08, 0.04), crest: of('concrete', 0x5b5650), fascia: BOARD, spout: SPOUT, seed: 91,
    walls: { front: null, back: { look: WHITE, holes: rear }, left: { look: WHITE, verge: TRIM, holes: [light(-3.6, -2.2, 23.7, 24.7)] } } });
  porchedFront(m, F, { u0, o, y0: 19.6, top: 24.84, floor, look: WHITE, paving: PAVING, seed: 92, under: stores, runs: [
    { u1: -8.6 }, { u1: -5.3, back: 0.9, holes: [fixed(-8.1, -6.2, floor + 0.05, 24.7, [0.34, 0.67])] }, { u1: -2.65, holes: [light(-4.6, -3.6, 23.95, 24.7)] }, { u1: -1.05, back: 0.9, holes: [fixed(-2.5, -1.2, floor + 0.05, 24.7, [0.5])] }, { u1 }] });
  for (const h of stores) room(m, h, o);
  backBlock(m, F, -6.6, -2.5, -10.9, back, 24.35, 24.78, WHITE, { foot: 21.9, holes: [light(-5.4, -3.8, 23.5, 24.15)], roof: of('slate', 0x55504c) });
  if (m.level > 0.5) m.box(F, -2.1, -0.85, back - 0.9, back, 22.2, 22.74, PAVING, { back: true });
  if (m.level <= 1) partyWall(m, F, u1, 1, { foot: 20.4, ridge: [om, top], front: [o, 24.84], back: [back, 24.8], look: WHITE });
  m.box(F, -8.9, 0.6, o, 3.5, 22.78, 23.05, WARM, { under: true }); // the terrace, white posts and a pair of white panels below its edge
  for (const [a, b] of [[-8.75, -8.5], [-4.3, -3.5], [-0.75, -0.45]]) m.box(F, a, b, 3.1, 3.4, 19.2, 22.78, WHITE, { back: true });
}

export const GARRISON_WHITE = { 233004745: built(tall), 992434072: built(low) };

// The south end of the Porthmellon industrial estate, St Mary's: two white-roofed sheds of two units each (OpenStreetMap 232838229 with 232838235, and 232838233 with 232838234), the long brown one with nine roof lights (232838232) and the grey gabled one by the beach road (232838231).
// All from P84, from the air over the fields to the north-east, about 9 pixels to a metre, solved together with the laser survey: every roof, its colours and lights, the front of the white shed in the middle and the dark gable of the grey one. The photograph is older than the survey.
// Judged, as no photograph shows them: every side turned to the south-west, with its doors and shutters; the makes of doors and sheets; what is behind the open bay; the brown shed's walls, hidden by the hedge, and the low part at its back (survey and map only).
// Left out: a low end at the middle shed's south-east side (992580410, drawn as nothing), in the survey and on the map but not in the photograph; the cars and lorries of that day, but for one tractor and the boats laid up.
// Each frame runs along a shed's north-east side from its south-east end, o out to the north-east; heights are metres over mean sea level.
import { corrugated } from '../kit.js';
import { Frame } from '../parts.js';
import { built, gloss, of } from '../kit/basics.js';
import { trailerBoat } from '../kit/quayside.js';
import { clearSheets } from '../kit/roofs.js';
import { cabTractor } from '../kit/quayside.js';
import { boardedBarn, openBay, pentBlock, seamedWall, sheetGable } from '../kit/walls.js';
import { halfDoor, lightPane, rollerShutter } from '../kit/windows.js';

const A = new Frame(960.32, -717.25, -0.6455, -0.7638), B = new Frame(948.72, -731.03, -0.6414, -0.7672), C = new Frame(934.71, -750.67, -0.7669, 0.6417), D = new Frame(929.6, -702.28, -0.6368, -0.771); // C alone runs along its north-west side instead, as its gable looks north-east
const WHITE_SHEET = of('sheet', 0xdde2e4), BLOCKWORK = { look: of('render', 0xb4b1a8), stain: { marks: [0x96938a, 0xa29f95, 0x87847b], much: 0.25, cell: 0.14 } }, NAVY = gloss(0x2c3346, 'black', 110), GREY_TRIM = gloss(0x8a9197, 'grey', 150), STEEL = gloss(0x9aa3a8, 'grey', 150), FRAME = gloss(0x50565c, 'grey', 140);
const box = { pitch: 0.2, deep: 0.032, vary: 0.05 }, sheets = (look, waves, seed) => (m, f, { u0, u1, rows: [a, b] }) => corrugated(m, f, { u0, u1, o0: a[0], y0: a[1], o1: b[0], y1: b[1] }, look, { ...waves, seed });
const bare = (h) => ({ ...h, style: null, sill: false, deep: 0.1 }), plain = (u0, u1, y0, y1, paint = NAVY) => ({ ...halfDoor(u0, u1, y0, y1, paint), leaf: 'boards' });

// ---- the shed at the north corner: its roof falls away from the fields, so that its tall dark side is the one the photograph sees; two units side by side
const LA = 14.83, SLATE_GREY = gloss(0x4b525c, 'grey', 150);
function north(m) {
  const roof = (o) => 8.73 + (o - 0.21) * 0.1164, L = 0.1, R = LA - 0.1, face = 0.05, back = -13.55, f = A.back(0, 0), doors = [[1.3, 4.9], [8.7, 12.3]], small = [[5.6, 6.5], [13.0, 13.9]];
  const wall = { look: BLOCKWORK.look, stain: BLOCKWORK.stain };
  pentBlock(m, A, { u0: L, u1: R, high: [face, roof(face)], low: [back, roof(back)], foot: 2.9, walls: { left: wall, right: wall, back: { ...wall, holes: [...doors.map(([u0, u1]) => bare({ u0, u1, y0: 3.3, y1: 6.5 })), ...small.map(([a, b]) => plain(a, b, 3.3, 5.4))] } }, over: [0.1, 0.1, 0.16, 0.16], lay: sheets(WHITE_SHEET, box, 3), cover: WHITE_SHEET, verge: gloss(0xd7dcde), deep: 0.2, seed: 3 });
  seamedWall(m, A, { u0: L, u1: 14.0, o: face, y0: 2.9, top: [[L, roof(face) - 0.06], [14.0, roof(face) - 0.06]], look: SLATE_GREY, seed: 5 }); m.wall(A, { u0: 14.0, u1: R, o: face, y0: 2.9, top: [[14.0, roof(face) - 0.06], [R, roof(face) - 0.06]], look: of('render', 0xa9afb2) }); // its last metre is paler
  for (const [u0, u1] of doors) rollerShutter(m, f, { u0: -u1, u1: -u0, y0: 3.3, y1: 6.5, o: -back, look: STEEL });
}

// ---- the middle shed: a pale front with an open bay, dark doors and windows, under a board along the eave
const LD = 14.97;
function middle(m) {
  const roof = (o) => 6.66 - (o - 0.15) * 0.1205, face = -0.05, back = -7.15, L = 0.1, R = LD - 0.1, floor = 3.05, bay = { u0: 4.65, u1: 7.0, y0: floor, y1: 6.15 }, front = { look: of('render', 0xc3c5c6), stain: { marks: [0xa9abab, 0x9a9b9a, 0xb4b5b3], much: 0.3, cell: 0.13 } };
  pentBlock(m, D, { u0: L, u1: R, high: [back, roof(back)], low: [face, roof(face)], foot: 2.6, walls: { left: BLOCKWORK, right: BLOCKWORK, back: { ...BLOCKWORK, holes: [lightPane(2.6, 3.8, 5.6, 6.4, FRAME), plain(5.6, 6.5, 3.1, 5.15), lightPane(10.2, 11.4, 5.6, 6.4, FRAME)] },
    front: { ...front, holes: [lightPane(1.3, 2.25, 4.9, 6.05, FRAME), plain(2.72, 3.6, floor, 5.7), bare(bay), { ...lightPane(8.0, 10.4, 5.2, 6.1, FRAME), style: { split: [0.33, 0.67] } }, plain(11.5, 12.4, floor, 5.9), lightPane(12.75, 13.55, 5.3, 6.1, FRAME)] } },
    over: [0.1, 0.1, 0.14, 0.2], lay: sheets(WHITE_SHEET, box, 7), cover: WHITE_SHEET, verge: gloss(0xd0d6d9), deep: 0.18, seed: 7 });
  openBay(m, D, { ...bay, o: face - 0.1 });
  if (m.level > 0.5) m.box(D, 7.2, 10.65, 0.16, 0.22, 6.3, 6.82, gloss(0x8288a0, 'grey', 150), { back: true, under: true });
}

// ---- the brown shed: sheets gone rusty along the ridge and the north-west verge, nine old clear ones yellowed in the slope towards the fields
const BROWN = of('sheet', 0x5b494a), RUST = of('sheet', 0x7f5c4a), DRAB = { look: of('render', 0x8f877b), stain: { marks: [0x776f64, 0x827a6e, 0x6b645a], much: 0.3, cell: 0.14 } }, WAVES = { pitch: 0.15, deep: 0.035, vary: 0.14, hollow: 0.25 }, LB = 20.58;
function brown(m) {
  const foot = 2.8, top = 8.54, mid = -9.86, slope = (o) => (o > mid ? top - ((o - mid) * 2.67) / 10 : top - ((mid - o) * 1.68) / 6.14), K = B.back(0, 0), doors = [[10.2, 13.8]], side = { look: of('sheet', 0x625052) };
  boardedBarn(m, B, { u0: 0.14, u1: LB - 0.14, ridge: [mid, top], front: { o: 0, eave: [0.14, 5.87] }, back: { o: -15.84, eave: [-16, 6.86] }, foot, cover: { sheet: BROWN, waves: WAVES, lengths: [0.5] }, verge: RUST, cap: RUST, fascia: of('boards', 0x54443f), over: 0.13, seed: 11,
    walls: { front: DRAB, left: side, right: side, back: { ...DRAB, holes: [...doors.map(([u0, u1]) => bare({ u0, u1, y0: 3.2, y1: 6.3 })), plain(15.0, 15.9, 3.2, 5.25)] } } });
  clearSheets(m, B, { at: [2.05, 4.1, 6.1, 8.12, 10.2, 12.2, 14.2, 16.25, 18.3].map((u) => [u, u + 1.02]), top: [-7.7, slope(-7.7)], foot: [-2.3, slope(-2.3)], look: of('sheet', 0xbdb5a0), waves: { pitch: 0.15, deep: 0.035 }, seed: 4 });
  for (const [u0, u1] of doors) rollerShutter(m, K, { u0: -u1, u1: -u0, y0: 3.2, y1: 6.3, o: 15.84, look: STEEL });
  // the low part that carries the back slope on, over the south-east end
  pentBlock(m, B, { u0: 0.3, u1: 8.15, high: [-15.84, 6.84], low: [-20.25, 5.86], foot, walls: { back: { ...DRAB, holes: [lightPane(1.6, 2.8, 4.5, 5.3, FRAME), plain(4.2, 5.1, 3.1, 5.1)] }, left: DRAB, right: DRAB }, over: [0.1, 0.12, 0, 0.14], lay: sheets(BROWN, WAVES, 17), cover: BROWN, verge: RUST, seed: 13 });
}

// ---- the grey shed: its gable to the fields, a pale strip beside the ridge and four faint clear sheets in the south-east slope
const GREY_SHEET = of('sheet', 0x868994), GABLE_GREY = of('sheet', 0x7d8286), PALE_STRIP = of('sheet', 0xbfc0bd);
function grey(m) {
  const T = 9.89, mid = 6.55, back = (o) => T - (mid - o) * 0.3176, E = 12.97, L = -0.1, R = 12.25, foot = 3.1, door = { u0: 4.6, u1: 8.4, y0: 3.55, y1: 7.0 }, clad = { look: GABLE_GREY }; // u runs in from the gable here, o out to the north-west
  boardedBarn(m, C, { u0: L, u1: R, ridge: [mid, T], front: { o: E - 0.14, eave: [E, 7.68] }, back: { o: 0.14, eave: [0, 7.81] }, foot, cover: { sheet: GREY_SHEET, waves: { ...WAVES, vary: 0.1 } }, verge: GREY_TRIM, cap: of('sheet', 0x9da0a2), fascia: GREY_TRIM, over: 0.14, seed: 21,
    walls: { front: BLOCKWORK, back: BLOCKWORK, left: clad, right: { look: GABLE_GREY, holes: [bare(door), plain(10.0, 10.9, 3.55, 5.6)] } } });
  const line = (o) => T - 0.1 - (o > mid ? ((o - mid) * 2.21) / 6.42 : (mid - o) * 0.3176), G = C.across(L, 0, -1), s = Math.sign((G.at(1, 0, 0)[0] - G.at(0, 0, 0)[0]) * C.n[0] + (G.at(1, 0, 0)[2] - G.at(0, 0, 0)[2]) * C.n[1]), H = C.across(R, 0, 1), t = -s;
  if (m.level > 2) sheetGable(m, G, { o: 0.004, y0: 5.2, top: [0.14, mid, E - 0.14].map((o) => [s * o, line(o)]).sort((p, q) => p[0] - q[0]) }, GABLE_GREY, { pitch: 0.2, deep: 0.03, streaks: 0.1, seed: 3 });
  clearSheets(m, C, { at: [[2.1, 3.1], [4.3, 5.3], [6.7, 7.7], [8.9, 9.9]], top: [3.5, back(3.5)], foot: [1.3, back(1.3)], look: of('sheet', 0xb9bbc6), waves: WAVES, seed: 9 });
  clearSheets(m, C, { at: [[L - 0.13, R + 0.13]], top: [6.45, back(6.45)], foot: [5.85, back(5.85)], look: PALE_STRIP, waves: WAVES, seed: 2 });
  rollerShutter(m, H, { u0: Math.min(t * door.u0, t * door.u1), u1: Math.max(t * door.u0, t * door.u1), y0: door.y0, y1: door.y1, look: STEEL });
}

// ---- what stands about the yards: two boats laid up behind the grey shed, the red tractor by the lane
function boats(m) { trailerBoat(m, [909.9, -746.4, 3.5], [905.6, -745.9, 3.5], { beam: 1.7, high: 0.8, hull: [0xe9e9e2, 0xe9e9e2, 0xe9e9e2, 0xe9e9e2, 0xdfe0da, 0xdfe0da], seed: 3 }); trailerBoat(m, [912.1, -748.9, 3.5], [908.9, -749.9, 3.5], { beam: 1.5, high: 0.7, hull: [0xeceae2, 0xeceae2, 0xeceae2, 0xeceae2, 0xeceae2, 0xd8dbd8], seed: 8 }); }
function tractor(m) { cabTractor(m, D, -3.3, -2.9, 3.05, { turn: Math.PI / 2 }); }

export const PORTHMELLON_ESTATE_SOUTH = { 232838233: built(north), 232838234: built(() => {}), 232838229: built(middle, tractor), 232838235: built(() => {}), 992580410: built(() => {}), 232838232: built(brown), 232838231: built(grey, boats) };

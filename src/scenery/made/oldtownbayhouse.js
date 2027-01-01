// The white house across the bay from Old Town quay, St Mary's (OpenStreetMap 233166471), and its garage (993655879): seven small-paned windows round a blue door under old slates, a sunroom and a low wing beside it, a grey stone wall before it.
// Solved from P249 (the front), P244, P1115 (the north-west gable) and P242 together with the laser survey, which gives the flat-roofed block behind and the depth of wing and garage.
// Judged, as no photograph found shows them: the back with its windows, the east gable, the sunroom's side. The white thing before the door, a splayed white wall with a gap over it, is drawn as P249 shows it; what it is for is not known.
// A window over the door has been filled in: only its ghost shows in the white, and it is not drawn. The chimneys show no pots.
// M: u runs along the front from its north-west end, o out to the sea; G: the garage's front. Heights are above mean sea level.
import { built, gloss, hexes, of } from '../kit/basics.js';
import { Frame } from '../parts.js';
import { lichen, POINTING } from '../recipes.js';
import { boxSash, casement, sillsAt } from '../kit/windows.js';
import { bargeBoard, crest, fasciaLid, slateSlope } from '../kit/roofs.js';
import { pottedStack } from '../kit/chimneys.js';
import { beddedWall, castWall, picketGate } from '../kit/yardwalls.js';
import { gravel, greatBoulder } from '../kit/ground.js';
import { grow } from '../kit/planting.js';

export const M = new Frame(1461.478, -69.825, 0.85, 0.5267), G = new Frame(1489.146, -60.806, 0.8734, 0.487);
const A = 0.25, L = 11.98, D = -5.21, MID = -2.59, TOP = 16.04, EAVE = 14.28, FALL = (TOP - EAVE) / (0.14 - MID), FOOT = 8.3, FLOOR = 9.15, at = (o) => TOP - FALL * Math.abs(o - MID);
const WHITE = of('render', 0xf3f3ef), GLOSS = gloss(0xf2f2ee), BLUE = gloss(0x2b3568, 'blue'), LEAD = of('concrete', 0x8d9296), FELT = of('concrete', 0x85837c), DARK = gloss(0x3a3c3e, 'black'), RED = of('concrete', 0x75594b);
const SLATE = { slate: [0x6c6f70, 0x747778, 0x646768, 0x7b7c7a], growth: [0x8a5f48, 0x7d5845, 0x946a4f, 0x77604f], grown: (u, v) => Math.max(0.04, Math.min(0.85, 1.05 - 0.55 * v + 0.12 * Math.sin(u * 1.7))) }, BROWN = { slate: [0x77695e, 0x6f6259, 0x80726a, 0x6a6058], growth: [0x8a6a52, 0x7d6350], grown: lichen({ ridge: 0.6, all: 0.15 }) };
const STONE = { stone: { tones: hexes([0x9e9584, 0xa89f8e, 0x928978, 0xb0a794, 0x8b8272, 0xa0937c]), look: of('coursed', 0x9d9482), mortar: POINTING.tan, high: [0.14, 0.26], long: [0.22, 0.6], split: 0.35, rag: 0.04, joint: 0.01, swell: 0, rough: 0.01, vary: 0.22 } };
const sash = (c, y0, y1, w = 0.9) => boxSash(c - w / 2, c + w / 2, y0, y1, 3, { deep: 0.1, frame: 0.06 }), plain = (u0, u1, y0, y1, split = [], more = {}) => casement(u0, u1, y0, y1, { split }, { deep: 0.08, ...more });
const list = (m, l) => (m.level > 0.5 ? l : []), flip = (l) => l.map((h) => ({ ...h, u0: -h.u1, u1: -h.u0 }));

// Two slopes of slates over a ridge along u, with a dark gutter at each foot. feet: [o, y] at the front and at the back.
function slates(m, f, a, b, [mid, top], feet, kind, seed) {
  for (const [i, [o, y]] of feet.entries()) { const g = i ? f.back(0, 0) : f, s = i ? -1 : 1; slateSlope(m, g, { top: [s * mid, top], foot: [s * o, y], left: () => (i ? -b : a), right: () => (i ? -a : b), kind, gold: kind.grown, seed: seed + i, eave: DARK }); }
  crest(m, f, [a, mid, top + 0.03], [b, mid, top + 0.03], RED, 0.09);
}

const WINDOWS = [2.83, 7.75, 10.45].flatMap((u) => [sash(u, 12.72, 14.0), sash(u, 10.17, 11.48)]), DOOR = { u0: 4.78, u1: 5.72, y0: FLOOR + 0.08, y1: 11.5, style: 'door', leaf: 'boards', paint: BLUE, frame: BLUE, deep: 0.12, sill: false };
function house(m) {
  const f = M, W = f.across(A, 0, -1), E = f.across(L, 0, 1), R = f.back(0, 0), line = [[D, at(D) - 0.04], [MID, TOP - 0.04], [0, at(0) - 0.04]], turned = line.map(([o, y]) => [-o, y]).reverse(), high = [sash(-1.1, 12.4, 13.85, 0.85)], rear = list(m, flip([sash(9.2, 12.72, 13.9), plain(8.6, 9.8, 10.2, 11.3, [0.5])]));
  m.wall(f, { u0: A, u1: L, y0: FOOT, top: [[A, at(0) - 0.04], [L, at(0) - 0.04]], look: WHITE, holes: [...WINDOWS, ...list(m, [DOOR])] }); m.wall(R, { u0: -L, u1: -A, o: -D, y0: FOOT, top: [[-L, at(D) - 0.04], [-A, at(D) - 0.04]], look: WHITE, holes: rear });
  m.wall(W, { u0: D, u1: 0, y0: FOOT, top: line, look: WHITE, holes: list(m, high) }); m.wall(E, { u0: 0, u1: -D, y0: FOOT, top: turned, look: WHITE });
  slates(m, f, A - 0.03, L + 0.03, [MID, TOP], [[0.14, EAVE], [D - 0.14, EAVE]], SLATE, 3); sillsAt(m, f, 0, WINDOWS, WHITE, 0.06); if (m.level > 0.5) { sillsAt(m, W, 0, high, WHITE, 0.06); sillsAt(m, R, -D, rear, WHITE, 0.06); }
  for (const [a, b, top] of [[A - 0.01, A + 0.84, 16.93], [L - 0.84, L + 0.01, 16.86]]) pottedStack(m, f, { u0: a, u1: b, o0: MID - 0.5, o1: MID + 0.5, foot: TOP - 0.7, top, look: WHITE, lip: WHITE, pots: 0 });
  if (m.level > 1) { m.box(f, 4.55, 5.95, 0, 0.45, FOOT, FLOOR + 0.07, of('concrete', 0xa39c8e)); m.box(f, 5.94, 6.1, 0, 0.14, 11.36, 11.56, DARK, { under: true }); }
  rearBlock(m); sunroom(m); wing(m); front(m); tor(m); grow(m, 'oldtownbayhouse');
}

// The block behind: two storeys under a flat roof, its back wall all but as high as the main eaves.
function rearBlock(m) {
  const f = M, a = 1.2, b = 6.3, o = -7.6, top = 14.2, W = f.across(a, 0, -1), E = f.across(b, 0, 1), R = f.back(0, 0), holes = list(m, flip([plain(1.9, 3.1, 12.6, 13.7, [0.5]), plain(4.5, 5.5, 12.6, 13.7, [0.5]), plain(1.9, 3.1, 10.5, 11.6, [0.5])]));
  m.wall(R, { u0: -b, u1: -a, o: -o, y0: FOOT, top: [[-b, top], [-a, top]], look: WHITE, holes }); m.wall(W, { u0: o, u1: D + 0.05, y0: FOOT, top: [[o, top], [D + 0.05, top]], look: WHITE }); m.wall(E, { u0: -D - 0.05, u1: -o, y0: FOOT, top: [[-D - 0.05, top], [-o, top]], look: WHITE });
  fasciaLid(m, f, { u0: a - 0.08, u1: b + 0.08, o0: o - 0.1, o1: D + 0.1, y: 14.45, deep: 0.3, look: GLOSS, felt: FELT }); sillsAt(m, R, -o, holes, WHITE, 0.06);
}

// The sunroom: a band of tall lights with small panes in its middle, under a flat roof edged with lead.
function sunroom(m) {
  const f = M, a = L - 0.02, b = 15.57, o = -0.38, back = -6.87, top = 11.86, E = f.across(b, 0, 1), R = f.back(0, 0), band = [plain(12.27, 13.1, 10.1, 11.62, [0.5]), boxSash(13.24, 14.28, 10.1, 11.62, 4, { deep: 0.08, frame: 0.06 }), plain(14.42, 15.22, 10.1, 11.62, [0.5])], side = list(m, [plain(1.0, 2.6, 10.1, 11.6, [1 / 3, 2 / 3]), plain(3.4, 4.3, FLOOR + 0.08, 11.5, [])]);
  m.wall(f, { u0: a, u1: b, o, y0: FOOT, top: [[a, top], [b, top]], look: WHITE, holes: band }); m.wall(E, { u0: -o, u1: -back, y0: FOOT, top: [[-o, top], [-back, top]], look: WHITE, holes: side }); m.wall(R, { u0: -b, u1: -a, o: -back, y0: FOOT, top: [[-b, top], [-a, top]], look: WHITE }); m.wall(f.across(a, 0, -1), { u0: back, u1: D, y0: FOOT, top: [[back, top], [D, top]], look: WHITE });
  fasciaLid(m, f, { u0: a, u1: b + 0.12, o0: back - 0.05, o1: o + 0.14, y: 12.12, deep: 0.28, look: LEAD, felt: FELT }); m.box(f, 13.9, b + 0.05, -4.3, -4.1, 12.1, 12.42, WHITE, { back: true }); sillsAt(m, f, o, [{ ...band[0], u1: band[2].u1 }], WHITE, 0.07);
}

// The low wing set back beside it, its back slope running down lower than its front.
function wing(m) {
  const f = M, a = 15.42, b = 22.1, o = -6.87, back = -10.84, mid = -8.33, top = 12.57, fall = 0.7, y = (v) => top - fall * Math.abs(v - mid), W = f.across(a, 0, -1), E = f.across(b, 0, 1), R = f.back(0, 0), line = [[back, y(back) - 0.04], [mid, top - 0.04], [o, y(o) - 0.04]], win = [plain(17.5, 19.9, 10.38, 11.02, [0.25, 0.5, 0.75])];
  m.wall(f, { u0: a, u1: b, o, y0: FOOT, top: [[a, y(o) - 0.04], [b, y(o) - 0.04]], look: WHITE, holes: win }); m.wall(R, { u0: -b, u1: -a, o: -back, y0: FOOT, top: [[-b, y(back) - 0.04], [-a, y(back) - 0.04]], look: WHITE }); m.wall(W, { u0: back, u1: o, y0: FOOT, top: line, look: WHITE }); m.wall(E, { u0: -o, u1: -back, y0: FOOT, top: line.map(([v, h]) => [-v, h]).reverse(), look: WHITE });
  slates(m, f, a - 0.05, b + 0.08, [mid, top], [[o + 0.14, y(o + 0.14)], [back - 0.14, y(back - 0.14)]], BROWN, 11); sillsAt(m, f, o, win, WHITE, 0.06);
}

// Before it: the grey stone wall along the lane, stepping up before the sunroom, its white end pier, and the white splayed piece opposite the door.
const WALL = [[-5.5, 6.0, 8.68], [-2, 6.1, 8.85], [1.5, 6.25, 9.05], [4.35, 6.3, 9.18]], WALL2 = [[6.95, 6.3, 9.22], [9, 6.2, 9.27], [11.1, 6.0, 9.3]], WALL3 = [[11.1, 6.0, 9.58], [14, 5.4, 9.62], [17, 4.9, 9.68], [21.3, 4.3, 9.72]];
const LAND = [[7.5, 8.35], [6, 8.45], [4, 8.62], [2, 8.87], [0, 9.03], [-2, 9.2], [-4, 9.34], [-6, 9.47], [-8, 9.65]], DRIVE = (o) => { const i = Math.max(1, Math.min(LAND.length - 1, LAND.findIndex(([v]) => v <= o))), [a, p] = LAND[i - 1], [b, q] = LAND[i]; return p + ((q - p) * (a - o)) / (a - b); }; // the game's ground along the drive
function front(m) {
  const f = M; for (const [i, l] of [WALL, WALL2, WALL3].entries()) { if (m.level > 1) beddedWall(m, f, l, { foot: 7.0, wide: 0.42, face: STONE, caps: [0xaaa08e, 0x9c9281, 0xb3a997, 0x8f8575], bed: of('concrete', 0xa79d8b), seed: 31 + i }); else castWall(m, f, [l[0], l.at(-1)].map(([u, o, y]) => [u, o, 7.0, y]), { wide: 0.42, look: of('rubble', 0x9d9482), cap: of('rubble', 0xa79d8b), ends: [true, true] }); }
  m.box(f, -6.15, -5.5, 5.7, 6.35, 6.8, 8.85, WHITE, { back: true }); const P = [[4.4, 6.25], [4.85, 6.95], [6.45, 6.95], [6.9, 6.25]].map(([u, o]) => [u, o, 7.0, 8.9]); castWall(m, f, P, { wide: 0.2, round: 0.05, look: WHITE, cap: WHITE, ends: [true, true] }); m.box(f, 4.7, 6.6, 7.05, 7.7, 7.0, 7.85, of('concrete', 0xb0a895));
  gravel(m, f, [[22.8, 6.4], [22.9, 4], [23.2, 2], [22.8, 0], [22.7, -2], [22.7, -4], [22.8, -5.6]], [[26.4, 6.4], [26.4, 4], [26.4, 2], [26.7, 0], [28.2, -2], [31.2, -4.9], [32.0, -6.4]], (u, o) => DRIVE(o) + 0.045 * Math.max(0, u - 27) + 0.07, { look: of('concrete', 0xa37f74), stones: [0xb08c80, 0x96746a, 0xc09e92, 0x8a6a62, 0xa88478], many: 90, seed: 9 });
  for (const [u, o] of [[23.0, 1.5], [26.6, 1.5]]) m.box(f, u - 0.17, u + 0.17, o - 0.17, o + 0.17, 8.2, 10.2, WHITE, { back: true }); const pale = { high: 1.05, rise: 0, paint: gloss(0xcfc9b9) }; picketGate(m, f, 21.45, 22.8, 1.5, 8.95, pale); picketGate(m, f, 26.8, 28.15, 1.5, 9.0, pale);
}

// The tor of great stones on the rise behind the house, which shows over its roof (P249).
const TOR = [[5.85, -25, 1.5, 2.6, 17.35], [4.25, -25, 1.4, 2.2, 16.95], [3.05, -25.3, 1.3, 2.0, 16.7], [2.0, -24.8, 1.1, 1.7, 16.2], [4.7, -26.9, 3.0, 1.9, 17.0], [6.75, -23.9, 1.0, 1.5, 15.9], [1.2, -25.8, 1.2, 1.4, 15.75]], GROUND = 14.4;
function tor(m) {
  if (m.level < 1) { m.box(M, 2.6, 6.5, -26.8, -24.2, GROUND, 16.9, of('rubble', 0xa4947f), { back: true }); return; }
  for (const [i, [u, o, l, w, top]] of TOR.entries()) greatBoulder(m, M, u, o, (top + GROUND) / 2, [l, w, top - GROUND], { square: 0.75, cut: 6, turn: 0.25 * Math.sin(i * 2.3), tones: [0xa99884, 0x95867a, 0xb9a892], lichen: 0.25, fine: m.level > 2 ? 0.09 : m.level > 1 ? 0.25 : 0.5, seed: 5 + i });
}

// The garage: one white gable to the drive with a blue door, its roof running back.
function garage(m) {
  const f = G, w = 3.71, d = -4.5, top = 12.57, fall = (12.57 - 11.4) / (w / 2), y = (u) => top - fall * Math.abs(u - w / 2), R = f.back(0, 0), F = 8.7, line = [[0, y(0) - 0.04], [w / 2, top - 0.04], [w, y(w) - 0.04]], W = f.across(0, 0, -1), E = f.across(w, 0, 1), door = list(m, [{ u0: 0.75, u1: 3.0, y0: 9.42, y1: 11.27, style: 'door', leaf: 'boards', leaves: 2, paint: BLUE, frame: BLUE, deep: 0.1, sill: false }]);
  m.wall(f, { u0: 0, u1: w, y0: F, top: line, look: WHITE, holes: door }); if (m.level <= 0.5) m.box(f, 0.75, 3.0, 0, 0.03, 9.42, 11.27, BLUE); m.wall(R, { u0: -w, u1: 0, o: -d, y0: F, top: line.map(([u, h]) => [-u, h]).reverse(), look: WHITE }); m.wall(W, { u0: d, u1: 0, y0: F, top: [[d, y(0) - 0.04], [0, y(0) - 0.04]], look: WHITE }); m.wall(E, { u0: 0, u1: -d, y0: F, top: [[0, y(0) - 0.04], [-d, y(0) - 0.04]], look: WHITE });
  for (const s of [-1, 1]) { const g = f.across(w / 2, 0, s), run = w / 2 + 0.12; slateSlope(m, g, { top: [0, top], foot: [run, top - fall * run], left: () => (s > 0 ? -0.1 : d - 0.1), right: () => (s > 0 ? -d + 0.1 : 0.1), kind: BROWN, gold: BROWN.grown, seed: 21 + s, eave: DARK }); }
  for (const [g, o, k] of [[f, 0.09, 1], [R, -d + 0.09, -1]]) { const p = k > 0 ? 0 : -w; bargeBoard(m, g, [p - 0.1, o, y(-0.1)], [p + w / 2, o, top], [0, 1, 0], GLOSS, 0.16); bargeBoard(m, g, [p + w / 2, o, top], [p + w + 0.1, o, y(-0.1)], [0, 1, 0], GLOSS, 0.16); } crest(m, f, [w / 2, d - 0.1, top + 0.02], [w / 2, 0.1, top + 0.02], RED, 0.08);
}

export const OLD_TOWN_BAY_HOUSE = { 233166471: built(house), 993655879: built(garage) };

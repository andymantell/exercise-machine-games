// The old stone house by the slip at New Grimsby, Tresco, end on to the harbour under red-brown tiles, a slated lean-to running on down from its roof on the harbour side; the small shed of render, boards and ribbed sheet that stands before it; and the stone bank of the track over the beach.
// Read from P164 (from across the harbour) and P91 (from the hill behind), solved together with the laser survey (photo-tools/house).
// H, S: u along the back of each from its harbour end inland, o out to the south. Metres over mean sea. Hedges, ground and trees: tools/scenery/own/sliphouse.json.
// Judged, not seen: the east gable and the lower half of the south wall (a hedge stands before them), the shed's south wall, the stone hut behind the house (P164 shows its harbour end, the survey its roof), what the canopy by it shelters.
import { corrugated, pipe, ridge } from '../kit.js';
import { Frame } from '../parts.js';
import { built, gloss, hexes, of, outward } from '../kit/basics.js';
import { laidStack, turnedPot } from '../kit/chimneys.js';
import { slackWire } from '../kit/fittings.js';
import { washingLine } from '../kit/furniture.js';
import { set } from '../kit/planting.js';
import { laidUpBoat } from '../kit/quayside.js';
import { slatePitch, tileSlope } from '../kit/roofs.js';
import { gabledBlock, laidWall, uprightBoards, wallFlank } from '../kit/walls.js';
import { halfDoor, hungSash, lightPane, twinDoor } from '../kit/windows.js';
import { lineWall } from '../kit/yardwalls.js';
import { stoneWall } from '../seawall.js';

export const HOUSE = [-1094.24, -5197.064, 0.98, 0.199], SHED = [-1095.473, -5188.201, 0.9741, 0.2262];
const L = 12.44, O = -2.7, TOP = 10.64, BACK = -5.44, LEAN = 4.26, D = 2.68, FOOT = 3.4, HIGH = [0.31, 8.1], LOW = [2.8, 5.76];
const WHITE = gloss(0xf1f1ed), BLACK = gloss(0x24262a, 'black'), SILL = of('render', 0xe6e4dc), LIME = of('concrete', 0xaaa497), GREEN = gloss(0x3f5a46, 'green'), CLEAR = of('sheet', 0xb9c3c0);
// Grey granite once limewashed: big blunt stones nearly flush with their pointing, the wash still in the joints.
const MORTAR = of('concrete', 0xaaa598), STONE = { tones: hexes([0x958d80, 0x8a8377, 0xa39b8d, 0x80796e, 0x9c9180, 0xaba396, 0x8f8576]), far: of('coursed', 0x86837b), mortar: MORTAR, high: [0.2, 0.42], long: [0.9, 2.0], slips: 0.35, joint: 0.02, out: 0.008, grow: 0.006, pale: 0.4, moss: 0.02, cell: 0.15, fit: true };
const TILE = { far: 0x5e4038, tones: [0x61423a, 0x593c34, 0x69493f, 0x543932, 0x62453b], wide: 0.3, gauge: 0.33, rolls: 2, high: 0.03, gold: { down: 0.1, tones: [0x8a6440, 0x957044, 0x7f5a40, 0xa07c4a] } };
const COVER = of('pantile', 0x5e4038), SLATE = { slate: [0x77766f, 0x6c6c68, 0x828078, 0x737470], growth: [0x8f8a78, 0x9a937c, 0x84816f], wide: 0.4, gauge: 0.3, vary: 0.1 };
const tiles = (m, f, { u0, u1, top, foot, seed }) => tileSlope(m, f, { left: () => u0, right: () => u1, top, foot, kind: TILE, seed });
const sash = (a, b, c, d, more) => hungSash(a, b, c, d, WHITE, { deep: 0.11, ledge: SILL, ...more }), pane = (a, b, c, d) => lightPane(a, b, c, d, WHITE, { deep: 0.1, frame: 0.09, ledge: SILL });
const south = (o) => TOP - ((o - O) * (TOP - HIGH[1])) / (HIGH[0] - O), catslide = (o) => HIGH[1] - ((o - HIGH[0]) * (HIGH[1] - LOW[1])) / (LOW[0] - HIGH[0]);

function house(m) {
  const f = new Frame(...HOUSE), near = m.level > 2, fine = m.level > 1;
  gabledBlock(m, f, { u0: 0, u1: L, ridge: [O, TOP], front: { o: 0, eave: HIGH }, back: { o: BACK, eave: [BACK - 0.14, 7.78] }, foot: FOOT, cover: COVER, lay: tiles, over: [0.03, 0.05], barge: { look: LIME, high: 0.08 }, fascia: WHITE, spout: null, seed: 5, walls: {
    front: { worn: STONE, holes: [sash(5.2, 5.85, 6.75, 7.5), sash(9.0, 9.9, 6.95, 7.9), sash(9.0, 9.9, 4.95, 6.0)] },
    back: { worn: STONE, holes: [pane(2.9, 3.5, 7.1, 7.65), sash(5.1, 5.95, 6.85, 7.65), sash(8.3, 9.0, 6.8, 7.65), sash(2.8, 3.6, 4.95, 6.0), sash(5.1, 6.05, 5.0, 6.1), { ...halfDoor(7.7, 8.6, 4.45, 6.3, WHITE), step: false }, pane(9.3, 10.1, 5.35, 6.1)] }, left: { open: true, verge: LIME }, right: { worn: STONE } } });
  // its harbour gable, one wall with the end of the lean-to
  wallFlank(m, f, 0, -1, { o0: BACK, o1: D, y0: FOOT, top: [[BACK, 7.87], [O, TOP - 0.05], [HIGH[0], south(HIGH[0]) - 0.05], [D, catslide(D) - 0.07]], worn: STONE, seed: 23, holes: [sash(-3.1, -2.3, 7.2, 8.2), sash(-3.1, -2.3, 4.85, 5.95), pane(-1.15, -0.55, 7.35, 7.8), pane(0.7, 1.4, 5.0, 5.7)] });
  slatePitch(m, f, { u0: -0.03, u1: LEAN + 0.05, top: [HIGH[0] - 0.14, HIGH[1] + 0.05], foot: LOW, kind: SLATE, grown: (u, d) => 0.1 + 0.05 * Math.sin(u * 3 + d), seed: 15, fascia: LIME, high: 0.1, trough: false });
  laidWall(m, f, { u0: 0, u1: LEAN, o: D, y0: FOOT, top: [[0, catslide(D) - 0.07], [LEAN, catslide(D) - 0.07]] }, { worn: STONE, holes: [pane(2.6, 3.4, 4.7, 5.3)] }, 1, 27);
  wallFlank(m, f, LEAN, 1, { o0: 0, o1: D, y0: FOOT, top: [[0, 8.0], [HIGH[0], 8.0], [D, catslide(D) - 0.07]], worn: STONE, seed: 29 });
  // a low porch in the corner, under the same red tiles
  const P = [[0, 6.35], [1.55, 5.5]], low = (o) => P[0][1] - (o * (P[0][1] - P[1][1])) / P[1][0]; tiles(m, f, { u0: LEAN, u1: 5.85, top: P[0], foot: P[1], seed: 33 }); m.flat(f, [[LEAN, 0, P[0][1] - 0.04], [5.85, 0, P[0][1] - 0.04], [5.85, 1.55, P[1][1] - 0.04], [LEAN, 1.55, P[1][1] - 0.04]], [0, 0, -1], of('boards', 0x5a5048)); m.box(f, LEAN, 5.85, 1.44, 1.52, 5.36, 5.5, WHITE, { under: true });
  laidWall(m, f, { u0: LEAN, u1: 5.78, o: 1.42, y0: FOOT, top: [[LEAN, low(1.42) - 0.05], [5.78, low(1.42) - 0.05]] }, { worn: STONE, holes: [{ ...halfDoor(4.55, 5.35, 4.25, 5.4, WHITE), step: false }] }, 1, 35); wallFlank(m, f, 5.78, 1, { o0: 0, o1: 1.42, y0: FOOT, top: [[0, low(0) - 0.05], [1.42, low(1.42) - 0.05]], worn: STONE, seed: 37 });
  if (near) ridge(m, f, 0.72, L - 0.75, O, TOP + 0.05, 0.84, of('concrete', 0x9a6a3c), { r: 0.12, long: 0.42 }); else if (fine) m.box(f, 0.7, L - 0.7, O - 0.11, O + 0.11, TOP - 0.02, TOP + 0.08, of('concrete', 0x9a6a3c));
  // the great stone stack over the harbour gable, pale slabs on it; the far one narrow and hung with slate, a tall red clay flue on that
  laidStack(m, f, { u0: -0.02, u1: 0.66, o0: -3.22, o1: -2.0, y0: 9.4, y1: 11.32 }, { stone: { tones: STONE.tones, look: of('coursed', 0x86837b), mortar: MORTAR, high: [0.16, 0.3], long: [0.24, 0.6], joint: 0.014, rough: 0.012 } }, { look: of('concrete', 0xb3ab9a), high: 0.2, hip: 0.04, over: 0.06 }, [], LIME, 41);
  laidStack(m, f, { u0: L - 1.5, u1: L - 0.75, o0: O - 0.36, o1: O + 0.36, y0: 9.9, y1: 11.3 }, { look: of('slate', 0x4d5056) }, { look: of('concrete', 0x8a857a), high: 0.12, hip: 0.1, over: 0.03 }, [], LIME, 43); turnedPot(m, f, L - 1.12, O, [[0.3, 11.34], [0.25, 12.2], [0.24, 12.35], [0.28, 12.37], [0.28, 12.5], [0.19, 12.53], [0.18, 12.85], [0.02, 12.86]], of('pantile', 0x8f5a45));
  m.box(f, L - 1.56, L - 0.69, O + 0.36, O + 0.72, 10.02, 10.16, of('render', 0xd9dbd9), { back: true, under: true });
  if (m.level < 1) return; pipe(m, f.back(0, 0), -0.1, -BACK, 4.0, 7.75, BLACK); if (!fine) return; m.box(f.back(0, 0), -L, 0, -BACK, -BACK + 0.13, 7.66, 7.78, BLACK, { under: true });
  const g = outward(f, 0, -1), q = g.s * -2.5; m.box(g.g, q - 0.14, q + 0.14, 0, 0.05, 9.35, 9.65, LIME, { under: true }); m.mesh.bar(f.at(0.75, -5.3, 7.6), f.at(0.75, -5.3, 8.7), 0.02, of('concrete', 0x9a9a98), 5); // a stone let in under the stack, and a bare aerial pole
}
// Behind it: a low stone hut against the bank, and between them a sloping canopy of clear sheet on green posts.
function behind(m) {
  const f = new Frame(...HOUSE), fine = m.level > 1; gabledBlock(m, f, { u0: 10.4, u1: 13.6, ridge: [-8.15, 7.12], front: { o: -6.85, eave: [-6.75, 6.5] }, back: { o: -8.6, eave: [-8.7, 6.8] }, foot: 4.2, cover: of('slate', 0x6f6e69), slates: { ...SLATE, grown: () => 0.12 }, crest: of('concrete', 0x8d877a), over: [0.06, 0.06], spout: null, seed: 51, walls: { front: { worn: STONE }, back: { worn: STONE }, left: { worn: STONE }, right: { worn: STONE } } });
  const A = [7.0, 10.35, -5.46, -6.75], y0 = 6.85, y1 = 6.42; for (const s of [1, -1]) m.flat(f, [[A[0], A[2], y0 + s * 0.012], [A[1], A[2], y0 + s * 0.012], [A[1], A[3], y1 + s * 0.012], [A[0], A[3], y1 + s * 0.012]], [0, 0, s], { ...CLEAR, whole: true });
  for (const u of [7.05, 8.7, 10.3]) m.box(f, u - 0.045, u + 0.045, -6.72, -6.63, 4.3, y1 - 0.02, GREEN, { back: true }); m.box(f, 7.0, 10.35, -6.73, -6.64, y1 - 0.14, y1 - 0.02, GREEN, { back: true, under: true }); if (!fine) return; for (const u of [7.05, 8.15, 9.25, 10.3]) m.flat(f, [[u - 0.03, A[2], y0 - 0.02], [u + 0.03, A[2], y0 - 0.02], [u + 0.03, A[3], y1 - 0.02], [u - 0.03, A[3], y1 - 0.02]], [0, 0, 1], GREEN);
  laidUpBoat(m, f, 6.9, -9.3, 4.5, { long: 2.9, beam: 1.35, deep: 0.45, turn: 0.35, over: true, look: of('render', 0xe3e5e3), chocks: false }); // a white dinghy, upside down by the track
}

// --- the shed
const GREY = of('render', 0xb0afa8), DARK = [0x4b504d, 0x454a48, 0x525754, 0x404543], SHEET = of('sheet', 0x8f8a80), W = 4.63, SB = -4.57, SO = SB / 2, ST = 8.07;
const sheets = (m, f, { u0, u1, top, foot, seed }) => corrugated(m, f, { u0, u1, o0: top[0], y0: top[1], o1: foot[0], y1: foot[1] }, SHEET, { pitch: 0.3, deep: 0.035, vary: 0.1, seed });
function shed(m) {
  const f = new Frame(...SHED), fine = m.level > 1;
  gabledBlock(m, f, { u0: 0, u1: W, ridge: [SO, ST], front: { o: 0, eave: [0.11, 6.57] }, back: { o: SB, eave: [SB - 0.11, 6.57] }, foot: 3.5, cover: SHEET, lay: sheets, over: [0.07, 0.07], barge: { look: of('concrete', 0x8b8a84), high: 0.1 }, spout: null, seed: 3, walls: { front: { look: GREY }, back: { look: of('boards', 0x484d4a), holes: [twinDoor(0.85, 1.5, 4.35, 6.3, WHITE, { deep: 0.05 })] }, left: { look: GREY }, right: { look: of('boards', 0x484d4a) } } });
  for (const s of [1, -1]) m.flat(f, [[-0.07, SO, ST + 0.05], [W + 0.07, SO, ST + 0.05], [W + 0.07, SO + s * 0.24, ST - 0.1], [-0.07, SO + s * 0.24, ST - 0.1]], [0, s * 0.6, 1], of('sheet', 0x99958b)); // the folded ridge
  if (!fine) return; const R = outward(f, W, 1), q = (o) => R.s * o, rise = (o) => ST - 0.1 - ((ST - 6.57) * Math.abs(o - SO)) / (0.11 - SO), a = Math.min(q(0), q(SB)), b = Math.max(q(0), q(SB));
  uprightBoards(m, R.g, { u0: a, u1: b, y0: 3.9, top: [[a, rise(a * R.s)], [q(SO), rise(SO)], [b, rise(b * R.s)]], tones: DARK, wide: 0.19, o: 0.006 });
  m.box(R.g, q(0) - 0.06, q(0) + 0.06, 0.02, 0.06, 3.9, 6.5, WHITE, { under: true }); const lg = outward(f, 0, -1); m.box(lg.g, Math.min(lg.s * 0.05, lg.s * SB), Math.max(lg.s * 0.05, lg.s * SB), 0, 0.012, 6.53, 6.56, of('render', 0x7f7e78)); m.box(lg.g, lg.s * -2.9 - 0.008, lg.s * -2.9 + 0.008, 0, 0.006, 3.9, 6.53, of('render', 0x8f8e87)); // the boards' pale corner, and the joints in the render
  const line = [[q(-1.9), 4.2], [q(-1.9), 7.1], [q(-2.2), 7.15], [q(-2.2), 8.45]]; for (let i = 1; i < 4; i++) m.mesh.bar(R.g.at(line[i - 1][0], 0.09, line[i - 1][1]), R.g.at(line[i][0], 0.09, line[i][1]), 0.045, of('render', 0xb9bcb8), 7); // the pale soil pipe up its gable
  m.mesh.lathe({ x: R.g.at(q(-4.2), 0.4, 0)[0], z: R.g.at(q(-4.2), 0.4, 0)[2], sides: 14, rings: [[0.27, 4.1], [0.3, 4.3], [0.3, 4.9], [0.27, 5.0], [0.02, 5.02]], ...of('render', 0x1f3f7c) }); // a blue barrel at its corner
}

// --- the garden wall of small stones, grown over, and the bank of the track over the beach, faced with upright stones
const FACE = [[-16.2, -8.6, 2.6, 1.2], [-15.5, -7.4, 2.95, 1.3], [-14.6, -5.7, 3.35, 1.3], [-13.6, -3.7, 3.62, 1.35], [-12.8, -1.6, 3.78, 1.4], [-12.2, 0.6, 3.8, 1.5], [-11.6, 2.6, 3.8, 1.6], [-11.2, 4.6, 3.84, 1.7], [-10.8, 7, 3.84, 1.8], [-10.3, 9.4, 3.84, 1.9]];
// small grey field stones with dark between them
const DRY = { tones: hexes([0xa39c8f, 0x948d81, 0xb0a99b, 0x878176, 0x9d9484]), look: of('coursed', 0x928b7e), mortar: of('concrete', 0x6b665b), high: [0.1, 0.22], long: [0.14, 0.4], split: 0.4, rag: 0.04, joint: 0.006, swell: 0.02, rough: 0.012, vary: 0.24, cap: [0xaaa396, 0x999285, 0xb5ae9f].map((h) => of('concrete', h)) };
function yard(m) {
  const f = new Frame(...HOUSE), fine = m.level > 1, at = ([u, o, y, b]) => { const p = f.at(u, o, 0); return [p[0], p[2], y, b]; };
  stoneWall(m.mesh, FACE.map(at), { wide: 0.6, high: [0.3, 0.62], long: [0.22, 0.52], lean: 0.1, seed: 17, swell: 0.07, weed: 0.4 }, m.level);
  lineWall(m, f, [[-1.2, -0.2], [-2.6, 0.5], [-3.0, 2], [-3.05, 7], [-3.05, 12], [-3.0, 18]], { foot: 3.7, top: [4.66, 4.85], wide: 0.42, seed: 7, cap: DRY.cap, capLong: [0.2, 0.5], lip: 0.02, how: DRY });
  if (m.level < 1) return; set(m, f, Array.from({ length: 30 }, (_, i) => { const o = 0.6 + i * 0.6; return [['straps', 'agapleaves', 'tuft', 'agapleaves', 'longgrass', 'tuft'][i % 6], -3.55 - 0.2 * ((i * 7) % 3), o, 3.98, 0.6 + 0.12 * ((i * 5) % 4), i]; }).filter((_, i) => fine || i % 3 === 0)); if (!fine) return;
  washingLine(m, new Frame(...SHED), [0.5, 1.0], [1.3, 8.0], 4.5, 6.15, { wash: [0x5a6690, 0xb9ad92, 0x4f6a86, 0xd6dade, 0x3a3038, 0x8fb0b4, 0x9cc4e0, 0xa8cde6, 0x3f4a72, 0, 0xc8583f] });
  // the two poles behind, and the wire that comes down to the shed
  const B = [-1074.05, -5192.87, 7.4, 14.0], C = [-1065.63, -5186.62, 8.8, 17.2]; for (const [x, z, a, b] of [B, C]) m.mesh.bar([x, a, z], [x, b, z], 0.12, of('boards', 0x6a6054), m.level > 2 ? 9 : 5); const g = new Frame(...SHED); if (m.level > 2) slackWire(m, [C[0], 16.9, C[1]], g.at(W, -2.2, 8.3), 0.5);
}

export const SLIP_HOUSE = { 232609994: built(house, behind, yard), 232609991: built(shed) };

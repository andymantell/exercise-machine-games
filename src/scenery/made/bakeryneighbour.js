// The stone house left of the Island Bakery, Higher Town, St Martin's: two ranges under slates joined by a hipped west end, a long low wing on its far side, and the old barn under red tiles that stands before it.
// Read from P1709 (over the field from the west) and P54 (from the air, 2016), both solved with the laser survey; P337 (1995) for the lower windows.
// H: the house, u along its south front from the west end, o out to the south. B: the barn, u along its east wall northward, o out to the east. Metres over mean sea. Garden: tools/scenery/own/bakeryneighbour.json.
// Judged, not seen close to: the north wall, the far gables' finish, the long wing's wall (brown over white from the air), its door and its porch, the barn's east side and its low end.
import { corrugated, ridge } from '../kit.js';
import { plant } from '../garden.js';
import { Frame } from '../parts.js';
import own from './own.gen.js';
import { built, gloss, hexes, of, outward } from '../kit/basics.js';
import { blockStack, turnedPot } from '../kit/chimneys.js';
import { tubeRail } from '../kit/metal.js';
import { eaveBoards, hipTiles, oldSheets, solarPanels, tileSlope } from '../kit/roofs.js';
import { slated } from '../recipes.js';
import { laidWall, uprightBoards, wallFlank } from '../kit/walls.js';
import { hungSash, lightPane, panelLight, panelled, pairDoors } from '../kit/windows.js';

const H = [3025.5, -5588.9, 0.99373, -0.11177], B = [3022.0, -5580.5, 0.15983, -0.98714];
const WHITE = gloss(0xf0f0ec), FASCIA = gloss(0x47525e, 'black'), SPOUT = gloss(0xb9bdbd), CEMENT = of('concrete', 0x6e675c), CLAY = of('concrete', 0xcb7253), SILL = of('render', 0xdcd9d0);
const SLATES = { slate: [0x777371, 0x7d7774, 0x707173, 0x817b75, 0x77726e, 0x6c6f73], growth: [0x9a9084, 0x958a80, 0xa39686], wide: 0.35, gauge: 0.23, vary: 0.14, grown: () => 0.12 };
// worn stone: the west wall still half under grey render, the rest tan
const stone = (tones, far, mortar) => ({ tones: hexes(tones), far: of('coursed', far), mortar: of('concrete', mortar), high: [0.18, 0.38], long: [0.9, 2.1], slips: 0.35, joint: 0.024, out: 0.006, grow: 0.006, pale: 0.25, moss: 0.03, cell: 0.15, fit: true });
const GREY = stone([0x7c766c, 0x746e65, 0x847e74, 0x7d7567, 0x877f72], 0x7a756b, 0x837e73), TAN = stone([0x887a64, 0x7c6f5c, 0x93866f, 0x726753, 0x8f8069], 0x857965, 0x968a74);

const E = 12.3, M = 10.6, TOP = 34.38, NTOP = 34.5, RS = -2.2, RN = -7.3, V = [-4.35, 33.12], HIP = 2.6, MEET = 4.7;
function house(m) {
  const f = new Frame(...H), W = outward(f, 0, -1).g, A = outward(f, 0, 1).g, N = f.back(0, 0), fine = m.level > 1, foot = 28.4;
  // one slope, its sides going from a to b and from c to d on the way down
  const slope = (g, top, low, [a, b], [c, d], seed, more) => { const run = Math.hypot(low[0] - top[0], low[1] - top[1]); slated(m, g, { left: (v) => a + ((b - a) * v) / run, right: (v) => c + ((d - c) * v) / run, top, foot: low, ...SLATES, ...more, seed }); };
  const e = M + 0.06, n = E + 0.08;
  slope(f, [RS, TOP], [0.5, 32.79], [HIP, 0.02], [e, e], 3); slope(f, [RS, TOP], V, [HIP, MEET], [e, e], 5); slope(f, [RN, NTOP], V, [HIP, MEET], [n, n], 7); slope(f, [RN, NTOP], [-10.12, 32.68], [HIP, 0.02], [n, n], 9);
  slope(W, [-HIP, 34.43], [-0.02, 32.6], [RN, -10.12], [RS, 0.5], 11); slope(A, [HIP, 34.43], [MEET, V[1]], [-RS, -V[0]], [-RN, -V[0]], 13);
  // ridges and hips in new orange clay
  const q = 0.05; for (const [a, b, s] of [[[HIP, RS, TOP + q], [e, RS, TOP + q], 1], [[HIP, RN, NTOP + q], [n, RN, NTOP + q], 2], [[HIP, RN, NTOP + q], [HIP, RS, TOP + q], 3], [[0.04, 0.48, 32.74], [HIP, RS, TOP + q], 4], [[0.04, -10.1, 32.68], [HIP, RN, NTOP + q], 5]]) hipTiles(m, f, a, b, { look: CLAY, r: 0.11, seed: s });
  // walls
  const pair = (u, a, b) => hungSash(u - 0.55, u + 0.55, a, b, WHITE, { ledge: SILL, style: { split: [0.5], grid: [1, 2] } });
  laidWall(m, f, { u0: 0.2, u1: M, o: 0.2, y0: foot, top: [[0.2, 32.82], [M, 32.82]] }, { worn: TAN, holes: [2.2, 5.1, 8.3].flatMap((u) => [pair(u, 31.2, 32.4), pair(u, 29.45, 30.65)]) }, 1, 21);
  laidWall(m, N, { u0: -E, u1: -0.2, o: 9.99, y0: foot, top: [[-E, 32.7], [-0.2, 32.7]] }, { worn: TAN }, -1, 23);
  const w = [panelLight(-7.78, -6.68, 31.15, 32.33, 31.58, { style: { split: [0.5] }, frame: 0.1, paint: WHITE })];
  const west = wallFlank(m, f, 0.2, -1, { o0: -9.99, o1: 0.2, y0: foot, top: [[-9.99, 32.62], [0.2, 32.62]], worn: GREY, holes: w, seed: 25 }); if (m.level > 0.5) panelled(m, west.g, west.holes);
  wallFlank(m, f, M, 1, { o0: V[0], o1: 0.2, y0: foot, top: [[V[0], V[1] - 0.06], [RS, TOP - 0.06], [0.2, 32.9]], worn: TAN, seed: 27 }); wallFlank(m, f, E, 1, { o0: -9.99, o1: V[0], y0: foot, top: [[-9.99, 32.7], [RN, NTOP - 0.06], [V[0], V[1] - 0.06]], worn: TAN, seed: 29 });
  laidWall(m, f, { u0: M, u1: E, o: V[0], y0: foot, top: [[M, V[1] - 0.05], [E, V[1] - 0.05]] }, { worn: TAN }, 1, 31);
  // dark blue boards under the eaves, a pale gutter on them
  const eave = { deep: 0.2, inn: 0.2, look: FASCIA, spout: SPOUT }; eaveBoards(m, f, 0.02, e, 0.5, 32.79, { ...eave, inn: 0.3 }); eaveBoards(m, W, -10.12, 0.5, -0.02, 32.6, eave); eaveBoards(m, f, 0.02, n, -10.12, 32.68, { ...eave, inn: 0.14, way: -1 }); eaveBoards(m, f, M, n, V[0] + 0.1, V[1] - 0.02, { ...eave, inn: 0.1 });
  for (const [u, o, mid, y, p, low] of [[e, 0.5, RS, TOP, 32.79], [e, V[0], RS, TOP, V[1]], [n, V[0], RN, NTOP, V[1]], [n, -10.12, RN, NTOP, 32.68]]) m.flat(f, [[u, mid, y + 0.04], [u, o, p + 0.04], [u, o, p - 0.08], [u, mid, y - 0.08]], [1, 0, 0], { ...CEMENT, whole: true }); // mortared verges
  // the plain grey stack at the north-west corner with its one tall clay pot; a low one on the far gable
  blockStack(m, f, 2.1, -9.55, 0.52, 0.52, 32.5, 34.18, CEMENT); m.box(f, 1.81, 2.39, -9.84, -9.26, 34.18, 34.31, CEMENT, { under: true, back: true }); turnedPot(m, f, 2.1, -9.55, [[0.15, 34.3], [0.115, 34.78], [0.14, 34.8], [0.14, 34.88], [0.09, 34.88], [0.02, 34.73]], of('concrete', 0xbd4f33)); blockStack(m, f, 12.0, RN, 0.4, 0.5, 34.2, 34.9, CEMENT);
  solarPanels(m, f, { u0: 4.7, u1: 11.0, top: [RN + 0.35, 34.34], foot: [V[0] - 0.55, 33.37], across: 6, down: 2, frame: of('sheet', 0xb4b8bc) });
}
// The long wing: its one slope rises to the south, so that side is a tall wall, brown boards over white.
const roofAt = (o) => 32.38 + 0.355 * o, K = [M, 22.2], BACK = -4.9, BROWN = [0x6e5d4b, 0x655544, 0x796854, 0x5f5041], PALE = of('render', 0xd6d5ce);
const SHEETS = [0x8d8c88, 0x959490, 0x86857f, 0x9b9993];
function wing(m) {
  const f = new Frame(...H), fine = m.level > 1, foot = 27.8, band = 31.15, [a, b] = K, top = roofAt(0.05) - 0.05;
  laidWall(m, f, { u0: a, u1: b, o: 0.05, y0: foot, top: [[a, band], [b, band]] }, { look: PALE, holes: [pairDoors(11.6, 13.2, 29.05, 31.05, gloss(0xe6ecef)), lightPane(15.25, 15.95, 29.45, 30.0, WHITE), lightPane(18.65, 19.35, 29.45, 30.0, WHITE)] }, 1, 41);
  uprightBoards(m, f, { u0: a, u1: b, o: 0.05, y0: band, top: [[a, top], [b, top]], tones: BROWN, look: of('boards', 0x6c5c4a), wide: 0.15, seed: 43 }); m.box(f, a, b, 0.05, 0.1, band - 0.06, band + 0.03, WHITE, { under: true });
  wallFlank(m, f, b, 1, { o0: BACK, o1: 0.05, y0: foot, top: [[BACK, roofAt(BACK) - 0.05], [0.05, top]], look: PALE, seed: 45 }); laidWall(m, f.back(0, 0), { u0: -b, u1: -a, o: -BACK, y0: foot, top: [[-b, roofAt(BACK) - 0.05], [-a, roofAt(BACK) - 0.05]] }, { look: PALE }, -1, 47);
  const row = [0.02, -2.45, BACK - 0.15].map((o) => [o, roofAt(o)]); oldSheets(m, f, { u0: a, u1: b + 0.08, rows: row, tones: SHEETS, seed: 5 }, { pitch: 0.146, deep: 0.045 }); m.box(f, a, b + 0.1, -0.16, 0.16, top - 0.05, top + 0.16, { ...PALE, whole: true }, { under: true, back: true });
  for (const [u, w] of [[b + 0.08, 1], [a, -1]]) m.flat(f, [[u, BACK - 0.15, roofAt(BACK - 0.15) + 0.05], [u, 0.05, roofAt(0.05) + 0.05], [u, 0.05, top - 0.2], [u, BACK - 0.15, roofAt(BACK - 0.15) - 0.2]], [w, 0, 0], { ...PALE, whole: true }); m.box(f, a, b + 0.08, BACK - 0.13, BACK + 0.02, roofAt(BACK) - 0.27, roofAt(BACK) - 0.03, { ...PALE, whole: true }, { under: true, back: true });
  // a low deck at its far end inside a white rail
  m.box(f, b, 24.5, -3.6, -0.3, foot, 29.05, of('boards', 0x8a7a68), { back: true }); tubeRail(m, f, [[22.3, -0.36, 29.05], [23.4, -0.36, 29.05], [24.44, -0.36, 29.05], [24.44, -1.9, 29.05], [24.44, -3.5, 29.05]], { high: 0.95, r: 0.03, look: WHITE });
}

// --- the barn
const TILE = { far: 0xa8583a, tones: [0xa5563a, 0x96492f, 0xb5623f, 0x9c5036, 0xad5b3b, 0x8c4730], wide: 0.17, gauge: 0.25, rolls: 1, high: 0.032, growth: { tones: [0xc2a590, 0xb58c74, 0xcab6a5, 0xb07c62, 0xa96a50], grown: (u, d) => 0.16 + 0.07 * Math.sin(u * 2.3 + d * 1.7) + 0.06 * Math.sin(u * 7.1 - d * 3) } };
const LIME = of('concrete', 0xb7ad9c), DOORGREY = gloss(0x8b9290), R0 = 3.4, R1 = 10.5;
// its north gable is out of square: the west end of its wall stands three quarters of a metre short of the ridge's
const RIDGE = [-2.65, 33.7], FRONT = [0.3, 30.95], REAR = [-5.5, 31.5], N1 = { ridge: 10.78, front: 10.5, rear: 9.86 };
function barn(m) {
  const f = new Frame(...B), N = f.back(0, 0), fine = m.level > 1, foot = 29.2, open = { u0: 3.65, u1: 5.0, y0: 29.6, y1: 31.35, style: null, deep: 0.1, sill: false }, slit = { u0: 7.58, u1: 8.38, y0: 30.72, y1: 31.14, style: null, deep: 0.14, sill: false }, W1 = 9.8, EO = 0.05, WO = -5.36, drop = 0.1;
  for (const [e, end, seed] of [[FRONT, N1.front, 7], [REAR, N1.rear, 11]]) {
    const s = Math.sign(e[0] - RIDGE[0]), to = (t) => N1.ridge + (end - N1.ridge) * t, at = (t, u, h) => [u, RIDGE[0] + (e[0] - RIDGE[0]) * t, RIDGE[1] + (e[1] - RIDGE[1]) * t + h];
    m.flat(f, [at(0, R0, -0.02), at(0, to(0) - 0.02, -0.02), at(1, to(1) - 0.02, -0.02), at(1, R0, -0.02)], [0, s, 1], of('pantile', 0x6b3b2b)); m.flat(f, [at(0, R0, -0.06), at(0, to(0), -0.06), at(1, to(1), -0.06), at(1, R0, -0.06)], [0, 0, -1], of('boards', 0x4a4038));
    tileSlope(m, f, { left: () => R0 - 0.03, right: to, top: RIDGE, foot: e, kind: TILE, seed });
    for (const [a, b, w] of [[() => R0 - 0.05, () => R0 + 0.07, -1], [(t) => to(t) - 0.09, (t) => to(t) + 0.05, 1]]) { m.flat(f, [at(0, a(0), 0.06), at(0, b(0), 0.06), at(1, b(1), 0.06), at(1, a(1), 0.06)], [0, s, 1], LIME); const c = w > 0 ? b : a; m.flat(f, [at(0, c(0), 0.06), at(1, c(1), 0.06), at(1, c(1), -0.1), at(0, c(0), -0.1)], [w, 0, 0], { ...LIME, whole: true }); } // the runs of lime up its verges
  }
  const roof = (o) => (o > RIDGE[0] ? RIDGE[1] + ((FRONT[1] - RIDGE[1]) * (o - RIDGE[0])) / (FRONT[0] - RIDGE[0]) : RIDGE[1] + ((REAR[1] - RIDGE[1]) * (o - RIDGE[0])) / (REAR[0] - RIDGE[0])) - drop, E1 = 10.44, MID = 10.7;
  laidWall(m, f, { u0: R0, u1: E1, o: EO, y0: foot, top: [[R0, roof(EO)], [E1, roof(EO)]] }, { worn: TAN }, 1, 61); laidWall(m, N, { u0: -W1, u1: -R0, o: -WO, y0: foot, top: [[-W1, roof(WO)], [-R0, roof(WO)]] }, { worn: TAN, holes: [open, slit] }, -1, 63); wallFlank(m, f, R0, -1, { o0: WO, o1: EO, y0: foot, top: [[WO, roof(WO)], [RIDGE[0], roof(RIDGE[0])], [EO, roof(EO)]], worn: TAN, seed: 65 });
  const run = (a, b, ya, yb, seed) => { const p = f.at(...a, 0), q = f.at(...b, 0), l = Math.hypot(q[0] - p[0], q[2] - p[2]); laidWall(m, new Frame(p[0], p[2], q[0] - p[0], q[2] - p[2]), { u0: 0, u1: l, y0: foot, top: [[0, ya], [l, yb]] }, { worn: TAN }, 1, seed); }; run([E1, EO], [MID, RIDGE[0]], roof(EO), roof(RIDGE[0]), 67); run([MID, RIDGE[0]], [W1, WO], roof(RIDGE[0]), roof(WO), 69);
  if (m.level > 2) ridge(m, f, R0 - 0.03, N1.ridge + 0.05, RIDGE[0], RIDGE[1] + 0.05, 0.85, LIME, { r: 0.12, long: 0.45 }); else if (fine) m.box(f, R0, N1.ridge + 0.05, -2.76, -2.54, 33.66, 33.78, LIME);
  eaveBoards(m, f, 4.85, N1.rear, REAR[0], REAR[1], { deep: 0.1, inn: 0.15, look: SPOUT, spout: SPOUT, way: -1 });
  // the slit under the eave with its old boards and timber head, and the way in by the grey post
  m.flat(f, [[open.u0, WO + 0.17, open.y0], [open.u1, WO + 0.17, open.y0], [open.u1, WO + 0.17, open.y1], [open.u0, WO + 0.17, open.y1]], [0, -1, 0], of('render', 0x26241f)); uprightBoards(m, N, { u0: -slit.u1, u1: -slit.u0, o: -WO - 0.14, y0: slit.y0, top: [[-slit.u1, slit.y1], [-slit.u0, slit.y1]], tones: [0x5d5a54, 0x6a665e, 0x4c4a46], look: of('boards', 0x5a5751), wide: 0.13, seed: 3 });
  if (m.level > 0.5) { m.box(N, -5.15, -4.98, -WO - 0.07, -WO + 0.05, foot, 31.4, DOORGREY, { under: true }); m.box(N, -8.46, -7.5, -WO - 0.09, -WO + 0.025, 31.14, 31.24, of('boards', 0x6b5f50), { under: true }); }
  // its low south end under grey sheets
  laidWall(m, f, { u0: 0, u1: R0, o: 0.05, y0: foot, top: [[0, 31.4], [R0, 31.4]] }, { worn: TAN }, 1, 51); laidWall(m, N, { u0: -R0, u1: 0, o: 5.19, y0: foot, top: [[-R0, 31.4], [0, 31.4]] }, { worn: TAN }, -1, 53); wallFlank(m, f, 0, -1, { o0: -5.19, o1: 0.05, y0: foot, top: [[-5.19, 31.4], [0.05, 31.4]], worn: TAN, seed: 55 });
  corrugated(m, N, { u0: -R0, u1: 0.12, o0: -0.17, y0: 31.5, o1: 5.32, y1: 31.42 }, of('sheet', 0x918f8a), { pitch: 0.146, deep: 0.045, seed: 9 });
}

const garden = (m) => { if (m.level > 1) plant(m.mesh, own.gardens.bakeryneighbour, m.level); };

export const BAKERY_NEIGHBOUR = { 233563889: built(house, wing), 233940677: built(barn, garden) };

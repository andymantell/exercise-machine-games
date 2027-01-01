// What stands behind Carnwethers, near Pelistry, St Mary's: the garage by the track with its flat white roof (OpenStreetMap 233404809), the glasshouse behind it (1312786852, which the map has as a sheet-roofed store), the low shed under pale cement sheets in
// the next garden (1312786855), the small greenhouse by it (1312786854) and the sheet-roofed shed beyond (233137249). Also the telegraph pole before the garage, and the fruit cage and beds west of it.
// P1511 and P1510 from the air, about 10 and 14 pixels to a metre here. Both cameras were solved on Carnwethers and then again on these roofs in the laser survey (the garage, the barn beside the low shed), to about 2 pixels; places and sizes are the survey's and the two photographs' together.
// Seen: every roof, the garage's wall to the field and the corner of the one to the track, the glasshouse's two slopes, the far shed's west side and near end. Judged, as no photograph shows them: the garage's doors and its walls to the south and west, all the low shed's walls and their openings,
// the far shed's door, how the fruit cage stands on its posts. Left out: a parked car; a long white-covered thing west of the garage that can't be made out; a small white lean-to or chest beside the far shed.
// Heights are metres over mean sea level; each frame's o runs outward from the side named.
import { corrugated } from '../kit.js';
import { Frame } from '../parts.js';
import { built, gloss, of } from '../kit/basics.js';
import { telegraphPole } from '../kit/fittings.js';
import { leafMound } from '../kit/planting.js';
import { fruitCage, glasshouse } from '../kit/porches.js';
import { clearSheets, fasciaLid } from '../kit/roofs.js';
import { laidWall, pentBlock } from '../kit/walls.js';
import { halfDoor, lightPane, upAndOver } from '../kit/windows.js';

const sheets = (look, waves, seed) => (m, f, { u0, u1, rows: [a, b] }) => corrugated(m, f, { u0, u1, o0: a[0], y0: a[1], o1: b[0], y1: b[1] }, look, { ...waves, seed });
const plain = (u0, u1, y0, y1, paint) => ({ ...halfDoor(u0, u1, y0, y1, paint), leaf: 'boards' });
const greens = (list) => list.map((c) => of('render', c));
const FRAME = gloss(0xe2e3df);

// ---- the garage: grey panels between brown piers, the doors to the track
const G = new Frame(2426.09, -1796.81, -0.9308, 0.3657), L = 5.45, W = 6.0, HEAD = 33.9; // its wall to the field, from the track's end
const PANEL = { look: of('render', 0x7d7c79), stain: { marks: [0x696763, 0x5c5a56, 0x8b8a86], much: 0.4, cell: 0.14 } }, PIER = { look: of('render', 0x60554b), stain: { marks: [0x50463d, 0x6c6156, 0x463c34], much: 0.45, cell: 0.13 } };
function garage(m) {
  const foot = 31.5, east = G.across(0, 0, -1), west = G.across(L, 0, 1), south = G.back(0, 0), flat = (a, b) => [[a, HEAD], [b, HEAD]], doors = [[-5.65, -3.2], [-2.8, -0.35]];
  for (const [a, b, w] of [[0, 0.8, PIER], [0.8, 4.5, PANEL], [4.5, L, PIER]]) laidWall(m, G, { u0: a, u1: b, y0: foot, top: flat(a, b) }, w, 1, 3 + a);
  laidWall(m, east, { u0: -W, u1: 0, y0: foot, top: flat(-W, 0) }, { ...PIER, holes: m.level > 1 ? doors.map(([u0, u1]) => ({ u0, u1, y0: 32.02, y1: 33.75, style: null, sill: false, deep: 0.12 })) : [] }, 1, 7);
  for (const [u0, u1] of doors) upAndOver(m, east, { u0, u1, y0: 32.02, y1: 33.75, o: m.level > 1 ? 0 : 0.13, deep: 0.1, look: gloss(0xc9c8c1) });
  laidWall(m, west, { u0: 0, u1: W, y0: foot, top: flat(0, W) }, { ...PANEL, holes: [lightPane(2.3, 3.5, 32.95, 33.65, FRAME)] }, 1, 9); laidWall(m, south, { u0: -L, u1: 0, o: W, y0: foot, top: flat(-L, 0) }, { ...PANEL, holes: [plain(-4.9, -4.05, 32.02, 33.75, gloss(0x6b7168))] }, 1, 11);
  fasciaLid(m, G, { u0: -0.13, u1: L + 0.13, o0: -W - 0.13, o1: 0.13, y: 34.2, deep: 0.33, look: gloss(0xb9bab4, 'grey', 120), felt: of('render', 0xf1f2ef), drip: gloss(0xd6d8d4) });
}
// The pole between it and the field, its stay with a pale guard over the lowest stretch
function pole(m) {
  const [x, z] = [2422.95, -1796.45], top = 39.3, stay = [2424.8, -1801.3], ground = 32.0, at = (k) => [stay[0] + (x - stay[0]) * k, ground + (top - 0.6 - ground) * k, stay[1] + (z - stay[1]) * k];
  telegraphPole(m, [x, z], 31.6, top, { look: of('boards', 0x6f675d), r: 0.1, turn: 1.9 }); if (m.level > 1) m.mesh.bar(at(0), at(1), 0.012, gloss(0x777a7c, 'grey'), 4); m.mesh.bar(at(0), at(0.24), 0.05, gloss(0xd9d9cc), 5);
}

// ---- the glasshouse behind it, its panes washed pale against the sun
const H = new Frame(2427.1, -1789.5, -0.9308, 0.3657);
const behind = (m) => glasshouse(m, H, { u0: 0, u1: 5.05, o0: -3.1, o1: 0, foot: 31.6, sill: 32.2, eave: 32.95, ridge: 33.75, pane: 0.5, paint: gloss(0xd5d8d5), glass: gloss(0xaab0b1, 'varnish'), base: of('render', 0x8f8d86), seed: 5 });

// ---- the fruit cage and its beds
const K = new Frame(2423.7, -1784.1, -0.43, -0.903); // u along its rails, towards the field; it lies on the inner side, o below 0
const SOIL = of('render', 0x70685a);
function cage(m) {
  // the dug soil: one bed a hand over the grass, hoed into ridges close to
  m.box(K, 0.1, 4.9, -8.9, -0.2, 31.5, 31.93, SOIL, { back: true }); if (m.level > 1) for (let i = 0; i < 13; i++) { const o = -8.6 + i * 0.66; m.flat(K, [[0.25, o, 31.935], [4.75, o, 31.935], [4.75, o + 0.18, 32.02], [0.25, o + 0.18, 32.02]], [0, -0.43, 0.9], SOIL); m.flat(K, [[0.25, o + 0.18, 32.02], [4.75, o + 0.18, 32.02], [4.75, o + 0.36, 31.935], [0.25, o + 0.36, 31.935]], [0, 0.43, 0.9], SOIL); }
  fruitCage(m, K, { u0: 0, u1: 4.3, o0: -8.6, o1: 0, land: () => 31.85, top: 34.0, bays: 5, rows: 2, bare: [0, 1, 3], sides: false, net: of('render', 0x8c9a86), pole: of('boards', 0xcfc7b4), seed: 4 });
  for (const [x, z, r, h, c] of [[2418.4, -1786.3, 0.75, 0.8, 0x5f7a38], [2417.2, -1785.6, 0.55, 0.6, 0x6d8442], [2420.6, -1786.6, 0.4, 0.4, 0x55703a], [2421.6, -1785.4, 0.4, 0.5, 0x6d8442], [2415.4, -1784.0, 0.6, 0.6, 0x5f7a38], [2419.4, -1784.1, 0.5, 0.5, 0x6d8442]]) leafMound(m, [x, z, 31.85], r, h, { many: 1100, size: 0.08, looks: greens([c, c + 0x0a0a06]), afar: greens([c]), seed: Math.round(x * 3) });
}

// ---- the low shed: one slope of pale cement sheets falling to the garden, two newer clear ones in it
const S = new Frame(2458.79, -1798.08, -0.741, 0.671), SHEET = of('sheet', 0xc6beb3), BLOCK = { look: of('render', 0xa8a49a), stain: { marks: [0x8f8b80, 0x9c988d, 0x7f7b71], much: 0.35, cell: 0.14 } }, WAVES = { pitch: 0.15, deep: 0.03, vary: 0.06 };
function low(m) {
  const high = [-3.15, 34.6], eave = [0, 33.95], door = plain(4.3, 5.15, 32.2, 33.75, gloss(0x7b6e5c));
  pentBlock(m, S, { u0: 0, u1: 5.6, high, low: eave, foot: 31.8, walls: { front: { ...BLOCK, holes: [lightPane(1.3, 2.5, 32.95, 33.6, FRAME), door] }, back: BLOCK, left: BLOCK, right: BLOCK }, over: [0.14, 0.14, 0.1, 0.16], lay: sheets(SHEET, WAVES, 3), cover: SHEET, verge: of('boards', 0xe2ded6), deep: 0.14, seed: 3 });
  const y = (o) => 33.95 + (-o / 3.15) * 0.65; clearSheets(m, S, { at: [[1.72, 2.2], [2.85, 3.35]], top: [-3.2, y(-3.2)], foot: [0.1, y(0.1)], look: of('sheet', 0xf3f3ec), waves: WAVES, seed: 6 });
  m.box(S, -0.16, 0.06, -3.2, 0.14, 33.8, 33.9, of('sheet', 0xe2ded6), { under: true }); // the flashing down its north end
}
// The shrubs along its front (P1510): greens, one nearly black, one scarlet, and the pots by the greenhouse
function shrubs(m) {
  const mound = (x, z, r, h, c, seed, more) => leafMound(m, [x, z, 32.3], r, h, { many: 1500, size: 0.07, looks: greens(c), afar: greens([c[0]]), loose: 1.4, crown: 1, seed, ...more });
  mound(2456.3, -1799.1, 0.95, 1.5, [0x3a2325, 0x472a2a, 0x2f1d20], 3); mound(2453.9, -1799.6, 0.8, 0.9, [0x94402c, 0xa54f33, 0x7c4a30], 5); mound(2455.2, -1798.0, 0.9, 1.4, [0x7f8f45, 0x6b7f3a, 0x94a052], 7); mound(2452.7, -1797.9, 1.0, 1.1, [0x9a9270, 0x857f5c, 0xaaa37f], 9);
  for (const [x, z, r] of [[2460.1, -1800.4, 0.24], [2459.5, -1800.9, 0.2], [2461.2, -1800.9, 0.22], [2460.6, -1801.1, 0.17]]) { m.mesh.lathe({ x, z, sides: m.level > 2 ? 12 : 6, rings: [[r * 0.7, 32.4], [r, 32.4 + r * 1.7], [r * 0.85, 32.4 + r * 1.7], [0.001, 32.4 + r * 1.55]], ...of('concrete', 0xa8583c) }); leafMound(m, [x, z, 32.4 + r * 1.5], r * 1.15, r * 1.3, { many: 2200, size: 0.045, looks: greens([0xb95a30, 0x6a8040, 0xc46c3a]), afar: greens([0x9a6236]), seed: Math.round(r * 100) }); }
}

// ---- the little aluminium greenhouse, clear glass, its door to the garden
const P = new Frame(2460.9, -1799.55, 0.632, 0.775);
const small = (m) => glasshouse(m, P, { u0: 0, u1: 2.45, o0: -0.93, o1: 0.93, foot: 32.2, sill: 32.6, eave: 33.95, ridge: 34.68, pane: 0.61, paint: gloss(0xdfe3e1), glass: gloss(0x6f7f78, 'varnish'), base: gloss(0x8d9791, 'varnish'), seed: 8 });

// ---- the shed beyond: old brown and grey sheets in turn, pale boarded walls
const T = new Frame(2471, -1802.6, 0.643, 0.766), OLD = [0x858079, 0x77736d, 0x8b867d, 0x948874, 0x7c7872, 0x6f6c68, 0x86817a, 0x9a8b76, 0x7f7b75, 0x8b867d, 0x73706b, 0x827e77], WALL = { look: of('sheet', 0xb3b7b5) };
function far(m) {
  pentBlock(m, T, { u0: 0.05, u1: 7.25, high: [0, 35.08], low: [-3.95, 34.86], foot: 32.0, walls: { front: WALL, back: WALL, left: { look: of('sheet', 0x8c9395) }, right: { ...WALL, holes: [plain(-2.8, -1.2, 32.55, 34.4, gloss(0x7c8487))] } }, over: [0.1, 0.1, 0.1, 0.12], cover: of('sheet', 0x827d75), verge: gloss(0xc3c7c5), deep: 0.14, seed: 9,
    lay: (m2, f, { u0, u1, rows: [a, b] }) => OLD.forEach((c, i) => corrugated(m2, f, { u0: u0 + ((u1 - u0) * i) / OLD.length, u1: u0 + ((u1 - u0) * (i + 1)) / OLD.length, o0: a[0], y0: a[1], o1: b[0], y1: b[1] }, of('sheet', c), { ...WAVES, vary: 0.12, seed: 30 + i })) });
}

export const CARNWETHERS_GARAGE = { 233404809: built(garage, pole), 1312786852: built(behind, cage), 1312786855: built(low, shrubs), 1312786854: built(small), 233137249: built(far) };

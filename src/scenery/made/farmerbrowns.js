// Farmer Brown's Bulb Shop on the road by Sunnyside, St Mary's (49991793), as P1565 has it from across the road: a long low shed of grey concrete blocks under old asbestos sheets, two sheets of pale tin for sliding doors, and the two ivied walls of
// boulders between which its track comes in. Solved with the laser survey to 0.4 pixels and 0.2 m.
// Judged: how long the shed is (the survey), its back and its west side, what stands inside but for the window and the pale tub that can be seen, how the walls run on out of the picture. The smaller sign on the left door is there, but its words can't be read, so it is left blank.
// u runs along the gable from its east corner, by the road, o out of it to the north; heights are above mean sea level.
import { plant } from '../garden.js';
import { ashlar, corrugated, tub } from '../kit.js';
import { Frame } from '../parts.js';
import { built, gloss, hexes, of, xz } from '../kit/basics.js';
import { gravel } from '../kit/ground.js';
import { lettering } from '../kit/lettering.js';
import { grow } from '../kit/planting.js';
import { oldSheets } from '../kit/roofs.js';
import { iviedWall } from '../kit/yardwalls.js';
import { sward } from '../thicket.js';

const G = new Frame(1516.186, -1174.849, -0.9718, 0.2359), W = 6.977, MID = 3.487, RIDGE = 29.41, EAVE = 27.08, BACK = -9.85, FOOT = 24.4, FLOOR = 25.12;
const BLOCKS = { tones: hexes([0x8b8780, 0x837f78, 0x939088, 0x88837d, 0x7d7973]), look: of('squared', 0x86827b), mortar: of('concrete', 0x76726b), high: [0.222, 0.228], long: [0.44, 0.46], joint: 0.006, vary: 0.12 };
const SHEETS = [0x67625c, 0x6b665f, 0x625d57, 0x6e6860, 0x656059], TIN = of('sheet', 0x9aa6b5), RAIL = gloss(0x8d99a6, 'grey'), BOARD = gloss(0xe9ebe8), INK = gloss(0x1f2422, 'black'), DARK = of('render', 0x15161a), TIMBER = of('boards', 0x5e5347), ROT = of('boards', 0x3b352f);
const DOOR = [2.5, 4.85, 26.88];

function shop(m) {
  const f = G, fine = m.level > 1, near = m.level > 2, line = [[0, EAVE - 0.06], [MID, RIDGE - 0.06], [W, EAVE - 0.06]], hole = { u0: DOOR[0], u1: DOOR[1], y0: FOOT, y1: DOOR[2], style: null, sill: false, deep: 0.2 };
  ashlar(m, f, { u0: 0, u1: W, y0: FOOT, top: line, holes: [hole] }, { ...BLOCKS, seed: 3 }); m.wall(f.back(W, BACK), { u0: 0, u1: W, y0: FOOT, top: line, look: BLOCKS.look });
  // its long sides, the east one by the road with a strip of dark boards under the eave
  const side = (g, a, b, holes, seed) => ashlar(m, g, { u0: a, u1: b, y0: FOOT, top: [[a, EAVE - 0.06], [b, EAVE - 0.06]], holes }, { ...BLOCKS, seed }), light = (a, b) => ({ u0: a, u1: b, y0: 25.7, y1: 26.75, style: { split: [], grid: [2, 2] }, make: 'casement', paint: gloss(0xa9aca6), frame: 0.06, deep: 0.1, sill: false, ajar: false });
  side(f.across(0, 0, -1), BACK, 0, [light(-7.6, -6.5), light(-4.4, -3.3)], 5); side(f.across(W, 0, 1), 0, -BACK, [light(2.1, 3.1), light(6.2, 7.2)], 7);
  const E = f.across(0, 0, -1); m.box(E, BACK, 0, 0, 0.03, EAVE - 0.36, EAVE - 0.05, ROT, { under: true });
  // the sheets, each slope in two rows, black with damp and grey with lichen, and the rounded cap along the ridge
  const pitch = { pitch: 0.146, deep: 0.05 }; for (const s of [1, -1]) { const g = s > 0 ? f.across(0, 0, 1) : f.across(0, 0, -1), at = (u) => (s > 0 ? u : -u), k = (RIDGE - EAVE) / MID, e = s > 0 ? W + 0.16 : -0.16, mid = (MID + e) / 2, y = (u) => RIDGE - Math.abs(u - MID) * k, [a, b] = s > 0 ? [-0.1, 0.12 - BACK] : [BACK - 0.12, 0.1]; oldSheets(m, g, { u0: a, u1: b, rows: [[at(MID), RIDGE], [at(mid), y(mid)], [at(e), y(e)]], wide: 1.05, tones: SHEETS, seed: 4 + s }, pitch); }
  if (m.level > 0.5) { const cap = of('sheet', 0x6d675e), r = 0.17; for (const s of [1, -1]) m.flat(f, [[MID, 0.13, RIDGE + 0.09], [MID, BACK - 0.14, RIDGE + 0.09], [MID + s * r, BACK - 0.14, RIDGE - 0.02], [MID + s * r, 0.13, RIDGE - 0.02]], [s * 0.6, 0, 1], cap); if (fine) m.mesh.bar(f.at(MID, 0.13, RIDGE + 0.08), f.at(MID, BACK - 0.14, RIDGE + 0.08), 0.05, cap, near ? 8 : 5); }
  if (fine) for (const s of [1, -1]) { const k = (RIDGE - EAVE) / MID, e = MID + s * (MID + 0.12); m.flat(f, [[MID, 0.06, RIDGE - 0.02], [MID, 0.06, RIDGE - 0.12], [e, 0.06, EAVE - 0.12 - 0.12 * k], [e, 0.06, EAVE - 0.02 - 0.12 * k]], [0, 1, 0], ROT); }
  // the rail over the doorway and the two sliding doors of tin hung from it, the lintel between them
  m.box(f, 0.42, 7.0, 0, 0.09, 27.05, 27.14, RAIL, { under: true }); if (fine) { m.box(f, DOOR[0] - 0.03, DOOR[1] + 0.02, -0.02, 0.02, DOOR[2], 27.04, TIMBER, { under: true }); for (const u of [1.35, 2.3, 5.05, 6.2]) m.box(f, u - 0.02, u + 0.02, 0.05, 0.11, 26.92, 27.1, INK, { under: true }); }
  for (const [a, b, n] of [[1.13, 2.5, 2], [4.87, 6.42, 5]]) corrugated(m, f, { u0: a, u1: b, o0: 0.06, y0: 27.02, o1: 0.0605, y1: FLOOR + 0.06 }, TIN, { pitch: 0.1, deep: 0.022, seed: n, vary: 0.1 }); m.box(f, DOOR[1] - 0.22, DOOR[1], -0.2, 0.0, FOOT, DOOR[2], TIMBER);
  // inside: dark, with one cross-barred window in the west wall and a pale tub by the door
  const [a, b] = [DOOR[0] - 2, W - 0.2], q = (p, out, look) => m.flat(f, p, out, look), back = -5; q([[a, back, FOOT], [b, back, FOOT], [b, back, 27], [a, back, 27]], [0, 1, 0], DARK); q([[b, back, FOOT], [b, -0.19, FOOT], [b, -0.19, 27], [b, back, 27]], [-1, 0, 0], DARK); q([[a, back, FOOT], [a, -0.19, FOOT], [a, -0.19, 27], [a, back, 27]], [1, 0, 0], DARK); q([[a, back, 27], [b, back, 27], [b, -0.19, 27], [a, -0.19, 27]], [0, 0, -1], DARK); q([[a, back, FLOOR], [b, back, FLOOR], [b, 0, FLOOR], [a, 0, FLOOR]], [0, 0, 1], of('concrete', 0x4b463f));
  if (fine) {
    const w = b - 0.01; q([[w, -2.9, 25.7], [w, -2.2, 25.7], [w, -2.2, 26.75], [w, -2.9, 26.75]], [-1, 0, 0], of('render', 0x55684a)); for (const [p, r, y, z] of [[-2.58, -2.54, 25.7, 26.75], [-2.9, -2.2, 26.2, 26.25]]) m.box(f, w - 0.03, w, p, r, y, z, DARK, { under: true, back: true });
    m.box(f, 2.75, 4.3, -2.3, -1.6, 25.75, 25.82, TIMBER, { under: true, back: true }); for (const u of [2.8, 4.2]) m.box(f, u, u + 0.06, -2.25, -2.19, FLOOR, 25.75, TIMBER, { back: true });
    const [x, z] = xz(f, 4.35, -0.55); m.mesh.lathe({ x, z, sides: near ? 16 : 8, rings: [[0.17, FLOOR], [0.18, 25.5], [0.02, 25.5]], ...INK }); m.mesh.lathe({ x, z, sides: near ? 16 : 8, rings: [[0.2, 25.5], [0.23, 25.62], [0.22, 25.78], [0.14, 25.88], [0.01, 25.91]], ...BOARD });
    for (const [u, o] of [[2.8, -0.5], [3.15, -0.35], [3.5, -0.6], [3.9, -0.45]]) { tub(m, f, u, o, FLOOR, 0.2, INK); const [X, Z] = xz(f, u, o); plant(m.mesh, [[['golddaisies', 'leafy', 'pinkdaisies', 'golddaisies'][Math.round(u * 3) % 4], X, Z, FLOOR + 0.18, 0.34, u, 0]], m.level, true); }
  }
  // the board in the gable, the blank one on the door, and the lamp near the top
  m.box(f, 2.68, 4.33, 0, 0.03, 27.5, 27.98, BOARD, { under: true }); if (m.level > 0.5) { lettering(m, f, 'farmer brown', { mid: 3.505, o: 0.034, y: 27.775, high: 0.125, wide: 1.48, look: INK }); lettering(m, f, 'bulb shop', { mid: 3.505, o: 0.034, y: 27.565, high: 0.125, wide: 1.0, look: INK }); m.box(f, 1.32, 2.4, 0.085, 0.105, 26.33, 26.53, BOARD, { under: true }); m.box(f, 1.55, 2.14, 0.085, 0.105, 26.55, 26.69, BOARD, { under: true }); }
  if (fine) { m.box(f, 3.58, 3.66, 0, 0.1, 28.58, 28.68, INK, { under: true }); m.mesh.bar(f.at(3.62, 0.1, 28.65), f.at(3.68, 0.26, 28.76), 0.05, INK, near ? 8 : 5); }
}

const GOLD = { tones: hexes([0x8b8073, 0x7c7368, 0x9a8f80, 0x756b61, 0x8f8a80, 0xa39a8c]), look: of('rubble', 0x877d70), mortar: of('concrete', 0x4f473d) };
const IVY = [0x3f5f2a, 0x4c6f30, 0x365324, 0x5b7f3a, 0x456629, 0x6d8c42].map((h) => of('render', h));
const on = ([u, o, y, h]) => [...xz(G, u, o), y, h];
// The land where the track comes in, read off the survey.
const LAND = [[41,34,29,36,46,61],[69,53,36,50,80,89],[72,64,45,67,101,108],[37,43,48,76,102,111],[21,30,48,86,112,112],[18,20,44,104,130,125],[13,10,37,110,135,138],[6,3,29,97,135,137]]; // cm over 25 m, every 2 m from u = -8 and o = 0
const land = (u, o) => { const p = Math.min(6.999, Math.max(0, (u + 8) / 2)), q = Math.min(4.999, Math.max(0, o / 2)), i = Math.floor(p), j = Math.floor(q), s = p - i, t = q - j; return 25 + ((LAND[i][j] * (1 - s) + LAND[i + 1][j] * s) * (1 - t) + (LAND[i][j + 1] * (1 - s) + LAND[i + 1][j + 1] * s) * t) / 100; };
function yard(m) {
  const f = G;
  // the left wall along the road and in beside the track: ivy nearly to the ground, some stones showing at the corner; the right one, of great boulders, with a mane of ivy
  iviedWall(m, [[-7.2, -8.5, 25.1, 2.3], [-7.3, -3, 25.3, 2.2], [-7.15, 0.9, 25.35, 2.1]].map(on).reverse(), { stones: GOLD, ivy: IVY, shade: of('render', 0x33441f), far: of('render', 0x4a5d2c), leaves: 3000, bare: 0.2, size: 0.4, seed: 3 }); iviedWall(m, [[-7.15, 0.9, 25.35, 2.1], [-6.5, 1.75, 25.35, 2.1]].map(on).reverse(), { stones: GOLD, ivy: IVY, shade: of('render', 0x33441f), far: of('render', 0x4a5d2c), leaves: 3000, bare: 0.8, size: 0.45, seed: 4 });
  iviedWall(m, [[-6.5, 1.75, 25.35, 2.05], [-5.4, 1.6, 25.4, 1.95], [-3.8, 1.3, 25.5, 1.5], [-1.3, 1.05, 25.45, 1.35], [0.3, 1.1, 25.2, 1.4]].map(on).reverse(), { stones: GOLD, ivy: IVY, shade: of('render', 0x33441f), far: of('render', 0x4a5d2c), leaves: 3000, bare: 0.15, size: 0.4, seed: 5 });
  iviedWall(m, [[2.5, 3.9, 25.3, 1.35], [-1.2, 4.35, 25.4, 1.4], [-3.1, 5.75, 25.4, 1.75], [-4.75, 7.1, 25.4, 1.8]].map(on).reverse(), { stones: GOLD, ivy: IVY, shade: of('render', 0x33441f), far: of('render', 0x4a5d2c), leaves: 3000, bare: 0.75, size: 0.5, seed: 6 }); iviedWall(m, [[-4.75, 7.1, 25.4, 1.8], [-5.0, 8.6, 25.4, 1.8], [-4.9, 14, 25.5, 1.8]].map(on).reverse(), { stones: GOLD, ivy: IVY, shade: of('render', 0x33441f), far: of('render', 0x4a5d2c), leaves: 3000, bare: 1.2, size: 0.72, seed: 8 });
  if (m.level < 1) return;
  // a kerb of rough stones before the footway on the left
  const kerb = (a, b, n) => { for (let i = 0; i < n; i++) { const t = (i + 0.5) / n, u = a[0] + (b[0] - a[0]) * t, o = a[1] + (b[1] - a[1]) * t; m.box(f, u - 0.11, u + 0.11, o - 0.46, o + 0.44, 24.9, 25.53 + 0.02 * (i % 3), of('concrete', [0x8d867a, 0x7d766b, 0x989184][i % 3]), { back: true }); } }; if (m.level > 1) kerb([-8.65, -5.4], [-8.05, 1.0], 7);
  if (m.level > 1) { gravel(m, f, [[-7.4, 3.2], [-5, 2.7], [-1.5, 2.3], [2.5, 1.2]], [[-6.9, 6.6], [-4.9, 5.1], [-1.2, 3.6], [4.8, 2.5]], land, { look: null, stones: [0x9a9082, 0x5f574b, 0xb3aa9b, 0x7f7566, 0x4f483e], big: 2.2, many: 120, seed: 4 }); const wild = { high: [0.16, 0.42], many: 300, fine: true }; sward(m, f, { ring: [[-6.6, 2.0], [-3.9, 1.65], [-1.2, 1.4], [0.6, 1.4], [2.2, 0.5], [2.3, 0.9], [0.8, 2.15], [-1.4, 2.1], [-4.6, 2.45], [-6.4, 2.6]], floor: land, ...wild, seed: 5 }); }
  grow(m, 'farmerbrowns');
}

export const FARMER_BROWNS = { 49991793: built(shop, yard) };

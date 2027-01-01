// Blockhouse Cottages, Blockhouse Point, Tresco: a row of old cottages rebuilt as one long house of tawny rubble, five pale chimneys on its ridge, a low cedar wing of glass at its east end, a roof terrace at its west end, and a range of silver boards under red tiles round the yard behind.
// Read from P1223 (the lawn on the north side), P1224 (from over the beach) and P1324 (the hill to the south), solved together with the laser survey (photo-tools/house). Ground and planting: tools/scenery/own/blockhousecottages.json.
// u runs along the north front from its east end, o out from it to the sea, metres over mean sea.
// P376, P1586, P1587 and P1588 show the cottages before they were rebuilt, in grey render; the house is made as it stands now.
// Judged, not seen: the east end of the wing and of the yard range, the north side of that range, what the small sheds' doors look like, and all the rooms but the one behind glass, whose long table, chairs and three basket lamps P1223 and P1324 show.
import { Frame } from '../parts.js';
import { lichen, pantiles } from '../recipes.js';
import { boulder, chance } from '../kit.js';
import { built, gloss, hexes, of, outward } from '../kit/basics.js';
import { laidStack } from '../kit/chimneys.js';
import { drumLamp, wallDish } from '../kit/fittings.js';
import { archSeat, basketTub, cushionBox, gardenSofa, slatTable, tubChair } from '../kit/furniture.js';
import { bigFlags, deck } from '../kit/ground.js';
import { uncutWalls } from '../kit/parapets.js';
import { grow, growTall, mownLawn, thriftHeads } from '../kit/planting.js';
import { beamBalcony, clearLights, crossRail, freeGlass } from '../kit/porches.js';
import { capTiles, leanRoof, rafterFeet, slateVent, solarPanels, stepFlashing } from '../kit/roofs.js';
import { FAWN_RUBBLE, gabledBlock, gabledCross, laidFlank, laidWall, leanBlock, post } from '../kit/walls.js';
import { frenchDoors, halfDoor, hungSash, lightPane } from '../kit/windows.js';
import { barGate, cobbledBank, fallingFence, paleFence } from '../kit/yardwalls.js';

const AT = [-362.01, -5437.56, -0.9856, 0.1694], where = () => new Frame(...AT);
const E = 7.37, W = 34.03, END = 36.61, N = 0.6, S = -5.1, R = -2.3, TOP = 12.19, EAVE = 10.44, LAWN = 5.5, UPPER = 6.2, FLOOR = 6.87;
const STONE = { ...FAWN_RUBBLE, tones: hexes([0xc4ad90, 0xb79f83, 0xd0bb9e, 0xaa9379, 0xc9a988, 0xbba890, 0xd6c4aa, 0xb4937a, 0xa99c8b, 0xcdb898]), mortar: of('concrete', 0xd2bda0), far: of('rubble', 0xc6b196), size: [0.27, 0.17], big: 0.14, small: 0.45, joint: 0.045, pale: 0.06, cell: 0.115, quoins: ['left', 'right'] }, PLAIN = { worn: { ...STONE, quoins: [] } }, LINTEL = of('concrete', 0xbdae99), SILL = of('slate', 0x5f666d);
const SASH = gloss(0xcfd3c8), BLUE = gloss(0xa9c3cc), BLACK = gloss(0x1e2022, 'black'), DARK = gloss(0x3a3633, 'grey'), PALE = of('boards', 0xc9a68e), CEDAR = { boards: { tones: [0xb0714b, 0xa4663f, 0xbb7e57, 0x985d3a], look: of('boards', 0xaa6c46), wide: 0.15 } }, SILVER = { boards: { tones: [0xaaa19c, 0x9c938f, 0xb8b0ab, 0x8f8581, 0xa8988c], look: of('boards', 0xa49b96), wide: 0.13 } };
const COVER = of('slate', 0x63696b), SLATE = { slate: [0x646a6c, 0x6c7274, 0x5b6164, 0x74797a], growth: [0x7f8482, 0x8a8c88], wide: 0.3, gauge: 0.2, vary: 0.13, grown: lichen({ ridge: 0, all: 0.03, seed: 5 }) }, CREST = of('concrete', 0x9a5f4d), VERGE = { look: of('slate', 0x59616a), high: 0.13 }, TILED = of('pantile', 0x95594a), CLAY = { clay: [0x96594a, 0x8a5042, 0xa2665a, 0x845044], growth: [0xa87a6c], grown: () => 0.02 }, LIME = { look: of('render', 0xe4dfd3) }, CAP = of('concrete', 0x736b5f), POT = of('concrete', 0x8f5440), COPE = of('slate', 0x8b959c);
const sash = (a, b, c, d, more) => hungSash(a, b, c, d, SASH, { frame: 0.085, deep: 0.2, ledge: SILL, ...more }), bare = (a, b, c, d, deep = 0.2) => ({ u0: a, u1: b, y0: c, y1: d, style: null, sill: false, deep });
const over = (list, h = 0.27) => list.map(([a, b, y]) => [a - 0.2, b + 0.2, y, y + h]);

function house(m) {
  const f = where(), g = f.back(0, 0), fine = m.level > 1;
  const low = [[10.0, 11.25, 7.62], [14.92, 15.92, 7.62], [17.05, 18.0, 7.62], [22.42, 23.55, 7.62], [24.92, 25.85, 7.57], [27.55, 28.68, 7.62]];
  gabledBlock(m, f, { u0: E, u1: W, ridge: [R, TOP], front: { o: N, eave: [N + 0.15, EAVE] }, back: { o: S, eave: [S - 0.2, EAVE] }, foot: LAWN - 0.5, cover: COVER, slates: SLATE, crest: CREST, over: [0.05, 0.05], barge: VERGE, fascia: PALE, spout: BLACK, seed: 11, walls: {
    front: { worn: STONE, block: LINTEL, holes: [...[[10.05, 11.17, 8.82], [12.42, 13.58, 8.82], [14.83, 15.98, 8.82], [17.25, 17.82, 9.17], [19.32, 20.3, 9.1], [22.5, 23.62, 8.87], [25.0, 25.5, 9.2], [27.77, 28.68, 9.07]].map(([a, b, y]) => sash(a, b, y, 10.3, b - a < 0.7 ? { style: { split: [], grid: [1, 2] } } : {})),
      ...low.map(([a, b, y], i) => sash(a, b, [6.08, 6.35, 6.5, 6.0, 6.38, 6.05][i], y)), halfDoor(12.5, 13.55, 5.6, 7.62, BLUE, { deep: 0.2 }), bare(30.45, 32.1, 8.3, 10.3), bare(30.5, 32.3, 5.6, 7.65)], blocks: over([...low, [12.5, 13.55, 7.62], [30.5, 32.3, 7.65]]) },
    back: { worn: STONE, block: LINTEL, holes: [[10.07, 11.15, 8.78], [12.42, 13.5, 8.78], [14.87, 15.95, 8.78], [17.25, 18.2, 9.45], [19.3, 20.3, 9.45], [22.45, 23.55, 8.8], [26.05, 27.2, 8.8], [32.3, 33.35, 9.0], [26.05, 27.2, 6.2]].map(([a, b, y]) => sash(a, b, y, y < 7 ? 7.5 : 10.25)), blocks: over([[26.05, 27.2, 7.5]]) },
    left: PLAIN, right: { worn: STONE, holes: [sash(-1.15, -0.15, 9.25, 10.2), halfDoor(-4.05, -3.4, 8.15, 10.2, SASH, { deep: 0.2 })] } } });
  for (const [a, b, y, z] of [[30.45, 32.1, 8.3, 10.3], [30.5, 32.3, 5.6, 7.65]]) frenchDoors(m, f, [a, b, y, z], { o: N - 0.17, paint: SASH, rows: 2, sill: 0.95 });
  [[7.8, 0.41], [14.55, 0.43], [20.66, 0.45], [27.16, 0.46], [33.63, 0.45]].forEach(([u, h], i) => laidStack(m, f, { u0: u - h, u1: u + h, o0: -2.94, o1: -1.75, y0: 11.3, y1: 13.36 }, LIME, { look: CAP, high: 0.4, hip: 0.27, over: 0.12 }, [[u, -2.34, 'low']], POT, 31 + i));
  for (const u of [16.4, 26.6]) m.pipe(f, u, N + 0.02, LAWN + 0.3, EAVE - 0.1, BLACK); for (const u of [-25.5, -16.25]) m.pipe(g, u, -S + 0.02, LAWN + 0.3, EAVE - 0.1, BLACK);
  m.skylight(f, { u0: 17.7, u1: 18.9, mid: R, ridge: TOP, o: S - 0.2, y: EAVE, from: 0.1, to: 0.5 });
  if (!fine) return; for (const u of [11.9, 24.6]) slateVent(m, f, u, -1.35, 11.63, 0.57); slateVent(m, f, 9.3, -3.0, 11.78, 0.57);
  for (const u of [15.05, 15.65, 16.3, 17.5]) m.box(f, u - 0.07, u + 0.07, N, N + 0.09, 7.98, 8.12, SASH, { under: true, back: true }); m.box(f, 8.3, 8.48, N, N + 0.16, 8.66, 8.96, DARK, { under: true, back: true }); for (const u of [21.8, 32.7]) drumLamp(m, f, u, N, 7.2, { r: 0.11 });
}

// The roof terrace on the low west end: stone to a sloping coping, sheets of glass over that, seats on its floor.
function terrace(m) {
  const f = where(), g = f.back(0, 0), fine = m.level > 1, Y = 7.85, line = [[W, 9.33], [W + 0.25, 9.25], [END - 0.2, 8.43], [END, 8.43]], back = line.map(([u, y]) => [-u, y]).reverse();
  laidWall(m, f, { u0: W, u1: END, o: N, y0: LAWN - 0.5, top: line }, { worn: { ...STONE, quoins: ['right'] }, block: LINTEL, holes: [sash(34.4, 35.05, 6.5, 7.5)], blocks: over([[34.4, 35.05, 7.5]]) }, 1, 41);
  laidWall(m, g, { u0: -END, u1: -W, o: -S, y0: LAWN - 0.5, top: back }, { worn: { ...STONE, quoins: ['left'] }, block: LINTEL, holes: [sash(34.45, 35.5, 6.35, 7.5)], blocks: over([[34.45, 35.5, 7.5]]) }, -1, 43);
  laidFlank(m, f, END, 1, { o0: S, o1: N, y0: LAWN - 0.5, top: 8.43 }, { worn: STONE }, 45);
  const wide = 0.34, strip = (o, a, b) => { for (let i = 1; i < line.length; i++) { const [u, y] = line[i - 1], [v, z] = line[i], L = { ...COPE, whole: true }; m.flat(f, [[u, a, y + 0.06], [v, a, z + 0.06], [v, b, z + 0.06], [u, b, y + 0.06]], [y - z, 0, v - u], L); for (const [p, s] of [[a, -1], [b, 1]]) m.flat(f, [[u, p, y - 0.03], [v, p, z - 0.03], [v, p, z + 0.06], [u, p, y + 0.06]], [0, s, 0], L); } m.wall(o > 0 ? g : f, { u0: o > 0 ? -END + 0.3 : W, u1: o > 0 ? -W : END - 0.3, o: o > 0 ? -N + 0.3 : S + 0.3, y0: Y, top: o > 0 ? back.slice(1).map(([u, y], i) => [i ? u : -END + 0.3, y]) : line.slice(0, 3).map(([u, y], i) => [i < 2 ? u : END - 0.3, y]), look: of('render', 0xcfc6b6) }); };
  strip(1, N - wide + 0.04, N + 0.04); strip(-1, S - 0.04, S + wide - 0.04); m.box(f, END - 0.32, END + 0.04, S - 0.04, N + 0.04, 8.4, 8.49, { ...COPE, whole: true }, { under: true, back: true }); m.wall(f.across(END - 0.3, 0, -1), { u0: S, u1: N, y0: Y, top: [[S, 8.43], [N, 8.43]], look: of('render', 0xcfc6b6) });
  m.flat(f, [[W, S + 0.2, Y], [END - 0.2, S + 0.2, Y], [END - 0.2, N - 0.2, Y], [W, N - 0.2, Y]], [0, 0, 1], of('boards', 0xa59788));
  if (!fine) return; freeGlass(m, f, [[W + 0.1, N - 0.15, 9.35, 10.1], [END - 0.25, N - 0.15, 8.49, 9.46], [END - 0.25, S + 0.15, 8.49, 9.46], [W + 0.1, S + 0.15, 9.35, 10.1]], { wide: 1.45 });
  for (const [u, o, t] of [[35.2, -0.5, 2.6], [35.3, -1.6, 2.0]]) tubChair(m, f, u, o, Y, t); m.pipe(f, END - 0.05, N + 0.02, LAWN + 0.3, 8.3, BLACK);
}

// What stands before the front: the room under a lean-to of slates, and the balcony on its posts.
function front(m) {
  const f = where(), fine = m.level > 1, e = outward(f, 21.6, 1), y = (o) => 9.05 - ((o - N) * 1.1) / 3.1;
  leanBlock(m, f, { u0: 18.25, u1: 21.6, o0: N, o1: 3.6, top: [N, 9.05], foot: [3.72, 7.95], base: LAWN - 0.4, over: [0.2, 0.1], slates: { ...SLATE }, grown: SLATE.grown, spout: BLACK, fascia: PALE, seed: 51, walls: { left: { worn: STONE }, long: { worn: STONE, holes: [sash(19.5, 20.55, 6.45, 7.65)] }, right: { look: PALE, holes: [bare(0.75, 3.3, 5.62, 7.9, 0.1)] } } });
  { const s = e.s, a = Math.min(s * 0.75, s * 3.3), b = Math.max(s * 0.75, s * 3.3); clearLights(m, e.g, -0.04, { u0: a, u1: b, y0: 5.6, y1: 7.9, posts: [[a + (b - a) / 3, 0.08], [a + ((b - a) * 2) / 3, 0.08]], paint: PALE, seed: 21 }); }
  if (m.level > 2) { m.box(f, 18.3, 21.5, N, 3.5, 5.5, 5.6, of('concrete', 0x8f8474)); m.flat(f, [[18.35, N, 5.6], [18.35, 3.5, 5.6], [18.35, 3.5, 7.9], [18.35, N, 8.9]], [1, 0, 0], of('render', 0xd9cfbd)); m.flat(f, [[18.3, 3.45, 5.6], [21.5, 3.45, 5.6], [21.5, 3.45, 7.9], [18.3, 3.45, 7.9]], [0, -1, 0], of('render', 0xd9cfbd)); }
  for (const u of [18.05, 21.7]) m.flat(f, [[u, N, 8.86], [u, 3.72, y(3.72) - 0.17], [u, 3.72, y(3.72)], [u, N, 9.05]], [u < 20 ? -1 : 1, 0, 0], PALE); if (fine) m.pipe(f, 18.35, 3.66, LAWN + 0.3, 7.85, BLACK);
  beamBalcony(m, f, { u0: 29.38, u1: 32.9, out: 1.9, deck: 8.3, rail: 9.42, foot: LAWN, o: N, between: [30.55, 31.72], tones: [0xa3715a, 0x976650, 0xb17e66, 0x8d5f4a], floor: 0x9c7a66, size: 0.13, braces: false });
}

// The cedar wing: glass from wall to wall of its west half, seen right through from lawn to yard, and a room behind boards in its east half.
function wing(m) {
  const f = where(), g = f.back(0, 0), fine = m.level > 1, near = m.level > 2, U = -4.22, ridge = [-2.38, 10.96], head = 8.85, sill = FLOOR + 0.03;
  const door = lightPane(-1.4, -0.48, 7.34, 8.7, DARK, { frame: 0.06, deep: 0.06 }), A = [1.95, 7.23], B = [2.55, 7.3], BACK = -5.3, FRONT = 0.35;
  gabledBlock(m, f, { u0: U, u1: E, ridge, front: { o: FRONT, eave: [0.63, 9.1] }, back: { o: BACK, eave: [-6.0, 8.99] }, foot: 5.6, cover: COVER, slates: SLATE, crest: CREST, over: [0.22, 0], barge: { look: PALE, high: 0.2 }, fascia: PALE, spout: BLACK, seed: 61, walls: {
    front: { ...CEDAR, holes: [bare(A[0], A[1], sill, head, 0.05), door] }, back: { ...SILVER, holes: [bare(B[0], B[1], sill, head, 0.05), lightPane(-2.7, -1.8, 7.0, 8.7, DARK, { frame: 0.06, deep: 0.06 }), lightPane(-0.4, 0.3, 7.48, 8.7, DARK, { frame: 0.06, deep: 0.06, style: { split: [0.5] } })] }, left: CEDAR } });
  clearLights(m, f, FRONT - 0.02, { u0: A[0], u1: A[1], y0: sill, y1: head, posts: [[3.62, 0.07], [5.44, 0.07]], paint: DARK, seed: 33 }); clearLights(m, g, -BACK - 0.02, { u0: -B[1], u1: -B[0], y0: sill, y1: head, posts: [[-3.8, 0.07], [-5.5, 0.07]], paint: DARK, seed: 35 });
  if (fine) { rafterFeet(m, f, U, E - 0.1, [0.6, 9.03], 0.618, { wall: FRONT, gap: 0.45, look: PALE }); m.box(f, 1.38, 1.52, FRONT, FRONT + 0.14, 8.55, 8.79, of('render', 0x8f8a84), { under: true, back: true }); m.box(f, -2.8, -1.85, FRONT, FRONT + 0.03, sill, 8.75, of('boards', 0xb98966), { back: true }); m.box(f, A[0] - 0.05, A[1] + 0.05, FRONT - 0.1, FRONT + 0.05, sill - 0.05, sill, SASH, { back: true }); m.box(f, E - 0.14, E, FRONT, FRONT + 0.14, FLOOR, 9.05, of('boards', 0xa9785c), { back: true }); wallDish(m, f.back(0, 0), -7.0, -S + 0.02, 10.1, of('render', 0x8c8f92), 0.32, 0.3); }
  if (near) { // the room behind the glass
    const O = -2.5, inner = of('render', 0xe3ddd0); m.flat(f, [[A[0], BACK, sill], [E, BACK, sill], [E, FRONT, sill], [A[0], FRONT, sill]], [0, 0, 1], of('boards', 0xb79b7c)); m.flat(f, [[A[0], BACK, 8.98], [E, BACK, 8.98], [E, FRONT, 8.98], [A[0], FRONT, 8.98]], [0, 0, -1], inner); m.flat(f, [[A[0] + 0.02, BACK, sill], [A[0] + 0.02, FRONT, sill], [A[0] + 0.02, FRONT, 8.98], [A[0] + 0.02, BACK, 8.98]], [1, 0, 0], inner); m.flat(f, [[E - 0.09, BACK, sill], [E - 0.09, FRONT, sill], [E - 0.09, FRONT, 8.98], [E - 0.09, BACK, 8.98]], [-1, 0, 0], inner);
    slatTable(m, f, 4.7, O, sill, { long: 3.6, wide: 1.0, wood: 0x9a6b42 }); for (let i = 0; i < 6; i++) for (const s of [-1, 1]) { const u = 3.2 + i * 0.6, o = O + s * 0.85, wood = of('boards', 0x9b6a3f); m.box(f, u - 0.21, u + 0.21, o - 0.2, o + 0.2, sill + 0.42, sill + 0.46, of('boards', 0xb58a5c), { under: true, back: true }); m.box(f, u - 0.22, u + 0.22, o + s * 0.19, o + s * 0.23, sill + 0.68, sill + 0.79, wood, { under: true, back: true }); for (const a of [-0.19, 0.19]) { m.box(f, u + a - 0.018, u + a + 0.018, o + s * 0.19, o + s * 0.23, sill, sill + 0.72, wood, { back: true }); m.box(f, u + a - 0.018, u + a + 0.018, o - s * 0.18, o - s * 0.14, sill, sill + 0.42, wood, { back: true }); } }
    for (const u of [3.6, 4.7, 5.8]) { const [x, , z] = f.at(u, O, 0); m.mesh.lathe({ x, z, sides: 14, rings: [[0.05, 8.72], [0.2, 8.66], [0.31, 8.5], [0.33, 8.34], [0.32, 8.34], [0.29, 8.48], [0.03, 8.64]], ...of('boards', 0xc2a070) }); m.mesh.bar([x, 8.7, z], [x, 8.98, z], 0.008, BLACK, 4); }
  }
  solarPanels(m, f, { u0: -3.4, u1: 6.9, top: [-3.1, 10.57], foot: [-5.06, 9.5], across: 12 });
  for (const [a, y, b] of [[ridge[0], ridge[1], 0.5], [ridge[0], ridge[1], -5.9]]) stepFlashing(m, f.across(E - 0.05, 0, -1), [a, y + 0.02], [b, y - Math.abs(a - b) * (b > 0 ? 0.618 : 0.544) + 0.02]);
}

// The deck before the wing with its rail, its steps to the lawn and the boarded screen at its end.
const DECK = [0xd9c4ac, 0xcfb9a0, 0xe0ceb9, 0xc8b197];
function platform(m) {
  const f = where(), fine = m.level > 1, Y = 6.9, O = 3.5; deck(m, f, [[-4.0, 0.3], [8.3, 0.3], [8.3, O], [-4.0, O]], Y, { deep: 0.2, tones: DECK });
  for (const [i, a] of (m.level < 1 ? [0, 2] : [0, 1, 2]).entries()) deck(m, f, [[2.4, O - 0.05], [8.3, O - 0.05], [8.3, O + 0.36 * (i + 1)], [2.4, O + 0.36 * (i + 1)]], Y - 0.18 * (a + 1), { deep: 0.3, tones: DECK, seed: i + 5 });
  laidWall(m, f, { u0: -4.1, u1: 2.3, o: 3.68, y0: 5.7, top: [[-4.1, 6.92], [2.3, 6.92]] }, { worn: { ...STONE, quoins: ['right'], size: [0.28, 0.16] } }, 1, 71); laidFlank(m, f, 2.3, 1, { o0: 3.3, o1: 3.68, y0: 5.7, top: 6.92 }, { worn: { ...STONE, quoins: [] } }, 73); laidFlank(m, f, -4.1, -1, { o0: 0.3, o1: 3.68, y0: 5.6, top: 6.92 }, { worn: { ...STONE, quoins: [] } }, 75); m.box(f, -4.15, 2.36, 3.28, 3.74, 6.92, 6.98, of('slate', 0x878c8e), { under: true, back: true });
  crossRail(m, f, (m.level < 1 ? [-3.9, 1.77] : [-3.9, -2.97, -2.05, -1.14, -0.19, 0.8, 1.77]).map((u) => [u, 3.5]), 6.97, { high: 0.95 });
  { const s = [[0.35, 8.83], [2.95, 8.56]]; for (const way of [-1, 1]) laidFlank(m, f, -4.05 + way * 0.03, way, { o0: 0.35, o1: 2.95, y0: way < 0 ? 5.8 : Y, top: s }, { boards: { ...CEDAR.boards, tones: [0xb78358, 0xab784f, 0xc28f65] } }, 77 + way); m.flat(f, [[-4.08, 2.96, Y - 0.2], [-4.02, 2.96, Y - 0.2], [-4.02, 2.96, 8.56], [-4.08, 2.96, 8.56]], [0, 1, 0], of('boards', 0xab784f)); m.flat(f, [[-4.08, 0.35, 8.83], [-4.02, 0.35, 8.83], [-4.02, 2.96, 8.56], [-4.08, 2.96, 8.56]], [0, 0, 1], of('boards', 0xab784f)); }
  for (const [i, o] of [-6.0, -6.55, -7.1, -7.65, -8.2].entries()) if (fine || i % 2 === 0) bigFlags(m, f, 1.2, 4.9, o - 0.58, o, 6.85 - i * 0.19, STEPS, { size: 0.75, deep: 0.45, seed: i }); bigFlags(m, f, 1.9, 7.2, -6.0, BACK_WALL, FLOOR, STEPS, { size: 0.6, seed: 9 }); // down to the yard
}
const WOVEN = [0x6f6257, 0x7f7166, 0x5f544a].map((h) => of('concrete', h)), BACK_WALL = -5.3, STEPS = [0xb9ad99, 0xaea28e, 0xc4b9a6].map((h) => of('concrete', h));

// Behind: two stone sheds and a small porch against the back wall, and the boarded range that shuts the yard off from the hill.
function yard(m) {
  const f = where(), g = f.back(0, 0), fine = m.level > 1, roof = { cover: COVER, slates: SLATE, crest: CREST, barge: VERGE, fascia: PALE, spout: BLACK, over: 0.05, foot: LAWN - 0.5 };
  gabledCross(m, f, { ...roof, way: -1, mid: 29.7, half: 2.32, from: S, to: -13.5, top: 9.22, eave: [2.45, 7.85], seed: 81, walls: { low: { ...SILVER, boards: { ...SILVER.boards, tones: [0xb39478, 0xa78a70, 0xbf9f83] }, holes: [{ ...bare(-9.6, -8.6, 5.55, 7.55, 0.05), style: 'door', leaf: 'plank', paint: PALE, frame: PALE }] }, high: { worn: STONE }, end: { worn: STONE } } });
  gabledCross(m, f, { ...roof, way: -1, mid: 18.74, half: 2.32, from: S, to: -13.6, top: 9.19, eave: [2.45, 7.82], seed: 91, walls: { low: { worn: STONE, holes: [sash(-9.4, -8.5, 6.3, 7.5)] }, high: { worn: STONE }, end: { worn: STONE } } });
  gabledCross(m, f, { ...roof, way: -1, mid: 11.8, half: 1.1, from: S, to: -6.1, top: 8.5, eave: [1.3, 7.9], foot: 7.72, spout: null, seed: 95, walls: { low: { look: PALE }, high: { look: PALE }, end: { look: of('boards', 0x8a6a52) } } });
  for (const u of [10.8, 12.72]) post(m, f, u, u + 0.12, -6.08, -5.96, LAWN, 7.75, 0xa5836a); m.door(g, -S, { u0: -12.35, u1: -11.3, y0: LAWN + 0.1, y1: 7.6, kind: 'half', look: BLUE });
  for (const [mid, half, top, eave] of [[29.7, 2.45, 9.22, 7.85], [18.74, 2.45, 9.19, 7.82], [11.8, 1.3, 8.5, 7.9]]) for (const s of [-1, 1]) stepFlashing(m, g, [-mid, top + 0.04], [-mid + s * (half + 0.1), eave + 0.04], { o: -S });
  // the range of silver boards: a gabled end, and a long lean-to with its back to the hill
  const tiles = (q, h, w) => pantiles(q, h, { ...w, ...CLAY });
  gabledCross(m, f, { way: -1, mid: 8.72, half: 2.62, from: -17, to: -25.5, top: 9.34, eave: [2.82, 7.95], foot: LAWN - 0.6, over: 0.14, cover: TILED, lay: tiles, barge: { look: of('boards', 0xb8aca2), high: 0.2 }, spout: BLACK, seed: 101, walls: { low: { ...SILVER, holes: [lightPane(-22.5, -20.5, 6.4, 7.5, DARK, { frame: 0.06, deep: 0.06 })] }, high: SILVER, end: { ...SILVER, holes: [lightPane(8.45, 9.0, 7.05, 7.99, DARK, { frame: 0.06, deep: 0.06 })] } } });
  capTiles(m, f, [8.72, -16.95, 9.4], [8.72, -25.6, 9.4], { r: 0.12, tones: [0x9a5f4d, 0x8e5646], much: 0 }); laidWall(m, f, { u0: 6.1, u1: 11.34, o: -17, y0: LAWN - 0.6, top: [[6.1, 7.95], [8.72, 9.24], [11.34, 7.95]] }, SILVER, 1, 103); if (fine) { const h = f.across(8.72, 0, -1); for (const o of [18.2, 20.2, 22.2]) m.skylight(h, { u0: -o - 0.78, u1: -o, mid: 0, ridge: 9.34, o: 2.82, y: 7.95, from: 0.25, to: 0.72 }); }
  const H = -24.6, L = -21.7, at = (o) => 8.9 - ((o - H) * 0.72) / (L - H); laidWall(m, g, { u0: -22.85, u1: -10.9, o: -H, y0: LAWN - 0.6, top: [[-22.85, 8.84], [-10.9, 8.84]] }, { boards: { ...SILVER.boards, tones: [0x9c8d80, 0x8d7f74, 0xa9998b, 0x83766b] } }, -1, 111); laidWall(m, f, { u0: 10.9, u1: 22.85, o: L, y0: LAWN - 0.6, top: [[10.9, at(L) - 0.06], [22.85, at(L) - 0.06]] }, { ...SILVER, holes: [[12.0, 13.0], [16.2, 17.2], [19.6, 20.6]].map(([a, b]) => ({ ...bare(a, b, LAWN + 0.05, 7.6, 0.05), style: 'door', leaf: 'plank', paint: of('boards', 0x9a9089), frame: of('boards', 0x9a9089) })) }, 1, 113); laidFlank(m, f, 22.85, 1, { o0: H, o1: L, y0: LAWN - 0.6, top: [[H, at(H) - 0.06], [L, at(L) - 0.06]] }, SILVER, 115);
  if (m.level > 2) tiles(m, f, { u0: 10.9, u1: 22.95, top: [H - 0.08, at(H) + 0.02], foot: [L + 0.15, at(L) - 0.02], seed: 7 }); leanRoof(m, f, 10.9, 22.93, [0.06 - H, at(H) - 0.03], [-L - 0.12, at(L) - 0.06], TILED, of('boards', 0xa49b96)); m.flat(f, [[10.9, L + 0.12, at(L) - 0.12], [22.93, L + 0.12, at(L) - 0.12], [22.93, L + 0.12, at(L)], [10.9, L + 0.12, at(L)]], [0, 1, 0], { ...TILED, whole: true }); { const n = m.level > 2 ? 40 : 1; for (let i = 0; i < n; i++) { const a = 10.5 + (12.45 * i) / n, b = 10.5 + (12.45 * (i + 1)) / n - (n > 1 ? 0.012 : 0), c = { ...CREST, whole: true, color: CREST.color.map((v) => v * (0.92 + 0.16 * ((i * 7) % 5) / 4)) }; m.box(f, a, b, H - 0.17, H + 0.1, 8.84, 9.02, c, { under: true, back: true }); } }
  for (const [o, s, h] of [[-25.56, -1, g], [-25.5, 1, f]]) laidWall(m, h, { u0: s < 0 ? -22.6 : 10, u1: s < 0 ? -10 : 22.6, o: s * o, y0: LAWN - 0.7, top: s < 0 ? [[-22.6, 7.4], [-10, 8.1]] : [[10, 8.1], [22.6, 7.4]] }, { boards: { ...SILVER.boards, wide: 0.15 } }, s, 121); m.flat(f, [[10, -25.57, 8.1], [22.6, -25.57, 7.4], [22.6, -25.49, 7.4], [10, -25.49, 8.1]], [0, 0, 1], { ...of('boards', 0xb0a69f), whole: true }); m.flat(f, [[22.6, -25.57, LAWN - 0.7], [22.6, -25.49, LAWN - 0.7], [22.6, -25.49, 7.4], [22.6, -25.57, 7.4]], [1, 0, 0], of('boards', 0xb0a69f));
  if (fine) { m.box(g, -12.6, -12.44, -H, -H + 0.14, 8.3, 8.44, of('boards', 0xc49a6b), { under: true, back: true }); m.box(g, -8.8, -8.64, 25.5, 25.64, 8.55, 8.72, of('boards', 0xc49a6b), { under: true, back: true }); }
  // the driftwood pergola, the gate and the pale fence
  for (const [u, o] of [[25.1, -8.9], [27.0, -8.9], [25.1, -10.3], [27.0, -10.3]]) post(m, f, u - 0.08, u + 0.08, o - 0.08, o + 0.08, LAWN, 7.4, 0x8f867c); if (fine) { for (const o of [-8.9, -10.3]) post(m, f, 24.6, 27.5, o - 0.07, o + 0.07, 7.36, 7.5, 0x857c72, 'u'); for (let i = 0; i < 5; i++) post(m, f, 24.95 + i * 0.5, 25.05 + i * 0.5, -10.7, -8.5, 7.5, 7.58, 0x91887e, 'o'); }
  barGate(m, f, 24.03, 26.17, -27.5, LAWN - 0.25, { high: 1.15, rope: false, hexes: [0xd8c49a, 0xcdb78c, 0xe0cfa8, 0xc2ab80], posts: [false, false] }); for (const u of [23.9, 26.3]) post(m, f, u - 0.1, u + 0.1, -27.6, -27.4, LAWN - 0.8, 7.05 - (u > 25 ? 0.1 : 0), 0x7d766d); paleFence(m, f, [33.3, -19.0], [36.5, -24.5], LAWN - 0.5, 0.95, 42, 3);
  // the hearth out on the lawn, and the stone box of plants beside the steps
  laidStack(m, f, { u0: -5.97, u1: -3.71, o0: -13.0, o1: -11.8, y0: 5.6, y1: 8.6 }, { worn: { ...STONE, size: [0.34, 0.22] } }, { look: of('concrete', 0xb9ac97), high: 0.3, hip: 0.5, over: 0.02 }, [], POT, 131); laidStack(m, f, { u0: -5.42, u1: -4.37, o0: -12.85, o1: -11.95, y0: 8.6, y1: 9.76 }, { worn: { ...STONE, size: [0.34, 0.22] } }, { look: of('concrete', 0xb9ac97), high: 0.1, over: 0.05 }, [[-4.9, -12.4, 'red']], POT, 133);
  m.box(f, -5.4, -4.3, -11.8, -11.74, 6.15, 7.1, of('render', 0x1d1a18)); for (const [a, b, o, w, s] of [[-2.0, 1.1, -7.0, f.back(0, 0), -1]]) laidWall(m, w, { u0: -b, u1: -a, o: -o, y0: 5.7, top: [[-b, 7.0], [-a, 7.0]] }, PLAIN, s, 135); laidFlank(m, f, 1.1, 1, { o0: -7.0, o1: -5.4, y0: 5.7, top: 7.0 }, PLAIN, 137); laidFlank(m, f, -2.0, -1, { o0: -7.0, o1: -5.4, y0: 5.7, top: 7.0 }, PLAIN, 138); m.box(f, -1.95, 1.05, -6.95, -5.4, 6.8, 6.96, of('concrete', 0x5b4a38), { back: true });
}

const FACE = 1, BIG = [0x8a8178, 0x9a8f84, 0x776f67].map((h) => hexes([h])[0]), EARTH = of('concrete', 0x4f4335);
// The round floor of pale stone by the fence, two deep blue seats and a low table on it (P1224). The blue heap lying beside it there is left out: what it is can't be made out.
function terraceRound(m, f) {
  const [x, , z] = f.at(-2.36, 11.74, 0); m.mesh.lathe({ x, z, sides: m.level > 2 ? 40 : 14, rings: [[2.05, UPPER - 0.3], [2.05, UPPER + 0.14], [2.02, UPPER + 0.16], [0.01, UPPER + 0.16]], ...of('concrete', 0xcfc8ba) }); if (m.level < 1) return;
  for (const t of [0, 0.53]) gardenSofa(m, f, [[-3.4 + 1.65 * t, 11.5 - 1.4 * t], [-3.4 + 1.65 * (t + 0.47), 11.5 - 1.4 * (t + 0.47)]], UPPER + 0.16, { deep: 0.85, seat: 0.4, high: 0.85, n: [1], base: of('boards', 0x3c4046), cloth: of('render', 0x335a80) }); m.box(f, -3.75, -3.15, 11.95, 12.55, UPPER + 0.4, UPPER + 0.46, of('boards', 0xbfb5a4), { under: true, back: true }); for (const u of [-3.7, -3.24]) for (const o of [12.0, 12.46]) m.box(f, u, u + 0.05, o, o + 0.05, UPPER + 0.14, UPPER + 0.41, of('boards', 0x8f867a), { back: true });
}

// The bank of sea-worn stones between the two lawns, the board fence round them, and what stands about.
function grounds(m) {
  const f = where(), fine = m.level > 1, near = m.level > 2;
  const top = (u0, u1, o0, o1, y) => m.box(f, u0, u1, o0, o1, 5.2, y, EARTH, { back: true }); top(8.7, 10.5, 0.62, 3.0, 7.28); top(8.7, 10.6, 3.0, 11.5, 6.86);
  for (const [i, line] of [[[8.45, 0.65, 6.15, 7.45], [8.45, 3.1, 6.15, 7.45]], [[8.45, 3.1, 6.15, 7.0], [8.45, 11.7, 6.15, 7.0], [10.75, 11.7, 5.45, 7.0], [10.7, 3.1, 5.45, 7.0]], [[10.7, 3.1, 5.45, 7.4], [10.6, 0.65, 5.45, 7.45]]].entries()) cobbledBank(m, f, line, { side: FACE, seed: 17 + i * 5, course: 0.19 });
  if (fine) for (const [o, h, k] of [[0.95, 0.46, 1], [2.95, 0.5, 2]]) boulder(m, f, 8.6, o, 7.3, [0.45, 0.42, h], 0, 80 + k, { tones: BIG, square: 0.8, rough: 0.04, cut: 4 });
  fallingFence(m, f, [[-11.5, -2.7, 5.9, 7.45], [-10.2, 3.6, 5.8, 7.3], [-7.4, 10, 5.7, 7.2], [-6.1, 13.3, 5.5, 7.1], [-3.9, 15.2, 5.4, 7.1], [-0.8, 16.6, 5.3, 7.05], [3.9, 16.6, 5.3, 7.0], [5.2, 15.0, 5.3, 7.0], [6.6, 14.0, 5.3, 6.97], [9.6, 13.6, 5.0, 6.9], [11.4, 13.7, 4.8, 5.85], [15, 14.7, 4.6, 5.7], [18.2, 14.8, 4.6, 5.72], [21, 14.6, 4.6, 5.8], [25, 14.2, 4.7, 5.95], [29.2, 13.5, 4.8, 6.15], [32.4, 11.9, 4.9, 6.2], [35, 10.1, 5.0, 6.22], [39.3, 7.1, 5.1, 6.25], [43.5, 3.9, 5.2, 6.3]], 19, { look: of('boards', 0x91867d), tones: [0x9a8f85, 0x8a7f76, 0xa69a8f, 0x7c726a] });
  cobbledBank(m, f, [[24, -16, 5.1, 6.3], [28.5, -16.5, 5.1, 6.3], [35, -14, 5.1, 6.3], [40, -12, 5.1, 6.3]], { side: -FACE, seed: 23, crown: 0.24, course: 0.2, base: [0.3, 0.6], tones: hexes([0xb7a68e, 0xa99880, 0xc4b49d, 0x9b8c77]), far: of('rubble', 0xa4947c) });
  thriftHeads(m, f, Array.from({ length: 52 }, (_, i) => { const a = chance(i * 3.7), b = chance(i * 5.3 + 2), o = 1 + 10.4 * ((i + b) / 52); return [8.95 + 1.45 * a, o, o < 3 ? 7.3 : 6.88, 0.16 + 0.14 * b]; }));
  if (fine) for (const [i, [u, o, l]] of [[40.9, 2.4, 0.7], [41.6, 2.6, 0.6], [42.3, 2.5, 0.75], [43.1, 2.2, 0.6], [43.8, 1.8, 0.7]].entries()) boulder(m, f, u, o, 5.62, [l, 0.4, 0.34], 0.1 * i, 60 + i * 3, { tones: BIG, square: 0.5, cut: 6 }); // the bed under the tree at the west end
  bigFlags(m, f, 29.5, 33.5, N, 3.3, 5.56, STEPS, { size: 0.7, seed: 3 }); bigFlags(m, f, 21.6, 23.2, N, 4.0, 5.56, STEPS, { size: 0.7, seed: 5 }); bigFlags(m, f, 11.0, 14.6, N, 1.9, 5.56, STEPS, { size: 0.7, seed: 6 });
  const rim = [[-10.2, 3.6], [-7.4, 10], [-6.1, 13.3], [-3.9, 15.2], [-0.8, 16.6], [3.9, 16.6], [5.2, 15], [6.6, 14], [8.4, 13.7]]; // the east lawn was made up level, over what the survey saw
  mownLawn(m, f, [-10.1, 8.35], (u) => (u < -4.1 ? Math.max(0.3, -3.3 * (u + 9.4)) : u < 2.3 ? 3.7 : 4.15), (u) => { const i = Math.max(1, rim.findIndex((p) => p[0] >= u)), [a, b] = [rim[i - 1], rim[i]]; return b[1] + ((a[1] - b[1]) * (b[0] - u)) / (b[0] - a[0]) - 0.18; }, UPPER - 0.05, { seed: 4, grass: 260, under: [0x6a7b38, 0x758641, 0x617233], leaves: [0x6e8038, 0x788a3f, 0x627432, 0x829248] });
  archSeat(m, f, 30.9, 8.6, LAWN, { r: 3.3, from: 1.25, to: 1.9 }); terraceRound(m, f); if (m.level > 0.5) { m.box(f, 41.2, 42.9, 4.75, 5.25, 5.75, 5.9, LINTEL, { under: true, back: true }); for (const u of [41.45, 42.65]) m.box(f, u - 0.18, u + 0.18, 4.8, 5.2, 5.2, 5.76, LINTEL, { back: true }); }
  (m.level > 2 ? grow : growTall)(m, 'blockhouse', true); if (!fine) return;
  for (const [u, o, t] of [[31.5, 2.3, 0.5], [32.9, 2.2, -0.4]]) basketTub(m, f, u, o, 5.57, t, WOVEN); cushionBox(m, f, 29.5, 30.5, 1.1, 1.75, 5.57, { look: of('boards', 0x4d3d33), lid: of('boards', 0x57463b) }); for (const [u, o, t] of [[22.1, 2.0, -1.2], [22.9, 3.1, 2.6]]) tubChair(m, f, u, o, 5.57, t); slatTable(m, f, 22.9, 2.3, 5.57, { long: 0.7, wide: 0.7 }); tubChair(m, f, 31.9, 1.6, 8.32, 0.3); tubChair(m, f, 30.3, 1.5, 8.32, -0.4);
}

export const BLOCKHOUSE_COTTAGES = { 232643513: built(...[house, terrace, front, wing, platform, yard, grounds].map((part) => (m, ...more) => part(uncutWalls(m), ...more))) };

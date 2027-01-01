// Above the lane behind Great Par, Bryher: the white house with two dormers and its boarded east end (OpenStreetMap 232403697) with its garden, the long open shed on the lane (232403751) and the store behind it (232403750), the brown hut on the lawn (1025182545), and the stone hut under red tiles next along the lane (1025182544).
// Read from P11 and P9 (2018, from the air, from the south), P177 (from over the water to the east), P94 (from the air, from the west) and P919 (2011, from the beach), all solved together on the laser survey's roofs. A pixel is 12 to 15 cm at best here.
// M: the house's front to the sun. S: the shed's gable on the lane. T: the hut's gable on the lane. H: the brown hut. Heights are metres over mean sea.
// The photos show: every roof, the dormers, the porch, the front's windows, the row of lights and the panels on the east part, both gables on the lane with their windows, the shed's open east side, the play tower, the row of white stones. Judged, as nothing shows them clearly: how any window is divided, what is in the small middle gablet, the whole north side of the house, the east gable's boards (only pale strips on grey-green can be told), the shed's posts, both huts' hidden sides, the store's door.
import { Frame } from '../parts.js';
import { lichen, pantiles } from '../recipes.js';
import { built, edged, gloss, hexes, of, outward } from '../kit/basics.js';
import { greatBoulder } from '../kit/ground.js';
import { leafMound } from '../kit/planting.js';
import { playTower, timberSwing } from '../kit/play.js';
import { gabledPorch } from '../kit/porches.js';
import { bulkBag } from '../kit/quayside.js';
import { slatedDormer, solarPanels } from '../kit/roofs.js';
import { FAWN_RUBBLE, boardedBarn, gabledBlock, hungSlates, jambStones, leanBlock, pentBlock, uprightBoards } from '../kit/walls.js';
import { casement } from '../kit/windows.js';

const M = new Frame(-2136.64, -4771.1, 0.9793, -0.2023), S = new Frame(-2103.61, -4761.43, 0.9179, -0.3969), T = new Frame(-2088.53, -4771.45, 0.9042, -0.4272), H = new Frame(-2114.9, -4784.9, 0.9349, -0.355);
const WHITE = gloss(0xeff0ec), BLACK = gloss(0x25272a, 'black'), PINK = of('render', 0xe6d3c2), LIME = of('render', 0xeeede8), CREST = of('concrete', 0x8d9490), GREY = gloss(0x858d8f, 'grey'), BROWN = gloss(0x4b3a30, 'brown');
const some = (m, list) => (m.level > 0.5 ? list : []);
const SLATE = { slate: [0x8f9a97, 0x87928f, 0x97a29e, 0x8b9592], growth: [0xa4aa9f, 0x9aa196] }, PLUM = { slate: [0x7b7b83, 0x73737b, 0x84848b, 0x787880], growth: [0x8b8a82, 0x938f86] }, COVER = of('slate', 0x8d9794), DARK = of('slate', 0x7a7a82);
const slates = (kind, seed, all = 0.05) => ({ ...kind, wide: 0.28, gauge: 0.21, vary: 0.08, grown: lichen({ ridge: 0.15, all, seed }) });
const win = (u0, u1, y0, y1, split = [0.5], more = {}) => casement(u0, u1, y0, y1, { split }, { paint: WHITE, frame: 0.07, deep: 0.08, ...more });
const door = (u0, u1, y0, y1, paint = BROWN, leaf = 'boards') => ({ u0, u1, y0, y1, style: 'door', leaf, paint, frame: paint, sill: false, step: false, straps: false, deep: 0.08 });
const ROW = [8.86, 8.82, 8.78, 8.72, 8.65, 8.58, 8.51, 8.48, 8.46, 8.44, 8.41, 8.37, 8.31, 8.24, 8.19, 8.15, 8.12]; // the ground under the row of stones, as the game draws it

// --- the house ------------------------------------------------------------------------------------------------------------------------------
const J = 11.02, END = 15.24, OM = -2.83, FOOT = 9.1, BACK = -5.8, UP = [1.45, 8.65];
function house(m) {
  const fine = m.level > 1, ledge = of('concrete', 0xcfc8bb), up = win(-3.2, -2.1, 13.05, 14.15, [0.5]);
  gabledBlock(m, M, { u0: 0, u1: J, ridge: [OM, 15.92], front: { o: 0, eave: [0.26, 13.78] }, back: { o: BACK, eave: [-6.02, 13.72] }, foot: FOOT, gaps: [[UP[0] - 0.76, UP[0] + 0.76], [5.05, 5.91], [UP[1] - 0.76, UP[1] + 0.76]], cover: COVER, slates: { ...slates(SLATE, 3), back: { ...PLUM } }, crest: CREST, over: [0.08, 0.02], barge: { look: WHITE, high: 0.2 }, spout: GREY, seed: 3, walls: {
    front: { look: PINK, sill: 12.95, holes: some(m, [win(1.1, 2.35, 10.5, 11.7, [0.5], { ledge }), win(8.25, 9.5, 10.5, 11.7, [0.5], { ledge })]) }, left: { look: PINK, holes: some(m, [up]) }, right: { look: LIME },
    back: { look: PINK, holes: some(m, [win(1.0, 1.9, 10.7, 11.7, [], { ledge })]) } } });
  // the head of the west gable, hung with slates
  const { g, s } = outward(M, 0, -1), y = (o) => 15.8 - 0.693 * Math.abs(o - OM), at = [[BACK, y(BACK)], [OM, y(OM)], [0, y(0)]].map(([o, v]) => [s * o, v]).sort((p, q) => p[0] - q[0]), face = g;
  hungSlates(m, face, { u0: at[0][0], u1: at[2][0], y0: 13.4, y1: 15.8, under: at, holes: m.level > 0.5 ? [{ ...up, u0: Math.min(s * up.u0, s * up.u1), u1: Math.max(s * up.u0, s * up.u1), y0: 13.41, style: null, deep: 0 }] : [], hung: of('slate', 0x7f8085), size: [0.2, 0.13], tones: [[0x7f8085, 0.4], [0x777880, 0.3], [0x88898d, 0.3]].map(([c, n]) => [of('slate', c).color, n]), seed: 5 });
  for (const mid of UP) slatedDormer(m, M, { mid, half: 0.8, face: 0.005, back: -1.5, foot: 12.95, eave: 14.14, top: 14.84, win: { half: 0.5, y0: 13.1, y1: 14.26, more: { style: { split: [0.5] }, make: 'casement', frame: 0.07, ajar: false } }, clad: PINK, cheeks: of('slate', 0x7c8585), slates: slates(SLATE, 5 + mid), board: WHITE, ridge: CREST, lip: 0.16, over: 0.16, seed: 5 + mid });
  slatedDormer(m, M, { mid: 5.48, half: 0.42, face: 0.005, back: -0.85, foot: 12.95, eave: 14.04, top: 14.43, win: { half: 0.2, y0: 13.2, y1: 13.95, more: { style: { split: [] }, make: 'casement', frame: 0.06, ajar: false } }, clad: WHITE, slates: slates(SLATE, 15), board: WHITE, ridge: CREST, lip: 0.1, over: 0.1, seed: 15 });
  const { u0: o0, u1: o1, ...rest } = win(0.65, 1.35, 10.5, 11.2, []), pane = { o0, o1, ...rest };
  gabledPorch(m, M, { u: 5.3, half: 1.17, out: 1.98, peak: 12.68, eave: 11.46, look: PINK, cover: of('slate', 0x6f7678), tiles: CREST, front: some(m, [door(4.86, 5.74, 9.56, 11.5, BROWN, 'half')]), side: some(m, [pane]), other: some(m, [pane]), foot: FOOT, board: WHITE });
  if (m.level < 3) { const k = 0.05, o = -6.02; for (const [a, b, d, e, y] of [[-0.08, J, 0, o, 13.72], [J, END + 0.12, -0.13, -5.62, 13.86]]) m.flat(M, [[a, OM, 15.92 + d + k], [b, OM, 15.92 + d + k], [b, e, y + k], [a, e, y + k]], [0, -0.69, 1], { ...DARK, whole: true }); } // the back of the roof is darker (P94)
  // the low slope at the back runs on from the roof
  leanBlock(m, M, { u0: 2.5, u1: 9.7, o0: BACK, o1: -7.5, top: [-5.3, 14.27], foot: [-7.72, 12.66], base: FOOT, slates: PLUM, grown: lichen({ ridge: 0, all: 0.05, seed: 8 }), spout: GREY, over: [0.06, 0.06], seed: 8, walls: { left: { look: PINK, holes: some(m, [win(-7.0, -6.3, 10.7, 11.7, [])]) }, right: { look: PINK }, long: { look: PINK, holes: some(m, [win(3.3, 4.3, 10.7, 11.7), door(5.6, 6.5, 9.6, 11.6, BROWN, 'half'), win(7.7, 8.9, 10.7, 11.7)]) } } });
  if (fine) for (const u of [0.14, J - 0.16]) m.pipe(M, u, 0.02, 9.5, 13.55, GREY);
}
// The east part: set back a little, white, a row of lights right under its eave, its gable boarded in grey-green with pale strips, panels over its whole front slope
const TEAL = { tones: [0xb3c3c3, 0xaabbbb, 0xbccaca, 0xafbfc0], look: of('boards', 0xb3c3c3), wide: 0.17 }, STRIP = gloss(0xd9dedb, 'pale');
function eastEnd(m) {
  const a = J, b = END, f0 = -0.73, back = -5.4, slope = 0.69, y = (o) => 15.79 - slope * Math.abs(o + 2.82);
  gabledBlock(m, M, { u0: a, u1: b, ridge: [-2.82, 15.79], front: { o: f0, eave: [-0.47, y(-0.47)] }, back: { o: back, eave: [-5.62, y(-5.62)] }, foot: FOOT, cover: COVER, slates: { ...slates(SLATE, 23), back: { ...PLUM } }, crest: CREST, over: [0, 0.12], barge: { look: WHITE, high: 0.17 }, fascia: GREY, spout: GREY, seed: 23, walls: {
    front: { look: LIME, holes: some(m, [win(11.75, 14.85, 13.06, 13.78, [0.2, 0.4, 0.6, 0.8], { sill: false }), win(11.8, 12.35, 10.45, 11.15, []), win(13.1, 14.15, 10.4, 11.35)]) }, back: { look: LIME, holes: some(m, [win(12.4, 13.6, 10.6, 11.7)]) }, right: { look: TEAL.look, boards: TEAL, holes: some(m, [win(-4.35, -3.3, 10.6, 11.7), win(-2.35, -1.3, 10.6, 11.7), win(-3.35, -2.3, 13.2, 14.3)]) } } });
  if (m.level > 1) { const { g, s } = outward(M, b, 1); for (const o of [-5.3, -4.6, -3.0, -2.65, -1.05, -0.83]) { const u = s * o; m.box(g, u - 0.06, u + 0.06, 0.01, 0.045, 9.5, Math.min(o === -3.0 || o === -2.65 ? 13.15 : 99, y(o) - 0.12), STRIP); } m.box(g, Math.min(s * f0, s * back), Math.max(s * f0, s * back), 0.01, 0.05, 12.35, 12.47, STRIP); }
  const P = (t) => [-2.82 + 2.2 * t, 15.79 - slope * 2.2 * t]; const navy = of('render', 0x232d42), rim = of('render', 0xc3cbce); // panels in two rows of six, with pale bars between them that tell from the air
  if (m.level < 1) solarPanels(m, M, { u0: 11.5, u1: 15.1, top: P(0.07), foot: P(0.97), across: 1, down: 1, cells: navy, frame: rim }); else for (let i = 0; i < 6; i++) for (const [p, q] of [[0.07, 0.49], [0.55, 0.97]]) solarPanels(m, M, { u0: 11.52 + i * 0.61, u1: 11.98 + i * 0.61, top: P(p), foot: P(q), across: 1, down: 1, cells: navy, frame: rim });
}
// Before the house: a low rendered block at its west corner, the copper shrub beside it, white stones set along the edge of the lawn, and the children's tower and swing
const STONES = [0xc9c5ba, 0xbbb6aa, 0xd3cfc4, 0xafaa9e], COPPER = [0x6d4234, 0x7a4e3a, 0x5c382e, 0x845c44].map((c) => of('render', c));
function garden(m) {
  const fine = m.level > 1, box = edged(0.02); if (m.level > 0.5) { box(m, M, -2.9, -1.5, 0.1, 0.95, 9.0, 10.55, of('render', 0xdcbfa8)); box(m, M, -2.98, -1.42, 0.02, 1.03, 10.55, 10.63, of('concrete', 0xc9c2b4)); }
  for (const [u, o, r, h, k] of [[-1.5, -3.3, 1.0, 3.0, 1], [-2.0, -4.9, 1.2, 3.3, 2], [-2.3, -6.7, 1.15, 2.5, 3]]) { const [x, , z] = M.at(u, o, 0); leafMound(m, [x, z, 9.5], r, h, { looks: COPPER, afar: COPPER, many: 900, size: 0.075, inside: of('render', 0x4a3028), loose: 1.3, seed: 40 + k }); }
  if (m.level < 1) return; const n = ROW.length; for (let i = 0; i < n; i++) { const t = i / (n - 1), r = (k) => { const v = Math.sin(i * 12.9 + k * 78.2) * 43758.5; return v - Math.floor(v); }, u = 1.5 + 14.2 * t + (r(1) - 0.5) * 0.35, o = 7.5 + 2.5 * t + (r(2) - 0.5) * 0.25, size = [0.45 + 0.4 * r(3), 0.35 + 0.2 * r(4), 0.28 + 0.16 * r(5)]; if (fine) greatBoulder(m, M, u, o, ROW[i] - 0.03, size, { turn: r(6) * 3, seed: i + 1, tones: STONES, square: 0.5, lichen: 0.08, fine: m.level > 2 ? 0.05 : 0.15 }); else m.box(M, u - size[0] / 2, u + size[0] / 2, o - 0.2, o + 0.2, ROW[i] - 0.05, ROW[i] + size[2] - 0.05, of('concrete', 0xc4c0b4), { back: true }); }
  playTower(m, M, 20.3, 3.7, 8.74, { wide: 1.35, deck: 1.35, eave: 2.6, peak: 3.1, ladder: 3, slide: 0, tones: [0xb9b3a4, 0xaca697, 0xc4beb0], chute: gloss(0x1f9a6c, 'green', 90) }); timberSwing(m, M, 23.0, 3.7, 8.69, { long: 2.9, high: 2.1, seats: [-0.6, 0.65] });
}

// --- the long open shed on the lane, and the store behind it --------------------------------------------------------------------------------
const WORN = [0xa6a7a6, 0x9b9c9c, 0xb0b0ae, 0x939595], SHEETS = { sheet: of('sheet', 0xa6aaac), lengths: [0.5], waves: { hollow: 0.4, pitch: 0.15 } };
function shed(m) {
  const g = S.across(3.54, 0, 1), L = 13.28, e = 3.6, post = of('render', 0x736e66), look = of('boards', 0xa2a3a2), low = 7.0, yw = 10.3;
  boardedBarn(m, g, { u0: 0, u1: L, ridge: [0, 11.84], front: { o: e, eave: [e + 0.16, 10.24] }, back: { o: -3.54, eave: [-3.7, 10.2] }, foot: low, cover: SHEETS, tones: WORN, look, verge: of('boards', 0xa5a7a6), cap: of('concrete', 0xc9ccca), fascia: of('boards', 0x9a9c9b), over: 0.12, seed: 31, walls: { front: { open: true }, left: { holes: some(m, [win(0.76, 1.31, 9.2, 10.25, [0.5], { paint: gloss(0x565d60, 'grey') })]) } } });
  uprightBoards(m, g, { u0: 0, u1: 0.35, o: e, y0: low, top: [[0, yw], [0.35, yw]], tones: WORN, look, wide: 0.17, seed: 3 }); uprightBoards(m, g, { u0: L - 0.35, u1: L, o: e, y0: low, top: [[L - 0.35, yw], [L, yw]], tones: WORN, look, wide: 0.17, seed: 4 });
  for (const u of [2.9, 5.45, 8.0, 10.55]) m.box(g, u - 0.09, u + 0.09, e - 0.16, e + 0.02, low, yw, { ...post, whole: true }, { back: true }); m.box(g, 0, L, e - 0.14, e + 0.02, yw - 0.22, yw, post, { back: true, under: true });
  if (m.level > 1) bulkBag(m, S, 6.55, 0.6, 7.05, { size: 0.7, high: 0.85, turn: 0.3, seed: 2 }); // the white thing at the corner of its gable
}
function store(m) {
  const holes = some(m, [door(7.2, 7.95, 8.55, 10.25, of('boards', 0x45413c)), win(5.65, 6.35, 9.5, 10.15, [], { paint: of('boards', 0x6c6861) })]), W = { look: of('render', 0xbdb5a8) };
  boardedBarn(m, S, { u0: 3.05, u1: 9.1, ridge: [-19.6, 11.85], front: { o: -16.85, eave: [-16.65, 10.49] }, back: { o: -22.3, eave: [-22.5, 10.5] }, foot: 8.0, cover: { sheet: of('sheet', 0x928c8e), lengths: [0.5], waves: { hollow: 0.45, pitch: 0.15 } }, verge: of('concrete', 0xb5aeab), cap: of('concrete', 0xb3abaa), fascia: of('concrete', 0x8e8785), over: 0.1, seed: 37, walls: { front: { ...W, holes }, back: W, left: W, right: W } });
}

// --- the brown hut, and the stone one under red tiles ---------------------------------------------------------------------------------------
const UMBER = { tones: [0x4f3f36, 0x46372f, 0x58473d, 0x4b3b32], look: of('boards', 0x4d3e35), wide: 0.14 };
function hut(m) {
  const W = (holes = []) => ({ look: UMBER.look, boards: UMBER, holes: some(m, holes) });
  pentBlock(m, H, { u0: -1.55, u1: 1.55, high: [1.35, 12.2], low: [-1.35, 12.02], foot: 9.5, over: [0.12, 0.12, 0.2, 0.12], cover: of('sheet', 0xaeb2b4), verge: of('boards', 0x9b9d9c), deep: 0.13, lay: null, walls: { front: W([win(-1.15, -0.5, 10.95, 11.6, []), door(0.2, 1.0, 9.95, 11.85, of('boards', 0x5d4c41))]), back: W(), left: W(), right: W() } });
}
const TAN = { ...FAWN_RUBBLE, size: [0.3, 0.16], big: 0.15, joint: 0.024, cell: 0.08, pale: 0.16, grow: 0.004, far: of('rubble', 0xa6968a), tones: hexes([0xab9b8d, 0x9d8d80, 0xb7a89a, 0x90837a, 0xa79580, 0xa09a92]), mortar: of('concrete', 0xaa9f92) }, SHUT = gloss(0xa3b9b9, 'blue');
function redHut(m) {
  const g = T.across(2.43, 0, 1), L = 8.68, hole = [win(-0.34, 0.28, 9.66, 10.6, [0.5], { paint: SHUT, ledge: of('concrete', 0xe6e3da) })], stone = (list, more = []) => ({ worn: TAN, block: of('concrete', 0xbcb2a5), holes: some(m, list), blocks: [...jambStones(list, { over: 0 }), ...more] });
  const lay = (mm, f, { u0, u1, top, foot, seed }) => pantiles(mm, f, { u0, u1, top, foot, clay: [0x86584b, 0x7d5044, 0x8f6152, 0x764b40], growth: [0xa98d7a, 0x9b8270, 0xb39c8a], grown: lichen({ ridge: 0.2, all: 0.16, long: L, seed }), under: 0x4a2419, seed });
  const corner = (o, way) => Array.from({ length: 7 }, (_, i) => { const l = i % 2 ? 0.48 : 0.28, a = way > 0 ? o - l : o, y0 = 7.45 + i * 0.42; return [a, a + l, y0 + 0.01, y0 + 0.41]; }), side = [win(2.0, 2.7, 8.7, 9.6, [0.5], { paint: SHUT })];
  gabledBlock(m, g, { u0: 0, u1: L, ridge: [0, 12.01], front: { o: 2.41, eave: [2.55, 10.49] }, back: { o: -2.43, eave: [-2.57, 10.49] }, foot: 7.0, cover: of('pantile', 0x8a6051), lay, over: [0.07, 0.07], barge: { look: of('concrete', 0xcfc6b8), high: 0.07 }, crest: of('pantile', 0xb98f7a), spout: null, seed: 61, walls: { left: stone(hole, [...corner(-2.43, -1), ...corner(2.41, 1)]), front: stone(side), back: stone([]), right: stone([]) } });
  if (m.level > 1) for (const [u, r] of [[1.3, 0.2], [1.95, 0.24], [2.35, 0.16]]) { const [x, , z] = T.at(u, 0.35, 0); m.mesh.lathe({ x, z, sides: 12, rings: [0, 0.35, 0.7, 0.9, 1].map((t) => [r * Math.sqrt(Math.max(0.0004, 1 - (2 * t - 1) ** 2)), 7.15 + 2 * r * t]), ...of('render', 0xe9e5dc) }); } // white buoys at its foot
}

export const BRYHER_DORMER_HOUSE = { 232403697: built(house, eastEnd, garden), 232403751: built(shed), 232403750: built(store), 1025182545: built(hut), 1025182544: built(redHut) };

// The stone house with red tiles and two white dormers above the vineyard, Higher Town, St Martin's (OpenStreetMap 233644539), read from P1078 over the fields from the south-east, solved together with the laser survey: its front, the porch, both dormers and the east gable.
// Judged, as no photograph shows it: the wall below the hedge; what is in the porch's front opening, a dark grey pane or boards; the back with the flat-roofed strip along it, which only the survey shows, and its windows; the west gable, bare like the east one.
// H runs along the front from its west corner, o out to the south; heights are metres over mean sea.
import { casement } from '../kit/windows.js';
import { rolltiles } from '../kit.js';
import { Frame } from '../parts.js';
import { built, gloss, hexes, of } from '../kit/basics.js';
import { capTiles, slatedDormer } from '../kit/roofs.js';
import { OLD_RUBBLE, flatBlock, gabledBlock, gabledCross } from '../kit/walls.js';

const H = new Frame(3232.1, -5543.75, 0.99922, -0.0395), L = 10.2, FOOT = 15.9, FLOOR = 17.35, RIDGE = [-3.1, 22.65], EAVE = [0.38, 19.84], REAR = [-7.1, 19.33];
const roof = (o) => RIDGE[1] - ((RIDGE[1] - EAVE[1]) * (o - RIDGE[0])) / (EAVE[0] - RIDGE[0]);
const STONE = { stone: { ...OLD_RUBBLE, tones: hexes([0xaca596, 0xa09a8d, 0xb8b1a2, 0x969186, 0xa89f8e, 0xbfb9ac, 0x908b83, 0xb0a695]), look: of('coursed', 0xafa695), mortar: of('concrete', 0xa49b8a), high: [0.14, 0.34], long: [0.2, 0.6] } };
const TILES = { tones: hexes([0x845045, 0x7b493f, 0x8b5747, 0x74443b, 0x865248, 0x916050, 0x7f4e43]), far: of('pantile', 0x86503f) }, WHITE = gloss(0xeeefec), CEMENT = of('concrete', 0xd6d2c8), CLAY = of('render', 0x9a5f4c), SILL = of('concrete', 0xc9c5ba), GREY = gloss(0x55585a, 'grey', 120);
const lay = (m, f, { u0, u1, top, foot, seed }) => rolltiles(m, f, { u0, u1, mid: top[0], ridge: top[1], o: foot[0], y: foot[1], wide: 0.24, rolls: 1, high: 0.045, courses: Math.round(Math.hypot(foot[0] - top[0], foot[1] - top[1]) / 0.33), ...TILES, lichen: { color: hexes([0xb9a184])[0], much: 0.12, size: 0.9 }, seed });
const pair = (u0, u1, y0, y1) => casement(u0, u1, y0, y1, { split: [0.5] }, { paint: WHITE, deep: 0.16 });

function house(m) {
  gabledBlock(m, H, { u0: 0, u1: L, ridge: RIDGE, front: { o: 0, eave: EAVE }, back: { o: -6.9, eave: REAR }, foot: FOOT, over: [0.09, 0.12], cover: TILES.far, lay, barge: { look: CEMENT, high: 0.09 }, spout: WHITE, seed: 5, walls: {
    front: { ...STONE, holes: [pair(1.48, 2.71, 18.22, 19.33), pair(7.61, 8.89, 18.2, 19.27)] }, back: STONE, left: STONE, right: STONE } });
  capTiles(m, H, [-0.08, RIDGE[0], RIDGE[1] + 0.03], [L + 0.1, RIDGE[0], RIDGE[1] + 0.03], { r: 0.1, tones: [0x9a5f4c, 0xa56c58, 0x8e5544], much: 0, seed: 3 });
  if (m.level > 1) for (const [a, b] of [[1.38, 2.81], [7.51, 8.99]]) m.box(H, a, b, -0.02, 0.07, 18.1, 18.2, SILL, { under: true });
  // a small pale pot at the east end of the ridge, bedded in cement that runs down over the tiles
  const [x, , z] = H.at(L - 0.3, RIDGE[0], 0); m.mesh.lathe({ x, z, sides: m.level > 2 ? 14 : 6, rings: [[0.17, 22.5], [0.14, 22.82], [0.1, 22.85], [0.1, 23.02], [0.15, 23.04], [0.12, 23.12], [0.01, 23.15]], ...CEMENT });
  if (m.level > 1) m.flat(H, [[L - 0.85, -2.98, roof(-2.98) + 0.06], [L - 0.05, -2.98, roof(-2.98) + 0.06], [L - 0.05, -2.68, roof(-2.68) + 0.065], [L - 0.75, -2.72, roof(-2.72) + 0.065]], [0, 0.62, 0.78], CEMENT);
}

// The dormers: white boards, a steep little roof of the same tiles, and a white skirt that spreads over the tiles at the foot
function dormers(m) {
  const face = -0.55, eave = 21.36, top = 22.02; for (const [mid, half] of [[2.42, 0.56], [8.5, 0.6]]) {
    slatedDormer(m, H, { mid, half, face, back: -2.3, foot: 20.3, eave, top, win: { half: 0.36, y0: 20.62, y1: 21.42, more: { ...casement(0, 1, 0, 1, { split: [0.5] }, { paint: WHITE, deep: 0.06 }), u0: mid - 0.36, u1: mid + 0.36, y0: 20.62, y1: 21.42 } }, clad: of('boards', 0xe9eae6), cheeks: of('slate', 0x585654), slates: {}, board: WHITE, ridge: CLAY, lip: 0.1, over: 0.09, seed: mid,
      lay: (g, { u0, u1, foot, y, top: t, seed }) => { m.flat(g, [[u0, 0, t], [u1, 0, t], [u1, foot, y], [u0, foot, y]], [0, t - y, foot], TILES.far); if (m.level > 2) rolltiles(m, g, { u0, u1, mid: 0, ridge: t, o: foot, y, wide: 0.24, rolls: 1, high: 0.04, courses: 3, ...TILES, seed }); } });
    const a = half + 0.02, b = half + 0.24, p = face + 0.03, q = face + 0.4, up = (o) => roof(o) + 0.11; m.flat(H, [[mid - a, p, 20.62], [mid + a, p, 20.62], [mid + b, q, up(q)], [mid - b, q, up(q)]], [0, 0.7, 0.7], WHITE);
    for (const s of [-1, 1]) m.flat(H, [[mid + s * a, p, 20.62], [mid + s * b, q, up(q)], [mid + s * a, p - 0.35, up(p - 0.35)]], [s * 0.5, 0.4, 0.7], WHITE);
  }
}

const P = { mid: 5.3, half: 1.17, out: 1.57, top: 20.55, eave: 19.62 };
function porch(m) {
  const pane = casement(4.86, 5.68, 18.34, 19.36, { split: [] }, { paint: GREY, deep: 0.14 }), door = { u0: 0.42, u1: 1.24, y0: FLOOR, y1: 19.28, style: 'door', kind: 'boards', paint: of('boards', 0x3c3f40), frame: GREY, sill: false, step: false, deep: 0.16 };
  gabledCross(m, H, { way: 1, mid: P.mid, half: P.half, from: -0.62, to: P.out, top: P.top, eave: [P.half + 0.1, P.eave - 0.06], over: 0.03, foot: FOOT, cover: TILES.far, lay, barge: { look: CEMENT, high: 0.06 }, spout: null, seed: 11, walls: { low: STONE, high: { ...STONE, holes: [door] }, end: { ...STONE, holes: [pane] } } });
  m.box(H, 4.78, 5.76, P.out - 0.02, P.out + 0.09, 18.22, 18.33, WHITE, { under: true }); m.box(H, P.mid + P.half, P.mid + P.half + 0.9, 0.2, 1.45, FOOT, FLOOR - 0.06, of('concrete', 0x9c968a), { back: true });
}

// The flat-roofed strip along the back, let into the slope of the hill
function behind(m) {
  const FELT = of('concrete', 0x85878a), wall = { look: of('render', 0xcfcabd) }; flatBlock(m, [[1.95, -5.0], [9.4, -5.0], [9.4, -8.1], [1.95, -8.1]].map(([u, o]) => { const [x, , z] = H.at(u, o, 0); return [x, z]; }), { y0: 17.8, top: 20.75, look: wall.look, sunk: 0.02, roof: FELT, cope: of('concrete', 0xb5b2aa), walls: [{ none: true }, {}, { holes: (s) => [1.0, 3.4, 5.8].map((u) => casement(s.long - u - 0.9, s.long - u, 19.45, 20.35, 'one', { paint: WHITE, deep: 0.1 })) }, {}] });
}

export const RED_DORMER_HOUSE = { 233644539: built(house, dormers, porch, behind) };

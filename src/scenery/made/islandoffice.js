// The Island Office, New Grimsby, Tresco, and the red-roofed house beside it. The office: silver boards over old tawny stone, a strip of blue windows high along each side, a slated lean-to against both. The house: pebble-dash under red pantiles, two three-cornered dormers, and a low stone-ended wing.
// Read from P171, P1585 (both fronts) and P1278 (from above), solved together with the laser survey (photo-tools/house). In each frame u runs along the front from its left end and o out from it to the lane; metres over mean sea.
// Judged, not seen: the office's east side, taken to be its west side again but for the entrance; both backs; the house's gable ends; its fourth window from the right, behind the shrub's twin.
import { Frame } from '../parts.js';
import { lichen, pantiles, slated } from '../recipes.js';
import { built, gloss, hexes, of, outward } from '../kit/basics.js';
import { aerial, dishAt, swanPipe } from '../kit/fittings.js';
import { bargeLine, glazedGablet, outSlope } from '../kit/roofs.js';
import { FAWN_RUBBLE, gabledBlock, laidWall, TAWNY_RUBBLE, tracedWall } from '../kit/walls.js';
import { hungSash, oakLight } from '../kit/windows.js';
import { houseGarden, officeGarden } from './islandofficegarden.js';

export const OFFICE = [-1003.117, -4908.324, 0.97311, 0.23033], HOUSE = [-1024.24, -4899.96, 0.9737, 0.228];
const BLUE = gloss(0x1b5197, 'blue'), BLACK = gloss(0x24262a, 'black'), WHITE = gloss(0xf0f1ee), SILVERED = { boards: { tones: [0x6b696c, 0x656367, 0x716e72, 0x616063, 0x6b696b], look: of('boards', 0x666467), wide: 0.1 } }, TIMBER = of('boards', 0x67625f), LEDGE = of('slate', 0x6c777c), CREAM = of('render', 0xd9bd8a);
const SLATE = { slate: [0x78828b, 0x7f8992, 0x737d86, 0x848e96, 0x7b858d], growth: [0x8f9289, 0x9a9b90, 0x858a84], wide: 0.25, gauge: 0.17, vary: 0.1, grown: lichen({ ridge: 0.15, all: 0.06 }) }, COVER = of('slate', 0x7a848d), RIDGE = of('concrete', 0x9c5b45), DARK = of('render', 0x2c2824);
const STONES = { ...TAWNY_RUBBLE, tones: hexes([0xb9a88e, 0xad9d86, 0xc2b49c, 0xa59780, 0xb5a083, 0xb0a794, 0xc4b79f, 0xa98e6e, 0xa39a8a, 0xbcae94]), mortar: of('concrete', 0x83775f), far: of('rubble', 0xb0a188), size: [0.4, 0.26] };
const WORN = { worn: STONES }, FOOT = 5.1, MID = 5.28, RISE = (9.31 - 7.77) / 3.49, FACE = 0.33, REAR = -15.61;

// --- The office
const light = (u0, u1, y0, y1, split, deep, more) => oakLight(u0, u1, y0, y1, split, { paint: BLUE, frame: 0.075, deep, ...more });
const PROUD = [[3.62, 4.8, 7.7, 7.98, 0xb7a68c], [5.78, 7.15, 7.68, 7.94, 0xa9997f], [2.5, 3.1, 6.85, 7.4, 0xb9aa93], [3.3, 3.85, 6.82, 7.15, 0xaea08a], [5.0, 5.78, 7.0, 7.5, 0xbba992], [7.4, 8.15, 7.3, 7.65, 0xb3a894], [8.15, 8.78, 7.28, 7.62, 0xaa9a80], [4.62, 5.08, 6.8, 7.08, 0xb9a78b], [7.2, 7.75, 7.7, 7.98, 0xb0a188], [3.1, 3.58, 7.67, 7.93, 0xc0ae92], [8.4, 8.8, 7.0, 7.25, 0xb5a78f], [6.85, 7.2, 7.1, 7.5, 0x9f927c]];
const LEFT = [[-1.43, -0.5, 6.25, 6.67, 0xbfa487], [-0.6, 0, 6.8, 7.07, 0xb9a98e], [0.5, 1.02, 6.7, 7.0, 0xb5aa97], [-0.45, 0.2, 7.2, 7.5, 0xbba890], [-0.95, -0.5, 7.12, 7.33, 0xb9a48a], [0.68, 1.05, 7.2, 7.47, 0xb7a080], [-0.08, 0.45, 6.4, 6.7, 0xbda588], [1.1, 1.6, 6.85, 7.15, 0xa9a08f]];
const RIGHT = [[9.1, 9.6, 6.7, 7.1, 0xb0a48f], [10.65, 11.0, 7.05, 7.33, 0xb5a78c], [11.72, 12.06, 7.0, 7.2, 0xbcae95], [9.75, 10.1, 7.3, 7.46, 0xb4ab9b], [10.1, 10.6, 6.6, 6.9, 0xa8977c]];

function office(m) {
  const f = new Frame(...OFFICE), g = f.across(MID, 0, -1), fine = m.level > 1, under = (u) => 9.31 - RISE * (u < MID ? 1.97 - u : u - 8.59), bays = [[-2.25, -1.15], [-6.05, -4.85], [-9.85, -8.7], [-13.6, -12.5]].map(([a, b]) => light(a, b, 9.37, 10.72, [0.5], 0.06, { ledge: TIMBER }));
  gabledBlock(m, g, { u0: REAR, u1: FACE, ridge: [0, 12.58], front: { o: 3.31, eave: [3.73, 10.95] }, back: { o: -3.31, eave: [-3.73, 10.95] }, foot: 9.2, over: [0.3, 0.45], barge: { look: TIMBER, high: 0.22 }, fascia: TIMBER, cover: COVER, slates: SLATE, crest: RIDGE, seed: 5, walls: {
    front: { ...SILVERED, holes: bays }, back: { ...SILVERED, holes: bays }, left: SILVERED, right: { ...SILVERED, foot: 8.24, holes: [light(MID - 5.95, MID - 4.58, 9.33, 10.68, [0.5], 0.06, { ledge: TIMBER })] } } });
  // the stone under the gable, a hand proud of the boards, with two deep slits of windows
  const at = (o) => { const p = f.at(0, o, 0); return new Frame(p[0], p[2], ...f.t); }, slits = [light(3.87, 4.57, 6.1, 7.68, [], 0.45), light(6.1, 6.8, 6.1, 7.66, [], 0.45)], stones = (h, w, list, seed) => (fine ? tracedWall(m, h, w, list, { ...STONES, far: undefined, seed }) : m.wall(h, { ...w, look: STONES.far }));
  stones(at(FACE + 0.13), { u0: 1.97, u1: 8.85, y0: FOOT, top: [[1.97, 8.16], [8.85, 8.16]], holes: slits }, PROUD, 3); m.box(f, 1.93, 8.89, FACE - 0.05, FACE + 0.2, 8.15, 8.27, LEDGE, { under: true });
  for (const [u, way] of [[1.97, -1], [8.85, 1]]) { const { g: h, s } = outward(f, u, way); m.wall(h, { u0: Math.min(0, s * (FACE + 0.13)), u1: Math.max(0, s * (FACE + 0.13)), y0: FOOT, top: [[Math.min(0, s * 0.46), 8.16], [Math.max(0, s * 0.46), 8.16]], look: STONES.far }); }
  // the lean-tos: stone as far as a slate ledge, cream render over it
  for (const [way, join, wall, edge, a, b, list] of [[-1, 1.97, -1.4, -1.52, -1.4, 1.97, LEFT], [1, 8.59, 12.08, 12.19, 8.85, 12.08, RIGHT]]) {
    stones(at(FACE), { u0: a, u1: b, y0: FOOT, top: [[a, 7.6], [b, 7.6]] }, list, 11 + way); m.box(f, a - (way < 0 ? 0.06 : 0), b + (way > 0 ? 0.06 : 0), FACE - 0.05, FACE + 0.09, 7.58, 7.68, LEDGE, { under: true });
    const p = way < 0 ? a : 8.59, q = way < 0 ? 1.97 : b; m.wall(f, { u0: p, u1: q, o: FACE, y0: 7.66, top: [[p, under(p) - 0.05], [q, under(q) - 0.05]], look: CREAM });
    const L = Math.abs(edge - join); outSlope(f, join, way, { o0: REAR - 0.1, o1: FACE + 0.14, y: 9.31, half: L, drop: L * RISE }, (h, c, d, top, foot) => { slated(m, h, { left: () => c, right: () => d, top, foot, ...SLATE, seed: 31 + way }); m.flat(h, [[c, 0, 9.24], [d, 0, 9.24], [d, L, foot[1] - 0.07], [c, L, foot[1] - 0.07]], [0, -0.4, -1], DARK); m.flat(h, [[c, L, foot[1] - 0.2], [d, L, foot[1] - 0.2], [d, L, foot[1] + 0.02], [c, L, foot[1] + 0.02]], [0, 1, 0], TIMBER); if (fine) m.mesh.bar(h.at(c, L + 0.05, foot[1] - 0.06), h.at(d, L + 0.05, foot[1] - 0.06), 0.055, BLACK, 6); });
    const line = [[edge, under(edge)], [join, 9.31]].sort((c, d) => c[0] - d[0]); bargeLine(m, f, line, FACE + 0.15, 0.22, TIMBER);
    const { g: h, s } = outward(f, wall, way), ends = [s * REAR, s * FACE].sort((c, d) => c - d), openings = way < 0 ? [light(-3.0, -1.42, 6.2, 7.48, [0.5], 0.3), light(-7.5, -4.95, 6.2, 7.48, [0.34, 0.67], 0.3), light(-13.4, -8.75, 5.62, 7.48, [0.2, 0.4, 0.6, 0.8], 0.3)] : [light(-3.0, -1.42, 6.2, 7.48, [0.5], 0.3), light(-7.5, -4.95, 6.2, 7.48, [0.34, 0.67], 0.3)];
    laidWall(m, h, { u0: ends[0], u1: ends[1], y0: FOOT, top: [[ends[0], under(wall) - 0.06], [ends[1], under(wall) - 0.06]] }, { ...WORN, holes: openings }, s, 41 + way);
    if (fine) for (const o of [-3.8, -7.6, -11.4]) { const { g: v, s: k } = outward(f, join, way); swanPipe(m, v, k * o, 0, 9.4, 10.88, 0.4); } m.pipe(h, s * -3.4, 0, FOOT + 0.4, 7.6, BLACK);
  }
  { const B = f.back(0, 0), P = [[-12.08, under(12.08) - 0.06], [-8.59, 9.25], [-1.97, 9.25], [1.4, under(-1.4) - 0.06]]; laidWall(m, B, { u0: -12.08, u1: 1.4, o: -REAR, y0: FOOT, top: P }, WORN, -1, 51); }
}

// --- The red-roofed house
const CLAY = { clay: [0x6f4032, 0x673a2e, 0x78483a, 0x5f372c, 0x734739], growth: [0x93622c, 0x8a5a2c, 0x9c6d30, 0x75543a], wide: 0.21, gauge: 0.31 }, TILED = of('pantile', 0x7d4a3a), DASH = { look: of('concrete', 0x857d70) }, BAND = of('concrete', 0xb3aea3), CAP = of('concrete', 0x8c5a36);
const tiles = (m, f, w) => pantiles(m, f, { ...w, ...CLAY, grown: lichen({ ridge: 0.4, all: 0.02, right: 0.15, long: w.u1 - w.u0, seed: w.seed }) }), plain = (m, f, w) => pantiles(m, f, { ...w, ...CLAY, grown: lichen({ ridge: 0, all: 0.02, seed: w.seed }) });
const PILLAR = [[10.87, 11.36, 5.55, 5.93, 0xa7957a], [10.86, 11.33, 5.95, 6.26, 0xab997e], [10.85, 11.34, 6.28, 6.67, 0xb6a78f], [10.87, 11.32, 6.69, 6.89, 0xb9b0a0], [10.85, 11.33, 6.92, 7.12, 0xb3a68f], [10.88, 11.32, 7.15, 7.4, 0xa79a84]];

function house(m) {
  const f = new Frame(...HOUSE), fine = m.level > 1, near = m.level > 2, main = (o) => 12.02 - 1.061 * (o + 3.1), pane = (u0, u1) => hungSash(u0, u1, 6.77, 7.77, WHITE, { style: { split: [], grid: [3, 1] }, deep: 0.12, ledge: WHITE });
  gabledBlock(m, f, { u0: -2.93, u1: 9.38, ridge: [-3.1, 12.02], front: { o: 0, eave: [0.36, 8.35] }, back: { o: -6.28, eave: [-6.58, 8.66] }, foot: 5.1, over: [0.08, 0.08], fascia: BLUE, cover: TILED, lay: tiles, crest: CAP, seed: 3, walls: { front: { ...DASH, holes: [pane(1.8, 2.78), pane(3.45, 4.42), pane(5.08, 6.06), pane(6.7, 7.68)] }, back: DASH, left: DASH, right: DASH } });
  m.box(f, -2.93, 9.38, 0, 0.3, 8.05, 8.24, BLUE, { under: true }); m.box(f, -2.93, 9.38, 0, 0.025, 7.8, 8.05, BAND, { under: true });
  for (const mid of [1.25, 6.15]) glazedGablet(m, f, { mid, half: 1.69, face: 0, sill: 8.9, apex: 10.55, main, back: -1.72, glass: { half: 0.97, side: 9.42, uprights: [-0.47, 0, 0.47], transom: 9.93 }, lay: plain, board: { ...of('boards', 0x1f5a9f) }, cap: CAP, lead: [-1.72, 2.05, 0.24], seed: 7 + mid });
  // the low wing: glass in white posts, then a pillar and an end of great rough stones
  const wing = (o) => 8.61 - 0.68 * Math.abs(o + 2.88), P = f.at(0, -1.5, 0), h = new Frame(P[0], P[2], ...f.t), w = { u0: 10.82, u1: 11.38, y0: 5.1, top: [[10.82, 7.5], [11.38, 7.5]] };
  gabledBlock(m, f, { u0: 9.38, u1: 11.38, ridge: [-2.88, 8.61], front: { o: -1.5, eave: [-1.35, 7.57] }, back: { o: -4.3, eave: [-4.45, 7.54] }, foot: 5.1, over: [0, 0.3], fascia: BLUE, cover: TILED, lay: (q, g, t) => pantiles(q, g, { ...t, ...CLAY, grown: lichen({ ridge: 0.4, all: 0.04, right: 0.5, long: t.u1 - t.u0, seed: 4 }) }), crest: CAP, seed: 13, walls: { back: { worn: FAWN_RUBBLE }, right: { worn: { ...FAWN_RUBBLE, size: [0.5, 0.3], quoins: undefined } } } });
  m.wall(h, { u0: 9.38, u1: 10.82, y0: 5.1, top: [[9.38, wing(-1.5) - 0.05], [10.82, wing(-1.5) - 0.05]], look: DASH.look, holes: [oakLight(9.55, 10.82, 5.9, 7.4, [0.45], { paint: WHITE, frame: 0.07, deep: 0.06 })] }); m.box(h, 9.38, 11.4, 0, 0.1, 7.4, 7.52, BLUE, { under: true });
  if (fine) tracedWall(m, h, w, PILLAR, { ...FAWN_RUBBLE, far: undefined, seed: 9 }); else m.wall(h, { ...w, look: FAWN_RUBBLE.far });
  if (!fine) return; m.pipe(f, 9.27, 0, 5.9, 8.25, BLACK);
  m.box(f, 8.45, 9.0, -3.22, -2.98, 12.0, 12.2, of('slate', 0x33363a), { back: true });
  if (!near) return; m.box(f, 7.05, 7.17, 0.3, 0.38, 8.02, 8.18, BLUE, { under: true }); aerial(m, f, -2.7, -3.1, 12.05, 1.5); for (const [o, y] of [[-2.95, 12.55], [-3.25, 12.95]]) dishAt(m, f.at(-2.7, o + 0.1, y), [f.n[0] * 0.9 + f.t[0] * 0.4, 0.35, f.n[1] * 0.9 + f.t[1] * 0.4], gloss(0xb9bcbc, 'grey'));
}

export const ISLAND_OFFICE = { 232632185: built(office, officeGarden), 232632084: built(house, houseGarden) };

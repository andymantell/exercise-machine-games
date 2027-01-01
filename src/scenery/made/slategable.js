// The slate house with the glass gable below the Garrison, between The White House and Tregarthen's Hotel, St Mary's (OpenStreetMap 233006492): a tall gabled block under lichened slates with a wide window in each dark gable, lower ranges to both sides of it, a wing with a picture window to the sea and a glass garden room.
// Read from P1126 (from the garden side above, 2010s: roofs, the south gable, the west gable), P762 (the sea front, small), P111 (the east gables from the quay, 1991) and P444 (small); cameras solved together with the laser survey to 1 or 2 pixels.
// Not in any photograph, so judged: the south wall below the hedge, the west end's wall, the openings in the recess at the east end, all but the front of the glass room, how far before the house the white hut stands.
// u runs along the sea front from east to west, o out to the sea (north); heights are metres over mean sea level.
import { lichen } from '../recipes.js';
import { Frame, lin } from '../parts.js';
import { built, gloss, of, xz } from '../kit/basics.js';
import { forkedPalm, leafMound, looseHedge } from '../kit/planting.js';
import { gabledGlass } from '../kit/porches.js';
import { slateLichen, slopeByHeight } from '../kit/roofs.js';
import { gabledBlock, gabledCross, laidFlank, laidWall, flatBlock } from '../kit/walls.js';
import { lineWall } from '../kit/yardwalls.js';
import { bracketedHead, casement } from '../kit/windows.js';

const K = new Frame(57.41, -697.34, -0.9924, -0.1233), S = K.back(0, 0), FOOT = 12.0;
const WHITE = gloss(0xf1f2f0), CREAM = of('render', 0xf0ece0), GREY = of('render', 0xa3a49f), SILL = of('render', 0xe6e6e0), SLATE = of('slate', 0x585a5d), CREST = of('concrete', 0x5d5452), GOLD = of('concrete', 0x8c7c4e), DARK = of('slate', 0x565854);
// Dark slates hung on the gables, hardly told apart: level lines are all that shows
const HUNG = { look: DARK, hung: { size: [0.24, 0.15], uneven: 0.2, vary: 0.07, tones: [[lin(0x565854), 0.5], [lin(0x5c5d58), 0.3], [lin(0x51534f), 0.2]] } };
const OLD = { slate: [0x5f6061, 0x666666, 0x585a5b, 0x696866], growth: [0x9a8040, 0xb08c34, 0x8a7e5a, 0x80775e], grown: lichen({ ridge: 0.6, all: 0.035, seed: 4 }), vary: 0.2, wide: 0.3, gauge: 0.2 }, BLUE = { slate: [0x4b4e53, 0x505357, 0x474a4e, 0x54575b], vary: 0.18, growth: [0x77766c, 0x85826f], grown: lichen({ ridge: 0.12, all: 0.03, seed: 8 }), wide: 0.3, gauge: 0.2 };
const TWO = { split: [0.5], grid: null }, pane = (u0, u1, y0, y1, seed, more) => casement(u0, u1, y0, y1, TWO, { ledge: SILL, seed, frame: 0.08, ...more }), leaf = (u0, u1, y0, y1) => ({ u0, u1, y0, y1, style: 'door', leaf: 'half', paint: WHITE, frame: WHITE, deep: 0.08, sill: false, step: false });
const BOARD = { look: WHITE, high: 0.2 }, roofs = { cover: SLATE, crest: CREST, barge: BOARD, fascia: WHITE, spout: WHITE };

// The tall block, its ridge running out to the sea; in C, u is how far north and o how far east of its middle.
const MID = 7.86, C = K.across(MID, 0, -1), TOP = 18.69;
function tall(m) {
  const south = [-1.24, 1.81, 15.9, 17.24], north = [-1.59, 1.46, 15.8, 17.25];
  gabledBlock(m, C, { u0: -5.67, u1: 0.1, ridge: [0, TOP], front: { o: 2.6, eave: [2.93, 16.9] }, back: { o: -2.6, eave: [-2.93, 16.9] }, foot: FOOT, over: [0.35, 0.36], ...roofs, crest: GOLD, seed: 11, slates: OLD,
    walls: { front: { look: GREY }, back: { look: GREY }, left: { ...HUNG, holes: [pane(...south, 12, { ledge: null })] }, right: { ...HUNG, holes: [casement(...north, { split: [], grid: null }, { ledge: null, seed: 13, frame: 0.08 })] } } });
  const g = new Frame(...xz(S, 0, 5.67), ...S.t); bracketedHead(m, g, 0.02, { out: 0.24, wide: 0.1, u0: -MID + south[0], u1: -MID + south[1], y0: south[2], y1: south[3] }); // its board and brackets
  const y = (o) => 17.62 - 0.617 * Math.abs(o + 2.87), v = (o) => [[MID + ((TOP - y(o)) / 1.79) * 2.93 + 0.02, o, y(o) + 0.05], [MID + ((TOP - y(o)) / 1.79) * 2.93 + 0.14, o - 0.05, y(o) + 0.05]], A = v(-2.9), Z = v(-4.0);
  m.flat(K, [A[0], A[1], Z[1], Z[0]], [0.3, -0.5, 1], of('concrete', 0xd9d9d4)); if (m.level > 1) slateLichen(m, C, { u0: -5.9, u1: 0.3, top: [-0.1, TOP], foot: [-2.9, 16.95], many: 9, size: [0.02, 0.09], thick: () => 0.6, seed: 14 }); // white cement in the valley, specks of white lichen
  const h = new Frame(...xz(K, 0, 0.1), ...K.t), [a, b] = [MID - north[1], MID - north[0]]; for (const [p, q, y0, y1] of [[a - 0.1, b + 0.1, north[3], north[3] + 0.1], [a - 0.1, b + 0.1, north[2] - 0.1, north[2]], [a - 0.1, a, north[2], north[3]], [b, b + 0.1, north[2], north[3]]]) m.box(h, p, q, 0, 0.06, y0, y1, WHITE, { under: true });
}

// The lower range to the east with its outer white gable, a smaller one under it over a deep recess, and the strip of roof that runs on under the tall gable's window.
function east(m) {
  const low = { u0: 2.6, u1: 9.6, top: [0.1, 15.69], foot: [1.19, 15.05] };
  gabledBlock(m, K, { u0: 2.75, u1: 5.3, ridge: [-3.05, 17.57], front: { o: 0.9, eave: [1.19, 15.05] }, back: { o: -5.55, eave: [-5.86, 15.91] }, foot: FOOT, over: [0.15, 0], ...roofs, seed: 21, slates: BLUE, walls: { front: { look: CREAM, holes: [pane(3.3, 4.95, 12.95, 14.45, 22)] }, back: { look: GREY, holes: [pane(3.4, 4.6, 13.9, 14.9, 23)] }, left: { look: CREAM } } });
  m.flat(K, [[5.3, 0.1, 15.69], [low.u1, 0.1, 15.69], [low.u1, 1.19, 15.05], [5.3, 1.19, 15.05]], [0, 0.6, 1], { ...SLATE, whole: true }); if (m.level > 2) slopeByHeight(m, K, { top: [0.1, 15.72], foot: [1.19, 15.08], left: () => 5.3, right: () => low.u1, ...BLUE, seed: 24 });
  m.box(K, 5.3, low.u1, 0.9, 1.16, 14.86, 14.99, WHITE, { under: true, back: true }); laidWall(m, K, { u0: 5.3, u1: 9.62, o: 0.9, y0: FOOT, top: [[5.3, 15.15], [9.62, 15.15]] }, { look: CREAM, holes: [casement(6.75, 7.95, 12.55, 14.65, { split: [], grid: null }, { ledge: null, seed: 27, frame: 0.09 })] }, 1, 25); laidFlank(m, K, 9.6, 1, { o0: 0, o1: 0.9, y0: FOOT, top: 15.3 }, { look: CREAM }, 26);
  gabledBlock(m, K, { u0: 1.9, u1: 2.8, ridge: [-2.82, 16.79], front: { o: -0.25, eave: [0, 15.04] }, back: { o: -4.8, eave: [-5.03, 15.4] }, foot: FOOT, over: [1.67, 0], ...roofs, crest: null, seed: 31, slates: BLUE, walls: { front: { look: CREAM }, back: { look: GREY }, left: { look: CREAM, holes: [pane(-4.3, -3.2, 13.5, 14.6, 32), leaf(-2.45, -1.55, 12.6, 14.6), pane(-1.1, -0.5, 13.5, 14.6, 33, { split: [] })] } } });
  m.box(K, 0.2, 1.95, -0.5, -0.25, FOOT - 0.4, 14.5, CREAM, { back: true }); m.box(K, 0.15, 1.9, -0.55, -0.2, 14.5, 14.58, SILL, { under: true, back: true }); // the white wall along the recess
  m.box(K, 0.2, 2.8, -4.85, -0.25, FOOT - 0.5, 12.5, of('concrete', 0x9a958a), { back: true });
}

// The wing to the sea with its picture window, and the two ranges west of it, whose garden slopes run on in one.
function west(m) {
  gabledCross(m, K, { way: 1, mid: 11.5, half: 1.92, from: -1.5, to: 4.0, top: 16.26, eave: [2.21, 14.88], over: 0.33, foot: FOOT, ...roofs, seed: 41, slates: BLUE, walls: { low: { look: CREAM }, high: { look: GREY }, end: { ...HUNG, holes: [casement(9.95, 13.2, 13.2, 14.5, { split: [], grid: null }, { ledge: null, seed: 42, frame: 0.07 })] } } });
  const g = new Frame(...xz(K, 0, 4.0), ...K.t); for (const [a, b, y0, y1] of [[9.72, 9.95, 13.1, 14.6], [13.2, 13.4, 13.1, 14.6], [9.72, 13.4, 13.08, 13.2]]) m.box(g, a, b, 0, 0.07, y0, y1, WHITE, { under: true });
  gabledBlock(m, K, { u0: 10.35, u1: 14.75, ridge: [-2.87, 17.62], front: { o: 0.85, eave: [1.1, 15.07] }, back: { o: -6.95, eave: [-7.2, 14.95] }, foot: FOOT, over: [0, 0.14], ...roofs, seed: 51, slates: BLUE, walls: { front: { look: GREY }, back: { look: CREAM, holes: [pane(11.3, 12.5, 13.2, 14.4, 52), leaf(13.3, 14.2, 12.5, 14.5)] }, left: { look: CREAM }, right: { look: CREAM } } });
  gabledBlock(m, K, { u0: 14.7, u1: 19.25, ridge: [-4.5, 16.6], front: { o: -2.25, eave: [-2.0, 15.1] }, back: { o: -6.95, eave: [-7.2, 14.95] }, foot: FOOT, over: [0, 0.15], ...roofs, seed: 61, slates: BLUE, walls: { front: { look: CREAM, holes: [leaf(15.9, 17.7, 12.5, 14.5)] }, back: { look: CREAM, holes: [pane(16.3, 17.7, 13.3, 14.4, 62)] }, right: { look: GREY, holes: [pane(-5.2, -4.0, 13.3, 14.4, 63)] } } });
  gabledGlass(m, new Frame(...xz(K, 0, -3.6), ...K.t), { mid: 16.8, half: 1.5, out: 5.2, foot: FOOT, sill: 13.0, eave: 14.98, top: 16.12, posts: [16.25, 16.8, 17.35], bays: 6, look: WHITE, wall: CREAM, spout: WHITE, clear: gloss(0xa9b7b6, 'varnish'), seed: 64 });
  m.box(K, 18.3, 19.75, 1.45, 1.6, 14.78, 14.93, WHITE, { under: true, back: true }); m.box(K, 19.6, 19.75, -2.1, 1.6, 14.78, 14.93, WHITE, { under: true, back: true }); m.box(K, 19.05, 19.17, 1.47, 1.59, FOOT, 14.8, WHITE, { back: true }); // the white beam that runs on from it, on a post
}

// Before the house: the terrace held up by a stone wall with steps through it, the hedge along its top, and a little white hut with four windows below.
const WALL = { tones: [0xa39779, 0x938870, 0xb0a587, 0x857b66], look: of('coursed', 0x9b9077) };
function garden(m) {
  const fine = m.level > 1;
  for (const [a, b, n] of [[2.4, 7.4, 71], [8.8, 15.2, 72]]) { if (fine) lineWall(m, K, [[a, 6.4], [b, 6.4]], { foot: 10.2, sides: [1], top: [12.35, 12.35], wide: 0.45, seed: n }); else m.box(K, a, b, 6.17, 6.63, 10.2, 12.4, WALL.look, { back: true }); }
  for (let i = 0; i < 8; i++) m.box(K, 7.4, 8.8, 6.6 - (i + 1) * 0.3, 6.6 - i * 0.3, 10.2, 10.6 + i * 0.24, of('concrete', 0x8c867a), { back: true });
  const at = (u, o) => xz(K, u, o), light = (i) => ({ u0: 0.28 + i * 0.68, u1: 0.28 + i * 0.68 + 0.42, y0: 10.75, y1: 11.75, style: null, deep: 0.06, sill: false }), H = [at(-0.15, 12.5), at(2.85, 12.5), at(2.85, 10.6), at(-0.15, 10.6)];
  flatBlock(m, H, { y0: 10.1, top: 12.3, look: of('render', 0xece8da), walls: [{ holes: () => [0, 1, 2, 3].map((i) => casement(light(i).u0, light(i).u1, 10.75, 11.75, { split: [], grid: null }, { seed: 80 + i, frame: 0.05 })) }], sunk: 0.1 });
  looseHedge(m, K, [[9.1, 5.7], [15.0, 5.7]], 12.1, { high: 1.15, wide: 1.3, looks: [0x4a6430, 0x587236, 0x3d5626], many: 800, seed: 75 });
  // the tall cabbage palm on the lower terrace, seen over the roofs from behind, and behind the house another with two silver shrubs at its foot
  const W = new Frame(0, 0, 1, 0); forkedPalm(m, W, { at: [55.4, -705.5], foot: 10.2, fork: [55.45, -705.5, 14.3], r: 0.13, heads: [[55.1, -705.3, 15.5, 2.5], [55.9, -705.7, 15.3, 2.3], [55.4, -706.1, 14.8, 2.0]], plumes: [[55.0, -705.0, 15.6], [56.0, -705.3, 15.4]], kind: 'darkcrown', bloom: 'creamplume', afar: 0x5b6340 });
  forkedPalm(m, W, { at: [44.4, -688.2], foot: 12.8, fork: [44.4, -688.2, 15.8], r: 0.14, heads: [[44.0, -688.4, 17.3, 2.6], [44.9, -687.9, 17.1, 2.4], [44.5, -688.9, 16.6, 2.1]], plumes: [[43.8, -688.9, 17.3], [44.3, -689.2, 17.0], [43.6, -688.2, 17.0]], kind: 'darkcrown', bloom: 'creamplume', afar: 0x5b6340 });
  for (const [x, z, r, h, n] of [[41.6, -688.0, 1.0, 5.0, 78], [43.1, -687.1, 0.95, 4.3, 79]]) leafMound(m, [x, z, 12.9], r, h, { looks: [0xaab09c, 0x98a088, 0xbcc0ad, 0x848e72].map((c) => of('render', c)), many: m.level > 2 ? 800 : 300, loose: 1, core: 0.85, seed: n });
  looseHedge(m, K, [[15.6, 6.0], [20.2, 4.6]], 11.8, { high: 1.7, wide: 2.2, looks: [0x3a5228, 0x47602e, 0x2f4620], many: 700, seed: 76 });
}
export const SLATE_GABLE = { 233006492: built(tall, east, west, garden) };

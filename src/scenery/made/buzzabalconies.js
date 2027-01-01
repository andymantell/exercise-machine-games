// Four houses of about 1970 on the slope of Buzza Hill, Hugh Town, all of one plan: a long low upper floor under slates, a broad chimney standing in the middle of its front, and a lower floor that runs out towards the town under a flat roof.
// A is OpenStreetMap 232911343 (white, the highest), B 232911341 (its smaller neighbour), C 233003472 (grey, navy panels), D 233003467 (cream, with a wing under darker slates).
// P102 (from across the harbour) shows all four, P131 (from the quay) A, P1185 a strip of C between two houses. Both cameras and the laser survey's roofs were solved together, within about 1.5 pixels; A's windows come out at the same places, within 10 cm, in P102 and P131.
// Not in any photograph, so judged: all four backs and north ends, the lower floors of B and D where other houses or bushes hide them (made after A's), D's middle above, what the gables are faced with close to, and the rooms. No rail shows on any of the flat roofs, so none is made.
// In each house's frame u runs along its front from left to right as the town sees it, o out towards the town. Heights are metres above mean sea level.
import { Frame } from '../parts.js';
import { built, gloss, of } from '../kit/basics.js';
import { blackStack } from '../kit/chimneys.js';
import { downpipe } from '../kit/fittings.js';
import { torSlab } from '../kit/ground.js';
import { fasciaLid } from '../kit/roofs.js';
import { gabledBlock, laidFlank, laidWall, recessedFront } from '../kit/walls.js';
import { casement } from '../kit/windows.js';
import { lichen } from '../recipes.js';

const A = new Frame(593.812, -445.604, -0.3971, 0.9178), B = new Frame(584.403, -432.307, -0.4523, 0.8919), C = new Frame(567.897, -429.1, -0.3394, 0.9407), D = new Frame(578.296, -453.404, -0.4389, 0.8985);
const WHITE = of('render', 0xf0f0ef), PALE = of('render', 0xdedbd4), GREY = of('render', 0xbdb8b1), ASH = of('render', 0xc9c3bb), CREAM = of('render', 0xf0e6cf), TRIM = gloss(0xf2f3f3), NAVY = gloss(0x31354c, 'blue'), LEDGE = of('render', 0xe4e3e0), SLAB = of('concrete', 0xa19d94), POT = of('render', 0xd8cdb2), STONE = of('concrete', 0xaaa397);
const SLATES = { slates: { slate: [0x4e5259, 0x565a61, 0x484c53, 0x595a5c], growth: [0x8a7a58, 0x967a4e, 0x7c7462], grown: lichen({ ridge: 0.45, all: 0.05 }), wide: 0.3, gauge: 0.22, vary: 0.2 }, cover: of('slate', 0x50545b), crest: of('concrete', 0x85745c) };
const NEWER = { slates: { slate: [0x424753, 0x494e5b, 0x3d424e], growth: [0x6d7180], grown: () => 0.02, wide: 0.3, gauge: 0.22, vary: 0.14 }, cover: of('slate', 0x434855), crest: of('concrete', 0x5b6070) };

// A white plastic window: its lights divided at `split` (metres along u), and in each the share taken by a light hung at its top.
const win = (u0, u1, y0, y1, split = [], vent = [], more) => casement(u0, u1, y0, y1, { split: split.map((u) => (u - u0) / (u1 - u0)), vent: Array.from({ length: split.length + 1 }, (_, i) => vent[i] ?? 0) }, { ledge: LEDGE, frame: 0.11, seed: Math.round(u0 * 7 + y0), ...more });
const door = (u0, u1, y0, y1, paint = TRIM) => ({ u0, u1, y0, y1, style: 'door', leaf: 'glazed', paint, frame: TRIM, deep: 0.1, sill: false, step: false });

// s: f; roof { u0, u1, ridge, front, back } with [o, y] of ridge and eaves; upper { u0, u1, o, back, from, to, floor, holes, panels }; stack { u0, u1, top, look };
// lid { u0, u1, o, y }; lower { u0, u1, o, foot, holes }; look, ends, rear: the holes in the back wall; foot: where the gables and the back go down to.
function hillHouse(m, { f, seed, look, ends = look, roof, upper: U, stack: S, lid: L, lower: W, foot, rear = [], fascia, slates = SLATES, right = {}, more }) {
  const some = m.level > 0.5, list = (l) => (some ? l : []), [, yr] = roof.ridge, [eo, ey] = roof.front, slope = (yr - ey) / Math.abs(eo - roof.ridge[0]), head = ey + slope * (eo - U.o) - 0.1;
  gabledBlock(m, f, { u0: U.u0, u1: U.u1, ridge: roof.ridge, front: { o: U.o, eave: roof.front }, back: { o: roof.back[0] + 0.33, eave: roof.back }, foot, over: [U.u0 - roof.u0, roof.u1 - U.u1], ...slates, fascia: TRIM, barge: { look: TRIM, high: 0.18 }, spout: TRIM, seed,
    walls: { left: { look: ends }, right: { look: ends, ...right }, back: { look, holes: list(rear) } } });
  // the eave's deep board, straight across bays and middle
  m.box(f, U.u0, U.u1, U.o - 0.02, eo - 0.05, ey - 0.3, ey - 0.03, { ...fascia, whole: true }, { under: true, back: true });
  if (some) recessedFront(m, f, { ...U, y0: U.floor - 0.1, top: head, look, soffit: fascia, seed }); else laidWall(m, f, { u0: U.u0, u1: U.u1, o: U.o, y0: U.floor - 0.1, top: [[U.u0, head], [U.u1, head]] }, { look }, 1, seed);
  blackStack(m, f, { u0: S.u0, u1: S.u1, o0: U.o - 1.05, o1: U.o + 0.03, foot: U.floor - 0.1, top: S.top - 0.07, slab: 0.07, over: 0.02, look: S.look, lid: S.lid ?? of('concrete', 0xd6cfbd), clay: POT, pots: m.level > 1 ? [[(S.u0 + S.u1) / 2 + 0.25, U.o - 0.5, 0.32]] : [] });
  // the lower floor
  fasciaLid(m, f, { u0: L.u0, u1: L.u1, o0: U.o - 0.1, o1: L.o, y: L.y, look: fascia });
  const top = L.y - 0.3; laidWall(m, f, { u0: W.u0, u1: W.u1, o: W.o, y0: W.foot, top: [[W.u0, top], [W.u1, top]] }, { look: W.look ?? look, holes: list(W.holes) }, 1, seed + 5);
  for (const [u, way] of [[W.u0, -1], [W.u1, 1]]) laidFlank(m, f, u, way, { o0: U.o - 0.1, o1: W.o, y0: W.foot, top }, { look: W.flank ?? W.look ?? look }, seed + 6 + way);
  if (m.level > 1) downpipe(m, f, U.u1 - 0.12, U.o, U.floor, ey - 0.25, TRIM); // from the gutter onto the flat roof
  more?.(m, f);
}
const steps = (m, f, u0, u1, o, dir, y0, y1) => { if (m.level < 2) return; const n = Math.max(1, Math.ceil((y1 - y0) / 0.18)); for (let i = 0; i < n; i++) m.box(f, u0, u1, ...[o + dir * i * 0.28, o + dir * (i + 1) * 0.28].sort((a, b) => a - b), y0 - 0.3, y1 - (i * (y1 - y0)) / n, SLAB, { back: true }); };

const HIGHEST = { f: A, seed: 11, look: WHITE, ends: WHITE, fascia: gloss(0xd3d2d8), foot: 16.5,
  roof: { u0: -0.17, u1: 11.74, ridge: [-5.46, 22.85], front: [-3.2, 21.68], back: [-7.95, 21.56] },
  upper: { u0: 0.08, u1: 11.48, o: -3.5, back: 0.5, from: 2.85, to: 8.35, floor: 19.95, holes: [win(0.5, 2.56, 20.36, 21.28, [1.0, 2.1], [0.34, 0, 0.34]), win(3.66, 4.66, 20.55, 20.95, [4.16]), win(7.14, 7.72, 20.52, 20.93), win(8.66, 11.04, 20.27, 21.24, [9.25, 10.4], [0.34, 0, 0.34])] },
  stack: { u0: 5.28, u1: 6.88, top: 23.1, look: WHITE }, lid: { u0: -0.16, u1: 11.95, o: -0.17, y: 19.97 },
  lower: { u0: -0.02, u1: 11.2, o: -0.75, foot: 16.2, holes: [win(0.12, 1.46, 18.6, 19.58, [0.78], [0.3, 0]), win(1.92, 2.36, 18.48, 19.5), win(2.7, 4.44, 18.4, 19.58, [3.5], [0.3, 0.3]), win(4.98, 6.9, 18.2, 19.52), win(7.25, 9.06, 18.22, 19.52, [8.15, 8.65], [0.3, 0, 0.3])] },
  rear: [win(9.3, 10.6, 20.75, 21.4, [9.95]), door(5.5, 6.4, 19.98, 21.45), win(3.4, 4.2, 20.8, 21.4), win(1.0, 2.4, 20.75, 21.4, [1.7])] };

// A pale slab of bare rock on the slope above B and C, by its look: its outline is P102's.
const ROCK = new Frame(588.1, -417.0, 0.09, 0.996), ROCKS = [[0, 19.6], [0.95, 20.05], [2.1, 20.45], [3.05, 20.9], [3.6, 20.75], [3.6, 19.8], [3.15, 19.1], [2.4, 18.5], [0.35, 18.3], [0.05, 19.0]];

// B's lower floor begins with a narrow glazed leaf and its light, a step under it, then one broad window.
const SMALLER = { f: B, seed: 23, look: PALE, ends: ASH, fascia: gloss(0xc9c7cb), foot: 14.9,
  roof: { u0: -0.36, u1: 8.73, ridge: [-5.81, 21.46], front: [-3.62, 20.33], back: [-7.85, 20.28] },
  upper: { u0: -0.1, u1: 8.44, o: -3.95, back: 0.5, from: 2.66, to: 5.4, floor: 18.52, panels: [[2.66, PALE], [3.4, NAVY]], holes: [win(0.47, 2.56, 19.2, 20.03, [1.55]), door(4.15, 5.02, 18.56, 20.02, NAVY), win(5.72, 7.86, 19.22, 20.05, [6.9])] },
  stack: { u0: 2.74, u1: 3.96, top: 21.93, look: of('render', 0xefece6) }, lid: { u0: -0.75, u1: 8.9, o: -0.47, y: 18.56 },
  lower: { u0: -0.66, u1: 8.5, o: -0.9, foot: 14.6, look: WHITE, holes: [win(-0.58, 0.02, 16.42, 18.14, [-0.24], [0.42, 0.3]), win(0.5, 2.72, 17.14, 18.14), win(3.9, 5.0, 17.14, 18.14, [4.45], [0.3, 0]), win(5.6, 7.6, 17.14, 18.14, [6.6])] },
  rear: [win(6.3, 7.6, 19.35, 20.0, [6.95]), door(4.2, 5.1, 18.56, 20.02), win(1.2, 2.6, 19.35, 20.0, [1.9])],
  more(m, f) { m.box(f, -0.75, 0.15, -0.9, -0.35, 16.02, 16.18, SLAB, { under: true, back: true }); if (m.level >= 1) torSlab(m, ROCK, ROCKS, { o0: -1.9, o1: 0, lean: 0.35, round: 0.35, rough: 0.05, lichen: 0.35, tones: [0xa9a296, 0xb5aea2, 0x9c958a], n: 3 }); else { m.flat(ROCK, ROCKS.map(([u, y]) => [u, 0, y]), [0, 1, 0], STONE); m.flat(ROCK, [[0, 0, 19.6], [3.6, 0, 20.75], [3.6, -1.9, 20.75], [0, -1.9, 19.6]], [0, 0, 1], STONE); m.flat(ROCK, ROCKS.map(([u, y]) => [u, -1.9, y]), [0, -1, 0], STONE); } } };

// C: between the white-framed bays its middle is navy, with a window in white on either side of the grey stack; at the left of its lower floor a blank pier stands out flush with the flat roof's edge.
const NAVIED = { f: C, seed: 37, look: PALE, ends: GREY, fascia: gloss(0xbab7b8), foot: 11.8,
  roof: { u0: -0.25, u1: 11.8, ridge: [-6.0, 17.92], front: [-3.92, 16.82], back: [-8.45, 16.64] },
  upper: { u0: 0.05, u1: 11.42, o: -4.25, back: 0.5, from: 2.64, to: 8.45, floor: 15.08, panels: [[2.64, NAVY]], holes: [win(0.95, 2.44, 15.36, 16.55, [2.1], [0, 0.4]), win(2.94, 4.48, 15.54, 16.12), win(6.5, 7.68, 15.47, 16.17), win(8.72, 10.82, 15.3, 16.42, [9.25, 10.5], [0.34, 0, 0.34])] },
  stack: { u0: 4.55, u1: 5.97, top: 18.36, look: GREY, lid: of('concrete', 0xa98f55) }, lid: { u0: 0, u1: 12.25, o: -0.9, y: 15.1 },
  lower: { u0: 0.06, u1: 11.5, o: -1.45, foot: 11.6, look: WHITE, flank: GREY, holes: [win(2.5, 3.76, 13.2, 14.5, [2.84], [0.34, 0]), win(4.04, 6.26, 13.2, 14.5, [5.18]), win(6.6, 7.72, 13.2, 14.5), win(8.9, 10.9, 13.2, 14.5, [9.9], [0.3, 0])] },
  rear: [win(9.0, 10.4, 15.7, 16.45, [9.7]), door(5.6, 6.5, 15.1, 16.5), win(3.6, 4.4, 15.8, 16.45), win(1.0, 2.4, 15.7, 16.45, [1.7])],
  more(m, f) { m.box(f, 0.04, 2.38, -1.5, -0.92, 11.6, 14.84, { ...GREY, whole: true }, { back: true }); steps(m, f, 5.5, 6.6, -8.15, -1, 13.5, 15.08); } };

// D: the same plan in cream, its lower floor mostly hidden behind the roofs of the town; at its right a wing of darker slates whose front runs down to a low eave, with a tall window under its gable's point.
const WING = { u0: 12.02, u1: 15.72, ridge: [-5.72, 16.1] };
const WINGED = { f: D, seed: 51, look: CREAM, ends: CREAM, fascia: gloss(0xd6d3d4), foot: 11.0,
  roof: { u0: 0.38, u1: 12.02, ridge: [-5.6, 16.22], front: [-2.9, 15.0], back: [-7.96, 15.04] },
  upper: { u0: 0.64, u1: 12.0, o: -3.25, back: 0.5, from: 3.4, to: 9.0, floor: 13.38, holes: [win(1.5, 3.1, 13.75, 14.66, [2.65], [0, 0.34]), win(4.3, 5.3, 13.95, 14.4, [4.8]), win(7.9, 8.5, 13.95, 14.4), win(9.3, 11.06, 13.72, 14.66, [9.9], [0.34, 0])] },
  stack: { u0: 6.1, u1: 7.72, top: 16.68, look: of('render', 0xf4eee0) }, lid: { u0: 0.56, u1: 12.05, o: 0.03, y: 13.38 },
  lower: { u0: 0.68, u1: 12.0, o: -0.55, foot: 10.0, look: WHITE, holes: [win(1.02, 2.3, 11.95, 12.95, [1.66], [0.3, 0]), win(2.9, 4.6, 11.8, 12.95, [3.75], [0.3, 0.3]), win(5.2, 7.1, 11.6, 12.95), win(7.5, 9.3, 11.6, 12.95, [8.4], [0.3, 0])] },
  rear: [win(9.6, 10.9, 14.1, 14.8, [10.25]), door(6.1, 7.0, 13.4, 14.85), win(3.8, 4.6, 14.15, 14.8), win(1.6, 3.0, 14.1, 14.8, [2.3])],
  more(m, f) {
    const o = -0.95, tall = m.level > 0.5 ? [win(-6.62, -4.98, 13.0, 15.3, [-5.8], [0.3, 0.3], { ledge: TRIM })] : [];
    gabledBlock(m, f, { u0: WING.u0, u1: WING.u1, ridge: WING.ridge, front: { o, eave: [-0.66, 13.28] }, back: { o: -7.63, eave: [-7.96, 14.98] }, foot: 10.2, over: [-0.02, 0.24], ...NEWER, fascia: TRIM, barge: { look: TRIM, high: 0.18 }, spout: TRIM, seed: 57,
      walls: { left: { look: CREAM }, front: { look: CREAM }, back: { look: CREAM }, right: { look: CREAM, holes: tall } } });
    if (m.level > 0.5) { m.box(f, WING.u1, WING.u1 + 0.05, -6.3, -5.3, 11.72, 12.94, TRIM, { under: true, back: true }); m.box(f, WING.u1, WING.u1 + 0.75, -6.5, -4.75, 11.2, 11.72, LEDGE, { back: true }); }
    steps(m, f, 6.0, 7.1, -7.65, -1, 12.0, 13.38);
  } };

export const BUZZA_BALCONIES = { 232911343: built((m) => hillHouse(m, HIGHEST)), 232911341: built((m) => hillHouse(m, SMALLER)), 233003472: built((m) => hillHouse(m, NAVIED)), 233003467: built((m) => hillHouse(m, WINGED)) };

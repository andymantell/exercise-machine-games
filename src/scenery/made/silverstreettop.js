// The low buildings behind the Town Hall at the top of Silver Street, Hugh Town: the two-storey block with a flat roof beside the council offices (OpenStreetMap 992434211), the low flat roof behind Spanish Ledge (992434204)
// and the small slated house behind The Galley (992434205), which the map's own shapes had flat.
// Read from P219, P1600 and P1400 (the block's street front) and from the air from P92, P1403, P22 and P24 (the roofs, the block's side on the alley), with the laser survey for plans and heights.
// Judged, because no photograph shows them: every wall of the low flat roof and of the slated house, their doors, what the dark opening low in the alley is.
// S: the block's street front, u from the alley to the offices. A: its side on the alley, u towards the street. L: Spanish Ledge's own frame, o out to Hugh Street. R: the slated house, u from east to west along its ridge, o out to the north. Metres over mean sea.
import { Frame } from '../parts.js';
import { lichen } from '../recipes.js';
import { built, gloss, hexes, of } from '../kit/basics.js';
import { laidStack } from '../kit/chimneys.js';
import { telegraphPole } from '../kit/fittings.js';
import { feedDish } from '../kit/metal.js';
import { fasciaLid, hollowLid } from '../kit/roofs.js';
import { gabledBlock, laidFlank, laidWall } from '../kit/walls.js';
import { lightPane } from '../kit/windows.js';

const T = new Frame(336.396, -513.801, -10.8, -5.5), L = new Frame(319.5, -520.9, -0.88377, -0.46791), between = (f, [a, b], [c, d]) => { const [x, , z] = f.at(a, b, 0), [p, , q] = f.at(c, d, 0); return new Frame(x, z, p - x, q - z); };
const WHITE = gloss(0xeff0ed), GREY = gloss(0x8d9294, 'grey'), DARK = gloss(0x2b2f32, 'black'), LIME = of('render', 0xdedad0), CREAM = of('render', 0xd8d2c2), FELT = of('concrete', 0x8f9292), PALE = of('concrete', 0xc4c5c1), SILL = of('slate', 0x5d6062), POLE = of('concrete', 0xc3c1ba);

// The block at the top of the street: granite rubble to the street, pale render to the alley behind its stone corner, one window in each
const NW = [22.4, -24.61], NE = [17.6, -25.6], SW = [22.54, -17.2], SE = [17.6, -17.2], S = between(T, NW, NE), A = between(T, SW, NW), TOP = 8.78, FOOT = 4.0;
const STONES = { tones: hexes([0x8b7c68, 0x7c705f, 0x978872, 0x8f7659, 0x72695d, 0xa0917c]), look: of('coursed', 0x86796a), mortar: of('concrete', 0x8b8071), high: [0.11, 0.26], long: [0.14, 0.5], rag: 0.025, joint: 0.01, vary: 0.2, swell: 0.008, rough: 0.018, split: 0.45 };
const inS = ([u, o]) => { const [x, , z] = T.at(u, o, 0), d = [x - S.x, z - S.z]; return [d[0] * S.t[0] + d[1] * S.t[1], d[0] * S.n[0] + d[1] * S.n[1]]; };
function block(m) {
  const head = TOP - 0.1, flat = (a, b) => [[a, head], [b, head]], W = 4.9, D = 7.41, BK = between(T, SE, SW);
  laidWall(m, S, { u0: 0, u1: W, y0: FOOT, top: flat(0, W) }, { stone: STONES, holes: [lightPane(0.9, 2.45, 7.33, 8.25, WHITE, { style: { split: [0.56] }, frame: 0.07, deep: 0.07, ledge: SILL })] }, 1, 3);
  laidWall(m, A, { u0: D - 0.34, u1: D, y0: FOOT, top: flat(D - 0.34, D) }, { stone: STONES }, 1, 4); laidWall(m, A, { u0: 0, u1: D - 0.34, o: -0.03, y0: FOOT, top: flat(0, D - 0.34) }, { look: LIME, holes: [lightPane(1.55, 2.7, 7.4, 8.35, WHITE, { style: { split: [0.5] }, ledge: SILL }), lightPane(0.12, 0.8, 6.0, 6.9, DARK)] }, 1, 5);
  laidWall(m, BK, { u0: 0, u1: 4.94, y0: FOOT, top: flat(0, 4.94) }, { look: LIME }, 1, 7);
  hollowLid(m, S, [NW, NE, SE, SW].map(inS), [], { y0: TOP - 0.23, y1: TOP, out: 0.2, look: WHITE }); m.flat(T, [NW, NE, SE, SW].map((p) => [...p, TOP - 0.05]), [0, 0, 1], { ...FELT, whole: true });
  dish(m);
  // the pale pole at the offices' corner, a yellow notice round it at head height (P219, P1600)
  const [x, , z] = T.at(17.82, -25.97, 0); telegraphPole(m, [x, z], FOOT, 10.55, { look: { ...POLE, whole: true }, r: 0.085, turn: 0.5 }); if (m.level > 1) m.mesh.bar([x, 5.75, z], [x, 6.15, z], 0.095, gloss(0xd9c22e, 'yellow'), 12);
  // the low part behind it, up against the room behind Spanish Ledge
  const q = { u0: -0.35, u1: 3.9, o0: -16.2, o1: -13.1 }; laidFlank(m, L, q.u1, 1, { o0: q.o0, o1: q.o1, y0: FOOT, top: 6.86 }, { look: LIME }, 9); laidFlank(m, L, q.u0, -1, { o0: q.o0, o1: q.o1, y0: FOOT, top: 6.86 }, { look: LIME }, 10);
  fasciaLid(m, L, { ...q, u0: q.u0 - 0.08, u1: q.u1 + 0.08, y: 6.99, deep: 0.16, look: GREY, felt: FELT });
}
// The big grey dish on a pole at the alley's edge of the roof, turned away to the south-east, so that the street sees its back (P219)
function dish(m) {
  if (m.level < 1) return; const c = A.at(7.0, 0.1, 9.08); m.mesh.bar(A.at(7.0, 0.1, 8.0), A.at(7.0, 0.1, 9.05), 0.03, GREY, 6);
  feedDish(m, c, [0.54, 0.45, 0.84], 0.38, { look: gloss(0x8f8a84, 'grey'), iron: GREY });
}

// The low flat roof behind Spanish Ledge's farther house
function low(m) {
  const u0 = 6.14, u1 = 12.85, o0 = -13.75, top = 6.9, ring = [[u0, -11.92], [u0, o0], [u1, o0], [u1, -8.42], [6.62, -8.42], [6.62, -11.92]];
  laidWall(m, L.back(0, 0), { u0: -u1, u1: -u0, o: -o0, y0: FOOT, top: [[-u1, top], [-u0, top]] }, { look: CREAM, holes: [{ u0: -11.2, u1: -10.3, y0: 4.55, y1: 6.55, style: 'door', leaf: 'boards', paint: GREY, frame: WHITE, sill: false, step: false, deep: 0.1 }, lightPane(-9.2, -7.8, 5.45, 6.45, WHITE, { style: { split: [0.5] }, ledge: SILL })] }, 1, 13);
  laidFlank(m, L, u1, 1, { o0, o1: -8.42, y0: FOOT, top }, { look: CREAM }, 15); laidFlank(m, L, u0, -1, { o0, o1: -13.0, y0: FOOT, top }, { look: CREAM }, 17);
  hollowLid(m, L, ring, [[u0, 6.62, o0, -11.92], [6.62, u1, o0, -8.42]], { y0: top - 0.08, y1: 7.05, out: 0.07, look: WHITE, felt: PALE, grime: [[0x9a9a94, 0x8b8a83], 0.45], seed: 3 });
}

// The slated house behind The Galley, its north slope redder than its south one, and a strip of flat roof along its foot
const R = new Frame(302.3, -524.2, -8, -1.3), H = between(R, [0, -3.15], [6.9, -2.78]);
const SLATES = { slate: [0x6d6a64, 0x77736b, 0x635f59, 0x7f7a70], growth: [0x8e8565, 0x9b9070, 0x7b7660], wide: 0.25, gauge: 0.17, vary: 0.2, grown: lichen({ ridge: 0.3, all: 0.2, long: 6.9, seed: 6 }) };
function slated(m) {
  const u0 = -0.1, u1 = 6.9;
  gabledBlock(m, H, { u0, u1, ridge: [0, 9.02], front: { o: 1.75, eave: [1.95, 7.81] }, back: { o: -1.5, eave: [-1.68, 7.91] }, foot: FOOT, over: [0, 0.06], cover: of('slate', 0x6b675f), slates: SLATES, crest: of('concrete', 0x77736a), spout: GREY, seed: 23, walls: { front: { look: CREAM }, back: { look: CREAM }, left: { look: CREAM }, right: { look: LIME } } });
  m.skylight(H, { u0: 3.3, u1: 3.8, mid: 0, ridge: 9.02, o: -1.68, y: 7.91, from: 0.35, to: 0.9 });
  laidStack(m, R, { u0: 6.25, u1: 6.85, o0: -2.2, o1: -1.45, y0: 7.9, y1: 9.7 }, { look: LIME }, { look: of('concrete', 0xa09b90) }, [[6.55, -2.02, 'red'], [6.55, -1.64, 'red']], of('render', 0xd3cbbb), 29); if (m.level > 1) m.mesh.bar(R.at(6.3, -1.5, 9.6), R.at(6.3, -1.5, 11.1), 0.02, GREY, 5);
  const q = { u0: -0.1, u1: 7.0, o0: -6.5, o1: -4.5 }; laidWall(m, R.back(0, 0), { u0: -q.u1, u1: -q.u0, o: -q.o0, y0: FOOT, top: [[-q.u1, 6.3], [-q.u0, 6.3]] }, { look: CREAM, holes: [lightPane(-3.2, -2.1, 5.0, 5.95, WHITE, { style: { split: [0.5] }, ledge: SILL }), { u0: -1.5, u1: -0.65, y0: 4.35, y1: 6.2, style: 'door', leaf: 'boards', paint: GREY, frame: WHITE, sill: false, step: false, deep: 0.1 }] }, 1, 31);
  for (const [u, way] of [[q.u0, -1], [q.u1, 1]]) laidFlank(m, R, u, way, { o0: q.o0, o1: q.o1, y0: FOOT, top: 6.3 }, { look: CREAM }, 33 + way); fasciaLid(m, R, { ...q, o0: q.o0 - 0.08, u0: q.u0 - 0.08, u1: q.u1 + 0.08, y: 6.42, deep: 0.16, look: GREY, felt: FELT });
}

export const SILVER_STREET_TOP = { 992434211: built(block), 992434204: built(low), 992434205: built(slated) };

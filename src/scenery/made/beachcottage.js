// Beach Cottage and Shoreline, one long low granite house by the sand track at Old Grimsby, Tresco, with Shoreline's new wing of silvered boards at its far end: a glazed gable set back behind a balcony under the slates.
// Read from P1323, P1221, P1305 and P276, solved together with the laser survey (photo-tools/house). u runs along the side with the porch from the gable on the lane, o out from it to the garden. Metres over mean sea.
// Judged, not seen: the whole back towards School Green's lane, the right-hand end behind its palms, what is under the balcony.
import { block, timber } from '../kit.js';
import { Frame } from '../parts.js';
import { POINTING, lichen } from '../recipes.js';
import { built, gloss, hexes, of, outward } from '../kit/basics.js';
import { dressedWall, gabled, wing } from '../kit/bodies.js';
import { stack } from '../kit/chimneys.js';
import { dish, nameplate } from '../kit/fittings.js';
import { slatArmchair } from '../kit/furniture.js';
import { thinRails } from '../kit/metal.js';
import { slatePitch } from '../kit/roofs.js';
import { post, wallFlank } from '../kit/walls.js';
import { halfDoor, hungSash, lightPane } from '../kit/windows.js';
import { beachTerrace, shorelineGarden } from './schoolgreengarden.js';

export const BEACH = [-682.90, -5552.44, 0.7933, -0.6088];
const FOOT = 2.3, O = -2.37, K = 9.29, END = 20.05, REAR = -4.93, MID = 18.05, HALF = 2.1, LOW = MID - HALF, FACE = 4.4, SET = 3.0, DECK = 5.31;
const WHITE = gloss(0xefeeea), BLUE = gloss(0x8fb6cf), BLACK = gloss(0x24262a, 'black'), SLATE_SILL = of('slate', 0x727b80), BEAM = of('concrete', 0xa3927c), OAK = 0x7c7268;
const STONE = { tones: hexes([0x91867a, 0x82786b, 0x9d9284, 0x776e63, 0x8d806f, 0xa69c8e, 0x7f7162]), look: of('coursed', 0x897e6f), mortar: POINTING.tan, high: [0.12, 0.34], long: [0.17, 0.66], split: 0.3, rag: 0.04, joint: 0.006, swell: 0.012, rough: 0.008, vary: 0.26 };
const PALE = { ...STONE, tones: hexes([0xa69780, 0x978a77, 0xb2a590, 0xa28c70, 0x8f8475, 0xb8ad9b]), look: of('coursed', 0x9d907b) };
const COVER = of('slate', 0x59666b), SLATE = { slate: [0x5a6669, 0x5f6b6e, 0x556164, 0x64706f], growth: [0x6d7a78, 0x76827c], wide: 0.25, gauge: 0.16, vary: 0.08 }, grown = () => 0;
const RED = of('concrete', 0xb4532f), VERGE = { look: of('slate', 0x4c565c), high: 0.2 }, FASCIA = of('render', 0xdcdad3), POT = of('concrete', 0x9a4a34), RENDER = { look: of('render', 0xb9b09c) }, SLAB = of('render', 0xb5ad9b);
const SILVER = { boards: { tones: [0x8f857a, 0x998e82, 0x85796f, 0xa3988c, 0x8a7a6c], look: of('boards', 0x8f857a), wide: 0.11 } }, WARM = { boards: { tones: [0xa87a4e, 0x9c7048, 0xb58656, 0x8f684a], look: of('boards', 0xa0764f), wide: 0.11 } }, CEDAR = of('boards', 0xa9743f);
const white = (a, b, c, d, more) => hungSash(a, b, c, d, WHITE, { ledge: SLATE_SILL, deep: 0.1, frame: 0.09, ...more }), blue = (a, b, c, d, split = [0.5]) => lightPane(a, b, c, d, BLUE, { style: { split }, ledge: SLATE_SILL, deep: 0.1 });
const bsash = (a, b, c, d) => hungSash(a, b, c, d, BLUE, { ledge: SLATE_SILL, deep: 0.1, frame: 0.08 });
const where = () => new Frame(...BEACH);

function cottage(m) {
  const f = where(), roof = { ridge: [O, 8.57], foot: FOOT, cover: COVER, slates: { ...SLATE, grown }, crest: RED };
  gabled(m, f, { ...roof, u0: 0, u1: K, front: { o: 0, eave: [0.14, 6.6] }, back: { o: REAR, eave: [-5.07, 6.45] }, over: [0.06, 0], barge: VERGE, fascia: FASCIA, seed: 11, walls: {
    front: { stone: STONE, block: BEAM, holes: [white(2.38, 3.12, 5.55, 6.42), white(7.0, 7.66, 5.5, 6.4), lightPane(5.5, 6.1, 5.98, 6.42, WHITE, { ledge: SLATE_SILL }), white(2.33, 3.17, 3.68, 4.62)], blocks: [[2.1, 3.4, 4.63, 4.88]] },
    back: { stone: STONE, holes: [white(1.8, 2.6, 5.5, 6.35), white(6.2, 7.0, 5.5, 6.35), halfDoor(4.1, 5.0, 3.1, 5.05, WHITE), white(1.9, 2.7, 3.8, 4.7), white(6.3, 7.1, 3.8, 4.7)] },
    left: { stone: STONE, block: BEAM, holes: [white(-2.95, -2.1, 5.73, 7.1), white(-3.62, -3.0, 3.72, 4.52, { ledge: of('slate', 0x6f7f80) }), white(-1.76, -1.16, 3.72, 4.52, { ledge: of('slate', 0x6f7f80) })], blocks: [[-3.12, -1.9, 7.11, 7.44], [-3.8, -2.75, 4.53, 4.75], [-1.95, -0.95, 4.53, 4.75]] } } });
  stack(m, f, { u0: 0.0, u1: 0.58, o0: O - 0.36, o1: O + 0.36, y0: 8.1, y1: 8.82 }, { stone: { ...STONE, high: [0.16, 0.3], long: [0.3, 0.7] } }, { look: of('concrete', 0xa2988a), high: 0.2, hip: 0.1, over: 0.02 }, [], POT, 21);
  stack(m, f, { u0: 8.3, u1: 8.9, o0: O - 0.3, o1: O + 0.3, y0: 8.2, y1: 8.93 }, RENDER, { look: SLAB, high: 0.12, over: 0.14 }, [[8.6, O, 'red']], POT, 23);
  // the porch, a lean-to of bare cement: its door looks along the house to the lane
  const P = [4.17, 6.05, 1.6], CEMENT = of('render', 0x8f897f), rise = [[0, 5.5], [P[2], 4.84]];
  slatePitch(m, f, { u0: P[0] - 0.12, u1: P[1] + 0.12, top: [0.02, 5.57], foot: [P[2] + 0.16, 4.83], kind: SLATE, grown, seed: 27, spout: BLACK, fascia: BLACK });
  m.wall(f, { u0: P[0], u1: P[1], o: P[2], y0: FOOT, top: [[P[0], 4.8], [P[1], 4.8]], look: CEMENT, holes: [lightPane(4.72, 5.5, 3.72, 4.7, WHITE, { ledge: null })] });
  wallFlank(m, f, P[0], -1, { o0: 0, o1: P[2], y0: FOOT, top: rise, look: CEMENT, holes: [{ u0: 0.3, u1: 1.3, y0: 3.14, y1: 4.98, style: 'door', leaf: 'farm', paint: WHITE, frame: WHITE, sill: false, deep: 0.05 }] }); wallFlank(m, f, P[1], 1, { o0: 0, o1: P[2], y0: FOOT, top: rise, look: CEMENT });
  if (m.level < 2) return;
  const g = outward(f, 0, -1), S = Math.sign(g.s), a = S * -0.8, b = S * -0.08; nameplate(m, g.g, Math.min(a, b), Math.max(a, b), 4.55, 4.7, [['beach cottage', 4.595, 0.58]], 0.06);
  m.pipe(f, 0.1, 0.02, FOOT + 0.5, 6.5, BLACK); m.pipe(f, 6.0, 1.62, FOOT + 0.6, 4.8, BLACK); m.box(f, 1.1, 1.24, 0, 0.05, 4.52, 4.66, of('render', 0x9aa09c));
  const bar = (p, q, r) => m.mesh.bar(f.at(...p), f.at(...q), r, BLACK, m.level > 2 ? 9 : 6); bar([3.98, 0.1, 2.9], [3.98, 0.1, 6.15], 0.055); bar([3.98, 0.1, 6.12], [4.22, 0.24, 6.45], 0.055); bar([4.22, 0.24, 6.42], [4.3, 0.27, 7.0], 0.055); bar([3.98, 0.08, 4.5], [4.16, 0.08, 4.5], 0.05);
}

function shoreline(m) {
  const f = where(), near = m.level > 2, ROOF = { ridge: [O, 8.57], foot: FOOT, cover: COVER, slates: { ...SLATE, grown }, crest: RED };
  gabled(m, f, { ...ROOF, u0: K, u1: END, front: { o: 0, eave: [0.12, 6.52] }, back: { o: REAR, eave: [-5.05, 6.42] }, over: [0, 0.16], barge: { look: of('boards', OAK), high: 0.2 }, seed: 31, walls: { back: { stone: PALE, holes: [blue(11, 11.8, 5.5, 6.35), blue(13.6, 14.4, 5.5, 6.35), halfDoor(12.2, 13.1, 2.95, 4.95, BLUE), blue(15.5, 16.6, 3.7, 4.8)] }, right: SILVER } });
  const line = 8.57 - (2.05 / 2.49) * 2.37 - 0.05; dressedWall(m, f, { u0: K, u1: LOW, o: 0, y0: FOOT, top: [[K, line], [LOW, line]] }, { stone: PALE, block: BEAM, holes: [bsash(10.65, 11.37, 5.46, 6.4), bsash(13.4, 14.12, 5.46, 6.4), bsash(10.75, 11.47, 3.9, 5.02), halfDoor(12.3, 13.05, 2.95, 5.02, BLUE), bsash(13.5, 14.2, 3.9, 5.02)], blocks: [[10.5, 11.7, 5.03, 5.3], [12.1, 13.2, 5.03, 5.28], [13.3, 14.45, 5.03, 5.3]] }, 1, 33);
  if (m.level > 1) m.box(f, K, LOW, 0, 0.08, 6.38, 6.5, BLACK, { under: true });
  stack(m, f, { u0: 19.0, u1: 19.6, o0: O - 0.3, o1: O + 0.3, y0: 8.2, y1: 8.82 }, RENDER, { look: SLAB, high: 0.12, over: 0.13 }, [[19.3, O, 'red']], POT, 37);
  // the wing: boards to both sides, its gable open under the slates
  wing(m, f, { way: 1, mid: MID, half: HALF, from: -1.85, to: FACE, top: 8.215, eave: [HALF + 0.18, 6.32], foot: FOOT, cover: COVER, slates: { ...SLATE, grown }, crest: RED, barge: { look: of('boards', OAK), high: 0.3 }, over: 0.16, seed: 41, walls: { low: { ...SILVER, foot: 4.79 }, end: { open: true, look: CEDAR } } });
  { const { g, s } = outward(f, MID + HALF, 1), E = 6.28, q = (a, b, y) => { const lo = Math.min(s * a, s * b), hi = Math.max(s * a, s * b); dressedWall(m, g, { u0: lo, u1: hi, y0: y, top: [[lo, E], [hi, E]] }, SILVER, s, 45); }; q(0, SET, FOOT); q(SET, FACE, 5.02); }
  for (const [u, way, holes] of [[LOW, -1, [lightPane(0.3, 2.72, 2.95, 4.74, BLUE, { style: { split: [0.36, 0.7] }, ledge: null, deep: 0.06 })]]]) { const { g, s } = outward(f, u, way), q = (a, b) => [Math.min(s * a, s * b), Math.max(s * a, s * b)], [a, b] = q(0, SET); dressedWall(m, g, { u0: a, u1: b, y0: FOOT, top: [[a, 4.8], [b, 4.8]] }, { ...SILVER, holes }, s, 43); }
  const head = (u) => 8.02 - Math.abs(u - MID) * 0.835; dressedWall(m, f, { u0: LOW, u1: MID + HALF, o: SET, y0: 5.2, top: [[LOW, head(LOW)], [MID, 8.02], [MID + HALF, head(LOW)]] }, { ...SILVER, holes: [lightPane(17.05, 17.4, DECK + 0.05, 7.25, BLUE, { deep: 0.05 }), lightPane(17.4, 18.3, DECK + 0.03, 7.25, BLUE, { deep: 0.05, frame: 0.17 }), lightPane(18.3, 18.68, DECK + 0.05, 7.1, BLUE, { deep: 0.05 })] }, 1, 47);
  dressedWall(m, f, { u0: LOW, u1: MID + HALF, o: SET, y0: FOOT, top: [[LOW, 5.1], [MID + HALF, 5.1]] }, { ...WARM, holes: [lightPane(16.5, 17.7, 3.5, 4.85, BLUE, { style: { split: [0.5] } })] }, 1, 49);
  const wood = (a, b, c, d, e, g, way = 'y') => post(m, f, a, b, c, d, e, g, OAK, way), HI = MID + HALF; m.box(f, LOW, HI, SET, FACE + 0.08, 5.12, DECK, of('boards', 0x877c70), { back: true, under: true }); m.box(f, LOW - 0.04, HI + 0.04, FACE, FACE + 0.1, 5.0, 5.25, timber(f, OAK, 'u', 2), { back: true, under: true });
  for (const u of [LOW - 0.02, HI - 0.14]) wood(u, u + 0.16, FACE - 0.1, FACE + 0.06, FOOT, 6.3); // the corner posts, from the ground to the eaves
  for (const [u, way] of [[LOW + 0.03, 1], [HI - 0.03, -1]]) { const { g, s } = outward(f, u, way), a = Math.min(s * SET, s * FACE), b = Math.max(s * SET, s * FACE); m.wall(g, { u0: a, u1: b, y0: DECK, top: [[a, 6.25], [b, 6.25]], look: SILVER.boards.look }); }
  if (m.level < 1) return;
  wood(MID + 0.12, MID + 0.26, FACE - 0.08, FACE + 0.06, 5.25, 6.46); thinRails(m, f, [[LOW + 0.14, FACE], [HI - 0.14, FACE]], DECK + 0.05, 6.33, gloss(0x6f6c68, 'grey'), 0.115); m.box(f, LOW + 0.1, HI - 0.1, FACE - 0.04, FACE + 0.05, 6.3, 6.35, timber(f, OAK, 'u', 4), { back: true, under: true });
  if (m.level < 2) return;
  wood(MID - 0.12, MID + 0.12, SET, FACE + 0.22, 7.62, 7.9, 'o'); slatArmchair(m, f, 16.7, 3.55, DECK, 0.25); slatArmchair(m, f, 19.3, 3.6, DECK, -0.3);
  const R = outward(f, HI, 1), L = outward(f, LOW, -1); m.pipe(R.g, R.s * 1.9, 0.02, FOOT + 0.4, 6.2, BLACK); m.pipe(L.g, L.s * 2.85, 0.02, FOOT + 0.4, 6.2, BLACK); dish(m, R.g, R.s * 1.0, 0.02, 5.7, of('render', 0xcfc8cc), 0.45, 0.9 * R.s);
  block(m, f, LOW - 0.35, LOW + 0.0, 0.2, 2.8, 2.6, 2.75, of('concrete', 0xb9a684), { back: true });
}

export const BEACH_COTTAGE = { 493870420: built(cottage, beachTerrace), 232633914: built(shoreline, shorelineGarden) };

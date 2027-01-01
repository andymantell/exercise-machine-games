// The pale house alone on the hill west of Church Quay, Bryher (OpenStreetMap 232461605): two wings side by side with their gables to the sea, a range between them set back, all under dark slates.
// Its roofs are the laser survey's, which one plan fits within 6 cm; P134 (from the water off the quay, 8 pixels to a metre), P145 (from the beach, 9, its upper half), P176 and P177 (over the channel from Tresco, 4) and P153 (from the north-east, 4) were each fitted to them and come out within about 1 pixel.
// M: u runs from the land to the sea (east), o out to the south. Heights are metres over mean sea.
// From the photographs: both gables, two windows in the south one, the wide pale glass doors in the north one, the small dark window between, the south side's three openings, black gutters, slates that stop at a thin dark edge.
// Judged: how the windows are divided, the whole north and west side (P153 shows only that the north wall is pale), the low part on the west, which only the survey shows, and its door.
import { Frame } from '../parts.js';
import { lichen } from '../recipes.js';
import { built, gloss, of, outward } from '../kit/basics.js';
import { feltedSlope } from '../kit/roofs.js';
import { gabledBlock, gabledCross, pentBlock } from '../kit/walls.js';
import { casement, sillsAt } from '../kit/windows.js';

const M = new Frame(-2123, -4961, 0.9902, 0.1395), WHITE = gloss(0xeeeeea), BLACK = gloss(0x25272b, 'black'), LIME = of('render', 0xe3dccb), EDGE = of('concrete', 0x4a4a50), CREST = of('concrete', 0x3c3c43), LEAD = of('concrete', 0x85888a);
const SLATE = { slate: [0x45464f, 0x3f404a, 0x4c4d55, 0x484850], growth: [0x5b5c5c, 0x626259] }, COVER = of('slate', SLATE.slate[0]), slates = (seed) => ({ ...SLATE, wide: 0.27, gauge: 0.21, thick: 0.014, vary: 0.06, grown: lichen({ ridge: 0.06, all: 0.02, seed }) });
const some = (m, list) => (m.level > 0.5 ? list : []), roof = (seed) => ({ cover: COVER, slates: slates(seed), crest: CREST, barge: { look: EDGE, high: 0.1 }, spout: BLACK, fascia: BLACK, seed });
const light = (u0, u1, y0, y1, split = [], more = {}) => casement(u0, u1, y0, y1, { split, ...more }, { paint: WHITE, frame: 0.06, deep: 0.1 }), glass = (u0, u1, y0, y1, split) => light(u0, u1, y0, y1, split, { curtains: false });

function house(m) {
  const south = { ridge: [3.16, 24.4], half: 2.66, eave: 22.55 }, north = { ridge: [-4.71, 23.8], half: 2.15, eave: 21.76 }, sides = ({ ridge: [o], half, eave }) => ({ front: { o: o + half, eave: [o + half + 0.12, eave] }, back: { o: o - half, eave: [o - half - 0.12, eave] } });
  const two = [light(3.94, 4.64, 21.2, 22.4, []), light(1.66, 2.44, 21.2, 22.4, [])], sunny = [glass(-3.2, -1.8, 20.35, 22.3, [0.5]), glass(1.25, 2.55, 20.35, 22.3, [0.5]), light(5.1, 5.9, 21.2, 22.3, [])];
  gabledBlock(m, M, { u0: -4.71, u1: 6.81, ridge: south.ridge, ...sides(south), foot: 18.9, over: [0.1, 0.1], ...roof(3), walls: { front: { look: LIME, holes: some(m, sunny) }, back: { look: LIME, holes: [] }, left: { look: LIME, holes: [] }, right: { look: LIME, holes: some(m, two) } } });
  const wide = glass(-6.25, -3.05, 19.75, 22.02, [0.25, 0.5, 0.75]);
  gabledBlock(m, M, { u0: -5.67, u1: 3.29, ridge: north.ridge, ...sides(north), foot: 18.6, over: [0.1, 0.1], ...roof(5), walls: { front: { look: LIME, holes: [] }, back: { look: LIME, holes: some(m, [light(-3.9, -2.9, 20.5, 21.5, [0.5]), light(0.2, 1.2, 20.5, 21.5, [0.5])]) }, left: { look: LIME, holes: some(m, [light(-5.3, -4.1, 20.6, 21.9, [0.5])]) }, right: { look: LIME, holes: some(m, [wide]) } } });
  gabledCross(m, M, { way: -1, mid: -1.23, half: 2.91, from: 3.1, to: -4.72, top: 24.4, eave: [3.03, 22.12], foot: 18.7, ...roof(7), over: 0.06, walls: { high: { look: LIME, holes: some(m, [glass(-1.93, -1.4, 21.2, 21.94, [])]) }, low: { look: LIME, holes: some(m, [light(-1.9, -0.7, 20.6, 21.8, [0.5])]) }, end: { look: LIME, foot: 21.9, holes: [] } } });
  sillsAt(m, M, 3.16 + 2.66, sunny.slice(2), LEAD); const { g, s } = outward(M, 6.81, 1); sillsAt(m, g, 0, two.map((h) => ({ ...h, u0: Math.min(s * h.u0, s * h.u1), u1: Math.max(s * h.u0, s * h.u1) })), LEAD);
}

// The low part under the south wing's west gable: a flat roof with hardly a fall
function west(m) {
  const { g, s } = outward(M, -4.71, -1), [u0, u1] = [s * 0.8, s * 4.72].sort((p, q) => p - q), mid = (u0 + u1) / 2, LID = of('concrete', 0x77797c), wall = (holes = []) => ({ look: LIME, holes: some(m, holes) });
  pentBlock(m, g, { u0, u1, high: [0, 22.5], low: [1.72, 22.3], foot: 18.9, over: [0.1, 0.1, 0, 0.12], cover: LID, verge: WHITE, deep: 0.16, seed: 11, lay: (M2, f, { u0: a, u1: b, rows: [p, q] }) => feltedSlope(M2, f, [[a, ...p], [b, ...p], [b, ...q], [a, ...q]], { out: [0, 1], look: LID, edge: WHITE, deep: 0.14, thick: 0.02, seed: 11 }), walls: { front: wall([{ u0: mid - 0.5, u1: mid + 0.45, y0: 20.2, y1: 22.15, style: 'door', leaf: 'half', paint: WHITE, frame: WHITE, sill: false, step: false, deep: 0.1 }]), left: wall(), right: wall() } });
}

export const BRYHER_HILL_HOUSE = { 232461605: built(house, west) };

// The gabled house on the slope at Porthmellon, St Mary's (OpenStreetMap 232699472): P84, from the air and far off (about 7 pixels to a metre), with the laser survey, solved together within 2 pixels.
// A white upper storey under a shallow grey roof, its gable to the road; a dark railed balcony across it and round the south-east side; a brown lower storey, and a white garage beside it with a railed terrace on its roof (the survey has that roof at 17.8 m, P84 the posts and rail over it).
// u runs along the front on the road from the south-east, o out to the road. Heights are above mean sea level.
// Judged, as P84 is too blurred to say: what the lower storey is built of, the bars of the windows, the rails' pattern; and the back and south-east side, which it does not show.
import { Frame, lin } from '../parts.js';
import { granite, lichen } from '../recipes.js';
import { built, gloss, of } from '../kit/basics.js';
import { downpipe } from '../kit/fittings.js';
import { squareRails } from '../kit/porches.js';
import { flatBlock, gabledBlock } from '../kit/walls.js';

const F = new Frame(811.65, -564.64, -0.4768, -0.879), L = 8.4, MID = 4.2, D = -11.6, FOOT = 14.6, DECK = 20.1, TOP = 24.77, EAVE = 23.0;
const WHITE = of('render', 0xe9eaea), UPVC = gloss(0xf2f3f2), DARK = gloss(0x3a2b2b, 'brown'), COVER = of('slate', 0x62646b), TONES = [0x676970, 0x5f6168, 0x6e7076, 0x595b62], STONE = { tones: [0x79685f, 0x86746a, 0x6c5c54, 0x917f73, 0x746259].map(lin), look: of('rubble', 0x79685f), swell: 0 };
const pane = (u0, u1, y0, y1, split = [], more = {}) => ({ u0, u1, y0, y1, style: { split: split.map((s) => (s - u0) / (u1 - u0)) }, make: 'casement', paint: UPVC, frame: 0.065, deep: 0.1, ajar: false, sill: false, ledge: UPVC, ...more });
const glass = (u0, u1, y0, y1) => ({ u0, u1, y0, y1, style: 'door', leaf: 'glazed', leaves: 2, paint: UPVC, deep: 0.1, sill: false, step: false });

function house(m) {
  const some = m.level > 0.5, fine = m.level > 1, g = F.across(MID, 0, -1), l = (v) => (some ? v : []), turn = (h) => ({ ...h, u0: MID - h.u1, u1: MID - h.u0 });
  gabledBlock(m, g, { u0: D, u1: 0, ridge: [0, TOP], front: { o: MID, eave: [MID + 0.3, EAVE] }, back: { o: MID - L, eave: [-MID - 0.3, EAVE] }, foot: FOOT, over: [0.25, 0.3], cover: COVER, slates: { slate: TONES, growth: [0x7d7b70, 0x85806a], grown: lichen({ ridge: 0.2, all: 0.05, seed: 2 }), wide: 0.3, gauge: 0.22 }, crest: of('concrete', 0x5d5f65), spout: UPVC, fascia: UPVC, barge: { look: UPVC, high: 0.2 }, seed: 4, walls: {
    right: { look: WHITE, holes: l([pane(0.6, 2.3, 21.3, 22.65, [1.15, 1.75]), glass(3.35, 4.4, 20.15, 22.6), pane(5.3, 7.0, 21.3, 22.65, [5.85, 6.45])].map(turn)) }, left: { look: WHITE, holes: l([pane(1.6, 3.0, 21.3, 22.4, [2.3]), { ...glass(5.0, 5.9, 20.0, 22.1), leaves: 1 }].map(turn)) },
    front: { look: WHITE, holes: l([glass(-3.2, -1.8, 20.15, 22.3), pane(-7.4, -6.0, 21.2, 22.4, [-6.7])]) }, back: { look: WHITE, holes: l([{ ...glass(-7.2, -6.3, 17.95, 19.95), leaves: 1 }, pane(-8.6, -7.4, 21.2, 22.3, [-8.0])]) } } });
  if (some) { const r = F.across(MID, 0, 1); m.skylight(r, { u0: 4.9, u1: 5.9, mid: 0, ridge: TOP, o: 4.5, y: EAVE, from: 0.42, to: 0.66, sash: UPVC }); }
  // the brown lower storey, set a little proud of the white one, with what can be made out in it
  const low = { u0: 0, u1: L, o: 0.06, y0: FOOT, top: [[0, 19.95], [L, 19.95]], holes: l([pane(0.95, 2.35, 18.3, 19.6, [1.65], { deep: 0.05 }), pane(5.9, 7.1, 18.5, 19.6, [6.5], { deep: 0.05 }), { u0: 6.2, u1: 7.15, y0: 15.3, y1: 17.35, style: 'door', leaf: 'half', paint: UPVC, frame: UPVC, deep: 0.05, sill: false, step: false }]) };
  if (fine) granite(m, F, low, 'coursed', { ...STONE, seed: 6 }); else m.wall(F, { ...low, look: STONE.look });
  const side = F.across(-0.06, 0, -1); m.wall(side, { u0: D, u1: 0.06, y0: FOOT, top: [[D, 19.95], [0.06, 19.95]], look: STONE.look, holes: l([pane(-4.2, -3.0, 18.2, 19.4, [-3.6], { deep: 0.05 })]) });
  // the balcony, its white pier and dark posts
  const box = (a, b, p, q, y, z, look) => m.box(F, a, b, p, q, y, z, { ...look, whole: true }, { under: true, back: true }); box(-1.35, L, 0, 1.3, 19.9, DECK, DARK); box(-1.35, 0, -7, 0, 19.9, DECK, DARK); box(4.0, 4.4, 0.85, 1.25, FOOT, 19.9, WHITE); for (const [u, o] of [[-1.25, 1.2], [L - 0.12, 1.2], [-1.25, -6.9], [-1.25, -3]]) box(u - 0.07, u + 0.07, o - 0.07, o + 0.07, FOOT, 19.9, DARK);
  if (some) squareRails(m, F, [[L - 0.06, 0.05], [L - 0.06, 1.24], [-1.29, 1.24], [-1.29, -6.95], [-0.05, -6.95]], DECK, { high: 0.98, gap: 0.085, tones: [0x3d2e2d, 0x453534, 0x362827] }); else box(-1.35, L, 1.2, 1.3, DECK, 21.0, DARK);
  if (fine) { downpipe(m, F, L - 0.14, 0, 20.1, 22.7, UPVC); downpipe(m, F.across(L, 0, 1), 11.4, 0, 17.6, 22.8, UPVC); }
}
// The garage, its wide door to the road, and the terrace on its roof behind white posts.
function garage(m) {
  const at = (u, o) => { const p = F.at(u, o, 0); return [p[0], p[2]]; }, U = 12.1, B = -7.6, some = m.level > 0.5;
  flatBlock(m, [at(L, -0.6), at(U, -0.6), at(U, B), at(L, B)], { y0: FOOT, top: 17.85, look: WHITE, sunk: 0.05, cope: of('concrete', 0xb9b8b2), roof: of('concrete', 0x8f8c84), walls: [{ holes: (s) => (some ? [{ u0: 0.55, u1: s.long - 0.45, y0: 15.2, y1: 17.35, style: 'door', leaf: 'garage', straps: false, paint: UPVC, frame: UPVC, deep: 0.12, sill: false, step: false }] : []) }, {}, {}, { none: true }] });
  const b = (a, c, p, q, y, z) => m.box(F, a, c, p, q, y, z, { ...WHITE, whole: true }, { under: true, back: true }); for (const u of [L + 0.02, 10.2, U - 0.28]) b(u, u + 0.28, -0.9, -0.62, 17.9, 18.9); for (const o of [-3.2, -5.5, B]) b(U - 0.28, U, o, o + 0.28, 17.9, 18.9); // the piers round its terrace, and the two rails between them
  for (const y of some ? [18.4, 18.86] : [18.86]) { b(L, U, -0.8, -0.72, y, y + 0.1); b(U - 0.18, U - 0.1, B, -0.7, y, y + 0.1); }
}
export const PORTHMELLON_SLOPE = { 232699472: built(house, garage) };

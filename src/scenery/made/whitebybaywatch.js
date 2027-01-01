// The small white house behind Baywatch at Old Grimsby, Tresco: two storeys of smooth white render under plain dark slates, a flue and a roof window on the side to the south.
// Read from P1345 (over Lighthouse Cottage's roof), P87 and P106 (from the air), where it is small, with the map's outline and the laser survey. u runs along its south side from the west, o out from it, metres over mean sea.
// Judged, not seen: everything below the upper windows, hidden behind shrubs in every photograph, and its north side; they are plain.
import { Frame } from '../parts.js';
import { lichen } from '../recipes.js';
import { built, gloss, of } from '../kit/basics.js';
import { stoveFlue } from '../kit/metal.js';
import { gabledBlock } from '../kit/walls.js';
import { lightPane } from '../kit/windows.js';

const AT = [-716.2, -5669.2, 0.9501, -0.3121], FOOT = 3.1, L = 7.37, D = -5.06, MID = -2.45;
const WHITE = { look: of('render', 0xf0f0ec) }, FRAME = gloss(0x5c5f62, 'grey'), DARK = gloss(0x24272b, 'black');
function house(m) {
  const f = new Frame(...AT);
  gabledBlock(m, f, { u0: 0, u1: L, ridge: [MID, 9.5], front: { o: 0, eave: [0.15, 7.52] }, back: { o: D, eave: [D - 0.15, 7.45] }, foot: FOOT, cover: of('slate', 0x3c424b), slates: { slate: [0x3a4049, 0x424851, 0x333942, 0x4a4f57], growth: [0x6e6a58, 0x7a7050], wide: 0.28, gauge: 0.19, vary: 0.12, grown: lichen({ ridge: 0.15, all: 0.02, long: L, seed: 3 }) }, crest: of('concrete', 0x6a5f48), over: [0.06, 0.06], barge: { look: of('slate', 0x4a4f55), high: 0.08 }, fascia: DARK, spout: DARK, seed: 7, walls: {
    front: { ...WHITE, holes: [lightPane(0.55, 1.0, 5.85, 6.55, FRAME, { ledge: null }), lightPane(4.7, 6.2, 5.75, 6.75, FRAME, { style: { split: [0.34, 0.67] }, ledge: null })] }, back: WHITE, left: WHITE, right: WHITE } });
  m.skylight(f, { u0: 4.55, u1: 5.15, mid: MID, ridge: 9.5, o: 0.15, y: 7.52, from: 0.5, to: 0.8 }); stoveFlue(m, f, 0.5, -1.6, 8.75, 9.2, gloss(0xd8dadb), 0.06);
}
export const WHITE_BY_BAYWATCH = { 232633790: built(house) };

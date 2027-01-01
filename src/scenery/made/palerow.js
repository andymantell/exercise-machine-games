// The pale row with flat-topped dormers behind Church Street, Hugh Town, between the street's backs and Porthcressa Flats: four houses under one roof (OpenStreetMap 992433940 to 992433943, from the west).
// P22 and P92 look at the south side from the Garrison and Buzza Hill, P24 at the north side from the air (2018), P102 at the west gable from across the bay with a long lens (before 2013). The finished rows round it hold all four cameras; roofs from the laser survey, less the 0.2 m it reads too high. They agree to about 0.3 m.
// Seen: the whole roof with its lichen, all six dormers and their windows, the stack, the vent, the grey west gable, two windows in the north wall and one upstairs in the south wall. Judged, because the flats and the street's own backs hide them: every other opening below the eaves, and where one house ends and the next begins (the map's joins).
// u runs along the row from west to east, o out towards the sea from its south wall, which is 0. Heights are above mean sea level.
import { lichen } from '../recipes.js';
import { Frame } from '../parts.js';
import { built, gloss, of } from '../kit/basics.js';
import { pipeStem, plainPot, wornStack } from '../kit/chimneys.js';
import { pipeRun } from '../kit/fittings.js';
import { uncutWalls } from '../kit/parapets.js';
import { leadedDormer } from '../kit/roofs.js';
import { gabledBlock } from '../kit/walls.js';
import { casement, halfDoor } from '../kit/windows.js';

const F = new Frame(454.3, -481.46, 0.99917, -0.04072), FB = F.back(0, 0), FOOT = 4.2, BACK = -9.1, J = [0, 5.85, 11.4, 16.7, 23];
const RIDGE = [-4.5, 13.55], EAVE = [0.16, 9.84], REAR = [-9.28, 9.75], SOUTH = [RIDGE, EAVE], NORTH = [[4.5, 13.55], [9.28, 9.75]];
const WHITE = of('render', 0xeceae3), PALE = of('render', 0xd9d2c3), GREY = of('render', 0xb3aca2), TRIM = gloss(0xf3f4f3), LEAD = of('concrete', 0xb4bcc2), FELT = of('concrete', 0x8d9297), SLATE = of('slate', 0x67625b), CREST = of('concrete', 0x83704a), VERGE = of('concrete', 0x8c857a), HUNG = of('slate', 0x8a8178), CREAM = of('render', 0xe6dcc2), POT = of('pantile', 0x8a5238), DOORS = [gloss(0x3f5a68, 'blue'), TRIM, gloss(0x5c3a2c, 'brown'), gloss(0x44584a, 'green')];
const GROWN = [[0, 3], [1, 7], [2, 11], [3, 19]].map(([i, seed]) => lichen({ ridge: 0.5, all: 0.08, left: i ? 0 : 0.25, long: J[i + 1] - J[i], seed }));
const pane = { deep: 0.08, frame: 0.065, paint: TRIM }, light = { deep: 0.04, frame: 0.09, paint: TRIM };
const win = (u0, u1, y0, y1, split = [], more) => casement(u0, u1, y0, y1, { split }, { ...pane, ...more }), behind = (u0, u1, ...more) => win(-u1, -u0, ...more), lit = (u0, u1, y0, y1, split) => win(u0, u1, y0, y1, split, light);

// One house: its stretch of wall and roof. front, back: its openings; sides: what its gables wear where they are seen.
function house(m, i, { front, back, sides = [], look = WHITE }) {
  const [u0, u1] = [J[i], J[i + 1]];
  gabledBlock(uncutWalls(m), F, { u0, u1, ridge: RIDGE, front: { o: 0, eave: EAVE }, back: { o: BACK, eave: REAR }, foot: FOOT, over: [i ? 0 : 0.05, i < 3 ? 0.02 : 0.06], fascia: TRIM, spout: TRIM, cover: SLATE, crest: CREST, seed: 5 + i * 9,
    slates: { slate: [0x66625b, 0x6f6a62, 0x5d5a54, 0x77716a], growth: [0x8c7436, 0x7f6c3c, 0x9a7f34, 0x77693f], grown: GROWN[i], wide: 0.28, gauge: 0.2, vary: 0.2 },
    walls: { front: { look, holes: front }, back: { look: PALE, holes: back }, left: { look: GREY, verge: VERGE, ...sides[0] }, right: { look: GREY, verge: VERGE, ...sides[1] } } });
  if (m.level > 1) pipeRun(m, F, [[u1 - 0.15, 0.1, 9.7], [u1 - 0.15, 0.06, 9.4], [u1 - 0.15, 0.06, 4.6]], TRIM, 0.04);
}
const flat = (m, back, how) => leadedDormer(m, back ? FB : F, { slope: back ? NORTH : SOUTH, look: TRIM, cheeks: HUNG, cover: LEAD, ...how });
const doorway = (u, i) => halfDoor(u, u + 0.84, 4.72, 6.7, DOORS[i], { frame: TRIM, step: false });

function first(m) {
  house(m, 0, { front: [win(2.75, 4.15, 8.2, 9.4, [0.5]), win(0.75, 1.55, 8.3, 9.4), win(0.8, 2.3, 5.5, 6.7, [0.5]), doorway(3.6, 0)], back: [win(3.62, 4.15, 8.4, 9.15), win(0.68, 1.72, 8.4, 9.35, [0.5]), win(1.0, 2.1, 5.6, 6.7, [0.5])] });
  flat(m, 0, { u0: 1.95, u1: 4.75, o: -1.3, foot: 11.0, lid: 12.36, cover: FELT, holes: [lit(2.24, 4.46, 11.2, 12.16, [0.28, 0.72])] });
  flat(m, 1, { u0: -4.6, u1: -1.95, o: 7.5, foot: 11.15, lid: 12.36, look: TRIM, cheeks: CREAM, holes: [behind(2.14, 4.4, 11.34, 12.2, [0.24, 0.76], light)] });
}
function second(m) {
  house(m, 1, { front: [win(6.5, 7.9, 8.3, 9.4, [0.5]), win(9.3, 10.7, 8.3, 9.4, [0.5]), win(6.5, 8.0, 5.5, 6.7, [0.5]), doorway(9.4, 1)], back: [win(7.0, 8.0, 8.4, 9.3, [0.5]), win(9.7, 10.2, 8.4, 9.1)] });
  flat(m, 0, { u0: 7.55, u1: 10.6, o: -1.3, foot: 11.0, lid: 12.3, holes: [lit(7.9, 8.55, 11.25, 12.08), lit(8.75, 9.15, 11.25, 12.08), lit(9.35, 10.25, 11.25, 12.08, [0.5])] });
  pipeStem(m, F, 6.9, -4.5, 13.4, 14.1, 0.1, TRIM);
}
function third(m) {
  house(m, 2, { front: [win(12.1, 13.5, 8.3, 9.4, [0.5]), win(14.7, 16.0, 8.3, 9.4, [0.5]), win(12.1, 13.6, 5.5, 6.7, [0.5]), doorway(14.8, 2)], back: [win(12.5, 13.5, 8.4, 9.3, [0.5]), win(15.1, 15.6, 8.4, 9.1)] });
  flat(m, 0, { u0: 13.5, u1: 15.8, o: -1.3, foot: 11.0, lid: 12.3, holes: [lit(13.78, 14.5, 11.3, 12.08), lit(14.66, 15.5, 11.3, 12.08, [0.5])] });
}
// The last house: a broad dormer on either side, as wide as the house, and the stack on the wall it shares.
function fourth(m) {
  house(m, 3, { front: [win(17.6, 19.0, 8.3, 9.4, [0.5]), win(20.5, 21.9, 8.3, 9.4, [0.5]), win(17.5, 19.0, 5.5, 6.7, [0.5]), doorway(20.3, 3)], back: [win(18.2, 19.2, 8.4, 9.3, [0.5]), win(21.2, 21.8, 8.4, 9.1)], sides: [null, { look: PALE }] });
  flat(m, 0, { u0: 17.05, u1: 22.55, o: -1.25, foot: 11.0, lid: 12.66, thick: 0.18, over: 0.16, holes: [lit(18.25, 18.95, 11.45, 12.25), lit(19.6, 21.3, 11.45, 12.25, [0.34, 0.67])] });
  flat(m, 1, { u0: -22.6, u1: -17.5, o: 8.2, foot: 10.62, lid: 12.5, over: 0.14, look: of('render', 0xe8ebec), cheeks: CREAM, cover: of('concrete', 0xa08f86), holes: [behind(20.0, 21.25, 11.1, 12.05, [0.5], light), behind(18.62, 18.95, 11.1, 12.05, [], light)] });
  wornStack(m, F, [16.45, 17.75, -4.5, -3.75, 12.6, 14.15], { look: CREAM, skirt: 13.5, slump: 0.02 }); for (const u of [16.8, 17.4]) plainPot(m, F, u, -4.12, 14.15, { high: 0.34, look: POT });
}
export const PALE_ROW = { 992433940: built(first), 992433941: built(second), 992433942: built(third), 992433943: built(fourth) };

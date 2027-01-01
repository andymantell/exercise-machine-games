// The old half-round hut on the flat land south-east of Hell Bay, Bryher (OpenStreetMap 232238880), and the brown boarded shed beside it (1025182525) with the small white one behind (1025182524).
// Read from P32, taken with a telephone from the dune to the south-west in November 2010, 7 pixels to a metre; the hut's curve, length and height also from the laser survey, within 5 cm. That survey is from years later, when trees had grown over the sheds.
// H: u along the hut from its open west end, o out to the south. S: u along the brown shed's long side from north to south, which looks out west at o = 0. Heights are metres over mean sea.
// From the photograph: the hut's pale ribbed sheets, its plain end with a timber front that has lost its glass, the brown shed with its double door, small window and grey felt, a lower shed to its left, the white one to its right under a flat grey lid, and what is white beside them.
// Judged: the hut's far end, the back of everything, the lower shed's width and place (it is on no map, and trees stand there now), what the white things are (drawn as a box and two drums).
import { Frame } from '../parts.js';
import { built, edged, gloss, of } from '../kit/basics.js';
import { feltShed, hutBay, hutBayHoles, nissenHut } from '../kit/porches.js';
import { feltedSlope } from '../kit/roofs.js';
import { pentBlock } from '../kit/walls.js';

const H = new Frame(-2386.5, -5138.2, 0.9611, -0.2764), S = new Frame(-2377.4, -5127.3, 0.1829, 0.9831), box = edged(0.008);
const R = 2.85, SPRING = 3.92, CREAM = of('render', 0xd0c7a4), SHEETS = [0xc6bd9a, 0xbdb491, 0xcec5a4, 0xb8ae8a, 0xc9bf9c], LAND = 3.85;
const DARK = of('render', 0x2a2620), WHITE = { ...gloss(0xefeee6), whole: true }, BOARD = of('boards', 0x74522f), DOOR = of('boards', 0x9b7a50), LID = of('concrete', 0x8b8c84);

function hut(m) {
  const bay = { half: 1.31, foot: 3.5, sill: LAND + 1.14, head: LAND + 1.88, light: [LAND + 2.28, LAND + 2.8] }, end = H.across(-4.35, 0, -1);
  nissenHut(m, H, { u0: -4.35, u1: 4.35, mid: 0, r: R, spring: SPRING, foot: 3.4, ends: [m.level > 0.5 ? hutBayHoles(bay) : [], []], look: CREAM, tones: SHEETS, out: 0.06, seed: 4 });
  hutBay(m, end, { ...bay, r: R + 0.05, spring: SPRING, rim: CREAM });
  if (m.level > 0.5) m.box(H, -4.2, 4.25, -R + 0.1, R - 0.1, 3.5, 3.9, DARK, { back: true }); // its floor
}

function shed(m) {
  const door = { u0: 1.8, u1: 3.1, y0: LAND + 0.12, y1: 5.72, style: 'door', leaf: 'boards', straps: false, leaves: 2, paint: DOOR, frame: DOOR, deep: 0.05, sill: false, step: false }, pane = { u0: -1.52, u1: -0.95, y0: 5.05, y1: 5.5, style: { split: [] }, make: 'casement', paint: DOOR, frame: 0.05, deep: 0.05, sill: false, ajar: false, curtains: false };
  feltShed(m, S, { u0: 0.42, u1: 4.4, deep: 2.75, ridge: 6.82, eave: 5.88, foot: 3.5, walls: { front: [door], right: [pane] }, look: BOARD, seed: 3 });
  const low = S.at(-2.72, -0.75, 0), L = new Frame(low[0], low[2], ...S.t), RED = of('boards', 0x5c3a2b), dark = { y0: 4.55, y1: 5.2, style: { split: [] }, make: 'casement', paint: RED, frame: 0.05, deep: 0.05, sill: false, ajar: false, curtains: false };
  feltShed(m, L, { u0: 0, u1: 2.25, deep: 1.75, ridge: 5.86, eave: 5.35, foot: 3.5, walls: { front: [{ ...dark, u0: 1.05, u1: 1.95 }, { u0: 0.3, u1: 0.92, y0: LAND + 0.1, y1: 5.25, style: 'door', leaf: 'boards', straps: false, paint: RED, frame: RED, deep: 0.05, sill: false, step: false }] }, look: RED, trim: null, seed: 5 });
}

function whiteShed(m) {
  const white = { boards: { tones: [0xe6e3d4, 0xdedbcb, 0xecead9], look: of('boards', 0xe4e1d2), wide: 0.3 } };
  pentBlock(m, S, { u0: 1.3, u1: 4.4, high: [-3.7, 5.66], low: [-5.55, 5.46], foot: 3.5, over: [0.22, 0.28, 0.25, 0.2], lay: (M, f, { u0, u1, rows: [p, q] }) => feltedSlope(M, f, [[u1, ...p], [u0, ...p], [u0, ...q], [u1, ...q]], { out: [0, -1], look: LID, edge: of('boards', 0x5b574e), deep: 0.12, thick: 0.02, seed: 7 }), cover: LID, verge: of('boards', 0x5b574e), deep: 0.2, seed: 9, walls: { front: white, back: white, left: white, right: white } });
  const pale = (...a) => (m.level > 1 ? box(m, S, ...a, WHITE) : m.box(S, ...a, WHITE, { back: true })); pale(4.5, 5.0, -1.0, -0.06, 3.7, 4.95); // what stands white before the gable
  pale(4.75, 5.1, -5.55, -5.1, 3.7, 5.2);
  for (const [u, o, r, h] of [[5.35, -5.2, 0.2, 0.8], [6.1, -5.0, 0.22, 0.85]]) { const [x, , z] = S.at(u, o, 0); m.mesh.lathe({ x, z, sides: m.level > 2 ? 14 : 6, rings: [[r, 3.7], [r, LAND + h], [r * 0.8, LAND + h + 0.03], [0.01, LAND + h + 0.03]], ...WHITE }); }
}

export const BRYHER_CURVED_HUT = { 232238880: built(hut), 1025182525: built(shed), 1025182524: built(whiteShed) };

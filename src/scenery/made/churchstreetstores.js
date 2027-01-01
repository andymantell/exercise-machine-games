// Two low flat-roofed buildings behind Church Street, Hugh Town, seen only from above: the one at the east end of the pale row (OpenStreetMap 992433939) and the one between the white row with dormers and the old stone barn (992433945).
// Seen: the grey-green felt and pale edge of the first in P92, over the flats that hide its walls; the dark felt roof of the second in P22 and P92. Their sizes and the first one's very low ridge come from the laser survey.
// Judged, because no photograph shows them: both buildings' walls, doors and windows.
// u runs from west to east along each, o out to the south. Heights are metres over mean sea.
import { Frame } from '../parts.js';
import { built, gloss, of } from '../kit/basics.js';
import { fasciaLid, feltedSlope } from '../kit/roofs.js';
import { laidFlank, laidWall } from '../kit/walls.js';
import { casement } from '../kit/windows.js';

const WHITE = gloss(0xeeefec), CREAM = of('render', 0xddd6c6), GREY = of('render', 0xb9b2a6), DOOR = gloss(0x50626a, 'blue');
const pane = (u0, u1, y0, y1) => casement(u0, u1, y0, y1, { split: [0.5] }, { paint: WHITE, deep: 0.1 }), door = (u0, u1, y0, y1) => ({ u0, u1, y0, y1, style: 'door', kind: 'boards', paint: DOOR, frame: WHITE, sill: false, step: false, deep: 0.1 });

// Four walls: where each stands, how high at each end, and what is in it
function walls(m, f, { u0, u1, o0, o1, foot, top, look, front = [], back = [], left = [], right = [], rise = 0 }) {
  const mid = (u0 + u1) / 2, line = (s) => [[s * u0, top], [s * mid, top + rise], [s * u1, top]].sort((a, b) => a[0] - b[0]); laidWall(m, f, { u0, u1, o: o1, y0: foot, top: line(1) }, { look, holes: front }, 1, 3); laidWall(m, f.back(0, 0), { u0: -u1, u1: -u0, o: -o0, y0: foot, top: line(-1) }, { look, holes: back }, 1, 5);
  laidFlank(m, f, u0, -1, { o0, o1, y0: foot, top }, { look, holes: left }, 7); laidFlank(m, f, u1, 1, { o0, o1, y0: foot, top }, { look, holes: right }, 9);
}

const E = new Frame(476.45, -482.5, 0.9994, -0.035), FELT = of('concrete', 0x626c6c), LID = of('concrete', 0x6f7476);
function eastend(m) {
  const u1 = 5.45, o0 = -6.5, top = 6.8, rise = 0.5, mid = u1 / 2; walls(m, E, { u0: 0, u1, o0, o1: 0, foot: 4.1, top: top - 0.06, rise, look: CREAM, front: [pane(0.8, 2.0, 5.3, 6.3), door(3.3, 4.2, 4.6, 6.6)], back: [pane(-3.4, -2.2, 5.3, 6.3)], right: [pane(-3.9, -2.7, 5.3, 6.3)] });
  const q = [o0 - 0.12, 0.12]; for (const s of [-1, 1]) { const e = s < 0 ? -0.12 : u1 + 0.12, P = [[mid, q[0], top + rise], [mid, q[1], top + rise], [e, q[1], top], [e, q[0], top]]; feltedSlope(m, E, s < 0 ? P : [P[1], P[0], P[3], P[2]], { out: [s, 0], laps: 3, look: FELT, edge: WHITE, deep: 0.16, seed: 4 + s }); }
}
const B = new Frame(414.45, -485.7, 0.9987, -0.05);
function store(m) { walls(m, B, { u0: 0, u1: 6.0, o0: -4.45, o1: 0, foot: 4.0, top: 7.0, look: GREY, front: [door(2.2, 3.1, 4.45, 6.45), pane(3.9, 4.9, 5.35, 6.3)], back: [pane(-3.6, -2.6, 5.5, 6.3)] }); fasciaLid(m, B, { u0: -0.08, u1: 6.08, o0: -4.53, o1: 0.08, y: 7.12, deep: 0.2, look: gloss(0x8f9391), felt: LID }); }
export const CHURCH_STREET_STORES = { 992433939: built(eastend), 992433945: built(store) };

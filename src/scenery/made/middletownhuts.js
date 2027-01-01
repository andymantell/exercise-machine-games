// The two dark red huts side by side in their hedges below the lane at Middle Town, St Martin's. They are two, though the map's outlines lie close: P994 and P951 show both gables.
//
// The same make as Carron Farm's (kit/chalet.js): 8 m by 6.3 with an old flat felt roof, read from P951, P994, P995, P1030 and P1025, solved together with the laser survey. Seen: the dark red boards, the pale grey felt, the wide white-framed
// window to the left of the south end and the smaller one to its right, one window in the east side of the nearer hut, the white flue behind the farther one, and that this one stands half a metre higher. Hidden from every photograph, so taken from
// Carron's: the north ends with their door, the west sides, and how each window is divided.
import { Frame, lin } from '../parts.js';
import { PAINTS } from '../kit.js';
import { plant } from '../garden.js';
import { of } from '../kit/basics.js';
import { chalet } from '../kit/chalet.js';
import own from './own.gen.js';

const WHITE = { ...PAINTS.white, color: lin(0xecebe6) }, FOOT = 22.38;
const LOOK = {
  felt: of('concrete', 0xb3b1b4), seams: lin(0x9a989c), paint: 0x4a1a1e, fall: 0.2, barge: { ...PAINTS.white, color: lin(0xb9b5b2) }, gutter: WHITE, frames: WHITE, blocks: [0x9d958a, 0x928a7f, 0xa79f93].map(lin),
  front: [[1.3, 4.5, 22.78, 24.8, [0.28, 0.72], [0]], [5.15, 6.85, 23.5, 24.75, [0.5], [0, 0.66]]], strips: [[4.66, 4.74, FOOT + 0.1], [4.95, 5.03, FOOT + 0.06], [4.05, 4.09, 24.95]],
  drapes: [[-0.012, [[1.38, 1.85], [3.9, 4.42]], 22.9, 24.7], [-0.012, [[5.25, 5.5], [6.5, 6.76]], 23.6, 24.65]],
  right: [[1.0, 2.1, 23.55, 24.6, [0.5], [0, 0.62]]], pipes: ['right'], aerial: false, slab: false, sill: [WHITE, 0.085],
};
// x, z: the ridge's end over the south front; turn: along that front, west to east.
export const place = ({ x, z, turn: [tx, tz], garden, ...more }) => (mesh, level, b, Maker) => {
  const m = new Maker(mesh, level), n = [-tz, tx]; chalet(m, { ...LOOK, at: [x - 4.043 * tx + n[0] * 0.37, z - 4.043 * tz + n[1] * 0.37, tx, tz], flue: null, ...more });
  if (garden && m.level > 0) plant(m.mesh, own.gardens[garden], m.level);
};
export const MIDDLE_TOWN_HUTS = {
  233561756: place({ x: 1774.93, z: -6146.72, turn: [0.9997, 0.0255], top: 10.9, garden: 'redhuts' }),
  1329040000: place({ x: 1762.1, z: -6148.86, turn: [1, 0], top: 11.42, flue: [-3.95, 26.25] }),
};

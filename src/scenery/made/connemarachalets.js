// Connemara Farm Chalets, Higher Town, St Martin's: a pair of holiday chalets on the slope above the sea (P1441, the north end and the side with the door; P801, the south ends from the hill below;
// P54 and P1078 from the air). They are the make of Carron Farm's (kit/chalet.js): solved from P1441 and P54 with the laser survey, the roof is 7.93 by 6.68 m against Carron's 7.92 by 6.63, a little flatter, with the same fins.
// Their own: pale felt, white trim, every window, the white flue up the front, and a glazed door on the west side with a slab before it.
// The western of the two is the one photographed. Its eastern twin, seen only from far off, has the same roof, colours and south end; its north end and west side are taken from the first. The east sides are judged but for one window (P54).
import { block } from '../kit.js';
import { of, gloss } from '../kit/basics.js';
import { chalet } from '../kit/chalet.js';
import { pipeRun } from '../kit/fittings.js';
import { netChair } from '../kit/furniture.js';
import { wallFlue } from '../kit/metal.js';
import { Frame, lin } from '../parts.js';

const WHITE = gloss(0xeae9e3), FELT = 0xc9c6ba, SLAB = of('concrete', 0x77736a), STEP = of('concrete', 0x8d897f);
const PLAIN = { style: { net: false } };
const LOOK = {
  paint: 0x5a2523, fall: 0.202, barge: WHITE, gutter: WHITE, frames: WHITE, sill: [WHITE, 0.11], felt: of('concrete', FELT), seams: lin(0xb9b6aa), blocks: [0xa3908a, 0x998780, 0xad9b94].map(lin), slab: false, aerial: false, pipes: [], flue: null,
  front: [[1.0, 2.2, 23.63, 24.68, [0.56], [0, 0.72], PLAIN], [3.23, 4.45, 23.79, 24.68, [0.52], [0, 0.62], { ...PLAIN, ajar: 1 }], [5.45, 7.23, 23.78, 24.67, [0.35], [0, 0], PLAIN]], strips: [[2.3, 2.38, 22.48], [4.62, 4.7, 22.44]],
  drapes: [[-0.012, [[1.1, 1.62]], 23.72, 24.6]],
  rear: [[-7.08, -5.15, 23.72, 24.72, [0.64], [0.52, 0], PLAIN], [-4.69, -3.58, 23.72, 24.72, [0.5], [0.55, 0.55], PLAIN], [-2.81, -0.98, 23.72, 24.72, [0.64], [0.55, 0], PLAIN]], rearDoor: null, rearStrips: [[-5.0, -4.92, 22.44], [-3.3, -3.22, 22.44]],
  left: [[0.75, 2.45, 23.62, 24.62, [0.5], [0, 0.6], PLAIN]], leftDoor: false,
  right: [], rightDoor: { u0: 0.9, u1: 1.78, y0: 22.73, y1: 24.62, style: 'door', leaf: 'glazed', panes: [1, 4], paint: WHITE, frame: WHITE, lock: 'left', sill: false, deep: 0.03, step: false },
  extras(m, { front: f, right, eaves, barge }) {
    const W = -0.707, LONG = 5.969, some = m.level > 0.5;
    wallFlue(m, f, 2.87, { off: W + 0.09, y0: 22.45, bend: 25.12, clear: barge + 0.03, y1: 26.05, r: 0.05, look: WHITE, top: WHITE });
    if (m.level > 1) {
      for (const [u0, u1, y0, y1] of [[4.99, 5.19, 24.7, 24.94], [4.98, 5.15, 24.44, 24.51]]) m.box(f, u0, u1, W, W + 0.09, y0, y1, WHITE, { under: true }); // a fan's cowl and the small thing under it
      pipeRun(m, f, [[5.95, W + 0.07, 23.3], [4.13, W + 0.07, 23.15], [4.13, W + 0.07, 22.3]], WHITE, 0.03);
      pipeRun(m, right, [[LONG + 0.1, 0.42, eaves - 0.08], [LONG + 0.1, 0.1, 22.6], [LONG + 0.1, 0.1, 21.75]], WHITE, 0.034); // the rain pipe, down the far fin's edge
    }
    if (some) { block(m, right, 0.05, 4.25, 0, 1.5, 21.2, 22.55, SLAB, { c: 0.02, back: true, way: ([u, o, y]) => [u, o, y > 22 ? y - u * 0.09 : y] }); m.box(right, 0.8, 1.88, 0, 0.36, 22.2, 22.64, STEP, { back: true }); /* the slab falls with the ground */ }
    if (m.level > 2) netChair(m, right, 3.0, 0.55, 22.28, 0.25);
  },
};
// Each by its roof's north edge: the east corner of it, x and z, and how high the ridge stands over the sea.
const TURN = [-0.9454, -0.3259];
const place = (x, z, top) => (mesh, level, b, Maker) => { const at = new Frame(x, z, ...TURN).at(-0.077, 0.36, 0); chalet(new Maker(mesh, level), { ...LOOK, at: [at[0], at[2], ...TURN], top }); };

export const CONNEMARA_CHALETS = {
  233563883: place(3185.305, -5528.828, 15.98),
  1329040099: place(3205.0, -5524.23, 15.15),
};

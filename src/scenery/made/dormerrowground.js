// The far edge of the lane that runs along the fronts of the white row with dormers behind the Park (P92, P102, P22): a low rough stone wall that holds up the gardens' bank, rough plants along its head and a lumpy hedge on from it to the west.
// The laser survey has the lane level at 4.75 m and half a metre of bank behind a strip of growth at 5.5 m out. Which plants they are is judged: in the pictures they are only green, rust and grey.
// Beside the store the wall's line goes on behind the bungalow's sheds, where no picture shows it, so it stops there.
import { Frame } from '../parts.js';
import { of } from '../kit/basics.js';
import { looseHedge } from '../kit/planting.js';
import { lineWall } from '../kit/yardwalls.js';

const F = new Frame(386.57, -476.7, 0.9962, -0.0873), FOOT = 4.55, LAND = 5.05;
const GREENS = [[0x55702f, 0x647f38, 0x465f29, 0x768a41], [0x3c5630, 0x48643a, 0x324a28], [0x7d8a4a, 0x6b7a3c, 0x8f9655], [0x6e6a3a, 0x7f6f3d, 0x5b6a34]];
export function rowGround(m) {
  const line = [[-0.9, 5.35], [3.0, 5.45], [6.6, 5.5]];
  if (m.level > 0.5) lineWall(m, F, line, { foot: FOOT, top: [5.55, 5.7], wide: 0.4, seed: 5 }); else m.box(F, -0.9, 6.6, 5.2, 5.6, FOOT, 5.65, of('coursed', 0x81776d), { back: true });
  const row = (at, high, wide, k, seed) => looseHedge(m, F, at, LAND - 0.2, { high, wide, looks: GREENS[k], many: 1000, step: 0.7, seed });
  row([[-8.2, 6.2], [-4.6, 6.0], [-1.6, 6.1]], 1.35, 1.5, 0, 3); row([[-1.0, 6.25], [1.1, 6.3]], 1.05, 1.1, 1, 11); row([[1.5, 6.2], [3.3, 6.35]], 0.9, 1.0, 2, 17); row([[3.6, 6.3], [4.9, 6.35]], 1.55, 1.2, 1, 23); row([[5.3, 6.35], [6.5, 6.3]], 0.8, 1.0, 3, 29);
}

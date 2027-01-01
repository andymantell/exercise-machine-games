// The Park's gateway opposite the Town Hall, Hugh Town: a wall of big granite blocks with an old pump against it, a wooden gate, the street lamp behind, a bench and the palm by the hedge.
// P401 looks at it from the Park, P306 from the street; lamp and palm are placed by both, the hedge by the laser survey. Judged: the plants of the border one by one. Drawn with the glass front of
// the council's offices across the road (OpenStreetMap 339433118), as it is no building of its own. u runs along the wall as seen from the lawn, o into the Park.
import OWN from './own.gen.js';
import { plant } from '../garden.js';
import { Frame } from '../parts.js';
import { hexes, of } from '../kit/basics.js';
import { handPump, lampPost } from '../kit/fittings.js';
import { seat } from '../kit/furniture.js';
import { wallFace } from '../kit/walls.js';
import { picketGate } from '../kit/yardwalls.js';

const Q = new Frame(341.8, -523.9, 0, -1), HIGH = 1.27;
const BLOCKS = { tones: hexes([0x9a8f7f, 0x8b8172, 0xa59a89, 0x91836f]), look: of('coursed', 0x93887a), mortar: of('concrete', 0x8f887b), high: [0.34, 0.46], long: [0.5, 1.1], joint: 0.012, rag: 0.02, vary: 0.16, swell: 0.02, rough: 0.014, split: 0 };
export function parkCorner(m) {
  const y = OWN.gardens.parkfeet.map((r) => r[3]), wood = of('boards', 0x8a7355), cap = of('concrete', 0x8f8576);
  for (const [a, b, foot] of [[-0.15, 2.3, y[0]], [3.42, 3.95, y[2]]]) { const top = foot + HIGH; for (const [f, p, q] of [[Q, a, b], [Q.back(0, -0.42), -b, -a]]) wallFace(m, f, { u0: p, u1: q, o: 0, y0: foot - 0.3, top: [[p, top], [q, top]], stone: BLOCKS, seed: 5 + a }); m.box(Q, a, b, -0.42, -0.005, foot - 0.3, top, cap, { back: true }); }
  if (m.level > 1) { picketGate(m, Q, 2.34, 3.38, -0.15, y[1], { high: 1.16, rise: 0, paint: wood, gap: 0.035 }); handPump(m, Q, 1.45, 0.16, y[0]); }
  seat(m, Q, 1.0, 4.2, y[3], { wide: 1.35, wood: 0x8a6a42 }); lampPost(m, Q, 2.0, -0.6, y[4], { high: 4.6 }); plant(m.mesh, OWN.gardens.parkcorner.filter((r) => m.level > 1 || r[0] === 'palm'), m.level === 2 ? 1.5 : m.level);
}

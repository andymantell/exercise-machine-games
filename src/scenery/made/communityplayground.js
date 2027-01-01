// The playground beside Tresco's Community Centre: pale sand inside a picket fence, a swing, a frame of logs, a pine shelter, a look-out with a slide, two white play houses, an old white boat (P1582, and P106 from the air); a football goal on the field, the clipped hedge at its west corner, and the field wall's end grown over with turf.
// P1582 is the later photograph and wins where the two differ. Ground, hedges and trees: tools/scenery/own/communitycentre.json. Left out: two dark things in the sand in P106 that can't be made out, and the castle and orange tunnel of P1583, gone since 2008.
import { plant } from '../garden.js';
import { Frame } from '../parts.js';
import { of } from '../kit/basics.js';
import { footballGoal, logFrame, pineShelter, playHouse, playTower, slabSeat, timberSwing } from '../kit/play.js';
import { hedgeAlong, mat } from '../kit/planting.js';
import { laidUpBoat } from '../kit/quayside.js';
import { pickets } from '../kit/yardwalls.js';
import OWN from './own.gen.js';

const SAND = 2.85, FRONT = -0.769; // its floor; the turn that looks the way the Centre's front does
const FENCE = [[-689.3, -5481], [-688.5, -5479.2], [-686.5, -5476.95], [-684.5, -5474.8], [-682.5, -5472.85], [-681, -5470.7], [-680, -5468.6], [-679.3, -5466.9], [-676.2, -5466.2], [-671.8, -5465.9]]; // along the field, from its west corner
const PALE = [0xb3a68f, 0xa79a84, 0xbdb19b, 0x978b77];

export function communityPlayground(m) {
  const w = new Frame(0, 0, 1, 0); // u is the map's x, o its z
  for (const line of [FENCE, [[-671.8, -5465.9], [-667.2, -5468.6], [-662.8, -5472], [-659.2, -5478.8], [-655, -5486.5]], [[-655, -5486.5], [-660.8, -5492.5], [-673, -5498.5]]]) pickets(m, w, line, SAND - 0.08, 0.95, PALE, 0.14);
  playTower(m, w, -674.7, -5482.5, SAND, { turn: FRONT, ladder: 3, slide: 1 }); playHouse(m, w, -666.1, -5493.8, SAND, { turn: FRONT }); playHouse(m, w, -661.8, -5491.4, SAND, { turn: FRONT, l: 2.3, w: 1.8, top: 2.15, eave: 1.35 });
  if (m.level < 1) return;
  timberSwing(m, w, -668, -5472.6, SAND, { long: 2.1, high: 1.8, spread: 1.6, lean: 0.34, r: 0.065, turn: Math.PI / 2, seats: [-0.45, 0.45] });
  { const a = [-681.9, -5472.75], b = [-679.7, -5470.5], g = new Frame(...a, b[0] - a[0], b[1] - a[1]); logFrame(m, g, { u0: 0, u1: Math.hypot(b[0] - a[0], b[1] - a[1]), y: SAND - 0.05, high: 1.98 }); } logFrame(m, new Frame(-680, -5489, 0.55, 0.835), { u0: 0, u1: 3.4, y: SAND, high: 2.1, rope: 1.7 });
  pineShelter(m, w, -676, -5479.9, SAND, { turn: Math.PI, long: 2.6, deep: 1.65, high: [1.95, 1.4] }); slabSeat(m, w, -693, -5477.3, 2.7, { turn: -0.82, long: 2.05, high: 0.3, feet: [-0.62, 0.3] });
  laidUpBoat(m, w, -674.4, -5475.6, SAND - 0.1, { long: 3.4, beam: 1.4, deep: 0.55, turn: FRONT, chocks: false, inside: of('render', 0xc9b59c) });
  { const c = new Frame(-659.26, -5472.27, 0.7188, 0.6953); footballGoal(m, c, 36, -6, 3.0, { wide: 3, high: 1.9 }); }
  hedgeAlong(m, w, [[-701.2, -5479.4], [-696, -5480.3], [-690.8, -5481.6]], 2.7, { high: 1.9, wide: 2.2, tint: [0x4c6a34, 0x3d582a, 0x5f7d40, 0x6d8a48], coat: 1.6, leaf: 0.9 });
  // turf over the end of the field wall (walls.json has its stones): dry grass on top, green at its foot
  const g = new Frame(-658.85, -5461.52, -11.35, 18.77), ends = (u) => Math.min(1, 0.25 + u / 1.1), hill = (u, o) => 2.52 - 0.006 * u + 0.86 * ends(u) * Math.max(0, 1 - (Math.abs(o) / 1.3) ** 2.2) ** 0.8;
  mat(m, g, [0, 22], () => -1.35, () => 1.35, hill, { rough: 0.3, step: m.level > 2 ? 0.3 : 1, thick: 190, tall: 0.75, long: 0.3, leaf: 0.3, leaves: [0x6f7a3c, 0x5d7030, 0x8a8450, 0x4f6a2a], under: [0x6e6c40, 0x5a6634, 0x7c7448], blades: [0xa09660, 0x8c8a50, 0x6f8438, 0xb0a26e, 0x5f7a30] });
  // dry grass left standing where the mower can't reach, along the foot of the fence
  const run = FENCE.slice(1, 8); for (let i = 1; i < run.length; i++) { const [a, b] = [run[i - 1], run[i]], e = new Frame(...a, b[0] - a[0], b[1] - a[1]); mat(m, e, [0, Math.hypot(b[0] - a[0], b[1] - a[1])], () => 0.02, () => 0.55, () => SAND - 0.16, { rough: 0.25, step: m.level > 2 ? 0.25 : 1, thick: 130, tall: 0.85, long: 0.3, leaf: 0.3, leaves: [0x8a8450, 0x6f7a3c, 0x5d7030], under: [0x7c7448, 0x6e6c40, 0x5a6634], blades: [0xb0a26e, 0xa09660, 0x7d8a40, 0x8c8a50] }); }
  plant(m.mesh, OWN.gardens.communitycentre, m.level);
}

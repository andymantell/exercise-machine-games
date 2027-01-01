// The paving of St Mary's Quay close to: small brown and grey blocks, which P109 shows from wall to wall on the quay's head and P228 (2026) on the road along the harbour; and what stands on it there, black bell-shaped bollards (P209, P228) and two pairs of mooring bitts (P109).
// The blocks lie on the deck that quays.js draws: these are its own triangles there (tools/scenery/quays.py), and the places were read off P209 and P109, whose cameras are solved on the Harbourside and the laser survey.
import { Frame } from '../parts.js';
import { gloss } from '../kit/basics.js';
import { paviours } from '../kit/ground.js';

const P = { a: [225.6, 4.11, -902.9], b: [242.5, 4.23, -941], c: [287.4, 3.62, -982.5], d: [222.2, 4.13, -905.2], e: [185.5, 4.22, -746], f: [200.2, 3.59, -822], g: [196, 3.64, -795], h: [208.1, 3.76, -863.5], i: [212, 3.86, -874.9], j: [275.5, 3.83, -989], k: [220, 4.5, -928.5], q: [272.4, 4.19, -962.4], r: [262, 3.74, -971.5] };
// The quay's head was a little shorter before 2015, and its deck falls otherwise.
const HEAD = ['bca', 'dba', 'bjc', 'dkb'], HEAD_BEFORE = ['bqa', 'kba', 'dka', 'brq'], ROAD = ['efg', 'hif', 'ehf'], tris = (list) => list.map((s) => [...s].map((c) => P[c]));
// along the quay's arm from the Harbourside's north end, and along the road before it; o runs along each, u across
const ARM = new Frame(225.6, -902.9, -0.799, -0.601), WAY = new Frame(197.5, -797, -0.952, -0.306), BLACK = gloss(0x1d1f22, 'black');
const BOLLARDS = [[188.3, -835.7], [189.4, -838.5], [190.5, -841.4], [191.6, -844.3], [192.6, -847], [193.5, -849.5], [194.4, -852], [195.6, -854.6], [196.8, -857.2], [197.8, -860]], BITTS = [[248.3, -929.2], [240.4, -918.6]];

export function quayPaving(m, since2015 = true) {
  paviours(m, ARM, tris(since2015 ? HEAD : HEAD_BEFORE), { within: [0.5, 26, 0.5, 50], seed: 3 }); paviours(m, WAY, tris(ROAD), { within: [-5.6, 4, 0, 62], seed: 8 });
  const n = m.level > 2 ? 16 : 8, turned = ([x, z], y, rings) => m.mesh.lathe({ x, z, sides: n, rings: rings.map(([r, h]) => [r, y + h]), ...BLACK });
  if (m.level < 2) { if (m.level === 1) for (const [x, z] of BOLLARDS) m.mesh.bar([x, 3.5, z], [x, 4.6, z], 0.13, BLACK, 4); if (m.level === 1) for (const [x, z] of BITTS) m.mesh.bar([x, 3.95, z], [x, 4.7, z], 0.35, BLACK, 4); return; }
  for (const b of BOLLARDS) turned(b, 3.62, [[0.17, -0.1], [0.17, 0.12], [0.135, 0.16], [0.115, 0.68], [0.14, 0.71], [0.14, 0.76], [0.1, 0.79], [0.12, 0.88], [0.09, 0.97], [0.005, 1.0]]);
  for (const [x, z] of BITTS) for (const s of [-0.3, 0.3]) turned([x + 0.6 * s, z - 0.8 * s], 4.03, [[0.27, -0.1], [0.27, 0.05], [0.16, 0.08], [0.15, 0.5], [0.21, 0.54], [0.21, 0.62], [0.15, 0.68], [0.005, 0.7]]);
}

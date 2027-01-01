// The paving of St Mary's Quay close to: small brown and grey blocks, which P109 shows from wall to wall on the quay's head and P228 (2026) on the road along the harbour; and what stands on it there, black bell-shaped bollards (P209, P228) and two pairs of mooring bitts (P109).
// The blocks lie on the deck that quays.js draws: these are its own triangles there (tools/scenery/quays.py), and the places were read off P209 and P109, whose cameras are solved on the Harbourside and the laser survey.
import { Frame } from '../parts.js';
import { gloss, of } from '../kit/basics.js';
import { paviours } from '../kit/ground.js';

const P = { a: [275.5, 3.83, -989], b: [276.5, 3.86, -991.5], c: [281.9, 3.74, -987.1], d: [281.1, 3.74, -986.2], e: [242.5, 4.23, -941], f: [285.4, 3.65, -982.6], g: [286.2, 3.65, -983.5], h: [287.4, 3.62, -982.5], i: [225.6, 4.11, -902.9], j: [222.2, 4.13, -905.2], k: [221.1, 4.25, -926.6], l: [262, 3.74, -971.5], m: [272.4, 4.19, -962.4], n: [219.4, 4.18, -906.1], o: [196.2, 4.3, -912.1], p: [185.5, 3.66, -746], q: [200.2, 3.59, -822], r: [196, 3.64, -795], s: [208.1, 3.76, -863.5], t: [212, 3.86, -874.9], u: [163, 3.72, -726.5], v: [139, 3.73, -707], w: [136.5, 3.73, -708.8], x: [160, 3.64, -729], y: [175, 4.05, -734], z: [183, 3.67, -736.5], A: [187.2, 3.68, -790], B: [189.5, 3.68, -812], C: [192.5, 3.7, -829], D: [193.8, 3.69, -760], E: [211, 3.58, -740.6], F: [221, 3.6, -739.9], G: [227, 3.62, -739], H: [231, 3.65, -737.8], I: [234.2, 3.65, -735.9], J: [236.6, 3.65, -734.1], K: [239.1, 3.65, -732.5], L: [239.1, 3.65, -730.9], M: [238.6, 3.62, -729.1], N: [237.3, 3.6, -727.8], O: [235.8, 3.58, -726.9], P: [233.6, 3.58, -727.8], Q: [205, 3.57, -735.1], R: [193, 3.58, -735.5], S: [196, 3.57, -741.7], T: [229, 3.57, -730.2], U: [217, 3.57, -734.5], V: [223, 3.57, -733.1], W: [194.2, 3.58, -743.2] };
// The quay's head was a little shorter before 2015, and its deck falls otherwise. GATE: the road from the Mermaid to the corner; OLD: the old quay.
const HEAD = ['abc', 'acd', 'ead', 'fgh', 'fhi', 'dfi', 'edi', 'jei', 'jke'], HEAD_BEFORE = ['elm', 'emi', 'kei', 'jki', 'jnk', 'nok'], ROAD = ['pqr', 'psq', 'siq', 'sti'], ROAD_BEFORE = ['pqr', 'psq', 'stq', 'tjq'], GATE = ['uvw', 'wxp', 'uwp', 'yup', 'zyp', 'pAB', 'pBC', 'Dzp', 'rDp'], OLD = ['EFG', 'GHI', 'JKL', 'LMN', 'NOP', 'QRz', 'SEG', 'GIJ', 'JLN', 'NPT', 'UQz', 'SGJ', 'JNT', 'JTV', 'SJV', 'SVU', 'SUz', 'WSz', 'DWz'], tris = (list) => list.map((s) => [...s].map((c) => P[c]));
// along the quay's arm from the Harbourside's north end, and along the road before it; o runs along each, u across
const ARM = new Frame(225.6, -902.9, -0.799, -0.601), WAY = new Frame(197.5, -797, -0.952, -0.306), BLACK = gloss(0x1d1f22, 'black');
// u across each, o along it
const LANE = new Frame(137.2, -707.9, -0.65, -0.76), PIER = new Frame(194, -738.5, 0, -1), SETTS = [0x85827a, 0x7b7870, 0x8d8a80, 0x807a6e, 0x88857d, 0x8f8375, 0x76746d, 0x93897b].map((c) => of('concrete', c)), COBBLES = [0x847c70, 0x787167, 0x8d8578, 0x6f695f, 0x877b6b, 0x7c7973, 0x817363].map((c) => of('concrete', c));
const BOLLARDS = [[188.3, -835.7], [189.4, -838.5], [190.5, -841.4], [191.6, -844.3], [192.6, -847], [193.5, -849.5], [194.4, -852], [195.6, -854.6], [196.8, -857.2], [197.8, -860]], BITTS = [[248.3, -929.2], [240.4, -918.6]];

export function quayPaving(m, since2015 = true) {
  paviours(m, ARM, tris(since2015 ? HEAD : HEAD_BEFORE), { within: [0.5, 26, 0.5, 50], seed: 3 }); paviours(m, WAY, tris(since2015 ? ROAD : ROAD_BEFORE), { within: [-5.6, 4, 0, 62], seed: 8 });
  const n = m.level > 2 ? 16 : 8, turned = ([x, z], y, rings) => m.mesh.lathe({ x, z, sides: n, rings: rings.map(([r, h]) => [r, y + h]), ...BLACK });
  if (m.level < 2) { if (m.level === 1) for (const [x, z] of BOLLARDS) m.mesh.bar([x, 3.5, z], [x, 4.6, z], 0.13, BLACK, 4); if (m.level === 1) for (const [x, z] of BITTS) m.mesh.bar([x, 3.95, z], [x, 4.7, z], 0.35, BLACK, 4); return; }
  for (const b of BOLLARDS) turned(b, 3.62, [[0.17, -0.1], [0.17, 0.12], [0.135, 0.16], [0.115, 0.68], [0.14, 0.71], [0.14, 0.76], [0.1, 0.79], [0.12, 0.88], [0.09, 0.97], [0.005, 1.0]]);
  for (const [x, z] of BITTS) for (const s of [-0.3, 0.3]) turned([x + 0.6 * s, z - 0.8 * s], 4.03, [[0.27, -0.1], [0.27, 0.05], [0.16, 0.08], [0.15, 0.5], [0.21, 0.54], [0.21, 0.62], [0.15, 0.68], [0.005, 0.7]]);
}
// The road from the Mermaid: long granite setts in rows from wall to kerb, tight together, a few of them pinkish (P1138, P108, P403).
export const gatePaving = (m) => paviours(m, LANE, tris(GATE), { within: [-12, 12, -2, 66], size: [0.78, 0.27], uneven: 0.5, gap: 0.014, looks: SETTS, seed: 5 });
// The old quay: older and rougher ones, brown and grey (P202, P228).
export const oldQuayPaving = (m) => paviours(m, PIER, tris(OLD), { within: [-13, 8, -2, 47], size: [0.36, 0.2], uneven: 0.9, gap: 0.022, looks: COBBLES, seed: 9 });

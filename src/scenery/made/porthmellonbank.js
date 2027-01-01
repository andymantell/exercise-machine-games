// The bank at the west end of Porthmellon beach, St Mary's, before the spot where P332 was taken (1999): glossy low scrub with ferns standing out of it, short straw-green grass, a white dinghy lying upside down on that, a small boat and a plank by the dune, and
// low green stuff creeping over the sand. Places are the map's own, [x, z]; heights are the game's ground. The sand itself and the ground under the scrub: tools/scenery/own/porthmellonbeach.json.
// Judged: which plants the scrub is made of (bramble, ivy and bracken by their leaves), what lies behind the camera. Left out: rubbish too small to tell, and the stacked boards at the sheds' doors, which the café's deck of 2015 has replaced.
import { Frame } from '../parts.js';
import { built, landTable, of } from '../kit/basics.js';
import { leafMound } from '../kit/planting.js';
import { laidUpBoat } from '../kit/quayside.js';
import { plant } from '../garden.js';
import { sward } from '../thicket.js';

const W = new Frame(0, 0, 1, 0), leaves = (h) => h.map((c) => of('render', c)), LAND = landTable([732, 734, 736, 738, 740, 742, 744, 746, 748, 750, 752, 754, 756, 758, 760, 762, 764], [-698, -696, -694, -692, -690, -688, -686, -684, -682, -680], [[3.44, 2.64, 2.6, 2.48, 2.44, 2.48, 2.52, 2.56, 2.62, 2.68, 2.74, 2.8, 2.88, 2.92, 2.98, 3.04, 3.1], [3.9, 2.94, 2.72, 2.68, 2.62, 2.66, 2.68, 2.74, 2.8, 2.86, 2.92, 2.96, 3.06, 3.12, 3.2, 3.24, 3.24], [4.54, 3.54, 3.18, 3.06, 2.8, 2.8, 2.86, 2.94, 3.08, 3.16, 3.22, 3.4, 3.6, 3.84, 3.88, 3.74, 3.5], [5.52, 5, 4.18, 3.38, 2.98, 3.1, 3.26, 3.46, 3.96, 4.14, 4.24, 4.28, 4.46, 4.68, 4.72, 4.58, 4.24], [6.12, 6.1, 5.46, 4.58, 3.82, 3.74, 3.92, 4.26, 4.44, 4.64, 4.72, 4.76, 4.92, 4.94, 4.98, 5, 4.86], [6.82, 7.32, 6.82, 5.86, 4.94, 4.48, 4.52, 4.7, 4.84, 4.98, 5, 5.02, 5.06, 5.08, 5.24, 5.3, 5.28], [7.92, 8.08, 7.46, 6.6, 6.28, 5.54, 5.06, 5.1, 5.24, 5.32, 5.88, 5.88, 5.32, 5.28, 5.52, 5.72, 5.32], [8.06, 8.16, 7.64, 7.36, 7.16, 6.88, 6.78, 6.68, 6.24, 6.32, 6.38, 6.24, 5.44, 5.08, 5.04, 4.62, 4.48], [7.72, 7.5, 7.4, 7.08, 6.8, 6.64, 6.5, 6.22, 5.84, 5.54, 5.26, 5.12, 4.92, 4.78, 4.66, 4.56, 4.48], [7.5, 7.2, 6.96, 6.7, 6.44, 6.24, 6, 5.8, 5.58, 5.42, 5.26, 5.1, 4.98, 4.86, 4.76, 4.66, 4.58]]);
const GLOSSY = leaves([0x1f4716, 0x28561b, 0x173612, 0x356a24, 0x122c0e, 0x4a7f30]), DEEP = of('render', 0x0d170a), AFAR = leaves([0x2d5220, 0x355c26, 0x294a1e]), CREEP = leaves([0x5f7f3a, 0x6f8f46, 0x51702f, 0x86984f]), STRAW = leaves([0x6f7432, 0x80803c, 0x5f6c2c, 0x546628, 0x958c4a]);
// [x, z, r, how high its top stands over the sea]
const SCRUB = [[735.25, -682.45, 0.42, 7.78], [735.75, -682.3, 0.5, 7.82], [736.2, -681.95, 0.5, 7.84], [736.5, -681.45, 0.52, 7.98], [736.7, -680.95, 0.55, 8.15], [736.9, -680.4, 0.6, 8.32], [737.3, -681.6, 0.5, 7.68], [737.9, -681.0, 0.55, 7.95], [738.7, -681.1, 0.62, 7.98], [739.6, -681.3, 0.68, 7.9], [740.6, -681.5, 0.75, 7.9], [741.8, -681.8, 0.8, 7.85], [743.1, -682.2, 0.85, 7.8], [744.5, -682.6, 0.9, 7.75], [745.9, -683.0, 0.9, 7.65], [747.4, -683.5, 0.95, 7.55], [748.9, -684.1, 0.95, 7.35], [750.3, -684.8, 0.95, 7.15], [751.8, -685.5, 1.0, 7.0], [753.3, -686.3, 1.0, 6.8], [755, -687.2, 0.95, 6.5]];
const FERNS = [[735.35, -681.9, 7.62, 0.4, 1], [735.05, -682.35, 7.5, 0.34, 2.3], [735.75, -681.85, 7.6, 0.36, 4.1], [736.05, -681.35, 7.7, 0.4, 5.2], [736.2, -680.9, 7.85, 0.44, 0.4], [736.5, -681.75, 7.6, 0.34, 3.3], [736.45, -680.4, 8.0, 0.4, 2.0], [737.9, -681.5, 7.6, 0.36, 2.8], [740.0, -681.8, 7.55, 0.4, 0.9], [742.2, -682.3, 7.5, 0.4, 4.4], [744.8, -683.1, 7.4, 0.4, 3.7]];

function bank(m) {
  for (const [i, [x, z, r, top]] of SCRUB.entries()) { const y = LAND(x, z) - 0.15, close = i < 9; leafMound(m, [x, z, y], r, top - y, { looks: GLOSSY, many: close ? 1900 : 900, size: close ? 0.046 : 0.05, loose: 1.8, crown: 1, core: 0.84, inside: DEEP, afar: AFAR, seed: 3 + i * 7 }); }
  if (m.level > 1) plant(m.mesh, FERNS.map(([x, z, y, s, t]) => ['fern', x, z, y, s, t]), m.level);
  sward(m, W, { ring: [[737.5, -682.8], [740, -684.2], [743.4, -685.3], [747, -686.2], [750.5, -687.3], [754, -688.6], [755.5, -687.2], [750, -684.6], [744, -682.6], [738.5, -681.9]], floor: (x, z) => LAND(x, z), many: 520, high: [0.14, 0.4], wide: 0.008, thin: 0.15, looks: STRAW, fine: true, seed: 4 });
}
function boats(m) {
  laidUpBoat(m, W, 745.55, -684.42, LAND(745.5, -684.4) + 0.06, { long: 3.1, beam: 1.35, deep: 0.5, turn: 0.02, over: true, tail: 0.86, look: of('render', 0xeceae2), inside: of('render', 0xcfccc0), seed: 2 });
  laidUpBoat(m, W, 786.3, -707.9, 3.95, { long: 3.4, beam: 1.4, deep: 0.5, turn: 0.3, look: of('render', 0xe6e4dc), inside: of('render', 0x8b8576), rail: of('boards', 0x4a4038), seed: 5 });
  if (m.level > 1) m.box(new Frame(779.3, -698.3, 0.93, 0.36), 0, 1.7, -0.14, 0.14, 3.5, 3.58, of('boards', 0x6a5743), { under: true, back: true });
}
// What creeps over the bare sand in one patch: flat cushions, close together at its middle.
const PATCH = [[757.2, -691.2, 0.5], [756.3, -691.6, 0.42], [755.2, -691.3, 0.34], [757.9, -692.2, 0.55], [758.9, -692.6, 0.6], [758.3, -693.5, 0.5], [759.8, -693.4, 0.45], [760.6, -694.4, 0.34], [757.1, -693.0, 0.34], [761.4, -693.1, 0.3], [759.4, -694.6, 0.26], [761.9, -695.2, 0.24], [756.6, -694.1, 0.22], [762.8, -694.2, 0.2], [758.6, -690.9, 0.24], [754.2, -690.8, 0.26], [763.2, -696.0, 0.2], [760.3, -696.1, 0.2]];
const creeping = (m) => { if (m.level > 0.9) for (const [i, [x, z, r]] of PATCH.entries()) leafMound(m, [x, z, LAND(x, z) - 0.03], r, 0.12 + r * 0.16, { looks: CREEP, many: 900, size: 0.045, loose: 1.6, crown: 1, inside: of('render', 0x4b5a2c), afar: CREEP, seed: 90 + i * 3 }); };
export const porthmellonBank = built(bank, boats, creeping);

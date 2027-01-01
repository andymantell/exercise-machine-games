// The garden of Seaspray, Tresco (P1304 from the bank at its top, P1354 over the path, P1680): a lawn with two steamer chairs, a tall cabbage palm against the house, a table under a cream parasol behind a clipped hedge, a great mound of choisya, blue echiums on the bank.
// Plants that stand on the land, the ground and the sunk doorways: tools/scenery/own/seaspraytresco.json. Judged: how high the lawn stands under its grass, what grows by the front door. Left out: nothing that is fixed.
import { plant } from '../garden.js';
import { Frame } from '../parts.js';
import { of } from '../kit/basics.js';
import { cantedParasol, kettleGrill, steamer, teakChair, teakTable } from '../kit/furniture.js';
import { herringboneRing } from '../kit/ground.js';
import { flowerSpire, forkedPalm, hedgeAlong, leafMound } from '../kit/planting.js';
import { boulderLine } from '../kit/yardwalls.js';
import OWN from './own.gen.js';

const LAND = [[-32, 5.8], [-28, 5.85], [-24, 5.7], [-22, 5.1], [-21, 4.5], [-20, 4.25], [-15, 4.1], [-12, 3.95], [-10, 3.85], [-8, 3.75], [-6, 3.65], [-4, 3.5], [-2, 3.25], [0, 2.97], [2, 2.78]]; // the lawn's height along u, from the laser survey
const land = (u) => { for (let i = 1; i < LAND.length; i++) if (u <= LAND[i][0]) { const [a, p] = LAND[i - 1], [b, q] = LAND[i]; return p + ((q - p) * (u - a)) / (b - a); } return 2.75; };
const leaves = (list) => list.map((h) => of('render', h));
const CHOISYA = leaves([0x4a702c, 0x587f34, 0x3c5c24, 0x648a3c, 0x446828, 0x507830, 0x3f6226, 0xa4ae42]), PALE_LEAF = leaves([0x56702f, 0x64803a, 0x4a6328, 0x768a44, 0x415a27]), INSIDE = of('render', 0x2f421e), VIOLET = [0x565a9c, 0x6467ac, 0x484b88, 0x73679f, 0x7c5f86], SEEDED = [0x8d8270, 0x776c5c, 0xa09480, 0x6b6253];
const HEDGE = [0x4a5636, 0x3c4830, 0x5c6640, 0x8a8450];

export function seasprayGarden(m) {
  const f = new Frame(-682.42, -5518.58, -0.8046, 0.5938), near = m.level > 2, fine = m.level > 1, mound = (u, o, r, h, more) => { const [x, , z] = f.at(u, o, 0); leafMound(m, [x, z, land(u) - 0.1], r, h, { inside: INSIDE, size: 0.075, ...more }); };
  // the choisya that half hides the door, and the taller shrubs before the painted gable
  mound(-10.3, -3.5, 2.5, 1.75, { looks: CHOISYA, many: 1300, seed: 3 }); mound(-13.0, -4.3, 1.5, 1.0, { looks: CHOISYA, many: 1300, seed: 5 }); mound(-6.2, -2.2, 2.0, 2.3, { looks: CHOISYA, many: 1000, seed: 9 });
  mound(-3.0, -0.6, 1.8, 4.1, { looks: PALE_LEAF, many: 900, seed: 12 }); mound(-5.2, 0.9, 1.9, 3.4, { looks: PALE_LEAF, many: 900, seed: 17 }); mound(-8.6, 0.2, 2.0, 2.6, { looks: PALE_LEAF, many: 900, seed: 21 });
  hedgeAlong(m, f, [[-9.2, -11.2], [-9.5, -14], [-9.9, -17.4]], land(-9.5) - 0.1, { high: 1.15, wide: 1.25, tint: HEDGE, coat: 1.5, leaf: 0.8 });
  forkedPalm(m, f, { at: [1.45, -10.95], foot: 2.7, fork: [1.5, -11.0, 7.45], r: 0.085, heads: [[1.35, -11.2, 8.85, 1.25], [1.6, -10.5, 8.4, 1.2], [1.2, -10.75, 8.6, 0.9]], kind: 'darkcrown', afar: 0x46552a });
  forkedPalm(m, f, { at: [1.45, -10.96], foot: 2.7, fork: [1.47, -10.98, 5.3], r: 0.075, heads: [[1.3, -11.2, 6.85, 1.2], [1.2, -11.45, 6.1, 1.1], [1.25, -11.2, 5.35, 0.9]], kind: 'darkcrown', afar: 0x46552a });
  forkedPalm(m, f, { at: [-3.1, 2.3], foot: 2.8, fork: 4.2, r: 0.1, heads: [[-3.1, 2.3, 4.75, 1.5]], kind: 'darkcrown', afar: 0x46552a });
  const rows = OWN.gardens.seaspraytresco, big = (r) => r[4] > 1.2; if (near) plant(m.mesh, rows, m.level); else { plant(m.mesh, rows.filter(big), Math.min(1, m.level)); if (fine) plant(m.mesh, rows.filter((r, i) => !big(r) && (r[0] === 'bankalexanders' ? i % 3 === 0 : r[4] > 0.6)), m.level); } // from the middle distance on its big shrubs are drawn simply
  if (m.level < 1) return;
  cantedParasol(m, f, -7.5, -12.0, land(-7.5) - 0.05, { r: 1.42, eave: 1.82, peak: 2.24, cloth: [0xe4dccd], pole: 0x9a6f45 });
  if (!fine) return;
  const y = land(-7) - 0.05; teakTable(m, f, -7.4, -12.0, 1.0, 1.7, y); for (const [u, o] of [[-6.5, -11.3], [-6.5, -12.5], [-8.4, -11.4], [-8.4, -12.6], [-7.4, -10.7], [-7.4, -13.3]]) teakChair(m, f, u, o, y, Math.atan2(-7.4 - u, -12 - o), 0x8d8071);
  steamer(m, f, -9.3, -6.6, land(-9.9) - 0.05, -2.3); steamer(m, f, -10.5, -5.9, land(-11.1) - 0.05, -2.3); kettleGrill(m, f, -3.2, -15.2, land(-3.2));
  // the echiums in flower along the bank, each where the photograph has its tip: [u, o, tip, how stout]
  for (const [i, [u, o, top, r]] of [[-28.5, -4.9, 7.5, 0.085], [-27.0, -4.0, 7.3, 0.085], [-26.7, -4.25, 7.0, 0.085], [-27.1, -3.7, 7.34, 0.08], [-25.67, -4.89, 5.99, 0.07], [-25.2, -4.36, 6.27, 0.06], [-26.2, -4.53, 6.3, 0.06], [-21.16, -5.19, 5.45, 0.055], [-21.2, -5.33, 5.5, 0.05], [-21.16, -5.55, 5.5, 0.05], [-20.67, -5.76, 5.4, 0.055], [-20.17, -5.98, 5.35, 0.05], [-19.77, -6.94, 5.41, 0.055], [-19.74, -6.71, 5.36, 0.055], [-20.3, -7.13, 5.0, 0.05], [-19.85, -7.47, 5.24, 0.055], [-19.94, -7.97, 5.32, 0.055], [-20.48, -8.11, 5.0, 0.045]].entries()) {
    const [x, , z] = f.at(u, o, 0), g = land(u) - 0.1; flowerSpire(m, x, g, z, top - g, i * 1.9, { tones: VIOLET, r: r * 0.72, from: 1 - Math.min(0.62, 0.75 / (top - g)), many: near ? 620 : 90, petal: 0.018 });
  }
  // last year's, gone to seed, grey and thin, standing before the shrubs
  for (const [i, [u, o, top]] of [[-24.5, -4.3, 7.75], [-24.0, -3.9, 7.9], [-23.6, -4.2, 7.55], [-23.4, -3.5, 7.95], [-22.9, -3.9, 7.6], [-24.8, -3.6, 7.5], [-22.4, -3.3, 7.8]].entries()) { const [x, , z] = f.at(u, o, 0), g = land(u) - 0.1; flowerSpire(m, x, g, z, top - g, i * 2.3, { tones: SEEDED, r: 0.06, from: 0.3, many: near ? 420 : 60, petal: 0.016, stem: 0x7d7364 }); }
  // stones round the bank's foot and round the beds by the path, bricks up to the front door
  boulderLine(m, f, [[-19.3, -8.0, 4.5], [-19.5, -9.3, 4.55], [-19.9, -11.0, 4.6], [-20.1, -13.0, 4.6]], 4.1, 4.5, { size: 0.36, wide: 0.4, seed: 5 });
  boulderLine(m, f, [[-4.5, 3.95, 3.12], [0.6, 3.5, 3.12], [1.8, 3.2, 3.12], [2.45, 2.7, 3.1], [2.45, 1.8, 3.08]], 2.85, 3.1, { size: 0.24, wide: 0.24, seed: 8 }); boulderLine(m, f, [[5.35, 1.95, 3.1], [5.5, 2.5, 3.12], [6.5, 2.6, 3.12], [9.0, 2.6, 3.12]], 2.85, 3.1, { size: 0.24, wide: 0.24, seed: 11 });
  herringboneRing(m, f, [[2.55, 1.76], [5.3, 1.76], [5.3, 3.2], [2.55, 3.45]], 3.06, { seed: 6 });
}

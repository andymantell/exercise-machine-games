// Porth Loo Lane where the lane to the sea leaves it, St Mary's, read from P1700 (solved with the laser survey, just over a pixel): on the left a garden's verge, hydrangeas, ferns, giant echiums, bamboo and an ivied wall end; at the corner a pale rubble wall with a big
// round shrub over it, its rounded end hung with grass and flowers, and a wooden planter at its foot; on the right a hedge bank of gorse, bracken and bramble higher than a man; a pole and its wire. Places are the map's own, [x, z]. Lane, hedges and ground: tools/scenery/own/porthloojunction.json.
// Judged: the kinds of the plants by their leaves, the garden behind the verge, and the hedge bank past the picture's edge. Left plain: the houses beyond.
import { Frame } from '../parts.js';
import { built, landTable, of } from '../kit/basics.js';
import { telegraphPole } from '../kit/fittings.js';
import { airy, sward } from '../thicket.js';
import { echiumRosette, gorseBush, hangingGrass, leafMound, looseHedge } from '../kit/planting.js';
import { boxPlanter } from '../kit/furniture.js';
import { GREY_RUBBLE } from '../kit/walls.js';
import { iviedWall, lineWall } from '../kit/yardwalls.js';
import { plant } from '../garden.js';

const W = new Frame(0, 0, 1, 0), leaves = (h) => h.map((c) => of('render', c)), LAND = landTable([896, 898, 900, 902, 904, 906, 908, 910, 912, 914], [-1546, -1544, -1542, -1540, -1538, -1536, -1534, -1532, -1530, -1528, -1526, -1524, -1522, -1520, -1518, -1516, -1514, -1512, -1510, -1508, -1506, -1504, -1502], [[20.88, 21.14, 21.88, 22.12, 22.18, 22.12, 22.16, 22.62, 23.32, 24.34], [20.84, 21.06, 21.56, 21.8, 21.96, 21.9, 21.98, 22.26, 23.06, 24.18], [20.94, 21.1, 21.4, 21.64, 21.72, 21.72, 21.82, 22.52, 23.16, 23.8], [20.98, 21.08, 21.24, 21.36, 21.46, 21.48, 21.88, 22.82, 23.34, 23.92], [20.96, 21, 21.22, 21.32, 21.2, 21.26, 21.62, 22.62, 23.4, 24.04], [20.66, 20.92, 21.02, 21.04, 21, 21.06, 21.1, 22.32, 23.16, 23.88], [19.94, 20.42, 20.58, 20.74, 20.78, 20.82, 20.92, 21.78, 22.62, 23.46], [19.48, 19.86, 20.24, 20.4, 20.56, 20.6, 20.62, 21.3, 22.12, 22.92], [19.56, 19.7, 19.92, 20.14, 20.34, 20.42, 20.38, 21, 21.8, 22.6], [19.2, 19.48, 19.84, 20.06, 20.22, 20.24, 20.3, 20.98, 21.82, 22.66], [18.62, 19.06, 19.62, 20, 20.08, 20.08, 20.24, 20.96, 21.9, 22.78], [18.3, 18.68, 19.16, 19.7, 19.94, 19.92, 20.16, 20.96, 21.76, 22.7], [18.14, 18.38, 18.68, 19.24, 19.74, 19.78, 20, 20.8, 21.66, 22.56], [18, 18.24, 18.6, 19.3, 19.72, 19.64, 19.76, 20.74, 21.78, 22.72], [17.82, 18.26, 18.92, 19.32, 19.78, 19.48, 19.48, 20.56, 21.82, 22.78], [17.78, 18.44, 18.76, 19.02, 19.36, 19.3, 19.26, 20.18, 21.7, 22.44], [17.84, 18.38, 18.44, 18.78, 18.94, 19.1, 19.12, 19.68, 21.14, 22.02], [17.74, 17.64, 17.68, 17.98, 18.2, 18.82, 18.94, 19.2, 20.46, 21.64], [17.04, 16.42, 16.06, 16.36, 17.66, 18.78, 18.82, 18.86, 20.3, 21.5], [16.28, 16.02, 16.02, 16.06, 17.12, 18.32, 18.66, 18.58, 19.32, 20.6], [15.98, 15.96, 15.98, 16, 16.24, 16.58, 17.9, 18.46, 18.52, 19.16], [15.98, 15.94, 15.96, 15.98, 16, 16.32, 17.78, 18.34, 18.22, 18.72], [15.96, 15.94, 15.96, 16, 16.06, 16.38, 17.6, 18.2, 18.12, 18.26]]);
const IVY = leaves([0x4a7a2a, 0x5a8c34, 0x3b6522, 0x6f9e42, 0x2f521d]), BAMBOO = leaves([0x768a3c, 0x8c9646, 0x5f7a32, 0xa19c56, 0x4c682a]), SHRUB = leaves([0x315a20, 0x3f6c29, 0x284b1b, 0x4f7c34, 0x1f3c14]), DARK = of('render', 0x1b2b13);
const FURZE = [0x22331b, 0x2b3f21, 0x1a2814, 0x344a27], BRAKE = [0x3f5a26, 0x4b662c, 0x33491e, 0x5f6c34, 0x6f6338, 0x2a3c1a], DRY = leaves([0x7a6840, 0x675632, 0x8d7a4e, 0x5f6a32]), FRESH = leaves([0x3f6a22, 0x4d7c2a, 0x33591c, 0x66883a]);
const PALE = { ...GREY_RUBBLE, tones: GREY_RUBBLE.tones.map((t) => t.map((v) => Math.min(255, v * 1.15))) }, PINK = leaves([0xc8489a, 0xd765ae, 0xa93a86]);

function garden(m) {
  // the verge, long by the plants and short by the tar
  sward(m, W, { ring: [[904.9, -1510.6], [904.3, -1513.2], [904.0, -1515.4], [903.75, -1517.2], [903.5, -1518.6], [902.5, -1518.6], [902.3, -1516], [902.7, -1513.2], [903.3, -1510.6]], floor: LAND, many: 640, high: [0.14, 0.42], wide: 0.006, thin: 0.06, looks: FRESH, fine: true, seed: 2 });
  sward(m, W, { ring: [[905.15, -1510.6], [904.55, -1513.2], [904.2, -1515.4], [903.9, -1517.2], [903.5, -1518.8], [903.5, -1517.4], [903.9, -1515], [904.2, -1513.2], [904.8, -1510.6]], floor: LAND, many: 500, high: [0.03, 0.1], wide: 0.005, thin: 0.35, looks: DRY, fine: true, seed: 5 });
  const mound = (x, z, r, top, looks, more = {}) => { const y = LAND(x, z) - 0.3; leafMound(m, [x, z, y], r, top - y, { looks, many: 1300, size: 0.06, loose: 1.9, crown: 1, inside: DARK, seed: Math.round(x * 7 + z * 3) & 255, ...more }); };
  for (const [x, z, r, top] of [[902.7, -1511.9, 0.75, 20.1], [902.3, -1513.4, 0.7, 20.15], [901.9, -1514.9, 0.75, 20.2], [901.2, -1513.0, 0.9, 20.5], [900.9, -1516.0, 0.9, 20.4], [902.0, -1516.6, 0.6, 20.0]]) mound(x, z, r, top, IVY);
  if (m.level > 1) plant(m.mesh, [...[[904.0, -1511.9, 18.5, 1.05, 1.2], [903.45, -1512.5, 18.55, 1.0, 3.1]].map((p) => ['pinkhydrangea', ...p]), ...[[902.5, -1517.1, 19.35, 0.8, 1], [902.2, -1517.9, 19.45, 0.9, 2.4], [902.75, -1516.3, 19.25, 0.7, 4], [901.7, -1517.5, 19.5, 0.95, 5.2], [902.9, -1515.2, 19.05, 0.6, 0.6], [902.6, -1518.3, 19.7, 0.7, 3.4]].map((p) => ['fern', ...p])], m.level);
  for (const [x, z, y, s, h] of [[901.8, -1516.9, 19.5, 0.62, 1.35], [901.1, -1517.6, 19.5, 0.5, 1.1], [901.5, -1518.3, 19.6, 0.5, 0.95]]) echiumRosette(m, W, x, z, y, s, { high: h, leaves: 46, looks: leaves([0x4f7030, 0x5e8038, 0x41602a, 0x6c8c44]), seed: Math.round(x * 5) & 63 });
  // bamboo behind, ivy before it down to the stub of wall, other shrubs that close the garden off
  for (const [i, [x, z, r, top]] of [[900.3, -1520.6, 0.85, 23.9], [901.1, -1520.9, 0.7, 23.6], [899.6, -1519.8, 0.9, 23.3], [898.6, -1520.6, 1.0, 22.9], [900.8, -1522.2, 0.95, 23.9], [900.0, -1523.4, 0.9, 23.3]].entries()) leafMound(m, [x, z, 18.9], r, top - 18.9, { looks: BAMBOO, many: 900, size: 0.085, loose: 2.4, core: 0.7, crown: 1, inside: of('render', 0x3c4520), seed: 140 + i * 9 });
  for (const [x, z, r, top] of [[901.35, -1519.9, 0.75, 21.9], [901.3, -1521.2, 0.6, 21.8], [900.5, -1518.9, 0.85, 21.8], [902.0, -1518.9, 0.55, 20.9]]) mound(x, z, r, top, IVY, { many: 1700, size: 0.05, loose: 1.3 });
  for (const [x, z, r, top] of [[898.2, -1517.6, 1.5, 22.7], [896.4, -1519.6, 1.5, 21.6], [897.6, -1523.2, 1.3, 22.1], [895.6, -1525.4, 1.2, 21.6], [899.6, -1524.0, 1.0, 21.9]]) mound(x, z, r, top, SHRUB, { many: 620, size: 0.085 });
  iviedWall(m, [[898.4, -1525.6, 19.2, 1.8], [901.2, -1523.3, 19.35, 1.8], [901.75, -1521.0, 19.3, 1.75], [902.6, -1518.75, 19.55, 1.35]], { stones: PALE, bare: 0.55, leaves: 2000, ivy: IVY, shade: DARK, seed: 7 });
  // the small grey-leaved tree that hangs over the verge from the left
  airy(m, W, { at: [902.7, -1512.1], floor: LAND, stems: [[5.7, 0.32, 1.65], [0.3, 0.42, 1.5], [5.0, 0.3, 1.75], [2.4, 0.2, 1.8], [6.0, 0.1, 1.85]], forks: 4, thick: 0.045, bark: of('concrete', 0x5d5448), looks: leaves([0x6f7f5a, 0x84946c, 0x59694a, 0x9aa682]), size: 0.07, spray: 30, leafy: 3, seed: 6 });
}

function corner(m) {
  const how = { how: PALE, wide: 0.5 };
  lineWall(m, W, [[893.1, -1537.2], [895.6, -1534.3], [898.3, -1531.3]], { ...how, foot: 19.0, top: [21.6, 21.35], seed: 3 }); // set back behind the pier
  lineWall(m, W, [[898.45, -1531.0], [899.95, -1529.65], [901.45, -1528.75]], { ...how, foot: 19.3, top: [21.55, 21.75], seed: 5 });
  lineWall(m, W, [[901.45, -1528.75], [902.05, -1528.95], [902.35, -1529.6], [902.1, -1533.2], [901.6, -1537.2], [901.1, -1542.1]], { ...how, foot: 19.7, top: [21.75, 22.75], seed: 9 });
  hangingGrass(m, W, [[901.65, -1528.5, 21.8], [902.25, -1528.68, 21.85], [902.66, -1529.5, 21.9], [902.55, -1531.5, 22.0], [902.4, -1533.6, 22.2], [902.0, -1537.5, 22.5]], { drop: [0.9, 1.6], bare: 0.06, out: 0.22, many: 620, green: 0.4, seed: 3 });
  for (const [i, [x, z, y, r]] of [[902.5, -1533.6, 21.9, 0.34], [902.4, -1534.4, 21.7, 0.36], [902.35, -1535.2, 22.1, 0.3], [898.2, -1530.9, 20.75, 0.28], [897.9, -1531.2, 20.5, 0.2], [902.45, -1532.9, 22.3, 0.24]].entries()) leafMound(m, [x, z, y - r], r, r * 1.8, { looks: IVY, flower: PINK, flowers: 0.75, many: 1700, size: 0.05, petal: 0.045, loose: 1.7, inside: of('render', 0x4c2c3e), afar: PINK, seed: 40 + i * 5 });
  for (const [i, [x, z, r, y, h]] of [[900.6, -1533.2, 1.75, 22.0, 4.0], [901.5, -1534.3, 1.3, 22.0, 3.4], [899.5, -1532.4, 1.15, 21.6, 3.1]].entries()) leafMound(m, [x, z, y - 0.6], r, h, { looks: SHRUB, many: 1300, size: 0.075, core: 0.93, loose: 1.7, crown: 1, inside: DARK, seed: 70 + i * 11 });
  for (const [x, z, y, r, h] of [[898.7, -1531.4, 21.2, 0.5, 0.75], [899.3, -1530.7, 21.3, 0.5, 0.7], [897.2, -1532.9, 21.1, 0.55, 0.8], [900.1, -1530.2, 21.4, 0.4, 0.5], [895.6, -1534.8, 21.2, 0.6, 0.8]]) leafMound(m, [x, z, y], r, h, { looks: leaves([0x4b5f30, 0x5d6f3a, 0x3b4c26, 0x7a7c48]), many: 1000, size: 0.06, loose: 2, crown: 1, inside: DARK, seed: Math.round(x * 11) & 127 });
  boxPlanter(m, W, 902.05, -1528.3, LAND(902, -1528.3), { wide: 0.46, high: 0.5, turn: 0.6, hex: 0x6e5038, others: [0x7a5a40, 0x64472f, 0x856650] }); if (m.level > 1) plant(m.mesh, [['tuft', 902.05, -1528.3, 20.55, 0.34, 1], ['tuft', 901.95, -1528.35, 20.55, 0.3, 3]], m.level);
}

// The bank on the right: gorse by the camera, in its own shade, then bracken and bramble with dead grass hanging in them, going up with the lane.
function hedgeBank(m) {
  const row = (line, foot, more) => looseHedge(m, W, line, foot, { step: 1.0, loose: 1.7, shade: 0.28, ...more });
  row([[911.2, -1504.5], [910.6, -1508.2], [909.75, -1511.4], [909.3, -1513.8]], 18.7, { high: 3.5, wide: 2.1, looks: FURZE, many: 1500, size: 0.068, seed: 3 });
  row([[909.15, -1514.2], [908.9, -1517.0]], 18.95, { high: 3.55, wide: 2.0, looks: [...FURZE.slice(0, 2), ...BRAKE], many: 1900, size: 0.068, shade: 0.2, seed: 8 });
  row([[908.8, -1517.2], [908.3, -1521.5]], 19.3, { high: 3.2, wide: 2.0, looks: BRAKE, many: 1300, size: 0.066, seed: 14 });
  row([[908.25, -1521.9], [908.05, -1527.5]], 19.7, { high: 2.95, wide: 2.0, looks: BRAKE, many: 620, size: 0.07, step: 1.25, seed: 21 });
  row([[908.1, -1528.1], [908.3, -1535], [908.5, -1541.5]], 20.3, { high: 2.5, wide: 1.9, looks: BRAKE, many: 360, size: 0.085, step: 1.35, seed: 28 });
  for (const [x, z, y, r, h] of [[909.0, -1513.5, 21.3, 0.85, 1.7], [909.2, -1512.1, 21.3, 0.95, 2.1], [909.0, -1514.7, 21.3, 0.7, 1.4], [909.5, -1510.6, 21.2, 1.0, 2.2], [908.75, -1512.9, 20.0, 0.75, 1.5], [908.8, -1511.4, 19.9, 0.8, 1.7], [908.75, -1514.2, 20.2, 0.65, 1.3]]) gorseBush(m, W, [x, z, y], r, h, { shoots: 420, looks: leaves(FURZE), seed: Math.round(z) & 31 });
  for (const [i, [x, z, y, r, h]] of [[908.85, -1514.4, 19.0, 0.62, 1.5], [908.7, -1513.3, 19.1, 0.65, 1.6], [908.95, -1513.8, 20.2, 0.66, 1.5], [908.8, -1512.1, 19.2, 0.7, 1.7], [909.0, -1512.6, 20.4, 0.7, 1.5], [908.9, -1510.8, 19.2, 0.8, 2.0], [909.1, -1511.3, 20.6, 0.75, 1.5]].entries()) leafMound(m, [x, z, y], r, h, { looks: leaves([...FURZE, 0x2f4620, 0x3a5222]), many: 2600, size: 0.072, loose: 1.8, inside: of('render', 0x131d0d), seed: 200 + i * 9 }); // bramble through the gorse, down to the foot
  if (m.level > 1) plant(m.mesh, Array.from({ length: m.level > 2 ? 34 : 15 }, (_, i) => { const t = (i * 0.618) % 1, z = -1512.6 - t * 15, x = 908.5 - (z + 1512.6) * -0.045 - 0.2 * ((i * 7) % 3), y = LAND(908, z) + 0.25 + 1.9 * ((i * 0.382) % 1); return ['fern', x, z, y, 0.34 + 0.16 * ((i * 0.27) % 1), i * 2.1]; }), m.level);
  sward(m, W, { ring: [[907.3, -1509.5], [907.05, -1512.3], [906.85, -1513.6], [906.4, -1516.3], [905.95, -1519.4], [905.55, -1524], [905.6, -1530], [907.3, -1530], [907.5, -1522], [907.9, -1516], [908.5, -1509.5]], floor: LAND, many: 430, high: [0.08, 0.3], wide: 0.006, thin: 0.1, looks: [...FRESH.slice(0, 3), DRY[3]], fine: true, seed: 11 });
  sward(m, W, { ring: [[908.0, -1509.5], [907.6, -1513.5], [907.25, -1518], [907.0, -1525], [907.9, -1525], [908.3, -1518], [908.9, -1509.5]], floor: LAND, many: 300, high: [0.3, 0.85], wide: 0.0035, thin: 0.15, looks: DRY, fine: true, seed: 14 });
}
function wires(m) {
  const head = [903.45, 30.45, -1557]; telegraphPole(m, [903.15, -1557], 23.2, 30.6, { r: 0.12 }); if (m.level < 2) return;
  const end = [915, 27.9, -1490], P = (t) => [0, 1, 2].map((k) => head[k] + (end[k] - head[k]) * t - (k === 1 ? 4 * 0.9 * t * (1 - t) : 0)), n = 14; for (let i = 0; i < n; i++) m.mesh.bar(P(i / n), P((i + 1) / n), 0.016, of('render', 0x2a2a2a), 4);
}
export const porthlooJunction = built(garden, corner, hedgeBank, wires);

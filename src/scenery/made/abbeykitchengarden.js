// The growing ground north-west of Tresco Abbey Garden: two tunnels of clear film and a wide one of green netting side by side on the slope (OpenStreetMap 232665012, 232665082 and 232665960), the clipped hedges round them, and below these the kitchen garden with its beds in strips, a low white glass frame, pale slabs and posts with wire; behind the hedge a low store on bare earth.
// Read from P89 (from the air), its camera checked here on the hedges the laser survey has; P100 shows the tunnels' tops as well, P64 the whole from further off in an older summer. The survey of 2023 reads bare ground where the tunnels stand: their places are the map's, their heights P89's.
// Drawn in world places: u is x, o is z. Hedges: tools/scenery/own/abbeykitchengarden.json.
// Judged: what grows in each bed, the tunnels' far ends, the store's three other sides, what the small red machine on the earth is.
import { Frame } from '../parts.js';
import { chance } from '../kit.js';
import { gloss, of, surveyed } from '../kit/basics.js';
import { leafMound } from '../kit/planting.js';
import { archedGlass, nettingTunnel, polytunnel } from '../kit/porches.js';
import { cabTractor, growersCrates, sheetedHeap } from '../kit/quayside.js';
import { pentBlock } from '../kit/walls.js';

export const KITCHEN_GARDEN = [-808, -4240];
// the ground every 5 m from (-850, -4262), by the survey
const LAND = surveyed([[12.71, 11.77, 11.1, 10.45, 9.81, 9.09, 8.46, 7.91, 7.31, 6.91, 6.51, 6.14], [12.0, 11.19, 10.46, 9.82, 9.23, 8.62, 8.02, 7.46, 6.93, 6.61, 6.44, 6.13], [11.45, 10.55, 10.03, 9.37, 8.74, 8.18, 7.68, 6.95, 6.53, 6.2, 6.04, 5.88], [11.05, 10.25, 9.69, 9.09, 8.48, 7.88, 7.12, 6.42, 6.31, 5.96, 5.73, 5.57], [10.67, 10.02, 9.43, 8.81, 8.22, 7.55, 6.75, 6.44, 6.18, 5.81, 5.71, 5.51], [10.48, 9.64, 9.09, 8.5, 7.88, 7.32, 6.55, 6.37, 5.94, 5.67, 5.5, 5.42], [10.18, 9.5, 8.85, 8.22, 7.64, 7.12, 6.52, 6.06, 5.67, 5.3, 5.21, 5.36], [9.99, 9.41, 8.69, 8.04, 7.47, 6.8, 6.28, 5.92, 5.58, 5.37, 5.29, 5.24], [9.84, 9.32, 8.59, 7.96, 7.25, 6.64, 6.21, 5.91, 5.56, 5.38, 5.27, 5.21], [9.62, 9.08, 8.44, 7.88, 7.14, 6.55, 6.13, 5.8, 5.51, 5.3, 5.17, 5.13], [9.46, 8.91, 8.36, 7.78, 7.18, 6.54, 6.1, 5.77, 5.5, 5.24, 5.07, 5.1], [9.25, 8.74, 8.1, 7.61, 6.97, 6.46, 6.07, 5.75, 5.47, 5.19, 4.97, 5.07], [9.09, 8.66, 8.07, 7.58, 6.93, 6.37, 6.03, 5.76, 5.44, 5.14, 4.91, 4.8], [8.99, 8.53, 7.99, 7.52, 6.87, 6.29, 5.89, 5.66, 5.34, 5.04, 4.83, 4.76], [8.88, 8.46, 7.88, 7.46, 6.86, 6.37, 5.89, 5.49, 5.18, 4.86, 4.71, 4.71], [8.79, 8.28, 7.82, 7.34, 6.8, 6.37, 5.88, 5.52, 5.19, 4.84, 4.65, 4.57], [8.69, 8.16, 7.73, 7.24, 6.69, 6.28, 5.86, 5.54, 5.15, 4.82, 4.57, 4.7], [8.62, 8.15, 7.68, 7.19, 6.61, 6.27, 5.88, 5.51, 5.19, 4.84, 4.67, 4.73], [8.68, 8.2, 7.63, 7.26, 6.65, 6.29, 5.93, 5.55, 5.27, 5.03, 4.95, 4.85], [8.64, 8.01, 7.62, 7.26, 6.86, 6.57, 5.98, 5.85, 5.5, 5.24, 5.06, 4.95], [8.49, 7.98, 7.59, 7.14, 6.77, 6.33, 5.95, 5.62, 5.38, 5.19, 5.04, 4.95]], -850, -4262, 5);
const P = () => new Frame(0, 0, 1, 0), FILM = gloss(0x7d8986, 'varnish', 150), RIBS = gloss(0xdfe2e0, 'white'), GREEN_NET = of('render', 0x1c3a33), HOOP = of('render', 0x35604f);

// ---- the three tunnels, each from its lower end up the slope
const tunnel = (x0, z0, x1, z1) => { const l = Math.hypot(x1 - x0, z1 - z0); return [new Frame(x0, z0, (x1 - x0) / l, (z1 - z0) / l), { u0: 0, u1: l, o: 0, y: [LAND(x0, z0), LAND(x1, z1)] }]; };
function tunnels(m) {
  const [a, A] = tunnel(-844.6, -4239.0, -845.0, -4255.0), [b, B] = tunnel(-835.6, -4239.0, -836.1, -4258.1), [c, C] = tunnel(-823.2, -4239.4, -823.7, -4257.3);
  polytunnel(m, a, { ...A, half: 2.9, high: 2.15, hoops: 10, ends: ['open', 'shut'], film: FILM, steel: RIBS, ribs: true, skirt: 0.35, seed: 3 }); polytunnel(m, b, { ...B, half: 3.75, high: 2.75, hoops: 13, ends: ['open', 'shut'], film: FILM, steel: RIBS, ribs: true, skirt: 0.4, seed: 9 });
  nettingTunnel(m, c, { ...C, half: 4.4, high: 2.75, hoops: 11, net: GREEN_NET, hoop: HOOP, open: [true, false], seed: 5 });
}

// ---- the beds: four corners in order, rows running from the first pair to the second; soil: its colour
const BEDS = [
  { ring: [[-814.5, -4248.4], [-813.4, -4255.6], [-794, -4253.6], [-793, -4246.2]], soil: 0x77604a }, { ring: [[-796.6, -4238.2], [-792.6, -4244.4], [-783.6, -4243.4], [-783.4, -4237.6]], soil: 0x705a45 },
  { ring: [[-790.4, -4245.4], [-788.2, -4252], [-782.4, -4252.6], [-783.4, -4245.2]], soil: 0x84705c, rows: [[0.12, 0x56722f, 0.35], [0.38, 0x64803a, 0.3]] }, { ring: [[-782, -4237.2], [-777.4, -4243], [-765.4, -4241.8], [-769.6, -4236]], soil: 0x806b57, rows: [[0.5, 0x6d8442, 0.28], [0.86, 0x5b7634, 0.4]] },
  { ring: [[-780.4, -4245.4], [-778.6, -4251.2], [-774.2, -4250.8], [-775.6, -4244.6]], soil: 0x77624e, rows: [[0.25, 0xd9793a, 0.4], [0.75, 0x5f7c38, 0.35]] }, { ring: [[-773.4, -4244.4], [-772, -4249.6], [-763.4, -4247.4], [-764.2, -4243.2]], soil: 0x826e5b, rows: [[0.3, 0x6b8a3f, 0.35], [0.7, 0x58742f, 0.45]] },
  { ring: [[-774, -4219.6], [-778.4, -4228.6], [-765.2, -4227], [-764.2, -4219.2]], soil: 0x7a614d, rows: [[0.45, 0x60743c, 0.3]] },
];
const mix = (a, b, t) => [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t];
function beds(m) {
  const f = P(), near = m.level > 2, fine = m.level > 1; BEDS.forEach(({ ring: [a, b, c, d], soil, rows = [] }, k) => {
    const at = (s, t) => mix(mix(a, b, s), mix(d, c, s), t), wide = Math.hypot(d[0] - a[0], d[1] - a[1]), long = Math.hypot(b[0] - a[0], b[1] - a[1]), n = near ? Math.round(wide / 0.75) * 2 : Math.max(2, Math.round(wide / 5)), L = Math.max(2, Math.round(long / 2.5)), up = near ? (i) => (i % 2 ? 0.22 : 0.12) : () => (fine ? 0.16 : 0.24);
    const V = (i, j) => { const [x, z] = at(j / L, i / n); return [x, z, LAND(x, z) + up(i)]; };
    for (let i = 0; i < n; i++) for (let j = 0; j < L; j++) { const v = near ? 0.9 + 0.16 * chance(k * 31 + i * 3.1 + j * 0.3) : 1, look = of('render', soil); m.flat(f, [V(i, j), V(i, j + 1), V(i + 1, j + 1), V(i + 1, j)], [0, 0, 1], { ...look, color: look.color.map((q) => q * v) }); }
    if (!fine) { for (const [t, hex, h] of rows) { const p = at(0.05, t), q = at(0.95, t), w = new Frame(p[0], p[1], q[0] - p[0], q[1] - p[1]); m.flat(w, [[0, -0.4, LAND(...p) + 0.25 + h / 2], [Math.hypot(q[0] - p[0], q[1] - p[1]), -0.4, LAND(...q) + 0.25 + h / 2], [Math.hypot(q[0] - p[0], q[1] - p[1]), 0.4, LAND(...q) + 0.25 + h / 2], [0, 0.4, LAND(...p) + 0.25 + h / 2]], [0, 0, 1], of('render', hex)); } return; }
    rows.forEach(([t, hex, h], r) => { const N = Math.round(long / 0.62); for (let j = 0; j < N; j++) for (const e of [-0.36, 0.36]) { const q = at((j + 0.5) / N, t + e / wide), s = k * 41 + r * 13 + j * 2 + (e > 0), look = of('render', hex); leafMound(m, [q[0], q[1], LAND(...q) + 0.08], 0.25 + 0.07 * chance(s), h * (0.85 + 0.3 * chance(s * 1.7)), { looks: hex === 0xd9793a ? [look, of('render', 0xe08a3c), of('render', 0x5f7c38)] : [look, { ...look, color: look.color.map((v) => v * 0.8) }], many: near ? 260 : 120, size: 0.1, afar: [look], inside: { ...look, color: look.color.map((v) => v * 0.5) }, seed: s + 1 }); } });
  });
}

// ---- the glass frame, slabs, posts and wire
const WIRE = gloss(0x8d9090, 'grey'), PALE = of('concrete', 0xd2ccc0), POST = of('boards', 0xa59c8b);
function fence(m, line, gap, high, look, lines) {
  const f = P(); for (let i = 1; i < line.length; i++) { const [a, b] = [line[i - 1], line[i]], l = Math.hypot(b[0] - a[0], b[1] - a[1]), n = Math.round(l / gap), at = (t) => mix(a, b, t); for (let j = i > 1 ? 1 : 0; j <= n; j++) { const q = at(j / n), y = LAND(...q); m.mesh.bar(f.at(...q, y - 0.3), f.at(...q, y + high), m.level > 1 ? 0.045 : 0.07, { ...look, whole: true }, 5); } if (m.level > 1) for (let j = 0; j < n; j++) for (const h of lines) { const p = at(j / n), q = at((j + 1) / n); m.mesh.bar(f.at(...p, LAND(...p) + h), f.at(...q, LAND(...q) + h), m.level > 2 ? 0.006 : 0.012, WIRE, 3); } }
}
function things(m) {
  const f = P(), g = new Frame(-810.2, -4241.9, 0.957, -0.29); archedGlass(m, g, { u0: 0, u1: 7.4, o: 0, half: 1.45, y: 7.05, sill: 0.25, high: 1.6, bays: 7, milky: 0.62, seed: 4 });
  for (let i = 0; i < 22; i++) { const q = mix([-802.6, -4238.4], [-795.4, -4243.8], chance(i * 3.7)), x = q[0] + 2.2 * (chance(i * 5.1) - 0.5), z = q[1] + 2.4 * (chance(i * 7.9) - 0.5), t = new Frame(x, z, Math.cos(i * 2.4), Math.sin(i * 2.4)), a = 0.35 + 0.35 * chance(i * 2.3), b = 0.3 + 0.2 * chance(i * 9.1); m.box(t, -a, a, -b, b, LAND(x, z) - 0.1, LAND(x, z) + 0.14 + 0.1 * chance(i), { ...PALE, color: PALE.color.map((v) => v * (0.88 + 0.16 * chance(i * 4.3))) }, { back: true }); }
  fence(m, [[-813.5, -4256.6], [-800, -4255.6], [-786, -4253.6], [-772.5, -4251]], 3.2, 1.5, POST, [0.5, 0.95, 1.4]); fence(m, [[-783, -4232.4], [-765.5, -4230.6]], 1.6, 1.5, of('boards', 0xd4cfc3), [0.3, 0.6, 0.9, 1.2, 1.45]);
  if (m.level > 1) { growersCrates(m, f, -811.2, -4239.2, 6.95, { high: 3, seed: 3 }); growersCrates(m, f, -812.1, -4239.6, 7.0, { high: 2, paint: 0x3f6b52, seed: 5 }); growersCrates(m, f, -826.8, -4238.2, 7.35, { high: 3, paint: 0x4a5c68, seed: 7 }); }
}

// ---- behind the hedge: a low store with a pale roof on bare earth, a heap, a red machine
function store(m) {
  const f = P(), dark = { look: of('boards', 0x67594c), boards: { tones: [0x6a5c4f, 0x5d5145, 0x756758, 0x544a40], look: of('boards', 0x67594c), wide: 0.17, vary: 0.25, from: 2 } };
  pentBlock(m, f, { u0: -829.9, u1: -823.3, high: [-4232.7, 9.35], low: [-4228.5, 8.95], foot: 5.9, walls: { front: dark, back: dark, left: dark, right: dark }, over: [0.15, 0.15, 0.15, 0.3], cover: of('sheet', 0xa9a298), verge: of('boards', 0xc2b8a6), seed: 5 });
  if (m.level < 1) return; sheetedHeap(m, f, -842, -4214.6, 6.1, { l: 4, w: 10, high: 1.35, look: of('render', 0x6a4f3a), seed: 3 }); cabTractor(m, f, -837.4, -4223.1, 6.55, { turn: 0.8, paint: gloss(0xd24a2c, 'red', 120) });
}
export function kitchenGarden(mesh, level, b, Make) { const m = new Make(mesh, level); tunnels(m); beds(m); things(m); store(m); }

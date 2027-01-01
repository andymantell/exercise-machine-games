// Telegraph Tower on St Mary's, a round tower of squared granite (1803), OpenStreetMap 233413389, drawn by landmarks.js, and what stands round it: the long brown-tiled bungalows 233413388 and 1307667873,
// the white garages 233415154, and the block garage down the road, 353163919. From P39, P409 (taken from its roof), P410, P411, P412, P553 and P1059, whose cameras were solved together with the laser survey.
// Angles go round the tower from east through south. Heights are metres over mean sea level.
// Judged: the tower's door (no photograph shows one; the one window out of sight is the lowest on the south-east, so it is put there); the bungalows' north-east side and doors, and every window P39 and P412 do not show,
// taken from the one house to the other; the garages' backs; how many doors the garages' long low part has (two are seen); what the signs on them say, which cannot be read.
// Left out: cars, the blue tractor and the boat on its trailer before the garages (P410), which come and go.
import { block, chance, ridge } from '../kit.js';
import { Frame, lin, Maker } from '../parts.js';
import { between, built, gloss, of, outward, stretch } from '../kit/basics.js';
import { boomAerial, heatPump, meterBox, parapetArm, roundCable, slackWire, steelFlue, steelKiosk, steelStreetLamp, telegraphPole } from '../kit/fittings.js';
import { cabbagePalm, grow, leafMound, palmTree, roseHeads, thicket } from '../kit/planting.js';
import { bargeBoard, eaveBoards, tileSlope } from '../kit/roofs.js';
import { levelBoards, onRound, roundWall, uprightBoards, wallFlank, wallRear } from '../kit/walls.js';
import { boulderWall } from '../drywall.js';
import { boxSash, casement, rollerShutter, upAndOver } from '../kit/windows.js';
import { granite } from '../recipes.js';

const T = [1255.756, -2062.783], RAD = Math.PI / 180, MAP = new Frame(0, 0, 1, 0), P = (r, d, y) => [T[0] + r * Math.cos(d * RAD), y, T[1] + r * Math.sin(d * RAD)];
const IRON = gloss(0x1f2022, 'black'), RUST = of('concrete', 0x6a4a35), LEADEN = of('concrete', 0x77797a), WHITE = gloss(0xf0f1ee), UPVC = gloss(0xf1f2f1);

// ---- The tower
// Warm and streaked with brown on the south and west, grey to the north with pale pointing (P39 beside P410); its foot is darker.
const soft = (a, y) => 0.5 + 0.25 * Math.sin(a * 5.1 + y * 1.3) + 0.25 * Math.sin(a * 11.7 - y * 2.1 + 1.7), warm = (a) => Math.max(0, Math.min(1, 0.55 + 1.1 * Math.cos(a - 145 * RAD)));
const weather = (a, y) => { const w = warm(a), s = soft(a, y), tan = w * (0.35 + 0.65 * s), low = y < 50.9 ? 0.86 : 1, edge = y > 52.9 && y < 53.3 ? 0.88 : 1, k = low * edge * (0.84 + 0.24 * soft(a * 2.3, y * 1.9)); return [k * (0.74 + 0.07 * tan), k * (0.77 - 0.03 * tan), k * (0.84 - 0.29 * tan)]; };
const joints = (a, y) => { const w = warm(a), k = 1 - 0.45 * w; return [0.9 * k, 0.9 * k * (1 - 0.03 * w), 0.92 * k * (1 - 0.1 * w)]; };
const STONE = { tones: [0x918c84, 0x8b867e, 0x979289, 0x86827a, 0x948c81, 0x8e8b86, 0x9a948b].map(lin), look: of('ashlar', 0xaaa69d), mortar: of('concrete', 0xb3ac9f), high: [0.32, 0.36], long: [0.38, 0.8], joint: 0.008, rag: 0.014, swell: 0.012, vary: 0.17, seed: 4 };
const FRAME = gloss(0x4b322b), PALE = gloss(0xa39a94), SIDES = [[125, FRAME], [217.8, PALE], [307, FRAME], [37, FRAME]], ROWS = [[51.043, 52.828], [53.826, 55.572], [56.447, 58.197], [59.392, 60.807]];
const SILL = of('concrete', 0x787368), SLAB = of('render', 0xc9cac4);
const windows = (from, to) => SIDES.flatMap(([d, paint], i) => ROWS.slice(from, to).map(([y0, y1], k) => (i === 3 && !from && !k ? { a: d * RAD, half: 0.5, y0: 49.98, y1: 52.05, head: 0.32, deep: 0.18, sill: of('concrete', 0x9a9284), style: 'door', leaf: 'boards', paint: FRAME } : { ...boxSash(0, 1, y0, y1, 2, { paint, frame: 0.075, style: { split: [], grid: [2, 4], curtains: false } }), a: d * RAD, half: 0.493, head: 0.31, deep: 0.13, sill: i === 0 && !from && !k ? SLAB : SILL })));
const ROOF = of('concrete', 0x7b7a74), GOLD = [0xa8823a, 0xb08f4a, 0x9a7a3c, 0xc3bfae].map((h) => of('concrete', h));

function walls(m) {
  const wall = (r, y0, y1, more) => roundWall(m, T, { r, y0, y1, stone: STONE, weather, joints, seam: 262 * RAD, ...more });
  wall([3.325, 3.325], 49.2, 50.265, { stone: { ...STONE, high: [0.34, 0.37], seed: 9 }, holes: m.level > 1 ? [{ a: 37 * RAD, half: 0.5, y0: 49.98, y1: 50.3, style: null, sill: false, deep: 0.2 }] : [] });
  wall([3.262, 3.222], 50.265, 53.22, { holes: windows(0, 1) }); wall([3.188, 3.184], 53.22, 61.17, { holes: windows(1, 4), stone: { ...STONE, seed: 6 } }); wall([3.19, 3.19], 61.41, 62.25, { stone: { ...STONE, high: [0.4, 0.44], long: [0.5, 1.2], seed: 11 } });
  const n = m.level > 2 ? 64 : m.level > 1 ? 36 : m.level > 0.5 ? 20 : 14, turn = (rings, look, sides = n) => m.mesh.lathe({ x: T[0], z: T[1], sides, rings, ...look }), band = of('concrete', 0x7f7a6f);
  turn([[3.325, 50.265], [3.25, 50.3]], band); turn([[3.225, 53.2], [3.18, 53.235]], of('concrete', 0x77736a)); turn([[3.18, 61.15], [3.29, 61.18], [3.307, 61.2], [3.307, 61.37], [3.28, 61.41], [3.18, 61.43]], band);
  turn([[3.18, 62.235], [3.24, 62.25], [3.25, 62.265], [3.25, 62.36], [3.225, 62.385], [2.86, 62.385], [2.85, 62.37], [2.85, 61.8]], of('concrete', 0x6a665d)); turn([[2.86, 61.8], [0.01, 61.83]], ROOF);
  if (m.level > 2) for (let i = 0; i < 1500; i++) { // the coping from above, as P409 has it: lichen in gold and grey
    const q = (k) => chance(i * 1.7 + k * 9.1), r = 3.21 - 0.34 * q(1) ** 1.6, a = q(2) * 6.2832, s = 0.01 + 0.04 * q(3) ** 2, c = T[0] + r * Math.cos(a), z = T[1] + r * Math.sin(a); m.flat(MAP, Array.from({ length: 7 }, (_, j) => { const t = (j / 7) * 6.2832, e = s * (0.6 + 0.7 * q(10 + j)); return [c + e * Math.cos(t), z + e * Math.sin(t), 62.388 + i * 2e-6]; }), [0, 0, 1], GOLD[Math.floor(q(4) * 4)]);
  }
}

// What is fixed to the wall: the rain pipe and its hopper, a thin cable down beside it, a slack cable round the north side, washes of old paint, arms for aerials on the parapet.
function onTheWall(m) {
  if (m.level < 1) return; const near = m.level > 2, R = (y) => (y < 50.265 ? 3.33 : y < 53.22 ? 3.25 : 3.19), run = (d, y0, y1, r, look, off = 0.05) => m.mesh.bar(P(R(y0 + 0.01) + off, d, y0), P(R(y1 - 0.01) + off, d, y1), r, look, near ? 10 : 5), at = 175.7;
  run(at, 52.2, 60.95, 0.045, IRON, 0.08); run(at, 50.28, 52.2, 0.045, RUST, 0.08); if (m.level < 2) return;
  const f = onRound(T, 3.19, at * RAD); block(m, f, -0.13, 0.13, 0, 0.2, 61.0, 61.28, IRON, { c: 0.02 }); block(m, f, -0.08, 0.08, 0.02, 0.15, 60.88, 61.0, IRON, { c: 0.02 }); for (const y of [59.3, 57.4, 55.5, 53.6, 52.2, 50.9]) m.box(onRound(T, R(y), at * RAD), -0.07, 0.07, 0, 0.14, y, y + 0.05, y > 52 ? IRON : RUST, { under: true });
  run(167.8, 50.3, 61.1, 0.011, IRON, 0.012); roundCable(m, T, 3.33, [[168 * RAD, 50.22], [141 * RAD, 50.2]], { thick: 0.02, look: RUST });
  roundCable(m, T, 3.19, [[250.6 * RAD, 60.2], [256 * RAD, 59.9], [263 * RAD, 59.58], [272 * RAD, 59.3], [284 * RAD, 59.2], [300 * RAD, 59.4]], { thick: 0.02 });
  for (const [d, y, w, h, s] of [[151, 59.55, 0.3, 0.2, 1], [145, 59.38, 0.22, 0.18, 2], [155, 54.8, 0.16, 0.12, 3], [138, 53.5, 0.36, 0.52, 4], [144, 53.15, 0.18, 0.1, 5], [203, 57.2, 0.5, 0.05, 6]]) { const g = onRound(T, R(y) + 0.02, d * RAD); m.flat(g, Array.from({ length: 9 }, (_, i) => { const t = (i / 9) * 6.2832, e = 0.5 * (0.7 + 0.5 * chance(s * 7 + i)); return [Math.cos(t) * e * w, 0.006, y + Math.sin(t) * e * h]; }), [0, 1, 0], of('render', s === 6 ? 0xa9b4c4 : 0xc8c4b6)); }
  for (const [d, y] of [[84, 59.5], [84, 58], [84, 56.5], [287, 60.8], [287, 60.2]]) { const g = onRound(T, 3.19, d * RAD); m.box(g, -0.05, 0.05, -0.02, 0.022, y - 0.16, y + 0.16, of('render', 0x23221f)); }
  for (const [d, e, y] of [[186.5, 193, 61.65], [140, 142, 61.62]]) parapetArm(m, P(3.15, d, 62.33), P(3.72, d - 2, 62.5), P(3.2, e, y));
  meterBox(m, onRound(T, 3.3, 226 * RAD), -0.3, 0.3, 50.72, 51.35);
}

// The lookout on the roof, a later thing of brown posts and glass with boards across its back, under a flat felt roof (P39, P410, P412), and what stands by it: a stub of brick, the aerials, two whips.
function lookout(m) {
  const plan = [[2.33, 0.48], [2.35, -0.4], [1.2, -1.8], [-0.45, -1.86], [-1.8, -0.55], [-1.82, 0.5]].map(([x, z]) => [T[0] + x, T[1] + z]), mid = [T[0] + 0.25, T[1] - 0.55], inn = (k) => plan.map(([x, z]) => [mid[0] + (x - mid[0]) * k, mid[1] + (z - mid[1]) * k]), Q = inn(0.94), BROWN = gloss(0x32261f, 'brown'), FELT = of('concrete', 0x2c2d2e), DULL = of('render', 0x26241f), y0 = 61.8, top = 64.0;
  const lights = [[0.5], [0.36, 0.7], [0.33, 0.64], [0.5], [0.38], null], n = Q.length, fine = m.level > 1;
  Q.forEach((p, i) => {
    const { f, long } = between(p, Q[(i + 1) % n]); m.wall(f, { u0: 0, u1: long, y0, top: [[0, 62.5], [long, 62.5]], look: i === 5 ? of('boards', 0x4b4f52) : BROWN });
    if (lights[i]) m.window(f, -0.04, { u0: 0.03, u1: long - 0.03, y0: 62.5, y1: top - 0.1, style: { split: lights[i], curtains: false }, make: 'casement', paint: BROWN, frame: 0.07, ajar: false });
    else uprightBoards(m, f, { u0: 0, u1: long, y0: 62.3, top: [[0, top], [long, top]], tones: [0x53585b, 0x4b5053, 0x5a5f62], look: of('boards', 0x53585b), wide: 0.16, seed: 3 });
    m.flat(f, [[0, -0.09, y0], [long, -0.09, y0], [long, -0.09, 62.5], [0, -0.09, 62.5]], [0, -1, 0], DULL); if (fine) for (const u of [0, long]) m.box(f, u - 0.06, u + 0.06, -0.06, 0.03, 62.4, top, BROWN, { back: true });
    const e = between(plan[i], plan[(i + 1) % n]); m.flat(e.f, [[0, 0, top], [e.long, 0, top], [e.long, 0, 64.12], [0, 0, 64.12]], [0, 1, 0], FELT); const c = e.f, k = [(mid[0] - c.x) * c.t[0] + (mid[1] - c.z) * c.t[1], (mid[0] - c.x) * c.n[0] + (mid[1] - c.z) * c.n[1]]; m.flat(c, [[0, 0, 64.12], [e.long, 0, 64.12], [k[0], k[1], 64.27]], [0, 0, 1], FELT); m.flat(c, [[0, 0, top], [e.long, 0, top], [k[0], k[1], top]], [0, 0, -1], DULL);
  });
  const BRICK = of('concrete', 0x74594c), [bx, bz] = [1256.5, -2060.85]; m.box(MAP, bx - 0.28, bx + 0.28, bz - 0.2, bz + 0.2, 61.8, 63.45, BRICK, { back: true }); if (!fine) return; m.box(MAP, bx - 0.31, bx + 0.31, bz - 0.23, bz + 0.23, 63.45, 63.52, of('concrete', 0x8b8579), { under: true, back: true });
  const ALU = gloss(0xaeb2b4, 'grey'), bar = (a, b, r) => m.mesh.bar(a, b, r, ALU, 5); bar([1254.7, 62.3, -2064.7], [1254.7, 65.65, -2064.7], 0.024); bar([1258.3, 62.1, -2062.45], [1258.3, 65.3, -2062.45], 0.024); bar([1258.3, 63.5, -2062.45], [1257.9, 63.55, -2062.6], 0.02); bar([1258.75, 62.1, -2062.3], [1258.75, 63.5, -2062.3], 0.02); bar([1255.9, 64, -2064.5], [1255.9, 66.1, -2064.5], 0.006); bar([1256.3, 64, -2064.3], [1256.3, 65.9, -2064.3], 0.005);
  const rods = (a, b, n, l) => { bar(a, b, 0.014); for (let i = 0; i < n; i++) { const t = i / (n - 1), q = a.map((v, k) => v + (b[k] - v) * t), w = l * (0.7 + 0.3 * t); bar([q[0], q[1] - w / 2, q[2]], [q[0], q[1] + w / 2, q[2]], 0.007); } }; rods([1255.5, 65.3, -2065.35], [1254.75, 64.75, -2064.75], 5, 0.5); rods([1254.95, 64.9, -2064.95], [1254.55, 65.55, -2064.55], 4, 0.4); // the one by the glass stands its rods upright (P39)
  boomAerial(m, MAP, [1258.2, -2062.5, 64.6], [1256.9, -2062.2, 64.75], 9, 0.34, ALU); boomAerial(m, MAP, [1258.3, -2062.45, 65.2], [1258.5, -2061.9, 65.3], 3, 0.5, ALU);
}

// ---- Before the tower: the lawn's kerb, the telephone box, the street lamp, the stone-edged bed across the drive, the poles and their wires
const KERB = [[1244.1, -2054.9, 49.7], [1245.8, -2054.0, 49.7], [1247.5, -2054.4, 49.74], [1249.8, -2054.65, 49.8], [1252.8, -2055.6, 49.83], [1256.3, -2057.1, 49.79], [1260, -2059.9, 49.73], [1263, -2063, 49.62]], BED = [[1248.8, -2050.3, 49.68], [1251.3, -2051.4, 49.76], [1253.1, -2052.3, 49.76], [1254.6, -2050.4, 49.73]];
const HONEY = { tones: [0xb09a6c, 0xa58f63, 0xbba57a, 0x9a8560, 0xa8977a, 0xb8a888].map(lin), look: of('rubble', 0xae9a72), mortar: of('concrete', 0x8f8266), high: [0.14, 0.26], long: [0.2, 0.52], split: 0.3 };
const POLES = [[1234.05, -2049.6, 49.3, 58.3], [1219.5, -2091.4, 48.7, 56.95], [1204.8, -2137.3, 48.4, 57.15]];
function before(m) {
  const fine = m.level > 1, near = m.level > 2;
  if (fine) for (let i = 1; i < KERB.length; i++) { const [a, b] = [KERB[i - 1], KERB[i]], [f, L] = stretch(MAP, a, b), n = near ? Math.max(1, Math.round(L / 0.9)) : 1; for (let k = 0; k < n; k++) { const u = (L * k) / n, v = (L * (k + 1)) / n, y = (t) => a[2] + ((b[2] - a[2]) * t) / L; block(m, f, u + 0.005, v - 0.005, -0.07, 0.07, -0.2, 0.06, of('concrete', chance(i * 7 + k) < 0.5 ? 0x8a857a : 0x7f7a6f), { c: 0.02, back: true, way: ([p, o, h]) => [p, o, h + y(p)] }); } }
  const K = new Frame(1245.2, -2057.77, 0.9135, -0.4067); steelKiosk(m, K, 0, 0, 49.62, { w: 0.88, high: 2.06, figure: [3] }); if (fine) m.box(MAP, 1244.0, 1245.4, -2057.1, -2055.9, 49.5, 49.7, of('concrete', 0x9b9587), { back: true });
  steelStreetLamp(m, new Frame(1252.0, -2050.75, -0.775, 0.632), 0, 0, 49.75, { high: 6.25 });
  for (let i = 1; i < BED.length; i++) { const [f, L] = stretch(MAP, BED[i], BED[i - 1]), y = Math.min(BED[i][2], BED[i - 1][2]); const top = [[0, y + 0.95], [L, y + 0.95]], w = { u0: 0, u1: L, y0: y - 0.25, top }; if (near) granite(m, f, w, 'coursed', { ...HONEY, seed: i + 2 }); else m.wall(f, { ...w, look: HONEY.look }); if (m.level > 0.5) m.box(f, 0, L, -0.3, 0.02, y + 0.9, y + 0.97, of('concrete', 0xa89873), { back: true }); m.wall(f.back(0, 0), { u0: -L, u1: 0, o: 0.3, y0: y, top: [[-L, y + 0.95], [0, y + 0.95]], look: HONEY.look }); }
  { const f = between([1247.9, -2048.6], [1248.8, -2050.3]).f, L = Math.hypot(0.9, 1.7), w = { u0: 0, u1: L, y0: 49.4, top: [[0, 50.63], [L, 50.63]] }; if (near) granite(m, f, w, 'coursed', { ...HONEY, seed: 9 }); else m.wall(f, { ...w, look: HONEY.look }); }
  POLES.forEach(([x, z, y0, y1]) => telegraphPole(m, [x, z], y0 - 0.5, y1, { look: of('concrete', 0x4c463e), r: 0.12 })); if (!fine) return;
  const [a, b, c] = POLES, arm = [a[0] - 1.15, a[3] - 0.05, a[1] - 0.25]; m.mesh.bar([a[0], a[3] - 0.05, a[1]], arm, 0.035, IRON, 6); m.mesh.bar(arm, [arm[0], a[3] - 1.0, arm[2]], 0.02, IRON, 5); m.mesh.bar([arm[0], a[3] - 1.0, arm[2]], [a[0], a[3] - 1.75, a[1]], 0.03, IRON, 6);
  for (const [p, q] of [[arm, [b[0], b[3] - 0.3, b[1]]], [[a[0], a[3] - 2, a[1]], [b[0], b[3] - 0.7, b[1]]], [[b[0], b[3] - 0.3, b[1]], [c[0], c[3] - 0.3, c[1]]], [arm, [1235.9, 59.5, -2016]], [[a[0], a[3] - 2, a[1]], [1232.5, 57.4, -2016]]]) slackWire(m, p, q, 0.5);
}

export function telegraphTower(mesh, level) { const m = new Maker(mesh, level); walls(m); onTheWall(m); lookout(m); before(m); }

// ---- The bungalows: two alike end to end under one roof of brown tiles, 26.4 m long. B: u along the road side from the north-west, o out to the road
const B = new Frame(1234, -2096, 0.4335, 0.9012), RANGE = 26.44, DEEP = 8.6, RIDGE = 53.83, EAVE = 51.88, OVER = 0.42, FOOT = 48.9, MIDDLE = -DEEP / 2, HALF = 13.2, RENDER = of('render', 0xe9eae6), TILES = { far: 0x5a4942, tones: [0x5d4c45, 0x584841, 0x625149, 0x5b4b43], wide: 0.3, gauge: 0.345, rolls: 1 };
const slab = 49.45, pitch = (RIDGE - EAVE) / (OVER - MIDDLE), roofAt = (o) => RIDGE - pitch * Math.abs(o - MIDDLE);
const FRONT = [casement(0.95, 2.95, 50.35, 51.57, [0.5]), casement(6.75, 8.1, 49.75, 51.57, [], { style: { split: [0.3], vent: [0, 0.74] } }), casement(10.32, 11.64, 50.55, 51.57, [0.5]), { u0: 4.3, u1: 5.25, y0: slab, y1: 51.5, style: 'door', leaf: 'glazed', paint: UPVC, sill: false }].map((h) => ({ ...h, deep: 0.24, ...(h.style.split && !Array.isArray(h.style) ? {} : h.style === 'door' ? {} : { style: { split: h.style } }) }));
const REAR = [casement(1.3, 2.9, 50.35, 51.5), casement(4.7, 5.5, 50.8, 51.5), { u0: 6.6, u1: 7.5, y0: slab, y1: 51.45, style: 'door', leaf: 'half', paint: UPVC, sill: false }, casement(9.0, 11.2, 50.35, 51.5)].map((h) => ({ ...h, style: h.style ?? { split: h.u1 - h.u0 > 1 ? [0.5] : [] } }));
function bungalow(m, k) {
  const a = k ? HALF : 0, b = k ? RANGE : HALF, move = (l) => l.map((h) => ({ ...h, u0: h.u0 + a, u1: h.u1 + a })), head = roofAt(0) - 0.16, fine = m.level > 1;
  m.wall(B, { u0: a, u1: b, y0: FOOT, top: [[a, head], [b, head]], look: RENDER, holes: move(FRONT) }); wallRear(m, B, { u0: a, u1: b, o: -DEEP, y0: FOOT, top: [[a, head], [b, head]], look: RENDER, holes: move(REAR) });
  const end = k ? 1 : -1, u = k ? RANGE : 0, line = [[-DEEP, head], [MIDDLE, RIDGE - 0.16], [0, head]]; wallFlank(m, B, u, end, { o0: -DEEP, o1: 0, y0: FOOT, top: line, look: RENDER });
  const { g, s } = outward(B, u, end), at = (o, y) => [s * o, y], edge = [[OVER, EAVE], [MIDDLE, RIDGE], [-DEEP - OVER, EAVE]].map(([o, y]) => at(o, y)).sort((p, q) => p[0] - q[0]); if (k) uprightBoards(m, g, { u0: Math.min(s * -DEEP, 0), u1: Math.max(s * -DEEP, 0), o: 0.03, y0: EAVE - 0.3, top: line.map(([o, y]) => at(o, y)).sort((p, q) => p[0] - q[0]), tones: [0x2f2d2b, 0x383532, 0x292725], look: of('boards', 0x33302d), wide: 0.15, seed: 5 }); // the dark boards of the end by the tower (P411)
  for (const i of [1, 2]) bargeBoard(m, g, [edge[i - 1][0], 0.16, edge[i - 1][1] + 0.03], [edge[i][0], 0.16, edge[i][1] + 0.03], [0, 1, 0], WHITE, 0.17);
  const l = k ? a : a - 0.14, r = k ? b + 0.14 : b; for (const [o, n] of [[OVER, 3], [-DEEP - OVER, 8]]) tileSlope(m, B, { left: () => l, right: () => r, top: [MIDDLE, RIDGE], foot: [o, EAVE], kind: TILES, seed: n + k * 20 });
  ridge(m, B, l, r, MIDDLE, RIDGE + 0.1, pitch, of('pantile', 0x6b584a)); for (const [o, way] of [[OVER, 1], [-DEEP - OVER, -1]]) eaveBoards(m, B, l, r, o, EAVE, { deep: 0.2, inn: 0.42, way });
  for (const [o, n] of [[0, 1], [-DEEP, -1]]) m.flat(B, [[l, o, EAVE - 0.16], [r, o, EAVE - 0.16], [r, o + n * OVER, EAVE - 0.16], [l, o + n * OVER, EAVE - 0.16]], [0, 0, -1], UPVC);
  if (fine) { // gold lichen along the ridge (P409)
    if (m.level > 2) for (let i = 0; i < 260; i++) { const q = (n) => chance(i * 2.3 + n * 7.7 + k), o = MIDDLE + (q(1) - 0.5) * (q(2) < 0.7 ? 0.5 : 5), c = a + (b - a) * q(3), y = roofAt(o) + 0.045 + (Math.abs(o - MIDDLE) < 0.13 ? 0.1 : 0), e = 0.02 + 0.05 * q(4) ** 2; m.flat(B, Array.from({ length: 6 }, (_, j) => { const t = (j / 6) * 6.283, w = e * (0.6 + 0.7 * q(9 + j)); return [c + w * Math.cos(t), o + w * Math.sin(t), y - pitch * w * Math.sin(t) * Math.sign(o - MIDDLE)]; }), [0, 0, 1], GOLD[i % 4]); }
    if (k) { steelFlue(m, B, 15.6, -1.0, roofAt(-1) + 0.05, roofAt(-1) + 0.72, 0.11); const [x, , z] = B.at(16.35, -0.75, 0), y = roofAt(-0.75); m.mesh.lathe({ x, z, sides: 10, rings: [[0.09, y - 0.05], [0.09, y + 0.16], [0.07, y + 0.17], [0.07, y + 0.26], [0.01, y + 0.28]], ...gloss(0x8f9496, 'grey') }); }
    else heatPump(m, B, 0.7, 0.18, slab - 0.15, { lid: of('boards', 0xb8ad98) });
    const bu = a + 12.5; m.mesh.bar(B.at(bu, 0.02, 51.5), B.at(bu, 0.34, 51.56), 0.01, IRON, 5); m.mesh.bar(B.at(bu, 0.02, 51.05), B.at(bu, 0.02, 51.62), 0.01, IRON, 5); if (m.level > 2) for (let i = 0; i < 9; i++) { const t = (v) => { const w = v * 0.62; return B.at(bu, 0.16 + 0.12 * Math.cos(w) * (1 - v * 0.07), 51.36 + 0.13 * Math.sin(w) * (1 - v * 0.07)); }; m.mesh.bar(t(i), t(i + 1), 0.007, IRON, 4); } // a bracket of scrolled iron for a basket
  }
}

// ---- Their garden on the road: an old wall with a gate pier under the clipped hedge (P39), then a bank of wild roses and shrubs (P412), and the palms between house and tower
const BANK = [[1223.2, -2092.6], [1227.2, -2086.9], [1231.6, -2080.4], [1235.2, -2074.6], [1237.4, -2070.9]], AT = [1221.4, -2095.4];
const CELL = 0.6, HEIGHTS = Array.from({ length: 44 }, (_, j) => Array.from({ length: 32 }, (_, i) => {
  const x = AT[0] + i * CELL, z = AT[1] + j * CELL; let d = 9, side = 0; for (let k = 1; k < BANK.length; k++) { const [a, b] = [BANK[k - 1], BANK[k]], l = Math.hypot(b[0] - a[0], b[1] - a[1]), t = [(b[0] - a[0]) / l, (b[1] - a[1]) / l], p = Math.max(0, Math.min(l, (x - a[0]) * t[0] + (z - a[1]) * t[1])), q = [x - a[0] - t[0] * p, z - a[1] - t[1] * p], e = Math.hypot(...q); if (e < d) { d = e; side = -q[0] * t[1] + q[1] * t[0]; } }
  const w = side > 0 ? 0.35 : 3.1; const lump = 0.3 * Math.sin(x * 2.1 + z * 0.9) * Math.sin(z * 2.6 - x * 0.7) + 0.22 * Math.sin(x * 4.3 - z * 1.3 + 1) * Math.sin(z * 3.9 + 2); // one shrub beside another, not a lawn
  return d > w ? 0 : Math.round(100 * Math.max(0.25, lump * Math.min(1, d + 0.5) + (side > 0 ? 0.95 - d : 1.0 + 1.2 * Math.sin(Math.min(1, d / 1.5) * 1.57) - 0.25 * (d / 3.1))));
}));
const LUSH = [0x3a5c24, 0x456a29, 0x2f4f1f, 0x517534, 0x3f6226, 0x28441c, 0x5f7f3c].map((h) => of('render', h));
const EYE = [1227.04, 50.76, -2081.48], BLOOMS = [[0.8176, -0.0217, 0.5754], [0.8038, -0.0199, 0.5946], [0.747, 0.0142, 0.6646], [0.7875, -0.15, 0.5978], [0.7122, -0.1654, 0.6822], [0.7386, -0.1426, 0.6589], [0.5391, -0.1002, 0.8362], [0.5601, -0.0681, 0.8256], [0.6334, -0.1073, 0.7663], [0.755, 0.0645, 0.6525], [0.83, 0.042, 0.556], [0.72, -0.06, 0.69], [0.8, -0.11, 0.59], [0.66, -0.13, 0.74], ...Array.from({ length: 26 }, (_, i) => { const a = 0.42 + 0.9 * chance(i * 3.1 + 5), y = -0.2 + 0.24 * chance(i * 5.3 + 2); return [Math.cos(a), y, Math.sin(a)]; })];
function roadside(m) {
  const fine = m.level > 1;
  const over = thicket(m, { at: AT, cell: CELL, base: 49.1, heights: HEIGHTS, foot: 49.15, leaves: 1500, bush: LUSH, wild: (x) => (x < 1228 ? 0.1 : -0.15) }); roseHeads(m, over, EYE, BLOOMS, { petal: gloss(0xc2246f), heart: gloss(0xd9a53c), size: 0.05 });
  leafMound(m, [1236.6, -2072.9, 49.3], 1.25, 2.5, { looks: [0x55634a, 0x485640, 0x66745a, 0x3b4834].map((h) => of('render', h)), seed: 7, thick: 2.6 }); // a grey-green shrub, soft against the dark ones
  grow(m, 'telegraph'); if (m.level < 1) return; boulderWall(m, MAP, [[1221.0, -2108.2, 48.95, 49.75], [1223.2, -2103.6, 49.05, 49.85], [1226.3, -2097.4, 49.15, 49.95]], { looks: [0x8d877c, 0x9a9488, 0x7e786d, 0xa59f93].map((c) => of('concrete', c)), wide: 0.5, size: 0.42, seed: 5, round: false });
  const f = new Frame(1227.0, -2096.3, B.t[0], B.t[1]), G = of('concrete', 0x8f8a7e); m.box(f, -0.25, 0.25, -0.25, 0.25, 48.8, 50.35, G, { back: true }); m.box(f, -0.37, 0.37, -0.37, 0.37, 50.35, 50.46, of('concrete', 0x9c978b), { back: true, under: true }); if (fine) for (const [t, n] of [[f, 1]]) { const [x, , z] = t.at(0, 0, 0); m.mesh.lathe({ x, z, sides: 4 * n, rings: [[0.5, 50.45], [0.3, 50.56], [0.02, 50.6]], ...of('concrete', 0x9c978b) }); }
}
function palms(m) {
  cabbagePalm(m, MAP, 1248.5, -2067.5, 49.6, 52.8, [[1248.5, -2067.5, 57.2, 1.75], [1250.9, -2067.3, 57.3, 1.31], [1248.1, -2067.9, 55.9, 1.69], [1248.9, -2067.2, 56.4, 1.38], [1247.7, -2067.3, 54.9, 1.50], [1249.2, -2068.4, 54.6, 1.50]], 0.13, 'darkcrown');
  cabbagePalm(m, MAP, 1244.2, -2074.7, 49.4, 51.9, [[1243.9, -2074.9, 53.5, 2.62], [1244.9, -2075.3, 53.1, 1.88], [1244.5, -2073.9, 53.0, 1.88]], 0.16, 'darkcrown'); cabbagePalm(m, MAP, 1243.5, -2072.6, 49.4, 51.6, [[1243.3, -2072.8, 53.7, 1.50], [1244.0, -2072.3, 53.3, 1.38], [1242.8, -2072.3, 52.9, 1.25]], 0.1, 'darkcrown'); cabbagePalm(m, MAP, 1245.3, -2062.3, 49.6, 51.8, [[1245.1, -2062.1, 52.9, 1.50], [1246.0, -2062.7, 52.7, 1.25]], 0.1, 'darkcrown');
  palmTree(m, MAP, { low: [1241.7, -2079.6, 49.3], fork: [1241.5, -2079.7, 52.9], r: 0.075, heads: [[1241.5, -2079.7, 53.1, 1.81]], kind: 'palecrown' });
  cabbagePalm(m, MAP, 1251.7, -2046.8, 49.6, 53.0, [[1251.7, -2046.8, 54.9, 1.88]], 0.13, 'darkcrown'); cabbagePalm(m, MAP, 1250.1, -2046.2, 49.6, 51.9, [[1250.1, -2046.2, 52.9, 1.50]], 0.1, 'darkcrown');
}

// ---- The garages. G: u along their doors from the north, o out to the yard
const G = new Frame(1262.5, -2084.3, 0.3315, 0.9435), LOW = 20.5, LONG = 27.45, BACK = -5.9, YARD = 49.6, GARAGE = of('render', 0xe6e8e5), EDGE = gloss(0x3b4142, 'black');
function garages(m) {
  const fine = m.level > 1, low = 52.02, high = 52.82, bay = LOW / 8, doors = Array.from({ length: 8 }, (_, i) => ({ u0: LOW - (i + 1) * bay + 0.1, u1: LOW - i * bay - 0.1, y0: YARD, y1: 51.84 })), hole = (h) => ({ ...h, style: null, sill: false, deep: 0.12 }), big = { u0: 21.04, u1: 23.6, y0: YARD, y1: 51.93 }, side = (u, a, b, y, way) => m.wall(G.across(u, 0, way), way > 0 ? { u0: -b, u1: -a, y0: 49, top: [[-b, y], [-a, y]], look: GARAGE } : { u0: a, u1: b, y0: 49, top: [[a, y], [b, y]], look: GARAGE });
  m.wall(G, { u0: 0, u1: LOW, y0: 49, top: [[0, low], [LOW, low]], look: GARAGE, holes: doors.map(hole) }); for (const d of doors) upAndOver(m, G, { ...d, deep: 0.1 });
  m.wall(G, { u0: LOW, u1: LONG, o: 0.06, y0: 49, top: [[LOW, high], [LONG, high]], look: GARAGE, holes: [hole(big)] }); rollerShutter(m, G, { ...big, o: 0.06 }); side(0, BACK, 0, low, -1); side(LOW, BACK, 0.06, high, -1); side(LONG, BACK, 0.06, high, 1);
  const k = G.back(0, 0); m.wall(k, { u0: -LOW, u1: 0, o: -BACK, y0: 49, top: [[-LOW, low], [0, low]], look: GARAGE }); m.wall(k, { u0: -LONG, u1: -LOW, o: -BACK, y0: 49, top: [[-LONG, high], [-LOW, high]], look: GARAGE });
  for (const [a, b, o, y] of [[-0.06, LOW, 0.05, low], [LOW - 0.05, LONG + 0.06, 0.12, high]]) { m.flat(G, [[a, BACK - 0.05, y + 0.04], [b, BACK - 0.05, y + 0.04], [b, o, y + 0.06], [a, o, y + 0.06]], [0, 0, 1], of('concrete', 0x6d6f6e)); m.box(G, a, b, o - 0.06, o, y - 0.01, y + 0.08, EDGE, { under: true, back: true }); m.box(G, a, b, BACK - 0.06, BACK, y - 0.01, y + 0.07, EDGE, { under: true, back: true }); }
  if (!fine) return; const o = 0.06; for (let i = 1; i < 4; i++) m.box(G, LOW + 0.02, LONG - 0.02, o, o + 0.012, high - i * 0.2, high - i * 0.2 + 0.012, of('render', 0xc2c5c3)); m.box(G, LOW, LONG, o, o + 0.03, 51.96, 52.02, WHITE, { under: true }); m.pipe(G, LONG - 0.14, o, YARD, high - 0.1, WHITE);
  for (const [u, y] of [[22.27, 52.58], [23.95, 52.68]]) { m.box(G, u - 0.03, u + 0.03, o, o + 0.1, y - 0.03, y + 0.03, IRON, { under: true }); m.box(G, u - 0.12, u + 0.12, o + 0.08, o + 0.2, y - 0.1, y + 0.06, gloss(0x3c4043, 'grey'), { under: true, back: true }); }
  const sign = (u0, u1, y0, y1, look, ink, lines) => { m.box(G, u0, u1, o, o + 0.02, y0, y1, look, { under: true }); if (m.level > 2) lines.forEach(([a, b, h, t]) => m.box(G, u0 + (u1 - u0) * a, u0 + (u1 - u0) * b, o + 0.02, o + 0.022, y0 + (y1 - y0) * h, y0 + (y1 - y0) * h + t, ink)); }; // what they say cannot be read
  sign(24.43, 25.74, 51.36, 51.65, gloss(0x3c67a8), gloss(0xdfe6ef), [[0.08, 0.92, 0.62, 0.05], [0.2, 0.8, 0.38, 0.03], [0.12, 0.88, 0.15, 0.03]]); sign(24.45, 25.8, 50.68, 51.08, gloss(0xe3dd84), gloss(0x6a6a50), [[0.1, 0.7, 0.72, 0.035], [0.1, 0.9, 0.5, 0.03], [0.1, 0.85, 0.3, 0.03], [0.1, 0.6, 0.1, 0.03]]);
  for (const [a, b, y] of [[23.95, 24.3, 51.06], [23.8, 24.25, 50.98], [23.75, 24.28, 50.88]]) m.box(G, a, b, o, o + 0.004, y, y + 0.045, gloss(0x4a5a80));
}

// ---- The block garage by the road. R: u along its road side from the west
const R = new Frame(1213.4, -2114.2, 0.9693, -0.2457), BLOCKS = { tones: [0x8a8a86, 0x7f807c, 0x94938d, 0x767773, 0x8d8b82].map(lin), look: of('concrete', 0x86867f), mortar: of('concrete', 0x6d6c66), high: [0.222, 0.222], long: [0.445, 0.445], joint: 0.006, vary: 0.16 }, RUSTY = { ...BLOCKS, tones: [0x8f6f62, 0x82665b, 0x99796b].map(lin), look: of('concrete', 0x8c6e62), seed: 4 };
function blockGarage(m) {
  const W = 7.32, D = 4.7, top = (o) => 51.42 + 0.085 * o, foot = 48.5, wide = { u0: 2.25, u1: 4.8, y0: 48.95, y1: 50.98 }, fine = m.level > 1, laid = (f, w, how) => (fine ? granite(m, f, w, 'squared', how) : m.wall(f, { ...w, look: how.look }));
  laid(R, { u0: 0, u1: W, y0: foot, top: [[0, top(0)], [W, top(0)]], holes: [{ ...wide, style: null, sill: false, deep: 0.1 }] }, BLOCKS);
  const A = R.across(W, 0, 1), C = R.across(0, 0, -1), door = { u0: 0.35, u1: 1.2, y0: 48.95, y1: 50.95, style: 'door', leaf: 'boards', paint: gloss(0x8f3a2c), sill: false, deep: 0.08 }, line = [[0, top(0)], [D, top(-D)]];
  const east = outward(R, W, 1), west = outward(R, 0, -1), turned = (s, l) => l.map(([o, y]) => [s * -o, y]).sort((p, q) => p[0] - q[0]), ends = (s) => ({ u0: Math.min(0, -s * D), u1: Math.max(0, -s * D), y0: foot, top: turned(s, line) });
  laid(east.g, { ...ends(east.s), holes: [{ ...door, u0: Math.min(-east.s * door.u0, -east.s * door.u1), u1: Math.max(-east.s * door.u0, -east.s * door.u1) }] }, RUSTY); laid(west.g, ends(west.s), BLOCKS); laid(R.back(0, 0), { u0: -W, u1: 0, o: D, y0: foot, top: [[-W, top(-D)], [0, top(-D)]] }, BLOCKS);
  uprightBoards(m, R, { u0: wide.u0, u1: wide.u1, o: -0.07, y0: wide.y0, top: [[wide.u0, wide.y1], [wide.u1, wide.y1]], tones: [0x77756f, 0x6c6a64, 0x827f77, 0x706c62], look: of('boards', 0x75736c), wide: 0.14, seed: 8 }); m.box(R, 0.05, 4.95, -0.02, 0.02, 50.98, 51.16, of('concrete', 0xb5b3a8), { under: true });
  m.flat(R, [[-0.12, -D - 0.12, top(-D) + 0.06], [W + 0.12, -D - 0.12, top(-D) + 0.06], [W + 0.12, 0.14, top(0) + 0.08], [-0.12, 0.14, top(0) + 0.08]], [0, -0.085, 1], of('concrete', 0x6b6c69)); for (const [o0, o1, o] of [[0.1, 0.14, 0], [-D - 0.12, -D - 0.08, -D]]) m.box(R, -0.12, W + 0.12, o0, o1, top(o) - 0.05, top(o) + 0.085, of('boards', 0x59564f), { under: true, back: true });
  for (const [u, n] of [[-0.12, -1], [W + 0.12, 1]]) m.flat(R, [[u, 0.14, top(0) - 0.05], [u, 0.14, top(0) + 0.085], [u, -D - 0.12, top(-D) + 0.065], [u, -D - 0.12, top(-D) - 0.05]], [n, 0, 0], of('boards', 0x59564f));
  if (!fine) return; m.box(R, 3.51, 3.55, -0.05, -0.03, wide.y0, wide.y1, IRON); m.box(R, 2.5, 3.0, -0.05, -0.035, 50.25, 50.6, gloss(0xe4e6e6), { under: true }); m.box(R, 2.72, 3.2, -0.05, 0.02, 49.95, 50.24, gloss(0x9fb0bd, 'grey'), { under: true }); m.box(R, 3.9, 4.55, -0.05, 0.02, 49.92, 50.07, gloss(0xdcdedb), { under: true }); for (const [u, o] of [[1.6, -1.2], [3.6, -1.0], [5.4, -1.6]]) m.flat(R, [[u, o, top(o) + 0.09], [u + 0.9, o + 0.1, top(o + 0.1) + 0.09], [u + 0.7, o - 0.8, top(o - 0.8) + 0.09], [u + 0.1, o - 0.7, top(o - 0.7) + 0.09]], [0, 0, 1], of('concrete', 0xb9bbb7)); // pale patches on the felt
}

export const TELEGRAPH = {
  233413389: (mesh, level) => telegraphTower(mesh, level), 233413388: built((m) => { bungalow(m, 0); roadside(m); }), 1307667873: built((m) => { bungalow(m, 1); palms(m); }),
  233415154: built(garages), 353163919: built(blockGarage),
};

// The Strand's seafront, Hugh Town: the wind shelter on its plinth (OpenStreetMap 232829643) and the public toilets by the boat park (232829951), with the two old walls between the street and the beach walk and what is drawn up below them.
// P1419 and P80 from the water, P206 and P1146 along the street, solved together with the granite row behind and the laser survey. Small in P1418, P590 and P925.
// Not seen, so judged: the shelter's landward side (as its others), the toilets' landward and south-west walls (plain white), what their two big white panels are. The boats are P1419's, which is the newer; the crates and the boats beside the toilets are P80's.
// Left out: cars, people, the green bins. In P80 the boat park is fuller and the street runs in tar right up to the walls; P1146 and P1419, later, show a concrete pavement there.
// u runs along each front south-westwards from its corner nearest the lifeboat station, o out to the harbour; heights are above mean sea level.
import { CLUTTER } from '../clutter.js';
import { dinghy } from '../dinghy.js';
import { chance } from '../kit.js';
import { Frame } from '../parts.js';
import { slated } from '../recipes.js';
import { stoneWall } from '../seawall.js';
import { built, gloss, hexes, of, turnedAt } from '../kit/basics.js';
import { promenadeLamp, pipeRun } from '../kit/fittings.js';
import { bowBench } from '../kit/furniture.js';
import { growShrubs } from '../kit/planting.js';
import { clearScreen } from '../kit/porches.js';
import { boardCrate, laidUpBoat } from '../kit/quayside.js';
import { hippedRoof, milkyStrip } from '../kit/roofs.js';
import { OLD_RUBBLE } from '../kit/walls.js';
import { casement, sillsAt, windowPapers } from '../kit/windows.js';
import { beddedWall, boulderCope } from '../kit/yardwalls.js';

export const S = new Frame(530.61, -624.56, -0.8992, 0.4375), T = new Frame(489.92, -596.27, -0.8846, 0.4664);
const RENDERED = of('render', 0xf1ece1), WHITE = of('render', 0xeeece6), TRIM = gloss(0xf0f0ec), FOOTING = of('render', 0xcfc4a0), TEAK = [0x4a3024, 0x52382b, 0x402a20].map((h) => of('boards', h));
const OLD_CONCRETE = of('concrete', 0x6b655b), FLOOR = of('concrete', 0x9b9486), TREAD = of('concrete', 0x8f887a), DARK = gloss(0x3b3733, 'brown'), BLACK = gloss(0x1c1d1f, 'black'), SLATE_SILL = of('slate', 0x4a4b4b), POST = of('boards', 0x6b4636);
const SLATES = { slate: [0x7b7770, 0x85817a, 0x706c66, 0x7f7a71], growth: [0x8c8570, 0x7f7a63, 0x968d76] }, BLUISH = { slate: [0x6d7173, 0x777b7c, 0x636769, 0x727473], growth: [0x8c8570, 0x7f7a63, 0x968d76] };

// --- The shelter: four solid corners, seats between them out of whichever wind blows, and in the middle a glazed core one sees right through.
const L = 4.36, D = 3.25, A = 1.07, B = 3.29, IN = 0.53, Y = 5.0, HEAD = 7.06;
function shelter(m) {
  const fine = m.level > 1;
  for (const [a, b] of [[0, A], [B, L]]) for (const [p, q] of [[-IN, 0], [-D, IN - D]]) m.box(S, a, b, p, q, Y - 0.05, HEAD, RENDERED, { back: true });
  const E = S.across(A, 0, -1), W = S.across(B, 0, 1), R = S.back(0, 0), SIDE = [[-2.68, -2.12, 6.0, 6.97], [-1.13, -0.57, 6.0, 6.97]], LONG = [[1.12, 1.64, 6.0, 6.97], [1.84, 2.52, 6.0, 6.97]], k = { y0: Y, y1: HEAD, look: RENDERED, paint: TRIM }, over = (l) => l.map(([a, b, c, d]) => [-b, -a, c, d]);
  clearScreen(m, E, -0.05, { ...k, u0: IN - D, u1: -IN, lights: SIDE }); clearScreen(m, W, -0.05, { ...k, u0: IN, u1: D - IN, lights: over(SIDE) });
  clearScreen(m, S, -0.49, { ...k, u0: A, u1: B, lights: LONG }); clearScreen(m, R, D - 0.49, { ...k, u0: -B, u1: -A, lights: over(LONG) });
  if (m.level > 0.5) m.flat(S, [[-0.2, 0.2, HEAD], [L + 0.2, 0.2, HEAD], [L + 0.2, -D - 0.2, HEAD], [-0.2, -D - 0.2, HEAD]], [0, 0, -1], WHITE);
  bowBench(m, E, -2.6, -1.05, 0.03, Y, TEAK, 0); bowBench(m, W, 0.8, 2.35, 0.03, Y, TEAK, 0); bowBench(m, S, 1.85, 3.25, -0.41, Y, TEAK, 0); bowBench(m, R, -3.1, -1.55, D - 0.41, Y, TEAK, 0);
  windowPapers(m, E, 0.004, [[-1.96, -1.66, 6.32, 6.88, 0x8f9ba6, 0xe4e6e4], [-1.6, -1.36, 6.5, 6.84, 0xe9e6d8, 0x6a6a66]]); windowPapers(m, W, 0.004, [[1.5, 1.8, 6.35, 6.85, 0xa9b0ac, 0xeceae4]]);
  const fall = (8.37 - 7.307) / 1.625; hippedRoof(m, S, { u0: 0, u1: L, o0: 0, o1: -D, R: [[1.48, -D / 2], [2.89, -D / 2]], top: 8.37, eave: 7.307, over: 0.24, ...SLATES, fascia: TRIM, hips: of('concrete', 0x77736b), wide: 0.24, gauge: 0.15, seed: 4 });
  milkyStrip(m, S, { u0: 1.76, u1: 2.57, top: [-D / 2 + 0.06, 8.37 - 0.06 * fall], foot: [0.25, 7.307 - 0.25 * fall] });
  // its plinth of old concrete, and the steps down to the walk on either side
  m.box(S, -1.55, 5.85, -D - 0.1, 1.38, 3.7, Y, OLD_CONCRETE, { back: true }); m.flat(S, [[-1.55, 1.38, Y + 0.004], [5.85, 1.38, Y + 0.004], [5.85, -D - 0.1, Y + 0.004], [-1.55, -D - 0.1, Y + 0.004]], [0, 0, 1], FLOOR);
  for (const [a, b, rows] of [[5.85, 7.65, [[0.42, 4.57], [0.1, 4.73], [-0.1, 4.89], [-0.28, Y]]], [-3.5, -1.55, [[0.17, 4.57], [-0.1, 4.74], [-0.32, 4.89], [-0.7, Y]]]]) for (const [o, y] of fine ? rows : [[-0.05, 4.9]]) m.box(S, a, b, -1.5, o, 3.7, y, TREAD);
}

// --- The toilets: a white block under a hipped roof, three high windows to the harbour, and a low lean-to on the end.
const K = 5.97, C = 3.68, LOW = 3.9, E0 = 7.36;
function toilets(m) {
  const fine = m.level > 1, N = T.across(0, 0, -1), G = T.across(-1.42, 0, -1), win = (a, b) => casement(a, b, 6.48, 7.08, { split: [0.5] }, { paint: TRIM, frame: 0.05, deep: 0.09 }), lights = [win(0.65, 1.67), win(2.29, 3.42), win(3.94, 5.2)];
  const w = (f, u0, u1, o, y0, y1, look = WHITE, holes) => m.wall(f, { u0, u1, o, y0, top: [[u0, y1], [u1, y1]], look, holes });
  w(T, 0, K, 0, LOW, E0, WHITE, lights); w(T.back(0, 0), -K, 0, C, LOW, E0); w(T.across(K, 0, 1), 0, C, 0, LOW, E0); w(N, -C, 0, 0, LOW, E0); sillsAt(m, T, 0, lights, SLATE_SILL, 0.05);
  hippedRoof(m, T, { u0: 0, u1: K, o0: 0, o1: -C, R: [[1.36, -C / 2], [5.19, -C / 2]], top: 8.35, eave: E0, over: 0.39, ...BLUISH, fascia: DARK, hips: of('concrete', 0xa9a49a), seed: 9 });
  if (m.level < 1) m.box(T, -0.34, K + 0.34, -C - 0.34, 0.34, 6.96, 7.24, DARK, { under: true, back: true }); // from afar its eaves as one band
  // the lean-to: two big white panels in a frame of brown timber, pale below
  m.wall(T, { u0: -1.42, u1: 0, y0: LOW, top: [[-1.42, 6.33], [0, 6.93]], look: WHITE }); m.wall(T.back(0, 0), { u0: 0, u1: 1.42, o: C, y0: LOW, top: [[0, 6.93], [1.42, 6.33]], look: WHITE }); w(G, -C, 0, 0, LOW, 6.33, WHITE);
  if (fine) { m.box(G, -1.94, -1.71, -0.02, 0.05, 4.9, 6.3, POST, { under: true }); m.box(G, -C, 0, -0.02, 0.025, 4.66, 4.9, FOOTING, { under: true }); m.box(G, -C, 0, -0.02, 0.04, 4.3, 4.66, DARK); for (const [a, b] of [[-3.6, -1.98], [-1.67, -0.08]]) { m.box(G, a, b, 0, 0.03, 4.95, 6.24, TRIM, { under: true }); m.box(G, (a + b) / 2 - 0.006, (a + b) / 2 + 0.006, 0.03, 0.034, 4.97, 6.22, DARK); } }
  slated(m, N, { left: () => -C - 0.12, right: () => 0.12, top: [0, 7.0], foot: [1.56, 6.34], ...BLUISH, seed: 12 }); m.box(N, -C - 0.12, 0.12, 1.47, 1.54, 6.16, 6.33, DARK, { under: true, back: true });
  if (m.level > 0.5) m.flat(N, [[-C - 0.12, 0, 6.95], [0.12, 0, 6.95], [0.12, 1.5, 6.3], [-C - 0.12, 1.5, 6.3]], [0, 0, -1], DARK);
  if (fine) pipeRun(m, T, [[0.07, 0.06, 7.15], [0.07, 0.06, 4.7]], DARK, 0.04);
}

// --- The two walls: mortared rubble, and along the top pale stones from the beach set on edge. Lines are [u, o, foot, top].
const RUBBLE = { ...OLD_RUBBLE, tones: hexes([0x5f584c, 0x6a6356, 0x554f45, 0x706858, 0x62584a, 0x736c5d]), mortar: of('concrete', 0x5d5649), look: of('coursed', 0x645d50), high: [0.2, 0.42], long: [0.26, 0.8] }, COPE = { tones: hexes([0xb0a591, 0xa1957e, 0xbcb19e, 0x958973, 0xaa9e88]), upright: 0.45, long: [0.22, 0.44], wide: 0.38, tall: 0.62, gap: 0.05 };
const EAST = [[-3.54, 0, 4.1, 5.5], [-13.4, 0.72, 4.1, 5.48], [-23.2, 1.46, 4.1, 5.46], [-33.08, 2.18, 4.1, 5.45], [-37.99, 2.46, 4.1, 5.6], [-42.95, 2.83, 4.1, 5.58], [-47.92, 3.19, 4.1, 5.72], [-54.3, 4.2, 4.1, 5.78], [-60.68, 5.21, 4.2, 5.95]];
const WEST = [[7.65, -0.1, 4.3, 5.5], [20.52, -0.09, 4.3, 5.55], [22.94, -0.02, 4.3, 5.62], [32.69, 0.05, 4.3, 5.7], [33.85, -0.5, 4.3, 5.72], [34.69, -1.31, 4.3, 5.72], [35.2, -3.51, 4.3, 5.72]];
const oldWall = (m, line, seed) => { beddedWall(m, S, line.map(([u, o, , y]) => [u, o, y - 0.06]), { foot: 4.1, wide: 0.45, face: { stone: RUBBLE, look: RUBBLE.look }, bed: of('concrete', 0x8b8069), seed }); boulderCope(m, S, line.map(([u, o, p, y]) => [u, o, p, y - 0.06]), { ...COPE, seed }); };

// The sea wall, on from where Carn Thomas's ends (carnthomas.js), and the concrete walk on it, which the survey's ground slopes off of. The edge of its top is the survey's, [u, o]; P80 agrees within a third of a metre.
const EDGE = [[-39.7, 6.19], [-36, 5.95], [-30, 5.6], [-24, 5.45], [-18, 5.35], [-12, 5.3], [-6, 5.3], [0, 5.4], [6, 5.75], [12, 6.2], [18, 6.55], [24, 6.9], [30, 7.3], [36, 7.7], [39.4, 7.9]], WALK = of('concrete', 0xa39c8e), crown = (u) => (u < 0 ? 4.34 : 4.36 + 0.004 * u);
function seaWall(m, from, to, seed) {
  const P = EDGE.slice(from, to), on = (u, o, y) => { const [x, , z] = S.at(u, o, 0); return [x, z, y]; }; stoneWall(m.mesh, P.map(([u, o]) => [...on(u, o - 0.35, crown(u)), 1.4]), { wide: 0.7, high: [0.26, 0.5], long: [0.3, 0.95], lean: 0.06, seed, swell: 0.05, weed: 1.7 }, m.level);
  for (let i = 1; i < P.length; i++) { const [[a, p], [b, q]] = [P[i - 1], P[i]], s = crown(a) + 0.02, t = crown(b) + 0.02; m.flat(S, [[a, p - 0.02, s], [b, q - 0.02, t], [b, q - 2.3, t + 0.13], [a, p - 2.3, s + 0.13]], [0, 0, 1], WALK); }
}

// Between the old wall and Carn Thomas's walk the survey's ground is a slope: a floor of the same concrete over it. [u, o at the wall, o at the walk]
const FLOORED = [[-34, 2.43, 3.7], [-39.7, 2.79, 4.14], [-41.67, 2.93, 4.08], [-44.76, 3.16, 4.02], [-47.84, 3.38, 4.41], [-51.1, 3.89, 4.72], [-54.36, 4.41, 5.02], [-57.13, 4.85, 5.45], [-60.08, 5.2, 5.8], [-62.75, 5.75, 6.5], [-65.6, 6.45, 7.56], [-68.63, 7.2, 8.75], [-71.89, 8.0, 9.73], [-75.1, 8.85, 10.83], [-77.94, 9.6, 12.12], [-80.93, 10.3, 13.2]];
const walkFloor = (m) => FLOORED.slice(1).forEach(([b, q, s], i) => { const [a, p, r] = FLOORED[i], up = (k, l) => m.flat(S, [[a, k[0], k[1]], [b, l[0], l[1]], [b, l[2], l[3]], [a, k[2], k[3]]], [0, 0, 1], WALK); up([p, 4.88, r, 4.56], [q, 4.88, s, 4.56]); up([r, 4.56, r + 1.55, 4.42], [s, 4.56, s + 1.55, 4.42]); });

// --- What is drawn up on the walk below the western wall, from the shelter westwards (P1419), and by the toilets (P80).
const SOUTH = Math.atan2(0.4375, -0.8992), IN_SHORE = Math.atan2(0.8992, 0.4375), lie = (u, o) => (u > 21 ? 4.77 : 4.62) - 0.055 * o; // which way u runs and which way the wall lies, as the world turns; how high the walk is
const at = (u, o, up = 0) => { const [x, , z] = S.at(u, o, 0); return [x, lie(u, o) + up, z]; };
function drawnUp(m) {
  if (m.level < 1) return; const hull = (h) => of('render', h), boat = (u, o, more) => laidUpBoat(m, S, u, o, lie(u, o), more), rubber = (u, o, turn, more, up = 0) => dinghy(m.mesh, m.level, { at: at(u, o, up), turn, ...more });
  boat(20.2, 1.9, { long: 3.1, beam: 1.45, deep: 0.66, over: true, tail: 0.85, turn: -1.78, look: hull(0x8a2430), bands: [[0.5, hull(0x35569c)], [0.6, hull(0xdcdcd8)], [1, hull(0x8a2430)]], rail: hull(0xd6d6d2), seed: 6 });
  boat(11.5, 2.9, { long: 1.5, beam: 0.95, deep: 0.38, over: true, tail: 0.9, turn: 0.1, look: hull(0xe4e4df), seed: 3 });
  rubber(13.2, 1.6, SOUTH + Math.PI + 0.2, { long: 1.9, wide: 1.25, tube: 0.18, skin: 0xa9a79f, dark: 0x6b675f });
  boat(15.2, 1.5, { long: 2.3, beam: 1.25, deep: 0.5, tail: 0.92, turn: 1.84, look: hull(0xeae7dd), inside: hull(0xc9c0ab), chocks: false, seed: 5 });
  for (let i = 0; i < 9; i++) m.box(S, 16.6 + 0.24 * i, 16.75 + 0.24 * i + 0.06 * chance(i), 1.45 + 0.1 * chance(i + 3), 2.35 - 0.15 * chance(i + 5), lie(17, 2), lie(17, 2) + 0.1 + (i % 3) * 0.03, of('boards', [0x8f887c, 0x9b9488, 0x827b70][i % 3]), { back: true });
  for (const [u, o, turn] of [[22.9, 1.9, SOUTH - 0.75], [24.9, 1.3, SOUTH + 0.1]]) { const [x, y, z] = at(u, o); CLUTTER.trailer(m.mesh, x, y, z, 2.7, turn, true, of('render', 0x6f7476)); }
  m.mesh.bar(at(24.1, 1.2, 0.56), at(26, 1.4, 0.56), 0.09, of('render', 0x3f8f76), 8);
  for (let i = 0; i < 6; i++) roadLine(m, i);
  rubber(28.8, 3.1, IN_SHORE - 0.3, { long: 2.9, wide: 1.6, tube: 0.23, skin: 0xb9bcbd, dark: 0x3b3d40 }); rubber(30.6, 2.3, IN_SHORE - 0.05, { long: 3.1, wide: 1.65, tube: 0.24, skin: 0xc4c7c9, dark: 0x3b3d40, wheels: true }, 0.3);
  for (const [u, o, up, t] of [[28.7, 3.2, 0, 1.27], [30.6, 2.4, 0.3, 1.52]]) { const g = turnedAt(S, u, o, t), y = lie(u, o) + up, B = (...q) => m.box(g, ...q, BLACK, { under: true, back: true }); B(-0.2, 0.14, -0.13, 0.13, y + 0.5, y + 0.86); B(-0.12, 0.04, -0.05, 0.05, y + 0.02, y + 0.5); B(0.1, 0.6, -0.025, 0.025, y + 0.62, y + 0.68); } // their outboards
  // crates of silvered boards on the corner of the walk, and boats and inflatables on the tar before the toilets
  for (const [u, o, y, t, l, h] of [[39.7, 2.2, 4.12, 1.5, 1.5, 0.6], [40.2, 4.2, 4.08, 1.6, 1.9, 0.62], [40.0, 6.2, 4.1, 1.52, 1.5, 0.66], [42.1, 3.0, 3.95, 1.55, 1.6, 0.62], [42.1, 3.05, 4.58, 1.62, 1.5, 0.66], [42.4, 5.0, 3.9, 1.5, 1.8, 0.7], [42.4, 4.9, 4.61, 1.56, 1.7, 0.72]]) boardCrate(m, S, u, o, y, { l, h, w: 1.15, turn: t, seed: u + y });
  const yard = (x, z, turn, y, more) => dinghy(m.mesh, Math.min(2, m.level), { at: [x, y, z], turn, long: 3, wide: 1.5, tube: 0.21, skin: 0xbfc2c2, dark: 0x3f4244, ...more }), W = new Frame(0, 0, 1, 0), shell = (x, z, turn, y, hex, long = 3.4) => laidUpBoat(m, W, x, z, y, { long, beam: 1.35, deep: 0.5, over: true, turn, look: hull(hex), seed: x });
  yard(483.6, -589.9, IN_SHORE + 2.9, 4.66); yard(481.2, -590.2, IN_SHORE + 3.0, 4.62, { skin: 0xa9adb0 }); yard(482.6, -602.6, IN_SHORE, 4.2); yard(480.8, -602.9, IN_SHORE + 0.15, 4.2, { skin: 0xadb0b2 });
  shell(479.0, -602.4, IN_SHORE - 0.1, 4.2, 0xa8463c, 2.9); shell(476.9, -601.0, IN_SHORE, 4.25, 0xe6e6e2); shell(475.0, -600.2, IN_SHORE + 0.1, 4.3, 0xe2e3e0); shell(478.4, -590.6, SOUTH, 4.66, 0xd9b53a, 3.6);
}
// Paint between the berths: short white lines on the tar (P1419).
const PAINTED = of('render', 0xb9bab4);
function roadLine(m, i) { const u = 22.2 + i * 2.05, y = (o) => lie(u, o) + 0.05; m.flat(S, [[u, 1.2, y(1.2)], [u + 0.08, 1.2, y(1.2)], [u + 0.28, 3.3, y(3.3)], [u + 0.2, 3.3, y(3.3)]], [0, 0, 1], PAINTED); }

const westBench = (m) => bowBench(m, S, 32.85, 34.35, -6.6, 5.05, TEAK, 0);
export const STRAND_SHELTER = {
  232829643: built(shelter, (m) => { oldWall(m, EAST, 11); seaWall(m, 0, 9, 21); walkFloor(m); }, (m) => { if (m.level > 1) growShrubs(m, 'strandshelter'); }),
  232829951: built(toilets, (m) => { oldWall(m, WEST, 31); seaWall(m, 8, 15, 23); }, drawnUp, westBench, (m) => { if (m.level > 1) growShrubs(m, 'strandboats'); }, (m) => promenadeLamp(m, S, 48.71, -15.95, 4.8, { high: 6.1 })),
};

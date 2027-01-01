// The nursery below Tresco Abbey Garden: the long glasshouse with its white frames before it, the netting tunnel, two arched glasshouses, and west of them the gravel garden with its two dark huts behind a wall of boulders and flowers.
// Read from P89, its camera solved with P100 and the laser survey (photo-tools/house). In frame G u runs east along the long glasshouse, o out from it to the south; metres over mean sea.
// Judged, not seen: the backs, the long glasshouse's east end (trees hide it), what grows inside. The netting tunnel (w311154602) and the hut with the blue windows stand in P89, but the survey reads only ground or tree crowns there.
import { Frame } from '../parts.js';
import { plant } from '../garden.js';
import { boulder, chance, corrugated } from '../kit.js';
import { built, gloss, hexes, of } from '../kit/basics.js';
import { plankSeat } from '../kit/furniture.js';
import { archedGlass, gardenFrames, nettingTunnel, sunGlasshouse } from '../kit/porches.js';
import { tentRoof } from '../kit/roofs.js';
import { lappedBoards } from '../kit/walls.js';
import { hungSash } from '../kit/windows.js';
import { closeFence, heapedWall, postAndRail } from '../kit/yardwalls.js';
import OWN from './own.gen.js';

const G = [-592.6, -4167.59, 0.997, -0.0771], Y = 3.7, FLOOR = 5.0, WHITE = gloss(0xe6e7e4), SOIL = of('render', 0x4a3c2e), SLEEPER = of('boards', 0x8d7450), RUBBLE = of('rubble', 0x8f8474);

// --- The long glasshouse, its frames, and the tunnel before them
function long(m) {
  const f = new Frame(...G), fine = m.level > 1;
  sunGlasshouse(m, f, { u0: 0.1, u1: 20.1, back: [-10.0, 7.5], ridge: [-9.35, 8.15], front: [-5.05, 5.9], foot: Y - 0.3, pane: 1.02, rows: 5, ends: [RUBBLE, WHITE], seed: 3 });
  gardenFrames(m, f, { u0: 0.3, u1: 17.6, from: [-4.95, 4.5], to: [-1.5, 3.98], foot: Y - 0.5, rows: 6, wide: 0.86, bare: [[10.2, 12.9], [15.2, 17.6]], seed: 7 });
  m.box(f, 0.2, 17.8, -1.45, -1.2, Y - 0.4, 4.02, SLEEPER, { back: true }); if (fine) for (let i = 0; i < 15; i++) m.box(f, 0.5 + i * 1.18, 0.72 + i * 1.18, -1.5, -0.75, Y, 3.98, of('boards', i % 3 ? 0x9b815a : 0x836a49), { back: true });
}
function tunnel(m) { nettingTunnel(m, new Frame(...G), { u0: 2.0, u1: 17.4, o: 1.55, half: 2.55, y: Y, high: 2.15, hoops: 10, seed: 5 }); }

// --- The two arched glasshouses, side by side
function arches(m) {
  const f = new Frame(-602.4, -4178.0, 0.02, 1), h = new Frame(-597.0, -4179.0, 0.02, 1), near = m.level > 2; // u runs south along each, o to the west
  archedGlass(m, f, { u0: 0, u1: 13.2, o: 0, half: 2.45, y: Y, sill: 0.45, high: 2.75, bays: 13, seed: 3 }); archedGlass(m, h, { u0: 0, u1: 13.0, o: 0, half: 2.15, y: Y, sill: 0.45, high: 2.7, bays: 13, milky: 0.2, sheen: [0x86b0ac, 0x9cbcba, 0xb9c9ca, 0x78a09e], kerb: WHITE, seed: 9 });
  if (m.level < 2) return; for (const [g, w] of [[f, 2.3], [h, 2.0]]) for (const s of [-1, 1]) { m.box(g, 0.3, 12.7, s * (w - 0.55) - 0.55, s * (w - 0.55) + 0.55, Y - 0.2, Y + 0.5, SLEEPER, { back: true }); m.flat(g, [[0.3, s * (w - 0.55) - 0.5, Y + 0.51], [12.7, s * (w - 0.55) - 0.5, Y + 0.51], [12.7, s * (w - 0.55) + 0.5, Y + 0.51], [0.3, s * (w - 0.55) + 0.5, Y + 0.51]], [0, 0, 1], SOIL); }
  // boards and raised beds between them and the long house
  const P = new Frame(0, 0, 1, 0); for (const [x0, x1, z0, z1] of [[-594.6, -593.4, -4170.4, -4167.2], [-594.4, -593.3, -4174.6, -4171.6]]) { m.box(P, x0, x1, z0, z1, Y - 0.2, Y + 0.3, SLEEPER, { back: true }); m.flat(P, [[x0 + 0.08, z1 - 0.08, Y + 0.31], [x1 - 0.08, z1 - 0.08, Y + 0.31], [x1 - 0.08, z0 + 0.08, Y + 0.31], [x0 + 0.08, z0 + 0.08, Y + 0.31]], [0, 0, 1], SOIL); }
  if (near) for (let i = 0; i < 70; i++) { const g = i % 2 ? f : h, s = i % 4 < 2 ? 1 : -1, w = i % 2 ? 1.75 : 1.45, [x, , z] = g.at(0.6 + 11.8 * chance(i * 1.7), s * w + 0.6 * (chance(i * 2.9) - 0.5), 0), r = 0.09 + 0.07 * chance(i); m.mesh.lathe({ x, z, sides: 8, rings: [[r * 0.7, Y + 0.51], [r, Y + 0.51 + r * 1.7], [r * 0.85, Y + 0.51 + r * 1.7]], ...of('concrete', i % 5 ? 0x9a5a3e : 0x3a3c3a) }); }
}

// --- The two huts and the store
const DARK = of('boards', 0x3a3a30), CLAD = [0x3c3b31, 0x35352c, 0x434237, 0x393a33], TILES = { wide: 0.3, gauge: 0.24, lip: 0.06, trough: false, eave: of('boards', 0x2f2c27), hip: of('concrete', 0x5b524b), thick: 0.07, over: 0.28 }, BROWNED = { slate: [0x57504b, 0x534c48, 0x5c5550, 0x504a46], growth: [0x5f5750, 0x635a52] }, SKYBLUE = gloss(0x9db6cf), CREAM = gloss(0xdfe3e2);
// A square hut of dark lapped boards under a roof to one point. holes: by side, front, right, back, left.
function hut(m, f, [w, d], eave, tip, holes, seed) {
  const at = (u, o) => { const [x, , z] = f.at(u, o, 0); return [x, z]; }, ring = [at(0, 0), at(w, 0), at(w, -d), at(0, -d)]; for (let i = 0; i < 4; i++) { const a = ring[i], b = ring[(i + 1) % 4], L = Math.hypot(b[0] - a[0], b[1] - a[1]), g = new Frame(a[0], a[1], b[0] - a[0], b[1] - a[1]); lappedBoards(m, g, { u0: 0, u1: L, y0: FLOOR - 0.5, top: [[0, eave], [L, eave]], holes: m.level > 0.5 ? holes[i] ?? [] : [], look: DARK, tones: CLAD, seed: seed + i }); }
  tentRoof(m, ring, [...at(w / 2, -d / 2), tip], eave, { ...TILES, kind: BROWNED });
}
const light = (u0, u1, y0, y1, paint = SKYBLUE, split = [0.5]) => hungSash(u0, u1, y0, y1, paint, { style: { split, bare: true }, deep: 0.06, ledge: paint });
function huts(m) {
  const P = new Frame(0, 0, 1, 0), a = new Frame(-626.6, -4157.6, 1, -0.02), b = new Frame(-620.1, -4166.4, 1, 0.03), fine = m.level > 1;
  hut(m, a, [4.1, 4.1], 6.75, 8.25, [[light(0.5, 3.6, 5.95, 6.6, gloss(0x2f2c27, 'brown'), [0.33, 0.67])], [], [], []], 3);
  hut(m, b, [4.5, 4.2], 7.05, 8.35, [[light(0.3, 1.35, 5.75, 6.8, SKYBLUE), light(1.5, 2.5, FLOOR + 0.08, 6.85, CREAM), light(2.65, 3.75, 5.75, 6.8, SKYBLUE)], [], [], []], 11);
  // the store at the first hut's west side: dark green boards, one slope of green sheets
  const g = new Frame(-630.2, -4157.7, 1, -0.02), GREEN = of('boards', 0x2f3d35); m.wall(g, { u0: 0, u1: 3.5, y0: 3.8, top: [[0, 6.3], [3.5, 6.85]], look: GREEN }); m.wall(g.across(0, 0, -1), { u0: -3.6, u1: 0, y0: 3.8, top: [[-3.6, 6.3], [0, 6.3]], look: GREEN }); m.wall(g.back(0, -3.6), { u0: -3.5, u1: 0, y0: 3.8, top: [[-3.5, 6.85], [0, 6.3]], look: GREEN });
  if (fine) corrugated(m, g.across(0, 0, 1), { u0: -0.15, u1: 3.75, o0: 3.6, y0: 6.95, o1: -0.2, y1: 6.38 }, of('concrete', 0x5f7f6d), { pitch: 0.16, deep: 0.025, seed: 3, vary: 0.12 }); m.flat(g, [[-0.2, 0.15, 6.36], [3.6, 0.15, 6.93], [3.6, -3.75, 6.93], [-0.2, -3.75, 6.36]], [-0.15, 0, 1], of('concrete', 0x5f7f6d)); m.flat(g, [[-0.2, 0.15, 6.26], [3.6, 0.15, 6.83], [3.6, 0.15, 6.93], [-0.2, 0.15, 6.36]], [0, 1, 0], of('concrete', 0x4f6a5c));
  if (fine) for (let i = 1; i < 9; i++) m.box(g, i * 0.39, i * 0.39 + 0.03, 0, 0.02, 4.2, 6.3 + i * 0.061, of('boards', 0x27332c));
  if (fine) for (const [x, z, s] of [[-620.9, -4165.6, 0.3], [-618.2, -4165.5, 0.34], [-615.9, -4165.4, 0.3]]) { m.mesh.lathe({ x, z, sides: 12, rings: [[s * 0.7, FLOOR], [s, FLOOR + s * 1.5], [s * 0.85, FLOOR + s * 1.5]], ...of('concrete', 0xa8623f) }); }
}

// --- The garden: its wall along the drive, the fence and hedge beside the glasshouses, the field's fence and a seat
function garden(m) {
  const P = new Frame(0, 0, 1, 0), fine = m.level > 1, near = m.level > 2, WALL = [[-626.3, -4156.5, 5.6], [-622, -4156.5, 5.85], [-616, -4156.5, 5.85], [-611, -4156.7, 5.8], [-606.6, -4157.1, 5.7], [-603.4, -4157.8, 5.0]];
  for (let i = 1; i < WALL.length; i++) { const [a, p, y] = WALL[i - 1], [b, q, z] = WALL[i], l = Math.hypot(b - a, q - p); m.wall(new Frame(a, p - (fine ? 0.16 : -0.1), b - a, q - p), { u0: 0, u1: l, y0: 4.0, top: [[0, y - 0.2], [l, z - 0.2]], look: RUBBLE }); } heapedWall(m, P, WALL.map(([x, z, y]) => [x, z, 4.3, y]), { tones: hexes([0xb3a48c, 0xa6967c, 0xbfb19a, 0x988a72, 0xa99873]), side: 1, wide: 0.6, size: near ? 0.5 : 0.8, seed: 5, shape: { square: 0.5, rough: 0.06, cut: 3, sides: [9, 5] } });
  closeFence(m, P, [[-606.3, -4179.0], [-606.1, -4174], [-605.9, -4168.4]], 3.4, 5.35, 3, { tones: [0xb6a58c, 0xa9987f, 0xc2b299], look: of('boards', 0xb0a088) });
  const OAK = [0xc79a63, 0xbd8f58, 0xd0a56e, 0xb4864f]; if (m.level > 0.9) for (const run of [[[-631.0, -4139.6, 2.99], [-627.1, -4140.3, 3.0]], [[-622.7, -4140.6, 3.05], [-617.9, -4141.0, 3.1], [-608.6, -4142.9, 3.2], [-601.7, -4144.1, 3.2], [-592.2, -4145.5, 3.15], [-585.2, -4147.0, 3.1], [-578.7, -4149.2, 3.05]]]) postAndRail(m, P, run, { high: 1.05, rails: 2, gap: 2.35, tones: OAK, post: 0.075 });
  if (!fine) return; plankSeat(m, P, -613.3, -4151.0, 3.95, { turn: -0.25, long: 1.9, tones: [0xa39178, 0x97866f, 0xad9b82] }); for (let i = 0; i < 12; i++) { const a = (i / 12) * 6.28318; boulder(m, P, -622.6 + 1.25 * Math.cos(a), -4150.5 + 1.0 * Math.sin(a), 4.05, [0.5, 0.24, 0.2], a + 1.57, i * 1.9, { tones: hexes([0xa89a84, 0x978975]), square: 0.5, sides: [9, 5] }); }
  const rows = OWN.gardens.abbeynursery; if (near) plant(m.mesh, rows, 3); else plant(m.mesh, rows.filter((r) => r[4] > 0.9), 1);
}

export const ABBEY_GLASSHOUSES = { 311154596: built(long, tunnel, huts), 311154595: built(arches, garden) };

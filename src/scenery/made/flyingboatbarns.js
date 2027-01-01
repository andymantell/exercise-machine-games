// The long low barns behind the Flying Boat houses, New Grimsby, Tresco: two big roofs of old green-grey sheets, a third of pale clear ones open along its yard side (OpenStreetMap 232632187; 3153327 on the map holds the other roofs), a slated range south of them, and the court between.
// Read from P104 (from the air, the yard side and all roofs), P1260 (from the air, the sea end) and P1216 and P1256 (the roofs again), all solved on the roofs as the laser survey has them; P86 (2000s) shows the same roofs.
// Frames: F has u to the east along the slated range, o to the south; N has u to the north from the same place and o to the east. Metres over mean sea.
// Judged, as no photograph shows them: the slated range's walls and windows, both north gables, the walls in the valley and on the lane side of the big roof, what stands behind the glass and in the open bay.
import { lichen } from '../recipes.js';
import { Frame } from '../parts.js';
import { plant } from '../garden.js';
import { built, gloss, hexes, of, outward } from '../kit/basics.js';
import { castTableSet, lounger, picnicTable, poleParasol } from '../kit/furniture.js';
import { brickYard } from '../kit/ground.js';
import { wallClimber } from '../kit/planting.js';
import { tarpaulin } from '../kit/quayside.js';
import { capTiles, hippedArm, rolledRidge, sheetFace } from '../kit/roofs.js';
import { FAWN_RUBBLE, GREY_RUBBLE, flatBlock, laidFlank, laidWall, openBay, pentBlock, sheetShed } from '../kit/walls.js';
import { casement, pairDoors } from '../kit/windows.js';
import OWN from './own.gen.js';

const C = [0.97342, 0.22903], F = () => new Frame(-1032.4, -4914, ...C), N = () => new Frame(-1032.4, -4914, C[1], -C[0]), FLOOR = 5.45, FOOT = 4.9;
const GREEN = of('sheet', 0x545852), MOSS = of('sheet', 0x58594c), EDGE = of('sheet', 0x777b74), CLEAR = of('sheet', 0xa8a2ab), CLEARER = of('sheet', 0xdedbe0), WHITE = of('render', 0xdcd9d4), FRAME = gloss(0xe6e5e2), BLUE = gloss(0x22509a, 'blue'), SKY = gloss(0x4f93b8, 'blue'), DARK = gloss(0x2b2d2f, 'black'), TOPS = of('concrete', 0xc9c4ba);
const SILVERED = { look: of('boards', 0x827d7a), boards: { tones: [0x86817e, 0x7b7673, 0x908b87, 0x746f6c, 0x8a8480], look: of('boards', 0x827d7a), wide: 0.16, vary: 0.25, from: 2 } }, DUSK = { look: of('boards', 0x6a6563), boards: { tones: [0x6d6865, 0x625d5b, 0x76706d, 0x5b5654], look: of('boards', 0x6a6563), wide: 0.16, vary: 0.25, from: 2 } };
const CREAM = { worn: { ...FAWN_RUBBLE, tones: hexes([0xd2c3aa, 0xc6b69c, 0xdccfb9, 0xbcab90, 0xd0bea0, 0xc9bda8]), mortar: of('concrete', 0xcabb9f), far: of('rubble', 0xcfbfa4) } }, RENDER = { look: of('render', 0xcbb594) }, INSIDE = of('render', 0x2c2a2b), PANEL = of('boards', 0x8e8987), BROWN = of('render', 0x7a5a4a);
const SLATES = { slate: [0x78808a, 0x808891, 0x717983, 0x878f97, 0x7b828b], growth: [0x8f9289, 0x9a9b90], wide: 0.28, gauge: 0.2, vary: 0.1, grown: lichen({ ridge: 0.1, all: 0.04 }) }, SLATE = of('slate', 0x7b838c), TERRACOTTA = [0xa5604b, 0x98573f, 0xb06a53];

// ---- the two roofs of old sheets
const RIDGE = [1.4, 11.28], BIG = { o: -5.94, y: 11.26, front: [0.62, 7.65], back: [-12.24, 7.78], end: -26.68, hip: 5.81 };
function oldSheets(m) {
  const f = F(), n = N(), fine = m.level > 1, waves = { pitch: 0.2, deep: 0.035, hollow: 0.2, vary: 0.15 };
  sheetShed(m, n, { u0: 0.05, u1: 26.75, ridge: RIDGE, front: { o: 5.3, eave: [5.36, 8.5] }, back: { o: -2.75, eave: [-3.04, 8.26] }, foot: FOOT, sheet: { front: GREEN, back: MOSS }, lengths: [0.5], waves, ridgeLook: EDGE, verge: of('boards', 0xa29d96), over: 0.12, seed: 3, walls: { left: SILVERED, right: DUSK, back: DUSK } });
  // a panel of louvres in the south gable, and a small vent low on the slope behind it
  if (m.level > 0.5) { const { g, s } = outward(n, 0.05, -1), a = s * 0.8, b = s * 2.0; m.box(g, Math.min(a, b), Math.max(a, b), 0, 0.05, 8.6, 10.0, of('boards', 0x5d5856), { under: true }); if (m.level > 2) for (let y = 8.68; y < 9.95; y += 0.14) m.box(g, Math.min(a, b) + 0.04, Math.max(a, b) - 0.04, 0.05, 0.085, y, y + 0.07, of('boards', 0x8a8582), { under: true }); m.box(n, 1.45, 2.0, 3.65, 4.2, 9.2, 9.75, DARK, { back: true }); }
  // the big one: a hip at its sea end, its other end run into the first
  const { o, y, front, back, end, hip } = BIG, run = (q) => end + hip * (1 - q);
  sheetFace(m, f, { left: run, right: () => -2.9, top: [o, y], foot: front }, GREEN, { ...waves, seed: 5 }); sheetFace(m, f, { left: run, right: () => 1.3, top: [o, y], foot: back }, MOSS, { ...waves, seed: 7 });
  { const k = (y - front[1]) / (front[0] - o), e = -0.05; sheetFace(m, f, { left: () => -2.95, right: () => 1.3, top: [o, y], foot: [e, y - k * (e - o)] }, GREEN, { ...waves, seed: 9 }); }
  { const { g, s } = outward(f, end, -1), c = s * o, [p, q] = [s * back[0], s * front[0]].sort((a, b) => a - b); sheetFace(m, g, { left: (t) => c - 0.02 + (p - c) * t, right: (t) => c + 0.02 + (q - c) * t, top: [-hip, y], foot: [0, 7.72] }, of('sheet', 0x625f4d), { ...waves, seed: 11 });
    m.flat(g, [[p, 0.01, 7.52], [q, 0.01, 7.52], [q, 0.01, 7.76], [p, 0.01, 7.76]], [0, 1, 0], DARK); }
  if (fine) { const top = [end + hip, o, y + 0.05]; for (const e of [front, back]) m.mesh.bar(f.at(end, e[0], e[1] + 0.05), f.at(...top), 0.09, EDGE, 6); }
  rolledRidge(m, f, end + hip, 1.2, o, y, 0.55, EDGE, { pitch: 0.2, wide: 0.24, seed: 4 });
  for (const [e, way, w] of [[front, 1, 0.35], [back, -1, -11.95]]) { m.flat(f, [[end, e[0], e[1] - 0.2], [-2.9, e[0], e[1] - 0.2], [-2.9, e[0], e[1] + 0.04], [end, e[0], e[1] + 0.04]], [0, way, 0], DARK); m.flat(f, [[end, w, e[1] - 0.1], [-2.9, w, e[1] - 0.1], [-2.9, e[0], e[1] - 0.16], [end, e[0], e[1] - 0.16]], [0, 0, -1], DARK); }
  const wall = (g, a, b, at, w, s, k) => laidWall(m, g, { u0: a, u1: b, o: at, y0: FOOT, top: [[a, 7.68], [b, 7.68]] }, w, s, k), tall = (a, b) => casement(a, b, FLOOR + 0.05, 7.35, { split: [0.5], rails: [] }, { paint: BLUE, frame: 0.08 });
  wall(f, end + 0.3, -2.9, 0.35, { ...RENDER, holes: [tall(-19.6, -17.8), tall(-15.6, -13.8), tall(-11.6, -9.8)] }, 1, 21); wall(f.back(0, 0), 2.9, -end - 0.3, 11.95, DUSK, -1, 23); laidFlank(m, f, end + 0.3, -1, { o0: -11.95, o1: 0.35, y0: FOOT, top: [[-11.95, 7.68], [0.35, 7.68]] }, CREAM, 25);
}

// ---- the third, of clear sheets gone milky, and the veranda under its eave
const POSTS = [0.27, 5.72, 10.88, 16.12, 21.16, 26.46, 31.72], WALL = 16.72;
function veranda(m) {
  const n = N(), fine = m.level > 1, strips = (list, from, to, look) => list.map(([a, b]) => ({ side: 1, u0: a, u1: b, from, to, look }));
  sheetShed(m, n, { u0: 0.3, u1: 31.87, ridge: [11.31, 10.54], front: { o: 16.95, eave: [17.25, 8.6] }, back: { o: 5.3, eave: [5.24, 8.58] }, foot: FOOT, sheet: CLEAR, lengths: [0.52], waves: { vary: 0.12, hollow: 0.1 }, lights: [...strips([[2.3, 4.1], [11.2, 13.3], [19.3, 20.6], [22.5, 25.2], [28.4, 29.6]], 3.15, 5.85, CLEARER), ...strips([[1.2, 3.1], [6.1, 7.4], [15.2, 17.2], [24.1, 27]], 0.3, 2.95, CLEARER)], ridgeLook: of('sheet', 0xe9e7e9), verge: FRAME, over: 0.1, spout: FRAME, seed: 31, walls: { left: { look: WHITE }, right: { look: of('render', 0xb9b3ab) } } });
  if (m.level <= 1) m.wall(n.back(0, 0), { u0: -31.87, u1: -0.3, o: -5.3, y0: FOOT, top: [[-31.87, 8.62], [-0.3, 8.62]], look: WHITE }); // the side in the valley, which only the whole keeps out of sight
  for (const w of [1, -1]) m.flat(n, [[0.2, 11.31, 10.68], [31.97, 11.31, 10.68], [31.97, 11.31 + w * 0.55, 10.52], [0.2, 11.31 + w * 0.55, 10.52]], [0, w * 0.3, 1], of('sheet', 0xe4e1e5));
  for (const [i, u] of POSTS.entries()) { if (fine) laidWall(m, n, { u0: u - 0.32, u1: u + 0.32, o: 17.12, y0: FOOT, top: [[u - 0.32, 8.3], [u + 0.32, 8.3]] }, { worn: { ...GREY_RUBBLE, far: GREY_RUBBLE.look } }, 1, 40 + i); m.box(n, u - 0.31, u + 0.31, WALL - 0.3, 17.11, FOOT, 8.3, GREY_RUBBLE.look, { back: true }); }
  m.box(n, 0.3, 31.87, WALL, 17.05, 8.16, 8.42, of('boards', 0x8d8781), { under: true }); // the beam along the eave
  const wall = (a, b, look, holes = []) => m.wall(n, { u0: a, u1: b, o: WALL, y0: FOOT, top: [[a, 8.3], [b, 8.3]], look, holes: m.level > 0.5 ? holes : [] }), open = (a, b) => ({ u0: a, u1: b, y0: FLOOR, y1: 8.1, style: null, sill: false, deep: 0.1 });
  for (const [i, [a, b]] of [[2.05, 4.15], [7.3, 9.35], [12.2, 14.3]].entries()) { const [p, q] = [POSTS[i] + 0.3, POSTS[i + 1] - 0.3]; wall(p, q, PANEL, [open(p + 0.08, a), open(b, q - 0.08)]); for (const [c, d] of [[p + 0.08, a], [b, q - 0.08]]) openBay(m, n, { u0: c, u1: d, y0: FLOOR, y1: 8.1, o: WALL - 0.05, deep: 1.6, look: INSIDE, floor: INSIDE }); m.box(n, a + 0.06, b - 0.06, WALL, WALL + 0.05, FLOOR + 0.5, 7.9, of('boards', 0xa09b98), { under: true });
    if (fine) { m.box(n, a - 0.1, b + 0.1, 17.3, 17.75, 5.82, 5.9, of('boards', 0xb5afa6), { under: true, back: true }); for (const u of [a + 0.15, b - 0.15]) m.box(n, u - 0.05, u + 0.05, 17.35, 17.7, FLOOR, 5.82, of('boards', 0x8d877e), { back: true }); } }
  wall(16.42, 20.86, of('render', 0x938d89), [casement(16.9, 17.7, 6.5, 7.7, { split: [0.5] }, { paint: FRAME })]); wall(21.46, 26.16, BROWN, [pairDoors(21.8, 23.7, FLOOR + 0.06, 7.95, BLUE), pairDoors(23.85, 25.75, FLOOR + 0.06, 7.95, BLUE)]);
  openBay(m, n, { u0: 26.76, u1: 31.42, y0: FLOOR, y1: 8.3, o: WALL, deep: 4.2, look: of('render', 0x37312f), floor: of('concrete', 0x6f655f) });
  if (m.level > 0.5) { m.box(n, 30.4, 31.2, 13.4, 14.2, FLOOR, 7.3, of('render', 0xc9ccd0)); m.box(n, 27.2, 29.6, 12.7, 13.3, FLOOR, 6.4, of('boards', 0x6b5646)); }
  // the white hood before the fourth bay
  m.box(n, 18.25, 20.9, WALL, 18.65, 6.95, 7.12, FRAME, { under: true, back: true }); m.box(n, 18.35, 20.8, 17.2, 18.5, FLOOR, 6.95, of('render', 0x5a5754), { back: true }); if (m.level > 0.5) m.box(n, 18.3, 20.85, 18.45, 18.6, FLOOR, 6.0, FRAME, { under: true, back: true });
  const face = new Frame(n.at(0, WALL, 0)[0], n.at(0, WALL, 0)[2], ...n.t); if (fine) for (const [i, [u, w]] of [[0.8, 0.35], [6.25, 0.4], [11.35, 0.35]].entries()) wallClimber(m, face, u, FLOOR, 8.2, { wide: w, seed: 50 + i });
}

// ---- the slated range, the flat links and the court
function southRange(m) {
  const f = F(), fine = m.level > 1, light = (u) => casement(u - 0.45, u + 0.45, 6.25, 7.2, { split: [0.5] }, { paint: BLUE }), tall = (a, b, paint = BLUE) => casement(a, b, FLOOR + 0.05, 7.6, { split: [0.34, 0.67] }, { paint, frame: 0.08 });
  hippedArm(m, f, { u0: -28.68, u1: 8.2, ridge: [9.19, 9.6], front: [13.34, 7.6], back: [5.78, 7.6], hip: { left: 3.38 }, slates: SLATES, cover: SLATE, tones: TERRACOTTA, spout: DARK, under: 0.34, seed: 61 });
  if (fine) capTiles(m, f, [-25.3, 9.19, 9.63], [8.2, 9.19, 9.63], { tones: TERRACOTTA, much: 0.1, seed: 5 });
  const at = (g, a, b, o, w, s, k) => laidWall(m, g, { u0: a, u1: b, o, y0: FOOT, top: [[a, 7.52], [b, 7.52]] }, w, s, k);
  at(f, -28.35, 8.2, 13.0, { ...RENDER, holes: [-26, -21.5, -17, -12.5, -8, -3.5, 1].map(light) }, 1, 63); at(f.back(0, 0), -8.2, 28.35, -6.1, { ...RENDER, holes: [tall(-19.5, -17.6), tall(-15.4, -13.5), tall(-11.2, -9.3)].concat([light(3.5)]) }, -1, 65);
  laidFlank(m, f, -28.35, -1, { o0: 6.1, o1: 13.0, y0: FOOT, top: [[6.1, 7.52], [13.0, 7.52]] }, CREAM, 67); laidFlank(m, f, 8.2, 1, { o0: 6.1, o1: 13.0, y0: FOOT, top: [[6.1, 7.52], [9.19, 9.45], [13.0, 7.52]] }, RENDER, 69);
  if (m.level > 0.5) for (const u of [-20.4, -16.1, -12.4]) { const o = 6.85, y = 7.6 + (o - 5.78) * 0.5865; m.flat(f, [[u - 0.3, o, y + 0.1], [u + 0.3, o, y + 0.1], [u + 0.3, o + 0.7, y + 0.51], [u - 0.3, o + 0.7, y + 0.51]], [0, -0.5865, 1], DARK); }
  const P = (u, o) => { const [x, , z] = f.at(u, o, 0); return [x, z]; }, lid = of('slate', 0x8b93a6), link = (a, b, sides) => flatBlock(m, [P(a, 6.3), P(b, 6.3), P(b, 0.3), P(a, 0.3)], { y0: FOOT, top: 7.9, look: RENDER.look, sunk: 0.04, roof: lid, cope: lid, walls: [{ none: true }, sides.right ?? {}, { none: true }, sides.left ?? {}] });
  const panes = (list, paint) => () => list.map(([a, b]) => tall(a, b, paint));
  link(-25, -21, { right: { holes: panes([[0.9, 2.3], [2.4, 3.8], [3.9, 5.3]], BLUE) } }); link(-7.5, -2.5, { left: { holes: panes([[0.9, 2.9], [3.1, 5.1]], BLUE) }, right: { holes: panes([[0.6, 2.05]], SKY) } });
  pentBlock(m, f, { u0: -2.45, u1: 0.5, high: [0.25, 7.5], low: [3.6, 7.05], foot: FOOT, walls: { front: DUSK, right: DUSK }, cover: of('sheet', 0x66665f), seed: 71 });
  // the yard's odds and ends: a dark tank under a white lid, a long white chest against the veranda's end
  m.box(f, 3.3, 4.7, 0.7, 2.0, FOOT, 6.75, of('render', 0x45464a), { back: true }); m.box(f, 3.2, 4.8, 0.6, 2.1, 6.75, 6.95, FRAME, { under: true, back: true }); if (m.level > 0.5) m.box(f, 12.4, 14.6, 0.6, 1.3, FOOT, 6.1, FRAME, { back: true });
}

function courts(m) {
  const f = F(), n = N(), fine = m.level > 1; if (m.level < 1) return;
  const paved = (ring, tones, joint) => brickYard(m, f, ring, FLOOR + 0.1, [], { tones, joint });
  const PINK = [0x8a7068, 0x937a71, 0x7f665f, 0x9a8278].map((h) => of('concrete', h)), SAND = [0xb3a293, 0xa99888, 0xbcac9d].map((h) => of('concrete', h));
  paved([[-21, 0.4], [-7.5, 0.4], [-7.5, 6.1], [-21, 6.1]], SAND, of('concrete', 0x9c8c7c)); paved([[17.05, -32.2], [24.8, -32.2], [27.0, -30.5], [27.0, -19.3], [22.2, -19.3], [21.9, -17.3], [17.05, -17.3]], PINK, of('concrete', 0x7b665e)); paved([[17.05, -17.3], [18.9, -17.3], [18.9, 0.4], [17.05, 0.4]], PINK, of('concrete', 0x7b665e)); paved([[18.9, -15.0], [25.6, -15.0], [25.6, -13.2], [18.9, -13.2]], PINK, of('concrete', 0x7b665e));
  paved([[0.6, 0.3], [17, 0.3], [17, 5.3], [0.6, 5.3]], SAND, of('concrete', 0x8f8073));
  m.flat(f, [[21.3, -25.6, FLOOR + 0.16], [25.6, -25.6, FLOOR + 0.16], [25.6, -20.8, FLOOR + 0.16], [21.3, -20.8, FLOOR + 0.16]], [0, 0, 1], of('concrete', 0xb4a79f)); m.box(f, 23.3, 23.7, -23.5, -23.1, FLOOR, 6.0, of('concrete', 0x807a72), { back: true });
  // the terrace across the lane: tables under orange parasols (P104)
  const T = 5.5, SPOTS = [[-16.9, -28.9], [-13.9, -31.2], [-17.0, -34.0], [-20.6, -31.4]]; brickYard(m, f, [[-23.2, -26.8], [-25.3, -41.3], [-13.6, -40], [-12.8, -33], [-13.8, -26.8]], T, [], { tones: PINK.concat(SAND), joint: of('concrete', 0x85746a) });
  for (const [i, [u, o]] of SPOTS.entries()) { poleParasol(m, f, u, o, T, { top: 2.4, r: 1.25, look: of('render', i % 2 ? 0xc98a55 : 0xd69c66) }); if (fine) picnicTable(m, f, u, o, T); }
  if (fine) for (const [u, o] of [[-18.6, -37.9], [-21.8, -38.4]]) picnicTable(m, f, u, o, T, of('boards', 0xb8ab9a)); tarpaulin(m, f, -14.6, -38.3, T, [1.9, 1.3, 1.1], 5, of('render', 0x5f7288));
  if (!fine) return; const Y = FLOOR + 0.12; for (const u of [-18.2, -16.9, -15.6, -14.3]) lounger(m, f, u, 1.9, Y, 0); castTableSet(m, f, -19.2, 3.9, Y); plant(m.mesh, OWN.gardens.flyingboatbarns, m.level);
}

export const FLYING_BOAT_BARNS = { 232632187: built(veranda), 3153327: built((m) => { oldSheets(m); southRange(m); }, courts) };

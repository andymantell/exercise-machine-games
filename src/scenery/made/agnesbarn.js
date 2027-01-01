// The red-tiled barn at Middle Town, St Agnes, read from P716, where the top of its south gable and a piece of its roof stand over the cottages before it, with the laser survey for the rest.
// S: that gable, u from its west corner to its east, o out to the south. Heights are metres over mean sea level. Judged: everything below the cottages' roofs, so the doors towards the track and the walls' lower half, and the whole north and west.
import { ridge } from '../kit.js';
import { Frame, lin } from '../parts.js';
import { built, edged, of } from '../kit/basics.js';
import { tileSlope, vergeBed } from '../kit/roofs.js';
import { gabledBlock, laidWall } from '../kit/walls.js';
import { plankDoors } from '../kit/windows.js';
import { fitted } from '../hewn.js';

const S = new Frame(-2130.3, 1894.1, 0.9527, -0.304), W = 4.9, LONG = 8.9, MID = 2.47, R = 28.95, EAVE = 26.9, FOOT = 22.6, FLOOR = 23.25, K = (R - EAVE) / MID, box = edged(0.01);
const STONE = { worn: { tones: [0x8b8071, 0x9c8f7c, 0x796f62, 0xa89880, 0x86796a, 0x6f675c, 0x9a866a, 0x928a7e].map(lin), mortar: of('concrete', 0xb3a890), far: of('rubble', 0x978b78), lay: fitted, size: [0.34, 0.2], big: 0.2, small: 0.45, joint: 0.036, pale: 0.2, cell: 0.09 } }, UNSEEN = { worn: { ...STONE.worn, cell: 0.3 } };
const CLAY = { far: 0xa65f40, tones: [0xb96a45, 0xa8583a, 0xc47a50, 0x9a5a42, 0x8f6550, 0xb0643c], wide: 0.3, gauge: 0.33, high: 0.022, growth: { tones: [0x7a6250, 0x8a6f58, 0x6d5d4e], grown: (u, d) => 0.1 + 0.25 * Math.max(0, Math.sin(u * 1.9 + d * 1.3)) } };
const CEMENT = { ...of('concrete', 0xa89a80), whole: true }, GOLD = { ...of('concrete', 0xa98a4c), whole: true }, OAK = of('boards', 0x6f6558);

function barn(m) {
  const g = S.across(0, 0, 1), fine = m.level > 1, door = { u0: 1.35, u1: 3.45, y0: FOOT, y1: 25.55, style: null, deep: 0.3 };
  gabledBlock(m, g, { u0: 0, u1: LONG, ridge: [MID, R], front: { o: W, eave: [W + 0.12, EAVE - 0.12 * K] }, back: { o: 0, eave: [-0.12, EAVE - 0.12 * K] }, foot: FOOT, walls: { front: UNSEEN, back: UNSEEN, right: UNSEEN }, over: [0, 0], cover: of('pantile', CLAY.far), slates: null, lay: (k, q, { u0, u1, top, foot, seed }) => tileSlope(k, q, { left: () => u0 + 0.1, right: () => u1 - 0.1, top, foot, kind: CLAY, seed }), spout: null, seed: 3 });
  laidWall(m, S, { u0: 0, u1: W, y0: FOOT, top: [[0, EAVE - 0.05], [MID, R - 0.05], [W, EAVE - 0.05]] }, { ...STONE, holes: m.level > 0.5 ? [door] : [] }, 1, 9);
  if (m.level > 0.5) { m.wall(S, { u0: door.u0, u1: door.u1, o: -0.22, y0: FOOT, top: [[door.u0, door.y1], [door.u1, door.y1]], look: OAK }); }
  if (fine) { plankDoors(m, S, { u0: door.u0, u1: door.u1, y0: FLOOR, y1: door.y1, o: -0.12, deep: 0.02, leaves: [2.4], wide: 0.17, tones: [0x7d7263, 0x6f6558, 0x8a7f70], hinges: [FLOOR + 0.35, door.y1 - 0.3], seed: 4 }); box(m, S, door.u0 - 0.25, door.u1 + 0.25, -0.2, 0.03, door.y1, door.y1 + 0.26, of('ashlar', 0x8f8575)); box(m, S, 2.27, 2.39, 0.0, 0.012, 28.4, 28.5, of('render', 0x1d1a17)); }
  // both edges of the roof are bedded in cement over the gables, ochre with lichen on the sunny side; the ridge the same
  for (const [u, side] of [[0.02, -1], [LONG - 0.02, 1]]) for (const o of [-0.12, W + 0.12]) vergeBed(m, g, u, [[MID, R + 0.02], [o, EAVE - 0.12 * K + 0.02]], { w: 0.24, look: o > 0 ? GOLD : CEMENT, side });
  if (fine) ridge(m, g, 0, LONG, MID, R + 0.05, K, of('concrete', 0xa27a4c), { r: 0.12, long: 0.42 });
}

export const AGNES_BARN = { 234962222: built(barn) };

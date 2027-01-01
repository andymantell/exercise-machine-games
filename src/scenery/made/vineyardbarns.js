// The barn and the two sheds in the fields below the vineyard, St Martin's: the grey boarded barn (OpenStreetMap 233644830), the long white shed (1329040172) with the hut at the end of its terrace (1329040171), and the workshop with a lean-to (233644825).
// From P836 (over the vines, from the north, 2013), P226 (through a long lens from the west) and P54 (from the air, 2016), solved together with the laser survey, and P1078, taken from beside the workshop, for the glasshouse walls: every roof with its clear sheets, the barn's two gables, the long shed's south windows, the hut, the terrace and its tables.
// Judged, as no photograph shows it: the barn's doors, in its west wall below the hedge; its east wall; the long shed's north wall and ends; the workshop's south wall, pale and bare as far as it shows, and its doorway. Left out: a low box with a white lid by the barn's north-east corner and something like a trailer or a small boat beside it, both in P836 (2013), too small to tell what they are and gone from P1078.
// A, along the barn's west wall from its north corner, o out to the west. B, along the long shed's south wall from its west corner, o out to the south. C, along the workshop's ridge from its west gable, o to the south. Metres over mean sea.
import { corrugated } from '../kit.js';
import { Frame } from '../parts.js';
import { built, gloss, of } from '../kit/basics.js';
import { castBays } from '../kit/concrete.js';
import { bentPipe } from '../kit/fittings.js';
import { boardPicnic } from '../kit/furniture.js';
import { grow, leafMound } from '../kit/planting.js';
import { clearSheets } from '../kit/roofs.js';
import { boardedBarn, pentBlock } from '../kit/walls.js';
import { casement } from '../kit/windows.js';

const A = new Frame(3259.14, -5429.5, -0.0511, 0.9987), B = new Frame(3238.05, -5420.35, 0.99899, 0.0449), C = new Frame(3277.96, -5412.88, 1, 0);
const CEMENT = of('sheet', 0xa3a09a), WAVES = { pitch: 0.146, deep: 0.045, hollow: 0.35, vary: 0.14 }, EDGE = of('boards', 0x565a5c), DARK = of('render', 0x1b1c1d);
const sheets = (look, seed, waves = WAVES) => (m, f, { u0, u1, rows: [a, b] }) => corrugated(m, f, { u0, u1, o0: a[0], y0: a[1], o1: b[0], y1: b[1] }, look, { ...waves, seed });
const open = (u0, u1, y0, y1, deep = 0.3) => ({ u0, u1, y0, y1, style: null, sill: false, deep });

// ---- the barn: wide boards gone blue-grey in the shade and silver in the sun, and a roof that runs further down on its east side
const WIND = [0x77868b, 0x6b7b81, 0x84928f, 0x616f76, 0x7d8a8c, 0x56656c], SUN = [0xaaa59b, 0x99948b, 0xb8b3a8, 0x8b877f, 0xa39c90, 0x77736c], WEST = [0x5d5249, 0x675a4f, 0x53493f, 0x6e6257], RA = [-3.85, 10.61], WA = [0.15, 9.34], EA = [-10.92, 8.34], LA = 13.95;
const east = (o) => RA[1] + ((EA[1] - RA[1]) * (RA[0] - o)) / (RA[0] - EA[0]), west = (o) => RA[1] + ((WA[1] - RA[1]) * (o - RA[0])) / (WA[0] - RA[0]);
function barn(m) {
  const u0 = 0.06, near = m.level > 2, doors = { u0: 8.2, u1: 11.0, y0: 5.0, y1: 7.9, style: 'door', kind: 'boards', paint: of('boards', 0x5f5348), frame: of('boards', 0x463c34), sill: false, step: false, deep: 0.06 };
  boardedBarn(m, A, { u0, u1: LA, ridge: RA, front: { o: 0, eave: WA }, back: { o: -10.75, eave: EA }, foot: 4.7, cover: { sheet: CEMENT, waves: WAVES, lengths: [0.5] }, tones: WIND, look: of('boards', 0x6c7b80), wide: 0.27, verge: EDGE, cap: of('sheet', 0xb2afa8), over: 0.14, lapped: { shade: 0.72 }, seed: 3, walls: {
    front: { tones: WEST, look: of('boards', 0x5d5249), holes: [doors] }, back: { tones: WIND, look: of('boards', 0x6c7b80) },
    left: { tones: WIND, look: of('boards', 0x6c7b80), holes: [open(-4.1, -3.5, 8.75, 9.64)] },
    right: { tones: SUN, look: of('boards', 0xa09b91), holes: [open(-4.0, -3.34, 9.03, 9.6), open(-3.9, -3.42, 6.1, 8.2)] },
  } });
  if (m.level > 0.5) for (const [u, n, y0, y1] of [[0.45, -1, 8.6, 9.75], [LA - 0.45, 1, 8.9, 9.75], [LA - 0.45, 1, 5.0, 8.4]]) m.flat(A, [[u, -4.6, y0], [u, -3.0, y0], [u, -3.0, y1], [u, -4.6, y1]], [n, 0, 0], DARK); // the dark inside, behind the openings
  clearSheets(m, A, { at: [[1.65, 4.4], [5.6, 8.3], [9.7, 12.3]], top: [-2.05, west(-2.05)], foot: [-0.85, west(-0.85)], look: of('sheet', 0xcdb878), waves: WAVES, seed: 4 });
  // a gap between two sheets, low on the east slope (P836)
  if (m.level > 1) m.flat(A, [[8.3, -8.9, east(-8.9) + 0.06], [8.52, -8.9, east(-8.9) + 0.06], [8.52, -10.9, east(-10.9) + 0.06], [8.3, -10.9, east(-10.9) + 0.06]], [0, 0.3, -1].map((v) => -v), DARK);
  if (near) for (const [u, y] of [[2.1, 5.1], [2.6, 5.05]]) m.box(A, u, u + 0.44, 0.05, 0.3, y, y + 0.9, of('boards', 0x8d8477), { back: true }); // pallets on end by the west wall
}

// ---- north of it two low walls of a glasshouse long gone, the stubs of four posts in the pasture, and shrubs and brambles grown up round them (P1078)
const LEAFY = [0x587a2c, 0x4b6a26, 0x6b8c38, 0x3e5a20, 0x7d9a45].map((c) => of('render', c)), IVIED = [0x4f7030, 0x5f8038, 0x426028, 0x75923f].map((c) => of('render', c));
function ruin(m) {
  castBays(m, [[3265, -5437.3, 4.3], [3263.5, -5446.4, 4.25], [3261.2, -5459.9, 4.75], [3257.4, -5476.4, 5.85], [3255.2, -5485.8, 6.6]], { high: 0.95, seed: 3 }); castBays(m, [[3271.9, -5438.1, 4.3], [3269.3, -5449.6, 4.35], [3266.1, -5463.4, 5.15]], { high: 0.9, gone: 0.3, seed: 8 });
  if (m.level < 1) return; for (const [x, z, y, w] of [[3246, -5451, 4.9, 0.36], [3251, -5449.5, 4.75, 0.34], [3252, -5453, 4.9, 0.3], [3257.4, -5451.7, 4.8, 0.26]]) m.box(new Frame(x, z, 0.94, 0.34), -w / 2, w / 2, -w / 2, w / 2, y - 0.5, y + 0.58, of('concrete', 0xa3a197), { back: true });
  if (m.level > 1) for (const [x, z, y, r, h, looks, seed] of [[3273.2, -5437.6, 4.5, 2.1, 1.75, LEAFY, 3], [3274.3, -5434.4, 4.6, 1.9, 1.7, LEAFY, 5], [3271.9, -5435.1, 4.5, 1.5, 1.3, LEAFY, 7], [3265.2, -5436.4, 4.6, 1.3, 0.95, IVIED, 9], [3264.2, -5439.5, 4.4, 0.9, 0.85, IVIED, 11], [3263.3, -5443.6, 4.3, 0.8, 1.0, IVIED, 13], [3267.3, -5434.6, 4.6, 1.2, 0.7, IVIED, 15], [3269.6, -5431.5, 4.8, 1.2, 0.75, LEAFY, 19], [3271.4, -5430.1, 4.8, 1.1, 0.6, IVIED, 21], [3268, -5432.6, 4.7, 1.0, 0.85, IVIED, 23], [3261.6, -5453.5, 4.5, 1.0, 1.0, LEAFY, 17]]) leafMound(m, [x, z, y - 0.1], r, h, { looks, many: 1250, size: 0.066, loose: 1.9, crown: 0.6, seed });
  grow(m, 'glasshouse pasture'); // ferns and brambles in the grass
}

// ---- the long shed: white rendered walls under pale sheets, four windows with red-brown frames to the south; at its east end a low store
const WHITE = { look: of('render', 0xdcd9d0), stain: { marks: [0xbab7ab, 0xc9c6bb, 0xa9a698], much: 0.16, cell: 0.16 } }, RUST = gloss(0x55302a, 'brown', 120), LB = 14.25;
function longShed(m) {
  const pane = (u, half = 0.66) => casement(u - half, u + half, 6.88, 7.74, { split: [0.5] }, { paint: RUST, deep: 0.1 });
  boardedBarn(m, B, { u0: 0.12, u1: LB - 0.12, ridge: [-3.47, 9.49], front: { o: 0, eave: [0.14, 8.12] }, back: { o: -10.3, eave: [-10.5, 7.3] }, foot: 5.0, cover: { sheet: of('sheet', 0xc6c8c8), waves: WAVES, lengths: [0.5] }, verge: of('boards', 0xb5b4ad), cap: of('sheet', 0xd2d3d1), fascia: of('boards', 0x77736c), over: 0.12, seed: 11, walls: {
    front: { look: WHITE.look, holes: [pane(2.3), pane(5.6), pane(8.8, 0.62), casement(10.42, 11.14, 7.16, 7.72, 'one', { paint: RUST, deep: 0.1 }), pane(12.3)] }, back: { look: WHITE.look }, left: { look: WHITE.look }, right: { look: WHITE.look } } });
  pentBlock(m, B, { u0: LB, u1: LB + 2.9, high: [-3.1, 7.66], low: [0.3, 7.4], foot: 5.0, walls: { front: { look: of('render', 0xa5a299) }, back: { look: of('render', 0xa5a299) }, right: { look: of('render', 0xa5a299) } }, over: [0, 0.1, 0.1, 0.1], lay: sheets(of('sheet', 0xdcdfdd), 7), cover: of('sheet', 0xdcdfdd), verge: of('boards', 0xc4c3bb), deep: 0.12, seed: 13 });
}

// ---- west of it a terrace of pink slabs with two picnic tables, a hut of red-brown boards at its end, and pale kerbs and stones along the path below (P54)
const SLABS = [0xb69a8d, 0xad9184, 0xbfa598, 0xa78b80].map((c) => of('concrete', c));
function terrace(m) {
  m.box(B, -11.3, -0.3, -9.7, -7.0, 5.3, 5.74, of('concrete', 0xa98f84), { back: true });
  if (m.level > 2) for (let i = 0; i < 18; i++) for (let j = 0; j < 4; j++) { const u = -11.28 + i * 0.609, o = -9.68 + j * 0.668; m.flat(B, [[u + 0.006, o + 0.006, 5.748], [u + 0.6, o + 0.006, 5.748], [u + 0.6, o + 0.66, 5.748], [u + 0.006, o + 0.66, 5.748]], [0, 0, 1], SLABS[(i * 7 + j * 5 + ((i * j) % 3)) % 4]); }
  const wood = [0xa98648, 0x9d7a3e, 0xb49354, 0x8f6f3a]; boardPicnic(m, B, -4.1, -9.0, 5.75, { turn: 0.15, tones: wood, seed: 3 }); boardPicnic(m, B, -7.3, -8.9, 5.75, { turn: -0.1, tones: wood, seed: 5 });
  if (m.level > 1) for (const [a, b, o, w, y] of [[-12.5, -8.2, -1.0, 0.24, 5.9], [-7.6, -4.2, -1.7, 0.3, 5.95], [-3.8, -0.4, -1.3, 0.26, 5.9], [-6.2, -0.6, -0.1, 0.22, 5.85]]) { const n = Math.round((b - a) / 0.8); for (let i = 0; i < n; i++) m.box(B, a + ((b - a) * i) / n + 0.01, a + ((b - a) * (i + 1)) / n - 0.01, o - w / 2, o + w / 2, 5.2, y + 0.02 * Math.sin(i * 2.7 + a), SLAB_PALE[i % 3], { back: true }); }
}
function hut(m) {
  const RED = { tones: [0x8a5232, 0x7d492c, 0x965c39, 0x70422a], look: of('boards', 0x84502f) };
  boardedBarn(m, B, { u0: -14.0, u1: -11.55, ridge: [-9.6, 8.25], front: { o: -7.5, eave: [-7.3, 7.6] }, back: { o: -11.7, eave: [-11.9, 7.6] }, foot: 5.2, cover: { sheet: of('sheet', 0x8f9bb0), waves: { pitch: 1.2, deep: 0.006, vary: 0.05 } }, ...RED, wide: 0.14, verge: of('boards', 0xb9b2a4), cap: of('sheet', 0x9aa5b6), over: 0.16, seed: 21, walls: {
    right: { ...RED, holes: [{ u0: -9.9, u1: -9.1, y0: 5.75, y1: 7.6, style: 'door', kind: 'boards', paint: of('boards', 0x6d3f28), frame: of('boards', 0x5b3422), sill: false, step: false, deep: 0.03 }] } } });
}
const SLAB_PALE = [0xbcb5a6, 0xaea797, 0xc6c0b2].map((c) => of('concrete', c));

// ---- the workshop: a boarded hut with a pinkish old roof, and along its north side a longer lean-to with clear sheets in it and a black flue
const TAR = [0x4a5258, 0x40484e, 0x555d62, 0x394146], HUT = [0x55524e, 0x4a4744, 0x615d58, 0x403e3b], LC = 7.27;
function workshop(m) {
  const low = (o) => 8.12 + ((7.28 - 8.12) * (-2.32 - o)) / (7.83 - 2.32), boards = { boards: { tones: TAR, look: of('boards', 0x495157), wide: 0.2 }, look: of('boards', 0x495157) };
  boardedBarn(m, C, { u0: 0.12, u1: LC - 0.12, ridge: [0, 10.48], front: { o: 2.1, eave: [2.27, 8.72] }, back: { o: -2.15, eave: [-2.32, 8.67] }, foot: 4.5, cover: { sheet: of('sheet', 0xc2b4aa), waves: WAVES, lengths: [0.52] }, tones: HUT, look: of('boards', 0x54514d), wide: 0.18, verge: of('boards', 0x8d8780), cap: of('sheet', 0xcdc1b6), fascia: { front: of('boards', 0x8d8780), back: of('boards', 0x3c3d3e) }, over: 0.12, seed: 31, walls: {
    front: { look: of('render', 0xc9c4b7), holes: [casement(4.6, 5.6, 6.5, 7.5, { split: [0.5] }, { paint: EDGE, deep: 0.08 }), { u0: 1.9, u1: 2.8, y0: 5.0, y1: 7.05, style: 'door', kind: 'boards', paint: of('boards', 0x5b666b), frame: EDGE, sill: false, step: false, deep: 0.08 }] }, back: { look: of('boards', 0x35373a) } } });
  const ROOF = of('sheet', 0xbec2c4); pentBlock(m, C, { u0: -3.4, u1: LC - 0.1, high: [-2.3, 8.12], low: [-7.7, 7.3], foot: 4.5, walls: { front: boards, back: boards, left: boards, right: boards }, over: [0.12, 0.12, 0.02, 0.14], lay: sheets(ROOF, 9), cover: ROOF, verge: of('boards', 0x6c7377), deep: 0.14, seed: 33 });
  clearSheets(m, C, { at: [[-2.9, -2.1], [-0.7, 0.3], [2.6, 3.5], [6.1, 7.0]], top: [-4.2, low(-4.2)], foot: [-6.6, low(-6.6)], look: of('sheet', 0xeef1ef), waves: WAVES, seed: 8 });
  const FLUE = gloss(0x26282a, 'black', 120); if (m.level > 1) bentPipe(m, C, [[5.5, -2.7, 7.9], [5.45, -2.75, 8.5], [4.4, -2.75, 9.35], [4.35, -2.75, 11.0]], FLUE, 0.085); else m.box(C, 4.25, 4.45, -2.85, -2.65, 8.0, 11.0, FLUE, { back: true });
}

export const VINEYARD_BARNS = { 233644830: built(barn, ruin), 1329040172: built(longShed, terrace), 1329040171: built(hut), 233644825: built(workshop) };

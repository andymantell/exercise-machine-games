// Two holiday chalets under green felt roofs behind their hedges at Middle Town, St Martin's, and the old shed on the slope above them.
//
// The chalets are the same make as Carron Farm's (carronchalet.js): the six photographs solved together (P816, P995, P772, P819, P1030, P1025) with the laser survey give a roof 8.1 by 6.55 m, against Carron's 7.9 by
// 6.6, only a little flatter. Read off P1025, from over the beach: dark red boards, the west ends' windows and pale curtains, a south side with no window, a white rain pipe at its corner, a pale footing. Off P995 and
// P816, from the hill: the felt, the white gutters, pale boards up the gables and the white flue that stands up each east end. Hidden from every photograph, so taken from Carron's: the north sides and the east ends' door and window.
//
// The shed (P723, with the survey for its roof): the side to the south-east, three windows between boards over flat sheets. Judged: past its third window, where bushes hide it, both ends, the back and inside.
import { boulderWall } from '../drywall.js';
import { plant } from '../garden.js';
import { block, chance, corrugated, ridge, shiplap, timber, PAINTS } from '../kit.js';
import { LAYER } from '../textures.js';
import { Frame, lin } from '../parts.js';
import { chalet } from './carronchalet.js';
import own from './own.gen.js';

const of = (layer, hex) => ({ layer: LAYER[layer], color: lin(hex) }), WHITE = { ...PAINTS.white, color: lin(0xe9e8e2) };
// Where carronchalet.js has its ridge: a chalet here is built at that height and let down.
const CARRON = 25.73;
const FELT = { felt: of('concrete', 0x5f9f99), seams: lin(0x528d87) };
const LOOK = {
  ...FELT, paint: 0x431b1f, fall: 0.183, barge: { ...PAINTS.white, color: lin(0xb9bab4) }, gutter: WHITE, frames: WHITE, blocks: [0xb3a48c, 0xa99b84, 0xbbae97].map(lin),
  big: [0.68, 4.08, 23.2, 24.66, [0.2, 0.72], [0.745, 0, 0.745]], small: [5.2, 7.0, 23.68, 24.66, [0.5], [0, 0.61]], strips: [[4.22, 4.3, FOOT(0.1)], [4.96, 5.05, FOOT(0.06)], [4.05, 4.09, 24.84]],
  drapes: [[-0.012, [[0.78, 1.34], [1.44, 1.9], [2.72, 3.06], [3.2, 3.98]], 23.33, 24.55], [-0.012, [[5.3, 5.8], [6.2, 6.9]], 23.78, 24.55]],
  south: [], pipes: ['south'], aerial: false, slab: false,
};
function FOOT(up) { return 22.38 + up; }
// Cabbage palms: from afar a few heads of leaves on a trunk do for each.
const palms = (m, rows) => { for (const [kind, x, z, y, size, turn] of rows) if (m.level > 1) plant(m.mesh, [[kind, x, z, y, size, turn, 0]], m.level); else { const wide = kind === 'palmclump' ? 1.5 : 0.6, n = m.level < 1 ? (kind === 'palmclump' ? 3 : size > 3.4 ? 1 : 0) : kind === 'mophead' ? 1 : kind === 'cabbage' ? 2 : 5; m.mesh.bar([x, y - 0.2, z], [x, y + size * 0.8, z], 0.12, of('rubble', 0x7a6f60), 4); if (m.level > 0) plant(m.mesh, Array.from({ length: n }, (_, i) => ['crown', x + (n > 1 ? wide * Math.cos(i * 2.4 + turn) : 0), z + (n > 1 ? wide * Math.sin(i * 2.4 + turn) : 0), y + size * (n > 1 ? 0.95 - 0.13 * i : 1), 1.9, turn + i, 0]), 1); } };
const place = ({ x, z, turn: [tx, tz], top, flue, garden }) => (mesh, level, b, Maker) => {
  const m = new Maker(mesh, level), from = mesh.position.length, l = Math.hypot(tx, tz), at = (u) => [x + (tx / l) * u, z + (tz / l) * u], [ax, az] = at(-4.043), n = [-tz / l, tx / l];
  chalet(m, { ...LOOK, at: [ax + n[0] * 0.37, az + n[1] * 0.37, tx, tz], flue }); // the roof's edge, where x and z are, stands 37 cm out from u and o's own corner
  for (let i = from + 1; i < mesh.position.length; i += 3) mesh.position[i] -= CARRON - top;
  if (garden) palms(m, own.gardens.greenchalets);
};

const LILAC = 0x9a8f8f, BOARD = { ...of('boards', LILAC), door: 0 }, SHEETS = [0xa59a96, 0x9f938f, 0xaaa09b, 0x9b918d].map((c) => of('concrete', c)), POST = 0xa39994, ROOF = of('sheet', 0x443a3f), MOSS = [0xb9bba6, 0xc9cab8, 0xa3a88d].map((c) => of('concrete', c)), PANE = { ...PAINTS.grey, color: lin(0xa79d97) };
function shed(m) {
  const f = new Frame(2074.41, -6117.21, 0.9953, -0.0971), some = m.level > 0.5, fine = m.level > 1, near = m.level > 2, L = 11.7, D = 5.7, MID = -D / 2, TOP = 11.66, EAVE = 10.12, RAIL = 8.62, GROUND = 6.6, fall = (TOP - EAVE) / -MID, y = (o) => TOP - fall * Math.abs(o - MID);
  const box = (...p) => m.box(f, ...p, { under: true }), wood = (k, way = 'y') => timber(f, [POST, 0x958b86, 0xaea49e][k % 3], way, k * 0.37), lights = [[1.72, 3.54], [4.4, 6.24], [7.02, 8.92]];
  // the side to the south-east: boards, and windows of four lights by two set in them
  const holes = lights.map(([u0, u1]) => ({ u0, u1, y0: 8.84, y1: 9.86, style: { split: [0.25, 0.5, 0.75], grid: [1, 2] }, make: 'casement', paint: PANE, frame: 0.06, ajar: false, sill: false, deep: 0.08 }));
  m.wall(f, { u0: 0, u1: L, y0: GROUND, top: [[0, EAVE], [L, EAVE]], look: BOARD, holes });
  if (near) shiplap(m, f, { y0: RAIL + 0.14, y1: EAVE - 0.03, span: () => [0.08, L - 0.08], holes }, BOARD, { high: 0.13, thick: 0.018, seed: 7, vary: 0.16 });
  for (const [i, h] of holes.entries()) {
    if (!some) continue;
    if (near && !i) box(h.u0 + 0.86, h.u0 + 1.36, -0.2, -0.17, h.y0, h.y0 + 0.6, of('boards', 0x9a7a5c)); // something brown stands behind the glass
    for (const u of [h.u0 - 0.09, h.u1]) box(u, u + 0.09, -0.02, 0.045, RAIL + 0.1, EAVE, wood(i + 1));
    box(h.u0, h.u1, -0.02, 0.05, h.y1, EAVE - 0.02, wood(i + 2, 'u'));
  }
  // flat sheets under a rail, strips over their joints, one strip gone
  if (some) {
    const joints = [0, 1.72, 3.54, 5.3, 6.45, 8.9, 10.3, L]; for (let i = 1; i < joints.length; i++) { const a = joints[i - 1], b = joints[i]; box(a + (i === 5 ? 0.26 : 0.006), b - 0.006, 0, 0.022, GROUND, RAIL, SHEETS[(i * 3) % 4]); if (fine && i !== 4 && i < joints.length - 1) box(b - 0.035, b + 0.035, 0.02, 0.036, GROUND, RAIL, SHEETS[(i + 1) % 4]); }
    box(6.45, 6.71, -0.03, 0.004, 7.35, RAIL, of('boards', 0x4a3f36)); box(6.45, 6.71, 0, 0.022, GROUND, 7.35, SHEETS[2]);
    box(-0.02, L + 0.02, 0, 0.06, RAIL, RAIL + 0.13, wood(1, 'u')); for (const u of [-0.03, L - 0.09]) box(u, u + 0.12, -0.05, 0.05, GROUND, EAVE, wood(2));
  }
  // the ends, one with a pair of boarded doors, and the back
  const ends = (g, a, b, mid, hole) => { m.wall(g, { u0: a, u1: b, y0: GROUND, top: [[a, EAVE], [mid, TOP - 0.03], [b, EAVE]], look: BOARD, holes: hole ? [hole] : [] }); if (near) { const half = (b - a) / 2, rise = (q) => (q < EAVE ? half : Math.max(0.02, half * (TOP - q) / (TOP - EAVE))); shiplap(m, g, { y0: GROUND + 0.6, y1: TOP - 0.1, span: (q) => [mid - rise(q), mid + rise(q)], holes: hole ? [hole] : [] }, BOARD, { high: 0.15, thick: 0.018, seed: a + 3, vary: 0.16 }); } };
  ends(f.across(0, 0, -1), MID * 2, 0, MID); const e = f.across(L, 0, 1), way = { u0: 1.9, u1: 3.8, y0: GROUND + 0.8, y1: 9.75, style: 'door', leaf: 'boards', straps: false, leaves: 2, paint: { ...PAINTS.grey, color: lin(0x7e7a74) }, sill: false, deep: 0.05, step: false }; ends(e, 0, D, D / 2, way);
  const r = f.back(0, 0); m.wall(r, { u0: -L, u1: 0, o: D, y0: GROUND, top: [[-L, EAVE], [0, EAVE]], look: BOARD });
  // corrugated sheets, two to a slope, gone dark; pale lichen thick along the west edge and in patches on the ridge
  const O = 0.17, U0 = -0.14, U1 = L + 0.14, lap = O + (MID - O) * 0.46;
  for (const s of [1, -1]) {
    const o = (q) => (s > 0 ? q : 2 * MID - q), slope = (a, b, up, seed) => (fine ? corrugated(m, f, { u0: U0, u1: U1, o0: o(a), y0: y(a) + up + 0.05, o1: o(b), y1: y(b) + up + 0.05 }, ROOF, { pitch: 0.146, deep: 0.045, seed, vary: 0.1 }) : 0);
    if (fine) { slope(MID, lap + 0.08, 0.03, 3 + s); slope(lap - 0.06, O, 0, 9 + s); } else m.flat(f, [[U0, MID, TOP + 0.05], [U1, MID, TOP + 0.05], [U1, o(O), y(O) + 0.05], [U0, o(O), y(O) + 0.05]], [0, s, 1], ROOF);
  }
  if (fine) {
    ridge(m, f, U0, U1, MID, TOP + 0.13, fall, of('concrete', 0x4f474a), { long: 1.2, r: 0.12 });
    for (const s of [1, -1]) { const g = (q) => (s > 0 ? q : 2 * MID - q); for (const u of [U0 + 0.02, U1 - 0.05]) m.flat(f, [[u, g(MID), y(MID) + 0.02], [u, g(O), y(O) + 0.02], [u, g(O), y(O) - 0.13], [u, g(MID), y(MID) - 0.13]], [u < 1 ? -1 : 1, 0, 0], of('boards', POST)); }
    // the lichen: lumps a hand across, close together up the west edge, thinning along the ridge
    const lump = (u, o, h, size, k) => block(m, f, u - size, u + size, o - size * 0.8, o + size * 0.8, h, h + 0.03 + size * 0.25, MOSS[k % 3], { c: size * 0.35 });
    for (let i = 0, n = near ? 90 : 30; i < n; i++) { const q = i / n, c = (k) => chance(i * 3.1 + k), o = O + (MID - O) * q; lump(U0 + 0.07 + 0.2 * c(1) ** 2 + (q > 0.55 ? 0.35 * c(4) * c(5) : 0), o, y(o) + 0.07, 0.035 + 0.05 * c(2), i); }
    for (let i = 0, n = near ? 46 : 14; i < n; i++) { const c = (k) => chance(i * 5.3 + k + 40); lump(U0 + 0.1 + (L * 0.72) * c(1) ** 2.2, MID + 0.16 * (c(2) - 0.35), TOP + 0.15, 0.04 + 0.055 * c(3), i); }
  }
}

// The lane's wall above them, rounded boulders to about 0.7 m over the lane (P820): x, z, the lane, the wall's top. The mapped wall is let down inside it (own/greenchalets.json).
const LANE = [[2128.4, -6084.7, 16, 16.85], [2126.4, -6087.1, 15.87, 16.72], [2125, -6088.8, 15.72, 16.55], [2123.5, -6090.6, 15.53, 16.36], [2121.4, -6095, 15.13, 15.96], [2117.1, -6103.7, 14.35, 15.18], [2113.2, -6111.5, 13.61, 14.44], [2111.2, -6115.3, 13.25, 14.08], [2110.2, -6117.3, 13.08, 13.91]];
const BOULDERS = [0x8f887c, 0x81796d, 0x9b9488, 0x746c61, 0x93857a].map((c) => of('concrete', c));

export const GREEN_CHALETS = {
  233562836: place({ x: 2056.145, z: -6063.653, turn: [-0.0033, 1], top: 8.48, flue: [-7.1, 26.1], garden: true }),
  1329040015: place({ x: 2056.042, z: -6080.677, turn: [0.0319, 0.9995], top: 8.58, flue: [-4.99, 26.07] }),
  233562840: (mesh, level, b, Maker) => { const m = new Maker(mesh, level); shed(m); palms(m, own.gardens.oldshed); boulderWall(m, new Frame(0, 0, 1, 0), LANE, { looks: BOULDERS, wide: 0.92, size: 0.46, seed: 13, round: true }); },
};

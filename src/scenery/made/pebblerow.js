// Pebble, Seagrass, Flotsam and Driftwood, the Sea Garden, Tresco: one long row under pale green slates, a boarded gable standing out of each house to the sea between walls of white render and oak doors, and Pebble at the low south end, boards over old granite.
// Read from P1273 (Pebble), P1302 (Seagrass), P1238 (Driftwood), P1230 (the backs, from the air), P1018 and P1243 (the north end), solved together with the laser survey and Coral and Pearl behind (photo-tools/house).
// u runs along the front from south to north, o out from it to the sea, metres over mean sea. The three houses are one design, 13.3 m apart.
// Judged: the rooms; Flotsam's front where Seagrass and Driftwood show theirs; the back porches and the backs behind the trees; Pebble's gable end and the door on its balcony.
import { block, chance, pipe, ridge, timber } from '../kit.js';
import { Frame } from '../parts.js';
import { clippedHedge, plant } from '../garden.js';
import { boulderWall } from '../drywall.js';
import { POINTING, granite } from '../recipes.js';
import { BLACK } from './seagarden.js';
import { SLATE } from './seagardenslate.js';
import { GREY_LOOSE as LOOSE, jambs, levelBoards as clad, post, sideWall as flank, uprightBoards as boards } from '../kit/walls.js';
import { boulderLine as dry, wallCore as core } from '../kit/yardwalls.js';
import { brickPaving as paving, flatRing as level } from '../kit/ground.js';
import { built as by, flipped as across, gloss, hexes, of, outward as side, placed as on } from '../kit/basics.js';
import { caneTable as nest, flowerpot, kettleGrill as kettle, lounger, openParasol as shade, tubChair } from '../kit/furniture.js';
import { growTall as rowsOf } from '../kit/planting.js';
import { ledges, oakLight as oak } from '../kit/windows.js';
import { lowStack as flue } from '../kit/chimneys.js';
import { nameSlate as sign, roundLamp as lamp } from '../kit/fittings.js';

const PLACE = [-746.69, -5820.01, 0.1985, -0.9801], row = () => new Frame(...PLACE);
const RENDER = of('render', 0xdcd6c7), MAUVE = of('render', 0xa49a96), WOOD = gloss(0x735c3c, 'brown'), GREY = gloss(0x6c675f, 'brown'), ASH = [0x77787c, 0x727377, 0x7c7d80, 0x6e6f74, 0x7b7976], ASHEN = of('boards', 0x75767a), PALE = 0xa9a59c, BAND = 0x4a4038, TRIM = 0x98805a, LEVEL = of('boards', 0x8c7c6a), POT = of('render', 0xa4512f), CREST = of('slate', 0x585c5e);
const OLD = { tones: hexes([0xb59a72, 0xa88d68, 0xc2a982, 0x9c8464, 0xb8a184, 0xcbb592, 0xa4917a]), look: of('rubble', 0xb09872), mortar: POINTING.tan, high: [0.18, 0.44], long: [0.25, 0.85], split: 0.35, rag: 0.05, rough: 0.012, swell: 0.02, vary: 0.24 };
const S = { o: -5.75, y: 14.46 }, FRONT = 0.49, BACK = 0.48, FLOOR = 9.42, FOOT = 8.3, STEP = 13.3, HEAD = 11.3;
const top = (o) => S.y - (o > S.o ? FRONT * (o - S.o) : BACK * (S.o - o)) - 0.04;

// A stretch of the roof from u0 to u1: down to `front` before and `back` behind, each [the wall under it, how far it stands out], or null.
function slates(m, f, u0, u1, front, back) { const e = (s) => s && [s[0], top(s[0]) + 0.04]; for (const [a, b, out] of [[front, null, front?.[1]], [null, back, back?.[1]]]) if (a || b) m.roof(f, { u0, u1, mid: S.o, ridge: S.y, front: e(a), back: e(b), cover: SLATE, eaves: out, spout: BLACK, tiles: null }); }
function comb(m, f, u0, u1) { if (m.level > 2) { m.box(f, u0, u1, S.o - 0.13, S.o + 0.13, S.y - 0.02, S.y + 0.075, of('render', 0xa9a59c)); ridge(m, f, u0, u1, S.o, S.y + 0.13, 0.6, CREST, { r: 0.12, long: 0.6 }); } else if (m.level > 1) m.box(f, u0, u1, S.o - 0.12, S.o + 0.12, S.y + 0.01, S.y + 0.11, CREST); }
// The board along a slope's cut end at u, from o0 down to o1, looking `way`.
function verge(m, f, u, way, o0, o1, hex = PALE, deep = 0.2) { m.flat(f, [[u, o0, top(o0) + 0.11], [u, o1, top(o1) + 0.11], [u, o1, top(o1) - deep], [u, o0, top(o0) - deep]], [way, 0, 0], timber(f, hex, 'o', u)); if (m.level > 1) m.flat(f, [[u, o0, top(o0) - deep], [u, o1, top(o1) - deep], [u - way * 0.3, o1, top(o1) - deep], [u - way * 0.3, o0, top(o0) - deep]], [0, 0, -1], of('boards', 0x5d5348)); }
// The fascia under a gutter, pale new timber at Pebble.
const fascia = (m, f, u0, u1, o, hex = TRIM) => m.box(f, u0, u1, o - 0.06, o, top(o) - 0.2, top(o) - 0.02, timber(f, hex, 'u'), { under: true, back: true });

// The boarded gable of a house, round `c`, its wall at `out`. lights: [u0, u1, y0] of the three windows from c, the middle one a single pane; peak: its ridge; open: the two side vents stand open; low: where the transoms of the feet lie.
function gable(m, f, { c, out, peak, lights, rail, attic, open, low, foot = FOOT, left = [], right = [], seed }) {
  const fine = m.level > 1, near = m.level > 2, W = 2.3, H = 2.4, fall = 0.7, edge = peak - H * fall, y = (u) => peak - Math.abs(u - c) * fall - 0.1, [nx, , nz] = f.at(0, out, 0), N = new Frame(nx, nz, ...f.t), ends = [[c - W, y(c - W)], [c, y(c)], [c + W, y(c + W)]];
  const H1 = lights.map(([p, q, y0], i) => ({ u0: c + p, u1: c + q, y0, y1: 12.0, make: 'casement', paint: GREY, frame: 0.075, deep: 0.05, sill: false, ajar: false, style: { split: [], vent: [i === 1 ? 0 : (11.48 - y0) / (12 - y0)] } })), up = { u0: c + attic[0], u1: c + attic[1], y0: attic[2], y1: attic[3], make: 'casement', paint: GREY, frame: 0.07, deep: 0.05, sill: false, ajar: false, style: { split: [] } };
  boards(m, N, { u0: c - W, u1: c + W, y0: foot, top: ends, holes: [...H1, up], tones: ASH, look: ASHEN, wide: 0.145, seed });
  const sideOf = (u, way, holes) => { const { g, s } = side(f, u, way), a = Math.min(0, s * out), b = Math.max(0, s * out), L = across(s, holes); boards(m, g, { u0: a, u1: b, y0: foot, top: [[a, edge - 0.02], [b, edge - 0.02]], holes: L, tones: ASH, look: ASHEN, wide: 0.145, seed: seed + way }); if (fine) for (const o of [0.06, out - 0.06]) post(m, g, s * o - 0.06, s * o + 0.06, 0, 0.04, foot, edge, 0x7d7a7a); return { g, s }; };
  sideOf(c - W, -1, left); sideOf(c + W, 1, right);
  const w = new Frame(f.at(c, 0, 0)[0], f.at(c, 0, 0)[2], -f.n[0], -f.n[1]), into = -S.o - (S.y - peak) / FRONT + 0.35, far = -out - 0.29;
  m.roof(w, { u0: far, u1: into, mid: 0, ridge: peak - 0.05, front: [H - 0.1, edge + 0.02], back: [0.1 - H, edge + 0.02], cover: SLATE, eaves: 0.1, spout: BLACK, tiles: null });
  if (near) ridge(m, w, far, into, 0, peak + 0.08, 0.8, CREST, { r: 0.11, long: 0.6 }); else if (fine) m.box(w, far, into, -0.1, 0.1, peak - 0.03, peak + 0.06, CREST, { back: true });
  for (const k of [1, -1]) { m.flat(N, [[c, 0.29, peak], [c + k * H, 0.29, edge], [c + k * H, 0.29, edge - 0.13], [c, 0.29, peak - 0.16]], [0, 1, 0], timber(N, PALE, 'u', k)); m.flat(N, [[c, 0.27, peak - 0.1], [c + k * H, 0.27, edge - 0.08], [c + k * H, 0.27, edge - 0.22], [c, 0.27, peak - 0.26]], [0, 1, 0], timber(N, 0x77746f, 'u', k)); if (!fine) continue; m.flat(N, [[c, 0.2, peak - 0.24], [c + k * (H - 0.06), 0.2, edge - 0.2], [c + k * (H - 0.06), 0.2, edge - 0.36], [c, 0.2, peak - 0.42]], [0, 1, 0], timber(N, 0x8c8880, 'u', k)); m.flat(N, [[c, 0, peak - 0.24], [c + k * H, 0, edge - 0.2], [c + k * H, 0.29, edge - 0.2], [c, 0.29, peak - 0.24]], [0, 0, -1], of('boards', 0x55514d)); }
  if (!fine) return; post(m, N, c - W, c + W, 0, 0.07, rail, rail + 0.17, 0x77737a, 'u'); for (const u of [c - W + 0.07, c + W - 0.07]) post(m, N, u - 0.07, u + 0.07, 0, 0.055, foot, rail, 0x7f7c80);
  for (const h of H1) { for (const u of [h.u0 - 0.05, h.u1 + 0.05]) post(m, N, u - 0.05, u + 0.05, 0, 0.055, h.y0 - 0.08, rail, 0x7f7c80); m.box(N, h.u0 - 0.1, h.u1 + 0.1, 0, 0.1, h.y0 - 0.08, h.y0, timber(N, 0x8f8b84, 'u'), { under: true }); } for (const u of [up.u0 - 0.05, up.u1 + 0.05]) post(m, N, u - 0.05, u + 0.05, 0, 0.055, rail, y(u) - 0.12, 0x7f7c80); post(m, N, up.u0 - 0.1, up.u1 + 0.1, 0, 0.06, up.y1, up.y1 + 0.09, 0x7f7c80, 'u');
  if (low) for (const h of [H1[0], H1[2]]) m.box(N, h.u0 + 0.05, h.u1 - 0.05, -0.05, 0.02, low - 0.035, low + 0.035, GREY, { under: true });
  if (open) for (const h of [H1[0], H1[2]]) { const a = h.u0 - 0.02, b = h.u1 + 0.02, hi = [0.03, 11.98], lo = [0.3, 11.57], t = 0.06, P = (u, k) => [u, hi[0] + (lo[0] - hi[0]) * k, hi[1] + (lo[1] - hi[1]) * k]; for (const [p, q, k, l] of [[a, b, 0, 0.16], [a, b, 0.84, 1], [a, a + t, 0.16, 0.84], [b - t, b, 0.16, 0.84]]) for (const way of [1, -1]) m.flat(N, [P(p, k), P(q, k), P(q, l), P(p, l)].map(([u, o, v]) => [u, o + way * 0.015, v]), [0, way, way * 0.6], { ...GREY, color: GREY.color }); m.flat(N, [P(a + t, 0.16), P(b - t, 0.16), P(b - t, 0.84), P(a + t, 0.84)], [0, 1, 0.6], of('render', 0x9fb0bd)); }
}

// One of the three, its numbers as Seagrass has them moved by `d` along the row. from, to: its walls; name: its slate by the window; end: it closes the row.
const house = ({ d, from, to, name, doors, panes, g, end, pipes, lit, stackAt, lights }) => (m) => {
  const f = row(), W = f.back(0, 0), fine = m.level > 1, near = m.level > 2, y1 = top(0) - 0.02, hole = ([p, q, y0, split, vent]) => oak(p, q, y0, HEAD, split, { paint: WOOD, frame: 0.085, deep: 0.12, style: { split, vent } }), list = [hole(doors), hole(panes)];
  m.wall(f, { u0: from, u1: to, y0: FOOT, top: [[from, y1], [to, y1]], look: RENDER, holes: list }); m.box(f, from, to, 0, 0.05, HEAD + 0.03, y1, timber(f, BAND, 'u'), { under: true });
  jambs(m, f, [doors[0] - 0.02, doors[1] + 0.02, ...doors[3].map((s) => doors[0] + (doors[1] - doors[0]) * s)], 0, FLOOR - 0.1, HEAD + 0.03, 0.13, 0x8d6f48, 0.05);
  const step = d === 0 ? 2.13 : from; slates(m, f, from, to + (end ? 0.15 : 0), [0, 0.14], null); if (d === 0) slates(m, f, from, step, null, [-11.35, 0.28]); slates(m, f, step, to + (end ? 0.15 : 0), null, [-10.8, 0.28]); comb(m, f, from, to + (end ? 0.15 : 0));
  // behind: grey-mauve render and the gabled wing, its north half an open porch
  const B = -10.8, yb = top(B) - 0.02, c = 6.99 + d, H = 2.83, peak = 13.2, we = -13.25, w0 = c - 2.55, w1 = c + 0.8, wy = (u) => peak - 0.445 * Math.abs(u - c) - 0.05; if (d === 0) { const b2 = -11.35; m.wall(W, { u0: -2.13, u1: -from, o: -b2, y0: FOOT, top: [[-2.13, top(b2) - 0.02], [-from, top(b2) - 0.02]], look: MAUVE }); flank(m, f, 2.13, 1, { o0: b2, o1: B, y0: FOOT, y1: top(b2) + 0.2, look: MAUVE }); }
  const rear = (p, q, y0, yy) => ({ u0: -q - d, u1: -p - d, y0, y1: yy, make: 'casement', paint: GREY, frame: 0.07, deep: 0.1, sill: false, ajar: false, style: { split: [] } });
  m.wall(W, { u0: -to, u1: -step, o: -B, y0: FOOT, top: [[-to, yb], [-step, yb]], look: MAUVE, holes: [{ u0: -8.85 - d, u1: -7.95 - d, y0: FLOOR, y1: FLOOR + 2.05, style: 'door', leaf: 'half', paint: GREY, frame: GREY, sill: false, deep: 0.1 }, rear(2.9, 3.9, 10.5, 11.6), rear(10.6, 11.6, 10.5, 11.6)].sort((p, q) => p.u0 - q.u0) });
  m.wall(W, { u0: -w1, u1: -w0, o: -we, y0: FOOT, top: [[-w1, wy(w1)], [-c, wy(c)], [-w0, wy(w0)]], look: MAUVE, holes: [rear(6.75, 7.2, 10.45, 11.7), rear(5.15, 5.5, 10.9, 11.6)] }); for (const [u, way] of [[w0, -1], [w1, 1]]) flank(m, f, u, way, { o0: we, o1: B, y0: FOOT, y1: way < 0 ? wy(w0) : wy(w1), look: MAUVE });
  const w = new Frame(f.at(c, 0, 0)[0], f.at(c, 0, 0)[2], -f.n[0], -f.n[1]); m.roof(w, { u0: 7.9, u1: 13.57, mid: 0, ridge: peak, front: [H - 0.25, peak - 0.445 * (H - 0.25)], back: [0.25 - H, peak - 0.445 * (H - 0.25)], cover: SLATE, eaves: 0.25, spout: BLACK, tiles: null }); if (near) ridge(m, w, 7.9, 13.57, 0, peak + 0.13, 0.7, CREST, { r: 0.11, long: 0.6 });
  for (const k of [1, -1]) m.flat(W, [[-c, 13.57, peak + 0.06], [k * H - c, 13.57, peak - 0.445 * H + 0.06], [k * H - c, 13.57, peak - 0.445 * H - 0.14], [-c, 13.57, peak - 0.16]], [0, 1, 0], timber(W, 0x6f6a66, 'u', k));
  if (fine) { m.flat(W, [[-c - 2.6, 13.3, wy(c + 2.6)], [-w1, 13.3, wy(w1)], [-c, 13.3, wy(c)], [-c, 13.3, wy(c) + 0.02], [-c - 2.6, 13.3, wy(c + 2.6) + 0.02]].slice(0, 4), [0, 1, 0], MAUVE); post(m, f, c + 2.35, c + 2.49, we, we + 0.14, FOOT, wy(c + 2.4), 0x6b665f); post(m, f, w1, c + 2.5, we, we + 0.14, wy(c + 2.45) - 0.2, wy(c + 2.45), 0x6b665f, 'u'); }
  // the gable, the chimney and what hangs on the front
  gable(m, f, { ...g, seed: 17 + d }); flue(m, f, S, stackAt, of('render', 0xddd9cf), POT);
  if (fine) { for (const u of [1.1, 3.75, 5.95, 8.6, 10.1, 12.5]) m.skylight(f, { u0: u + d - 0.31, u1: u + d + 0.31, mid: S.o, ridge: S.y, o: B, y: top(B) + 0.04, from: 0.33, to: 0.55 }); for (const u of pipes) near ? pipe(m, f, u, 0, FLOOR, y1 - 0.05, BLACK, 0.16) : m.pipe(f, u, 0, FLOOR, y1, BLACK); lamp(m, f, lit, 11.45, 0.04); m.box(f, panes[0] - 0.06, panes[1] + 0.06, 0, 0.09, panes[2] - 0.05, panes[2], of('slate', 0x55595c), { under: true }); if (name) sign(m, f, name[0], name[1], 0, name[2], name[3]); }
  if (end) { const { g: e, s } = flank(m, f, to, 1, { o0: B, o1: 0, y0: FOOT, top: [[B, top(B)], [S.o, top(S.o)], [0, top(0)]], look: of('render', 0x9a9692), holes: [{ u0: -5.35, u1: -4.7, y0: 10.9, y1: 11.95, make: 'casement', paint: GREY, frame: 0.07, deep: 0.1, sill: false, ajar: false, style: { split: [] } }] }); for (const [o] of [[0.14], [-11.08]]) verge(m, f, to + 0.15, 1, S.o, o); }
};
const GABLE = { lights: [[-1.43, -0.55, 9.58], [-0.37, 0.56, 9.5], [0.7, 1.58, 9.58]], rail: 12.02, attic: [-0.37, 0.56, 12.24, 13.2], low: 10.2, out: 2.6, peak: 13.97 };
const doorset = (d) => [0.85 + d, 4.25 + d, FLOOR + 0.02, [0.16, 0.49, 0.84], [0.29, 0, 0, 0.29]], window3 = (d) => [5.75 + d, 8.3 + d, 10.05, [0.19, 0.74], [0, 0, 0]];
const SEAGRASS = { d: 0, from: -0.28, to: 13.6, name: ['seagrass', 8.72, 10.95, 0.42], doors: doorset(0), panes: window3(0), g: { ...GABLE, c: 11.38 }, pipes: [5.17, 0.35], lit: 2.4, stackAt: 13.1 };
const FLOTSAM = { d: STEP, from: 13.6, to: 26.9, doors: doorset(STEP), panes: window3(STEP), g: { ...GABLE, c: 24.7 }, pipes: [18.3], lit: 15.7, stackAt: 26.28 };
const DRIFTWOOD = { d: 2 * STEP, from: 26.9, to: 40.25, name: ['driftwood', 35.47, 10.86, 0.46], doors: [27.3, 30.9, FLOOR + 0.02, [0.18, 0.5, 0.84], [0.29, 0, 0, 0.29]], panes: [32.45, 35.0, 10.05, [0.19, 0.74], [0, 0, 0]], pipes: [31.38], lit: 29.05, stackAt: 36.46, end: true,
  g: { c: 38.15, out: 3.25, peak: 14.09, lights: [[-1.7, -0.8, 10.02], [-0.55, 0.4, 10.05], [0.63, 1.55, 10.02]], rail: 12.05, attic: [-0.55, 0.4, 12.35, 13.3], open: true, left: [{ u0: 1.75, u1: 2.55, y0: FLOOR + 0.03, y1: 11.5, style: 'door', leaf: 'half', paint: GREY, frame: GREY, sill: false, deep: 0.06 }, { u0: 2.72, u1: 3.05, y0: 9.9, y1: 11.5, make: 'casement', paint: GREY, frame: 0.06, deep: 0.05, sill: false, ajar: false, style: { split: [] } }], right: [] } };

// Pebble: boards on two steps over granite, a glazed room set back under a beam, and a balcony at its south end.
const LOW = 8.47;
function pebble(m) {
  const f = row(), W = f.back(0, 0), fine = m.level > 1, near = m.level > 2, a = -6.5, stone = (g, u0, u1, o, y0, y1, holes = [], seed = 3) => { if (fine) granite(m, g, { u0, u1, o, y0, top: [[u0, y1], [u1, y1]], holes }, 'coursed', { ...OLD, seed }); else m.wall(g, { u0, u1, o, y0, top: [[u0, y1], [u1, y1]], look: OLD.look, holes }); };
  slates(m, f, -7.19, -2.5, [-3.0, 0.37], null); slates(m, f, -2.5, -0.28, [-1.3, 0.4], null); slates(m, f, -7.19, -2.95, null, [-8.5, 0.29]); slates(m, f, -2.95, -0.28, null, [-11.35, 0.28]); comb(m, f, -7.19, -0.28);
  verge(m, f, -7.19, -1, S.o, -2.63, TRIM); verge(m, f, -7.19, -1, S.o, -8.79, TRIM); verge(m, f, -2.5, -1, -2.63, -0.9, TRIM); verge(m, f, -0.28, -1, -0.9, 0.14, TRIM); verge(m, f, -2.95, -1, -8.79, -11.63, TRIM); fascia(m, f, -7.1, -2.5, -2.7); fascia(m, f, -2.5, -0.28, -1.0); fascia(m, f, -0.28, 0.6, 0.1);
  const two = (p, q, y0, y1) => oak(p, q, y0, y1, [0.5], { paint: WOOD, frame: 0.085, deep: 0.07 });
  clad(m, f, { u0: a, u1: -2.5, o: -3.0, y0: 10.35, y1: top(-3) - 0.02, holes: [two(-5.2, -3.6, 11.65, 12.8)], look: LEVEL, high: 0.085, seed: 5 }); clad(m, f, { u0: -2.5, u1: -0.12, o: -1.3, y0: 10.9, y1: top(-1.3) - 0.02, holes: [two(-1.98, -0.2, 11.45, 12.06)], look: LEVEL, high: 0.085, seed: 9 });
  { const { g, a: i, b: j } = flank(m, f, -2.5, -1, { o0: -3, o1: -1.3, y0: 10.35, y1: top(-1.3), look: LEVEL }); jambs(m, g, [i + 0.05, j - 0.05], 0, 10.9, top(-1.3), 0.1, TRIM, 0.03); } flank(m, f, -0.12, -1, { o0: -1.3, o1: 0, y0: 10.9, y1: top(0), look: LEVEL });
  jambs(m, f, [a + 0.05, -2.56], -3.0, 10.4, top(-3) - 0.1, 0.1, TRIM, 0.03); jambs(m, f, [-5.25, -3.55], -3.0, 11.6, 12.85, 0.1, TRIM, 0.035); jambs(m, f, [-2.44, -0.17], -1.3, 10.95, top(-1.3) - 0.1, 0.1, TRIM, 0.03);
  // below: granite and glass
  const win = oak(-1.5, -0.7, 9.2, 10.4, [], { paint: WOOD, frame: 0.09, deep: 0.3 }); stone(f, -2.75, 0.05, -0.85, 7.9, 10.95, [win], 3); { const { g, s } = side(f, -2.75, -1); stone(g, Math.min(s * -3, s * -0.85), Math.max(s * -3, s * -0.85), 0, 7.9, 10.95, [], 5); }
  m.box(f, -2.75, 0.05, -1.3, -0.87, 10.85, 10.97, LOOSE[2]); m.box(f, -1.6, -0.6, -0.95, -0.78, 9.1, 9.2, of('slate', 0x55595c), { under: true }); if (fine) { block(m, f, -1.75, -0.45, -0.95, -0.81, 10.4, 10.72, OLD.look, {}); for (let u = -2.68, i = 0; u < 0; i++) { const w = 0.1 + 0.07 * chance(i * 3.1); block(m, f, u, u + w, -1.2, -0.82, 10.93, 11.03 + 0.05 * chance(i), LOOSE[i % 5], {}); u += w + 0.02; } }
  m.wall(f, { u0: -6.3, u1: -2.75, o: -2.95, y0: 7.9, top: [[-6.3, 10.42], [-2.75, 10.42]], look: WOOD, holes: [oak(-6.2, -2.95, LOW, 10.3, [0.25, 0.54, 0.79], { paint: WOOD, frame: 0.1 })] }); jambs(m, f, [-6.22, -5.38, -4.45, -3.64, -2.93], -2.95, LOW - 0.1, 10.35, 0.14, TRIM, 0.07);
  stone(f, -7.15, -6.32, -2.4, 7.9, 10.35, [], 11); for (const [u, way] of [[-7.15, -1], [-6.32, 1]]) { const { g, s } = side(f, u, way), o0 = way < 0 ? -8.5 : -3; stone(g, Math.min(s * o0, s * -2.4), Math.max(s * o0, s * -2.4), 0, 7.9, 10.35, [], 13 + way); }
  m.box(f, -7.15, -6.32, -3.0, -2.4, 10.3, 10.4, LOOSE[1]); m.box(f, -6.9, -6.5, -2.4, -2.3, 9.66, 9.82, of('slate', 0x8f9294), { under: true });
  m.box(f, -7.75, -2.75, -2.2, -2.03, 10.42, 10.66, timber(f, 0x59604e, 'u'), { under: true, back: true }); m.flat(f, [[-7.75, -3, 10.72], [-2.75, -3, 10.72], [-2.75, -2.0, 10.67], [-7.75, -2.0, 10.67]], [0, 0, 1], of('boards', 0x646a58)); m.flat(f, [[-7.75, -3, 10.62], [-2.75, -3, 10.62], [-2.75, -2.2, 10.6], [-7.75, -2.2, 10.6]], [0, 0, -1], of('boards', 0x4b4a3e));
  if (fine) { post(m, f, -7.42, -7.28, -2.2, -2.06, 7.9, 10.42, 0x4a5344); for (let u = -7.5; u < -2.8; u += 0.62) post(m, f, u - 0.03, u + 0.03, -3, -2.12, 10.5, 10.66, 0x646a58, 'o'); }
  // the gable end: granite below, level boards above, and the balcony before it with a glazed door
  { const way = -1, { g, s } = side(f, a, way), L = [[-8.5, top(-8.5)], [S.o, top(S.o)], [-3, top(-3)]].map(([o, y]) => [s * o, y]).sort((p, q) => p[0] - q[0]), H = across(s, [oak(-5.2, -4.0, 10.72, 12.85, [0.5], { paint: WOOD, deep: 0.07 })]); clad(m, g, { u0: L[0][0], u1: L[2][0], y0: 10.35, top: L, holes: H, look: LEVEL, high: 0.085, seed: 15 }); jambs(m, g, [L[0][0] + 0.05, L[2][0] - 0.05], 0, 10.4, top(-3) - 0.1, 0.1, TRIM, 0.03); }
  m.box(f, -8.0, a, -6.6, -2.5, 10.45, 10.65, of('boards', 0x8f8069), { under: true, back: true }); const rail = (g, p, q, seed) => { if (!fine) { m.wall(g, { u0: p, u1: q, y0: 10.5, top: [[p, 11.58], [q, 11.58]], look: of('boards', 0xa08f78) }); return; } for (let i = 0; i < 9; i++) m.box(g, p, q, -0.02, 0, 10.62 + i * 0.105, 10.715 + i * 0.105, timber(g, [0xa3927a, 0x998871, 0xad9c84][i % 3], 'u', i + seed), { back: true, under: true }); post(m, g, p, q, -0.07, 0.05, 11.57, 11.63, 0xb5a488, 'u'); for (let k = 1; k < 4; k++) { const u = p + ((q - p) * k) / 4; post(m, g, u - 0.03, u + 0.03, 0, 0.05, 10.55, 11.57, 0x3f3b36); } };
  { const P = f.at(0, -2.5, 0), N = new Frame(P[0], P[2], ...f.t); rail(N, -7.95, a + 0.05, 1); const { g, s } = side(f, -8.0, -1); rail(g, Math.min(s * -6.6, s * -2.5), Math.max(s * -6.6, s * -2.5), 4); } for (const o of [-2.6, -6.5]) m.box(f, -8.08, -7.94, o - 0.07, o + 0.07, 7.9, 11.66, timber(f, 0xc2a273, 'y'), { back: true });
  // behind, in the shade
  for (const [p, q, o] of [[-6.5, -2.95, -8.5], [-2.95, -0.28, -11.35]]) m.wall(W, { u0: -q, u1: -p, o: -o, y0: FOOT, top: [[-q, top(o) - 0.02], [-p, top(o) - 0.02]], look: of('boards', 0x5e5348), holes: [{ u0: (-p - q) / 2 - 0.5, u1: (-p - q) / 2 + 0.5, y0: 10.6, y1: 11.7, make: 'casement', paint: WOOD, frame: 0.08, deep: 0.08, sill: false, ajar: false, style: { split: [] } }] }); flank(m, f, -2.95, -1, { o0: -11.35, o1: -8.5, y0: FOOT, y1: top(-11.35), look: of('boards', 0x5e5348) });
  if (fine) { for (const [u, o, b] of [[-6.42, -2.95, 10.7], [-2.3, -0.78, 8.5]]) { const t = top(o < -2 ? -2.7 : -1.0) - 0.1; if (near) pipe(m, f, u, o, b, t, BLACK, o + 0.2); else m.pipe(f, u, o, b, t, BLACK); } m.skylight(f, { u0: -1.2, u1: -0.6, mid: S.o, ridge: S.y, o: -11.35, y: top(-11.35) + 0.04, from: 0.31, to: 0.5 }); m.skylight(f, { u0: -1.35, u1: -0.65, mid: S.o, ridge: S.y, o: -11.35, y: top(-11.35) + 0.04, from: 0.03, to: 0.2 }); }
}

// --- What stands round them. Most of the plants are in tools/scenery/own/pebblerow.json.
const LAUREL = [0x4f6a2e, 0x5f7c38, 0x3f5826, 0x6f8c46], DUSK = [0x4a5a32, 0x5a6a3c, 0x6b4a3a, 0x3d4c28], clip = (m, f, line, y, how) => clippedHedge(m.mesh, line.map(([u, o, h]) => on(f, [[u, o]], h ?? y)[0]), { leaf: 0.8, coat: 2.4, tint: LAUREL, under: 0x24301a, wide: 1.3, high: 1.3, ...how }, m.level);
function steps(m, f, a, b, o, y, n, rise, going) { for (let i = 0; i < n; i++) m.box(f, a, b, o + i * going, o + (i + 1) * going, y - (i + 1) * rise - 0.3, y - i * rise, LOOSE[i % 5]); }
const BRICKS = [0x86705c, 0x927c68, 0x7b6653, 0x998573].map((h) => of('concrete', h));
// A path of bricks that follows the ground along [u, o, height] places, its courses running across it.
function brick(m, f, line, up, half = 0.35) {
  if (m.level < 2) return; for (let i = 1; i < line.length; i++) {
    const [a, b] = [line[i - 1], line[i]], A = f.at(a[0], a[1], 0), B = f.at(b[0], b[1], 0), g = new Frame(A[0], A[2], B[0] - A[0], B[2] - A[2]), L = Math.hypot(b[0] - a[0], b[1] - a[1]), y = (u) => up + a[2] + ((b[2] - a[2]) * u) / L;
    m.flat(g, [[-0.1, -half, y(0)], [L + 0.1, -half, y(L)], [L + 0.1, half, y(L)], [-0.1, half, y(0)]], [0, 0, 1], m.level > 2 ? of('concrete', 0x5f5348) : BRICKS[0]); if (m.level < 3) continue; const n = Math.round(L / 0.145), w = L / n;
    for (let j = 0; j < n; j++) for (let k = -1; k < 3; k++) { const c = -half + (k + (j % 2) / 2) * 0.235 + 0.006, p = Math.max(-half, c), q = Math.min(half, c + 0.223), u0 = j * w + 0.005, u1 = (j + 1) * w - 0.005, h = 0.008 + 0.005 * chance(j * 3.1 + k); if (q - p > 0.03) m.flat(g, [[u0, p, y(u0) + h], [u1, p, y(u1) + h], [u1, q, y(u1) + h], [u0, q, y(u0) + h]], [0, 0, 1], BRICKS[Math.floor(chance(j * 7.7 + k * 3.3 + i) * 4)]); }
  }
}
// The broken stone wall on the north side of a gable, which steps down to the lawn.
const divider = (m, f, u, o1, y = 11.35) => { const line = [[u, 0.1, y], [u, 1.3, y], [u, 1.35, y - 0.2], [u, 2.5, y - 0.3], [u, 2.55, y - 0.55], [u, o1, y - 0.7]]; core(m, f, line, 8.8, y); if (m.level > 1) for (const s of [1, -1]) dry(m, f, line, 9.1, y, { side: s, size: 0.34, wide: 0.6, seed: 71 + u + s }); };
const bank = (m, f, u0, u1, o, y = FLOOR) => { const l = [[u0, o, y - 0.02], [u1, o, y - 0.02]]; level(m, f, [[u0, 0], [u1, 0], [u1, o], [u0, o]], y - 0.02, of('concrete', 0x8c7768)); core(m, f, l, 8.3, y); if (m.level > 1) dry(m, f, l, 8.75, y - 0.02, { size: 0.3, wide: 0.3, seed: 81 + u0 }); };
function gardenDriftwood(m) {
  const f = row(); rowsOf(m, 'driftwood'); bank(m, f, 27.1, 39.9, 4.3); divider(m, f, 26.95, 3.9); clip(m, f, [[26.9, 6.6], [26.3, 10.5], [26.1, 15.6]], 8.72, { high: 1.15 });
  const north = [[40.1, 0.2, 11.45], [40.15, 3.4, 11.4], [40.5, 7.5, 11.1]]; core(m, f, north, 8.3, 11.2); if (m.level < 2) return; dry(m, f, north, 8.6, 11.3, { side: -1, size: 0.24, wide: 0.5, seed: 91 }); dry(m, f, north, 8.6, 11.3, { side: 1, size: 0.24, wide: 0.5, seed: 93 });
  paving(m, f, 27.1, 35.8, 0.06, 4.0, FLOOR); paving(m, f, 35.8, 39.9, 3.3, 4.0, FLOOR); brick(m, f, [[31.35, 5.3, 9.08], [31.35, 9, 8.75], [31.35, 13, 8.69], [31.4, 17.5, 8.36]], 0.04); steps(m, f, 30.85, 31.85, 4.0, FLOOR - 0.02, 4, 0.14, 0.34);
  shade(m, f, 33.5, 2.2, FLOOR, 1.35); nest(m, f, 33.5, 2.2, FLOOR, [], 0.62); for (const [u, o, t] of [[32.3, 2.4, -1.5], [33.0, 3.25, -0.4], [34.0, 3.25, 0.4], [34.7, 2.3, 1.5], [33.5, 1.05, 3.14]]) tubChair(m, f, u, o, FLOOR, t, 0.55); lounger(m, f, 28.6, 2.0, FLOOR, 0.1); lounger(m, f, 29.9, 1.9, FLOOR, -0.1); tubChair(m, f, 31.1, 1.6, FLOOR, -0.3, 0.55); m.box(f, 27.4, 27.9, 1.5, 2.1, FLOOR, FLOOR + 0.5, of('boards', 0x7b6a55)); kettle(m, f, 39.1, 3.65, FLOOR); for (const [u, o] of [[32.2, 3.6], [36.2, 3.65], [30.5, 3.6]]) flowerpot(m, f, u, o, FLOOR);
  plant(m.mesh, [['capedaisies', 32.2, 3.6], ['petunias', 32.2, 3.6], ['daisies', 36.2, 3.65], ['capedaisies', 30.5, 3.6], ['petunias', 30.5, 3.6]].map(([k, u, o]) => { const [x, , z] = f.at(u, o, 0); return [k, x, z, FLOOR + 0.46, 0.42, 1]; }), m.level);
}
function gardenSeagrass(m) { // and Flotsam's, which no photograph shows near to
  const f = row(); rowsOf(m, 'seagrass'); bank(m, f, 0.5, 13.3, 4.3); divider(m, f, 13.65, 3.9); clip(m, f, [[14.3, 4.6], [14.5, 8.6]], 8.85, { high: 1.15 });
  clip(m, f, [[3.9, 16.2, 8.35], [4.3, 17.2, 8.15], [5.1, 20, 7.8], [5.9, 23.8, 7.4]], 8, { high: 1.35, wide: 1.5 }); clip(m, f, [[0.6, 5.0], [2.4, 5.2]], 8.9, { high: 1.15, tint: DUSK }); clip(m, f, [[-0.1, 0.5], [0.4, 3.0], [0.9, 4.6]], 8.95, { high: 1.75, wide: 1.1 });
  if (m.level < 2) return; brick(m, f, [[4.2, 5.0, 9.19], [4.2, 6, 9.09], [4.3, 9, 8.76], [5.3, 14.9, 8.56], [7.1, 21.6, 7.66], [8.3, 24.5, 7.39]], 0.04); paving(m, f, 0.6, 9.0, 0.06, 4.0, FLOOR); paving(m, f, 9.0, 13.3, 2.7, 4.0, FLOOR); steps(m, f, 3.7, 4.7, 4.0, FLOOR - 0.02, 3, 0.15, 0.34); shade(m, f, 6.8, 2.2, FLOOR, 1.35); nest(m, f, 6.8, 2.3, FLOOR, [5.9, 0.4, 1.3], 0.7); for (const [u, o] of [[4.9, 3.3], [5.5, 3.4]]) flowerpot(m, f, u, o, FLOOR); post(m, f, 3.5, 3.66, 6.0, 6.14, 8.4, 9.75, 0x8f887c);
  plant(m.mesh, [['petunias', 4.9, 3.3], ['capedaisies', 4.9, 3.3], ['petunias', 5.5, 3.4], ['capedaisies', 5.5, 3.4]].map(([k, u, o]) => { const [x, , z] = f.at(u, o, 0); return [k, x, z, FLOOR + 0.46, 0.45, 1]; }), m.level);
  const g = [[0.35, -0.6, 11.55], [0.3, 1.0, 11.4], [0.3, 2.4, 10.7]]; core(m, f, g, 8.6, 11.2); for (const s of [1, -1]) dry(m, f, g, 8.8, 11.4, { side: s, size: 0.42, wide: 0.6, seed: 101 + s });
}
function gardenFlotsam(m) { const f = row(); rowsOf(m, 'flotsam'); bank(m, f, 14.0, 26.6, 4.3); if (m.level < 2) return; paving(m, f, 14.1, 22.3, 0.06, 4.0, FLOOR); steps(m, f, 17.0, 18.0, 4.0, FLOOR - 0.02, 3, 0.15, 0.34); shade(m, f, 20.1, 2.2, FLOOR, 1.35); nest(m, f, 20.1, 2.3, FLOOR, [5.9, 0.4, 1.3], 0.7); }
function gardenPebble(m) {
  const f = row(); rowsOf(m, 'pebble'); clip(m, f, [[-9.4, -4.0], [-7.7, -2.4], [-7.3, -0.9]], 8.35, { high: 0.85, wide: 1.0 }); clip(m, f, [[-13.3, -8.6], [-11.6, -8.2]], 8.7, { high: 1.5, wide: 1.5 }); if (m.level < 2) return;
  paving(m, f, -6.3, -2.7, -2.9, 1.0, LOW); m.box(f, -5.5, -4.6, 1.0, 1.45, 8.1, LOW - 0.02, LOOSE[3]); const ground = 8.3; [[-5.25, 2.6], [-5.45, 3.4], [-5.6, 4.25], [-5.7, 5.2], [-5.8, 6.1], [-5.85, 7.1]].forEach(([u, o], i) => m.box(f, u - 0.24, u + 0.24, o - 0.2, o + 0.2, 8.0, ground + 0.06 - i * 0.03, of('concrete', 0xb9a78f)));
  const rock = (u, o, y, r, h, sq, k) => { const [x, , z] = f.at(u, o, 0); m.mesh.lathe({ x, z, sides: m.level > 2 ? 11 : 6, rings: [[r * 0.9, y - 0.2], [r, y + h * 0.25], [r * 0.95, y + h * sq], [r * 0.6, y + h * 0.96], [0.02, y + h]], ...of('rubble', k) }); }; rock(-5.9, 0.95, 8.35, 0.33, 0.85, 0.82, 0xa79c8c); rock(-6.7, 0.7, 8.35, 0.45, 0.4, 0.5, 0x9b8f80); rock(-7.2, 1.0, 8.3, 0.5, 0.45, 0.45, 0xa79c8c); rock(-4.6, 1.3, 8.35, 0.15, 0.2, 0.6, 0xb09872); rock(-6.3, 1.25, 8.3, 0.22, 0.25, 0.5, 0xb09872);
}
export const PEBBLE_ROW = {
  1067629849: by(pebble, gardenPebble),
  493958126: by(house(SEAGRASS), gardenSeagrass),
  493958125: by(house(FLOTSAM), gardenFlotsam),
  493958124: by(house(DRIFTWOOD), gardenDriftwood),
};

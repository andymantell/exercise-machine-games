// The corner of Hugh Street and The Bank in Hugh Town, 2011: the street end of the Atlantic Hotel with its glazed bar, the Atlantic Inn beside it, the Kavorna
// cafe and the post office across the road, and the pavements, kerbs and garden wall between them. Read off two photographs, one from each end of the street,
// flattened to elevations in metres (good to about 0.3 m); plans and roofs come from the laser survey. The backs are judged. Heights are metres above mean sea level.
import { WALLS, Frame, LOOK, lin } from '../parts.js';
import { plant } from '../garden.js';
import { stoneWall } from '../seawall.js';
import { LAYER } from '../textures.js';
import gardens from './gardens.gen.js';
import { lettering } from './lettering.js';
import { drain, put, side } from './westfront.js';

const paint = (hex, layer = LAYER.render) => ({ layer, color: lin(hex) });
const STONE = paint(0xaa9d8b, LAYER.squared), DARKSTONE = paint(0x6f665c, LAYER.squared), STACK = paint(0x97938a), SLATES = paint(0x7d7a70, LAYER.slate), HUNG = paint(0x6d6f70, LAYER.slate), OLD = paint(0x6a655c, LAYER.slate), BROWN = paint(0x5c5148, LAYER.slate);
const BLACK = paint(0x17181a), IRON = paint(0x25272a), SILVER = paint(0xb9bbb8), BOARD = paint(0x1b1a1c), POT = paint(0xa55a3a), LEAD = paint(0x55585a), RIDGE = paint(0x7f7768), SHADE = paint(0x9fb0bb), BLUE = paint(0x7d9db4), PANEL = paint(0x2f6fa8, LAYER.boards), WOOD = paint(0x7d705e, LAYER.boards), CARD = paint(0xb08d66);
const HOTEL = [0xa69a87, 0x9a8c78, 0xb0a593, 0x94897a, 0xa8957c, 0x9f9486].map(lin), INNS = [0x937d6b, 0x9f8a77, 0x86796c, 0x9b8d7e, 0x8d7161, 0x958779].map(lin), MORTAR = paint(0x857b6d, LAYER.concrete), COURSE = paint(0x9c907e, LAYER.concrete);
const KERB = [0xa79c8c, 0xb1a696, 0x9b9183, 0xaca08c].map((c) => paint(c, LAYER.concrete)), PAVING = paint(0xa79b8b, LAYER.concrete), TAR = paint(0x77746f, LAYER.concrete), YELLOW = paint(0xd9a93a);
const SASH = { split: [0.5], vent: [0.5, 0.5] }, THREE = { split: [1 / 3, 2 / 3], vent: [0.7, 0.7, 0.7] }, SMALL = { split: [], vent: [0.5], grid: [4, 4] };
const win = (u0, u1, y0, y1, style = SASH) => ({ u0, u1, y0, y1, style, sill: false, deep: 0.16 });
const mix = (p, q, t) => [p[0] + (q[0] - p[0]) * t, p[1] + (q[1] - p[1]) * t];

// The black band painted on the stone round an opening, with a black sill.
function banded(m, f, holes, o = 0, w = 0.11) {
  if (m.level < 2) return;
  for (const { u0, u1, y0, y1 } of holes) for (const [a, b, c, d, e] of [[u0 - w, u0, y0, y1, 0.015], [u1, u1 + w, y0, y1, 0.015], [u0 - w, u1 + w, y1, y1 + w, 0.015], [u0 - w, u1 + w, y0 - w, y0, 0.07]]) m.box(f, a, b, o - 0.01, o + e, c, d, BLACK, { under: true });
}

// Squared granite laid in courses, every block its own shade and a finger's breadth proud of the mortar: a wall of the kit with stones over it.
// `tones` are the blocks' colours, high and long their least and greatest size; `low` the height the darker foot reaches.
const odd = (a, b) => { const t = Math.sin(a * 127.1 + b * 311.7) * 43758.5453; return t - Math.floor(t); };
function granite(m, f, wall, { tones = HOTEL, high = [0.24, 0.4], long = [0.35, 0.95], seed = 1, low = 0 } = {}) {
  if (m.level < 2) { m.wall(f, { ...wall, look: STONE }); return; }
  m.wall(f, { ...wall, look: MORTAR });
  const { u0, u1, o = 0, y0, top, holes = [] } = wall, roof = (u) => { for (let i = 1; i < top.length; i++) if (u <= top[i][0] + 1e-6) { const [a, p] = top[i - 1], [b, q] = top[i]; return p + ((q - p) * (u - a)) / (b - a || 1); } return top.at(-1)[1]; };
  const most = Math.max(...top.map((t) => t[1])), J = 0.011, P = o + 0.012;
  for (let y = y0, i = 0; y < most - 0.05; i++) {
    const h = Math.min(high[0] + (high[1] - high[0]) * odd(i, seed), most - y);
    for (let u = u0 - long[1] * odd(i, seed + 9), k = 0; u < u1 - 0.02; k++) {
      const w = long[0] + (long[1] - long[0]) * odd(i * 31 + k, seed + 3), t = tones[Math.floor(odd(i * 17 + k, seed + 5) * tones.length)], shade = (0.86 + 0.24 * odd(i + k * 13, seed + 7)) * (y < low ? 0.62 : 1), look = { layer: LAYER.concrete, color: t.map((v) => v * shade) };
      // what of the block is left beside the openings, and under a sloping head
      let parts = [[Math.max(u0, u) + J, Math.min(u1, u + w) - J]]; u += w;
      for (const q of holes) if (q.y0 < y + h - 0.03 && q.y1 > y + 0.03) parts = parts.flatMap(([a, b]) => (q.u1 <= a || q.u0 >= b ? [[a, b]] : [[a, q.u0], [q.u1, b]]));
      for (const [a, b] of parts) {
        const p = Math.min(y + h - J, roof(a) - 0.01), q = Math.min(y + h - J, roof(b) - 0.01); if (b - a < 0.05 || Math.max(p, q) < y + J + 0.03) continue;
        const e = 0.02 * odd(k, i + seed), c = (v) => Math.max(y + J, v); // a corner knocked off here and there
        m.flat(f, [[a, P, y + J], [b, P, y + J + e], [b, P, c(q)], [a, P, c(p - e)]], [0, 1, 0], look);
      }
    }
    y += h;
  }
}

// A pitched roof over a plan of four corners that need not be square: the eave from a to b on one side, d to c on the other. At each end the gable is cut off
// at `clip` by a hip that starts `back` metres along the ridge.
function pitched(m, [a, b, c, d], { eave, ridge, clip = [ridge, ridge], back = 1.5, cover, over = 0.16 }) {
  const f = new Frame(0, 0, 1, 0), P = (p, y) => [p[0], p[1], y + 0.09], tops = [mix(a, d, 0.5), mix(b, c, 0.5)], long = Math.hypot(tops[1][0] - tops[0][0], tops[1][1] - tops[0][1]);
  const wide = Math.hypot(d[0] - a[0], d[1] - a[1]) / 2, out = over / wide, fall = (ridge - eave) * out, cut = clip.map((y) => (y - eave) / (ridge - eave)), peak = [0, 1].map((i) => mix(tops[i], tops[1 - i], cut[i] < 1 ? back / long : -0.1 / long));
  for (const [p, q] of [[a, b], [d, c]]) {
    const edge = [p, q].map((v, i) => mix(v, tops[i], -out)), high = [p, q].map((v, i) => mix(v, tops[i], cut[i]));
    m.flat(f, [P(edge[0], eave - fall), P(edge[1], eave - fall), P(high[1], clip[1]), P(peak[1], ridge), P(peak[0], ridge), P(high[0], clip[0])], [0, 0, 1], cover);
  }
  [[a, d], [b, c]].forEach(([p, q], i) => { if (cut[i] < 1) m.flat(f, [P(mix(p, tops[i], cut[i]), clip[i]), P(mix(q, tops[i], cut[i]), clip[i]), P(peak[i], ridge)], [0, 0, 1], cover); });
  if (m.level > 1) m.mesh.bar([peak[0][0], ridge + 0.1, peak[0][1]], [peak[1][0], ridge + 0.1, peak[1][1]], 0.1, RIDGE, 6);
}
const gutter = (m, f, u0, u1, o, y, look = BLACK) => m.box(f, u0, u1, o + 0.08, o + 0.22, y - 0.1, y + 0.02, look, { under: true, back: true });

// A sign hung out from the wall on an iron bracket, its two faces along the street.
function hung(m, f, u, o0, o1, y0, y1, bands) {
  m.box(f, u - 0.04, u + 0.04, o0, o1, y0, y1, BLACK, { under: true, back: true });
  if (m.level > 1) { let y = y0 + 0.07; const high = y1 - y0 - 0.14; for (const [share, look] of bands) { m.box(f, u - 0.05, u + 0.05, o0 + 0.07, o1 - 0.07, y, y + high * share, look); y += high * share; } }
  m.mesh.bar(f.at(u, 0, y1 + 0.08), f.at(u, o1, y1 + 0.08), 0.02, IRON, 5); m.mesh.bar(f.at(u, 0, y1 + 0.5), f.at(u, o1 * 0.75, y1 + 0.08), 0.015, IRON, 4);
}
const flowers = (m, f, u, o, y, size, kind = 'mesem') => { const [x, , z] = f.at(u, o, 0); plant(m.mesh, [[kind, x, z, y, size, 0]], m.level); };
function basket(m, f, u, y) { // hanging from an iron arm
  if (m.level < 2) return;
  m.mesh.bar(f.at(u, 0, y + 0.55), f.at(u, 0.6, y + 0.55), 0.018, IRON, 4); m.mesh.bar(f.at(u, 0, y + 0.1), f.at(u, 0.5, y + 0.53), 0.014, IRON, 4); m.mesh.bar(f.at(u, 0.55, y + 0.05), f.at(u, 0.55, y + 0.55), 0.008, IRON, 3);
  flowers(m, f, u, 0.5, y - 0.12, 0.75); flowers(m, f, u + 0.08, 0.56, y - 0.3, 0.55, 'bush');
}
const trough = (m, f, u0, u1, y, kind) => { m.box(f, u0, u1, 0.02, 0.24, y, y + 0.17, POT, { under: true }); if (m.level > 1) for (let u = u0 + 0.15; u < u1; u += 0.3) flowers(m, f, u, 0.13, y + 0.12, 0.34, kind); };

const NORTH = [184.75, -630.3], SOUTH = [188.1, -621.1], EAST = [191.3, -634.2], BACK = [194.6, -623.4]; // the wing along the street
const CORNER = [187.7, -637.0], BAR = [183.9, -633.4], GABLE = [192.2, -640.0]; // the wing before it, and the bar between the two

function hotel(m) {
  const fine = m.level > 1;
  // along the street
  const s = side(NORTH, SOUTH), eave = 8.6, up = [win(2.2, 3.1, 6.7, 7.9), win(4.1, 5.1, 6.7, 7.9), win(6.4, 7.5, 6.7, 7.9)], low = [win(2.0, 2.85, 4.5, 5.75), win(6.5, 7.5, 4.45, 5.7)];
  granite(m, s.f, { u0: 0, u1: s.long, y0: 3, top: [[0, eave], [s.long, eave]], holes: [...up, ...low] }, { seed: 2, low: 3.7 }); banded(m, s.f, [...up, ...low]);
  m.box(s.f, 3.05, 3.3, 0, 0.32, 3, 5.75, BLACK); m.box(s.f, 4.75, 5.0, 0, 0.32, 3, 5.75, BLACK); m.box(s.f, 2.95, 5.1, 0, 0.42, 5.75, 6.0, BLACK, { under: true }); m.box(s.f, 3.3, 4.75, 0, 0.05, 3, 5.75, BOARD); // the door in its black porch
  if (fine) { m.box(s.f, 3.5, 4.55, 0.05, 0.07, 4.6, 5.5, IRON); flowers(m, s.f, 4.0, 0.25, 5.98, 0.6); }
  hung(m, s.f, 5.6, 0.25, 1.15, 5.75, 6.85, [[0.45, paint(0x6c86a6)], [0.3, paint(0x9fb0c0)], [0.25, paint(0x3d4a63)]]);
  gutter(m, s.f, 0, s.long, 0, eave); drain(m, s.f, s.long - 0.1, 0, 3.4, eave - 0.2, BLACK);
  // the end above the bar: its head cut off level under a half hip, the stack standing on it, and the hotel's name
  const e = side(EAST, NORTH), n = e.long, clip = 9.8, cut = ((clip - eave) / (12.1 - eave)) * (n / 2), at = n - 6.01; // u of the photograph's left edge
  const sashes = [win(at + 0.02, at + 0.8, 6.2, 7.2), win(at + 4.15, at + 5.08, 6.1, 7.15)], attic = win(at + 0.47, at + 1.33, 8.42, 9.3);
  granite(m, e.f, { u0: 0, u1: n, y0: 5.6, top: [[0, eave], [cut, clip], [n - cut, clip], [n, eave]], holes: [...sashes, attic] }, { seed: 3 }); banded(m, e.f, sashes);
  m.box(e.f, cut - 0.1, n - cut + 0.1, 0, 0.1, clip - 0.06, clip + 0.05, LOOK.white, { under: true });
  m.box(e.f, at + 2.35, at + 3.6, -0.75, 0.02, clip, 11.75, STACK, { back: true }); m.box(e.f, at + 2.28, at + 3.67, -0.82, 0.08, 11.75, 12.05, STACK, { back: true, under: true });
  if (fine) for (const [i, u] of [2.65, 3.05, 3.4].entries()) m.mesh.bar(e.f.at(at + u, -0.35, 12.0), e.f.at(at + u, -0.35, 12.4), 0.12, i === 1 ? STACK : paint(0x9a5b45), 9);
  for (const [text, u0, u1, y0, y1, mid, wide] of [['atlantic', 0.55, 4.2, 7.45, 8.15, 2.36, 3.3], ['hotel', 1.12, 3.6, 6.68, 7.37, 2.34, 2.15]]) {
    m.box(e.f, at + u0, at + u1, 0, 0.09, y0, y1, SILVER, { under: true }); m.box(e.f, at + u0 + 0.05, at + u1 - 0.05, 0.09, 0.1, y0 + 0.05, y1 - 0.05, BOARD);
    // white letters with a pale blue-grey shade falling to the right and down, painted as blocks
    for (let d = 6; d >= 0; d--) lettering(m, e.f, text, { mid: at + mid + d * 0.009, o: 0.125 - d * 0.003, y: (y0 + y1) / 2 - 0.2 - d * 0.007, high: 0.43, wide, look: d ? SHADE : LOOK.white });
  }
  if (fine) { m.mesh.bar(e.f.at(at + 5.5, 0.07, 7.6), e.f.at(at + 5.5, 0.07, 9.2), 0.055, BLACK, 6); m.mesh.bar(e.f.at(at + 5.5, 0.07, 7.6), e.f.at(at + 5.25, 0.07, 7.5), 0.055, BLACK, 6); m.mesh.bar(e.f.at(at + 5.25, 0.07, 6.1), e.f.at(at + 5.25, 0.07, 7.5), 0.055, BLACK, 6); }
  const b = side(SOUTH, BACK); m.wall(b.f, { u0: 0, u1: b.long, y0: 5, top: [[0, eave], [b.long * 0.17, clip], [b.long * 0.83, clip], [b.long, eave]], look: paint(0x9a9184, LAYER.rubble) });
  m.box(b.f, 2.95, 4.1, -0.8, 0.05, clip - 0.3, 11.5, DARKSTONE, { back: true }); m.box(b.f, 2.88, 4.17, -0.87, 0.12, 11.5, 11.68, DARKSTONE, { back: true, under: true }); // the great stack at the Inn's end
  pitched(m, [NORTH, SOUTH, BACK, EAST], { eave, ridge: 12.1, clip: [clip, clip], cover: SLATES });
  for (const u of [3.2, 7.4]) m.dormer(s.f, -0.35, { u0: u - 0.4, u1: u + 0.4, y0: 9.05, y1: 9.95, peak: 0.28, into: 2.0, wide: 0.17, style: { split: [], vent: [0.5] }, look: HUNG, cheeks: HUNG, cover: SLATES, foot: 0.3 });

  // the wing before it: a gable with black barge boards, white gutters, small-paned windows in black
  const g = side(GABLE, CORNER), w = side(CORNER, [190.9, -632.4]), low2 = 8.6, top = 11.0, gw = [win(g.long - 1.7, g.long - 1.0, 6.95, 8.0, SMALL), win(1.0, 1.7, 6.95, 8.0, SMALL)], ww = [win(0.95, 1.4, 6.75, 7.9, { split: [0.5], vent: [0.5, 0.5], grid: [1, 4] }), win(2.2, 2.65, 6.75, 7.9, { split: [0.5], vent: [0.5, 0.5], grid: [1, 4] })];
  granite(m, g.f, { u0: 0, u1: g.long, y0: 2.6, top: [[0, low2], [g.long / 2, top], [g.long, low2]], holes: gw }, { seed: 4, high: [0.2, 0.34] }); banded(m, g.f, gw);
  granite(m, w.f, { u0: 0, u1: w.long, y0: 5.6, top: [[0, low2], [w.long, low2]], holes: ww }, { seed: 5, high: [0.2, 0.34] }); banded(m, w.f, ww, 0, 0.07);
  for (const [p, q] of [[0, 1], [g.long, -1]]) m.flat(g.f, [[p - q * 0.2, 0.18, low2 - 0.12], [p - q * 0.2, 0.18, low2 + 0.14], [g.long / 2, 0.18, top + 0.12], [g.long / 2, 0.18, top - 0.16]], [0, 1, 0], BLACK);
  if (fine) for (const u of [0.15, g.long - 0.15]) m.box(g.f, u - 0.28, u + 0.28, 0, 0.12, low2 - 0.3, low2 - 0.05, LOOK.coping, { under: true });
  pitched(m, [CORNER, [190.9, -632.4], [195.4, -633.4], GABLE], { eave: low2, ridge: top, cover: OLD });
  gutter(m, w.f, 0, w.long, 0, low2, LOOK.white); drain(m, w.f, 0.12, 0, 6.0, low2 - 0.2);
  const door = g.long - 1.75; m.box(g.f, door - 0.55, door + 0.55, 0, 0.04, 3.2, 5.4, BLACK); m.box(g.f, door - 0.62, door + 0.62, 0, 0.09, 5.4, 5.55, SILVER, { under: true });
  if (fine) {
    m.mesh.bar(g.f.at(0.4, 0.06, 5.85), g.f.at(g.long, 0.06, 5.8), 0.05, BLACK, 6); m.mesh.bar(g.f.at(g.long - 0.3, 0.06, 3.35), g.f.at(g.long - 0.3, 0.06, 5.8), 0.05, BLACK, 6);
    m.box(g.f, door - 0.02, door + 0.02, 0.04, 0.05, 3.25, 5.35, IRON); for (const [u, y] of [[-0.35, 4.55], [0.3, 5.0], [0.28, 3.95], [0.28, 3.65]]) m.box(g.f, door + u - 0.1, door + u + 0.1, 0.04, 0.055, y, y + 0.22, LOOK.white);
  }

  // the bar in the corner between them: a flat roof with a black fascia, three broad windows, a course of stone under the sills
  const f = side(CORNER, BAR), r = side(BAR, NORTH), front = [win(0.12, 1.62, 4.45, 5.5, THREE), win(2.08, 3.68, 4.4, 5.45, THREE), win(4.05, 5.08, 4.35, 5.4, SASH)], end = [win(0.45, 1.35, 4.35, 5.4, SASH)], roof = 6.05;
  for (const [v, holes] of [[f, front], [r, end]]) {
    granite(m, v.f, { u0: 0, u1: v.long, y0: 2.9, top: [[0, 5.75], [v.long, 5.75]], holes }, { seed: 6 }); banded(m, v.f, holes, 0, 0.09);
    m.box(v.f, 0, v.long + 0.04, 0, 0.05, 4.05, 4.2, COURSE, { under: true }); 
    m.box(v.f, -0.1, v.long + 0.16, -0.2, 0.1, 5.72, roof - 0.04, BLACK, { under: true }); m.box(v.f, -0.1, v.long + 0.2, -0.2, 0.2, roof - 0.04, roof + 0.04, LEAD, { under: true });
  }
  m.flat(new Frame(0, 0, 1, 0), [CORNER, BAR, NORTH, [189.8, -633.2]].map(([x, z]) => [x, z, roof]), [0, 0, 1], LEAD);
  if (!fine) return;
  for (const u of [1.62, 2.86]) { // two table tops with blue slats, stood on edge against the wall
    const q = (du, k, y) => [u + du, 0.42 - 0.34 * k, y]; const bar = (a, b, look, t) => m.mesh.bar(f.f.at(...a), f.f.at(...b), t, look, 4), h = 1.02, y0 = 3.42;
    m.flat(f.f, [q(-0.5, 0, y0), q(0.5, 0, y0), q(0.5, 1, y0 + h), q(-0.5, 1, y0 + h)], [0, 1, 0.3], PANEL);
    for (const d of [-0.54, 0.54]) bar(q(d, 0, y0 - 0.02), q(d, 1, y0 + h + 0.02), WOOD, 0.055); for (const k of [0, 0.52, 1]) bar(q(-0.54, k, y0 + h * k), q(0.54, k, y0 + h * k), WOOD, 0.05);
    for (let d = -0.4; d < 0.45; d += 0.16) bar(q(d, 0, y0 + 0.02), q(d, 1, y0 + h), paint(0x1f4d7a), 0.008);
  }
}

function inn(m) {
  const a = [188.25, -621.0], z = [193.85, -611.0], { f, long } = side(a, z), eave = 8.15, ridge = 9.95, up = [win(2.75, 3.5, 6.95, 7.95), win(5.75, 6.7, 6.95, 7.85), win(9.0, 10.1, 7.0, 7.98)], low = [win(3.0, 3.8, 4.4, 5.5), win(9.3, 10.35, 4.4, 5.55)];
  granite(m, f, { u0: 0, u1: long, y0: 3, top: [[0, eave], [long, eave]], holes: [...up, ...low] }, { tones: INNS, seed: 8, high: [0.24, 0.38], long: [0.28, 0.75], low: 3.8 }); banded(m, f, [...up, ...low], 0, 0.1);
  m.roof(f, { u0: 0, u1: long, mid: -2.7, ridge, front: [0, eave], back: [-4.2, 8.95], cover: BROWN, tiles: null });
  for (const u of [0.12, long - 0.1]) drain(m, f, u, 0, 3.3, eave - 0.25, BLACK);
  m.box(f, 6.0, 7.0, -0.02, 0.05, 3.2, 5.7, BLACK); m.box(f, 5.9, 6.0, 0, 0.1, 3.2, 5.75, BLACK); m.box(f, 7.0, 7.1, 0, 0.1, 3.2, 5.75, BLACK);
  m.box(f, 3.6, 8.85, 0, 0.1, 5.82, 6.65, SILVER, { under: true }); m.box(f, 3.66, 8.79, 0.1, 0.11, 5.88, 6.59, BOARD); lettering(m, f, 'atlantic inn', { mid: 6.23, o: 0.12, y: 6.03, high: 0.42, wide: 4.35, look: SILVER });
  hung(m, f, 3.3, 0.25, 1.3, 7.0, 7.95, [[0.3, paint(0x8a2a16)], [0.12, paint(0x3a1410)], [0.3, paint(0xe08a24)], [0.28, paint(0xb8401c)]]);
  trough(m, f, 2.7, 3.55, 6.72); trough(m, f, 5.7, 6.75, 6.75, 'gazania'); trough(m, f, 9.0, 10.15, 6.78); trough(m, f, 2.9, 3.85, 4.2); trough(m, f, 9.25, 10.4, 4.2, 'gazania');
  basket(m, f, 0.95, 6.15); basket(m, f, 10.9, 6.2);
  if (m.level > 1) { m.box(f, 4.35, 4.75, 0, 0.14, 4.3, 4.65, IRON, { under: true }); m.box(f, 11.25, 11.6, 0.2, 0.22, 6.5, 6.7, paint(0xe0a51e), { under: true, back: true }); }
}

// Kerbs of long granite blocks with the pavement behind them, and the yellow lines. Lines run with the pavement on their right hand.
function street(m) {
  const flat = new Frame(0, 0, 1, 0), run = (line, out, inn, y0, y1, look) => line.slice(1).forEach((q, i) => {
    const p = line[i], n = (k) => { const a = line[Math.max(0, k - 1)], b = line[Math.min(line.length - 1, k + 1)], L = Math.hypot(b[0] - a[0], b[1] - a[1]); return [-(b[1] - a[1]) / L, (b[0] - a[0]) / L]; }, [g, h] = [n(i), n(i + 1)], tone = typeof look === 'function' ? look(i) : look;
    const at = (v, d, o, y) => [v[0] + d[0] * o, v[1] + d[1] * o, v[2] + y];
    m.flat(flat, [at(p, g, out, y1), at(q, h, out, y1), at(q, h, inn, y1), at(p, g, inn, y1)], [0, 0, 1], tone);
    if (y0 < y1 - 0.02) m.flat(flat, [at(p, g, out, y0), at(q, h, out, y0), at(q, h, out, y1), at(p, g, out, y1)], [-g[0], -g[1], 0], tone);
  });
  const L = (name) => gardens[`hughstreet ${name}`];
  for (const [name, wide, look] of [['kerb east', 0.16, PAVING], ['kerb west', 1.25, TAR]]) {
    run(L(name), 0, 0.17, -0.3, 0.1, (i) => KERB[(i * 7) % 4]);
    if (name === 'kerb west') run(L(name), 0.17, wide, 0.09, 0.09, look);
  }
  const k = L('kerb east'), w = L('wall east'); // the same number of posts each, so the pavement fills what lies between
  for (let i = 1; i < k.length; i++) m.flat(flat, [k[i - 1], k[i], w[i], w[i - 1]].map((p, j) => [p[0], p[1], (j < 2 ? p[2] : k[j === 2 ? i : i - 1][2]) + 0.095]), [0, 0, 1], PAVING);
  if (m.level > 1) for (const name of ['yellow east', 'yellow west']) run(L(name), -0.035, 0.035, 0.06, 0.06, YELLOW);
  const posts = L('garden wall').map(([x, z, y], i, all) => [x, z, y + 1.12 - 0.12 * (i / all.length), y - 0.3]);
  stoneWall(m.mesh, posts, { wide: 0.4, high: [0.2, 0.34], long: [0.3, 0.75], both: true, lean: 0.02, seed: 12, swell: 0.035, weed: -9 }, m.level);
  stoneWall(m.mesh, L('low wall').map(([x, z, y]) => [x, z, y + 0.42, y - 0.3]), { wide: 0.4, high: [0.2, 0.38], long: [0.3, 0.7], both: true, seed: 14, weed: -9 }, m.level);
  plant(m.mesh, m.level > 1 ? gardens.hughstreet : gardens.hughstreet.filter(([kind], i) => kind === 'palm' || kind === 'cordyline' || i % 3 === 0), m.level); // further off a third of the bed is enough
}

// The cafe across the road: white, its windows and boards picked out in a pale blue, small-paned bow windows either side of the doors.
function kavorna(m) {
  const { f, long } = side([198, -595], [183.9, -598.9]), dark = paint(0x26282b);
  m.box(f, 0, long, 0, 0.03, 2.9, 3.4, dark);
  const up = [[3.05, 3.95], [6.75, 7.6], [9.45, 10.35]], bows = [[1.4, 2.85], [7.0, 8.5]];
  for (const [a, b] of up) { m.window(f, 0.03, { u0: a, u1: b, y0: 6.1, y1: 7.1, style: 'tall' }); for (const [u0, u1, y0, y1] of [[a - 0.12, a, 6, 7.1], [b, b + 0.12, 6, 7.1], [a - 0.15, b + 0.15, 5.98, 6.1]]) m.box(f, u0, u1, 0, 0.09, y0, y1, BLUE, { under: true }); }
  for (const [a, b] of bows) { m.box(f, a - 0.05, b + 0.05, 0, 0.32, 3.55, 3.75, LOOK.white, { under: true }); m.box(f, a, b, 0, 0.27, 3.75, 5.0, LOOK.white); m.window(f, 0.28, { u0: a + 0.04, u1: b - 0.04, y0: 3.75, y1: 5.0, style: { split: [], vent: [0.5], grid: [6, 4] } }); m.box(f, a - 0.12, b + 0.12, 0, 0.42, 5.0, 5.16, BLUE, { under: true }); }
  for (const [a, b, y0, y1, look] of [[5.45, 6.4, 3.3, 5.05, paint(0x8d9aa0)], [9.7, 10.55, 3.2, 4.85, dark]]) m.box(f, a, b, 0, 0.03, y0, y1, look);
  for (const [a, b, y0, y1, look] of [[4.15, 5.0, 3.95, 5.1, paint(0x2f4d68)], [8.8, 9.35, 3.95, 4.8, dark], [10.75, 11.3, 3.8, 4.8, dark]]) { m.box(f, a, b, 0, 0.03, y0, y1, LOOK.white); m.box(f, a + 0.06, b - 0.06, 0.03, 0.04, y0 + 0.06, y1 - 0.06, look); }
  for (const [text, a, b, y0, y1] of [['', 1.5, 2.8, 5.45, 5.85], ['kavorna', 4.95, 7.2, 5.15, 5.75], ['', 8.9, 11.35, 5.2, 5.65]]) { m.box(f, a, b, 0, 0.05, y0, y1, paint(0xe3e2dc), { under: true }); if (text) lettering(m, f, text, { mid: (a + b) / 2, o: 0.06, y: 5.3, high: 0.3, wide: 1.95, look: paint(0x75808c) }); }
  hung(m, f, 11.5, 0.1, 0.95, 6.35, 7.35, [[0.35, paint(0x9cc48a)], [0.65, paint(0x2f6fb4)]]); drain(m, f, 0.25, 0, 3.4, 7.1, BLACK);
}

// Barge boards crossed near the top of the post office's two gables.
function office(m) {
  const { f } = side([206.2, -586.8], [198, -595]), GREY = paint(0x6d7276, LAYER.boards);
  for (const [mid, half, eave, top] of [[2.6, 3.7, 8.9, 12.45], [9.35, 2.45, 8.85, 10.85]]) for (const s of [1, -1]) {
    const y = (u) => top - ((top - eave) * Math.abs(u)) / half, a = s * (half + 0.15);
    m.flat(f, [[mid, 0.32, top + 0.1], [mid, 0.32, top - 0.25], [mid + a, 0.32, y(a) - 0.25], [mid + a, 0.32, y(a) + 0.1]], [0, 1, 0], GREY);
    m.flat(f, [[mid - s * half * 0.28, 0.3, y(half * 0.28)], [mid - s * half * 0.28, 0.3, y(half * 0.28) - 0.2], [mid + s * half * 0.8, 0.3, y(half * 0.8) - 0.75], [mid + s * half * 0.8, 0.3, y(half * 0.8) - 0.5]], [0, 1, 0], GREY);
  }
}

// The broad white stack on the end of the house at the bend, and a slighter one behind it.
function stacks(m) {
  const { f } = side([183.8, -609.5], [176.9, -609.4]), L = WALLS.white;
  for (const [u, o, w, top] of [[3.2, -0.42, 1.45, 14.35], [3.7, -12, 0.9, 14.1]]) { m.box(f, u - w / 2, u + w / 2, o - 0.4, o + 0.42, 10.5, top, L, { back: true }); m.box(f, u - w / 2 - 0.07, u + w / 2 + 0.07, o - 0.47, o + 0.49, top, top + 0.16, L, { back: true, under: true }); m.chimney(f, { u, o, y0: top, y1: top + 0.1, l: 0.3, w: 0.3, look: DARKSTONE, pots: 1 }); }
}

export const HUGH_STREET = {
  2326999222: {
    edit(b) { // two of its four ranges are made below
      const own = { ...b, outline: [[192.2, -628.2], [192.8, -628.5], [195.3, -622.2], [201.1, -624.6], [198.3, -631.5], [202.5, -633.9], [196.9, -643.3], [191.7, -640.3]], faces: '', dormers: [], blocks: [b.blocks[1], b.blocks[3]] };
      return { ...own, stacks: [], blocks: own.blocks.map((k) => ({ ...k, cover: OLD })), trim: { board: LOOK.black, gutter: LOOK.white, tiles: LOOK.lichen },
        fronts: put(own, [[201.3, -636.1, 7, 1.0, 1.1, 1], [199.5, -639, 7, 0.5, 0.8, 1], [198.6, -640.5, 7, 0.6, 1.0, 1], [195.9, -642.7, 6.1, 0.8, 2.0, 1], [194.6, -641.9, 7.1, 0.7, 1.2, 1], [194.6, -641.9, 9.2, 0.6, 0.8, 1]]) };
    },
    add(m) { hotel(m); inn(m); street(m); },
  },
  233006491: { edit: (b) => ({ ...b, open: 0 }), add: kavorna },
  992434183: { add: office },
  232709144: { edit: (b) => ({ ...b, stacks: [] }), add: stacks },
};

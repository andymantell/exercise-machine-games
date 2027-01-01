// The Wrasse, Hugh Town, at the corner by Porthcressa Beach: ochre below, white above, its top storey slate-hung with two flat-lidded dormers (OpenStreetMap 233006947); and the white flat-roofed
// house beside it with a slated porch and a white yard wall along the pavement (992434009).
// P1428 looks up at The Wrasse from the street, P1072 along both from the west, P1121 and P22 from further off; the four cameras and the house solved together with the survey's roof, within about 2 pixels.
// The back is only in the air photographs P24 and P1403: walls, dormer and flat-roofed part are read there. Left out: a brown timber stair in the back's inner corner, too small to read; the overhead wires.
// Not seen, so judged: ground floor openings at the back, the white house's back, its porch door, the rooms.
// The Wrasse: u runs along its front from west to east, o out to the street. The white house: u from its west end. Heights are above mean sea level.
import { block, chance, chimney, gutter, ridge, slateEdge } from '../kit.js';
import { plant } from '../garden.js';
import { Frame, lin } from '../parts.js';
import OWN from './own.gen.js';
import { gloss, of } from '../kit/basics.js';
import { hungSlates as slates, plainAfar as plain } from '../kit/walls.js';

const UPVC = gloss(0xf0f1f1), GREY = gloss(0x8f9395, 'grey'), DARK = gloss(0x1d1e21, 'black'), OCHRE = of('render', 0xc4871c), WHITE = of('render', 0xeeeeea), SLATE = of('slate', 0x54565b), HUNG = of('slate', 0x74787e), SILL = of('concrete', 0x3f4246), LID = of('concrete', 0x5a5c5e), FELT = of('concrete', 0x77797a), STONE = of('rubble', 0x8f8674);
const TONES = [[0x6f747a, 34], [0x787d83, 26], [0x676b72, 22], [0x80848a, 12], [0x74736f, 6]].map(([c, n]) => [lin(c), n / 100]);
const light = (u0, u1, y0, y1, style, more) => ({ u0, u1, y0, y1, style, make: 'casement', paint: UPVC, frame: 0.07, deep: 0.08, ajar: false, sill: false, ...more });
const three = { split: [0.345, 0.655], vent: [0, 0.7, 0] }, pair = { split: [0.5] }, lone = { split: [] };
const sills = (m, f, o, list, look = SILL, h = 0.05) => { if (m.level > 0.5) for (const w of list) m.box(f, w.u0 - 0.04, w.u1 + 0.04, o - 0.06, o + 0.045, w.y0 - h, w.y0 + 0.004, look, { under: true }); };

const F = new Frame(241.86, -490.21, 1, 0.0067), L = 9.76, O = 1.27, MID = -2.38, TOP = 12.48, LINE = 9.17, FOOT = 3.2, FALL = 0.46, DOWN = 0.53, EDGE = O + 0.07, EAVE = TOP - FALL * (EDGE - MID);
const EAST = -4.6, WEST = -5.5, PART = 4.5, behind = (o) => TOP - DOWN * (MID - o); // the back wall stands further out in the west part

function wrasse(mesh, level, b, Maker) {
  const m = new Maker(mesh, level), f = F, some = m.level > 0.5, fine = m.level > 1, near = m.level > 2, box = (a, c, p, q, y, z, look, more) => m.box(f, a, c, p, q, y, z, look, { under: true, ...more });
  const E = f.across(L, 0, 1), W = f.across(0, 0, -1), B = f.back(0, 0), T = 0.04;
  // the front's ochre walls
  const front = [light(7.13, 9.15, 7.78, 8.87, three), light(4.57, 5.06, 8.08, 8.87, { split: [], vent: [0.62] }), light(1.0, 2.6, 7.78, 8.87, three), light(1.0, 2.55, 5.25, 6.6, three, { ajar: 1 }), light(4.9, 5.35, 5.6, 6.55, lone)];
  plain(m, f, { u0: 0, u1: L, o: O, y0: FOOT, top: [[0, LINE], [L, LINE]], look: OCHRE, holes: front }); sills(m, f, O, front);
  if (some) for (const [g, p, q, o] of [[f, -0.03, L + 0.03, O], [E, -O - 0.03, -EAST, 0]]) m.box(g, p, q, o - 0.05, o + 0.035, FOOT, 4.86, STONE); // the stone it stands on
  // the top storey's slates, a hand proud of them
  const D = [[1.05, 3.15, 1.25, 2.95], [7.05, 9.3, 7.3, 9.2]], S = 9.15, P = O + 0.02, glass = D.map((d) => light(d[2], d[3], 10.25, 11.2, { split: [0.42] }, { deep: 0.02, frame: 0.08 })), face = { u0: 0, u1: L, y0: S, y1: EAVE - 0.12, seed: 23, size: [0.3, 0.14], uneven: 0.1, tones: TONES, hung: HUNG, lip: P + 0.06 };
  slates(m, f, { ...face, holes: glass.map((g, i) => ({ u0: D[i][0], u1: D[i][1], y0: 10.17, y1: EAVE - 0.12, style: null, sill: false, deep: 0.02 })) });
  m.flat(f, [[0, O, S], [L, O, S], [L, P + 0.075, S], [0, P + 0.075, S]], [0, 0, -1], DARK); for (const [u, s] of [[0, -1], [L, 1]]) m.flat(f, [[u, O - 0.05, S], [u, P + 0.075, S], [u, P + 0.075, EAVE], [u, O - 0.05, EAVE]], [s, 0, 0], WHITE);
  // the two dormers: a wide window between white posts under a thin flat lid that runs back into the roof
  D.forEach(([a, c], i) => {
    const w = glass[i], lid = 11.4, back = MID + (TOP - lid) / FALL - 0.35, o = P + 0.08;
    m.wall(f, { u0: a, u1: c, o, y0: 10.15, top: [[a, lid], [c, lid]], look: UPVC, holes: m.level >= 1 ? [w] : [] }); if (m.level < 1) m.window(f, o + 0.02, w);
    for (const [u, s] of [[a, -1], [c, 1]]) m.flat(f, [[u, back, lid], [u, o, lid], [u, o, 10.15], [u, back, 10.15]], [s, 0, 0], HUNG); box(a - 0.1, c + 0.1, back - 0.2, o + 0.13, lid, lid + 0.07, GREY); m.flat(f, [[a - 0.1, back - 0.2, lid + 0.075], [c + 0.1, back - 0.2, lid + 0.075], [c + 0.1, o + 0.13, lid + 0.075], [a - 0.1, o + 0.13, lid + 0.075]], [0, 0, 1], LID);
    if (fine) box(a - 0.02, c + 0.02, o - 0.05, o + 0.06, 10.13, 10.19, UPVC);
  });
  // the roof: broken by the dormers in front, and longer at the back in its west part
  const hi = (o) => EAVE + (EDGE - o) * FALL + T, slope = { ...SLATE, whole: true }, cuts = [-0.1, D[0][0], D[0][1], D[1][0], D[1][1], L + 0.1];
  for (let i = 1; i < cuts.length; i++) { const o = i % 2 ? EDGE : 0, [p, q] = [cuts[i - 1], cuts[i]]; m.flat(f, [[p, o, hi(o)], [q, o, hi(o)], [q, MID, TOP + T], [p, MID, TOP + T]], [0, FALL, 1], slope); if (o) { if (near) { slateEdge(m, f, p, q, o, hi(o), FALL, SLATE); gutter(m, f, p, q, o + 0.02, EAVE, UPVC); } else if (some) box(p, q, o, o + 0.11, EAVE - 0.08, EAVE, UPVC); m.flat(f, [[p, O, EAVE - 0.13], [q, O, EAVE - 0.13], [q, EDGE + 0.02, EAVE - 0.13], [p, EDGE + 0.02, EAVE - 0.13]], [0, 0, -1], UPVC); m.flat(f, [[p, EDGE + 0.02, EAVE - 0.13], [q, EDGE + 0.02, EAVE - 0.13], [q, EDGE + 0.02, EAVE + T], [p, EDGE + 0.02, EAVE + T]], [0, 1, 0], UPVC); } }
  for (const [p, q, o] of [[-0.1, PART, WEST - 0.1], [PART, L + 0.1, EAST - 0.1]]) { const y = behind(o); m.flat(f, [[p, o, y + T], [q, o, y + T], [q, MID, TOP + T], [p, MID, TOP + T]], [0, -DOWN, 1], slope); m.flat(f, [[p, o, y - 0.14], [q, o, y - 0.14], [q, o, y + T], [p, o, y + T]], [0, -1, 0], UPVC); m.flat(f, [[p, o, y - 0.14], [q, o, y - 0.14], [q, o + 0.12, y - 0.14], [p, o + 0.12, y - 0.14]], [0, 0, -1], UPVC); if (near) gutter(m, B, -q, -p, -o, y, UPVC); }
  if (fine) ridge(m, f, -0.1, L + 0.1, MID, TOP + 0.1, FALL, SLATE);
  // gable boards under a black edge of slates
  for (const [u, s, e] of [[L + 0.1, 1, EAST - 0.1], [-0.1, -1, WEST - 0.1]]) for (const [o, y] of [[EDGE, EAVE], [e, behind(e)]]) { m.flat(f, [[u, o, y - 0.13], [u, o, y + T], [u, MID, TOP + T], [u, MID, TOP - 0.13]], [s, 0, 0], UPVC); m.flat(f, [[u, o, y - 0.13], [u - s * 0.12, o, y - 0.13], [u - s * 0.12, MID, TOP - 0.13], [u, MID, TOP - 0.13]], [0, 0, -1], UPVC); if (fine) m.mesh.bar(f.at(u, o, y + T), f.at(u, MID, TOP + T), 0.02, DARK, 5); }

  // the ends: white over ochre. `across` runs u inward at the east end and outward at the west
  const shape = (s, back) => [[-O * s, EAVE - 0.02], [-MID * s, TOP - 0.03], [-back * s, behind(back) - 0.03]].sort((p, q) => p[0] - q[0]);
  const top = light(0.3, 2.3, 10.27, 11.1, pair, { deep: 0.06 }), first = light(0.45, 2.6, 7.78, 8.8, three), ground = light(-0.35, 1.1, 5.7, 6.28, lone, { deep: 0.2 });
  plain(m, E, { u0: -O, u1: -EAST, y0: FOOT, top: [[-O, LINE], [-EAST, LINE]], look: OCHRE, holes: [first, ground] }); plain(m, E, { u0: -O, u1: -EAST, o: 0.012, y0: LINE, top: shape(1, EAST), look: WHITE, holes: [top] }); sills(m, E, 0, [first]); sills(m, E, 0, [ground], DARK, 0.11); if (some) m.box(E, top.u0 - 0.03, top.u1 + 0.03, 0, 0.06, top.y0 - 0.04, top.y0, UPVC, { under: true });
  if (some) m.box(E, -O, -EAST, 0, 0.03, LINE - 0.01, 9.33, UPVC, { under: true });
  const low = light(-4.4, -3.5, 5.5, 6.5, pair); plain(m, W, { u0: WEST, u1: O, y0: FOOT, top: [[WEST, LINE], [O, LINE]], look: OCHRE, holes: [low] }); m.wall(W, { u0: WEST, u1: O, o: 0.012, y0: LINE, top: shape(-1, WEST), look: WHITE }); sills(m, W, 0, [low]);
  // the back: the east part's own wall, and in the west a two-storey part with a flat roof and a white box dormer over it
  const small = light(-9.1, -8.0, 10.4, 11.2, pair), kitchen = light(-8.6, -7.2, 5.4, 6.5, pair), stairs = light(-6.6, -6.0, 7.8, 8.8, lone);
  plain(m, B, { u0: -L, u1: -PART, o: -EAST, y0: FOOT, top: [[-L, LINE], [-PART, LINE]], look: OCHRE, holes: [kitchen, stairs] }); plain(m, B, { u0: -L, u1: -PART, o: -EAST, y0: LINE, top: [[-L, behind(EAST)], [-PART, behind(EAST)]], look: WHITE, holes: [small] }); sills(m, B, -EAST, [kitchen, stairs, small]);
  m.wall(B, { u0: -PART, u1: 0, o: -WEST, y0: LINE, top: [[-PART, behind(WEST)], [0, behind(WEST)]], look: WHITE }); { const g = f.across(PART, 0, 1); m.wall(g, { u0: -EAST, u1: -WEST, y0: FOOT, top: [[-EAST, behind(EAST)], [-WEST, behind(WEST)]], look: WHITE }); }
  const [w0, w1, far, short, roof] = [0.3, 4.6, -9.6, -8.0, 9.2], a = f.at(w0, far, 0), c = f.at(w1, short, 0), N = new Frame(c[0], c[2], a[0] - c[0], a[2] - c[2]), wide = Math.hypot(w1 - w0, far - short), rear = [light(0.7, 1.9, 7.6, 8.7, pair), light(2.6, 3.8, 7.6, 8.7, pair), light(0.7, 1.9, 5.3, 6.4, pair)];
  plain(m, N, { u0: 0, u1: wide, y0: FOOT, top: [[0, roof], [wide, roof]], look: OCHRE, holes: rear }); sills(m, N, 0, rear); m.wall(f.across(w1, 0, 1), { u0: -EAST, u1: -short, y0: FOOT, top: [[-EAST, roof], [-short, roof]], look: OCHRE }); m.wall(f.across(w0, 0, -1), { u0: far, u1: WEST, y0: FOOT, top: [[far, roof], [WEST, roof]], look: OCHRE });
  m.flat(f, [[w0, WEST, roof], [w1, WEST, roof], [w1, short, roof], [w0, far, roof]], [0, 0, 1], FELT); for (const [g, p, q] of [[N, 0, wide], [f.across(w1, 0, 1), -WEST, -short], [f.across(w0, 0, -1), far, WEST]]) m.box(g, p, q, -0.12, 0.03, roof - 0.06, roof + 0.3, UPVC, { under: true, back: true });
  { const tall = [light(-3.7, -2.95, 9.6, 11.1, lone), light(-2.55, -1.8, 9.6, 11.1, lone)], o = 5.62, lid = 11.35; plain(m, B, { u0: -3.95, u1: -1.55, o, y0: roof, top: [[-3.95, lid], [-1.55, lid]], look: UPVC, holes: tall }); for (const [u, s] of [[1.55, -1], [3.95, 1]]) m.flat(f, [[u, -o, roof], [u, -o, lid], [u, -4.2, lid], [u, -4.2, roof]], [s, 0, 0], UPVC); box(1.45, 4.05, -o - 0.1, -4.2, lid, lid + 0.09, LID, { back: true }); }

  // pipes: from the gutter's middle aslant to a hopper at the east corner, another at the west; grille, meter box, dishes, a cable along the walls
  if (!fine) return; const N2 = near ? 10 : 6, bar = (p, q, r = 0.034, look = UPVC) => m.mesh.bar(f.at(...p), f.at(...q), r, look, N2), s = P + 0.12, z = O + 0.05;
  bar([6.7, EDGE + 0.07, EAVE - 0.05], [6.7, s, EAVE - 0.2]); bar([6.7, s, EAVE - 0.18], [6.7, s, 10.0]); bar([6.7, s, 10.02], [9.38, s, 9.52]); bar([9.55, EDGE + 0.07, EAVE - 0.05], [9.62, s, EAVE - 0.3]); bar([9.62, s, EAVE - 0.28], [9.5, s, 9.5]); box(9.36, 9.58, P + 0.05, P + 0.2, 9.3, 9.5, UPVC); bar([9.5, s, 9.32], [9.5, z, 9.0]); bar([9.5, z, 9.02], [9.5, z, 4.6]);
  bar([0.12, EDGE + 0.07, EAVE - 0.05], [0.12, s, EAVE - 0.25]); bar([0.12, s, EAVE - 0.23], [0.12, s, 9.2]); bar([0.12, s, 9.22], [0.12, z, 8.95]); bar([0.12, z, 8.97], [0.12, z, 4.6]);
  box(5.7, 6.0, O, O + 0.02, 6.7, 6.87, UPVC); if (near) for (let i = 1; i < 6; i++) box(5.71, 5.99, O + 0.02, O + 0.027, 6.7 + i * 0.028 - 0.006, 6.7 + i * 0.028 + 0.006, GREY); box(6.05, 6.4, O, O + 0.13, 6.2, 6.42, UPVC); box(6.32, 6.4, O, O + 0.03, 9.0, 9.1, GREY);
  bar([0.2, O + 0.02, 7.43], [L + 0.02, O + 0.02, 7.43], 0.011); bar([L + 0.02, O + 0.02, 7.43], [L + 0.02, EAST, 7.43], 0.011);
  const dish = (u, o, y, du, dz) => { const k = Math.hypot(du, dz, 0.45), d = [du / k, dz / k, 0.45 / k], e = [-d[1], d[0], 0], l = Math.hypot(...e), e1 = e.map((v) => v / l), e2 = [d[1] * e1[2] - d[2] * e1[1], d[2] * e1[0] - d[0] * e1[2], d[0] * e1[1] - d[1] * e1[0]], n = near ? 16 : 8, at = (t, r, g) => [0, 1, 2].map((i) => [u, o, y][i] + r * (Math.cos(t) * e1[i] + Math.sin(t) * e2[i]) + d[i] * g), ring = (r, g) => Array.from({ length: n }, (_, i) => at((i / n) * 6.2832, r, g)); const p = ring(0.3, 0.06), q = ring(0.17, 0.015); for (let i = 0; i < n; i++) { const j = (i + 1) % n; for (const v of [1, -1]) m.flat(f, [p[i], p[j], q[j], q[i]], d.map((k2) => k2 * v), DARK); } for (const v of [1, -1]) m.flat(f, q, d.map((k2) => k2 * v), DARK); bar(at(-1.57, 0.28, 0.05), at(-1.57, 0.12, 0.42), 0.011, GREY); bar(at(0, 0.0, 0), at(0, 0, -0.3), 0.02, GREY); };
  dish(L + 0.42, EAST - 0.02, 9.05, 0.5, 0.75); dish(-0.32, O + 0.1, 9.2, -0.1, 1);
}

// The white house. Its flat roof stands behind a deep white fascia.
const H = new Frame(229.3, -489.38, 1, 0), LONG = 9.0, DEEP = -11.62, FLAT = 9.25;
function neighbour(mesh, level, b, Maker) {
  const m = new Maker(mesh, level), f = H, some = m.level > 0.5, fine = m.level > 1, near = m.level > 2, box = (a, c, p, q, y, z, look, more) => m.box(f, a, c, p, q, y, z, look, { under: true, ...more }), E = f.across(LONG, 0, 1), W = f.across(0, 0, -1), B = f.back(0, 0);
  const up = [light(1.6, 2.0, 7.5, 8.5, { split: [], vent: [0.66] }), light(4.2, 5.8, 7.35, 8.45, three)], low = [light(4.6, 6.0, 5.2, 6.4, pair)]; plain(m, f, { u0: 0, u1: LONG, y0: FOOT, top: [[0, FLAT], [LONG, FLAT]], look: WHITE, holes: [...up, ...low] }); sills(m, f, 0, [...up, ...low]);
  m.wall(E, { u0: 0, u1: -DEEP, y0: FOOT, top: [[0, FLAT], [-DEEP, FLAT]], look: WHITE }); m.wall(W, { u0: DEEP, u1: 0, y0: FOOT, top: [[DEEP, FLAT], [0, FLAT]], look: WHITE });
  const rear = [light(-7.4, -6.0, 7.35, 8.45, pair), light(-3.2, -1.8, 7.35, 8.45, pair), light(-7.4, -6.0, 5.0, 6.1, pair)]; plain(m, B, { u0: -LONG, u1: 0, o: -DEEP, y0: FOOT, top: [[-LONG, FLAT], [0, FLAT]], look: WHITE, holes: rear }); sills(m, B, -DEEP, rear);
  for (const [g, p, q, o] of [[f, -0.12, LONG + 0.12, 0], [B, -LONG - 0.12, 0.12, -DEEP]]) { m.box(g, p, q, o - 0.05, o + 0.12, 8.87, FLAT, UPVC, { under: true }); if (some) m.box(g, p - 0.01, q + 0.01, o - 0.05, o + 0.14, FLAT - 0.04, FLAT + 0.03, GREY, { under: true }); } for (const [g, p, q] of [[E, 0, -DEEP], [W, DEEP, 0]]) m.box(g, p, q, -0.05, 0.12, 8.87, FLAT + 0.02, UPVC, { under: true });
  m.flat(f, [[-0.1, DEEP - 0.1, FLAT + 0.022], [LONG + 0.1, DEEP - 0.1, FLAT + 0.022], [LONG + 0.1, 0.1, FLAT + 0.022], [-0.1, 0.1, FLAT + 0.022]], [0, 0, 1], FELT);
  // the slated lean-to porch
  const [p0, p1, out, y0, y1] = [-0.3, 3.1, 1.5, 7.05, 6.55], face = { u0: p0 + 0.1, u1: p1 - 0.1, o: out - 0.15, y0: FOOT, top: [[p0 + 0.1, y1 + 0.02], [p1 - 0.1, y1 + 0.02]], look: WHITE }; plain(m, f, { ...face, holes: [{ u0: 1.9, u1: 2.75, y0: 4.45, y1: 6.4, style: 'door', leaf: 'half', paint: UPVC, sill: false, deep: 0.08 }, light(0.4, 1.2, 5.4, 6.2, lone)] });
  const fall = (y0 - y1) / out; for (const [u, way] of [[p0 + 0.1, -1], [p1 - 0.1, 1]]) m.wall(f.across(u, 0, way), { u0: way > 0 ? 0.15 - out : 0, u1: way > 0 ? 0 : out - 0.15, y0: FOOT, top: way > 0 ? [[0.15 - out, y1 + 0.05], [0, y0]] : [[0, y0], [out - 0.15, y1 + 0.05]], look: WHITE });
  m.flat(f, [[p0, out, y1 + 0.05], [p1, out, y1 + 0.05], [p1, 0, y0 + 0.05], [p0, 0, y0 + 0.05]], [0, fall, 1], { ...SLATE, whole: true }); m.flat(f, [[p0, out, y1 - 0.06], [p1, out, y1 - 0.06], [p1, out, y1 + 0.05], [p0, out, y1 + 0.05]], [0, 1, 0], UPVC); for (const [u, s] of [[p0, -1], [p1, 1]]) m.flat(f, [[u, out, y1 - 0.06], [u, out, y1 + 0.05], [u, 0, y0 + 0.05], [u, 0, y0 - 0.06]], [s, 0, 0], UPVC); if (near) { slateEdge(m, f, p0, p1, out, y1 + 0.05, fall, SLATE); gutter(m, f, p0, p1, out, y1 + 0.02, UPVC); }
  chimney(m, f, { u: 4.3, o: -3.2, y0: FLAT - 0.05, y1: 10.45, l: 0.6, w: 0.95, look: of('render', 0xd8d4c6), cope: of('concrete', 0xb9b5a8), pots: 1, pot: 'short', clay: of('concrete', 0xc9c2ae), drip: false }); // P1072 shows it over the roof
  if (fine) { m.pipe(f, 0.12, 0, 4.4, 8.85, UPVC); m.pipe(f, LONG - 0.1, 0, 4.4, 8.85, UPVC); }
  yard(m);
}

// The yard's white wall along the pavement (its line from P1072's solved camera and the survey, 2027-01-01): a pier by the neighbour's gate with a name plate, then down, and up again to the east: [x, z, the pavement at its foot, its top]. Two stripes are painted up it near the east end.
const WALL = [[219.93, -483.08, 4.66, 5.7], [220.84, -483.25, 4.65, 5.71], [220.84, -483.25, 4.65, 5.47], [221.65, -483.37, 4.6, 5.43], [224.26, -484.31, 4.41, 5.26], [226.4, -484.85, 4.38, 5.27], [227.2, -485.02, 4.38, 5.34], [227.2, -485.02, 4.38, 5.25], [229.0, -485.3, 4.4, 5.38], [230.2, -485.53, 4.4, 5.38], [230.2, -485.53, 4.4, 5.55], [235.9, -486.45, 4.42, 5.54], [235.9, -486.45, 4.42, 5.3], [238.44, -486.88, 4.44, 5.18]], STRIPED = 11;
const PINK = of('render', 0xc0609f), BLUE = of('render', 0x7a8fae);
function yard(m) {
  const T = 0.2, part = (g, a, b, lo, y, z, look = WHITE, o = 0) => { m.flat(g, [[a, o, lo], [b, o, lo], [b, o, z], [a, o, y]], [0, 1, 0], look); if (o) return; m.flat(g, [[a, -T, lo], [b, -T, lo], [b, -T, z], [a, -T, y]], [0, -1, 0], look); m.flat(g, [[a, -T, y], [b, -T, z], [b, 0, z], [a, 0, y]], [0, 0, 1], look); for (const [u, s, v] of [[a, -1, y], [b, 1, z]]) m.flat(g, [[u, -T, lo], [u, 0, lo], [u, 0, v], [u, -T, v]], [s, 0, 0], look); };
  for (let i = 1; i < WALL.length; i++) { const [x, z, g, y] = WALL[i - 1], [x2, z2, , y2] = WALL[i], l = Math.hypot(x2 - x, z2 - z); if (l < 0.05) continue; const f = new Frame(x, z, x2 - x, z2 - z); part(f, 0, l, g - 0.7, y, y2);
    if (i === 1 && m.level > 1) { m.box(f, 0.16, 0.68, 0, 0.02, 5.4, 5.58, DARK, { under: true }); if (m.level > 2) for (let k = 0; k < 6; k++) m.box(f, 0.22 + k * 0.07, 0.26 + k * 0.07, 0.02, 0.023, 5.46, 5.52, UPVC); } // its name can't be read in the photograph
    if (m.level > 0.5 && i === STRIPED) for (const [a, w, look] of [[2.02, 0.34, PINK], [5.02, 0.4, BLUE]]) { const y3 = (u) => y + ((y2 - y) * u) / l; part(f, a, a + w, g - 0.1, y3(a), y3(a + w), look, 0.004); m.flat(f, [[a, -T, y3(a) + 0.003], [a + w, -T, y3(a + w) + 0.003], [a + w, 0.004, y3(a + w) + 0.003], [a, 0.004, y3(a) + 0.003]], [0, 0, 1], look); }
  }
  // the yard's ends, back to the house
  for (const [x, z, x2, z2, y] of [[238.44, -486.88, 238.5, -489.3, 5.18], [229.0, -489.3, 229.0, -485.4, 5.3]]) part(new Frame(x, z, x2 - x, z2 - z), 0, Math.hypot(x2 - x, z2 - z), 3.7, y, y);
  if (OWN.gardens.wrasse) plant(m.mesh, OWN.gardens.wrasse, m.level);
}

export const THE_WRASSE = { 233006947: wrasse, 992434009: neighbour };

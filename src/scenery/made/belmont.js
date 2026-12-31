// Belmont, Hugh Town (P1478, its camera solved with the house, within about 3 pixels): a white double-fronted villa of two storeys, raised corner blocks round every opening, two canted bays
// under heavy cornices with flower boxes, its name in gold over a door set back in a porch, and a hipped roof of slates gone orange with lichen under a short red ridge.
// The front is about 10.5 m wide, not the map's 11.45: photograph and laser survey agree on it. Not in the photograph, so judged: the sides and back (their shape is the survey's, their windows
// made up), the garage but for its slope and dark door, how far path and fence run on.
// u runs along the front from its left corner as seen from the lawn, o out to the lawn; heights are above mean sea level.
import { plant } from '../garden.js';
import { PAINTS, block, carriageLamp, chance, moulding, outset, ridge, segment } from '../kit.js';
import { LAYER } from '../textures.js';
import { Frame, lin } from '../parts.js';
import { lettering } from './lettering.js';

const F = new Frame(804.816, -362.129, -0.558723, -0.829354), L = 10.55, G = 25.86, BAND = 26.3, WALL = 32.02, EAVE = 32.1, TOP = 34.95, MID = -3.92, BACK = -7.85;
const of = (layer, hex) => ({ layer: LAYER[layer], color: lin(hex) }), gloss = (hex, as = 'white', rough) => ({ ...PAINTS[as], color: lin(hex), ...(rough && { door: rough }) });
const WHITE = gloss(0xf1f1f0, 'white', 225), RAISED = gloss(0xf6f6f5, 'white', 225), OCHRE = gloss(0xbf9f63, 'white', 215), PAINT = gloss(0xf4f4f2), GOLD = gloss(0xc9a24a, 'varnish', 90), SIGN = gloss(0x4f5a4c, 'green', 60), STONE = of('concrete', 0x9b958b), STACK = of('concrete', 0x787062), CLAY = of('concrete', 0xa3543a), GREY = of('concrete', 0x64666a), HIP = of('slate', 0x4a4b4d), BLACK = gloss(0x17181a, 'black'), LEAD = of('concrete', 0x9a9da0);
const FLAGS = [0x8d857b, 0x99917f, 0x837c74, 0x9f988c, 0x8a8078].map((c) => of('concrete', c)), JOINT = of('concrete', 0x5d574e), BOX = gloss(0x2c2a28, 'brown', 170), GATE = of('concrete', 0x7d6f5a), SHED = of('boards', 0x7d7250), DARK = of('concrete', 0x15130f);
const slope = (TOP - EAVE) / -MID;
// Grey slates, orange lichen thick under the ridge and thinning down the roof.
const SLATES = { ...of('slate', 0x565759), stain: ([x, y, z]) => { const u = (x - F.x) * F.t[0] + (z - F.z) * F.t[1], o = (x - F.x) * F.n[0] + (z - F.z) * F.n[1], k = Math.max(0, Math.min(1, (y - EAVE - 0.7) / 2)), q = chance(Math.round(u * 2.3) * 3.1 + Math.round(o * 2.3) * 7.7) * (0.25 + k) + k * 0.25; return GREYS.map((g, i) => g + (RUST[i] - g) * Math.max(0, Math.min(1, (q - 0.42) * 1.9))); } };
const GREYS = lin(0x58595a), RUST = lin(0xa8762c);
const sash = (u0, u1, y0, y1, net = 'full', more) => ({ u0, u1, y0, y1, style: { split: [], grid: [2, 2], net }, make: 'sash', paint: PAINT, frame: 0.07, deep: 0.13, ajar: false, sill: false, ...more });
const UP = [[1.32, 2.11], [2.54, 3.33], [4.84, 5.8], [7.27, 8.05], [8.47, 9.25]], UP0 = 29.99, UP1 = 31.67, RISE = 0.12;

function house(m) {
  const f = F, some = m.level > 0.5, fine = m.level > 1, near = m.level > 2, box = (a, b, p, q, y, z, look, more) => m.box(f, a, b, p, q, y, z, look, { under: true, ...more }), door = { u0: 4.84, u1: 5.85, y0: 26.1, y1: 28.88, style: null, deep: 1.0, sill: false };
  const ups = UP.map(([a, b]) => sash(a, b, UP0, UP1)); m.wall(f, { u0: 0, u1: L, y0: BAND, top: [[0, WALL], [L, WALL]], look: WHITE, holes: [...ups, { ...door, y0: BAND }] }); m.wall(f, { u0: 0, u1: L, o: 0.012, y0: G - 0.3, top: [[0, BAND], [L, BAND]], look: OCHRE, holes: [{ ...door, y0: 26.08, y1: BAND, deep: 0.05 }] });
  if (fine) for (const w of [...ups, door]) segment(m, f, w, { rise: w === door ? 0.16 : RISE, look: WHITE, paint: w === door ? null : PAINT, depth: 0.13 });
  if (some) for (const [a, b] of [[1.19, 3.62], [4.67, 6.06], [7.1, 9.48]]) block(m, f, a, b, -0.02, 0.1, 29.82, UP0 + 0.005, RAISED, { c: 0.015 });
  // raised blocks: long and short up the corners and beside every opening, a flat band over the heads
  const B = (a, b, y, z) => (near ? block(m, f, a, b, -0.01, 0.02, y + 0.006, z - 0.006, RAISED, { c: 0.008 }) : m.flat(f, [[a, 0.012, y], [b, 0.012, y], [b, 0.012, z], [a, 0.012, z]], [0, 1, 0], RAISED));
  if (fine) {
    for (let i = 0, y = WALL - 0.33; y > BAND - 0.2; y -= 0.3, i++) { const w = i % 2 ? 0.25 : 0.49, z = Math.max(BAND + 0.01, y); B(0, w, z, y + 0.3); B(L - w, L, z, y + 0.3); }
    const run = (a, s, y0, y1, long, short, from = 0) => { for (let i = from, y = y0; y < y1 - 0.05; y += 0.3, i++) { const w = i % 2 ? short : long, z = Math.min(y1, y + 0.3); B(Math.min(a, a + s * w), Math.max(a, a + s * w), y, z); } };
    for (const [a, b] of [[1.32, 3.33], [4.84, 5.8], [7.27, 9.25]]) { run(a, -1, UP0, 31.7, 0.42, 0.24); run(b, 1, UP0, 31.7, 0.42, 0.24); B(a - 0.24, b + 0.24, 31.7, WALL - 0.05); }
    for (const [a, b] of [[2.11, 2.54], [8.05, 8.47]]) for (let y = UP0; y < 31.65; y += 0.3) B(a, b, y, Math.min(31.7, y + 0.3));
    run(door.u0, -1, BAND + 0.02, 28.75, 0.35, 0.22); run(door.u1, 1, BAND + 0.02, 28.75, 0.35, 0.22);
    const mid = (door.u0 + door.u1) / 2; for (let k = 0; k < 5; k++) block(m, f, k + 0.012, k + 0.988, -0.01, 0.022, 0.97, 1.37, RAISED, { c: 0.008, way: ([k2, o, r]) => { const t = (k2 / 5 - 0.5) * 1.28; return [mid + Math.sin(t) * r * 0.98, o, 27.92 + Math.cos(t) * r]; } }); // the five stones of its arch
  }
  // the porch: the board with the name across its head, the glazed door at its back
  const P = -0.98, floor = 26.26, u0 = door.u0, u1 = door.u1; m.flat(f, [[u0, P, floor], [u1, P, floor], [u1, 0.012, floor], [u0, 0.012, floor]], [0, 0, 1], STONE); m.flat(f, [[u0, P, floor], [u1, P, floor], [u1, P, 28.88], [u0, P, 28.88]], [0, 1, 0], PAINT);
  if (some) { box(u0, u1, -0.14, -0.09, 28.43, 28.88, SIGN, { back: true }); box(u0, u1, -0.16, -0.07, 28.34, 28.43, PAINT, { back: true }); lettering(m, f, 'belmont', { mid: (u0 + u1) / 2 + 0.03, o: -0.085, y: 28.5, high: 0.17, wide: 0.78, look: GOLD }); }
  if (fine) { const glass = (a, b, y, z, seed) => m.flat(f, [[a, P + 0.02, y], [b, P + 0.02, y], [b, P + 0.02, z], [a, P + 0.02, z]], [0, 1, 0], { layer: LAYER.render, color: lin(0xffffff), open: 7, whole: true, door: 1, seed, face: [b - a, z - y], uv: (p) => [(p[0] - f.x) * f.t[0] + (p[2] - f.z) * f.t[1] - a, p[1] - y] }), bar = (a, b, y, z, t) => block(m, f, a, b, P, P + t, y, z, PAINT, { c: 0.006 });
    glass(u0 + 0.06, u0 + 0.24, 27.0, 28.2, 90); glass(5.2, 5.72, 27.22, 28.16, 90); bar(u0, u0 + 0.06, floor, 28.34, 0.07); bar(u0 + 0.24, u0 + 0.31, floor, 28.34, 0.07); bar(u0 + 0.06, u0 + 0.24, floor, 27.0, 0.05); bar(u0 + 0.06, u0 + 0.24, 28.2, 28.34, 0.05); // a side light, then the door
    bar(5.15, 5.2, floor, 28.26, 0.05); bar(5.72, u1, floor, 28.26, 0.05); bar(5.2, 5.72, 28.16, 28.26, 0.05); bar(5.2, 5.72, 27.08, 27.22, 0.05); bar(5.2, 5.72, floor, floor + 0.2, 0.05); bar(5.42, 5.5, floor + 0.2, 27.08, 0.05); for (const [a, b] of [[5.23, 5.39], [5.53, 5.69]]) bar(a, b, floor + 0.24, 27.04, 0.035); block(m, f, 5.68, 5.8, P + 0.05, P + 0.075, 27.12, 27.17, GOLD); }
  box(4.72, 6.2, 0, 0.42, G - 0.2, 26.05, STONE); if (some) { block(m, f, 4.7, 6.22, 0, 0.45, 26.0, 26.06, STONE, { c: 0.012 }); box(u0 + 0.02, u1 - 0.02, 0, 0.14, 26.06, floor, STONE); m.flat(f, [[4.95, 0.16, 26.066], [5.75, 0.16, 26.066], [5.75, 0.41, 26.066], [4.95, 0.41, 26.066]], [0, 0, 1], BLACK); }
  if (fine) carriageLamp(m, f, 4.6, 0.02, 28.94, 0.17);
  for (const a of [0.86, 6.82]) bay(m, a);
  // sides and back
  const sides = [[f.across(0, 0, -1), -1], [f.across(L, 0, 1), 1]], list = (l) => (some ? l : []); for (const [g, s] of sides) { const at = (o) => { const p = f.at(s < 0 ? 0 : L, o, 0); return (p[0] - g.x) * g.t[0] + (p[2] - g.z) * g.t[1]; }, x = [at(BACK), at(0)].sort((p, q) => p - q), w = (o, y0, y1) => { const c = at(o); return sash(c - 0.42, c + 0.42, y0, y1); }; m.wall(g, { u0: x[0], u1: x[1], y0: BAND, top: [[x[0], WALL], [x[1], WALL]], look: WHITE, holes: list([w(-3.6, UP0, UP1), w(-6.4, UP0, UP1), w(-6.0, 27.0, 28.7)]) }); m.wall(g, { u0: x[0], u1: x[1], o: 0.012, y0: G - 0.4, top: [[x[0], BAND], [x[1], BAND]], look: OCHRE }); }
  const rear = f.back(0, 0); m.wall(rear, { u0: -L, u1: 0, o: -BACK, y0: 28.6, top: [[-L, WALL], [0, WALL]], look: WHITE, holes: list([sash(-2.6, -1.7, 30.2, 31.6)]) });
  // eaves: a deep white board and gutter; the roof, four slopes
  const e = 0.27; m.roof(f, { u0: -e, u1: L + e, mid: MID, ridge: TOP, front: [0, EAVE + 0.03], back: [BACK, EAVE + 0.03], cover: SLATES, eaves: e, spout: PAINT, tiles: HIP, hip: { left: 4.2 + e, right: 4.2 + e } });
  const ring = [[-e, BACK - e], [-e, e], [L + e, e], [L + e, BACK - e]]; for (const [i, j] of [[0, 1], [1, 2], [2, 3]]) { const p = f.at(...ring[i], 0), q = f.at(...ring[j], 0), g = new Frame(p[0], p[2], q[0] - p[0], q[2] - p[2]), l = Math.hypot(q[0] - p[0], q[2] - p[2]); m.box(g, 0, l, -0.05, 0, 31.86, 32.03, PAINT, { under: true }); if (fine) m.box(g, 0.02, l - 0.02, -0.2, -0.04, 31.8, 31.9, PAINT, { under: true }); }
  m.flat(f, ring.map(([u, o]) => [u, o, 31.88]), [0, 0, -1], PAINT); if (fine) ridge(m, f, 4.2, L - 4.2, MID, TOP + 0.14, slope, CLAY);
  for (const u of [0.32, L - 0.32]) { // a stack on each side wall: rendered, a stepped cap, two square pots
    const S = (g, y, z, look = STACK, c = 0.015) => block(m, f, u - 0.29 - g, u + 0.29 + g, -2.55 - g, -1.7 + g, y, z, look, { back: true, c }); S(0, 32.2, 34.22); if (some) { S(0.04, 34.22, 34.28); S(0.085, 34.28, 34.4); S(0.04, 34.4, 34.48); }
    if (some) for (const o of [-1.92, -2.34]) { const w = (a) => 0.15 - 0.045 * a; m.flat(f, [[u - 0.09, o - 0.09, 35.02], [u + 0.09, o - 0.09, 35.02], [u + 0.09, o + 0.09, 35.02], [u - 0.09, o + 0.09, 35.02]], [0, 0, 1], DARK); for (const [a, b] of [[0, 1], [1, 0], [0, -1], [-1, 0]]) { const P2 = (k, y, r) => [u + a * r + (a ? 0 : k * r), o + b * r + (b ? 0 : k * r), y]; m.flat(f, [P2(-1, 34.46, w(0)), P2(1, 34.46, w(0)), P2(1, 35.02, w(1)), P2(-1, 35.02, w(1))], [a, b, 0.1], STACK); } }
  }
  // behind: a lower two-storey wing under a shallow slope, white flat-roofed rooms round it
  const X0 = 3.8, X1 = 10.2, Z = -11.5, low = 31.15, high = 32.05; m.wall(rear, { u0: -X1, u1: -X0, o: -Z, y0: 28.6, top: [[-X1, low], [-X0, low]], look: WHITE, holes: list([sash(-9.4, -8.5, 29.5, 30.8), sash(-7.4, -6.5, 29.5, 30.8), sash(-5.4, -4.5, 29.5, 30.8)]) }); for (const [u, s] of [[X0, -1], [X1, 1]]) m.flat(f, [[u, BACK, 28.6], [u, Z, 28.6], [u, Z, low], [u, BACK, high]], [s, 0, 0], WHITE);
  m.flat(f, [[X0 - 0.15, BACK, high + 0.05], [X1 + 0.15, BACK, high + 0.05], [X1 + 0.15, Z - 0.25, low], [X0 - 0.15, Z - 0.25, low]], [0, -0.25, 1], { ...of('slate', 0x5a5b5c), whole: true }); if (some) m.box(rear, -X1 - 0.15, -X0 + 0.15, -Z + 0.25, -Z + 0.34, low - 0.12, low, PAINT, { under: true });
  const A = [-0.72, 11.42, -8.0, -15.4], flat = 28.72; m.wall(rear, { u0: -A[1], u1: -A[0], o: -A[3], y0: G - 0.4, top: [[-A[1], flat], [-A[0], flat]], look: WHITE, holes: list([sash(-9.6, -8.4, 27.1, 28.3), sash(-5.6, -4.4, 27.1, 28.3), sash(-2, -1, 27.1, 28.3), { u0: -7.4, u1: -6.5, y0: 26.2, y1: 28.25, style: 'door', leaf: 'half', paint: PAINT, deep: 0.12, sill: false }]) });
  for (const [u, s] of [[A[0], -1], [A[1], 1]]) m.flat(f, [[u, A[2], G - 0.4], [u, A[3], G - 0.4], [u, A[3], flat], [u, A[2], flat]], [s, 0, 0], WHITE); for (const [a, b] of [[A[0], 0], [L, A[1]]]) m.flat(f, [[a, A[2], G - 0.4], [b, A[2], G - 0.4], [b, A[2], flat], [a, A[2], flat]], [0, 1, 0], WHITE); m.flat(f, [[A[0], A[2], flat], [A[1], A[2], flat], [A[1], A[3], flat], [A[0], A[3], flat]], [0, 0, 1], GREY); if (some) for (const [a, b, p, q] of [[A[0] - 0.08, A[1] + 0.08, A[3] - 0.08, A[3]], [A[0] - 0.08, A[0], A[3], A[2] + 0.05], [A[1], A[1] + 0.08, A[3], A[2] + 0.05]]) box(a, b, p, q, flat - 0.18, flat + 0.05, PAINT, { back: true });
  // the garage behind the gate: white, slates, a dark door
  const g = [11.42, 15.15, -9.45, -15.5], mid = 13.0, crest = 29.2, side = 27.75; for (const [h, s, o] of [[f, 1, g[2]], [rear, -1, -g[3]]]) { const l = [[g[0], side], [mid, crest], [g[1], side]].map(([u, y]) => [s * u, y]); m.wall(h, { u0: Math.min(s * g[0], s * g[1]), u1: Math.max(s * g[0], s * g[1]), o, y0: G - 0.4, top: s > 0 ? l : l.reverse(), look: WHITE, holes: s > 0 ? [{ u0: 13.2, u1: 14.05, y0: 25.9, y1: 27.72, style: null, deep: 0.25, sill: false }] : [] }); }
  m.flat(f, [[13.2, g[2] - 0.25, 25.9], [14.05, g[2] - 0.25, 25.9], [14.05, g[2] - 0.25, 27.72], [13.2, g[2] - 0.25, 27.72]], [0, 1, 0], DARK); m.wall(f.across(g[1], 0, 1), { u0: 9.45, u1: 15.5, y0: G - 0.4, top: [[9.45, side], [15.5, side]], look: WHITE });
  if (some) for (const [u, h] of [[g[0], side], [g[1] + 0.12, side - 0.05]]) m.mesh.bar(f.at(u, g[2] + 0.12, h + 0.04), f.at(mid, g[2] + 0.12, crest + 0.06), 0.045, HIP, 4);
  m.roof(f.across(mid, 0, 1), { u0: 9.33, u1: 15.6, ridge: crest, front: [g[1] - mid, side], back: [g[0] - mid, side], cover: of('slate', 0x55575b), eaves: 0.12, spout: PAINT, tiles: GREY });
}

// A canted bay: a white panel on the ochre foot, a sill all round, three sashes under curved heads, a cornice of many steps and a lead roof.
function bay(m, a) {
  const f = F, D = 0.52, W = 2.75, S = 0.62, plan = [[a, 0], [a + S, D], [a + W - S, D], [a + W, 0]], some = m.level > 0.5, fine = m.level > 1, y0 = 26.88, y1 = 28.86, top = 29.5;
  for (let k = 1; k < 4; k++) {
    const A = f.at(...plan[k - 1], 0), B = f.at(...plan[k], 0), g = new Frame(A[0], A[2], B[0] - A[0], B[2] - A[2]), l = Math.hypot(B[0] - A[0], B[2] - A[2]), w = k === 2 ? 0.59 : 0.22, h = { ...sash(l / 2 - w, l / 2 + w, y0, y1, undefined), style: { split: [], grid: k === 2 ? [2, 2] : [1, 2] } };
    m.wall(g, { u0: 0, u1: l, y0: BAND, top: [[0, top - 0.05], [l, top - 0.05]], look: WHITE, holes: [h] }); m.flat(g, [[-0.005, 0.014, G - 0.3], [l + 0.005, 0.014, G - 0.3], [l + 0.005, 0.014, BAND], [-0.005, 0.014, BAND]], [0, 1, 0], OCHRE); if (fine) segment(m, g, h, { rise: k === 2 ? 0.14 : 0.1, look: WHITE, paint: PAINT, depth: 0.13 });
    if (fine && k === 2) { m.box(g, l / 2 - 0.13, l / 2 + 0.13, 0.01, 0.022, 25.96, 26.12, OCHRE, { under: true }); for (let i = 0; i < 3; i++) m.box(g, l / 2 - 0.1, l / 2 + 0.1, 0.015, 0.024, 25.985 + i * 0.042, 26.003 + i * 0.042, DARK, { under: true }); } // an air brick
    if (some) { m.box(g, l / 2 - w - 0.02, l / 2 + w + 0.02, 0.05, 0.2, y0 - 0.02, y0 + 0.13, BOX, { under: true }); }
  }
  if (!some) { m.flat(f, plan.map(([u, o]) => [u, o, top]), [0, 0, 1], LEAD); return; }
  moulding(m, f, plan, [[0, 26.66], [0.05, 26.68], [0.07, 26.7], [0.07, 26.8], [0.0, 26.84]], RAISED); moulding(m, f, plan, fine ? [[0, 29.14], [0.03, 29.15], [0.03, 29.2], [0.06, 29.22], [0.07, 29.27], [0.07, 29.31], [0.11, 29.34], [0.14, 29.39], [0.14, 29.46], [0.16, 29.47], [0.16, top], [0.12, top + 0.01]] : [[0, 29.2], [0.14, 29.35], [0.14, top]], RAISED);
  const out = outset(plan, 0.13), n = 4; for (let k = 1; k < n; k++) { const [p, q] = [out[k - 1], out[k]], c = (u) => Math.max(a + 0.5, Math.min(a + W - 0.5, u)); m.flat(f, [[...p, top], [...q, top], [c(q[0]), 0.0, 29.7], ...(Math.abs(c(p[0]) - c(q[0])) > 0.01 ? [[c(p[0]), 0.0, 29.7]] : [])], [p[1] - q[1], q[0] - p[0], 2], WHITE); }
}

// An egg-shaped lump, for the frog and the pebbles: its middle, its half sizes along the wall, out and up, `lean` how far it tips up towards +u.
function lump(m, f, [u, o, y], [a, b, c], look, { lean = 0, n = 10 } = {}) {
  const k = Math.max(3, n >> 1), cs = Math.cos(lean), sn = Math.sin(lean), P = (i, j) => { const t = (j / k - 0.5) * Math.PI, w = (i / n) * 6.2832, x = a * Math.cos(t) * Math.cos(w), z = c * Math.sin(t); return [u + x * cs - z * sn, o + b * Math.cos(t) * Math.sin(w), y + x * sn + z * cs]; };
  for (let j = 0; j < k; j++) for (let i = 0; i < n; i++) { const q = [P(i, j), P(i + 1, j), P(i + 1, j + 1), P(i, j + 1)], mid = [0, 1, 2].map((s) => (q[0][s] + q[1][s] + q[2][s] + q[3][s]) / 4), pts = j === 0 ? [q[0], q[2], q[3]] : j === k - 1 ? [q[0], q[1], q[2]] : q; m.flat(f, pts, [mid[0] - u, mid[1] - o, mid[2] - y], look); }
}

function garden(m) {
  const f = F, some = m.level > 0.5, fine = m.level > 1, near = m.level > 2, y = (o) => G + 0.01 - Math.max(0, o - 0.3) * 0.045, at = (kind, u, o, h, size, a = 0) => { const [x, , z] = f.at(u, o, 0); return [kind, x, z, h, size, a, 0]; };
  // the path of flags along the front, and on out to the right
  const lay = (a, b, p, q, k) => { const look = FLAGS[Math.floor(chance(k * 1.7) * 5)], t = 0.88 + 0.2 * chance(k * 3.1); if (near) block(m, f, a + 0.006, b - 0.006, p + 0.006, q - 0.006, -0.05, 0.002 * chance(k), { ...look, color: look.color.map((v) => v * t) }, { c: 0.005, way: ([u, o, h]) => [u, o, y(o) + h] }); };
  const sheet = (a, b, p, q) => m.flat(f, [[a, p, y(p) - (near ? 0.01 : 0)], [b, p, y(p) - (near ? 0.01 : 0)], [b, q, y(q) - (near ? 0.01 : 0)], [a, q, y(q) - (near ? 0.01 : 0)]], [0, 0.07, 1], near ? JOINT : FLAGS[0]); sheet(-2.2, 10.75, 0, 1.82); sheet(9.35, 10.75, 1.82, 7);
  if (near) { for (let r = 0; r < 4; r++) for (let i = 0; i < 21; i++) lay(-2.2 + i * 0.6167, -2.2 + (i + 1) * 0.6167, r * 0.455, (r + 1) * 0.455, r * 31 + i); for (let r = 0; r < 11; r++) for (let i = 0; i < 3; i++) lay(9.35 + i * 0.4667, 9.35 + (i + 1) * 0.4667, 1.82 + r * 0.471, 1.82 + (r + 1) * 0.471, r * 17 + i + 200); }
  if (!some) return;
  // flower boxes full of petunias; a pale hydrangea by the door; a spiky dracaena in a clay pot
  const rows = [at('leafy', 4.1, 0.98, G, 0.98, 1)]; if (fine) rows.push(at('daisies', 4.1, 0.98, G, 0.86, 2));
  for (const c of [2.235, 8.195]) { for (const [d, s] of [[-0.42, 0.42], [0, 0.46], [0.42, 0.42]]) rows.push(at('leafy', c + d, 0.68, 26.82, s, c + d), ...(fine ? [at('petunias', c + d, 0.7, 26.8, s * 1.15, c + d)] : [])); for (const s of [-1, 1]) rows.push(at('leafy', c + s * 1.15, 0.4, 26.82, 0.38, s), ...(fine ? [at('darkpetunias', c + s * 1.15, 0.42, 26.82, 0.42, c * s)] : [])); }
  if (fine) rows.push(at('straps', 6.55, 0.78, G + 0.3, 0.75, 2), at('leafy', 6.42, 0.88, G + 0.24, 0.36, 1), at('petunias', 6.42, 0.88, G + 0.26, 0.38, 3), at('hebe', 6.7, 0.72, G + 0.22, 0.34, 2)); plant(m.mesh, rows, m.level, true);
  const turned = (u, o, rings, look) => { const [x, , z] = f.at(u, o, 0); m.mesh.lathe({ x, z, sides: near ? 20 : 8, rings: rings.map(([r, h]) => [r, G + h]), ...look }); };
  turned(6.55, 0.78, [[0.12, 0], [0.18, 0.08], [0.2, 0.2], [0.17, 0.28], [0.19, 0.31], [0.16, 0.31], [0.001, 0.27]], gloss(0x5c3527, 'brown', 120)); if (!fine) return;
  turned(9.66, 0.75, [[0.09, 0], [0.14, 0.08], [0.15, 0.2], [0.12, 0.29], [0.075, 0.34], [0.085, 0.36], [0.06, 0.36], [0.001, 0.3]], gloss(0x7a4038, 'red', 60)); turned(10.17, 0.72, [[0.09, 0], [0.145, 0.07], [0.15, 0.15], [0.11, 0.23], [0.075, 0.26], [0.085, 0.28], [0.06, 0.28], [0.001, 0.22]], gloss(0x2f3d5c, 'navy', 50));
  // the stone frog, sat up, looking along the path
  const C = of('concrete', 0xb3a893), K = near ? 14 : 8; lump(m, f, [7.03, 0.95, G + 0.13], [0.17, 0.11, 0.1], C, { lean: 0.6, n: K }); lump(m, f, [7.15, 0.95, G + 0.27], [0.095, 0.095, 0.06], C, { lean: 0.15, n: K }); for (const s of [-1, 1]) { lump(m, f, [7.13, 0.95 + s * 0.055, G + 0.325], [0.028, 0.026, 0.028], C, { n: 8 }); lump(m, f, [6.95, 0.95 + s * 0.1, G + 0.07], [0.11, 0.05, 0.065], C, { lean: -0.2, n: 8 }); lump(m, f, [7.14, 0.95 + s * 0.08, G + 0.1], [0.03, 0.03, 0.11], C, { lean: -0.15, n: 8 }); lump(m, f, [7.02, 0.95 + s * 0.13, G + 0.02], [0.08, 0.035, 0.022], C, { n: 8 }); }
  if (near) for (let i = 0; i < 120; i++) { const u = 7.35 + chance(i * 1.3) * 3.15, wall = u < 9.06 ? 0.54 : Math.max(0.02, 0.54 - (u - 9.06) * 0.85), o = wall + 0.05 + chance(i * 2.9) ** 1.5 * (u < 9.06 ? 0.3 : 0.8), s = 0.022 + 0.032 * chance(i * 5.3); lump(m, f, [u, o, G + 0.012], [s * 1.25, s, s * 0.7], of('concrete', [0xb9b0a0, 0xa59c8e, 0xc9c2b4, 0x8f8a82][i % 4]), { n: 6 }); }
  // five bars and a brace: the gate at the right, a boarded fence at the left
  const o = -0.6, post = (u) => block(m, f, u - 0.075, u + 0.075, o - 0.075, o + 0.075, 25.5, 27.08, GATE, { back: true, c: 0.02 }); post(10.86); post(13.75); for (const h of [25.98, 26.17, 26.38, 26.62, 26.86]) block(m, f, 10.96, 13.62, o - 0.02, o + 0.02, h, h + 0.085, GATE, { back: true }); for (const u of [10.99, 13.55]) block(m, f, u - 0.04, u + 0.04, o - 0.035, o + 0.035, 25.95, 27.0, GATE, { back: true });
  for (const [a, b] of [[11.0, 12.3], [13.55, 12.3]]) block(m, f, 0, 1, o + 0.02, o + 0.045, 0, 0.08, GATE, { back: true, way: ([k, q, h]) => [a + (b - a) * k, q, (a < b ? 26.86 - 0.86 * k : 26.0 + 0.0 * k + 0.86 * k) + h] });
  m.wall(f, { u0: -5.2, u1: -1.7, o: -1, y0: 25.6, top: [[-5.2, 27.32], [-1.7, 27.32]], look: SHED }); m.wall(f.back(0, 0), { u0: 1.7, u1: 5.2, o: 1.06, y0: 25.6, top: [[1.7, 27.32], [5.2, 27.32]], look: SHED }); m.box(f, -5.25, -1.65, -1.09, -0.97, 27.3, 27.36, SHED, { under: true, back: true });
}

export const BELMONT = { 232911348: (mesh, level, b, Maker) => { const m = new Maker(mesh, level); house(m); garden(m); } };

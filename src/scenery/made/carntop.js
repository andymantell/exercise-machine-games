// Carntop, St Mary's (P1482, its camera solved with the house, every corner within 3 pixels; the laser survey agrees): a long low house of cream-yellow render under grey-green slates, a broad gable to the left of
// its front with a splayed bay under a hipped roof and an arched porch, two white boarded dormers, a square stack with two clay pots, and before it all a bank of Cape daisies on a wall of boulders (carntopgarden.js).
// Not in the photograph, so judged: the back, where the survey has a wing under a ridge of its own over lower ground, both ends and all windows there; what the lower part of the bay is like behind the flowers.
// u runs along the front from its left corner as seen from the road, o out to the road; heights are above mean sea level.
import { PAINTS, block, chance, gutter, ridge, shiplap } from '../kit.js';
import { Frame, lin } from '../parts.js';
import { slated } from '../recipes.js';
import { LAYER } from '../textures.js';
import { garden } from './carntopgarden.js';
import { lettering } from './lettering.js';

const F = new Frame(829.2, -375.4, 0.65294, 0.75741), A = -0.5, L = 15.4, EDGE = 0.32, EAVE = 27.02, MID = -4.13, TOP = 30.54, FALL = (TOP - EAVE) / (EDGE - MID), REAR = -8.35, FOOT = 24.5;
const G = { b: 7.87, o: 0.94, mid: 4.2, top: 29.88, out: 1.19, fall: 0.76 }, W = { a: 0.09, b: 7.96, o: -12.25, mid: 4.05, top: 30.45 }; // the gable on the front; the wing behind
const of = (layer, hex) => ({ layer: LAYER[layer], color: lin(hex) }), gloss = (hex, as = 'white', rough) => ({ ...PAINTS[as], color: lin(hex), ...(rough && { door: rough }) });
const WALL = of('render', 0xf0dca6), UPVC = gloss(0xf7f8f8), BOARDS = gloss(0xf3f5f7), SHADOW = of('render', 0xb9bec4), LEAD = of('concrete', 0x6f7373), CLAY = of('concrete', 0x7c5a48), CAP = of('concrete', 0x857a68), POT = of('concrete', 0x95503a), SLATE = [0x8b938d, 0x959d96, 0x808882, 0x9ba29b, 0x878f8b], SIGN = of('slate', 0x3b3f43), EDGED = of('concrete', 0xb9bab4), SOFFIT = of('render', 0xd7d8d6), FRAME = gloss(0xb4b6b4, 'grey', 90), STEP = of('concrete', 0xa59d8e), DOOR = gloss(0xeadfc4, 'cream'), LAMP = gloss(0xd8dad8, 'white', 70);
const pane = (u0, u1, y0, y1, split = [], more) => ({ u0, u1, y0, y1, style: { split: split.map((s) => (s - u0) / (u1 - u0)) }, make: 'casement', paint: UPVC, frame: 0.06, deep: 0.09, ajar: false, sill: false, ...more });
const roof = (o) => TOP - Math.abs(o - MID) * FALL, down = (y) => EDGE - (y - EAVE) / FALL; // the main roof's height over o; where its front slope has the height y
const PLAIN = () => 0, slates = (m, f, a) => slated(m, f, { slate: SLATE, growth: [0x8f958c, 0x9aa096], grown: PLAIN, gauge: 0.2, wide: 0.29, ...a });

// A board `high` deep along a slope's edge in the plane of a gable: from (u0, y0) to (u1, y1), its face at o.
const barge = (m, f, [u0, y0], [u1, y1], o, high, look, under) => { m.flat(f, [[u0, o, y0], [u1, o, y1], [u1, o, y1 - high], [u0, o, y0 - high]], [0, 1, 0], look); if (under != null) m.flat(f, [[u0, under, y0 - high], [u1, under, y1 - high], [u1, o, y1 - high], [u0, o, y0 - high]], [0, 0, -1], look); };

function house(m) {
  const f = F, some = m.level > 0.5, fine = m.level > 1, near = m.level > 2, list = (l) => (some ? l : []), box = (a, b, p, q, y, z, look, more) => m.box(f, a, b, p, q, y, z, look, { under: true, ...more });
  const R = f.across(L, 0, 1), Q = f.across(A, 0, -1), rear = f.back(0, 0), head = EAVE - 0.14, gable = (u) => G.top - 0.06 - Math.abs(u - G.mid) * G.fall;
  // the front to the right of the gable, two windows of three lights
  const FRONT = [pane(9.36, 10.69, 25.5, 26.68, [9.75, 10.23]), pane(11.72, 13.08, 25.5, 26.68, [12.15, 12.69])]; m.wall(f, { u0: G.b, u1: L, o: 0, y0: FOOT, top: [[G.b, head], [L, head]], look: WALL, holes: FRONT }); if (fine) for (const w of FRONT) block(m, f, w.u0 - 0.04, w.u1 + 0.04, -0.08, 0.05, w.y0 - 0.05, w.y0, UPVC, { c: 0.008 });
  // the gable, its arched porch and the bay's place
  const arch = { u0: 5.6, u1: 7.13, y0: 24.85, y1: 26.67 }, BAY = { a: 1.4, b: 4.6 }; m.wall(f, { u0: 0, u1: G.b, o: G.o, y0: FOOT, top: [[0, gable(0)], [G.mid, gable(G.mid)], [G.b, gable(G.b)]], look: WALL, holes: [{ ...arch, style: null, deep: 0.86, sill: false }] });
  m.wall(f.across(0, 0, -1), { u0: 0, u1: G.o, y0: FOOT, top: [[0, gable(0)], [G.o, gable(0)]], look: WALL }); m.wall(f.across(G.b, 0, 1), { u0: -G.o, u1: 0, y0: FOOT, top: [[-G.o, gable(G.b)], [0, gable(G.b)]], look: WALL });
  m.wall(f, { u0: arch.u0, u1: arch.u1, o: G.o - 0.86, y0: arch.y0, top: [[arch.u0, arch.y1], [arch.u1, arch.y1]], look: WALL, holes: list([{ u0: 6.03, u1: 6.98, y0: 24.97, y1: 26.56, style: 'door', leaf: 'half', paint: DOOR, frame: DOOR, sill: false, deep: 0.05, step: false }, pane(5.66, 5.97, 25.6, 26.5, [], { paint: DOOR, deep: 0.05 })]) });
  if (some) { const n = near ? 20 : 8, c = (arch.u0 + arch.u1) / 2, h = (arch.u1 - arch.u0) / 2, at = (t) => [c - h * Math.cos(t), 26.24 + 0.43 * Math.sin(t)]; // the spandrels that make the square hole an arch, and its underside
    for (let i = 0; i < n; i++) { const p = at((i / n) * Math.PI), q = at(((i + 1) / n) * Math.PI); m.flat(f, [[p[0], G.o, p[1]], [q[0], G.o, q[1]], [q[0], G.o, arch.y1 + 0.01], [p[0], G.o, arch.y1 + 0.01]], [0, 1, 0], { ...WALL, whole: true }); m.flat(f, [[p[0], G.o, p[1]], [q[0], G.o, q[1]], [q[0], G.o - 0.84, q[1]], [p[0], G.o - 0.84, p[1]]], [(c - p[0]) * 0.5, 0, -1], WALL); } }
  box(arch.u0, arch.u1, 0.1, G.o + 0.3, 24.6, 24.95, STEP);
  bay(m, BAY);
  if (fine) { // the lamp, the name on slate
    m.mesh.bar(f.at(5.31, G.o, 26.47), f.at(5.31, G.o + 0.05, 26.47), 0.13, UPVC, near ? 22 : 10); m.mesh.bar(f.at(5.31, G.o + 0.04, 26.47), f.at(5.31, G.o + 0.1, 26.47), 0.105, LAMP, near ? 22 : 10);
    block(m, f, 6.05, 6.73, G.o, G.o + 0.022, 26.745, 26.935, EDGED, { c: 0.003 }); block(m, f, 6.06, 6.72, G.o, G.o + 0.025, 26.755, 26.925, SIGN, { c: 0.003 }); lettering(m, f, 'carntop', { mid: 6.39, o: G.o + 0.029, y: 26.797, high: 0.085, wide: 0.55, look: UPVC });
  }
  // the ends, the back and the wing behind. R's u is -o, Q's is o, rear's is -u
  m.wall(R, { u0: 0, u1: -REAR, y0: 24.2, top: [[0, roof(0) - 0.05], [-MID, TOP - 0.05], [-REAR, roof(REAR) - 0.05]], look: WALL, holes: list([pane(3.5, 4.7, 28.1, 29.2, [4.1])]) }); m.wall(Q, { u0: REAR, u1: 0, y0: 23.4, top: [[REAR, roof(REAR) - 0.05], [MID, TOP - 0.05], [0, roof(0) - 0.05]], look: WALL }); m.wall(f, { u0: A, u1: 0, o: 0, y0: 24, top: [[A, head], [0, head]], look: WALL });
  const wing = (u) => W.top - 0.06 - Math.abs(u - W.mid) * G.fall; m.wall(rear, { u0: -L, u1: -W.b, o: -REAR, y0: 24, top: [[-L, head], [-W.b, head]], look: WALL, holes: list([pane(-14.2, -13.0, 25.6, 26.68, [-13.6]), { u0: -11.9, u1: -11.0, y0: 24.75, y1: 26.7, style: 'door', leaf: 'half', paint: UPVC, sill: false, deep: 0.08, step: false }, pane(-10.1, -8.9, 25.6, 26.68, [-9.5])]) });
  m.wall(rear, { u0: -W.a, u1: 0.5, o: -REAR, y0: 23, top: [[-W.a, head], [0.5, head]], look: WALL });
  m.wall(rear, { u0: -W.b, u1: -W.a, o: -W.o, y0: 22.6, top: [[-W.b, wing(W.b)], [-W.mid, wing(W.mid)], [-W.a, wing(W.a)]], look: WALL, holes: list([pane(-6.5, -4.9, 25.7, 26.9, [-5.7]), pane(-3.2, -1.6, 25.7, 26.9, [-2.4]), pane(-4.7, -3.4, 28.1, 29.1, [-4.05])]) });
  m.wall(f.across(W.a, 0, -1), { u0: W.o, u1: REAR, y0: 22.8, top: [[W.o, wing(W.a)], [REAR, wing(W.a)]], look: WALL }); m.wall(f.across(W.b, 0, 1), { u0: -REAR, u1: -W.o, y0: 22.6, top: [[-REAR, wing(W.b)], [-W.o, wing(W.b)]], look: WALL, holes: list([pane(9.6, 10.8, 25.7, 26.8, [10.2])]) });

  // the slates of the long roof, and white boards at its edges
  const a = A - 0.17, b = L + 0.32, eb = 2 * MID - EDGE; slates(m, f, { left: () => a, right: () => b, top: [MID, TOP - 0.03], foot: [EDGE, EAVE - 0.03], seed: 3 }); slates(m, f, { left: () => a, right: () => b, top: [MID, TOP - 0.03], foot: [eb, EAVE - 0.03], seed: 5 });
  for (const [p, q, o0, o1, s] of [[G.b + 0.1, b - 0.05, 0, EDGE - 0.07, 1], [W.b + 0.15, b - 0.05, eb + 0.07, REAR, -1]]) { box(p, q, o0, o1, EAVE - 0.17, EAVE - 0.03, SOFFIT, { back: true }); if (near) gutter(m, f, p, q + 0.03, s > 0 ? o1 : o0, EAVE - 0.035, UPVC, s); else if (fine) box(p, q, s > 0 ? o1 : o0 - 0.11, s > 0 ? o1 + 0.11 : o0, EAVE - 0.11, EAVE - 0.03, UPVC, { back: true }); }
  for (const [g, s, u] of [[R, -1, b - L], [Q, 1, A - a]]) for (const e of [EDGE, eb]) barge(m, g, [s * MID, TOP - 0.03], [s * e, EAVE - 0.03], u - 0.02, 0.17, UPVC, 0);
  if (fine) ridge(m, f, a, b, MID, TOP + 0.03, FALL, CLAY, { r: 0.1, long: 0.46 });
  // the gable's roof, cut off where it meets the long one, and the wing's behind
  for (const s of [-1, 1]) {
    const e = s < 0 ? -0.22 : G.b + 0.22, y = (v, t = G.top, far = e, mid = G.mid) => t - (v * Math.abs(far - mid) * G.fall) / Math.hypot(far - mid, (far - mid) * G.fall), long = Math.abs(e - G.mid), g = f.across(G.mid, 0, s), back = (v) => down(y(v)) - 0.05, foot = [long, G.top - long * G.fall - 0.03];
    slates(m, g, { left: s < 0 ? back : () => -G.out, right: s < 0 ? () => G.out : (v) => -back(v), top: [0, G.top - 0.03], foot, seed: 8 + s }); barge(m, f, [G.mid, G.top - 0.03], [e, foot[1]], G.out - 0.03, 0.21, UPVC, G.o); if (some) { const u = e - s * 0.06; m.box(f, Math.min(u, e - s * 0.2), Math.max(u, e - s * 0.2), 0.2, G.out - 0.04, foot[1] - 0.15, foot[1], UPVC, { under: true }); } if (near) gutter(m, g, s < 0 ? 0.3 : -G.out + 0.03, s < 0 ? G.out - 0.03 : -0.3, long - 0.04, foot[1], UPVC);
    if (near) m.mesh.bar(f.at(G.mid, down(G.top) + 0.02, G.top + 0.02), f.at(e, down(foot[1]) + 0.02, foot[1] + 0.04), 0.014, LEAD, 5);
    const we = s < 0 ? W.a - 0.2 : W.b + 0.2, wl = Math.abs(we - W.mid), h = f.across(W.mid, 0, s), behind = (v) => 2 * MID - down(y(v, W.top, we, W.mid)) + 0.05, wf = [wl, W.top - wl * G.fall - 0.03]; slates(m, h, { left: s < 0 ? () => W.o - 0.2 : (v) => -behind(v), right: s < 0 ? behind : () => -W.o + 0.2, top: [0, W.top - 0.03], foot: wf, seed: 12 + s }); barge(m, rear, [-W.mid, W.top - 0.03], [-we, wf[1]], -W.o + 0.17, 0.19, UPVC, -W.o); if (some) m.box(f, Math.min(we, we - s * 0.18), Math.max(we, we - s * 0.18), W.o - 0.15, REAR, wf[1] - 0.15, wf[1], UPVC, { under: true, back: true });
  }
  if (fine) { const line = (u, o0, o1, y) => { const p = f.at(u, o0, 0); ridge(m, new Frame(p[0], p[2], ...(o1 > o0 ? f.n : [-f.n[0], -f.n[1]])), 0, Math.abs(o1 - o0), 0, y, G.fall, CAP, { r: 0.1, long: 0.46 }); }; line(G.mid, down(G.top), G.out - 0.04, G.top + 0.03); line(W.mid, 2 * MID - down(W.top), W.o - 0.2, W.top + 0.03); cap(m, G.mid, G.out, G.top + 0.02, 0.15); }
  if (some) for (const [p, q, lo, hi] of [[0.95, 1.65, 2.65, 3.85], [6.9, 7.65, 2.55, 3.8]]) { const long = Math.hypot(EDGE - MID, TOP - EAVE); m.skylight(f, { u0: p, u1: q, mid: MID, ridge: TOP - 0.03, o: EDGE, y: EAVE - 0.03, from: 1 - hi / long, to: 1 - lo / long, sash: FRAME }); }

  // the stack astride the ridge: one square block, lead about its foot, two pots with rolled rims
  const c = { a: 2.33, b: 3.28, o: -3.4, p: -4.6, top: 30.93 }; m.box(f, c.a, c.b, c.p, c.o, 29.3, c.top, WALL, { back: true }); if (fine) { box(c.a - 0.015, c.b + 0.015, c.p - 0.015, c.o + 0.015, 29.5, 30.2, LEAD, { back: true }); const o = c.o + 0.015; m.flat(f, [[c.a - 0.08, o, roof(o) + 0.07], [c.b + 0.08, o, roof(o) + 0.07], [c.b + 0.08, o + 0.16, roof(o + 0.16) + 0.03], [c.a - 0.08, o + 0.16, roof(o + 0.16) + 0.03]], [0, FALL, 1], LEAD); }
  for (const u of [2.63, 2.98]) { const [x, , z] = f.at(u, -3.95, 0), y = c.top - 0.01; if (some) m.mesh.lathe({ x, z, sides: near ? 20 : 7, rings: [[0.14, y], [0.14, y + 0.05], [0.12, y + 0.07], [0.115, y + 0.36], [0.135, y + 0.39], [0.15, y + 0.43], [0.15, y + 0.47], [0.125, y + 0.52], [0.1, y + 0.5], [0.09, y + 0.3]], ...POT }); }
  for (const u of [10.04, 12.48]) dormer(m, u);
}

// The mortared end of a row of ridge tiles, a rough six-sided lump.
function cap(m, u, o, y, r) { const ring = Array.from({ length: 6 }, (_, i) => { const a = (i / 6) * 6.2832 + 0.52; return [u + Math.cos(a) * r, y - 0.05 + Math.sin(a) * r * 0.95]; }); m.flat(F, ring.map(([a, b]) => [a, o + 0.02, b]), [0, 1, 0], CAP); for (let i = 0; i < 6; i++) { const [p, q] = [ring[i], ring[(i + 1) % 6]]; m.flat(F, [[p[0], o + 0.02, p[1]], [q[0], o + 0.02, q[1]], [q[0], o - 0.2, q[1]], [p[0], o - 0.2, p[1]]], [(p[0] + q[0]) / 2 - u, 0, (p[1] + q[1]) / 2 - y + 0.05], CAP); } }

// The bay: three faces of tall glass between white posts on a low wall, and a hipped roof of slates leaning on the gable.
function bay(m, { a, b }) {
  const f = F, some = m.level > 0.5, near = m.level > 2, o = G.o, deep = 0.56, splay = 0.55, P = [[a, o], [a + splay, o + deep], [b - splay, o + deep], [b, o]], sill = 25.28, head = 26.78;
  for (let i = 0; i < 3; i++) { const [p, q] = [f.at(...P[i], 0), f.at(...P[i + 1], 0)], g = new Frame(p[0], p[2], q[0] - p[0], q[2] - p[2]), l = Math.hypot(q[0] - p[0], q[2] - p[2]); m.wall(g, { u0: 0, u1: l, o: 0, y0: FOOT, top: [[0, sill], [l, sill]], look: WALL }); m.wall(g, { u0: 0, u1: l, o: 0, y0: sill, top: [[0, head], [l, head]], look: UPVC, holes: [pane(0.07, l - 0.07, sill + 0.04, head - 0.06, i === 1 ? [l / 2] : [], { deep: 0.03 })] }); if (some) block(m, g, -0.03, l + 0.03, 0, 0.06, sill - 0.03, sill + 0.03, UPVC, { c: 0.008 }); if (m.level > 1) for (const u of [0, l]) m.mesh.bar(g.at(u, 0, sill), g.at(u, 0, head), 0.045, UPVC, near ? 10 : 5); }
  const e = 0.13, E = [[a - 0.05, o], [a + splay - 0.07, o + deep + e], [b - splay + 0.07, o + deep + e], [b + 0.05, o]], y = 26.9, tip = 28.1, mid = 3.0; if (some) for (let i = 0; i < 3; i++) { const [p, q] = [E[i], E[i + 1]]; m.flat(f, [[...p, y - 0.13], [...q, y - 0.13], [...q, y], [...p, y]], [p[1] - q[1] ? (i ? 1 : -1) : 0, 1, 0], UPVC); } m.flat(f, E.map((p) => [...p, y - 0.13]), [0, 0, -1], UPVC);
  const faces = [[E[0], E[1]], [E[1], E[2]], [E[2], E[3]]], c = [mid, o + 0.01, tip]; for (const [i, [p, q]] of faces.entries()) {
    const A3 = f.at(...p, 0), B3 = f.at(...q, 0), g = new Frame(A3[0], A3[2], B3[0] - A3[0], B3[2] - A3[2]), l = Math.hypot(B3[0] - A3[0], B3[2] - A3[2]), d = f.at(c[0], c[1], 0), u = (d[0] - g.x) * g.t[0] + (d[2] - g.z) * g.t[1], w = (d[0] - g.x) * g.n[0] + (d[2] - g.z) * g.n[1], run = Math.hypot(w, tip - y);
    slates(m, g, { left: (v) => u * (1 - v / run), right: (v) => u + (l - u) * (v / run), top: [w, tip], foot: [0, y], seed: 20 + i, gauge: 0.19, wide: 0.3 }); if (near && i) m.mesh.bar(f.at(...p, y + 0.03), f.at(mid, o + 0.02, tip + 0.03), 0.016, LEAD, 5);
  }
  if (near) { for (const q of [E[0], E[3]]) m.mesh.bar(f.at(q[0], o + 0.01, y + 0.04), f.at(mid, o + 0.01, tip + 0.05), 0.03, LEAD, 6); gutterless(m, E, y); }
}
const gutterless = (m, E, y) => { for (let i = 0; i < 3; i++) m.mesh.bar(F.at(...E[i], y - 0.01), F.at(...E[i + 1], y - 0.01), 0.016, LEAD, 5); };

// A dormer on the front slope, its middle at u: white boards laid level, a pair of lights, and a gabled roof of slates with deep white boards.
function dormer(m, u) {
  const f = F, o = -0.8, some = m.level > 0.5, fine = m.level > 1, near = m.level > 2, a = u - 0.8, b = u + 0.8, top = 29.98, rise = 0.74, ea = (x) => top - Math.abs(x) * rise, lip = 1.0, out = o + 0.2, y0 = 28.0, w = pane(u - 0.54, u + 0.54, 28.1, 29.2, [u], { frame: 0.055 });
  m.wall(f, { u0: a, u1: b, o, y0: y0 - 0.1, top: [[a, ea(0.8) - 0.05], [u, top - 0.05], [b, ea(0.8) - 0.05]], look: near ? SHADOW : BOARDS, holes: some ? [w] : [] }); const span = (y) => { const t = Math.min(0.8, (top - 0.08 - y) / rise); return [u - t, u + t]; }; if (near) shiplap(m, f, { o, y0: y0 + 0.02, y1: top - 0.14, span, holes: [{ ...w, u0: w.u0 - 0.02, u1: w.u1 + 0.02, y0: w.y0 - 0.05, y1: w.y1 + 0.02 }] }, BOARDS, { high: 0.098, thick: 0.016, seed: u, vary: 0.02 });
  if (fine) { block(m, f, w.u0 - 0.05, w.u1 + 0.05, o, o + 0.06, w.y0 - 0.05, w.y0, UPVC, { c: 0.008 }); m.box(f, a - 0.02, b + 0.02, o, o + 0.03, y0 - 0.04, y0 + 0.02, UPVC, { under: true }); m.flat(f, [[a - 0.1, o, y0 - 0.02], [b + 0.1, o, y0 - 0.02], [b + 0.1, o + 0.17, roof(o + 0.17) + 0.02], [a - 0.1, o + 0.17, roof(o + 0.17) + 0.02]], [0, FALL, 1], LEAD); }
  for (const s of [-1, 1]) {
    const g = f.across(u + s * 0.8, 0, s), k = s > 0 ? -1 : 1, back = (y) => down(y) - 0.05, hi = ea(0.8) - 0.05; m.flat(g, [[k * o, 0, y0 - 0.1], [k * o, 0, hi], [k * back(hi), 0, hi]], [0, 1, 0], near ? SHADOW : BOARDS); if (near) shiplap(m, g, { y0: y0, y1: hi, span: (y) => { const e = [k * o, k * Math.min(o, back(y) - 0.02)]; return [Math.min(...e), Math.max(...e)]; } }, BOARDS, { high: 0.098, thick: 0.016, seed: u + s, vary: 0.02 });
    const r = f.across(u, 0, s), y = (v) => top - (v * rise) / Math.hypot(1, rise), far = (v) => back(y(v)), foot = [lip, top - lip * rise]; slates(m, r, { left: s < 0 ? far : () => -out, right: s < 0 ? () => out : (v) => -far(v), top: [0, top], foot, seed: u + s * 3, gauge: 0.18 }); if (!some) continue;
    barge(m, f, [u, top], [u + s * lip, foot[1]], out - 0.02, 0.13, UPVC, o); m.box(f, Math.min(u + s * 0.8, u + s * (lip - 0.02)), Math.max(u + s * 0.8, u + s * (lip - 0.02)), back(foot[1]), out - 0.03, foot[1] - 0.14, foot[1] - 0.01, UPVC, { under: true }); if (near) { m.box(f, Math.min(u + s * 0.8, u + s * lip), Math.max(u + s * 0.8, u + s * lip), out - 0.03, out, foot[1] - 0.2, foot[1] + 0.06, UPVC, { under: true }); m.mesh.bar(f.at(u, far(0) + 0.02, top + 0.02), f.at(u + s * lip, back(foot[1]) + 0.03, foot[1] + 0.04), 0.013, LEAD, 5); }
  }
  if (fine) { const p = f.at(u, down(top), 0); ridge(m, new Frame(p[0], p[2], ...f.n), 0, out - down(top), 0, top + 0.035, rise, CAP, { r: 0.075, long: 0.4 }); cap(m, u, out, top + 0.02, 0.11); }
}

export const CARNTOP = { 992580445: (mesh, level, b, Maker) => { const m = new Maker(mesh, level); house(m); garden(m, F); } };

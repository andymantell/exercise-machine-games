// What lies and stands on a working quay or in a farmyard: pallets, lobster pots, tanks.
import LETTERS from '../made/letters.gen.js';
import { chance, timber } from '../kit.js';
import { gigLines, stations } from '../../boats/gigs/lines.js';
import { gloss, of, tint, turnedAt } from './basics.js';

const WOOD = [0xa58a62, 0x947a56, 0xb39a72], BLUE = [0x24508c, 0x1f4680, 0x2c5a98];
// Pallets stacked `high` deep, their long side along u: u, o the middle of the stack, y its foot. paints: hex colours, one picked for each
export function pallets(m, f, u, o, y, { high = 12, l = 1.2, w = 1.0, paints = [...BLUE, ...BLUE, 0x8c3428, ...WOOD], turn = 0, seed = 1 } = {}) {
  const T = 0.144, near = m.level > 2; if (m.level < 1) { m.box(f, u - l / 2, u + l / 2, o - w / 2, o + w / 2, y, y + high * T, of('boards', paints[0]), { back: true }); return; }
  if (m.level < 2) { for (let i = 0; i < high; i += 4) { const e = (chance(seed + i) - 0.5) * 0.08; m.box(f, u + e - l / 2, u + e + l / 2, o - w / 2, o + w / 2, y + i * T, y + Math.min(high, i + 4) * T, of('boards', paints[Math.floor(chance(seed + i * 4.1) * paints.length)]), { back: true }); } return; } // single pallets are too thin to be drawn from there
  for (let i = 0; i < high; i++) {
    const s = seed + i * 4.1, hex = paints[Math.floor(chance(s) * paints.length)], a = turn + (chance(s + 1) - 0.5) * 0.05, c = Math.cos(a), k = Math.sin(a), du = (chance(s + 2) - 0.5) * 0.06, dp = (chance(s + 3) - 0.5) * 0.06, way = ([p, q, h]) => [u + du + c * p - k * q, o + dp + k * p + c * q, y + i * T + h];
    const b = (p0, p1, q0, q1, h0, h1, j = 0) => { const look = timber(f, hex, 'u', s + j), tone = 0.8 + 0.35 * chance(s + j * 2.3), q = { ...look, color: look.color.map((v) => v * tone) }, P = (x, z, h) => way([x, z, h]); for (const [pts, n] of [[[P(p0, q1, h0), P(p1, q1, h0), P(p1, q1, h1), P(p0, q1, h1)], [-k, c, 0]], [[P(p0, q0, h0), P(p1, q0, h0), P(p1, q0, h1), P(p0, q0, h1)], [k, -c, 0]], [[P(p0, q0, h0), P(p0, q1, h0), P(p0, q1, h1), P(p0, q0, h1)], [-c, -k, 0]], [[P(p1, q0, h0), P(p1, q1, h0), P(p1, q1, h1), P(p1, q0, h1)], [c, k, 0]], [[P(p0, q0, h1), P(p1, q0, h1), P(p1, q1, h1), P(p0, q1, h1)], [0, 0, 1]]]) m.flat(f, pts, n, q); if (i) m.flat(f, [P(p0, q0, h0), P(p1, q0, h0), P(p1, q1, h0), P(p0, q1, h0)], [0, 0, -1], q); };
    if (!near) { b(-l / 2, l / 2, -w / 2, w / 2, 0.1, 0.144); for (const q of [-1, 0, 1]) b(-l / 2, l / 2, q * (w / 2 - 0.05) - 0.05, q * (w / 2 - 0.05) + 0.05, 0, 0.1, q); continue; }
    for (const q of [-1, 0, 1]) { const v = q * (w / 2 - 0.05); b(-l / 2, l / 2, v - 0.05, v + 0.05, 0, 0.022, q + 3); for (const p of [-1, 0, 1]) b(p * (l / 2 - 0.07) - 0.07, p * (l / 2 - 0.07) + 0.07, v - 0.05, v + 0.05, 0.022, 0.1, q * 3 + p + 8); }
    for (const p of [-1, 0, 1]) b(p * (l / 2 - 0.07) - 0.07, p * (l / 2 - 0.07) + 0.07, -w / 2, w / 2, 0.1, 0.122, p + 20); for (let j = 0; j < 7; j++) { const v = -w / 2 + 0.05 + ((w - 0.1) * j) / 6; b(-l / 2, l / 2, v - 0.045, v + 0.045, 0.122, 0.144, j + 30); }
  }
}

// Lobster pots stacked in rows: each a bowed cage on a flat base, its frame bound with blue-green rope and dark netting over it. n: [along u, across o, high]; the ends of the pots face along o
export function creels(m, f, u, o, y, { n = [4, 2, 3], wide = 0.5, long = 0.68, tall = 0.4, ropes = [0x2f8f8c, 0x3a9c98, 0x277a7c, 0x5fb0a8, 0xbfc4b4], seed = 1 } = {}) {
  const near = m.level > 2, NET = of('render', 0x1d2624), S = near ? 7 : 4; if (m.level < 1.5) { m.box(f, u - (n[0] * wide) / 2, u + (n[0] * wide) / 2, o - (n[1] * long) / 2, o + (n[1] * long) / 2, y, y + n[2] * tall * 0.94, of('render', 0x2c4442), { back: true }); return; }
  for (let h = 0; h < n[2]; h++) for (let j = 0; j < n[1]; j++) for (let i = 0; i < n[0]; i++) {
    const s = seed + h * 31.7 + j * 11.3 + i * 5.9, c = u + (i - (n[0] - 1) / 2) * wide + (chance(s) - 0.5) * 0.06, q = o + (j - (n[1] - 1) / 2) * long + (chance(s + 1) - 0.5) * 0.06, b = y + h * tall * 0.94 + 0.02, rope = of('render', ropes[Math.floor(chance(s + 2) * ropes.length)]), W = wide * 0.46, lean = (chance(s + 3) - 0.5) * 0.05;
    const hoop = (k, v, g = 1) => { const t = (k / S) * Math.PI; return [c - Math.cos(t) * W * g + lean * Math.sin(t), q + v, b + Math.sin(t) ** 0.7 * tall * 0.9 * g]; }, L = long * 0.47;
    for (let k = 0; k < S; k++) { const a = hoop(k, 0, 0.94), e = hoop(k + 1, 0, 0.94), at = (p, v) => [p[0], q + v, p[2]]; m.flat(f, [at(a, -L), at(e, -L), at(e, L), at(a, L)], [(a[0] + e[0]) / 2 - c, 0, (a[2] + e[2]) / 2 - b], NET); } for (const v of [-L * 0.98, L * 0.98]) m.flat(f, Array.from({ length: S + 1 }, (_, k) => hoop(k, v, 0.94)), [0, Math.sign(v), 0], NET);
    if (!near) continue; for (const v of [-L, 0, L]) { for (let k = 0; k < S; k++) m.mesh.bar(f.at(...hoop(k, v)), f.at(...hoop(k + 1, v)), 0.012, rope, 4); m.mesh.bar(f.at(...hoop(0, v)), f.at(...hoop(S, v)), 0.012, rope, 4); } for (const k of [0, 3, S]) m.mesh.bar(f.at(...hoop(k, -L)), f.at(...hoop(k, L)), 0.011, rope, 4);
    for (const v of [-L, L]) for (let k = 1; k < S; k += 1) { const a = hoop(k, v, 0.99), e = hoop((k + 3) % S, v, 0.99); m.mesh.bar(f.at(...a), f.at(...e), 0.003, of('render', 0x6a9a94), 3); } // the mesh of its ends
  }
}

// A tank of galvanised steel, open on top, with a rolled rim: from u0 to u1, o0 to o1, y0 to its rim at y1
export function steelTank(m, f, u0, u1, o0, o1, y0, y1, look = of('render', 0xa3adb2)) {
  if (m.level < 1) return; const w = 0.02, inn = { back: true }; for (const r of [[u0, u1, o0, o0 + w], [u0, u1, o1 - w, o1], [u0, u0 + w, o0, o1], [u1 - w, u1, o0, o1]]) m.box(f, ...r, y0, y1, look, inn);
  for (const r of [[u0 - 0.02, u1 + 0.02, o0 - 0.03, o0 + 0.03], [u0 - 0.02, u1 + 0.02, o1 - 0.03, o1 + 0.03], [u0 - 0.03, u0 + 0.03, o0, o1], [u1 - 0.03, u1 + 0.03, o0, o1]]) m.box(f, ...r, y1 - 0.03, y1 + 0.01, look, { back: true, under: true }); m.box(f, u0, u1, o0, o1, y0, y0 + (y1 - y0) * 0.35, of('concrete', 0x59625c));
}

const INWALE = of('boards', 0xb08d5e), INSIDE = of('boards', 0xc9b48c), CHOCK = of('boards', 0x6b5a48), TYRE = of('render', 0x26262a);
// A pilot gig drawn up ashore, to the lines of the gigs that race (boats/gigs/lines.js): her sternpost at `stern` and her stem at `bow`, each [x, z, height of the keel]. hull, band: her paint below and on the top plank; name: of her
// letters (kit/lettering.js) on both bows, `high` tall. She sits on a small trolley. cover: the colour of a cloth over her, instead of her thwarts.
export function drawnGig(m, stern, bow, { beam = 1.5, hull = 0x2a74cc, band = 0xf1f1ee, name = null, high = 0.2, from = 0.9, letters = 0xf2f2ec, cover = null } = {}) {
  const dx = bow[0] - stern[0], dz = bow[1] - stern[1], run = Math.hypot(dx, dz), L = Math.hypot(run, bow[2] - stern[2]), F = [dx / L, (bow[2] - stern[2]) / L, dz / L], S = [dz / run, 0, -dx / run], U = [F[1] * S[2] - F[2] * S[1], F[2] * S[0] - F[0] * S[2], F[0] * S[1] - F[1] * S[0]].map((v, i, w) => (w[1] < 0 ? -v : v));
  const lines = gigLines({ length: L, beam, draught: 0.3 }), at = (x, y, z) => [0, 1, 2].map((i) => [stern[0], stern[2], stern[1]][i] + S[i] * x + U[i] * y + F[i] * (z + L / 2)), near = m.level > 2, n = near ? 30 : m.level > 1 ? 16 : 8, rows = near ? 13 : m.level > 1 ? 6 : 3, p = [], q = [];
  const face = (pts, out, look) => { const [a, b, c] = pts, e = b.map((v, i) => v - a[i]), h = c.map((v, i) => v - a[i]), k = [e[1] * h[2] - e[2] * h[1], e[2] * h[0] - e[0] * h[2], e[0] * h[1] - e[1] * h[0]], o = [0, 1, 2].map((i) => S[i] * out[0] + U[i] * out[1] + F[i] * out[2]); m.mesh.poly(k[0] * o[0] + k[1] * o[1] + k[2] * o[2] < 0 ? pts.slice().reverse() : pts, look); };
  const PAINT = gloss(hull), BAND = gloss(band), on = (s, t, v, d = 0) => { lines.P(t, v, p); if (d) lines.N(t, v, q); return at(s * (p[0] + (d ? q[0] * d : 0)), p[1] + (d ? q[1] * d : 0), p[2] + (d ? q[2] * d : 0)); };
  for (const s of [1, -1]) for (let i = 0; i < n; i++) for (let k = 0; k < rows; k++) { const a = i / n, b = (i + 1) / n, c = k / rows, e = (k + 1) / rows, lap = near && k ? 0.009 : 0, look = k === rows - 1 && m.level > 1 ? BAND : PAINT; lines.N((a + b) / 2, (c + e) / 2, q); const out = [s * q[0], q[1], q[2]]; face([on(s, a, c, lap), on(s, b, c, lap), on(s, b, e), on(s, a, e)], out, look); }
  const end = [1, 0.75, 0.5, 0.25, 0].map((v) => on(1, 0, v)), far = [0, 0.25, 0.5, 0.75, 1].map((v) => on(-1, 0, v)); face([...end, ...far], [0, 0, -1], PAINT); // the transom
  if (cover !== null || m.level < 2) { const look = of('render', cover ?? hull), N = Math.min(n, 16), top = (s, t) => { lines.P(t, 1, p); return at(s * (p[0] + 0.02), p[1] + 0.015, p[2]); }, mid = (t) => { lines.P(t, 1, p); return at(0, p[1] + (cover === null ? 0 : 0.14 * Math.sin(Math.PI * Math.min(1, t * 1.02)) + 0.03), p[2]); }; for (let i = 0; i < N; i++) for (const s of [1, -1]) face([top(s, i / N), top(s, (i + 1) / N), mid((i + 1) / N), mid(i / N)], [0, 1, 0], look); } else {
    for (const s of [1, -1]) for (let i = 0; i < n; i++) { const a = i / n, b = (i + 1) / n; for (let k = 0; k < 4; k++) { const c = 0.12 + k * 0.22, e = c + 0.22; lines.N((a + b) / 2, c + 0.11, q); face([on(s, a, c, -0.025), on(s, b, c, -0.025), on(s, b, e, -0.025), on(s, a, e, -0.025)], [-s * q[0], -q[1], -q[2]], INSIDE); } face([on(s, a, 1, 0.02), on(s, b, 1, 0.02), on(s, b, 1, -0.05), on(s, a, 1, -0.05)], [0, 1, 0], i % 1 ? INWALE : BAND); }
    const plank = (z, y, d, look = INWALE) => { const h = lines.halfAt(z, y) - 0.02, c = [[-h, y, z - d], [h, y, z - d], [h, y, z + d], [-h, y, z + d]]; face(c.map((v) => at(...v)), [0, 1, 0], look); face([[-h, y, z - d], [h, y, z - d], [h, y - 0.03, z - d], [-h, y - 0.03, z - d]].map((v) => at(...v)), [0, 0, -1], look); face([[-h, y, z + d], [h, y, z + d], [h, y - 0.03, z + d], [-h, y - 0.03, z + d]].map((v) => at(...v)), [0, 0, 1], look); };
    const { bowThwart, seats, cox } = stations(L); for (const z of [bowThwart, ...seats, cox]) plank(z, 0.5, 0.1); for (let z = -3.9; z < 3.6; z += 0.5) plank(z + 0.25, 0.2, 0.25, INSIDE); // thwarts and bottom boards
  }
  if (name && m.level > 1) { const [w, t] = LETTERS[name], k = high / 1000, LET = gloss(letters); for (const s of [1, -1]) for (let i = 0; i < t.length; i += 6) { const pts = [0, 2, 4].map((j) => { const along = t[i + j] * k, y = t[i + j + 1] * k, b = from - (s > 0 ? along : w * k - along) / L, v0 = lines.sAt(b, lines.sheer(b) * 0.92 - 0.085 - high); return on(s, b, v0 + (lines.sAt(b, lines.sheer(b) * 0.92 - 0.085) - v0) * (y / high), 0.016); }); lines.N(from, 0.7, q); face(pts, [s * q[0], q[1], q[2]], LET); } }
  if (m.level > 1) { for (const z of [-L * 0.22, L * 0.2]) for (const s of [1, -1]) m.mesh.bar(at(s * 0.06, 0.02, z), at(s * 0.52, -0.02, z), 0.05, CHOCK, 5); const a = at(-0.72, 0.02, 0), b = at(0.72, 0.02, 0); m.mesh.bar(a, b, 0.03, CHOCK, 6); for (const s of [1, -1]) m.mesh.bar(at(s * 0.66, 0.06, 0), at(s * 0.82, 0.06, 0), 0.19, TYRE, near ? 16 : 8); }
}

const ALLOY = of('concrete', 0xc9c4b8), WIRE = of('concrete', 0x8b8a86);
// A dinghy's bare mast of `high` metres from its foot [x, y, z], leaning (dx, dz) at its head, with a wire to each of `stays` ([x, y, z]) from near the top; boom: a place its boom reaches to.
export function bareMast(m, foot, high, { lean = [0, 0], stays = [], boom = null, r = 0.034, look = ALLOY } = {}) {
  if (m.level < 1) return; const P = (k) => [foot[0] + lean[0] * k, foot[1] + high * k, foot[2] + lean[1] * k], near = m.level > 2; m.mesh.bar(P(0), P(1), m.level > 1 ? r : r * 1.6, look, near ? 9 : 4); if (m.level < 2) return;
  for (const s of stays) m.mesh.bar(P(0.82), s, near ? 0.004 : 0.008, WIRE, 3); if (boom) m.mesh.bar(P(0.16), boom, r * 0.8, look, near ? 7 : 4);
  if (near) { const q = P(0.985); m.mesh.bar([q[0] - 0.06, q[1], q[2]], [q[0] + 0.06, q[1], q[2]], 0.012, WIRE, 4); }
}

const SLAB = of('concrete', 0x827b6e), SLABSIDE = of('concrete', 0x6f685c);
// A concrete slip from a quay's top down a beach: fall: [u, y] down it from its head; right, left: u => o, its two edges; deep: how far its side walls go down under it; worn: the look of its foot, below `wet`, where the tide keeps it dark and green (P240, P1115, P536).
export function slipway(m, f, { fall, right, left, deep = 1.4, look = SLAB, side = SLABSIDE, worn = of('concrete', 0x767161), wet = 1.6 }) {
  const pts = []; for (let i = 1; i < fall.length; i++) { const [a, p] = fall[i - 1], [b, q] = fall[i], n = m.level > 1 ? Math.ceil((b - a) / 1.5) : 1; for (let k = 0; k < n; k++) pts.push([a + ((b - a) * k) / n, p + ((q - p) * k) / n]); } pts.push(fall.at(-1));
  for (let i = 1; i < pts.length; i++) {
    const [a, p] = pts[i - 1], [b, q] = pts[i], ra = right(a), rb = right(b), la = left(a), lb = left(b), s = m.level > 2 ? 0.94 + 0.12 * chance(i * 3.7) : 1, c = (q < wet ? worn : look), slab = { ...c, color: c.color.map((v) => v * s) };
    m.flat(f, [[a, la, p], [b, lb, q], [b, rb, q], [a, ra, p]], [(p - q) / (b - a), 0, 1], slab); m.flat(f, [[a, ra, p - deep], [b, rb, q - deep], [b, rb, q], [a, ra, p]], [0, 1, 0], side); m.flat(f, [[b, lb, q - deep], [a, la, p - deep], [a, la, p], [b, lb, q]], [0, -1, 0], side);
  }
  const [b, q] = pts.at(-1); m.flat(f, [[b, left(b), q - deep], [b, right(b), q - deep], [b, right(b), q], [b, left(b), q]], [1, 0, 0], side);
}

const TREAD = of('concrete', 0x9b9283), CHEEK = of('concrete', 0xa69d8c);
// Steps down a sea wall between two sloping walls of concrete: u from a to b between the walls, from y1 at o1 out and down to y0 at o0; cheek: how thick the walls are, up: how high they stand over the steps (P536, P1115).
export function cheekedSteps(m, f, [a, b], [o1, y1], [o0, y0], { n = 13, cheek = 0.28, up = 0.22, deep = 1.2, look = TREAD, wall = CHEEK } = {}) {
  for (const [p, q] of [[a - cheek, a], [b, b + cheek]]) { m.flat(f, [[p, o1, y1 + up], [q, o1, y1 + up], [q, o0, y0 + up], [p, o0, y0 + up]], [0, (y1 - y0) / (o0 - o1), 1], wall); for (const [u, w] of [[p, -1], [q, 1]]) m.flat(f, [[u, o1, y0 - deep], [u, o0, y0 - deep], [u, o0, y0 + up], [u, o1, y1 + up]], [w, 0, 0], wall); m.flat(f, [[p, o0, y0 - deep], [q, o0, y0 - deep], [q, o0, y0 + up], [p, o0, y0 + up]], [0, 1, 0], wall); }
  if (m.level < 2) { m.flat(f, [[a, o1, y1], [b, o1, y1], [b, o0, y0], [a, o0, y0]], [0, (y1 - y0) / (o0 - o1), 1], look); return; }
  for (let i = 0; i < n; i++) { const p = o1 + ((o0 - o1) * i) / n, q = o1 + ((o0 - o1) * (i + 1)) / n, y = y1 - ((y1 - y0) * (i + 1)) / n; m.box(f, a, b, p, q, y - 0.4, y, { ...look, color: look.color.map((v) => v * (0.92 + 0.14 * chance(i * 2.9))) }); }
}

const TANKBROWN = of('render', 0x5e3229), BLOCKS = of('concrete', 0x8f8a80);
// A plastic oil tank behind a house, ribbed and wider at its shoulder than its foot, a dark lid on top, on a slab over concrete blocks: u, o its middle, y the ground, up: how high it is lifted (P1115, P240).
export function oilTank(m, f, u, o, y, { l = 1.35, w = 1.0, high = 1.15, up = 0.6, look = TANKBROWN, lean = 0.1 } = {}) {
  const a = y + up, b = a + high, g = (s, t) => [[u - l / 2 + s, o - w / 2 + s, t], [u + l / 2 - s, o - w / 2 + s, t], [u + l / 2 - s, o + w / 2 - s, t], [u - l / 2 + s, o + w / 2 - s, t]], low = g(lean, a), shoulder = g(0, b - 0.16), top = g(0.14, b), out = [[0, -1, 0], [1, 0, 0], [0, 1, 0], [-1, 0, 0]];
  for (let i = 0; i < 4; i++) { const j = (i + 1) % 4; m.flat(f, [low[i], low[j], shoulder[j], shoulder[i]], out[i], look); m.flat(f, [shoulder[i], shoulder[j], top[j], top[i]], [out[i][0], out[i][1], 1], look); } m.flat(f, top, [0, 0, 1], look);
  if (m.level < 2) { m.box(f, u - l / 2 + lean, u + l / 2 - lean, o - w / 2 + lean, o + w / 2 - lean, y - 0.2, a, BLOCKS); return; }
  m.box(f, u - l / 2, u + l / 2, o - w / 2, o + w / 2, a - 0.08, a, BLOCKS, { under: true, back: true }); for (const s of [-1, 1]) m.box(f, u + s * (l / 2 - 0.2) - 0.11, u + s * (l / 2 - 0.2) + 0.11, o - w / 2 + 0.04, o + w / 2 - 0.04, y - 0.2, a - 0.08, BLOCKS, { back: true });
  for (let k = 1; k < 5; k++) { const t = k / 5, h = a + (high - 0.16) * t, e = lean * (1 - t) - 0.018; m.box(f, u - l / 2 + e, u + l / 2 - e, o - w / 2 + e, o + w / 2 - e, h - 0.03, h + 0.03, look, { under: true, back: true }); } const [x, , z] = f.at(u + l * 0.18, o, 0); m.mesh.lathe({ x, z, sides: 10, rings: [[0.16, b], [0.16, b + 0.06], [0.01, b + 0.08]], ...gloss(0x1e1f20, 'black') });
}

// A small open boat laid up ashore (P135): her stern at -long/2 and bow at +long/2 of a frame turned by `turn` at u, o, her keel (or, `over`, turned upside down, her gunwale) at y. tail: how much of her beam the transom keeps;
// wrap: shrink-wrapped for the winter in white sheet drawn tight over her console, as high over the gunwale as `wrap` says.
export function laidUpBoat(m, f, u, o, y, { long = 4, beam = 1.5, deep = 0.55, turn = 0, over = false, tail = 0.8, look = of('render', 0xdfe2e2), inside = of('render', 0x8c8577), rail = look, wrap = 0, chocks = true, seed = 1 } = {}) {
  if (m.level < 1) { if (long > 4.5) { const g = turnedAt(f, u, o, turn); for (const [a, b, w] of [[-0.5, 0.1, 0.9], [0.1, 0.38, 0.6]]) m.box(g, a * long, b * long, (-beam / 2) * w, (beam / 2) * w, y, y + deep + 0.16 + wrap * (a < 0 ? 0.95 : 0.6), look, { back: true }); } return; } const g = turnedAt(f, u, o, turn), near = m.level > 2, N = near ? 14 : m.level > 1 ? 8 : 5, M = near ? 6 : 3, lift = chocks && !over ? 0.16 : 0;
  const w = (t) => (beam / 2) * (t < 0.42 ? tail + (1 - tail) * Math.sin((t / 0.42) * 1.5708) : Math.max(0, Math.cos(((t - 0.42) / 0.58) * 1.5708)) ** 0.95), rake = (t, s) => long * 0.07 * s * t ** 4, keel = (t) => (t > 0.72 ? deep * 0.95 * ((t - 0.72) / 0.28) ** 2.4 : 0), sheer = (t) => deep * (1 + 0.28 * Math.max(0, (t - 0.35) / 0.65) ** 2), top = deep * 1.0;
  const P = (t, s, side, k = 1) => { const q = s * 1.5708, h = keel(t) + (sheer(t) - keel(t)) * (1 - Math.cos(q)) ** 0.85; return [(t - 0.5) * long + rake(t, s), side * w(t) * Math.sin(q) ** 0.75 * k, over ? y + top - h : y + lift + h]; }, skin = (p, out, l) => m.flat(g, p, out, l);
  for (const side of [-1, 1]) for (let i = 0; i < N; i++) for (let j = 0; j < M; j++) { const a = i / N, b = (i + 1) / N, c = j / M, d = (j + 1) / M, p = [P(a, c, side), P(b, c, side), P(b, d, side), P(a, d, side)], up = (1 - (c + d) / 2) * (over ? 1 : -1), out = [b > 0.72 ? 0.5 * b : 0, side * (0.25 + (c + d) / 2), up], band = tint(look, seed + j * 2.1, near ? 0.07 : 0); skin(p, out, band); if (!over && !wrap) skin(p, out.map((v) => -v), inside); }
  const stern = [...Array.from({ length: M + 1 }, (_, j) => P(0, 1 - j / M, -1)), ...Array.from({ length: M }, (_, j) => P(0, (j + 1) / M, 1))]; skin(stern, [-1, 0, 0], look); if (!over && !wrap) skin(stern, [1, 0, 0], inside);
  if (m.level > 1) { for (const side of [-1, 1]) for (let i = 0; i < N; i++) m.mesh.bar(g.at(...P(i / N, 1, side)), g.at(...P((i + 1) / N, 1, side)), 0.022, rail, near ? 5 : 3); if (!wrap) for (let i = 0; i < N; i++) m.mesh.bar(g.at(...P(i / N, 0, 1)), g.at(...P((i + 1) / N, 0, 1)), 0.02, look, 4); }
  if (!over && !wrap && m.level > 1) for (const t of [0.12, 0.4, 0.66]) { const h = y + lift + deep * 0.72; m.box(g, (t - 0.5) * long - 0.1, (t - 0.5) * long + 0.1, -w(t) * 0.93, w(t) * 0.93, h, h + 0.03, tint(inside, t * 9, 0.3), { under: true, back: true }); }
  if (chocks && !over && m.level > 1) for (const t of [0.22, 0.62]) m.box(g, (t - 0.5) * long - 0.1, (t - 0.5) * long + 0.1, -beam * 0.3, beam * 0.3, y - 0.05, y + lift + 0.03, of('boards', 0x857762), { back: true });
  if (!wrap) return; // the sheet: up from the gunwale to a narrow top, highest over the console, falling to bow and stern
  const H = (t) => wrap * (t < 0.3 ? 0.3 + 0.7 * (t / 0.3) ** 0.7 : t < 0.5 ? 1 : 1 - 0.86 * ((t - 0.5) / 0.5) ** 0.75), Q = (t, s, side) => { const e = P(t, 1, side), k = 1 - 0.68 * s ** 1.3; return [e[0], e[1] * k, e[2] - 0.06 * (1 - s) + H(t) * Math.sin(s * 1.5708) ** 0.9]; }, K = near ? 4 : 2, n = Math.max(N, 8), cloth = (i, j) => tint(of('render', 0xeeefee), seed + i * 1.7 + j * 3.1, near ? 0.06 : 0);
  for (let i = 0; i < n; i++) { const a = i / n, b = (i + 1) / n; for (const side of [-1, 1]) for (let j = 0; j < K; j++) skin([Q(a, j / K, side), Q(b, j / K, side), Q(b, (j + 1) / K, side), Q(a, (j + 1) / K, side)], [0, side, 0.3 + j / K], cloth(i, j)); skin([Q(a, 1, -1), Q(b, 1, -1), Q(b, 1, 1), Q(a, 1, 1)], [0, 0, 1], cloth(i, 9)); }
  skin([Q(0, 0, -1), Q(0, 1, -1), Q(0, 1, 1), Q(0, 0, 1)], [-1, 0, 0], cloth(0, 5)); { const c = (0.4 - 0.5) * long, z = P(0.4, 1, 1)[2] + wrap * 0.98; for (const [r, h0, h1] of [[0.34, 0, 0.26]]) m.box(g, c - r * 1.2, c + r * 1.2, -r, r, z + h0, z + h1, cloth(3, 2), { back: true }); } // the sheet stands up over what is on the console
}
// A small box trailer, its drawbar along +u (P135): galvanised sides, a red triangle either end of its tail, one wheel a side under a guard.
export function boxTrailer(m, f, u, o, y, turn = 0, { long = 1.7, wide = 1.1, look = gloss(0xaab0b4, 'grey', 150) } = {}) {
  if (m.level < 1) return; const g = turnedAt(f, u, o, turn), L = long / 2, W = wide / 2, B = (a, b, c, d, e, h, l = look) => m.box(g, a, b, c, d, y + e, y + h, l, { under: true, back: true }); if (m.level < 2) { B(-L, L, -W, W, 0.35, 0.78); return; }
  B(-L, L, -W, W, 0.4, 0.44); for (const s of [-1, 1]) { B(-L, L, s * W - 0.015, s * W + 0.015, 0.4, 0.78); B(s * L - 0.015, s * L + 0.015, -W, W, 0.4, 0.78); const a = g.at(0, s * (W + 0.06), y + 0.26), b = g.at(0, s * (W + 0.2), y + 0.26); m.mesh.bar(a, b, 0.26, gloss(0x1d1e20, 'black', 200), 16); m.mesh.bar(a.map((v, i) => v + (b[i] - v) * -0.05), b.map((v, i) => v + (v - a[i]) * 0.05), 0.14, look, 10); B(-0.3, 0.3, s * (W + 0.13) - 0.1, s * (W + 0.13) + 0.1, 0.54, 0.56); m.flat(g, [[-L - 0.02, s * (W - 0.2) - 0.09, y + 0.5], [-L - 0.02, s * (W - 0.2) + 0.09, y + 0.5], [-L - 0.02, s * (W - 0.2), y + 0.66]], [-1, 0, 0], gloss(0xb3261e, 'red')); }
  m.mesh.bar(g.at(L, 0, y + 0.4), g.at(L + 0.95, 0, y + 0.4), 0.03, look, 6); m.mesh.bar(g.at(L + 0.75, 0, y + 0.42), g.at(L + 0.75, 0, y), 0.025, look, 6);
}

// A small steel storage container (P150, P151), its middle at u, o: ribbed sides in a steel frame, a pair of doors with their rods at the end +u, its roof gone to rust. turn: as for the boats above.
export function smallContainer(m, f, u, o, y, { long = 2.43, wide = 2.2, high = 2.26, turn = 0, look = gloss(0x24507e, 'blue', 170), roof = of('concrete', 0x8a7a70) } = {}) {
  const g = turnedAt(f, u, o, turn), L = long / 2, W = wide / 2, dark = { ...look, color: look.color.map((v) => v * 0.72) }, all = { under: true, back: true }; m.box(g, -L + 0.03, L - 0.03, -W + 0.03, W - 0.03, y, y + high - 0.02, look, { back: true }); m.box(g, -L, L, -W, W, y + high - 0.02, y + high, roof, all); if (m.level < 2) return;
  for (const p of [-1, 1]) for (const q of [-1, 1]) m.box(g, p > 0 ? L - 0.1 : -L, p > 0 ? L : -L + 0.1, q > 0 ? W - 0.1 : -W, q > 0 ? W : -W + 0.1, y, y + high - 0.02, look, all); for (const h of [y, y + high - 0.12]) { for (const q of [-1, 1]) m.box(g, -L, L, q > 0 ? W - 0.05 : -W, q > 0 ? W : -W + 0.05, h, h + 0.1, look, all); for (const p of [-1, 1]) m.box(g, p > 0 ? L - 0.05 : -L, p > 0 ? L : -L + 0.05, -W, W, h, h + 0.1, look, all); }
  const n = Math.round(long / 0.28); for (let i = 1; i < n; i++) for (const q of [-1, 1]) { const c = -L + (long * i) / n; m.box(g, c - 0.05, c + 0.05, q > 0 ? W - 0.03 : -W + 0.022, q > 0 ? W - 0.022 : -W + 0.03, y + 0.1, y + high - 0.12, dark, { back: true }); } const k = Math.round(wide / 0.28); for (let i = 1; i < k; i++) { const c = -W + (wide * i) / k; m.box(g, -L + 0.022, -L + 0.03, c - 0.05, c + 0.05, y + 0.1, y + high - 0.12, dark, { back: true }); }
  m.box(g, L - 0.03, L - 0.02, -0.012, 0.012, y + 0.1, y + high - 0.12, of('render', 0x17191b), all); for (const q of [-0.72, -0.3, 0.3, 0.72]) m.mesh.bar(g.at(L, q * W, y + 0.08), g.at(L, q * W, y + high - 0.1), 0.02, gloss(0x8d9296, 'grey'), 6);
}

const SIGNAL = gloss(0xb8301f, 'red', 150);
// A road works' barrier of moulded red plastic, standing by itself: a frame with two bars across, a white reflecting board on the upper, a foot at each end (the yard at Old Town, P701). u, o: its middle; turn: from u, in radians.
export function plasticBarrier(m, f, u, o, y, { turn = 0, wide = 1.9, high = 1.0, look = SIGNAL, board = gloss(0xe6e3dc) } = {}) {
  if (m.level < 1) return; const g = turnedAt(f, u, o, turn), h = wide / 2, b = (a, c, p, q, d, l = look) => m.box(g, a, c, -d, d, y + p, y + q, l, { under: true, back: true });
  for (const s of [-1, 1]) { const e = s * (h - 0.05); b(e - 0.05, e + 0.05, 0.02, high, 0.03); m.box(g, e - 0.04, e + 0.04, -0.28, 0.28, y, y + 0.06, of('render', 0x2c2c2d), { back: true }); } b(-h + 0.1, h - 0.1, high - 0.08, high, 0.03); b(-h + 0.1, h - 0.1, 0.14, 0.24, 0.03); b(-h + 0.1, h - 0.1, 0.5, 0.58, 0.03); if (m.level > 1) b(-h + 0.14, h - 0.14, 0.66, 0.84, 0.022, board);
}
// Something heaped under a sheet drawn down to the ground: a low lumpy mound, l by w, `high` at its highest, creased (the yard at Old Town, P701). look: the sheet.
export function sheetedHeap(m, f, u, o, y, { l = 1.6, w = 1.1, high = 0.8, turn = 0, look = of('render', 0x26282b), seed = 1 } = {}) {
  if (m.level < 1) return; const g = turnedAt(f, u, o, turn), N = m.level > 2 ? 14 : 6, M = m.level > 2 ? 9 : 4, at = (i, j) => { const p = (i / N) * 2 - 1, q = (j / M) * 2 - 1, r = Math.min(1, Math.max(Math.abs(p), Math.abs(q))), k = (1 - r ** 3) * (0.72 + 0.28 * Math.sin(p * 2.6 + seed) * Math.cos(q * 2.1 + seed * 1.7)) + 0.07 * (chance(seed + i * 3.1 + j * 7.7) - 0.5) * (r < 1 ? 1 : 0); return [(p * l) / 2, (q * w) / 2, y - 0.04 + high * Math.max(0, k)]; };
  for (let i = 0; i < N; i++) for (let j = 0; j < M; j++) { const q = [at(i, j), at(i + 1, j), at(i + 1, j + 1), at(i, j + 1)], tone = { ...look, color: look.color.map((v) => v * (0.85 + 0.35 * chance(seed + i * 5.3 + j * 2.9))) }, out = [(i + 0.5) / N - 0.5, (j + 0.5) / M - 0.5, 0.8]; m.flat(g, [q[0], q[1], q[2]], out, tone); m.flat(g, [q[0], q[2], q[3]], out, tone); }
}

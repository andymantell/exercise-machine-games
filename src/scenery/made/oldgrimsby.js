// What the houses round the old quay at Old Grimsby, Tresco, are made with: a body under two slopes of any size with its walls, a wing of the same on either side of another house, and their stacks. Used by justhome.js, themoorings.js, oceanview.js and seabreeze.js.
// A frame's u runs along a house's front from its left end as seen from outside, o out from it. Metres over mean sea.
import { PAINTS, block, ridge, timber } from '../kit.js';
import { Frame, lin } from '../parts.js';
import { slated, granite } from '../recipes.js';
import { BLACK, gloss, of, side } from './seagarden.js';

export const SILL = of('slate', 0x50555b), LINE = of('render', 0x8d8578), SHADE = of('boards', 0x4b443c), LEAD = of('render', 0x8f9599), WHITE = PAINTS.white;
export const sash = (u0, u1, y0, y1, paint = WHITE, more) => ({ u0, u1, y0, y1, style: { split: [], grid: [2, 2] }, make: 'sash', paint, frame: 0.075, deep: 0.15, sill: false, ledge: SILL, ajar: false, ...more });
export const pane = (u0, u1, y0, y1, paint = WHITE, more) => ({ u0, u1, y0, y1, style: { split: [] }, make: 'casement', paint, frame: 0.08, deep: 0.1, sill: false, ajar: false, ...more });
export const doors = (u0, u1, y0, y1, paint = WHITE, more) => ({ u0, u1, y0, y1, style: { split: [0.5], grid: [1, 3] }, make: 'casement', paint, frame: 0.1, deep: 0.13, sill: false, ajar: false, ...more });
export const leaf = (u0, u1, y0, y1, paint = WHITE, more) => ({ u0, u1, y0, y1, style: 'door', leaf: 'half', paint, frame: paint, sill: false, deep: 0.13, ...more });
const turned = (s, l) => l.map((h) => ({ ...h, u0: Math.min(s * h.u0, s * h.u1), u1: Math.max(s * h.u0, s * h.u1) })).sort((p, q) => p.u0 - q.u0);

// One wall and what is on it. w: { look } for render or boards, or { stone } for granite; holes; blocks: long stones [u0, u1, y0, y1]; lines: level lines in render; drip: a dark line over each opening.
function lay(m, g, { u0, u1, o = 0, y0, top }, w, s, seed) {
  const fine = m.level > 1, holes = turned(s, w.holes ?? []), blocks = turned(s, (w.blocks ?? []).map(([a, b, p, q]) => ({ u0: a, u1: b, y0: p, y1: q }))), wall = { u0, u1, o, y0, top, holes };
  if (w.growth && m.level > 2) mottled(m, g, wall, w, seed); else if (w.stone && fine) granite(m, g, wall, 'coursed', { ...w.stone, seed, skip: blocks }); else m.wall(g, { ...wall, look: w.stone ? w.stone.look : w.look });
  if (!fine) return;
  for (const b of blocks) block(m, g, b.u0, b.u1, o - 0.1, o + 0.02, b.y0, b.y1, w.block, { c: 0.02 });
  for (const h of holes) { if (h.ledge) m.box(g, h.u0 - 0.06, h.u1 + 0.06, o - 0.1, o + 0.06, h.y0 - 0.055, h.y0, h.ledge, { under: true }); if (w.drip) m.box(g, h.u0 - 0.12, h.u1 + 0.12, o, o + 0.014, h.y1 + 0.05, h.y1 + 0.075, w.drip, { under: true }); }
  for (const y of w.lines ?? []) m.box(g, u0, u1, o, o + 0.012, y, y + 0.025, w.drip ?? LINE, { under: true });
}

// Render with lichen in patches, as on an old stack: in squares whose corners each have their own colour.
function mottled(m, g, { u0, u1, o, y0, top }, { look, growth }, seed) {
  const y1 = top[0][1], n = Math.round((u1 - u0) / 0.11), k = Math.round((y1 - y0) / 0.11), G = growth.map(lin), r = (i, j, s) => { const v = Math.sin(i * 12.9898 + j * 78.233 + s * 37.7) * 43758.5453; return v - Math.floor(v); }, soft = (x, y, s) => { const i = Math.floor(x), j = Math.floor(y), a = x - i, b = y - j; return (r(i, j, s) * (1 - a) + r(i + 1, j, s) * a) * (1 - b) + (r(i, j + 1, s) * (1 - a) + r(i + 1, j + 1, s) * a) * b; };
  const at = (i, j) => [u0 + ((u1 - u0) * i) / n, o, y0 + ((y1 - y0) * j) / k], paint = (i, j) => { const t = Math.max(0, Math.min(1, (soft(i * 0.38, j * 0.38, seed) * 0.7 + soft(i * 0.9, j * 0.9, seed + 3) * 0.45 - 0.5) * 3)), q = G[Math.floor(r(i, j, seed + 5) * G.length)], d = 0.9 + 0.2 * r(i, j, seed + 9); return look.color.map((v, c) => (v + (q[c] - v) * t) * d); };
  for (let i = 0; i < n; i++) for (let j = 0; j < k; j++) { const P = [[i, j], [i + 1, j], [i + 1, j + 1], [i, j + 1]], key = new Map(P.map(([a, b]) => [g.at(...at(a, b)).join(), paint(a, b)])); m.flat(g, P.map(([a, b]) => at(a, b)), [0, 1, 0], { ...look, color: (w) => key.get(w.join()) }); }
}

// A body from u0 to u1. ridge: [o, y]; front, back: { o: its wall, eave: [o, y] }, all on the slates' upper face. walls: { front, back, left, right }, each as `lay` has it, left out where another house stands; the holes of left and right give their places in o.
// An end that is `open` has its boards but no wall, and boards show under the slates. gaps: [u0, u1] each, where a dormer breaks the front slope and the wall under it: the wall stops there at `sill`.
// over: how far its slates stand out at each end; barge: { look, high } boards there. slates: settings of `slated`, for a roof seen from near; cover: the plain one.
export function gabled(m, f, { u0, u1, ridge: [om, ym], front, back, foot, walls, over = [0, 0], gaps, barge, fascia, cover, slates, crest, spout = BLACK, seed = 1 }) {
  const near = m.level > 2, fine = m.level > 1, T = near ? 0.05 : 0.09, steep = (S) => (ym - S.eave[1]) / Math.abs(S.eave[0] - om), y = (o) => ym - steep(o > om ? front : back) * Math.abs(o - om), low = (o) => y(o) - 0.05, a = u0 - over[0], b = u1 + over[1], W = f.back(0, 0), own = near && slates ? 0.05 : 0;
  for (const S of [front, back]) {
    const plain = [S.o, y(S.o) - T - own], short = [S.o - 0.4, y(S.o - 0.4) - T - own], F = S === front, cut = F && gaps, stop = S.o - 0.4, e = cut ? [stop, y(stop)] : S.eave, far = Math.abs(S.eave[0] - S.o); m.roof(f, { u0: a, u1: b, mid: om, ridge: ym - T - own, front: F ? (cut ? short : plain) : null, back: F ? null : plain, cover, eaves: cut ? 0 : far, gutter: !cut, spout, tiles: null });
    if (own) slated(m, f, { left: () => a, right: () => b, top: [om, ym - 0.03], foot: [e[0], e[1] - 0.03], ...slates, seed: seed + S.eave[0] });
    if (cut) { const ends = [a, ...gaps.flat(), b]; for (let i = 0; i < ends.length; i += 2) { m.roof(f, { u0: ends[i], u1: ends[i + 1], mid: stop, ridge: y(stop) - T - own, front: plain, back: null, cover, eaves: far, spout, tiles: null }); if (own) slated(m, f, { left: () => ends[i], right: () => ends[i + 1], top: [stop, y(stop) - 0.03], foot: [S.eave[0], S.eave[1] - 0.03], ...slates, grown: () => 0.03, seed: seed + i }); } }
    if (walls.right?.open) m.flat(f, [[a, om, ym - T - 0.1], [b, om, ym - T - 0.1], [b, S.eave[0], S.eave[1] - T - 0.1], [a, S.eave[0], S.eave[1] - T - 0.1]], [0, 0, -1], walls.right.look);
    if (fascia) { const s = F ? 1 : -1, o = S.o + s * Math.max(0.03, Math.abs(S.eave[0] - S.o) - 0.05); m.box(f, a, b, Math.min(S.o, o), Math.max(S.o, o), y(o) - 0.21, y(o) - 0.07, fascia, { under: true, back: true }); }
  }
  if (crest) { if (near) ridge(m, f, a, b, om, ym + 0.05, steep(front), crest, { r: 0.12, long: 0.42 }); else if (fine) m.box(f, a, b, om - 0.11, om + 0.11, ym - 0.02, ym + 0.07, crest); }
  if (walls.front) lay(m, f, { u0, u1, o: front.o, y0: walls.front.foot ?? foot, top: [[u0, low(front.o)], ...(gaps ?? []).flatMap(([p, q]) => [[p, low(front.o)], [p + 0.002, walls.front.sill], [q - 0.002, walls.front.sill], [q, low(front.o)]]), [u1, low(front.o)]] }, walls.front, 1, seed);
  if (walls.back) lay(m, W, { u0: -u1, u1: -u0, o: -back.o, y0: walls.back.foot ?? foot, top: [[-u1, low(back.o)], [-u0, low(back.o)]] }, walls.back, -1, seed + 3);
  for (const [u, way, w, out] of [[u0, -1, walls.left, over[0]], [u1, 1, walls.right, over[1]]]) {
    if (!w) continue; const { g, s } = side(f, u, way), line = [[back.o, low(back.o)], [om, low(om)], [front.o, low(front.o)]].map(([o, v]) => [s * o, v]).sort((p, q) => p[0] - q[0]);
    if (!w.open) lay(m, g, { u0: line[0][0], u1: line[2][0], y0: w.foot ?? foot, top: line }, w, s, seed + 7 * way);
    const { look, high } = barge ?? { look: w.verge ?? LINE, high: 0.07 }; for (const S of [front, back]) {
      const [e, v] = S.eave; m.flat(g, [[s * om, out + 0.012, ym + 0.01], [s * e, out + 0.012, v + 0.01], [s * e, out + 0.012, v - high], [s * om, out + 0.012, ym - high - 0.02]], [0, 1, 0], look);
      if (out > 0.03) m.flat(g, [[s * om, 0, ym - high + 0.03], [s * e, 0, v - high + 0.05], [s * e, out + 0.012, v - high + 0.05], [s * om, out + 0.012, ym - high + 0.03]], [0, 0, -1], look);
    }
  }
}

// A wing of house f, standing out before it (way 1) or behind it (way -1): its ridge at u `mid`, its walls `half` to either side, from o `from` to `to`. top: its ridge; eave: [how far from mid, y].
// walls: { low, high, end }: the sides towards less and more u (holes in o), and its gable (holes in u).
export function wing(m, f, { way, mid, half, from, to, top, eave, walls, over = 0.1, ...more }) {
  const g = way > 0 ? f.across(mid, 0, -1) : f.across(mid, 0, 1), U = (o) => way * o, O = (u) => (way > 0 ? mid - u : u - mid), runs = (w) => w && { ...w, holes: (w.holes ?? []).map((h) => ({ ...h, u0: Math.min(U(h.u0), U(h.u1)), u1: Math.max(U(h.u0), U(h.u1)) })) }, ends = (w) => w && { ...w, holes: (w.holes ?? []).map((h) => ({ ...h, u0: Math.min(O(h.u0), O(h.u1)), u1: Math.max(O(h.u0), O(h.u1)) })) };
  gabled(m, g, { u0: U(from), u1: U(to), ridge: [0, top], front: { o: half, eave }, back: { o: -half, eave: [-eave[0], eave[1]] }, over: [0, over], walls: { [way > 0 ? 'front' : 'back']: runs(walls.low), [way > 0 ? 'back' : 'front']: runs(walls.high), right: ends(walls.end) }, ...more });
}

// A stack from u0 to u1 and o0 to o1. w: a wall as above; slab: { look, high, hip: how far its top draws in }; pots: [u, o, kind] each, `red` a plain clay pot, `ringed` a tall one with collars, `short` a stub.
const POTS = { red: [[0.13, 0], [0.115, 0.3], [0.14, 0.32], [0.14, 0.38], [0.1, 0.39], [0.02, 0.36]], short: [[0.11, 0], [0.1, 0.12], [0.02, 0.12]], ringed: [[0.13, 0], [0.12, 0.22], [0.15, 0.23], [0.15, 0.28], [0.12, 0.29], [0.12, 0.35], [0.15, 0.36], [0.15, 0.41], [0.12, 0.42], [0.12, 0.48], [0.15, 0.49], [0.15, 0.55], [0.07, 0.6], [0.01, 0.6]] };
export function stack(m, f, { u0, u1, o0, o1, y0, y1 }, w, { look, high = 0.06, hip = 0, over = 0.08 }, pots, clay, seed = 1) {
  const P = [[u0, u1, f, 1, o1], [u0, u1, f.back(0, 0), -1, -o0]], top = (a, b) => [[a, y1], [b, y1]]; for (const [a, b, g, s, o] of P) lay(m, g, { u0: Math.min(s * a, s * b), u1: Math.max(s * a, s * b), o, y0, top: top(Math.min(s * a, s * b), Math.max(s * a, s * b)) }, w, s, seed + s);
  for (const [u, way] of [[u0, -1], [u1, 1]]) { const { g, s } = side(f, u, way), a = Math.min(s * o0, s * o1), b = Math.max(s * o0, s * o1); lay(m, g, { u0: a, u1: b, y0, top: top(a, b) }, w, s, seed + 5 + way); }
  if (m.level < 0.6) return; const Q = (d, y) => [[u0 - d, o1 + d, y], [u1 + d, o1 + d, y], [u1 + d, o0 - d, y], [u0 - d, o0 - d, y]], y2 = y1 + (hip ? 0.08 : high); m.box(f, u0 - over, u1 + over, o0 - over, o1 + over, y1, y2, look, { under: true, back: true });
  if (hip) { const A = Q(over, y2), B = Q(-hip, y1 + high); for (let i = 0; i < 4; i++) m.flat(f, [A[i], A[(i + 1) % 4], B[(i + 1) % 4], B[i]], [[0, 1, 1], [1, 0, 1], [0, -1, 1], [-1, 0, 1]][i], look); m.flat(f, B, [0, 0, 1], look); }
  if (m.level > 1) for (const [u, o, kind] of pots) { const [x, , z] = f.at(u, o, 0); m.mesh.lathe({ x, z, sides: m.level > 2 ? 14 : 6, rings: POTS[kind].map(([r, h]) => [r, y1 + high + h - 0.01]), ...clay }); }
}

// A dish for the television on a wall: u, o where its bracket stands, y its middle, r its half width, turned `way` along the wall.
export function dish(m, f, u, o, y, look, r = 0.34, way = 0.4) {
  const [x, , z] = f.at(u, o + 0.3, 0), d = [f.n[0] + f.t[0] * way, 0.25, f.n[1] + f.t[1] * way], l = Math.hypot(...d), n = d.map((v) => v / l), h = Math.hypot(n[0], n[2]), s = [-n[2] / h, 0, n[0] / h], t = [s[1] * n[2] - s[2] * n[1], s[2] * n[0] - s[0] * n[2], s[0] * n[1] - s[1] * n[0]], N = m.level > 2 ? 20 : 8, ring = (q, k) => Array.from({ length: N }, (_, i) => { const c = Math.cos((i / N) * 6.2832) * q, e = Math.sin((i / N) * 6.2832) * q; return [x + s[0] * c + t[0] * e + n[0] * k, y + t[1] * e + n[1] * k, z + s[2] * c + t[2] * e + n[2] * k]; });
  const A = ring(r, 0.07), B = ring(r * 0.55, 0.01), C = [x, y, z]; for (let i = 0; i < N; i++) { const j = (i + 1) % N; for (const q of [[A[i], A[j], B[j], B[i]], [B[i], B[j], A[j], A[i]], [B[i], B[j], C], [C, B[j], B[i]]]) m.mesh.poly(q, look); } m.mesh.bar(f.at(u, o, y - 0.05), C, 0.025, BLACK, 5); const tip = C.map((v, k) => v + n[k] * r * 1.1 - t[k] * 0.1); m.mesh.bar(C.map((v, k) => v - t[k] * r), tip, 0.01, BLACK, 4); m.mesh.bar(tip, tip.map((v, k) => v - n[k] * 0.09), 0.03, look, 6);
}

// Flagstones inside u0..u1, o0..o1, their tops at y: a bed, and close to each stone by itself.
export function flags(m, f, u0, u1, o0, o1, y, looks, { size = 0.6, deep = 0.5, seed = 1 } = {}) {
  m.box(f, u0, u1, o0, o1, y - deep, y - (m.level > 2 ? 0.012 : 0), m.level > 2 ? of('concrete', 0x5b554b) : looks[0], { back: true }); if (m.level < 3) return;
  const rows = Math.max(1, Math.round((o1 - o0) / size)), d = (o1 - o0) / rows, r = (i, j) => { const v = Math.sin(i * 12.99 + j * 78.23 + seed) * 43758.5; return v - Math.floor(v); };
  for (let j = 0; j < rows; j++) for (let u = u0, i = 0; u < u1 - 0.01; i++) { const w = size * (0.75 + 0.7 * r(i, j)), e = u1 - u - w < 0.25 ? u1 : u + w; m.flat(f, [[u + 0.006, o0 + j * d + 0.006, y], [e - 0.006, o0 + j * d + 0.006, y], [e - 0.006, o0 + (j + 1) * d - 0.006, y], [u + 0.006, o0 + (j + 1) * d - 0.006, y]], [0, 0, 1], looks[Math.floor(r(j, i + 9) * looks.length)]); u = e; }
}

export { gloss };

// Teak furniture gone grey: a table from u0 to u1, and an armchair of upright slats whose sitter looks the way `turn` says (0 out of the wall). slats: false for a cane back.
const turnedAt = (f, u, o, turn) => { const [x, , z] = f.at(u, o, 0), c = Math.cos(turn), s = Math.sin(turn); return new Frame(x, z, f.t[0] * c - f.n[0] * s, f.t[1] * c - f.n[1] * s); };
export function teakTable(m, f, u0, u1, o0, o1, y, hex = 0xa59a88) {
  const W = timber(f, hex, 'u', u0), b = (...a) => m.box(f, ...a, W, { back: true, under: true }), n = m.level > 2 ? Math.round((o1 - o0) / 0.1) : 1, d = (o1 - o0) / n; for (let i = 0; i < n; i++) b(u0, u1, o0 + i * d, o0 + (i + 1) * d - (n > 1 ? 0.008 : 0), y + 0.7, y + 0.735);
  for (const u of [u0 + 0.05, u1 - 0.13]) for (const o of [o0 + 0.05, o1 - 0.13]) b(u, u + 0.08, o, o + 0.08, y, y + 0.7); b(u0 + 0.08, u1 - 0.08, o0 + 0.07, o0 + 0.1, y + 0.61, y + 0.7); b(u0 + 0.08, u1 - 0.08, o1 - 0.1, o1 - 0.07, y + 0.61, y + 0.7);
}
export function teakChair(m, f, u, o, y, turn, hex = 0xa59a88) {
  const g = turnedAt(f, u, o, turn), W = timber(g, hex, 'y', u), b = (...a) => m.box(g, ...a, W, { back: true, under: true }); b(-0.25, 0.25, -0.22, 0.25, y + 0.4, y + 0.44); b(-0.27, 0.27, -0.25, -0.21, y + 0.84, y + 0.93);
  if (m.level < 3) { b(-0.25, 0.25, -0.25, -0.22, y, y + 0.9); return; } for (const p of [-0.28, 0.23]) { b(p, p + 0.05, -0.25, -0.2, y, y + 0.9); b(p, p + 0.05, 0.2, 0.25, y, y + 0.64); b(p - 0.01, p + 0.06, -0.24, 0.28, y + 0.64, y + 0.67); } for (let i = 0; i < 7; i++) b(-0.2 + i * 0.061, -0.165 + i * 0.061, -0.24, -0.215, y + 0.46, y + 0.85); b(-0.23, 0.23, -0.245, -0.21, y + 0.44, y + 0.49);
}
// A whole set: the table, its chairs along both sides and one at either end if `ends`.
export function teakSet(m, f, u0, u1, o0, o1, y, { side: n = 2, ends = true, hex } = {}) {
  teakTable(m, f, u0, u1, o0, o1, y, hex); for (let i = 0; i < n; i++) { const u = u0 + ((u1 - u0) * (i + 0.5)) / n; teakChair(m, f, u, o0 - 0.3, y, 0, hex); teakChair(m, f, u, o1 + 0.3, y, Math.PI, hex); } if (ends) { teakChair(m, f, u0 - 0.32, (o0 + o1) / 2, y, -Math.PI / 2, hex); teakChair(m, f, u1 + 0.32, (o0 + o1) / 2, y, Math.PI / 2, hex); }
}
// A parasol tied up (`shut`) or open, r its half width.
export function parasolAt(m, f, u, o, y, { top = 2.35, r = 1.3, shut = false, look = of('render', 0xded5c0) } = {}) {
  const [x, , z] = f.at(u, o, 0), h = y + top; m.mesh.bar([x, y, z], [x, h + 0.05, z], 0.022, of('boards', 0x8a6f52), 6); m.mesh.lathe({ x, z, sides: 8, rings: [[0.24, y], [0.24, y + 0.05], [0.04, y + 0.08]], ...of('concrete', 0x5d5a55) });
  if (shut) { m.mesh.lathe({ x, z, sides: m.level > 2 ? 10 : 6, rings: [[0.16, h - 1.45], [0.17, h - 1.2], [0.11, h - 0.75], [0.12, h - 0.55], [0.05, h - 0.06], [0.01, h]], ...look }); return; }
  const n = 8, rim = Array.from({ length: n }, (_, i) => [x + Math.cos((i / n) * 6.2832) * r, h - 0.45, z + Math.sin((i / n) * 6.2832) * r]), tip = [x, h, z], dark = { ...look, color: look.color.map((v) => v * 0.7) }; for (let i = 0; i < n; i++) { const a = rim[i], b = rim[(i + 1) % n], d = (p) => [p[0], p[1] - 0.12, p[2]]; m.mesh.poly([a, tip, b], look); m.mesh.poly([a, b, tip], dark); m.mesh.poly([a, b, d(b), d(a)], look); m.mesh.poly([a, d(a), d(b), b], look); }
}

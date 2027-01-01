// Whole bodies of houses: walls of any finish under two slopes of any size, with wings before or behind them, so that a house is a list of its heights, its walls and what is in them.
// A frame's u runs along a house's front from its left end as seen from outside, o out from it. Metres over mean sea.
import { block, ridge } from '../kit.js';
import { lin } from '../parts.js';
import { granite, slated } from '../recipes.js';
import { gloss, of, outward } from './basics.js';
import { uprightBoards } from './walls.js';

const BLACK = gloss(0x24262a, 'black'), LINE = of('render', 0x8d8578);
// Openings given in the front's own u, for a wall seen from behind or the side.
const turned = (s, l) => l.map((h) => ({ ...h, u0: Math.min(s * h.u0, s * h.u1), u1: Math.max(s * h.u0, s * h.u1) })).sort((p, q) => p.u0 - q.u0);

// One wall and what is on it. w: { look } for render or boards, { stone } for granite, or { boards: { tones, wide } } for upright boards laid one by one; holes; blocks: long stones [u0, u1, y0, y1]; lines: level lines in render; drip: a dark line over each opening.
export function dressedWall(m, g, { u0, u1, o = 0, y0, top }, w, s = 1, seed = 1) {
  const fine = m.level > 1, holes = turned(s, w.holes ?? []), blocks = turned(s, (w.blocks ?? []).map(([a, b, p, q]) => ({ u0: a, u1: b, y0: p, y1: q }))), wall = { u0, u1, o, y0, top, holes };
  if (w.boards) uprightBoards(m, g, { ...wall, ...w.boards, seed }); else if (w.growth && m.level > 2) mottled(m, g, wall, w, seed); else if (w.stone && fine) granite(m, g, wall, 'coursed', { ...w.stone, seed, skip: blocks }); else m.wall(g, { ...wall, look: w.stone ? w.stone.look : w.look });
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

// A body from u0 to u1. ridge: [o, y]; front, back: { o: its wall, eave: [o, y] }, all on the slates' upper face. walls: { front, back, left, right }, each as `dressedWall` has it, left out where another house stands; the holes of left and right give their places in o.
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
  if (walls.front) dressedWall(m, f, { u0, u1, o: front.o, y0: walls.front.foot ?? foot, top: [[u0, low(front.o)], ...(gaps ?? []).flatMap(([p, q]) => [[p, low(front.o)], [p + 0.002, walls.front.sill], [q - 0.002, walls.front.sill], [q, low(front.o)]]), [u1, low(front.o)]] }, walls.front, 1, seed);
  if (walls.back) dressedWall(m, W, { u0: -u1, u1: -u0, o: -back.o, y0: walls.back.foot ?? foot, top: [[-u1, low(back.o)], [-u0, low(back.o)]] }, walls.back, -1, seed + 3);
  for (const [u, way, w, out] of [[u0, -1, walls.left, over[0]], [u1, 1, walls.right, over[1]]]) {
    if (!w) continue; const { g, s } = outward(f, u, way), line = [[back.o, low(back.o)], [om, low(om)], [front.o, low(front.o)]].map(([o, v]) => [s * o, v]).sort((p, q) => p[0] - q[0]);
    if (!w.open) dressedWall(m, g, { u0: line[0][0], u1: line[2][0], y0: w.foot ?? foot, top: line }, w, s, seed + 7 * way);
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

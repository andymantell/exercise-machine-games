// Parts the rendered villas of about 1900 above Hugh Town share: raised corner blocks, and canted bays on a painted foot. Belmont and Avoca are made with them, each with its own sizes
// off its own photograph (made/belmont.js, made/avoca.js).
import { block, moulding, outset, segment } from './kit.js';
import { Frame } from './parts.js';

// Blocks standing 2 cm out of a wall's face in courses `high`, long and short by turns. one: a single block; run: up one side `s` of an opening's edge; corner: up the end of a wall.
export function raised(m, f, look, high = 0.3) {
  const one = (a, b, y, z) => (m.level > 2 ? block(m, f, a, b, -0.01, 0.02, y + 0.006, z - 0.006, look, { c: 0.008 }) : m.flat(f, [[a, 0.012, y], [b, 0.012, y], [b, 0.012, z], [a, 0.012, z]], [0, 1, 0], look));
  const run = (a, s, y0, y1, long, short, from = 0) => { for (let i = from, y = y0; y < y1 - 0.05; y += high, i++) { const w = i % 2 ? short : long, z = Math.min(y1, y + high); one(Math.min(a, a + s * w), Math.max(a, a + s * w), y, z); } };
  return { one, run };
}

// A canted bay from `a` along the wall, `wide` over all, its splays `splay` long on plan, standing `deep` out. Its foot, `foot` in colour, goes from `ground` to `band`; the windows `win(l, k)` of its
// three sides (k: 1 to 3, l: that side's length) have curved heads. `sill` and `cornice` are profiles [out, height], `plain` the cornice from afar; the lid rises from `top` to `lid` at the wall.
// `each(g, l, k)` adds what a side has of its own, in that side's frame.
export function cantedBay(m, f, a, { wide, splay, deep, ground, band, top, lid, over, win, rise, look, foot, trim, paint, lead, sill, cornice, plain, depth = 0.13, each }) {
  const plan = [[a, 0], [a + splay, deep], [a + wide - splay, deep], [a + wide, 0]], fine = m.level > 1;
  for (let k = 1; k < 4; k++) {
    const A = f.at(...plan[k - 1], 0), B = f.at(...plan[k], 0), g = new Frame(A[0], A[2], B[0] - A[0], B[2] - A[2]), l = Math.hypot(B[0] - A[0], B[2] - A[2]), h = win(l, k);
    m.wall(g, { u0: 0, u1: l, y0: band, top: [[0, top - 0.05], [l, top - 0.05]], look, holes: [h] }); m.flat(g, [[-0.005, 0.014, ground - 0.3], [l + 0.005, 0.014, ground - 0.3], [l + 0.005, 0.014, band], [-0.005, 0.014, band]], [0, 1, 0], foot); if (fine) segment(m, g, h, { rise: rise(k), look, paint, depth });
    each?.(g, l, k);
  }
  if (m.level <= 0.5) { m.flat(f, plan.map(([u, o]) => [u, o, top]), [0, 0, 1], lead); return; }
  moulding(m, f, plan, sill, trim); moulding(m, f, plan, fine ? cornice : plain, trim);
  const out = outset(plan, over), n = 4; for (let k = 1; k < n; k++) { const [p, q] = [out[k - 1], out[k]], c = (u) => Math.max(a + 0.5, Math.min(a + wide - 0.5, u)); m.flat(f, [[...p, top], [...q, top], [c(q[0]), 0.0, lid], ...(Math.abs(c(p[0]) - c(q[0])) > 0.01 ? [[c(p[0]), 0.0, lid]] : [])], [p[1] - q[1], q[0] - p[0], 2], look); }
}

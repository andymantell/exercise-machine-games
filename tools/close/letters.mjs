// Finds the lettering in a detailed model, so that pack.mjs can keep its shapes in the light version. The simplifier has no idea that an R must stay an R: left to it, a boat's name turns ragged.
// A letter comes out of Blender as a thin flat prism, cut loose from what it stands on. Its face is kept, thinned to within a millimetre or so, and stood a little further off; its sides and back are dropped.
import { MeshoptSimplifier } from 'meshoptimizer';

const sub = (a, b) => [a[0] - b[0], a[1] - b[1], a[2] - b[2]], cross = (a, b) => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]], dot = (a, b) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2];

// P: places, I: corners, three to a triangle. colour(c): [r, g, b] at corner c. Returns { rest: the corners without lettering, faces: [{ pos, normal, colour, index }] }.
export function letters(P, I, colour, { least = 0.035, most = 0.6, thick = 0.006, off = 0.003 } = {}) {
  const spot = new Map(), at = [], id = new Uint32Array(I.length), up = [];
  for (let c = 0; c < I.length; c++) {
    const p = [P[I[c] * 3], P[I[c] * 3 + 1], P[I[c] * 3 + 2]], k = p.map((x) => Math.round(x * 20000)).join();
    let j = spot.get(k); if (j === undefined) { spot.set(k, (j = at.length)); at.push(p); up.push(j); } id[c] = j;
  }
  const root = (j) => { while (up[j] !== j) j = up[j] = up[up[j]]; return j; };
  for (let c = 0; c < I.length; c += 3) { const a = root(id[c]); up[root(id[c + 1])] = a; up[root(id[c + 2])] = a; }
  const parts = new Map(); for (let c = 0; c < I.length; c += 3) { const r = root(id[c]); if (!parts.has(r)) parts.set(r, []); parts.get(r).push(c); }

  const found = [], taken = new Uint8Array(I.length);
  for (const tris of parts.values()) {
    if (tris.length < 12 || tris.length > 4000) continue;
    const lo = [1e9, 1e9, 1e9], hi = [-1e9, -1e9, -1e9]; for (const c of tris) for (let q = 0; q < 3; q++) at[id[c + q]].forEach((x, i) => { lo[i] = Math.min(lo[i], x); hi[i] = Math.max(hi[i], x); });
    const span = Math.hypot(...sub(hi, lo)); if (span < least || span > most) continue;
    const of = tris.map((c) => { const [a, b, d] = [0, 1, 2].map((q) => at[id[c + q]]), n = cross(sub(b, a), sub(d, a)), l = Math.hypot(...n); return { c, n: l ? n.map((x) => x / l) : [0, 0, 0], area: l / 2 }; });
    const big = of.reduce((a, b) => (b.area > a.area ? b : a)), n = [0, 0, 0]; for (const t of of) if (dot(t.n, big.n) > 0.9) t.n.forEach((x, i) => { n[i] += x * t.area; });
    const l = Math.hypot(...n); n.forEach((x, i) => { n[i] = x / l; });
    const front = of.filter((t) => dot(t.n, n) > 0.9), back = of.filter((t) => dot(t.n, n) < -0.9), A = (s) => s.reduce((a, t) => a + t.area, 0), all = A(of);
    const ends = tris.flatMap((c) => [0, 1, 2].map((q) => dot(at[id[c + q]], n))), deep = Math.max(...ends) - Math.min(...ends);
    if (deep > thick || deep < 0.0004 || Math.abs(A(front) - A(back)) > 0.06 * A(front) || Math.abs(front.length - back.length) > 2) continue; // not a flat plate, the same behind as before
    if (A(front) + A(back) < all * 0.5 || new Set(front.flatMap((t) => [0, 1, 2].map((q) => id[t.c + q]))).size < 6) continue;
    found.push({ n, front, back }); for (const c of tris) taken[c] = 1;
  }

  // Which side is stood on: the one with something close behind it.
  const others = []; for (let c = 0; c < I.length; c += 3) if (!taken[c]) others.push(c);
  const near = (o, d) => {
    let best = 0.04;
    for (const c of others) {
      const a = at[id[c]]; const b = at[id[c + 1]], e = at[id[c + 2]], u = sub(b, a), v = sub(e, a), h = cross(d, v), k = dot(u, h); if (Math.abs(k) < 1e-12) continue;
      const s = sub(o, a), x = dot(s, h) / k; if (x < 0 || x > 1) continue; const q = cross(s, u), y = dot(d, q) / k; if (y < 0 || x + y > 1) continue; const t = dot(v, q) / k; if (t > 0 && t < best) best = t;
    }
    return best;
  };
  const faces = [];
  for (const { n, front, back } of found) {
    const t = front.reduce((a, b) => (b.area > a.area ? b : a)), m = [0, 1, 2].map((i) => (at[id[t.c]][i] + at[id[t.c + 1]][i] + at[id[t.c + 2]][i]) / 3), gone = n.map((x) => -x), a = near(m, n), b = near(m, gone);
    for (const [tris, d] of a === b ? [[front, n], [back, gone]] : b < a ? [[front, n]] : [[back, gone]]) {
      const to = new Map(), pos = [], index = [], col = [0, 0, 0]; let w = 0;
      for (const { c, area } of tris) { for (let q = 0; q < 3; q++) { const j = id[c + q]; if (!to.has(j)) { to.set(j, to.size); pos.push(...at[j]); } index.push(to.get(j)); colour(c + q).forEach((x, i) => { col[i] += x * area; }); w += area; } }
      const p = new Float32Array(pos), size = Math.max(...[0, 1, 2].map((i) => { let lo = 1e9, hi = -1e9; for (let j = i; j < p.length; j += 3) { lo = Math.min(lo, p[j]); hi = Math.max(hi, p[j]); } return hi - lo; }));
      const [few] = MeshoptSimplifier.simplify(new Uint32Array(index), p, 3, 0, Math.min(0.0014, size * 0.012), ['ErrorAbsolute']);
      faces.push({ pos: p.map((x, j) => x + d[j % 3] * off), normal: d, colour: col.map((x) => x / w), index: few });
    }
  }
  const rest = []; for (let c = 0; c < I.length; c += 3) if (!taken[c]) rest.push(I[c], I[c + 1], I[c + 2]);
  return { rest: new Uint32Array(rest), faces };
}

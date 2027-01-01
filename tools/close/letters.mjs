// Finds the lettering in a detailed model, so that pack.mjs can keep its shapes in the light version. The simplifier has no idea that an R must stay an R: left to it, a boat's name turns ragged.
// A letter comes out of Blender as a thin flat prism, cut loose from what it stands on. Its face is kept, thinned to within a millimetre or so, and stood a little further off; its sides and back are dropped.
import { MeshoptSimplifier } from 'meshoptimizer';

const sub = (a, b) => [a[0] - b[0], a[1] - b[1], a[2] - b[2]], cross = (a, b) => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]], dot = (a, b) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2];

// least: the smallest letter it looks for, m across; LETTERS=0.012 for a small badge, but on a building that takes bolts and slats for letters too.
// DEEP=0.02: how far a letter may be from flat, m, for large ones laid round a full bow.
// KEEP=x,y,z,r,nx,ny,nz: a round badge, everything within r of a point, facing n: it is kept too, as seen from in front.
// P: places, I: corners, three to a triangle. colour(c): [r, g, b] at corner c. Returns { rest: the corners without lettering, faces: [{ pos, normal, colour, index }], whole: the corners of the lettering, for mid.mjs, which keeps it as it is }.
export function letters(P, I, colour, { least = +(process.env.LETTERS || 0.035), most = 0.6, thick = +(process.env.DEEP || 0.006), off = 0.003 } = {}) {
  const spot = new Map(), at = [], id = new Uint32Array(I.length), up = [];
  for (let c = 0; c < I.length; c++) {
    const p = [P[I[c] * 3], P[I[c] * 3 + 1], P[I[c] * 3 + 2]], k = p.map((x) => Math.round(x * 20000)).join();
    let j = spot.get(k); if (j === undefined) { spot.set(k, (j = at.length)); at.push(p); up.push(j); } id[c] = j;
  }
  const root = (j) => { while (up[j] !== j) j = up[j] = up[up[j]]; return j; };
  for (let c = 0; c < I.length; c += 3) { const a = root(id[c]); up[root(id[c + 1])] = a; up[root(id[c + 2])] = a; }
  const parts = new Map(); for (let c = 0; c < I.length; c += 3) { const r = root(id[c]); if (!parts.has(r)) parts.set(r, []); parts.get(r).push(c); }

  const found = [], bars = [], taken = new Uint8Array(I.length);
  const [kx, ky, kz, kr, ...kn] = (process.env.KEEP || '').split(',').map(Number), badge = [];
  for (const tris of parts.values()) {
    if (kr && tris.every((c) => [0, 1, 2].every((q) => Math.hypot(...sub(at[id[c + q]], [kx, ky, kz])) < kr))) {
      const l = Math.hypot(...kn), n = kn.map((x) => x / l), front = tris.map((c) => { const [a, b, d] = [0, 1, 2].map((q) => at[id[c + q]]), m = cross(sub(b, a), sub(d, a)); return { c, area: Math.hypot(...m) / 2, faces: dot(m, n) / (Math.hypot(...m) || 1) }; }).filter((t) => t.faces > 0.3);
      if (front.length) badge.push({ n, front, back: [] }); for (const c of tris) taken[c] = 1; continue;
    }
    if (tris.length < 12 || tris.length > 4000) continue;
    const lo = [1e9, 1e9, 1e9], hi = [-1e9, -1e9, -1e9]; for (const c of tris) for (let q = 0; q < 3; q++) at[id[c + q]].forEach((x, i) => { lo[i] = Math.min(lo[i], x); hi[i] = Math.max(hi[i], x); });
    const span = Math.hypot(...sub(hi, lo)); if (span < least || span > most) continue;
    const of = tris.map((c) => { const [a, b, d] = [0, 1, 2].map((q) => at[id[c + q]]), n = cross(sub(b, a), sub(d, a)), l = Math.hypot(...n); return { c, n: l ? n.map((x) => x / l) : [0, 0, 0], area: l / 2 }; });
    const big = of.reduce((a, b) => (b.area > a.area ? b : a)), n = [0, 0, 0]; for (const t of of) if (dot(t.n, big.n) > 0.9) t.n.forEach((x, i) => { n[i] += x * t.area; });
    const l = Math.hypot(...n); n.forEach((x, i) => { n[i] = x / l; });
    const front = of.filter((t) => dot(t.n, n) > 0.9), back = of.filter((t) => dot(t.n, n) < -0.9), A = (s) => s.reduce((a, t) => a + t.area, 0), all = A(of);
    const ends = tris.flatMap((c) => [0, 1, 2].map((q) => dot(at[id[c + q]], n))), deep = Math.max(...ends) - Math.min(...ends);
    if (deep > thick || deep < 0.0004 || Math.abs(A(front) - A(back)) > 0.06 * A(front) || Math.abs(front.length - back.length) > 2) continue; // not a flat plate, the same behind as before
    if (A(front) + A(back) < all * 0.5 || new Set(front.flatMap((t) => [0, 1, 2].map((q) => id[t.c + q]))).size < 6) { bars.push({ n, front, back, tris, lo, hi }); continue; }
    found.push({ n, front, back, lo, hi }); for (const c of tris) taken[c] = 1;
  }
  // A plain bar is an I or a 1 only if a letter of about its height stands beside it.
  for (const b of bars) {
    const high = (t) => t.hi[1] - t.lo[1], beside = (t) => Math.abs(dot(t.n, b.n)) > 0.98 && Math.abs(high(t) / high(b) - 1) < 0.25 && [0, 1, 2].every((i) => t.lo[i] - b.hi[i] < high(b) * (i === 1 ? -0.7 : 0.8) && b.lo[i] - t.hi[i] < high(b) * (i === 1 ? -0.7 : 0.8));
    if (found.some(beside)) { found.push(b); for (const c of b.tris) taken[c] = 1; }
  }

  // The dot of an i and a full stop are little squares, no letter by their shape: they are kept where they stand at a letter much bigger than they are.
  const named = [...found];
  for (const b of bars) {
    if (taken[b.tris[0]]) continue; const d = Math.hypot(...sub(b.hi, b.lo)), mid = [0, 1, 2].map((i) => (b.lo[i] + b.hi[i]) / 2), by = (t) => { const h = t.hi[1] - t.lo[1], o = sub(mid, [0, 1, 2].map((i) => (t.lo[i] + t.hi[i]) / 2)); return Math.abs(dot(t.n, b.n)) > 0.98 && d < h * 0.5 && d > h * 0.1 && Math.abs(dot(o, b.n)) < 0.012 && Math.hypot(...o) < h * 1.1; };
    if (named.some(by)) { found.push(b); for (const c of b.tris) taken[c] = 1; }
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
  for (const { n, front, back } of [...found, ...badge]) {
    const t = front.reduce((a, b) => (b.area > a.area ? b : a)), m = [0, 1, 2].map((i) => (at[id[t.c]][i] + at[id[t.c + 1]][i] + at[id[t.c + 2]][i]) / 3), gone = n.map((x) => -x), a = near(m, n), b = near(m, gone);
    for (const [tris, d] of !back.length ? [[front, n]] : a === b ? [[front, n], [back, gone]] : b < a ? [[front, n]] : [[back, gone]]) {
      const to = new Map(), pos = [], index = [], col = [0, 0, 0]; let w = 0;
      for (const { c, area } of tris) { for (let q = 0; q < 3; q++) { const j = id[c + q]; if (!to.has(j)) { to.set(j, to.size); pos.push(...at[j]); } index.push(to.get(j)); colour(c + q).forEach((x, i) => { col[i] += x * area; }); w += area; } }
      const p = new Float32Array(pos), size = Math.max(...[0, 1, 2].map((i) => { let lo = 1e9, hi = -1e9; for (let j = i; j < p.length; j += 3) { lo = Math.min(lo, p[j]); hi = Math.max(hi, p[j]); } return hi - lo; }));
      const [few] = MeshoptSimplifier.simplify(new Uint32Array(index), p, 3, 0, Math.min(0.0014, size * 0.012), ['ErrorAbsolute']);
      faces.push({ pos: p.map((x, j) => x + d[j % 3] * off), normal: d, colour: col.map((x) => x / w), index: few });
    }
  }
  const rest = []; for (let c = 0; c < I.length; c += 3) if (!taken[c]) rest.push(I[c], I[c + 1], I[c + 2]);
  const whole = []; for (let c = 0; c < I.length; c += 3) if (taken[c]) whole.push(I[c], I[c + 1], I[c + 2]);
  return { rest: new Uint32Array(rest), faces, whole: new Uint32Array(whole) };
}

// Under a letter and close beside it the baked picture is black or in shade, and a light model, with a colour only at each corner, smears that over the paint round it. Such corners borrow their colour from the
// nearest clean one of the same sheet. W: the corners of the lettering; into: how far into its own face a corner's colour is read. Returns a map from a corner of I to the corner it borrows from.
export function shaded(P, I, W, into, near = 0.022) {
  const at = (i) => [P[i * 3], P[i * 3 + 1], P[i * 3 + 2]], out = new Map(); if (!W.length) return out;
  const spot = new Map(), up = [], id = new Uint32Array(I.length);
  for (let c = 0; c < I.length; c++) { const k = at(I[c]).map((x) => Math.round(x * 20000)).join(); let j = spot.get(k); if (j === undefined) { spot.set(k, (j = up.length)); up.push(j); } id[c] = j; }
  const root = (j) => { while (up[j] !== j) j = up[j] = up[up[j]]; return j; };
  for (let c = 0; c < I.length; c += 3) { const a = root(id[c]); up[root(id[c + 1])] = a; up[root(id[c + 2])] = a; }
  const size = 0.05, cells = new Map(), cell = (p) => p.map((x) => Math.floor(x / size)), T = []; // the lettering's triangles, by the cell each comes near
  for (let t = 0; t < W.length; t += 3) {
    const q = [at(W[t]), at(W[t + 1]), at(W[t + 2])]; T.push(q); const lo = cell([0, 1, 2].map((i) => Math.min(...q.map((v) => v[i])) - near)), hi = cell([0, 1, 2].map((i) => Math.max(...q.map((v) => v[i])) + near));
    for (let x = lo[0]; x <= hi[0]; x++) for (let y = lo[1]; y <= hi[1]; y++) for (let z = lo[2]; z <= hi[2]; z++) { const k = `${x},${y},${z}`; if (!cells.has(k)) cells.set(k, []); cells.get(k).push(T.length - 1); }
  }
  const edge = (p, a, b) => { const d = sub(b, a), t = Math.min(1, Math.max(0, dot(sub(p, a), d) / (dot(d, d) || 1))); return Math.hypot(...sub(p, a.map((x, i) => x + d[i] * t))); };
  const far = (p, [a, b, c]) => {
    const u = sub(b, a), v = sub(c, a), w = sub(p, a), n = cross(u, v), nn = dot(n, n);
    if (nn > 1e-16) { const x = dot(cross(w, v), n) / nn, y = dot(cross(u, w), n) / nn; if (x >= 0 && y >= 0 && x + y <= 1) return Math.abs(dot(w, n)) / Math.sqrt(nn); }
    return Math.min(edge(p, a, b), edge(p, b, c), edge(p, c, a));
  };
  const read = new Float32Array(I.length * 3), foul = [], clean = new Map();
  for (let c = 0; c < I.length; c++) {
    const t = c - (c % 3), q = [0, 1, 2].map((i) => at(I[c])[i] * (1 - into) + ((P[I[t] * 3 + i] + P[I[t + 1] * 3 + i] + P[I[t + 2] * 3 + i]) / 3) * into); read.set(q, c * 3);
    if (cells.get(cell(q).join())?.some((k) => far(q, T[k]) < near)) foul.push(c); else { const r = root(id[c]); if (!clean.has(r)) clean.set(r, []); clean.get(r).push(c); }
  }
  for (const c of foul) { let best = 0.5, from; for (const o of clean.get(root(id[c])) ?? []) { const d = Math.hypot(read[o * 3] - read[c * 3], read[o * 3 + 1] - read[c * 3 + 1], read[o * 3 + 2] - read[c * 3 + 2]); if (d < best) { best = d; from = o; } } if (from !== undefined) out.set(c, from); }
  return out;
}

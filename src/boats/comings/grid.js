// Finding a way by water over a grid. No three.js: tools/comings/ways.mjs works out the long ways at sea with it beforehand, and plan.js the way out between the moored boats, in the game.
//
// A grid: { x0, z0, step, w, h, shut, dear }. shut: 1 where there is no going; dear: how much more than its length a cell costs, or left out.
// clearance(grid) adds `free`, how far each cell is from the nearest shut one, m, by the two-pass chamfer way, good to about 4 %.
export function clearance(g) {
  const { w, h, step, shut } = g, d = g.free = new Float32Array(w * h), a = step, b = step * Math.SQRT2; for (let k = 0; k < w * h; k++) d[k] = shut[k] ? 0 : 1e6;
  for (let j = 0; j < h; j++) for (let i = 0; i < w; i++) { const k = j * w + i; if (i) d[k] = Math.min(d[k], d[k - 1] + a); if (j) { d[k] = Math.min(d[k], d[k - w] + a); if (i) d[k] = Math.min(d[k], d[k - w - 1] + b); if (i < w - 1) d[k] = Math.min(d[k], d[k - w + 1] + b); } }
  for (let j = h - 1; j >= 0; j--) for (let i = w - 1; i >= 0; i--) { const k = j * w + i; if (i < w - 1) d[k] = Math.min(d[k], d[k + 1] + a); if (j < h - 1) { d[k] = Math.min(d[k], d[k + w] + a); if (i) d[k] = Math.min(d[k], d[k + w - 1] + b); if (i < w - 1) d[k] = Math.min(d[k], d[k + w + 1] + b); } }
  return g;
}
const NEXT = [[1, 0], [-1, 0], [0, 1], [0, -1], [1, 1], [1, -1], [-1, 1], [-1, -1]];

// From a to b, each [x, z], with `side` metres clear all the way: as few straight legs as keep to that, or null. near: m from either end within which less will do, as a boat on a mooring has less.
export function way(g, a, b, side, near = side * 1.5) {
  const { x0, z0, step, w, h, free, dear } = g, cell = ([x, z]) => { const i = Math.round((x - x0) / step), j = Math.round((z - z0) / step); return i < 0 || j < 0 || i >= w || j >= h ? -1 : j * w + i; }, at = (k) => [x0 + (k % w) * step, z0 + Math.floor(k / w) * step];
  const s = cell(a), e = cell(b); if (s < 0 || e < 0) return null;
  const open = (k) => { if (free[k] >= side) return true; if (!free[k]) return false; const [x, z] = at(k); return Math.min(Math.hypot(x - a[0], z - a[1]), Math.hypot(x - b[0], z - b[1])) < near; };
  const cost = new Float64Array(w * h).fill(Infinity), from = new Int32Array(w * h).fill(-1), heap = []; cost[s] = 0;
  const push = (v) => { let i = heap.push(v) - 1; while (i && heap[(i - 1) >> 1][0] > heap[i][0]) { const p = (i - 1) >> 1; [heap[p], heap[i]] = [heap[i], heap[p]]; i = p; } };
  const pop = () => { const t = heap[0], l = heap.pop(); if (heap.length) { heap[0] = l; for (let i = 0; ;) { let c = 2 * i + 1; if (c >= heap.length) break; if (c + 1 < heap.length && heap[c + 1][0] < heap[c][0]) c++; if (heap[c][0] >= heap[i][0]) break; [heap[c], heap[i]] = [heap[i], heap[c]]; i = c; } } return t; };
  const left = (k) => Math.hypot((k % w) - (e % w), Math.floor(k / w) - Math.floor(e / w)); push([left(s), s]); const done = new Uint8Array(w * h);
  while (heap.length) {
    const k = pop()[1]; if (k === e) break; if (done[k]) continue; done[k] = 1; const i = k % w, j = Math.floor(k / w);
    for (const [dx, dz] of NEXT) { if (i + dx < 0 || i + dx >= w || j + dz < 0 || j + dz >= h) continue; const q = k + dx + dz * w; if (done[q] || (q !== e && !open(q))) continue; const c = cost[k] + Math.hypot(dx, dz) * (1 + (dear ? dear[q] : 0) + 0.5 * Math.max(0, 2 - free[q] / side)); if (c < cost[q]) { cost[q] = c; from[q] = k; push([c + left(q), q]); } }
  }
  if (from[e] < 0 && s !== e) return null;
  const cells = []; for (let k = e; k !== -1; k = from[k]) cells.push(at(k)); cells.reverse(); cells[0] = a; cells[cells.length - 1] = b;
  const clear = (p, q) => { const n = Math.ceil(Math.hypot(q[0] - p[0], q[1] - p[1]) / (step * 0.6)); let own = 0, d = 0; for (let i = 0; i <= n; i++) { const k = cell([p[0] + ((q[0] - p[0]) * i) / n, p[1] + ((q[1] - p[1]) * i) / n]); if (!open(k)) return false; if (dear) { own = Math.max(own, dear[k]); if (i === 0 || i === n) d = Math.max(d, dear[k]); } } return own <= d; };
  const out = [a]; for (let i = 0; i < cells.length - 1;) { let j = cells.length - 1; while (j > i + 1 && !clear(cells[i], cells[j])) j--; out.push(cells[j]); i = j; } return out;
}

// What finishes a roof close to: boards and gutters under the eaves, boards up the gables, ridge tiles, the rim of a flat roof, pipes.
// All by rule from the fitted roofs, since no survey has them; how thick and what colour is judged from photographs of Hugh Town.
import { LAYER } from './textures.js';
import { lin } from './looks.js';
import { Frame, LOOK, Maker } from './parts.js';
import { gutter as hang, pipe, ridge, slateEdge } from './kit.js';
import { roofAt } from './roofs.js';

const TILES = [0x8c8478, 0x6f6c69, 0x9c7552, 0x7d7668].map((c) => ({ layer: LAYER.concrete, color: lin(c) }));
const RUN = 0.5, OVER = 0.22; // m between the places looked at along an edge; how far slates run past the wall, as in roofs.js

// The stretches of 0..L where `shows` says yes, as [from, to].
function runs(L, shows) {
  const n = Math.max(1, Math.round(L / RUN)), out = []; let from = -1;
  for (let i = 0; i <= n; i++) {
    const on = i < n && shows(((i + 0.5) / n) * L);
    if (on && from < 0) from = i; else if (!on && from >= 0) { out.push([(from / n) * L, (i / n) * L]); from = -1; }
  }
  return out;
}

// b is a building as unpack() gives it, within(x, z) says whether a place is inside its outline, pick is 0..1 and its own; pipes: false where its rain pipes are made with the house.
export function trim(mesh, b, within, pick, { tiles = TILES[Math.floor(pick * TILES.length)], board = pick * 7 % 1 < 0.65 ? LOOK.white : LOOK.lead, gutter = pick * 13 % 1 < 0.5 ? LOOK.black : LOOK.lead, slate = null, pipes = true } = {}, level = 2) {
  const m = new Maker(mesh, level), fine = level > 2, over = (x, z, y, own) => b.blocks.some((o) => o !== own && roofAt(o, x, z, 0) > y);
  for (const k of b.blocks) {
    if (k.roof === 0) continue;
    const a = k.a + (k.turn * Math.PI) / 2, odd = k.turn % 2 === 1, hl = (odd ? k.w : k.l) / 2, hw = (odd ? k.l : k.w) / 2, H = k.ridge - k.eave, c = Math.cos(a), s = Math.sin(a);
    const slope = H / (k.roof === 3 ? 2 * hw : hw), hip = k.roof === 2, L = hl + (hip ? OVER : 0.08), low = b.base + k.eave - slope * OVER;
    const eave = (f, len, half) => {
      const seen = runs(len, (u) => { const [x, , z] = f.at(u, half + 0.4, 0), [i, , j] = f.at(u, half - 0.4, 0), [e, , g] = f.at(u, half + 0.1, 0); return !within(x, z) && within(i, j) && !over(e, g, k.eave - 0.4, k); });
      for (const [u0, u1] of seen) {
        if (u1 - u0 < 0.9) continue;
        m.box(f, u0, u1, half - 0.02, half + OVER - 0.015, low - 0.15, low - 0.012, board, { under: true });
        if (fine) { hang(m, f, u0, u1, half + OVER - 0.015, low - 0.03, gutter); if (slate) slateEdge(m, f, u0, u1, half + OVER - 0.02, low + 0.004, slope, slate); if (pipes && u1 - u0 > 3) pipe(m, f, u1 - 0.25, half, b.foot + 0.1, low - 0.07, gutter, half + OVER + 0.04); continue; }
        m.box(f, u0, u1, half + OVER - 0.015, half + OVER + 0.09, low - 0.1, low - 0.005, gutter, { under: true });
        if (pipes && u1 - u0 > 3) m.mesh.bar(f.at(u1 - 0.25, half + 0.07, b.base), f.at(u1 - 0.25, half + 0.07, low - 0.1), 0.038, gutter, 5);
      }
    };
    for (const way of k.roof === 3 ? [1] : [1, -1]) eave(new Frame(k.x - c * L * way, k.z - s * L * way, c * way, s * way), 2 * L, hw);
    if (hip) for (const way of [1, -1]) eave(new Frame(k.x + s * hw * way, k.z - c * hw * way, -s * way, c * way), 2 * hw, hl); // n is then -way along the ridge
    // boards up the gables
    if (!hip) for (const end of [1, -1]) for (const side of k.roof === 3 ? [0] : [1, -1]) {
      const p = (v, y, u = L + 0.02) => [k.x + c * u * end - s * v, b.base + y, k.z + s * u * end + c * v], v0 = side || 1, from = k.roof === 3 ? -hw : k.roof === 4 ? (v0 * hw) / 2 : 0, to = v0 * (hw + OVER);
      const mid = p((from + to) / 2, 0, hl + 0.4), y = (v) => k.ridge - (k.roof === 3 ? v + hw : Math.abs(v)) * slope;
      if (H < 0.3 || within(mid[0], mid[2]) || over(...[0, 2].map((i) => p((from + to) / 2, 0, hl - 0.1)[i]), (k.eave + k.ridge) / 2, k)) continue;
      const q = [p(from, y(from) + 0.01), p(to, y(to) + 0.01), p(to, y(to) - 0.17), p(from, y(from) - 0.17)];
      mesh.poly(end * v0 > 0 ? q : q.slice().reverse(), board);
    }
    // ridge tiles
    if (k.roof !== 3 && H > 0.3) {
      const half = hip ? Math.max(0, hl - hw) : k.roof === 4 ? L - hw / 2 : L, f = new Frame(k.x - c * half, k.z - s * half, c, s);
      for (const [u0, u1] of half ? runs(2 * half, (u) => { const [x, , z] = f.at(u, 0, 0); return !over(x, z, k.ridge - 0.02, k); }) : []) if (fine) ridge(m, f, u0, u1, 0, b.base + k.ridge + 0.09, slope, tiles); else for (const way of [1, -1]) {
        m.flat(f, [[u0, 0, b.base + k.ridge + 0.08], [u1, 0, b.base + k.ridge + 0.08], [u1, way * 0.16, b.base + k.ridge + 0.03 - 0.16 * slope], [u0, way * 0.16, b.base + k.ridge + 0.03 - 0.16 * slope]], [0, way, 1], tiles);
      }
    }
  }
  // the rim of a flat roof
  let area = 0; const o = b.outline, n = o.length;
  for (let i = 0; i < n; i++) area += o[i][0] * o[(i + 1) % n][1] - o[(i + 1) % n][0] * o[i][1];
  for (let i = 0; i < n; i++) {
    const p = area > 0 ? o[(i + 1) % n] : o[i], q = area > 0 ? o[i] : o[(i + 1) % n], L = Math.hypot(q[0] - p[0], q[1] - p[1]);
    if (L < 0.4) continue;
    const f = new Frame(p[0], p[1], q[0] - p[0], q[1] - p[1]);
    if (within(...[0, 2].map((j) => f.at(L / 2, 0.1, 0)[j]))) { f.n = [-f.n[0], -f.n[1]]; }
    for (const k of b.blocks) if (k.roof === 0) for (const [u0, u1] of runs(L, (u) => { const [x, , z] = f.at(u, -0.2, 0); return roofAt(k, x, z) > 0 && !over(x, z, k.ridge - 0.01, k); })) {
      m.box(f, u0, u1, -0.22, 0.07, b.base + k.ridge - 0.17, b.base + k.ridge + 0.07, board, { under: true, back: true });
    }
  }
}

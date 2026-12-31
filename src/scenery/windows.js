// Where the windows are, for the light that comes out of them after dark (src/app/lamps.js). Goes through the same building of walls as squares.js, but keeps only the glass:
// windows read off a photograph where there is one, and by rule elsewhere, by the same rule as the shader that draws them (material.js, `openings`): change both together.
// No three.js, so it runs in the worker and in Node.
import { addBuilding, unpack } from './buildings.js';
import { Mesh, normal } from './mesh.js';

// A number from 0 to 1 for a whole number, the same here as on every graphics card: small whole numbers only, which a 32-bit float holds exactly.
export const pick = (n) => { const m = n % 251; return ((m * m * 13 + m * 71 + 17) % 251) / 251; };

// The glass of a wall: { x, y (the middle, m along and up it), w, h, no (0..1: which windows are lit first) }, as `openings` draws it.
export function glassOf([fx, fy], type, seed, door) {
  if (type >= 5) {
    if (type === 6 && Math.floor(door / 10 + 0.01) === 2) return []; // a plain door
    return [{ x: fx / 2, y: fy / 2, w: Math.max(0.1, fx - 0.2), h: Math.max(0.1, fy - 0.2), no: pick(seed * 7 + 3) }];
  }
  if (type === 2 || type === 0) return [];
  const n = type === 4 ? 1 : Math.min(5, Math.max(1, Math.floor((fy + 0.5) / 2.5))), storey = fy / n, want = type === 4 ? 3.2 : type === 3 ? 2.4 : 2.3 + pick(seed * 3 + 1) * 0.7, bays = Math.floor((fx - 0.6) / want + 0.25), out = [];
  const h = type === 4 ? [0.42, Math.min(1.25, storey * 0.3)] : [type === 3 ? 0.62 : 0.44 + (pick(seed * 5 + 2) >= 0.6 ? 0.16 : 0), Math.min(0.62, storey * 0.27)];
  for (let f = 0; f < n; f++) for (let b = 0; b < bays; b++) {
    if (door > 0 && b === door - 1 && f === 0) continue;
    if (type === 1 && pick(seed + b * 31 + f * 77 + 5) > (door < 1 ? 0.4 : door > 150 ? 0.8 : 0.97)) continue;
    out.push({ x: (b + 0.5) * (fx / bays), y: f * storey + (type === 4 ? storey * 0.55 : Math.min(1.5, storey * 0.58)), w: h[0] * 2, h: h[1] * 2, no: pick(seed * 7 + b * 37 + f * 101 + 3) });
  }
  return out;
}

const inside = (pts, x, y) => { let odd = false; for (let i = 0, j = pts.length - 1; i < pts.length; j = i++) { const [ax, ay] = pts[i], [bx, by] = pts[j]; if (ay > y !== by > y && x < ((bx - ax) * (y - ay)) / (by - ay) + ax) odd = !odd; } return odd; };

const NOBODY = [[183, -7718, 250]]; // x, z, m: Round Island's lighthouse has looked after itself since 1987

export const EACH = 9; // numbers a window: x, y, z of its middle, the way it faces (x, z), width, height, `no`, and how high it is above the foot of its wall
class Glass extends Mesh {
  constructor() { super(); this.found = []; }
  lathe() {}
  bar() {}
  blade() {}
  poly(p, { uv, face = [0, 0], open = 0, seed = 0, door = 0 }) {
    if (!open || !uv || open === 4) return; // churches stay dark
    const at = p.map(uv), n = normal(p[0], p[1], p[2]) ?? (p[3] && normal(p[0], p[2], p[3]));
    if (!n || Math.hypot(n[0], n[2]) < 0.5) return;
    const l = Math.hypot(n[0], n[2]), nx = n[0] / l, nz = n[2] / l, along = at[1][0] - at[0][0] || at[2][0] - at[0][0], k = at[1][0] !== at[0][0] ? 1 : 2; // which way u runs along the wall
    const tx = -nz * -1, tz = -nx, s = Math.sign(((p[k][0] - p[0][0]) * tx + (p[k][2] - p[0][2]) * tz) * along) || 1;
    for (const g of glassOf(face, open, seed & 255, door)) {
      if (!inside(at, g.x, g.y)) continue; // a wall comes in strips: each window belongs to one of them
      const d = (g.x - at[0][0]) * s;
      this.found.push(p[0][0] + tx * d + nx * 0.15, p[0][1] + g.y - at[0][1], p[0][2] + tz * d + nz * 0.15, nx, nz, g.w, g.h, open === 3 ? Math.min(1, 0.25 + g.no) : g.no, open < 5 ? g.y : -1);
    }
  }
}

// Every window of what stood in a year: a Float32Array, EACH numbers a window.
export function windowsOf(rows, year) {
  const m = new Glass();
  for (const r of rows) {
    if ((r[1] && year < r[1]) || (r[2] && year >= r[2])) continue;
    const from = m.found.length, b = unpack(r); if (NOBODY.some(([x, z, far]) => Math.hypot(b.outline[0][0] - x, b.outline[0][1] - z) < far)) continue;
    addBuilding(m, b, 1);
    for (let i = from; i < m.found.length; i += EACH) m.found[i + 8] = Math.max(0.4, m.found[i + 1] - b.base);
  }
  return new Float32Array(m.found);
}

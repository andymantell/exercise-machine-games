// The valley along a stretch of the course, as plain arrays (no three.js), so a worker can make it while the
// raft rows: the land's mesh, the drawn river's mesh beyond the solvers' windows, and where the trees stand.
// render/valley.js turns them into meshes. A stretch is [s0, s1] down the centre line; neighbours share the row
// at their join, and normals are taken across it, so stretches meet without a seam.
import { rng } from './course.js';

export const OUTER = 90; // m of land drawn each side of the centre line
const LAND_DS = 0.5;
const INNER = []; // columns across the channel, as a fraction of the half-width
for (let u = -1.6; u <= 1.6001; u += 0.025) INNER.push(u);
const OUTER_U = [2, 2.5, 3.2, 4, 5, 6.5, 8.5];
const US = [...OUTER_U.slice().reverse().map((u) => -u), ...INNER, ...OUTER_U];

const C = {
  grass: [0.24, 0.31, 0.13], grass2: [0.17, 0.24, 0.1], rock: [0.36, 0.35, 0.33], rockDark: [0.22, 0.21, 0.2],
  gravel: [0.38, 0.34, 0.27], wet: [0.16, 0.15, 0.12],
};
const mix = (a, b, t, o) => { o[0] = a[0] + (b[0] - a[0]) * t; o[1] = a[1] + (b[1] - a[1]) * t; o[2] = a[2] + (b[2] - a[2]) * t; return o; };

function landPoint(course, s, u, rock) {
  const hw = course.halfWidthAt(s);
  let n = u * hw;
  if (Math.abs(u) > 1.7) n = Math.sign(u) * Math.min(OUTER, hw * 1.6 + (Math.abs(u) - 1.6) * 12);
  const p = course.worldAt(s, n);
  return [p.x, course.bedSN(s, n, rock), p.z];
}

export function landChunk(course, s0, s1) {
  const rows = [];
  for (let s = s0; s <= s1 + 1e-6; s += LAND_DS) rows.push(s);
  if (rows[rows.length - 1] < s1 - 1e-6) rows.push(s1);
  const cols = US.length, R = rows.length;
  const pos = new Float32Array(R * cols * 3), col = new Float32Array(R * cols * 3), nrm = new Float32Array(R * cols * 3);
  const rock = { rock: 0 };
  const tmp = [0, 0, 0];
  // A row of positions at s (for the normals' extra rows too).
  const rowAt = (s, write, r) => {
    const out = [];
    const lvl = course.levelAt(s);
    for (let j = 0; j < cols; j++) {
      const p = landPoint(course, s, US[j], rock);
      out.push(p);
      if (!write) continue;
      const o = (r * cols + j) * 3;
      pos[o] = p[0]; pos[o + 1] = p[1]; pos[o + 2] = p[2];
      const above = p[1] - lvl;
      const h = Math.sin(p[0] * 12.9898 + p[2] * 78.233) * 43758.5453;
      const jitter = h - Math.floor(h);
      if (rock.rock > 0.5) mix(C.rock, C.rockDark, jitter * 0.6, tmp);
      else if (above < 0.15) mix(C.wet, C.gravel, jitter * 0.4, tmp);
      else if (above < 1.4) mix(C.gravel, C.grass, Math.min(1, (above - 0.15) / 1.2), tmp);
      else mix(C.grass, C.grass2, jitter, tmp);
      if (rock.rock > 0 && rock.rock <= 0.5) mix(tmp, C.rock, rock.rock, tmp);
      col[o] = tmp[0]; col[o + 1] = tmp[1]; col[o + 2] = tmp[2];
    }
    return out;
  };
  const grid = [rowAt(s0 - LAND_DS, false)];
  rows.forEach((s, r) => grid.push(rowAt(s, true, r)));
  grid.push(rowAt(rows[R - 1] + LAND_DS, false));
  // Normals by central differences: across the row and down the river.
  for (let r = 0; r < R; r++)
    for (let j = 0; j < cols; j++) {
      const a = grid[r + 1][Math.max(0, j - 1)], b = grid[r + 1][Math.min(cols - 1, j + 1)];
      const c = grid[r][j], d = grid[r + 2][j];
      const ex = [b[0] - a[0], b[1] - a[1], b[2] - a[2]], ez = [d[0] - c[0], d[1] - c[1], d[2] - c[2]];
      let nx = ez[1] * ex[2] - ez[2] * ex[1], ny = ez[2] * ex[0] - ez[0] * ex[2], nz = ez[0] * ex[1] - ez[1] * ex[0];
      if (ny < 0) { nx = -nx; ny = -ny; nz = -nz; }
      const l = Math.hypot(nx, ny, nz) || 1;
      const o = (r * cols + j) * 3;
      nrm[o] = nx / l; nrm[o + 1] = ny / l; nrm[o + 2] = nz / l;
      // Steep faces are rock whatever the rule said.
      const steep = 1 - ny / l;
      if (steep > 0.35) {
        const t = Math.min(1, (steep - 0.35) * 3);
        col[o] += (C.rock[0] - col[o]) * t; col[o + 1] += (C.rock[1] - col[o + 1]) * t; col[o + 2] += (C.rock[2] - col[o + 2]) * t;
      }
    }
  const idx = new Uint32Array((R - 1) * (cols - 1) * 6);
  let k = 0;
  for (let r = 0; r < R - 1; r++)
    for (let j = 0; j < cols - 1; j++) {
      const a = r * cols + j, b = a + 1, c = a + cols, d = c + 1;
      idx[k++] = a; idx[k++] = b; idx[k++] = c; idx[k++] = b; idx[k++] = d; idx[k++] = c;
    }
  return { pos, col, nrm, idx };
}

// The drawn river beyond the solvers: a strip at the drawn level, with depth and flow for the water's shading.
export function waterChunk(course, s0, s1) {
  const ds = 1.5, cols = 24;
  const rows = [];
  for (let s = s0; s <= s1 + 1e-6; s += ds) rows.push(s);
  if (rows[rows.length - 1] < s1 - 1e-6) rows.push(s1);
  const R = rows.length;
  const pos = new Float32Array(R * (cols + 1) * 3), depth = new Float32Array(R * (cols + 1)), vel = new Float32Array(R * (cols + 1) * 2);
  rows.forEach((s, r) => {
    const hw = course.halfWidthAt(s) * 1.25 + 3;
    const lvl = course.levelAt(s), sp = course.speedAt(s), c = course.centreAt(s);
    for (let j = 0; j <= cols; j++) {
      const n = -hw + (2 * hw * j) / cols;
      const p = course.worldAt(s, n);
      const b = course.bedSN(s, n);
      const o = r * (cols + 1) + j;
      pos[o * 3] = p.x; pos[o * 3 + 1] = lvl; pos[o * 3 + 2] = p.z;
      depth[o] = lvl - b;
      const d = Math.max(0, lvl - b);
      vel[o * 2] = c.tx * sp * Math.min(1.3, d); vel[o * 2 + 1] = c.tz * sp * Math.min(1.3, d);
    }
  });
  const idx = new Uint32Array((R - 1) * cols * 6);
  let k = 0;
  for (let r = 0; r < R - 1; r++)
    for (let j = 0; j < cols; j++) {
      const a = r * (cols + 1) + j, b = a + 1, c = a + cols + 1, d = c + 1;
      idx[k++] = a; idx[k++] = b; idx[k++] = c; idx[k++] = b; idx[k++] = d; idx[k++] = c;
    }
  return { pos, depth, vel, idx };
}

// Where trees stand on the valley sides, off the steep rock: about three a metre of river, as before.
// Colours are HSL triples: `colour` tints the EZ-Tree needles, `cone` is the far cone's.
export function treeSpots(course, s0, s1, seed = 3) {
  const rand = rng((seed * 92821 + Math.round(s0) * 31) >>> 0);
  const spots = [];
  const want = Math.round((s1 - s0) * 3);
  for (let tries = 0; tries < want * 4 && spots.length < want; tries++) {
    const s = s0 + rand() * (s1 - s0);
    const hw = course.halfWidthAt(s);
    const side = rand() < 0.5 ? -1 : 1;
    const n = side * (hw + 5 + Math.pow(rand(), 0.7) * (OUTER - hw - 8));
    const y0 = course.bedSN(s, n), y1 = course.bedSN(s, n + 1), y2 = course.bedSN(s + 1, n);
    if (Math.hypot(y1 - y0, y2 - y0) > 0.9) continue; // too steep: bare rock
    const w = course.worldAt(s, n);
    const h = 7 + rand() * 11;
    const r = h * (0.2 + rand() * 0.08);
    const rot = rand() * 6.28;
    const cone = [0.28 + rand() * 0.06, 0.32 + rand() * 0.15, 0.16 + rand() * 0.08];
    const colour = [0.22 + rand() * 0.08, 0.2 + rand() * 0.2, 0.75 + rand() * 0.2];
    spots.push({ x: w.x, y: y0 - 0.2, z: w.z, h, r, rot, colour, cone });
  }
  return spots;
}

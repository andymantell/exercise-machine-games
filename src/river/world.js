// The course baked into two world grids the GPU solver reads:
//   bed:   the bed height every BED_DX metres (one value a solver cell, so the window reads it exactly);
//   guess: the drawn river every GUESS_DX metres: its surface and velocity. It starts the solver, and the
//          window's ghost cells read it, so the edges of the window are fed by the river as drawn (inflow and
//          outflow at once, as skate-game's tiles do where a tile has no neighbour: river-shallow.md).
import { DS } from './course.js';

export const BED_DX = 0.25;
export const GUESS_DX = 1.0;
const MARGIN = 56; // m of land kept round the river's centre line
const CORRIDOR = 16; // m beyond the channel's edge solved per texel; land past it is coarse

// The whole course (tests, and a course that does not grow).
export function bakeWorld(course) {
  let minx = Infinity, maxx = -Infinity, minz = Infinity, maxz = -Infinity;
  for (let i = 0; i < course.count; i++) {
    minx = Math.min(minx, course.x[i]); maxx = Math.max(maxx, course.x[i]);
    minz = Math.min(minz, course.z[i]); maxz = Math.max(maxz, course.z[i]);
  }
  minx = Math.floor((minx - MARGIN) / 4) * 4; minz = Math.floor((minz - MARGIN) / 4) * 4;
  maxx = Math.ceil((maxx + MARGIN) / 4) * 4; maxz = Math.ceil((maxz + MARGIN) / 4) * 4;
  return bakeRegion(course, minx, minz, maxx, maxz);
}

// A square of the world round a point, for a river that grows: the solvers' windows read a region this size that
// is baked again further on as the raft goes (main.js). Its corner is on a 4 m grid, so every window's cells line up
// across a move.
export const REGION = 384; // m
export function regionAround(x, z, size = REGION) {
  return { minx: Math.round((x - size / 2) / 4) * 4, minz: Math.round((z - size / 2) / 4) * 4, size };
}

// The bed and the guess over [minx, maxx) x [minz, maxz).
export function bakeRegion(course, minx, minz, maxx, maxz) {
  const bw = Math.round((maxx - minx) / BED_DX), bh = Math.round((maxz - minz) / BED_DX);
  const bed = new Float32Array(bw * bh);

  // Coarse pass, 4 m: the nearest centre line sample of each coarse cell, used as the hint for its texels.
  const C = 4, cw = (maxx - minx) / C, ch = (maxz - minz) / C;
  const hint = new Int32Array(cw * ch);
  const coarseFar = new Uint8Array(cw * ch);
  const coarseVal = new Float32Array(cw * ch);
  for (let j = 0; j < ch; j++)
    for (let i = 0; i < cw; i++) {
      const p = course.project(minx + (i + 0.5) * C, minz + (j + 0.5) * C, 12);
      const o = j * cw + i;
      if (!p) { hint[o] = -1; coarseFar[o] = 1; coarseVal[o] = 80; continue; }
      hint[o] = p.i;
      const hw = course.halfWidthAt(p.s);
      if (Math.abs(p.n) > hw + CORRIDOR + 4) {
        coarseFar[o] = 1;
        coarseVal[o] = course.bedSN(p.s, Math.sign(p.n) * Math.min(Math.abs(p.n), hw + 40));
      }
    }

  const { x: cx, z: cz, tx, tz, count } = course;
  for (let j = 0; j < bh; j++) {
    const wz = minz + (j + 0.5) * BED_DX;
    const cj = Math.min(ch - 1, Math.floor((j * BED_DX) / C));
    for (let i = 0; i < bw; i++) {
      const wx = minx + (i + 0.5) * BED_DX;
      const ci = Math.min(cw - 1, Math.floor((i * BED_DX) / C));
      const o = cj * cw + ci;
      if (coarseFar[o]) { bed[j * bw + i] = coarseVal[o]; continue; }
      const h = hint[o];
      let best = h, bd = Infinity;
      for (let k = Math.max(0, h - 10); k <= Math.min(count - 1, h + 10); k++) {
        const d = (cx[k] - wx) ** 2 + (cz[k] - wz) ** 2;
        if (d < bd) { bd = d; best = k; }
      }
      const dx = wx - cx[best], dz = wz - cz[best];
      const s = Math.max(0, Math.min(course.length, best * DS + dx * tx[best] + dz * tz[best]));
      const n = dx * -tz[best] + dz * tx[best];
      bed[j * bw + i] = course.bedSN(s, n);
    }
  }

  // The guess: surface, u, v at GUESS_DX.
  const gw = Math.round((maxx - minx) / GUESS_DX), gh = Math.round((maxz - minz) / GUESS_DX);
  const guess = new Float32Array(gw * gh * 4);
  const r = Math.round(GUESS_DX / BED_DX);
  for (let j = 0; j < gh; j++)
    for (let i = 0; i < gw; i++) {
      const wx = minx + (i + 0.5) * GUESS_DX, wz = minz + (j + 0.5) * GUESS_DX;
      const o = (j * gw + i) * 4;
      const ci = Math.min(cw - 1, Math.floor((i * GUESS_DX) / C)), cj = Math.min(ch - 1, Math.floor((j * GUESS_DX) / C));
      if (coarseFar[cj * cw + ci]) { guess[o] = -1000; continue; }
      const p = course.project(wx, wz, 3);
      if (!p) { guess[o] = -1000; continue; }
      const lvl = course.levelAt(p.s);
      const b = bed[Math.min(bh - 1, j * r + (r >> 1)) * bw + Math.min(bw - 1, i * r + (r >> 1))];
      const hw = course.halfWidthAt(p.s);
      if (Math.abs(p.n) > hw + 6) { guess[o] = -1000; continue; }
      const depth = Math.max(0, lvl - b);
      const c = course.centreAt(p.s);
      // Manning's spread across the section: faster where it is deeper.
      const meanDepth = Math.max(0.3, lvl - course.thalweg[Math.min(course.count - 1, Math.round(p.s / DS))] - 0.3);
      const sp = depth > 0.05 ? course.speedAt(p.s) * Math.min(1.4, Math.pow(depth / meanDepth, 2 / 3)) : 0;
      guess[o] = lvl;
      guess[o + 1] = c.tx * sp;
      guess[o + 2] = c.tz * sp;
      guess[o + 3] = depth;
    }

  return { minx, minz, maxx, maxz, bed, bw, bh, guess, gw, gh };
}

// Bed height at a world point, from the baked grid (nearest texel).
export function bedAt(world, x, z) {
  const i = Math.floor((x - world.minx) / BED_DX), j = Math.floor((z - world.minz) / BED_DX);
  if (i < 0 || j < 0 || i >= world.bw || j >= world.bh) return 80;
  return world.bed[j * world.bw + i];
}

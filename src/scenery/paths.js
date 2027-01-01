// Roads and footpaths (tools/scenery/paths.py) for the ground's material: too narrow for its 4 m cells, so each point of the ground
// looks up the few pieces of path near it and measures how far off they are.
import * as THREE from 'three';

export const GRID = { X0: -7936, Z0: -8448, CELL: 16, N: 864, REACH: 4 }; // REACH: m either side that a path can be drawn over
const WIDE = 1024;

// Sorts the pieces into cells. Returns { cells: [first, how many] a cell, pieces: [x0, z0, x1, z1, half, kind, 1 if it is the path's first, 1 if its last] each }.
export function sortPaths(paths) {
  const { X0, Z0, CELL, N, REACH } = GRID, bins = new Map();
  for (const [kind, half, ...p] of paths) for (let i = 0; i + 3 < p.length; i += 2) {
    const [ax, az, bx, bz] = [p[i] / 10, p[i + 1] / 10, p[i + 2] / 10, p[i + 3] / 10], r = half / 10 + REACH, L2 = (bx - ax) ** 2 + (bz - az) ** 2 || 1;
    const col = (v) => Math.floor((v - X0) / CELL), row = (v) => Math.floor((v - Z0) / CELL);
    for (let j = Math.max(0, row(Math.min(az, bz) - r)); j <= Math.min(N - 1, row(Math.max(az, bz) + r)); j++) for (let k = Math.max(0, col(Math.min(ax, bx) - r)); k <= Math.min(N - 1, col(Math.max(ax, bx) + r)); k++) {
      const x = X0 + (k + 0.5) * CELL, z = Z0 + (j + 0.5) * CELL, t = Math.min(1, Math.max(0, ((x - ax) * (bx - ax) + (z - az) * (bz - az)) / L2));
      if (Math.hypot(ax + (bx - ax) * t - x, az + (bz - az) * t - z) > CELL * Math.SQRT1_2 + r) continue;
      const c = j * N + k; if (!bins.has(c)) bins.set(c, []); bins.get(c).push([ax, az, bx, bz, half / 10, kind, +(i === 0), +(i + 5 >= p.length)]);
    }
  }
  const cells = new Float32Array(N * N * 2), pieces = [];
  for (const [c, list] of bins) { cells[c * 2] = pieces.length; cells[c * 2 + 1] = list.length; pieces.push(...list); }
  return { cells, pieces, most: Math.max(0, ...[...bins.values()].map((l) => l.length)) };
}

export function pathTextures(paths) {
  const { cells, pieces, most } = sortPaths(paths), rows = Math.max(1, Math.ceil(pieces.length * 2 / WIDE)), flat = new Float32Array(WIDE * rows * 4);
  pieces.forEach((p, i) => flat.set(p, i * 8));
  const c = new THREE.DataTexture(cells, GRID.N, GRID.N, THREE.RGFormat, THREE.FloatType), p = new THREE.DataTexture(flat, WIDE, rows, THREE.RGBAFormat, THREE.FloatType);
  c.needsUpdate = p.needsUpdate = true;
  return { cells: c, pieces: p, most };
}

// How far x, z is from the edge of the nearest path that could reach it: m, less than nothing on it, Infinity where there is none.
export function offPath({ cells, pieces }, x, z) {
  const { X0, Z0, CELL, N } = GRID, i = Math.floor((x - X0) / CELL), j = Math.floor((z - Z0) / CELL); if (i < 0 || j < 0 || i >= N || j >= N) return Infinity;
  const at = (j * N + i) * 2, first = cells.image.data[at], n = cells.image.data[at + 1], p = pieces.image.data; let best = Infinity;
  for (let k = first; k < first + n; k++) { const o = k * 8, dx = p[o + 2] - p[o], dz = p[o + 3] - p[o + 1], t = Math.min(1, Math.max(0, ((x - p[o]) * dx + (z - p[o + 1]) * dz) / (dx * dx + dz * dz || 1))); best = Math.min(best, Math.hypot(x - p[o] - dx * t, z - p[o + 1] - dz * t) - p[o + 4]); }
  return best;
}

// pathAt(xz, ragged, pixel): how much of the ground there is path, its kind, and how far off its middle as a share of half its width. ragged: how far
// its edge is moved, as a share of that half (roads: hardly at all); bare patches wider than a path fade out. pixel: m a pixel covers.
export const pathShader = (most) => `
uniform highp sampler2D uPathCells; uniform highp sampler2D uPaths;
vec2 pathWay = vec2(0.0, 99.0); // m along the piece the last pathAt chose, and m left to the path's end; 200: a yard, floated smooth
vec3 pathAt(vec2 p, float ragged, float pixel) {
  vec2 g = (p - vec2(${GRID.X0}.0, ${GRID.Z0}.0)) / ${GRID.CELL}.0; vec3 best = vec3(0.0);
  if (g.x < 0.0 || g.y < 0.0 || g.x >= ${GRID.N}.0 || g.y >= ${GRID.N}.0) return best;
  vec2 cell = texelFetch(uPathCells, ivec2(g), 0).rg; int first = int(cell.x), n = int(cell.y);
  for (int i = 0; i < ${Math.max(1, most)}; i++) {
    if (i >= n) break;
    int at = (first + i) * 2; vec4 s = texelFetch(uPaths, ivec2(at % ${WIDE}, at / ${WIDE}), 0); vec4 w = texelFetch(uPaths, ivec2((at + 1) % ${WIDE}, (at + 1) / ${WIDE}), 0);
    vec2 d = s.zw - s.xy, o = p - s.xy; float t = dot(o, d) / max(dot(d, d), 1e-4); if ((w.y == 4.0 || w.y == 7.0 || w.y == 10.0) && ((t < 0.0 && w.z > 0.5) || (t > 1.0 && w.w > 0.5))) continue; bool yard = w.y == 10.0; if (yard) w.y = 6.0; if (w.y > 10.5) w.y = w.y == 11.0 ? 4.5 : w.y == 13.0 ? 5.5 : 4.4; /* 11: brown earth trodden bare, 12: the same with turf along its middle, 13: the grey-brown sand and grit of a boatyard */ // ruts end square: rounded off, the two met in a loop; and so does a yard (10), concrete like the rest
    float off = length(o - d * clamp(t, 0.0, 1.0)) + ragged * (w.y > 1.5 ? (w.y == 5.0 ? 0.4 : w.y == 7.0 ? 0.25 : 0.12) : min(w.x, w.y == 1.0 ? 0.5 : 9.0));
    float soft = min(max(pixel, w.y == 6.0 || w.y >= 8.0 ? 0.1 : 0.25 + (w.y == 0.0 ? max(0.0, w.x - 1.2) : 0.0)), 5.0), much = smoothstep(-0.5, 0.5, (w.x - off) / soft) * min(1.0, 2.0 * w.x / soft);
    if (much > best.x || (much == best.x && (w.y == best.y || (w.y >= 6.0 && w.y != 7.0 && best.y >= 6.0 && best.y != 7.0)) && off / w.x < best.z)) { best = vec3(much, w.y, off / w.x); float l = length(d); pathWay = vec2(t * l, yard ? 200.0 : w.w > 0.5 ? (1.0 - t) * l : 99.0); } // the second: where two pieces of one path meet, the nearer middle; and so where one lot of concrete runs into another, with no edge between
  }
  return best;
}`;

// The squares of sea the maps are kept for, and how to read one.
// The square the swell is kept for: from the Western Rocks to the Eastern Isles. Beyond it the edge's values carry on.
export const NSWELL = 16; // swell waves
export const SWELL_AREA = { x0: -6500, z0: -7500, size: 11500, n: 512 };
export const FETCH_AREA = { x0: -10000, z0: -10000, size: 18000, n: 256 };
export const GROUND_AREA = { x0: -10000, z0: -10000, size: 18000, n: 1201 };

// A bilinear lookup in a square raster, held at its edges.
export function rasterLookup(data, { x0, z0, size, n }) {
  const s = (n - 1) / size, top = n - 1.0001;
  return (x, z) => {
    let a = (x - x0) * s, b = (z - z0) * s;
    a = a < 0 ? 0 : a > top ? top : a; b = b < 0 ? 0 : b > top ? top : b;
    const i = a | 0, j = b | 0, o = j * n + i;
    a -= i; b -= j;
    return (data[o] * (1 - a) + data[o + 1] * a) * (1 - b) + (data[o + n] * (1 - a) + data[o + n + 1] * a) * b;
  };
}

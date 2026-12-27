// Positions: the British National Grid (EPSG:27700) and compass bearings, in the game's axes.
// The game's origin is E 90000, N 10000 (SV 900 100): x = E - 90000, z = 10000 - N. +X east, +Z south, Y up.
export const ORIGIN = { e: 90000, n: 10000 };
export const fromGrid = (e, n) => ({ x: e - ORIGIN.e, z: ORIGIN.n - n });
export const toGrid = (x, z) => ({ e: x + ORIGIN.e, n: ORIGIN.n - z });
// 'SV 9020 1085' or 'SV90201085' (4, 6, 8 or 10 figures): the south-west corner of that square.
export function fromGridRef(ref) {
  const m = /^SV\s*(\d+)\s*(\d*)$/i.exec(ref.trim());
  const d = m && m[1] + m[2];
  if (!d || d.length % 2 || d.length > 10) throw new Error(`Not an SV grid reference: ${ref}`);
  const h = d.length / 2, s = 10 ** (5 - h);
  return fromGrid(+d.slice(0, h) * s, +d.slice(h) * s);
}
// A boat's heading (radians about +Y; forward is (sin h, cos h) in x, z) and a compass bearing in degrees (grid north).
export const bearingOf = (h) => ((180 - (h * 180) / Math.PI) % 360 + 360) % 360;
export const headingOf = (bearing) => ((180 - bearing) * Math.PI) / 180;
export const headingTo = (ax, az, bx, bz) => Math.atan2(bx - ax, bz - az);
export const wrap = (a) => Math.atan2(Math.sin(a), Math.cos(a));

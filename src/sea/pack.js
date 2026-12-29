// The sea's maps packed as the graphics card reads them: half floats, four to a texel.
import { DataUtils } from 'three';
import { FETCH_AREA, NSWELL, SWELL_AREA } from './areas.js';

const S2 = SWELL_AREA.n ** 2, F2 = FETCH_AREA.n ** 2;

// Two swell waves to a layer, re and im of each. swellAt(m): where wave m starts; its next point is 4 further on.
export const swellAt = (m) => (m >> 1) * S2 * 4 + (m & 1) * 2;
export function packSwell(envs) {
  const out = new Uint16Array(S2 * 4 * (NSWELL / 2)), H = DataUtils.toHalfFloat;
  envs.forEach((e, m) => { const b = swellAt(m); for (let i = 0; i < S2; i++) { out[b + i * 4] = H(e[i * 2]); out[b + i * 4 + 1] = H(e[i * 2 + 1]); } });
  return out;
}

// The fetch's table rows, four directions to a layer, then what the stream makes of each direction.
export function packFetch(fetch, gain) {
  const nd = fetch.length, out = new Uint16Array(F2 * nd * 2), H = DataUtils.toHalfFloat;
  for (let d = 0; d < nd; d++) { const b = (d >> 2) * F2 * 4 + (d & 3); for (let i = 0; i < F2; i++) { out[b + i * 4] = H(fetch[d][i]); out[b + F2 * nd + i * 4] = H(gain[d][i]); } }
  return out;
}

// Every half float's value, to read the packed maps on the processor.
let table = null;
export const halves = () => (table ??= Float32Array.from({ length: 65536 }, (_, i) => DataUtils.fromHalfFloat(i)));

// Everything the sea needs for one height of the tide, worked out off the main thread (tides.js). The first message is the ground and the weather; each after it is a height.
import { burstSites, coastMap, shoreField, underfoot } from './field.js';
import { packFetch, packSwell } from './pack.js';
import { solveStream } from './stream.js';
import { GROUND_AREA, makeWaves, rasterLookup, solveSwell } from './waves.js';

let g = null;
onmessage = ({ data }) => {
  if (data.heights) { const { heights, depth } = data; g = { ...data, ground: rasterLookup(heights, GROUND_AREA), felt: rasterLookup(underfoot(heights, GROUND_AREA.n), GROUND_AREA), fine: rasterLookup(depth.data, depth) }; return; }
  const { conditions: c, plan, heights, ground, felt, fine } = g, { level, hour, range } = data, area = GROUND_AREA, tide = { level, hour, range };
  const coast = coastMap({ heights, level, area }), stream = solveStream({ heights, level, range }).at(hour);
  const waves = makeWaves({ conditions: { ...c, tide }, plan, field: solveSwell(ground, plan, level, plan.swell, coast), ground, felt, stream });
  const shore = shoreField({ heights, level, area, hs: (x, z) => waves.hs(x, z).all, fine, coast });
  const out = { ...tide, packed: packSwell(waves.field.envs), fetch: waves.fetch, gain: waves.gain, fetchPacked: packFetch(waves.fetch, waves.gain), stream, shore, sites: burstSites({ waves, wind: c.wind, heights, shore, area }) };
  postMessage(out, [out.packed.buffer, out.fetchPacked.buffer, shore.buffer, stream.u.buffer, stream.v.buffer, ...out.fetch.map((f) => f.buffer), ...out.gain.map((f) => f.buffer)]);
};

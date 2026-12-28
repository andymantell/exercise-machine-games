// The swell's solve off the main thread: the ground's heights come once, then each message is a share of the waves.
import { coastMap } from './field.js';
import { solveSwell, rasterLookup, GROUND_AREA } from './waves.js';

onmessage = ({ data: { ground, plan, level, comps, id } }) => {
  const f = solveSwell(rasterLookup(ground, GROUND_AREA), plan, level, comps, coastMap({ heights: ground, level, area: GROUND_AREA }));
  postMessage({ id, envs: f.envs }, f.envs.map((e) => e.buffer));
};

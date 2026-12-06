// The background half of a growing river: its own copy of the course, grown by the same calls as the page's, so
// the slow work (the solvers' region of bed, the valley's meshes) happens off the frame. Messages:
//   { op: 'init', seed, reaches } | { op: 'extend', reaches } | { op: 'close' }
//   { op: 'region', id, minx, minz, size }  -> { id, world }   (bed and guess arrays transferred)
//   { op: 'chunk', id, s0, s1 }             -> { id, land, water, spots }
import { makeCourse } from './course.js';
import { bakeRegion } from './world.js';
import { landChunk, waterChunk, treeSpots } from './valley.js';

export function handler() {
  let course = null;
  return (m) => {
    if (m.op === 'init') { course = makeCourse(m.seed, m.reaches); return null; }
    if (m.op === 'extend') { course.extend(m.reaches); return null; }
    if (m.op === 'close') { course.close(); return null; }
    if (m.op === 'region') {
      const world = bakeRegion(course, m.minx, m.minz, m.minx + m.size, m.minz + m.size);
      return { msg: { id: m.id, world }, transfer: [world.bed.buffer, world.guess.buffer] };
    }
    if (m.op === 'chunk') {
      const land = landChunk(course, m.s0, m.s1), water = waterChunk(course, m.s0, m.s1), spots = treeSpots(course, m.s0, m.s1);
      return { msg: { id: m.id, land, water, spots }, transfer: [land.pos.buffer, land.col.buffer, land.nrm.buffer, land.idx.buffer, water.pos.buffer, water.depth.buffer, water.vel.buffer, water.idx.buffer] };
    }
    throw new Error(`unknown op ${m.op}`);
  };
}

if (typeof self !== 'undefined' && typeof window === 'undefined' && typeof self.postMessage === 'function') {
  const h = handler();
  self.onmessage = (e) => {
    try {
      const r = h(e.data);
      if (r) self.postMessage(r.msg, r.transfer);
    } catch (err) {
      self.postMessage({ id: e.data.id, error: String(err && err.stack || err) });
    }
  };
}

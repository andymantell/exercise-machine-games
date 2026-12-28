import { DataUtils } from 'three';
import { build } from './build.js';

self.onmessage = ({ data }) => {
  const r = build(data, DataUtils.toHalfFloat), all = [r.sky.buffer, ...Object.values(r.pictures).map((p) => p.buffer)];
  for (const m of Object.values(r.meshes)) for (const a of Object.values(m)) all.push(a.buffer);
  self.postMessage(r, all);
};

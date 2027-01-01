// Builds squares off the main thread, one at a time, in the order asked.
import { Squares, buffers, tell } from './squares.js';

let squares;
onmessage = ({ data: { id, files, keys, season, windows, job } }) => {
  if (files) squares = new Squares(files, tell);
  if (keys !== undefined) postMessage({ id, done: squares.keys(keys, season) });
  if (windows !== undefined) { const done = squares.windows(windows); postMessage({ id, done }, [done.buffer]); }
  if (job) { const done = squares.build(job); postMessage({ id, done }, buffers(done)); }
};

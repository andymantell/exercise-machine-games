// Builds squares off the main thread, one at a time, in the order asked.
import { Squares, buffers } from './squares.js';

let squares;
onmessage = ({ data: { id, files, keys, job } }) => {
  if (files) squares = new Squares(files);
  if (keys !== undefined) postMessage({ id, done: squares.keys(keys) });
  if (job) { const done = squares.build(job); postMessage({ id, done }, buffers(done)); }
};

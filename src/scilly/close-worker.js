// Fetches and makes squares of close ground off the main thread, one at a time.
import { buildClose, ready, unpackClose } from './close-build.js';

let last = Promise.resolve();
onmessage = ({ data: { id, url, step, off } }) => {
  last = last.then(async () => {
    try {
      const r = await fetch(url);
      if (!r.ok) throw new Error(`${url}: ${r.status}`);
      const h = await unpackClose(new Uint8Array(await r.arrayBuffer()), step);
      await ready;
      const done = buildClose(h, off);
      postMessage({ id, done }, [done.position.buffer, done.normal.buffer, done.index.buffer]);
    } catch (e) { postMessage({ id, failed: e.message }); }
  });
};

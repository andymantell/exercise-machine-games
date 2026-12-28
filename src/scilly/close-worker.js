// Fetches and makes squares of close ground off the main thread, one at a time.
import { buildClose, ready, unpackClose } from './close-build.js';

let last = Promise.resolve();
const packs = new Map(); // where the squares come joined in one file, for a host that takes few: url -> Promise of its bytes
const whole = (url) => { if (!packs.has(url)) packs.set(url, get(url).catch((e) => { packs.delete(url); throw e; })); return packs.get(url); };
async function get(url) { const r = await fetch(url); if (!r.ok) throw new Error(`${url}: ${r.status}`); return new Uint8Array(await r.arrayBuffer()); }
onmessage = ({ data: { id, url, part, step, off } }) => {
  last = last.then(async () => {
    try {
      const h = await unpackClose(part ? (await whole(url)).slice(...part) : await get(url), step);
      await ready;
      const done = buildClose(h, off);
      postMessage({ id, done }, [done.position.buffer, done.normal.buffer, done.index.buffer]);
    } catch (e) { postMessage({ id, failed: e.message }); }
  });
};

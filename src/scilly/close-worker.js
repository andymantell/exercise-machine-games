// Fetches and makes squares of close ground off the main thread, one at a time.
import { fitBlocks } from './blocks.js';
import { carver } from './carve.js';
import { buildClose, inner, letDown, lower, ready, unpackClose, widen } from './close-build.js';

let last = Promise.resolve();
const packs = new Map(); // where the squares come joined in one file, for a host that takes few: url -> Promise of its bytes
const whole = (url) => { if (!packs.has(url)) packs.set(url, get(url).catch((e) => { packs.delete(url); throw e; })); return packs.get(url); };
async function get(url) { const r = await fetch(url); if (!r.ok) throw new Error(`${url}: ${r.status}`); return new Uint8Array(await r.arrayBuffer()); }
const kept = new Map(); // the squares used last, unpacked: each serves its neighbours too
async function square({ url, part }, step) {
  const key = part ? `${url}#${part[0]}` : url; let h = kept.get(key); kept.delete(key); h ??= unpackClose(part ? (await whole(url)).slice(...part) : await get(url), step); kept.set(key, h);
  if (kept.size > 40) kept.delete(kept.keys().next().value);
  try { return await h; } catch (e) { kept.delete(key); throw e; }
}
onmessage = ({ data: { id, url, part, near, step, off, blocks, beds, loose, quays } }) => {
  last = last.then(async () => {
    try {
      let h = await square({ url, part }, step); if (near) { const all = await Promise.all(near.map((n) => n && square(n, step))); h = widen(h, (i, j) => all[(j + 1) * 3 + i + 1]); }
      if (quays) h = lower(h, quays.x, quays.z, (at) => carver(quays.rings, at));
      await ready;
      const done = buildClose(near ? letDown(h) : h, off, quays ? 2 : 1); done.blocks = blocks && fitBlocks(h, ...blocks, beds, loose); if (done.blocks) done.blocks.bare = inner(h);
      const parts = done.blocks ? [done.blocks.bare.buffer, ...['big', 'small', 'weed', 'beds'].flatMap((k) => [done.blocks[k].at.buffer, done.blocks[k].look.buffer])] : [];
      postMessage({ id, done }, [done.position.buffer, done.normal.buffer, done.index.buffer, ...(done.under ? [done.under.buffer] : []), ...parts]);
    } catch (e) { postMessage({ id, failed: e.message }); }
  });
};

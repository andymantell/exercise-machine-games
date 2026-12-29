// The page may hold 256 MiB in one version, and the models fill most of that, so pack.mjs squeezes them with gzip under their own names. The artifact's
// server sends them as they are; this opens them on the way in. Import it before anything that loads a model.
const plain = window.fetch.bind(window);
window.fetch = async (what, how) => {
  const r = await plain(what, how);
  if (!r.ok || !/\.glb$/.test(what.url ?? String(what))) return r;
  const b = await r.blob(), [x, y] = new Uint8Array(await b.slice(0, 2).arrayBuffer());
  return new Response(x === 0x1f && y === 0x8b ? b.stream().pipeThrough(new DecompressionStream('gzip')) : b); // not squeezed when run with vite
};

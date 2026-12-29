// Unpacks the scanned surfaces off the main thread (scans.js).
const pixels = async (url) => {
  const r = await fetch(url); if (!r.ok) throw new Error(`${url}: ${r.status}`);
  const b = await createImageBitmap(await r.blob(), { colorSpaceConversion: 'none' }), g = new OffscreenCanvas(b.width, b.height).getContext('2d', { willReadFrequently: true });
  g.drawImage(b, 0, 0); return g.getImageData(0, 0, b.width, b.height).data;
};

self.onmessage = async ({ data: { names, base, side: N } }) => {
  try {
    const colour = new Uint8Array(N * N * 4 * names.length), shape = new Uint8Array(N * N * 4 * names.length);
    await Promise.all(names.map(async (name, at) => {
      if (!name) return;
      const [c, s] = await Promise.all([pixels(`${base}${name}-c.webp`), pixels(`${base}${name}-s.webp`)]), W = 3 * N;
      for (let y = 0; y < N; y++) for (let x = 0; x < N; x++) { // the sheet's squares: normal x, normal y, roughness; height, openness
        const o = (at * N * N + y * N + x) * 4, i = (y * N + x) * 4, a = (y * W + x) * 4, b = ((y + N) * W + x) * 4;
        colour[o] = c[i]; colour[o + 1] = c[i + 1]; colour[o + 2] = c[i + 2]; colour[o + 3] = s[b];
        shape[o] = s[a]; shape[o + 1] = s[a + N * 4]; shape[o + 2] = s[a + N * 8]; shape[o + 3] = s[b + N * 4];
      }
    }));
    self.postMessage({ colour, shape }, [colour.buffer, shape.buffer]);
  } catch (e) { self.postMessage({ error: e.message }); }
};

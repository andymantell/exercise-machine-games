// Unpacks the scanned surfaces off the main thread (scans.js).
const pixels = async (url) => {
  const r = await fetch(url); if (!r.ok) throw new Error(`${url}: ${r.status}`);
  const b = await createImageBitmap(await r.blob(), { colorSpaceConversion: 'none' }), g = new OffscreenCanvas(b.width, b.height).getContext('2d', { willReadFrequently: true });
  g.drawImage(b, 0, 0); return g.getImageData(0, 0, b.width, b.height).data;
};

// The one picture of all the light material's surfaces (tools/scenery/light.py), into that material's own texels, each surface held to the mean the drawn one had.
async function light({ url, size: N, rows, data }) {
  const p = await pixels(url), W = 4 * N, n = N * N;
  rows.forEach((layer, row) => {
    const base = layer * n * 4; let bright = 0, warm = 0; for (let i = 0; i < n; i++) { bright += data[base + i * 4]; warm += data[base + i * 4 + 1]; } bright /= n; warm /= n;
    for (let y = 0; y < N; y++) for (let x = 0; x < N; x++) {
      const o = base + (y * N + x) * 4, i = (row * N + y) * W + x; data[o] = Math.min(255, (p[i * 4] / 127.5) * bright);
      data[o + 1] = Math.min(255, Math.max(0, warm + (p[(i + N) * 4] - 127.5) * 2)); data[o + 2] = p[(i + 2 * N) * 4]; data[o + 3] = p[(i + 3 * N) * 4];
    }
  });
  self.postMessage({ data }, [data.buffer]);
}

self.onmessage = async ({ data: { names, base, side: N, light: small } }) => {
  try {
    if (small) return await light(small);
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

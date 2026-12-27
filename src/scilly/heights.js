// The heights of Scilly's land and seabed, made by tools/scilly/build_terrain.py (docs/scilly-map.md). Metres above
// mean sea level. A base map of 8 m cells is always in memory; 2 m tiles are fetched round the camera; beyond the
// square a coarse map runs out to the open sea.
export async function unpack(response, width, height) {
  if (!response.ok) throw new Error(`Map file missing: ${response.url}`);
  let bytes = new Uint8Array(await response.arrayBuffer());
  // Some hosts unzip on the way, so look rather than assume.
  if (bytes[0] === 0x1f && bytes[1] === 0x8b) {
    bytes = new Uint8Array(await new Response(new Blob([bytes]).stream().pipeThrough(new DecompressionStream('gzip'))).arrayBuffer());
  }
  const n = width * height, out = new Int16Array(n);
  if (bytes.length !== n * 2) throw new Error(`Map file is the wrong size: ${response.url}`);
  for (let j = 0, k = 0; j < height; j++) for (let i = 0, v = 0; i < width; i++, k++) out[k] = v += (bytes[n + k] << 8) | bytes[k];
  return out;
}

const bilinear = (a, w, h, fx, fz) => {
  const i = Math.min(w - 2, Math.max(0, Math.floor(fx))), j = Math.min(h - 2, Math.max(0, Math.floor(fz)));
  const u = Math.min(1, Math.max(0, fx - i)), v = Math.min(1, Math.max(0, fz - j)), k = j * w + i;
  return (a[k] * (1 - u) + a[k + 1] * u) * (1 - v) + (a[k + w] * (1 - u) + a[k + w + 1] * u) * v;
};

export class Heights {
  // read(name) resolves to a Response, so Node can read the same files from disk.
  constructor(map, base, far, read) {
    Object.assign(this, map);
    this.baseMap = base; this.farMap = far; this.read = read;
    this.nBase = this.size / this.base + 1;
    this.nFine = this.tile / this.fine + 1;
    this.nTiles = this.size / this.tile;
    this.exists = new Uint8Array(this.nTiles ** 2);
    for (const [i, j] of this.tiles) this.exists[j * this.nTiles + i] = 1;
    this.fineMaps = new Array(this.nTiles ** 2).fill(null);
    this.pending = new Map();
    this.maxFine = 40; // 0.5 MB each
    this.onTile = null; // (i, j, loaded)
  }

  static async load(read) {
    const map = await (await read('map.json')).json();
    const n = map.size / map.base + 1;
    const [base, far] = await Promise.all([
      read('base.bin').then((r) => unpack(r, n, n)), read('far.bin').then((r) => unpack(r, map.far.n, map.far.n)),
    ]);
    return new Heights(map, base, far, read);
  }

  at(x, z) {
    const dx = x - this.x0, dz = z - this.z0;
    if (dx < 0 || dz < 0 || dx > this.size || dz > this.size) return this.farAt(x, z);
    const T = this.tile, i = Math.min(this.nTiles - 1, Math.floor(dx / T)), j = Math.min(this.nTiles - 1, Math.floor(dz / T));
    const f = this.fineMaps[j * this.nTiles + i];
    if (f) return bilinear(f, this.nFine, this.nFine, (dx - i * T) / this.fine, (dz - j * T) / this.fine) * this.step;
    return bilinear(this.baseMap, this.nBase, this.nBase, dx / this.base, dz / this.base) * this.step;
  }

  farAt(x, z) {
    const { x0, z0, cell, n } = this.far;
    return bilinear(this.farMap, n, n, (x - x0) / cell, (z - z0) / cell) * this.step;
  }

  // Fetches the fine tiles within `reach` of a point, nearest first, and lets go of the furthest when there are many.
  want(x, z, reach) {
    const T = this.tile, near = [];
    for (let j = 0; j < this.nTiles; j++) for (let i = 0; i < this.nTiles; i++) {
      const k = j * this.nTiles + i;
      if (!this.exists[k]) continue;
      const ax = this.x0 + i * T, az = this.z0 + j * T;
      const d = Math.hypot(Math.max(ax - x, 0, x - ax - T), Math.max(az - z, 0, z - az - T));
      if (d < reach || this.fineMaps[k]) near.push({ i, j, k, d });
    }
    near.sort((a, b) => a.d - b.d);
    const jobs = [];
    near.forEach((t, rank) => {
      if (rank >= this.maxFine || t.d > reach * 1.3) {
        if (this.fineMaps[t.k]) { this.fineMaps[t.k] = null; this.onTile?.(t.i, t.j, false); }
      } else if (!this.fineMaps[t.k]) {
        if (!this.pending.has(t.k) && this.pending.size < 4) this.pending.set(t.k, this.fetchTile(t));
        if (this.pending.has(t.k)) jobs.push(this.pending.get(t.k));
      }
    });
    return Promise.all(jobs);
  }

  async fetchTile({ i, j, k }) {
    try {
      this.fineMaps[k] = await unpack(await this.read(`fine/${i}_${j}.bin`), this.nFine, this.nFine);
      this.onTile?.(i, j, true);
    } catch (e) {
      console.warn(e.message); // the base map stands in, and the tile is asked for again later
      await new Promise((r) => { setTimeout(r, 3000); });
    } finally { this.pending.delete(k); }
  }
}

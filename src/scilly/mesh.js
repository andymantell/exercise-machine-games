// Draws the land and seabed as 256 m patches, each at a level of detail set by its distance from the eye.
import * as THREE from 'three';

const PATCH = 256;
const CELLS = [2, 4, 8, 16, 32]; // m between points at each level
const REACH = [260, 650, 1700, 4500, Infinity]; // m from the eye to which each is used
const HIDDEN = -45; // m: a patch with nothing above this is too deep to see

export class LandMesh {
  constructor(heights, material) {
    this.heights = heights; this.material = material;
    this.group = new THREE.Group(); this.group.name = 'land';
    this.index = CELLS.map((c) => skirted(PATCH / c));
    this.per = heights.size / PATCH;
    this.patches = [];
    const { baseMap: a, nBase: n, base, step } = heights, m = PATCH / base;
    for (let j = 0; j < this.per; j++) for (let i = 0; i < this.per; i++) {
      let lo = Infinity, hi = -Infinity;
      for (let v = 0; v <= m; v++) for (let u = 0; u <= m; u++) { const h = a[(j * m + v) * n + i * m + u] * step; if (h < lo) lo = h; if (h > hi) hi = h; }
      if (hi > HIDDEN) this.patches.push({ x: heights.x0 + i * PATCH, z: heights.z0 + j * PATCH, lo, hi, level: -1, fine: false, mesh: null });
    }
    this.level3 = coarser(a, n); // 16 m
    this.level4 = coarser(this.level3, (n + 1) / 2); // 32 m
    heights.onTile = (i, j) => {
      const T = heights.tile, x = heights.x0 + i * T, z = heights.z0 + j * T;
      for (const p of this.patches) if (p.x >= x && p.x < x + T && p.z >= z && p.z < z + T) p.stale = true;
    };
  }

  // Rebuilds the patches that need another level, nearest first, a few a frame. budget = Infinity does them all.
  update(eye, budget = 3) {
    const jobs = [];
    for (const p of this.patches) {
      const d = Math.hypot(Math.max(p.x - eye.x, 0, eye.x - p.x - PATCH), Math.max(p.z - eye.z, 0, eye.z - p.z - PATCH));
      let l = REACH.findIndex((r) => d < r);
      // Hold on to a finer level a little past its reach, so patches do not flicker between two.
      if (p.level >= 0 && l > p.level && d < REACH[p.level] * 1.15) l = p.level;
      const coarse = p.hi < -14 || !this.hasFine(p);
      if (coarse && l < 2) l = 2;
      if (l !== p.level || (p.stale && l < 2)) jobs.push([d, p, l]);
      p.stale = false;
    }
    jobs.sort((a, b) => a[0] - b[0]);
    for (const [, p, l] of jobs.slice(0, budget)) this.build(p, l);
    return jobs.length;
  }

  hasFine(p) {
    const h = this.heights;
    return !!h.fineMaps[Math.floor((p.z - h.z0) / h.tile) * h.nTiles + Math.floor((p.x - h.x0) / h.tile)];
  }

  build(p, level) {
    const h = this.heights, c = CELLS[level], n = PATCH / c, w = n + 1;
    let a, stride, i0, j0, k;
    if (level < 2) {
      const ti = Math.floor((p.x - h.x0) / h.tile), tj = Math.floor((p.z - h.z0) / h.tile);
      a = h.fineMaps[tj * h.nTiles + ti]; stride = h.nFine; k = c / h.fine;
      i0 = (p.x - h.x0 - ti * h.tile) / h.fine; j0 = (p.z - h.z0 - tj * h.tile) / h.fine;
    } else {
      a = [h.baseMap, this.level3, this.level4][level - 2]; stride = h.size / c + 1; k = 1;
      i0 = (p.x - h.x0) / c; j0 = (p.z - h.z0) / c;
    }
    const rows = a.length / stride, nv = w * w + 4 * w;
    const pos = new Float32Array(nv * 3), nor = new Int8Array(nv * 4);
    const get = (i, j) => a[Math.min(rows - 1, Math.max(0, j)) * stride + Math.min(stride - 1, Math.max(0, i))] * h.step;
    for (let j = 0, v = 0; j < w; j++) for (let i = 0; i < w; i++, v++) {
      const ii = i0 + i * k, jj = j0 + j * k;
      pos[v * 3] = i * c; pos[v * 3 + 1] = this.carve ? this.carve(p.x + i * c, p.z + j * c, get(ii, jj), c) : get(ii, jj); pos[v * 3 + 2] = j * c;
      // Slopes from this level's own spacing; one-sided at the edge of a fine tile.
      const iw = Math.max(0, ii - k), ie = Math.min(stride - 1, ii + k), jn = Math.max(0, jj - k), js = Math.min(rows - 1, jj + k);
      const gx = (get(ie, jj) - get(iw, jj)) / ((ie - iw) * (c / k)), gz = (get(ii, js) - get(ii, jn)) / ((js - jn) * (c / k));
      const s = 127 / Math.hypot(gx, 1, gz);
      nor[v * 4] = -gx * s; nor[v * 4 + 1] = s; nor[v * 4 + 2] = -gz * s;
    }
    // Skirts hang from each edge and hide the cracks between levels.
    const drop = 1.5 * c + 1;
    for (let e = 0, v = w * w; e < 4; e++) for (let i = 0; i < w; i++, v++) {
      const s = [i, n * w + i, i * w, i * w + n][e];
      for (let q = 0; q < 3; q++) pos[v * 3 + q] = pos[s * 3 + q] - (q === 1 ? drop : 0);
      for (let q = 0; q < 3; q++) nor[v * 4 + q] = nor[s * 4 + q];
    }
    const g = new THREE.BufferGeometry();
    g.setAttribute('position', new THREE.BufferAttribute(pos, 3));
    g.setAttribute('normal', new THREE.BufferAttribute(nor, 4, true));
    g.setIndex(this.index[level]);
    g.boundingBox = new THREE.Box3(new THREE.Vector3(0, p.lo - 60, 0), new THREE.Vector3(PATCH, p.hi + 15, PATCH));
    g.boundingSphere = g.boundingBox.getBoundingSphere(new THREE.Sphere());
    if (p.mesh) { p.mesh.geometry.setIndex(null); p.mesh.geometry.dispose(); p.mesh.geometry = g; }
    else {
      p.mesh = new THREE.Mesh(g, this.material);
      p.mesh.position.set(p.x, 0, p.z); p.mesh.receiveShadow = true;
      p.mesh.updateMatrixWorld(); p.mesh.matrixAutoUpdate = false;
      this.group.add(p.mesh);
    }
    p.level = level;
  }

  // carve(x, z, y, cell) gives the height to draw at a point, so that built things (quays) can take the land's place.
  // It changes only what is drawn: the heights that boats meet stay as surveyed.
  setCarve(carve) { this.carve = carve; for (const p of this.patches) p.level = -1; }

  setMaterial(m) { this.material = m; for (const p of this.patches) if (p.mesh) p.mesh.material = m; }
}

// Half the points: each takes the mean of the nine round it, and on land leans towards the highest, as the base map does.
function coarser(a, n) {
  const m = (n + 1) / 2, out = new Int16Array(m * m);
  for (let j = 0; j < m; j++) for (let i = 0; i < m; i++) {
    let sum = 0, top = -32768, k = 0;
    for (let v = Math.max(0, 2 * j - 1); v <= Math.min(n - 1, 2 * j + 1); v++) for (let u = Math.max(0, 2 * i - 1); u <= Math.min(n - 1, 2 * i + 1); u++) {
      const h = a[v * n + u]; sum += h; k++; if (h > top) top = h;
    }
    const mean = sum / k;
    out[j * m + i] = top > -100 ? mean + 0.6 * (top - mean) : mean;
  }
  return out;
}

function skirted(n) {
  const w = n + 1, out = [];
  for (let j = 0; j < n; j++) for (let i = 0; i < n; i++) { const a = j * w + i; out.push(a, a + w, a + 1, a + 1, a + w, a + w + 1); }
  for (let e = 0; e < 4; e++) for (let i = 0; i < n; i++) {
    const s = (q) => [q, n * w + q, q * w, q * w + n][e], a = s(i), b = s(i + 1), c = w * w + e * w + i, d = c + 1;
    out.push(a, b, c, b, d, c, a, c, b, b, c, d); // both sides: the eye can be either side of a crack
  }
  return new THREE.BufferAttribute(w * w + 4 * w > 65535 ? new Uint32Array(out) : new Uint16Array(out), 1);
}

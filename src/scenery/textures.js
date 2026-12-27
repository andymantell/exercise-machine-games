// The building stones, slates and boards, made at load: one tile of 4 m by 4 m a layer. Each texel holds
// brightness, how warm it is, and the surface's lean (a normal's x and y), so one read gives the lot.
import * as THREE from 'three';

export const LAYER = { rubble: 0, ashlar: 1, limewash: 2, render: 3, slate: 4, pantile: 5, sheet: 6, boards: 7, concrete: 8, glasshouse: 9 };
const N = 512, M = 4, LAYERS = 10;

const hash = (i, j, k = 0) => { let h = (i * 374761393 + j * 668265263 + k * 1442695041) | 0; h = Math.imul(h ^ (h >>> 13), 1274126177); return ((h ^ (h >>> 16)) >>> 0) / 4294967296; };
const wrap = (i, n) => ((i % n) + n) % n;
const smooth = (t) => t * t * (3 - 2 * t);
function noise(x, y, n, k) { // tiles every n cells
  const i = Math.floor(x), j = Math.floor(y), u = smooth(x - i), v = smooth(y - j), h = (a, b) => hash(wrap(a, n), wrap(b, n), k);
  return (h(i, j) * (1 - u) + h(i + 1, j) * u) * (1 - v) + (h(i, j + 1) * (1 - u) + h(i + 1, j + 1) * u) * v;
}
const fbm = (x, y, n, k) => noise(x * n, y * n, n, k) * 0.5 + noise(x * n * 2, y * n * 2, n * 2, k + 1) * 0.3 + noise(x * n * 4, y * n * 4, n * 4, k + 2) * 0.2;
const step = (a, b, t) => smooth(Math.min(1, Math.max(0, (t - a) / (b - a))));

// Stones in rough courses: [height, brightness, warmth]
function stones(x, y, rows, across, jitter, joint, k) {
  let best = 9, second = 9, id = 0;
  const j0 = Math.floor(y * rows);
  for (let dj = -1; dj <= 1; dj++) {
    const j = wrap(j0 + dj, rows), off = hash(j, 7, k), i0 = Math.floor(x * across - off);
    for (let di = -1; di <= 1; di++) {
      const i = wrap(i0 + di, across);
      const cx = i0 + di + 0.5 + off + (hash(i, j, k + 1) - 0.5) * jitter, cy = j0 + dj + 0.5 + (hash(i, j, k + 2) - 0.5) * jitter * 0.8;
      const dx = (x * across - cx) / across * rows * 0.72, dy = y * rows - cy;
      const d = (Math.abs(dx) ** 3 + Math.abs(dy) ** 3) ** (1 / 3);
      if (d < best) { second = best; best = d; id = i + j * 97; } else if (d < second) second = d;
    }
  }
  const edge = step(0, joint, second - best);
  return [edge, 0.62 + 0.55 * hash(id, 3, k), hash(id, 5, k), edge];
}

const RULES = {
  rubble: (x, y) => { const [h, b, w, e] = stones(x, y, 16, 11, 0.7, 0.16, 1), g = fbm(x, y, 32, 5); return [h * 0.05 + g * 0.012, (0.5 + 0.5 * e) * b * (0.72 + 0.5 * g), w]; },
  ashlar: (x, y) => { const [h, b, w, e] = stones(x, y, 12, 6, 0.1, 0.05, 11), g = fbm(x, y, 64, 15); return [h * 0.015 + g * 0.008, (0.75 + 0.25 * e) * (0.75 + 0.25 * b) * (0.8 + 0.4 * g), w * 0.6 + 0.2]; },
  limewash: (x, y) => { const [h] = stones(x, y, 16, 11, 0.7, 0.4, 1), g = fbm(x, y, 8, 25); return [h * 0.03, 0.9 + 0.08 * h - 0.14 * g * g, 0.5]; },
  render: (x, y) => { const g = fbm(x, y, 4, 35), f = fbm(x, y, 64, 36); return [f * 0.004, 0.94 - 0.12 * g * g + 0.05 * f, 0.5]; },
  slate: (x, y) => { // courses 0.18 m, a slate about 0.25 m wide
    const r = 22, j = Math.floor(y * r), fy = y * r - j, off = hash(wrap(j, r), 1, 41), n = 16, i = Math.floor(x * n + off), fx = x * n + off - i, id = hash(wrap(i, n), wrap(j, r), 42);
    const gap = Math.min(step(0, 0.05, fx), step(0, 0.05, 1 - fx)) * step(0, 0.1, fy);
    return [(1 - fy) * 0.012 + id * 0.004 + gap * 0.004, (0.55 + 0.45 * gap) * (0.75 + 0.4 * id) * (0.85 + 0.3 * fbm(x, y, 16, 43)), hash(i, j, 44)]; },
  pantile: (x, y) => {
    const r = 12, n = 18, j = Math.floor(y * r), fy = y * r - j, fx = x * n - Math.floor(x * n), id = hash(wrap(Math.floor(x * n), n), wrap(j, r), 51), s = Math.sin(fx * Math.PI);
    return [s * 0.045 + (1 - fy) * 0.02, (0.5 + 0.5 * s) * (0.7 + 0.45 * id) * step(0, 0.12, fy) * (0.8 + 0.4 * fbm(x, y, 8, 52)), id]; },
  sheet: (x, y) => { const s = Math.sin(x * 2 * Math.PI * 28); return [s * 0.012, 0.8 + 0.12 * s - 0.25 * fbm(x, y, 6, 61) ** 2, 0.5]; },
  boards: (x, y) => { const n = 28, i = Math.floor(y * n), f = y * n - i; return [f * 0.012, (0.55 + 0.45 * step(0, 0.12, f)) * (0.8 + 0.25 * hash(wrap(i, n), 1, 71)) * (0.85 + 0.3 * noise(x * 8, y * 160, 160, 72)), hash(wrap(i, n), 2, 71)]; },
  concrete: (x, y) => { const g = fbm(x, y, 6, 81), f = fbm(x, y, 64, 82); return [f * 0.004, 0.72 + 0.3 * g + 0.15 * f, 0.4]; },
  glasshouse: (x, y) => { const bar = Math.max(1 - step(0.03, 0.06, Math.abs(((x * 7) % 1) - 0.5)), 1 - step(0.02, 0.04, Math.abs(((y * 5) % 1) - 0.5))); return [bar * 0.02, 0.45 + 0.55 * bar, 0.4]; },
};

export function makeTextures(size = N) {
  const data = new Uint8Array(size * size * 4 * LAYERS), h = new Float32Array(size * size);
  for (const [name, at] of Object.entries(LAYER)) {
    const base = size * size * 4 * at, rule = RULES[name];
    for (let j = 0; j < size; j++) for (let i = 0; i < size; i++) {
      const o = j * size + i, [height, bright, warm] = rule((i + 0.5) / size, (j + 0.5) / size);
      h[o] = height; data[base + o * 4] = Math.min(255, bright * 200); data[base + o * 4 + 1] = warm * 255;
    }
    const k = size / M / 2;
    for (let j = 0; j < size; j++) for (let i = 0; i < size; i++) {
      const o = j * size + i, dx = (h[j * size + wrap(i + 1, size)] - h[j * size + wrap(i - 1, size)]) * k, dy = (h[wrap(j + 1, size) * size + i] - h[wrap(j - 1, size) * size + i]) * k;
      const l = Math.hypot(dx, dy, 1);
      data[base + o * 4 + 2] = 127.5 - (dx / l) * 127.5; data[base + o * 4 + 3] = 127.5 - (dy / l) * 127.5;
    }
  }
  const t = new THREE.DataArrayTexture(data, size, size, LAYERS);
  Object.assign(t, { wrapS: THREE.RepeatWrapping, wrapT: THREE.RepeatWrapping, magFilter: THREE.LinearFilter, minFilter: THREE.LinearMipmapLinearFilter, generateMipmaps: true, anisotropy: 4, needsUpdate: true });
  return t;
}

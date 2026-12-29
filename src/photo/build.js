// The path tracer's scene, made from the triangles the game drew (capture.js). No three.js and no page here, so it runs in a worker and in the tests.
// A corner off the graphics card is 12 numbers: place from the eye, way it faces, colour and kind (0 plain, 1 a leaf card, 2 bark), place on the leaf picture.
const HALF = new Float32Array(65536);
for (let h = 0; h < 65536; h++) {
  const e = (h >> 10) & 31, f = h & 1023, s = h & 32768 ? -1 : 1;
  HALF[h] = e === 0 ? s * f * 2 ** -24 : e === 31 ? (f ? NaN : s * Infinity) : s * (1 + f / 1024) * 2 ** (e - 15);
}
const TWO = new Uint8Array(65536); // a half number from 0 to 1, as an sRGB byte
for (let h = 0; h < 65536; h++) { const v = Math.min(1, Math.max(0, HALF[h] || 0)); TWO[h] = 255 * (v <= 0.0031308 ? v * 12.92 : 1.055 * v ** (1 / 2.4) - 0.055) + 0.5; }
export const FAR = 40000, depthByte = (d) => (d > 0 ? Math.min(255, Math.max(1, Math.log(Math.max(d, 0.5) / 0.5) / Math.log(FAR / 0.5) * 254 + 1)) : 0);

// The three pictures the materials read: colour, way faced, and distance with roughness and what it is (0 plain, 32 a standard material, more for metal). 8 bits, as the path tracer keeps them so.
export function pictures(albedo, normal, n) {
  const colour = new Uint8Array(n * 4), facing = new Uint8Array(n * 4), rest = new Uint8Array(n * 4);
  for (let i = 0; i < n * 4; i += 4) {
    for (let k = 0; k < 3; k++) { colour[i + k] = TWO[albedo[i + k]]; facing[i + k] = Math.min(255, Math.max(0, HALF[normal[i + k]] * 127.5 + 127.5)); }
    rest[i] = depthByte(HALF[albedo[i + 3]]); const q = Math.max(0, HALF[normal[i + 3]]), whole = Math.floor(q); rest[i + 1] = (q - whole) * 255; rest[i + 2] = whole * 32; // whole: what it is, as capture.js says
    colour[i + 3] = facing[i + 3] = rest[i + 3] = 255;
  }
  return { colour, facing, rest };
}

// What the picture shows at a place, or null if the place is hidden or outside it. m: clip matrix, column by column.
export function looker({ albedo, W, H, clip: m }) {
  const out = [0, 0, 0];
  return (x, y, z) => {
    const w = m[3] * x + m[7] * y + m[11] * z + m[15]; if (w < 0.3) return null;
    const i = Math.floor(((m[0] * x + m[4] * y + m[8] * z + m[12]) / w * 0.5 + 0.5) * W), j = Math.floor(((m[1] * x + m[5] * y + m[9] * z + m[13]) / w * 0.5 + 0.5) * H);
    if (i < 0 || j < 0 || i >= W || j >= H) return null;
    const o = (j * W + i) * 4, d = HALF[albedo[o + 3]], r = Math.hypot(x, y, z);
    if (Math.abs(d - r) > 0.02 * r + 0.05) return null;
    for (let k = 0; k < 3; k++) out[k] = HALF[albedo[o + k]];
    return out;
  };
}

const middle = (a) => { a.sort((x, y) => x - y); return a[a.length >> 1]; };

/** Joins corners that are the same, drops triangles with no area, and turns those that face away from their own normals.
 * parts: [{ soup, want?, flat?, gain?, look?, hidden? }]. want(kind) picks triangles; flat faces them by their own plane; look colours them
 * from the picture, with `hidden: 'middle'` giving the unseen ones the middle colour of the seen instead of their own. */
export function mesh(parts) {
  let most = 0; for (const p of parts) most += p.soup.length / 12;
  let size = 1024; while (size < most * 1.5) size *= 2;
  const table = new Int32Array(size).fill(-1), v = new Float32Array(most * 11), index = new Uint32Array(most), bits = new Uint32Array(v.buffer); let n = 0, used = 0;
  for (const { soup: s, want, flat, gain = 1, look, hidden } of parts) {
    let mid = null;
    if (look && hidden === 'middle') {
      const seen = [[], [], []], step = 12 * Math.max(1, Math.floor(s.length / 12 / 40000));
      for (let o = 0; o < s.length; o += step) { const c = look(s[o], s[o + 1], s[o + 2]); if (c) for (let k = 0; k < 3; k++) seen[k].push(c[k]); }
      mid = seen[0].length ? seen.map(middle) : [0.1, 0.1, 0.06];
    }
    for (let t = 0; t < s.length; t += 36) {
      if (want && !want(Math.round(s[t + 9]))) continue;
      const ax = s[t + 12] - s[t], ay = s[t + 13] - s[t + 1], az = s[t + 14] - s[t + 2], bx = s[t + 24] - s[t], by = s[t + 25] - s[t + 1], bz = s[t + 26] - s[t + 2];
      let gx = ay * bz - az * by, gy = az * bx - ax * bz, gz = ax * by - ay * bx; const l = Math.hypot(gx, gy, gz);
      if (!(l > 1e-9)) continue;
      gx /= l; gy /= l; gz /= l;
      const turn = gx * (s[t + 3] + s[t + 15] + s[t + 27]) + gy * (s[t + 4] + s[t + 16] + s[t + 28]) + gz * (s[t + 5] + s[t + 17] + s[t + 29]) < 0, q = turn ? -1 : 1;
      for (let c = 0; c < 3; c++) {
        const o = t + 12 * (turn ? 2 - c : c), a = n * 11, seen = look?.(s[o], s[o + 1], s[o + 2]);
        for (let k = 0; k < 3; k++) {
          v[a + k] = Math.round(s[o + k] * 1e4) / 1e4 + 0;
          v[a + 3 + k] = Math.round((flat ? q * (k === 0 ? gx : k === 1 ? gy : gz) : s[o + 3 + k]) * 1e3) / 1e3 + 0;
          v[a + 6 + k] = Math.round(Math.min(4, Math.max(0, look ? (seen ? seen[k] : mid ? mid[k] : s[o + 6 + k] * 0.8) : s[o + 6 + k] * gain)) * 1e3) / 1e3 + 0;
        }
        v[a + 9] = s[o + 10]; v[a + 10] = s[o + 11];
        let h = 2166136261; for (let k = 0; k < 11; k++) { h = Math.imul(h ^ bits[a + k], 16777619); h ^= h >>> 15; }
        let slot = h & (size - 1), found = -1;
        for (; table[slot] >= 0; slot = (slot + 1) & (size - 1)) {
          const b = table[slot] * 11; let same = true; for (let k = 0; k < 11; k++) if (bits[b + k] !== bits[a + k]) { same = false; break; }
          if (same) { found = table[slot]; break; }
        }
        if (found < 0) { found = table[slot] = n++; }
        index[used++] = found;
      }
    }
  }
  const position = new Float32Array(n * 3), normal = new Float32Array(n * 3), color = new Float32Array(n * 3), uv = new Float32Array(n * 2);
  for (let i = 0; i < n; i++) {
    for (let k = 0; k < 3; k++) { position[i * 3 + k] = v[i * 11 + k]; normal[i * 3 + k] = v[i * 11 + 3 + k]; color[i * 3 + k] = v[i * 11 + 6 + k]; }
    uv[i * 2] = v[i * 11 + 9]; uv[i * 2 + 1] = v[i * 11 + 10];
  }
  return { position, normal, color, uv, index: index.slice(0, used) };
}

// The sky all round in half numbers, from the game's upper half (first row the horizon), with the sun's own disc at its real width.
// The game's columns run from north through east; three.js's begin a quarter turn on.
export function surround({ sky, w, h, sunDir: s, sunColor }, toHalf) {
  const out = new Uint16Array(w * h * 2 * 4), one = toHalf(1), low = [0, 0, 0], tint = [0.25, 0.35, 0.4];
  for (let i = 0; i < w * 4; i += 4) for (let k = 0; k < 3; k++) low[k] += HALF[sky[i + k]] / w;
  const under = low.map((c, k) => toHalf(c * tint[k]));
  for (let j = 0; j < h * 2; j++) for (let i = 0; i < w; i++) {
    const o = (j * w + i) * 4, from = j < h ? -1 : ((j - h) * w + (i + w / 4) % w) * 4;
    for (let k = 0; k < 3; k++) out[o + k] = from < 0 ? under[k] : sky[from + k];
    out[o + 3] = one;
  }
  if (s[1] <= 0) return out;
  const el = Math.asin(s[1]), az = Math.atan2(s[0], -s[2]), R = 0.0052, px = [], cell = Math.PI / (2 * h) * (2 * Math.PI / w); let solid = 0;
  for (let j = Math.max(h, Math.floor((el - R * 2) / Math.PI * 2 * h) + h); j <= Math.min(h * 2 - 1, Math.ceil((el + R * 2) / Math.PI * 2 * h) + h); j++) {
    const e = (j + 0.5) / (2 * h) * Math.PI - Math.PI / 2, wide = Math.min(w / 2, Math.ceil(R * 2 / Math.max(Math.cos(e), 1e-3) / (2 * Math.PI) * w)), mid = Math.round((az / (2 * Math.PI) + 0.5) * w);
    for (let q = mid - wide; q <= mid + wide; q++) {
      const a = ((q + 0.5) / w - 0.5) * 2 * Math.PI, dot = Math.sin(a) * Math.cos(e) * s[0] + Math.sin(e) * s[1] - Math.cos(a) * Math.cos(e) * s[2];
      if (dot < Math.cos(R)) continue;
      px.push((j * w + ((q - w / 4) % w + w) % w) * 4); solid += Math.cos(e) * cell;
    }
  }
  for (const o of px) for (let k = 0; k < 3; k++) out[o + k] = toHalf(Math.min(65000, sunColor[k] / solid));
  return out;
}

export function build(c, toHalf) {
  const look = looker(c), s = (k) => c.soups[k] ?? new Float32Array(0), leaf = (k) => k === 1;
  // Leaves and grass let light through as well as throwing it back, which a plain surface cannot, so theirs is made up for in the colour (1.6). The leaf picture is 3.2 times too dark to fit 8 bits, and knows nothing of the 0.6 the game keeps of a leaf's colour (leafy in app/air.js).
  const meshes = {
    leaf: mesh([{ soup: s('plants'), want: leaf, flat: true, gain: 3.2 * 1.6 * 0.6 }]),
    grass: mesh([{ soup: s('grass'), flat: true, gain: 1.6 }]),
    water: mesh([{ soup: s('water'), look }]),
    solid: mesh([{ soup: s('land'), look, hidden: 'middle' }, { soup: s('rocks'), look, hidden: 'middle' }, { soup: s('built'), look }, { soup: s('plants'), want: (k) => !leaf(k), look }]),
  };
  return { meshes, pictures: pictures(c.albedo, c.normal, c.W * c.H), sky: surround(c, toHalf) };
}

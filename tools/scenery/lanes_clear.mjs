// Opens hedges.bin where a road or path goes through it: the survey sees leaves over a lane as one hedge from side to side, and a lane mapped by hand may lie a metre
// inside the hedge beside it. A hedge that crosses is cut, with a gap as wide as the way; one that runs along inside a road's edge is moved out beside it.
// usage: node lanes_clear.mjs [SCENERYDIR]   reads paths.json, rewrites hedges.bin. Run it after plants.py or when a road is moved; a second run changes nothing much.
import fs from 'node:fs';
const DIR = process.argv[2] ?? new URL('../../public/scenery', import.meta.url).pathname, { paths } = JSON.parse(fs.readFileSync(`${DIR}/paths.json`, 'utf8'));
const CELL = 16, bins = new Map(), key = (i, j) => i * 65536 + j;
for (const [kind, half, ...p] of paths) if (kind !== 5) for (let i = 0; i + 3 < p.length; i += 2) {
  const s = [p[i] / 10, p[i + 1] / 10, p[i + 2] / 10, p[i + 3] / 10, half / 10, kind === 2 || kind === 3 || kind === 6 || kind >= 8];
  for (let a = Math.floor((Math.min(s[0], s[2]) - 6) / CELL); a <= Math.floor((Math.max(s[0], s[2]) + 6) / CELL); a++) for (let b = Math.floor((Math.min(s[1], s[3]) - 6) / CELL); b <= Math.floor((Math.max(s[1], s[3]) + 6) / CELL); b++) { const k = key(a + 2000, b + 2000); if (!bins.has(k)) bins.set(k, []); bins.get(k).push(s); }
}
// Beside a road, turf before the leaves begin: P730 and P851 have 0.5 to 1 m of it each side of a lane 3 m wide, and a hedge's leaves are drawn 0.35 m beyond its width.
const VERGE = 0.95, THIN = 1.6, TALL = 6; // THIN: m, a wide hedge is cut back to this before it is moved. TALL: a hedge higher than this is a tree the survey ran into, and the tree is there as well
// How far off the middle of the nearest way that is too near: { short: m it would have to move, x, z: which way, cross: on it }.
export function clash(x, z, w) {
  let worst = null; for (const [ax, az, bx, bz, half, road] of bins.get(key(Math.floor(x / CELL) + 2000, Math.floor(z / CELL) + 2000)) ?? []) {
    const dx = bx - ax, dz = bz - az, t = Math.min(1, Math.max(0, ((x - ax) * dx + (z - az) * dz) / (dx * dx + dz * dz || 1))), ox = x - ax - dx * t, oz = z - az - dz * t, d = Math.hypot(ox, oz), short = half + (road ? w / 2 + VERGE : 0.2) - d;
    if (short > 0 && (!worst || short > worst.short)) worst = { short, x: ox / (d || 1), z: oz / (d || 1), on: d < half + (road ? 0.35 : 0.2), road, half, dx, dz };
  }
  return worst;
}
const data = new Int16Array(fs.readFileSync(`${DIR}/hedges.bin`).buffer.slice(0)), out = []; let cuts = 0, moved = 0, dropped = 0, runs = 0;
for (let o = 0; o < data.length;) {
  const n = data[o++], pts = []; runs++;
  for (let i = 0; i < n; i++, o += 5) pts.push([data[o] / 2, data[o + 1] / 2, data[o + 2], Math.min(TALL * 10, data[o + 3]), data[o + 4]]);
  const all = []; // the run every metre, its own corners kept
  for (let i = 0; i < n; i++) { all.push([...pts[i], true]); if (i === n - 1) break; const b = pts[i + 1], L = Math.hypot(b[0] - pts[i][0], b[1] - pts[i][1]), m = Math.floor(L); for (let k = 1; k < m; k++) all.push([...pts[i].map((v, q) => v + ((b[q] - v) * k) / m), false]); }
  const hits = all.map((p) => clash(p[0], p[1], p[4] / 10)); if (!hits.some(Boolean)) { out.push([pts]); continue; }
  const gone = all.map(() => false);
  for (let i = 0; i < all.length; i++) {
    const c = hits[i]; if (!c || c.short < 0.4 && !c.on) continue; const a = all[Math.max(0, i - 1)], b = all[Math.min(all.length - 1, i + 1)], hx = b[0] - a[0], hz = b[1] - a[1], along = Math.abs(hx * c.dx + hz * c.dz) / ((Math.hypot(hx, hz) || 1) * (Math.hypot(c.dx, c.dz) || 1));
    if (along < 0.75) { if (c.on || c.road && c.short > 0.5) gone[i] = true; } // across it
    else if (c.road) { if (c.short > 3.1) gone[i] = true; else { const cut = Math.min(c.short, Math.max(0, all[i][4] / 10 - THIN)), go = c.short - cut / 2; all[i][4] -= cut * 10; all[i][0] += c.x * go; all[i][1] += c.z * go; all[i][5] = 'moved'; moved++; } }
    else if (c.on) gone[i] = true;
  }
  const parts = [[]]; all.forEach((p, i) => { if (gone[i]) { if (parts.at(-1).length) parts.push([]); } else parts.at(-1).push(p); });
  if (gone.some(Boolean)) cuts++;
  const keep = parts.filter((r) => r.length > 1 && Math.hypot(r.at(-1)[0] - r[0][0], r.at(-1)[1] - r[0][1]) > 1.4 || (r.length > 1 && !gone.some(Boolean))); dropped += parts.filter((r) => r.length).length - keep.length;
  // the samples that lie on the line between their neighbours go again
  out.push(keep.map((r) => { const s = [r[0]]; for (let i = 1; i < r.length - 1; i++) { const a = s.at(-1), b = r[i + 1], p = r[i], L = Math.hypot(b[0] - a[0], b[1] - a[1]) || 1, off = Math.abs((p[0] - a[0]) * (b[1] - a[1]) - (p[1] - a[1]) * (b[0] - a[0])) / L; if (p[5] === true || off > 0.3 || (p[5] === 'moved' && Math.hypot(p[0] - a[0], p[1] - a[1]) > 6)) s.push(p); } s.push(r.at(-1)); return s; }));
}
const flat = out.flat().flatMap((r) => [r.length, ...r.flatMap((p) => [Math.round(p[0] * 2), Math.round(p[1] * 2), Math.round(p[2]), Math.round(p[3]), Math.round(p[4])])]);
fs.writeFileSync(`${DIR}/hedges.bin`, new Uint8Array(new Int16Array(flat).buffer));
console.log(`${runs} runs, ${cuts} cut, ${dropped} scraps dropped, ${moved} m moved off a road; ${data.length * 2} to ${flat.length * 2} bytes`);

// Trees and bushes too: a crown that hangs over a lane is trimmed by up to a third and the rest of the way it is moved. A tall tree may reach out over the lane, a bush may not.
const T = new Int16Array(fs.readFileSync(`${DIR}/trees.bin`).buffer.slice(0)), kept = []; let trimmed = 0, felled = 0;
for (let o = 0; o < T.length; o += 6) {
  const t = [...T.slice(o, o + 6)], x = t[0] / 2, z = t[1] / 2, r = t[4] / 10, reach = t[3] >= 70 ? Math.max(1, r - 1.8) : r; let worst = null;
  for (const [ax, az, bx, bz, half, road] of bins.get(key(Math.floor(x / CELL) + 2000, Math.floor(z / CELL) + 2000)) ?? []) {
    if (!road) continue; const dx = bx - ax, dz = bz - az, u = Math.min(1, Math.max(0, ((x - ax) * dx + (z - az) * dz) / (dx * dx + dz * dz || 1))), ox = x - ax - dx * u, oz = z - az - dz * u, d = Math.hypot(ox, oz), short = half + 0.5 + reach - d;
    if (short > 0.3 && (!worst || short > worst.short)) worst = { short, x: ox / (d || 1), z: oz / (d || 1) };
  }
  if (worst) { const cut = Math.min(worst.short, r * 0.33), go = worst.short - cut; if (go > 2.5) { felled++; continue; } t[4] = Math.round((r - cut) * 10); t[0] = Math.round((x + worst.x * go) * 2); t[1] = Math.round((z + worst.z * go) * 2); trimmed++; }
  kept.push(...t);
}
fs.writeFileSync(`${DIR}/trees.bin`, new Uint8Array(new Int16Array(kept).buffer)); console.log(`trees: ${T.length / 6}, ${trimmed} trimmed or moved back from a road, ${felled} stood on one`);

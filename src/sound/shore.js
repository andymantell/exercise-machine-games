// Where the shore is from where one stands, what it is made of and how hard the sea comes in on it; and when the next wave of the ones drawn on a beach gets to its edge. No sound in here, and
// no three.js, so that tests can read it. docs/sound.md.
const TAU = Math.PI * 2;

// The rings that are looked along for the water's edge, m.
export const RINGS = [3, 7, 12, 18, 26, 36, 50, 68, 92, 125, 170, 230, 310, 420, 560, 740, 950];
export const WAYS = 32;

// From (x, z) along bearing number i: the first place where land gives way to water, or the other way about. heightAt(x, z), m; level: the tide. Null where there is none within the last ring.
// Of what it returns, nx and nz point out to sea; steep is the slope there, rise over run.
export function edge(x, z, i, heightAt, level, ways = WAYS) {
  const a = (i / ways) * TAU, sx = Math.sin(a), sz = Math.cos(a), dry = (d) => heightAt(x + sx * d, z + sz * d) > level, on = dry(0);
  let lo = 0, hi = 0;
  for (const r of RINGS) { if (dry(r) !== on) { hi = r; break; } lo = r; }
  if (!hi) return null;
  for (let k = 0; k < 6 && hi - lo > 0.5; k++) { const m = (lo + hi) / 2; if (dry(m) === on) lo = m; else hi = m; }
  const d = (lo + hi) / 2, px = x + sx * d, pz = z + sz * d, E = 6, gx = (heightAt(px + E, pz) - heightAt(px - E, pz)) / (2 * E), gz = (heightAt(px, pz + E) - heightAt(px, pz - E)) / (2 * E), steep = Math.hypot(gx, gz), s = on ? 1 : -1;
  return { x: px, z: pz, d, nx: steep > 0.005 ? -gx / steep : sx * s, nz: steep > 0.005 ? -gz / steep : sz * s, steep };
}

// What a piece of shore sounds like. kind: a name from the map of kinds (../scenery/ground.js), hs: how high the waves stand there, m.
export function voiceOf({ steep, kind, hs }) {
  if (kind === 'shingle') return 'shingle';
  if (steep > 0.34 || kind === 'rock' || kind === 'paved') return hs < 0.22 ? 'slap' : 'rock'; // a wall, a quay or a ledge: small waves knock and gulp at it
  return hs < 0.28 ? 'lap' : 'sand';
}

// What reaches the ear from the whole length of it: each way's piece is as long as it is far off, and a long line of noise falls off as its distance, not as the square of that.
// high: m from the ear down to the sea. found: what edge() gave, each with hs. Returns how loud, 0 to about 3 before any gain; near and far, its parts from within and beyond some 60 m;
// x and z, the way it comes from, whose length is 1 where it all comes from one side and 0 where it is all round.
export function shoreNoise(found, x, z, high, out = {}) {
  let near = 0, far = 0, ex = 0, ez = 0, all = 0;
  for (const e of found) { // as their height to the 0.85, so that a quiet day can still be heard: judged
    if (!e) continue;
    const dx = e.x - x, dz = e.z - z, d = Math.hypot(dx, dz, high, 4), a = Math.min(4, e.hs) ** 0.85, p = ((a * a) / WAYS) * (10 / d), f = d / (d + 60); // p: power
    near += p * (1 - f); far += p * f; all += p; const l = Math.hypot(dx, dz) || 1, flat = l / d; ex += (p * flat * dx) / l; ez += (p * flat * dz) / l;
  }
  out.near = Math.sqrt(near); out.far = Math.sqrt(far); out.x = all ? ex / all : 0; out.z = all ? ez / all : 0;
  return out;
}

// The numbers that ../sea/beach.js draws its waves by (hash1, soft2 and swash there): the same sums, so that a wave is heard as it is seen.
export function hash1(n) { let q = Math.imul(n | 0, 1597334677) >>> 0; q = Math.imul((q ^ (q >>> 15)) >>> 0, 3812015801 | 0) >>> 0; return (q >>> 8) / 16777216; }
export function soft2(x, y) {
  const i = Math.floor(x), j = Math.floor(y), fx = x - i, fy = y - j, u = fx * fx * (3 - 2 * fx), v = fy * fy * (3 - 2 * fy), k = i + j * 57;
  return (hash1(k) * (1 - u) + hash1(k + 1) * u) * (1 - v) + (hash1(k + 57) * (1 - u) + hash1(k + 58) * u) * v;
}
// The next wave to arrive at (x, z), where the water is d deep: in how many seconds, which wave it is, and how high it is as a share of the others (about 0.4 to 1.6).
// period and clock: x and z of the beach's uBeach. slope: of the beach there.
export function nextWave(x, z, d, slope, period, clock, out = {}) {
  const s = Math.min(0.3, Math.max(0.035, slope));
  const tau = clock + (0.6386 * (Math.sqrt(Math.max(d, 0) + 0.06) - 0.245)) / s - 9 * soft2(x / 61, z / 61) - 1.6 * soft2(x / 17 + 9, z / 17 + 9), n = Math.floor(tau / period) + 1;
  out.in = n * period - tau; out.n = n; out.size = (0.55 + 0.65 * hash1(n + 7)) * (0.65 + 0.7 * soft2(x / 23 + n * 3.7, z / 23 + n * 3.7));
  return out;
}

// Some of the pieces of shore, near ones first and no two closer together than they are far off: the ones whose waves are heard one by one.
export function pick(found, x, z, most, within) {
  const list = found.filter((e) => e && Math.hypot(e.x - x, e.z - z) < within).sort((a, b) => Math.hypot(a.x - x, a.z - z) - Math.hypot(b.x - x, b.z - z)), out = [];
  for (const e of list) { const apart = 8 + 0.5 * Math.hypot(e.x - x, e.z - z); if (out.every((o) => Math.hypot(o.x - e.x, o.z - e.z) > apart)) out.push(e); if (out.length === most) break; }
  return out;
}

// The small waves on a beach. On a gentle shore a wave rises as it feels the ground, breaks, and runs up the sand as a thin
// sheet with a thick edge of bubbles; then it slides back. The sea's own sum of waves cannot do that, so close to the
// water's edge it gives way to this: one wave after another, each arriving when its crest has had time to run in over the
// slope (its speed goes with the root of the depth), as high as the depth lets it be, and going up the beach by Stockdon
// and others' (2006) rule for run-up, 0.35 x slope x root(wave height x deep-water length). The shape of the sheet, how much each wave differs
// from the last and its foam are by eye. For the eye only: boats still ride the sea's own waves (waves.js).
import * as THREE from 'three';

const N = 256, CELL = 1, BLOCK = 4, NODE = 25; // cells across the map of the ground round the eye, and metres each; metres it slides by

// swash: x height over the tide, y how far it takes over from the sea's own waves, z foam. uSand: ground heights, and the height of the waves that come in there, m.
export const BEACH_GLSL = /* glsl */ `
uniform sampler2D uSand, uSandWide; uniform vec4 uSandAt, uBeach; uniform vec3 uSandWideAt; // uBeach: seconds between waves, root of their deep-water length, the time, the tide
float hash1(float n) { uint q = uint(int(n)) * 1597334677u; q = (q ^ (q >> 15)) * 3812015801u; return float(q >> 8) / 16777216.0; }
float soft2(vec2 p) { vec2 i = floor(p), f = p - i; f *= f * (3.0 - 2.0 * f); vec4 k = vec4(i.x + i.y * 57.0) + vec4(0.0, 1.0, 57.0, 58.0); return mix(mix(hash1(k.x), hash1(k.y), f.x), mix(hash1(k.z), hash1(k.w), f.x), f.y); }
vec2 wideUv(vec2 p) { return ((p - uSandWideAt.xy) / uSandWideAt.z * ${'(WIDE_ - 1.0)'} + 0.5) / WIDE_; }
// How steep the shore is here and how high the waves that reach it are, m; own: whether it is a beach, 0 to 1.
vec2 shoreAt(vec2 p, out float own) {
  vec2 a = abs(p - uSandAt.xy) * uSandAt.z; float far = max(a.x, a.y); if (uSandAt.w <= 0.0 || far > 0.48) { own = 0.0; return vec2(0.1, 0.1); }
  const float E = 12.0; vec2 g = vec2(textureLod(uSandWide, wideUv(p + vec2(E, 0.0)), 0.0).r - textureLod(uSandWide, wideUv(p - vec2(E, 0.0)), 0.0).r, textureLod(uSandWide, wideUv(p + vec2(0.0, E)), 0.0).r - textureLod(uSandWide, wideUv(p - vec2(0.0, E)), 0.0).r);
  float l = length(g), slope = l / (2.0 * E);
  own = (1.0 - smoothstep(0.22, 0.38, slope)) * smoothstep(0.012, 0.03, slope) * (1.0 - smoothstep(0.40, 0.48, far)); return vec2(clamp(slope, 0.035, 0.3), clamp(0.8 * textureLod(uSand, p * uSandAt.z, 0.0).g, 0.05, 1.8));
}
float runUp(vec2 b) { return max(0.04, 0.35 * b.x * sqrt(b.y) * uBeach.y); }
vec3 swash(vec2 p) {
  vec2 a = abs(p - uSandAt.xy) * uSandAt.z; float far = max(a.x, a.y); if (uSandAt.w <= 0.0 || far > 0.48) return vec3(0.0);
  float d = uBeach.w - textureLod(uSand, p * uSandAt.z, 0.0).r; if (d > 3.0 || d < -2.5) return vec3(0.0);
  float own; vec2 b = shoreAt(p, own); if (own <= 0.0) return vec3(0.0);
  float slope = b.x, H = b.y, heavy = smoothstep(0.18, 0.55, H); // a heavier sea leaves the water white for longer own *= 1.0 - smoothstep(0.9 * H + 0.15, 1.5 * H + 0.5, d); if (own <= 0.0) return vec3(0.0);
  float P = uBeach.x, tau = uBeach.z + 0.6386 * (sqrt(max(d, 0.0) + 0.06) - 0.245) / slope - 9.0 * soft2(p / 61.0) - 1.6 * soft2(p / 17.0 + 9.0), n = floor(tau / P), t = tau - n * P; // t: seconds since a crest went by here
  // No two waves alike, nor one wave alike along the beach.
  float A = (0.55 + 0.65 * hash1(n + 7.0)) * (0.65 + 0.7 * soft2(p / 23.0 + n * 3.7)), next = (0.55 + 0.65 * hash1(n + 8.0)) * (0.65 + 0.7 * soft2(p / 23.0 + (n + 1.0) * 3.7));
  float deep = 0.05 + 0.95 * max(d, 0.0), h = min(H * A, deep), h1 = min(H * next, deep), rise = smoothstep(P - 0.55, P, t);
  float y = mix(h * exp(-0.9 * t) - 0.22 * h, h1 * 0.78, rise * rise);
  float broke = smoothstep(1.5, 1.0, d / (H * A + 0.05)), broke1 = smoothstep(1.5, 1.0, d / (H * next + 0.05)), foam = max(broke * max(0.98 * exp(-t * 0.9), mix(0.62, 0.85, heavy) * exp(-t * mix(0.22, 0.07, heavy))), broke1 * smoothstep(P - 0.38, P - 0.05, t));
  // The sheet: its edge goes up fast and comes back slowly.
  float up = 0.36 * P, x = t / up, back = clamp((t - up) / (P - up), 0.0, 1.0), top = runUp(b) * A * (0.62 + 0.76 * soft2(p / 4.3 + n * 5.1) + 0.22 * (soft2(p / 1.3 + n * 2.3) - 0.5)), edge = top * (x < 1.0 ? 1.0 - (1.0 - x) * (1.0 - x) : 1.0 - pow(back, 1.6)), ground = -d;
  float in_ = edge - ground, thick = min(0.16, 0.025 + mix(0.45, 0.12, back) * max(in_, 0.0) + 0.07 * (1.0 - 0.7 * back) * smoothstep(0.0, 0.012, in_) * (1.0 - 0.6 * smoothstep(0.03, 0.10, in_)));
  if (d < 0.0) {
    float behind = in_ / slope; // metres in from the edge
    y = in_ > 0.0 ? ground + thick * smoothstep(0.0, 0.10, behind) : ground - 0.03 + 0.6 * in_;
    foam = in_ > 0.0 ? max((1.08 - 0.5 * back) * exp(-behind / (0.7 + 1.1 * (1.0 - back))), mix(mix(0.74, 0.90, heavy), mix(0.16, 0.50, heavy), smoothstep(0.1, 0.95, t / P))) : 1.08 - 0.5 * back; // under the sand just ahead, so that the foam goes right to the edge
  } else { float lie = min(edge, 0.4) * 0.4 * exp(-d * 7.0); if (lie > y) y = lie; foam = max(foam, mix(mix(0.70, 0.88, heavy), mix(0.2, 0.55, heavy), smoothstep(0.1, 0.95, t / P)) * exp(-d * mix(2.5, 0.9, heavy))); }
  return vec3(y, own, foam);
}
// How far the sheet has carried what floats on it up the beach from where it lay, m east and south.
vec2 ride(vec2 p) {
  vec2 a = abs(p - uSandAt.xy) * uSandAt.z; if (uSandAt.w <= 0.0 || max(a.x, a.y) > 0.48) return vec2(0.0);
  const float E = 6.0; float d = uBeach.w - textureLod(uSand, p * uSandAt.z, 0.0).r, own; vec2 b = shoreAt(p, own), g = vec2(textureLod(uSandWide, wideUv(p + vec2(E, 0.0)), 0.0).r - textureLod(uSandWide, wideUv(p - vec2(E, 0.0)), 0.0).r, textureLod(uSandWide, wideUv(p + vec2(0.0, E)), 0.0).r - textureLod(uSandWide, wideUv(p - vec2(0.0, E)), 0.0).r);
  float P = uBeach.x, tau = uBeach.z + 0.6386 * (sqrt(max(d, 0.0) + 0.06) - 0.245) / b.x - 9.0 * soft2(p / 61.0) - 1.6 * soft2(p / 17.0 + 9.0), n = floor(tau / P), t = tau - n * P, up = 0.36 * P, x = min(t / up, 1.0), back = clamp((t - up) / (P - up), 0.0, 1.0);
  float A = (0.55 + 0.65 * hash1(n + 7.0)) * (0.65 + 0.7 * soft2(p / 23.0 + n * 3.7)), top = runUp(b) * A * (0.62 + 0.76 * soft2(p / 4.3 + n * 5.1));
  // Starts and ends at rest, so that the pattern is not torn where one wave takes over from the last.
  return g / (length(g) + 1e-4) * (min(top / b.x, 4.0) * (x < 1.0 ? x * x * (3.0 - 2.0 * x) : 1.0 - back * back * (3.0 - 2.0 * back)) * 0.8 * exp(-max(d, 0.0) * 3.0));
}`;

export class Beach {
  constructor(bathymetry, wide, area) {
    this.bathymetry = bathymetry; this.row = 0; this.base = null; this.hs = null; this.high = new Map(); this.data = new Uint16Array(N * N * 2); this.off = false;
    const t = this.map = new THREE.DataTexture(this.data, N, N, THREE.RGFormat, THREE.HalfFloatType); t.wrapS = t.wrapT = THREE.RepeatWrapping; t.minFilter = t.magFilter = THREE.LinearFilter; t.unpackAlignment = 4;
    this.uniforms = { uSand: { value: t }, uSandWide: wide.ground, uSandAt: { value: new THREE.Vector4(0, 0, 1 / (N * CELL), 0) }, uSandWideAt: { value: new THREE.Vector3(area.x0, area.z0, area.size) }, uBeach: { value: new THREE.Vector4(8, 10, 0, 0) } };
  }
  // The waves that reach beaches: the swell's own period, or the wind's sea where that is all there is.
  // hs(x, z): how high they stand at a place.
  setSea({ swell, wind }, hs = null) {
    this.hs = hs; this.high.clear(); this.base = null;
    const big = swell.reduce((a, b) => ((b.hs ?? 0) > (a?.hs ?? 0) ? b : a), null), tp = big && big.hs > 0.25 ? big.tp : 0.55 * wind.speed + 2;
    this.uniforms.uBeach.value.x = Math.min(9, Math.max(4, tp * 0.8)); this.uniforms.uBeach.value.y = Math.sqrt(1.56) * Math.min(14, Math.max(4, tp));
  }
  // At the very edge the waves have been lost already: what comes in is the highest within some 150 m, the nearer counting for more.
  standing(i, j) { const k = i * 65536 + j; let h = this.high.get(k); if (h === undefined) this.high.set(k, h = this.hs(i * NODE, j * NODE)); return h; }
  coming(i, j) {
    const k = `${i},${j}`; let h = this.high.get(k); if (h !== undefined) return h; h = 0;
    for (let q = -6; q <= 6; q++) for (let p = -6; p <= 6; p++) { const d = Math.hypot(p, q) * NODE; if (d < 150) h = Math.max(h, this.standing(i + p, j + q) * (1 - d / 450)); }
    this.high.set(k, h); return h;
  }
  wave(x, z) { if (!this.hs) return 0.2; x /= NODE; z /= NODE; const i = Math.floor(x), j = Math.floor(z), a = x - i, b = z - j; return (this.coming(i, j) * (1 - a) + this.coming(i + 1, j) * a) * (1 - b) + (this.coming(i, j + 1) * (1 - a) + this.coming(i + 1, j + 1) * a) * b; }
  look(i, j) { const v = THREE.DataUtils.toHalfFloat(Math.max(-60, Math.min(60, this.bathymetry((i + 0.5) * CELL, (j + 0.5) * CELL)))), o = ((j & (N - 1)) * N + (i & (N - 1))) * 2, h = THREE.DataUtils.toHalfFloat(this.wave((i + 0.5) * CELL, (j + 0.5) * CELL)); if (this.data[o] !== v || this.data[o + 1] !== h) { this.data[o] = v; this.data[o + 1] = h; this.new = true; } }
  update(t, level, x, z) {
    const u = this.uniforms, b = u.uBeach.value, snap = (v) => Math.round(v / BLOCK) * (BLOCK / CELL) - N / 2, now = [snap(x), snap(z)], was = this.base;
    b.z = t % (b.x * 4096); b.w = level; if (Math.abs(level - (this.at ?? level)) > 0.15) { this.high.clear(); this.at = level; } this.at ??= level; // the tide lets more or less in
    if (!was || was[0] !== now[0] || was[1] !== now[1]) {
      for (let j = now[1]; j < now[1] + N; j++) for (let i = now[0], row = was && j >= was[1] && j < was[1] + N; i < now[0] + N; i++) { if (row && i >= was[0] && i < was[0] + N) { i = was[0] + N - 1; continue; } this.look(i, j); }
      this.base = now; u.uSandAt.value.set((now[0] + N / 2) * CELL, (now[1] + N / 2) * CELL, 1 / (N * CELL), 1);
    }
    // Finer maps of the ground arrive as the game runs: go over it all again, a few rows a frame.
    for (let k = 0; k < 3; k++, this.row = (this.row + 1) % N) for (let i = 0; i < N; i++) this.look(now[0] + i, now[1] + this.row);
    if (this.new) { this.map.needsUpdate = true; this.new = false; }
  }
}

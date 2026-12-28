// The water close to the eye, solved as it goes instead of added up from waves: it runs up the rocks that are there,
// pours off ledges, drains back and meets the next sea coming in. For strong graphics cards only (index.js `near`).
//   - The shallow water equations (depth-averaged flow over the real ground) on a square of cells round the eye: finite
//     volumes, second order, kept level at rest over any bed (Audusse and others 2004), HLL fluxes, two-stage steps.
//   - Driven by the same waves as the rest of the sea (FORCE below adds up the long ones, gpu.js the short ones on top). Away
//     from the shore and along the square's edge the water is eased back to those waves, so both agree where they meet and
//     what the rocks throw back runs out quietly instead of bouncing off the edge.
//   - The square slides over the ground with the eye. Water new to it starts from the waves, is given time to settle out of
//     sight, and only then fades in (`age`): however fast the eye moves, nothing is seen starting.
// Stated approximations: no overturning crests or water in the air (spray.js throws that); long waves over more than CAP
// metres run as fast as over CAP; the tidal stream does not push this water; hulls do not push it either.
import * as THREE from 'three';
import { Pass } from './pass.js';
import { NSWELL, SWELL_AREA, FETCH_AREA, GROUND_AREA } from './areas.js';
import { LONG_GLSL } from './long.js';
import { NFETCH, coastMap } from './field.js';

const CAP = 16, FN = 256, BLOCK = 4; // m; cells across the map of driving waves; m the square slides by at a time

// What the surface's passes read: x height over the tide, y how far to trust it (0 to 1), z foam, w depth of water.
export const NEAR_GLSL = /* glsl */ `
uniform sampler2D uNear; uniform vec4 uNearAt;
vec4 nearAt(vec2 p, float lod) {
  vec2 a = abs(p - uNearAt.xy) * uNearAt.z; if (uNearAt.w <= 0.0 || max(a.x, a.y) > 0.49) return vec4(0.0);
  vec4 s;
  if (lod > 0.0) s = textureLod(uNear, p * uNearAt.z, lod);
  else { // through a cubic B-spline, by four reads: the straight blend between cells would show as facets
    float n = float(textureSize(uNear, 0).x); vec2 x = fract(p * uNearAt.z) * n - 0.5, i = floor(x), f = x - i, g = 1.0 - f;
    vec2 A = g * g * g / 6.0, B = 2.0 / 3.0 - 0.5 * f * f * (2.0 - f), D = f * f * f / 6.0, C = 1.0 - A - B - D, lo = A + B, hi = C + D, u = (i - 0.5 + B / lo) / n, v = (i + 1.5 + D / hi) / n;
    s = (textureLod(uNear, u, 0.0) * lo.x + textureLod(uNear, vec2(v.x, u.y), 0.0) * hi.x) * lo.y + (textureLod(uNear, vec2(u.x, v.y), 0.0) * lo.x + textureLod(uNear, v, 0.0) * hi.x) * hi.y;
  }
  s.y *= uNearAt.w; return s;
}`;

const HEAD = /* glsl */ `in vec2 vUv; out vec4 o; uniform ivec2 uBase; uniform float uCell;
const int N = N_, M = N_ - 1;
ivec2 cellOf(ivec2 t) { return uBase + ((t - uBase) & M); } // the ground cell this texel holds now
uniform vec2 uEye; // where the eye is, exactly: the square itself moves by whole blocks, and must not be seen to
float rim(ivec2 c) { vec2 a = abs((vec2(c) + 0.5) * uCell - uEye) / (uCell * float(N)); return max(0.0, 0.49 - max(a.x, a.y)); } // in from the square's edge, as a share of its width
`;

const FORCE = /* glsl */ `in vec2 vUv; out vec4 o;
uniform sampler2D uComp, uAmp, uBed, uFree; uniform sampler2DArray uEnv, uFetch; uniform int uRow, uNS, uN; uniform float uCap, uSize; uniform vec2 uCentre; uniform vec3 uSwellArea, uFetchArea, uGroundArea;
${LONG_GLSL}
vec2 au(vec2 p, vec3 a, float n) { return ((p - a.xy) / a.z * (n - 1.0) + 0.5) / n; }
void main() {
  vec2 x = (vUv - 0.5) * uSize, p = uCentre + x; float d = clamp(-textureLod(uBed, p / uSize, 0.0).r, 0.6, ${CAP}.0), h = 0.0; vec2 v = vec2(0.0);
  vec2 eu = au(p, uSwellArea, ${SWELL_AREA.n}.0);
  for (int i = 0; i < uNS; i++) {
    vec4 c = texelFetch(uComp, ivec2(i, uRow), 0), u = texelFetch(uComp, ivec2(i, 0), 0); float w = longWave(u.z); if (w <= 0.0) continue;
    vec4 e4 = texture(uEnv, vec3(eu, float(i >> 1))); vec2 e = (i & 1) == 0 ? e4.xy : e4.zw; float a = dot(c.xy, x) + c.z, y = (e.x * cos(a) - e.y * sin(a)) * w;
    h += y; v += u.xy * (y * sqrt(9.81 / u.z * tanh(u.z * d)));
  }
  vec2 fu = au(p, uFetchArea, ${FETCH_AREA.n}.0);
  vec4 f0 = texture(uFetch, vec3(fu, 0.0)), f1 = texture(uFetch, vec3(fu, 1.0)), g0 = texture(uFetch, vec3(fu, 2.0)), g1 = texture(uFetch, vec3(fu, 3.0)); float cap = min(1.0, d * uCap);
  for (int i = uNS; i < uN; i++) {
    vec4 u = texelFetch(uComp, ivec2(i, 0), 0); float w = longWave(u.z); if (w <= 0.0) continue;
    vec4 c = texelFetch(uComp, ivec2(i, uRow), 0); int q = int(u.w); vec4 pick = vec4(equal(ivec4(q & 3), ivec4(0, 1, 2, 3)));
    float row = q < 4 ? dot(f0, pick) : dot(f1, pick), gain = q < 4 ? dot(g0, pick) : dot(g1, pick);
    float y = texture(uAmp, vec2((row + 0.5) / ${NFETCH}.0, (float(i - uNS) + 0.5) / float(uN - uNS))).r * gain * cap * w * cos(dot(c.xy, x) + c.z);
    h += y; v += u.xy * (y * sqrt(9.81 / u.z * tanh(u.z * d)));
  }
  o = vec4(h, v / d, texture(uFree, au(p, uGroundArea, ${GROUND_AREA.n}.0)).r); // for a wave that keeps its shape, flow = speed x height
}`;

const FREE = /* glsl */ `uniform sampler2D uForce; uniform sampler2D uBed; uniform vec2 uCentre;
vec4 force(ivec2 c) { return textureLod(uForce, ((vec2(c) + 0.5) * uCell - uCentre) / (uCell * float(N)) + 0.5, 0.0); }
float free(ivec2 c, vec4 f) { return f.a * smoothstep(0.004, 0.09, rim(c)); }
vec4 start(ivec2 t, vec4 f) { float h = max(0.0, f.x - texelFetch(uBed, t, 0).r); return vec4(h, h * f.yz, 0.0); }
`;
// Water new to the square, and all of it at the start.
const FRESH = /* glsl */ `${HEAD}${FREE}
uniform sampler2D uQ, uMark; uniform ivec2 uWas; uniform int uAll, uWhat;
void main() {
  ivec2 t = ivec2(gl_FragCoord.xy), c = cellOf(t); bool kept = uAll == 0 && all(greaterThanEqual(c, uWas)) && all(lessThan(c, uWas + N));
  o = uWhat == 1 ? (kept ? texelFetch(uMark, t, 0) : vec4(0.0)) : kept ? texelFetch(uQ, t, 0) : start(t, force(c));
}`;

const STEP = /* glsl */ `${HEAD}${FREE}
uniform sampler2D uQ, uQ0; uniform float uDt; uniform int uStage;
const float G = 9.81, THIN = 0.02;
// height, depth, velocity
vec4 P(ivec2 t) { t &= M; vec4 q = texelFetch(uQ, t, 0); float h = max(q.x, 0.0), h4 = h * h * h * h; vec2 v = 1.41421 * h * q.yz / sqrt(h4 + max(h4, 1.6e-7) + 1e-20); return vec4(h + texelFetch(uBed, t, 0).r, h, v); }
vec4 mm(vec4 a, vec4 b) { return 0.5 * (sign(a) + sign(b)) * min(abs(a), abs(b)); }
vec4 slope(vec4 a, vec4 b, vec4 c) { return min(a.y, min(b.y, c.y)) < THIN ? vec4(0.0) : 0.5 * mm(b - a, c - b); }
vec3 hll(float hl, vec2 l, float hr, vec2 r) {
  if (hl + hr < 1e-6) return vec3(0.0);
  float cl = sqrt(G * hl), cr = sqrt(G * hr), sl = hl <= 1e-6 ? r.x - 2.0 * cr : min(l.x - cl, r.x - cr), sr = hr <= 1e-6 ? l.x + 2.0 * cl : max(l.x + cl, r.x + cr);
  vec3 fl = vec3(hl * l.x, hl * l.x * l.x + 0.5 * G * hl * hl, hl * l.x * l.y), fr = vec3(hr * r.x, hr * r.x * r.x + 0.5 * G * hr * hr, hr * r.x * r.y);
  if (sl >= 0.0) return fl; if (sr <= 0.0) return fr;
  return (sr * fl - sl * fr + sl * sr * (vec3(hr, hr * r) - vec3(hl, hl * l))) / (sr - sl);
}
// What comes and goes along one direction for the middle cell of five. zw: speed along it and across it.
vec3 along(vec4 a, vec4 b, vec4 c, vec4 d, vec4 e) {
  if (max(c.y, max(b.y, d.y)) < 1e-5) return vec3(0.0);
  vec4 sb = slope(a, b, c), sc = slope(b, c, d), sd = slope(c, d, e), bl = b + sb, cl = c - sc, cr = c + sc, dr = d - sd;
  float z0 = max(bl.x - bl.y, cl.x - cl.y), z1 = max(cr.x - cr.y, dr.x - dr.y);
  float hb = max(0.0, bl.x - z0), h0 = max(0.0, cl.x - z0), h1 = max(0.0, cr.x - z1), hd = max(0.0, dr.x - z1);
  vec3 f0 = hll(hb, bl.zw, h0, cl.zw), f1 = hll(h1, cr.zw, hd, dr.zw);
  f0.y += 0.5 * G * (cl.y * cl.y - h0 * h0); f1.y += 0.5 * G * (cr.y * cr.y - h1 * h1);
  vec3 s = f0 - f1; s.y -= 0.5 * G * (cl.y + cr.y) * ((cr.x - cr.y) - (cl.x - cl.y));
  return s / uCell;
}
void main() {
  ivec2 t = ivec2(gl_FragCoord.xy), c = cellOf(t); vec4 f = force(c);
  ivec2 e = min(c - uBase, uBase + N - 1 - c);
  if (min(e.x, e.y) < 2) { o = start(t, f); return; }
  vec4 q = texelFetch(uQ, t, 0), m = P(t);
  vec3 dx = along(P(t - ivec2(2, 0)), P(t - ivec2(1, 0)), m, P(t + ivec2(1, 0)), P(t + ivec2(2, 0)));
  vec3 dz = along(P(t - ivec2(0, 2)).xywz, P(t - ivec2(0, 1)).xywz, m.xywz, P(t + ivec2(0, 1)).xywz, P(t + ivec2(0, 2)).xywz);
  vec3 n = q.xyz + uDt * (dx + dz.xzy);
  if (uStage == 1) {
    n = 0.5 * (texelFetch(uQ0, t, 0).xyz + n);
    float h = max(n.x, 0.0); vec2 v = h > 1e-4 ? n.yz / h : vec2(0.0); float s = length(v);
    v /= 1.0 + uDt * G * 0.0016 * s / pow(max(h, 0.01), 1.3333); // Manning's friction for rock and weed, n = 0.04
    v *= min(1.0, 14.0 / max(s, 1e-3)); if (h < 0.002) v = vec2(0.0);
    // Back to the sea's own waves, the further from the shore the harder.
    float k = 1.0 - free(c, f), a = 1.0 - exp(-uDt * 12.0 * k * k * k); vec4 g = start(t, f);
    n = mix(vec3(h, h * v), g.xyz, a);
  }
  o = vec4(max(n.x, 0.0), n.yz, 0.0);
}`;

// Once a frame: x foam, carried along by the water; y seconds since this water came into the square.
const MARK = /* glsl */ `${HEAD}${FREE}
uniform sampler2D uQ, uMark; uniform float uDt;
vec3 q(ivec2 t) { return texelFetch(uQ, t & M, 0).xyz; }
void main() {
  ivec2 t = ivec2(gl_FragCoord.xy), c = cellOf(t); vec3 a = q(t); float h = a.x; vec2 v = h > 0.01 ? a.yz / h : vec2(0.0);
  float age = texelFetch(uMark, t, 0).y + uDt, foam = textureLod(uMark, (vec2(t) + 0.5 - v * uDt / uCell) / float(N), 0.0).x;
  // Breaking: where the surface rises faster than a share of the wave's own speed (Kennedy and others 2000).
  float up = -((q(t + ivec2(1, 0)).y - q(t - ivec2(1, 0)).y) + (q(t + ivec2(0, 1)).z - q(t - ivec2(0, 1)).z)) / (2.0 * uCell), s = length(v);
  float white = smoothstep(0.28, 0.65, up / sqrt(9.81 * max(h, 0.15))) * smoothstep(0.05, 0.3, h);
  white = max(white, smoothstep(2.2, 5.0, s) * (1.0 - smoothstep(0.5, 1.6, h)) * 0.9); // thin and fast: torn up by the rock under it
  foam *= exp(-uDt / mix(9.0, 2.2, smoothstep(0.35, 0.9, foam)));
  o = vec4(max(foam, white * 0.96), min(age, 100.0), 0.0, 0.0);
}`;

const VIEW = /* glsl */ `${HEAD}${FREE}
uniform sampler2D uQ, uMark;
void main() {
  ivec2 t = ivec2(gl_FragCoord.xy), c = cellOf(t); float h = texelFetch(uQ, t, 0).x, z = texelFetch(uBed, t, 0).r, y = h + z; vec4 f = force(c), m = texelFetch(uMark, t, 0);
  if (h < 0.05) {
    // Dry, or a film the land's own shader draws (wash.js): carry the water beside it on under the ground.
    float n = 0.0, s = 0.0;
    for (int j = -2; j <= 2; j++) for (int i = -2; i <= 2; i++) { ivec2 q = (t + ivec2(i, j)) & M; float a = texelFetch(uQ, q, 0).x; if (a > 0.05) { n += 1.0; s += a + texelFetch(uBed, q, 0).r; } }
    y = min(z - 0.12, n > 0.0 ? s / n : z - 0.5);
  }
  float w = smoothstep(0.12, 0.7, f.a) * smoothstep(0.095, 0.165, rim(c)) * smoothstep(5.0, 13.0, m.y);
  o = vec4(y, w, m.x * smoothstep(0.0, 0.06, h), h);
}`;

// A coarser copy for the processor, for boats to ride and rocks to know when a sea arrives: height, flow, trust.
const SMALL = /* glsl */ `${HEAD}uniform sampler2D uQ, uView; uniform vec2 uCentre;
void main() {
  vec2 p = (uCentre + (vUv - 0.5) * float(N) * uCell) / (float(N) * uCell); vec4 v = textureLod(uView, p, ${'LOD_'}), q = textureLod(uQ, p, 0.0);
  o = vec4(v.x, q.x > 0.1 ? q.yz / q.x : vec2(0.0), v.y);
}`;
const SN = 256; // points across it

const now = {}, before = {};
export class NearWater {
  // n: cells across, a power of two; cell: metres. bathymetry(x, z): the ground at its finest.
  constructor(renderer, gpu, bathymetry, { n = 1024, cell = 0.5 } = {}) {
    this.renderer = renderer; this.gpu = gpu; this.bathymetry = bathymetry; this.n = n; this.cell = cell; this.on = true; this.steps = 0;
    const make = (type, size = n, more = {}) => new THREE.WebGLRenderTarget(size, size, { type, format: THREE.RGBAFormat, depthBuffer: false, minFilter: THREE.NearestFilter, magFilter: THREE.NearestFilter, wrapS: THREE.RepeatWrapping, wrapT: THREE.RepeatWrapping, ...more });
    const smooth = { minFilter: THREE.LinearFilter, magFilter: THREE.LinearFilter };
    this.q = [0, 1, 2].map(() => make(THREE.FloatType)); this.mark = [0, 1].map(() => make(THREE.HalfFloatType, n, smooth));
    this.force = make(THREE.HalfFloatType, FN, { ...smooth, wrapS: THREE.ClampToEdgeWrapping, wrapT: THREE.ClampToEdgeWrapping });
    this.view = make(THREE.HalfFloatType, n, { ...smooth, minFilter: THREE.LinearMipmapLinearFilter, generateMipmaps: true });
    this.bed = new THREE.DataTexture(new Float32Array(n * n), n, n, THREE.RedFormat, THREE.FloatType); this.bed.wrapS = this.bed.wrapT = THREE.RepeatWrapping;
    const u = gpu.pShape.uniforms, v = (value) => ({ value });
    this.shared = { uBase: v(new THREE.Vector2()), uCell: v(cell), uEye: v(new THREE.Vector2()), uForce: v(this.force.texture), uBed: v(this.bed), uCentre: v(new THREE.Vector2()), uQ: v(null), uQ0: v(null), uMark: v(null), uDt: v(0), uStage: v(0), uView: v(this.view.texture), uWas: v(new THREE.Vector2()), uAll: v(1), uWhat: v(0) };
    const pass = (src) => new Pass(src.replaceAll('N_', `${n}`), this.shared);
    this.pForce = new Pass(FORCE, { ...['uComp', 'uAmp', 'uEnv', 'uFetch', 'uNS', 'uN', 'uCap', 'uSwellArea', 'uFetchArea', 'uGroundArea'].reduce((o, k) => ({ ...o, [k]: u[k] }), {}), uBed: this.shared.uBed, uFree: v(null), uRow: v(gpu.nearRow), uSize: v(n * cell), uCentre: this.shared.uCentre });
    this.pFresh = pass(FRESH); this.pStep = pass(STEP); this.pMark = pass(MARK); this.pView = pass(VIEW); this.pSmall = pass(SMALL.replace('LOD_', Math.max(0, Math.log2(n / SN)).toFixed(1)));
    this.small = make(THREE.FloatType, SN); this.shots = []; this.free = [0, 1, 2].map(() => new Float32Array(SN * SN * 4));
    this.base = null;
  }
  // Where the water is left to itself: within some 100 m of a shore, and over banks. The rest is held to the sea's own waves.
  setSea(heights, level) {
    this.level = level; this.base = null; this.probe = null; this.forget();
    const A = GROUND_AREA, { D } = coastMap({ heights, level, area: A }), d = new Uint8Array(D.length), s = (a, b, x) => { const t = Math.min(1, Math.max(0, (x - a) / (b - a))); return t * t * (3 - 2 * t); };
    for (let o = 0; o < d.length; o++) d[o] = 255 * Math.max(1 - s(45, 110, D[o]), 1 - s(2, 4, level - heights[o]));
    const u = this.pForce.uniforms.uFree; u.value?.dispose();
    const t = u.value = new THREE.DataTexture(d, A.n, A.n, THREE.RedFormat, THREE.UnsignedByteType); t.minFilter = t.magFilter = THREE.LinearFilter; t.unpackAlignment = 1; t.needsUpdate = true;
  }
  // The ground under the cells from (x0, z0) that are new since `was`.
  survey(x0, z0, was) {
    const { n, cell, level } = this, M = n - 1, d = this.bed.image.data; let any = false;
    for (let j = z0; j < z0 + n; j++) {
      const row = was && j >= was[1] && j < was[1] + n;
      for (let i = x0; i < x0 + n; i++) {
        if (row && i >= was[0] && i < was[0] + n) { i = was[0] + n - 1; continue; }
        d[(j & M) * n + (i & M)] = Math.max(-CAP, this.bathymetry((i + 0.5) * cell, (j + 0.5) * cell) - level); any = true;
      }
    }
    if (any) this.bed.needsUpdate = true;
  }
  // The finer maps of the ground arrive while the game runs: a few hundred points tell whether these have changed.
  changed() {
    const { n, cell, base } = this; let s = 0;
    for (let j = 8; j < n; j += n / 16) for (let i = 8; i < n; i += n / 16) s += this.bathymetry((base[0] + i) * cell, (base[1] + j) * cell) * (1 + i * 0.001 + j * 0.0017);
    const was = this.probe; this.probe = s; return was !== null && Math.abs(s - was) > 1e-3 && !this.moved;
  }
  // Before the waves are added up (gpu.js draw), after gpu.move: t is that move's time.
  update(dt, x, z) {
    const { n, cell, shared: u, renderer: r } = this, by = Math.max(1, Math.round(BLOCK / cell)), snap = (v) => Math.round(v / cell / by) * by - n / 2;
    if (!this.on || dt <= 0) return;
    let was = this.base; const now = [snap(x), snap(z)];
    this.moved = !was || was[0] !== now[0] || was[1] !== now[1];
    if (this.moved) this.probe = null; else if ((this.look = (this.look ?? 0) + dt) > 1) { this.look = 0; if (this.changed()) { was = null; this.moved = true; } }
    if (was && (Math.abs(now[0] - was[0]) >= n || Math.abs(now[1] - was[1]) >= n)) was = null;
    this.base = now; u.uBase.value.set(...now); u.uEye.value.set(x, z); u.uCentre.value.set((now[0] + n / 2) * cell, (now[1] + n / 2) * cell);
    if (this.moved) this.survey(now[0], now[1], was);
    this.gpu.nearPhase(u.uCentre.value.x, u.uCentre.value.y);
    this.pForce.render(r, this.force);
    if (this.moved) {
      u.uAll.value = was ? 0 : 1; if (was) u.uWas.value.set(...was); u.uQ.value = this.q[0].texture; u.uMark.value = this.mark[0].texture;
      u.uWhat.value = 0; this.pFresh.render(r, this.q[1]); u.uWhat.value = 1; this.pFresh.render(r, this.mark[1]);
      this.q = [this.q[1], this.q[0], this.q[2]]; this.mark.reverse();
    }
    // Short enough steps that nothing crosses more than a quarter of a cell: the fastest wave over CAP metres, and a rush of water with it.
    const T = Math.min(dt, 0.25), k = Math.ceil(T / ((0.25 * cell) / (Math.sqrt(9.81 * CAP) + 5))); u.uDt.value = T / k;
    for (let i = 0; i < k; i++) {
      const [a, b, c] = this.q;
      u.uStage.value = 0; u.uQ.value = u.uQ0.value = a.texture; this.pStep.render(r, b);
      u.uStage.value = 1; u.uQ.value = b.texture; this.pStep.render(r, c);
      this.q = [c, a, b];
    }
    this.steps = k; u.uDt.value = T; u.uQ.value = this.q[0].texture; u.uMark.value = this.mark[0].texture; this.pMark.render(r, this.mark[1]); this.mark.reverse();
    u.uMark.value = this.mark[0].texture; this.pView.render(r, this.view);
    this.gpu.uniforms.uNearAt.value.set(u.uCentre.value.x, u.uCentre.value.y, 1 / (n * cell), 1); this.gpu.uniforms.uNear.value = this.view.texture;
    if (!this.reading) this.read(this.gpu.t);
  }
  // Bring the small copy over to the processor, a frame or two late, without stopping for it.
  async read(t) {
    const { x, y } = this.shared.uCentre.value, data = this.free.pop(), life = this.life; if (!data) return;
    this.reading = true; this.pSmall.render(this.renderer, this.small);
    try {
      await this.renderer.readRenderTargetPixelsAsync(this.small, 0, 0, SN, SN, data);
      if (life !== this.life) { this.free.push(data); return; }
      this.shots.unshift({ t, x, z: y, data }); while (this.shots.length > 2) this.free.push(this.shots.pop().data);
    } catch (e) { console.warn('near water: not read back', e); this.free.push(data); } finally { this.reading = false; }
  }
  forget() { this.life = (this.life ?? 0) + 1; for (const s of this.shots) this.free.push(s.data); this.shots = []; }
  // The solved water over (x, z), as last read back and carried on to time t: y height over the tide, w how far to trust it,
  // rise its speed upwards, sx and sz its slope, vx and vz its flow. Null where there is none.
  at(x, z, t = this.shots[0]?.t) {
    const a = this.shots[0], b = this.shots[1]; if (!a || !this.on || !this.look1(a, x, z, now)) return null;
    const late = t - a.t; now.w *= 1 - Math.min(1, Math.max(0, (Math.abs(late) - 0.25) / 0.25)); if (now.w <= 0) return null; // the game has run on without it
    now.rise = 0;
    if (b && a.t - b.t > 1e-4 && a.t - b.t < 0.3 && this.look1(b, x, z, before)) { now.rise = Math.max(-6, Math.min(6, (now.y - before.y) / (a.t - b.t))) ; now.y += now.rise * Math.max(-0.1, Math.min(0.1, late)); }
    return now;
  }
  look1(s, x, z, out) {
    const c = (this.n * this.cell) / SN, a = (x - s.x) / c + SN / 2 - 0.5, b = (z - s.z) / c + SN / 2 - 0.5; if (!(a >= 1 && b >= 1 && a < SN - 2 && b < SN - 2)) return false;
    const i = a | 0, j = b | 0, u = a - i, v = b - j, o = (j * SN + i) * 4, e = o + 4, f = o + SN * 4, g = f + 4, d = s.data, mix = (k) => (d[o + k] * (1 - u) + d[e + k] * u) * (1 - v) + (d[f + k] * (1 - u) + d[g + k] * u) * v;
    out.w = mix(3); if (out.w <= 0.001) return false;
    out.y = mix(0); out.vx = mix(1); out.vz = mix(2);
    out.sx = ((d[e] - d[o]) * (1 - v) + (d[g] - d[f]) * v) / c; out.sz = ((d[f] - d[o]) * (1 - u) + (d[g] - d[e]) * u) / c;
    return true;
  }
  show(on) { this.on = on; this.base = null; this.forget(); if (!on) this.gpu.uniforms.uNearAt.value.w = 0; }
}

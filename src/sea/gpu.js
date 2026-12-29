// The drawn sea's shape, worked out on the graphics card each frame: the same waves as waves.js, added up in LEVELS
// nested square windows round the camera (25 cm cells near it, 16 m far off), so nothing tiles or repeats. Then slopes
// and foam from that, and one small tiling patch of ripples too short for the windows.
// No arrays local to a function anywhere: Andy's phone rejects them.
import * as THREE from 'three';
import { Pass } from './pass.js';
import { NSWELL, SWELL_AREA, FETCH_AREA, GROUND_AREA } from './waves.js';
import { ND, NFETCH, BREAK } from './field.js';
import { SURGE, SURGE_CELLS } from './wash.js';
import { NEAR_GLSL } from './near.js';
import { LONG_GLSL } from './long.js';
import { packFetch, packSwell } from './pack.js';
import { Beach, BEACH_GLSL } from './beach.js';

export const LEVELS = 4, CELL = [0.25, 1, 4, 16];
export const RIPPLE = 6; // m, the ripple patch
const NR = 48; // ripples in it
const TAU = Math.PI * 2;

const HEAD = /* glsl */ `in vec2 vUv; out vec4 o;`;
const SHAPE = /* glsl */ `${HEAD}
uniform sampler2D uComp; uniform sampler2DArray uEnv; uniform sampler2DArray uFetch; uniform sampler2D uAmp; uniform sampler2D uGround; uniform sampler2DArray uWake; uniform int uLayer; uniform sampler2DArray uEnvTo, uFetchTo; uniform float uMix; // where the tide is going, and how far it is there
uniform vec2 uCentre; uniform float uCell, uLevel, uCap; uniform int uRow, uNS, uN; uniform vec3 uSwellArea, uFetchArea, uGroundArea;
${NEAR_GLSL}${LONG_GLSL}${BEACH_GLSL}
vec2 au(vec2 p, vec3 a, float n) { return ((p - a.xy) / a.z * (n - 1.0) + 0.5) / n; }
void main() {
  vec2 x = (gl_FragCoord.xy - 0.5 * ${'float(N_)'}) * uCell, p = uCentre + x;
  vec2 bed = max(uLevel - texture(uGround, au(p, uGroundArea, ${GROUND_AREA.n}.0)).rg, 0.0); float depth = bed.g; // the depth the waves feel (field.js underfoot)
  float h = 0.0, fold = 0.0; vec2 d = vec2(0.0);
  // Where the water close by is solved (near.js) it has the long waves already: only the short ones are laid on it.
  vec4 near = nearAt(p, uLayer < 2 ? 0.0 : log2(uCell * uNearAt.z * float(textureSize(uNear, 0).x))); float thin = min(1.0, near.w * 0.7);
  vec2 eu = au(p, uSwellArea, ${SWELL_AREA.n}.0);
  for (int l = 0; l < ${NSWELL / 2}; l++) {
    if (l * 2 >= uNS) break;
    vec4 e = texture(uEnv, vec3(eu, float(l))); if (uMix > 0.0) e = mix(e, texture(uEnvTo, vec3(eu, float(l))), uMix);
    vec4 c = texelFetch(uComp, ivec2(l * 2, uRow), 0), u = texelFetch(uComp, ivec2(l * 2, 0), 0);
    float a = dot(c.xy, x) + c.z, co = cos(a), si = sin(a), f = min(2.5, inversesqrt(tanh(max(u.z * depth, 0.02)))); c.w *= mix(1.0, thin * (1.0 - longWave(u.z)), near.y);
    h += (e.x * co - e.y * si) * c.w; d -= u.xy * ((e.x * si + e.y * co) * f * c.w);
    c = texelFetch(uComp, ivec2(l * 2 + 1, uRow), 0); u = texelFetch(uComp, ivec2(l * 2 + 1, 0), 0);
    a = dot(c.xy, x) + c.z; co = cos(a); si = sin(a); f = min(2.5, inversesqrt(tanh(max(u.z * depth, 0.02)))); c.w *= mix(1.0, thin * (1.0 - longWave(u.z)), near.y);
    h += (e.z * co - e.w * si) * c.w; d -= u.xy * ((e.z * si + e.w * co) * f * c.w);
  }
  float hs = h;
  vec2 fu = au(p, uFetchArea, ${FETCH_AREA.n}.0);
  vec4 f0 = texture(uFetch, vec3(fu, 0.0)), f1 = texture(uFetch, vec3(fu, 1.0)), g0 = texture(uFetch, vec3(fu, 2.0)), g1 = texture(uFetch, vec3(fu, 3.0));
  if (uMix > 0.0) { f0 = mix(f0, texture(uFetchTo, vec3(fu, 0.0)), uMix); f1 = mix(f1, texture(uFetchTo, vec3(fu, 1.0)), uMix); g0 = mix(g0, texture(uFetchTo, vec3(fu, 2.0)), uMix); g1 = mix(g1, texture(uFetchTo, vec3(fu, 3.0)), uMix); }
  // Broken by the depth where it is too high for it: its own height here, from the table's last ${ND} rows (waves.js).
  vec4 v0 = (vec4(0.0, 1.0, 2.0, 3.0) + float(uN - uNS) + 0.5) / float(uN - uNS + ${ND}), v1 = v0 + 4.0 / float(uN - uNS + ${ND}), r0 = (f0 + 0.5) / ${NFETCH}.0, r1 = (f1 + 0.5) / ${NFETCH}.0;
  vec4 e0 = vec4(texture(uAmp, vec2(r0.x, v0.x)).r, texture(uAmp, vec2(r0.y, v0.y)).r, texture(uAmp, vec2(r0.z, v0.z)).r, texture(uAmp, vec2(r0.w, v0.w)).r) * g0, e1 = vec4(texture(uAmp, vec2(r1.x, v1.x)).r, texture(uAmp, vec2(r1.y, v1.y)).r, texture(uAmp, vec2(r1.z, v1.z)).r, texture(uAmp, vec2(r1.w, v1.w)).r) * g1;
  float cap = min(1.0, depth * uCap / max(4.0 * sqrt(0.5 * (dot(e0, e0) + dot(e1, e1))), 0.05));
  for (int i = uNS; i < uN; i++) {
    vec4 c = texelFetch(uComp, ivec2(i, uRow), 0);
    if (c.w <= 0.0) continue;
    vec4 u = texelFetch(uComp, ivec2(i, 0), 0);
    int q = int(u.w); vec4 pick = vec4(equal(ivec4(q & 3), ivec4(0, 1, 2, 3)));
    float row = q < 4 ? dot(f0, pick) : dot(f1, pick), gain = q < 4 ? dot(g0, pick) : dot(g1, pick);
    float A = texture(uAmp, vec2((row + 0.5) / ${NFETCH}.0, (float(i - uNS) + 0.5) / float(uN - uNS + ${ND}))).r * gain * cap * c.w * mix(1.0, thin * (1.0 - longWave(u.z)), near.y);
    float a = dot(c.xy, x) + c.z;
    h += A * cos(a); d -= u.xy * (A * sin(a));
  }
  if (uLayer < 3) h += texelFetch(uWake, ivec3(ivec2(gl_FragCoord.xy), uLayer), 0).r;
  vec3 sw = uLayer < 3 ? swash(p) : vec3(0.0); sw.y *= 1.0 - near.y; h = mix(h, sw.x, sw.y); d *= 1.0 - sw.y; // on a beach the wave breaks and runs up (beach.js)
  o = vec4(d.x, h + near.x * near.y, d.y, mix(bed.r, max(near.w - near.x, 0.0), near.y));
}`;

const SURF = /* glsl */ `${HEAD}
uniform sampler2DArray uShape; uniform sampler2DArray uOld; uniform sampler2DArray uWake; uniform int uLayer; uniform vec2 uShift; uniform float uCell, uFade, uThresh, uSoft, uKeep; uniform sampler2D uShore; uniform vec2 uCentre; uniform vec3 uGroundArea;
uniform float uTime;
${NEAR_GLSL}${BEACH_GLSL}
float hash(vec2 p) { uvec2 q = uvec2(ivec2(p)) * uvec2(1597334677u, 3812015801u); return float((q.x ^ q.y) * 1597334677u >> 8) / 16777216.0; }
float noise(vec2 p) { vec2 i = floor(p), f = p - i; f *= f * (3.0 - 2.0 * f); return mix(mix(hash(i), hash(i + vec2(1.0, 0.0)), f.x), mix(hash(i + vec2(0.0, 1.0)), hash(i + 1.0), f.x), f.y); }
vec3 at(ivec2 c) { return texelFetch(uShape, ivec3(clamp(c, ivec2(0), ivec2(N_ - 1)), uLayer), 0).xyz; }
void main() {
  ivec2 c = ivec2(gl_FragCoord.xy);
  vec3 e = at(c + ivec2(1, 0)) - at(c - ivec2(1, 0)), n = at(c + ivec2(0, 1)) - at(c - ivec2(0, 1));
  float s = 0.5 / uCell; e *= s; n *= s;
  float xx = 1.0 + e.x, zz = 1.0 + n.z, J = xx * zz - e.z * n.x, Js = max(J, 0.2);
  vec2 g = vec2(e.y * zz - n.y * e.z, n.y * xx - e.y * n.x) / Js;
  vec4 m = texelFetch(uShape, ivec3(c, uLayer), 0);
  vec2 at_ = uCentre + (gl_FragCoord.xy - 0.5 * float(N_)) * uCell;
  // Foam: where the water crowds together enough to break; and in the shallows, where a crest stands too high for the
  // water under it (McCowan's 0.78 of the depth, less what the swell's envelope already lost).
  float cap = 1.0 - smoothstep(uThresh - uSoft * 0.45, uThresh + uSoft * 0.15, J + (0.6 * noise(at_ / 3.1) + 0.4 * noise(at_ / 1.3 + 7.0) - 0.5) * uSoft * 0.7); // ragged, as the water is
  float surf = m.w > 0.02 ? smoothstep(0.17, 0.42, m.y / max(m.w, 0.25)) * smoothstep(0.03, 0.12, m.y) : 0.0;
  float now = max(surf, cap * smoothstep(0.0, 1.0, m.y)); // breaking at this moment, for crest.js
  // Along the rocks and beaches the surge keeps the edge white, whitest as each wave comes in.
  vec2 edge = textureLod(uShore, ((at_ - uGroundArea.xy) / uGroundArea.z * ${GROUND_AREA.n - 1}.0 + 0.5) / ${GROUND_AREA.n}.0, 0.0).rg;
  // It breaks in patches, here and then there, as rocks and swell happen to meet.
  if (edge.x > 0.0) {
    float patch_ = 0.6 * noise(at_ / 17.0 + vec2(0.0, uTime * 0.05)) + 0.4 * noise(at_ / 6.0 - vec2(uTime * 0.11, 0.0));
    surf = max(surf, sqrt(edge.x) * (0.10 + 0.55 * smoothstep(0.35, 0.8, patch_) + 0.45 * smoothstep(0.0, 1.6, m.y) * smoothstep(0.3, 0.7, patch_)));
  }
  ivec2 q = c + ivec2(round(uShift));
  vec2 was = all(greaterThanEqual(q, ivec2(0))) && all(lessThan(q, ivec2(N_))) ? texelFetch(uOld, ivec3(q, uLayer), 0).zw : vec2(0.0); float old = was.y;
  float wake = uLayer < 3 ? min(texelFetch(uWake, ivec3(c, uLayer), 0).g, 0.9) : 0.0;
  // A whitecap falls in a couple of seconds and leaves a thinning lace behind it for several more. Beaten up by rocks it goes on for longer, thinning, and drifts off them in streaks.
  float fade = pow(uFade, mix(old > 0.6 ? 1.6 : 0.45, old > 0.45 ? 1.1 : 0.32, smoothstep(0.02, 0.3, edge.y)));
  fade *= 1.0 - 0.12 * smoothstep(0.55, 0.9, old); // the thickest goes first
  vec4 near = nearAt(at_, max(0.0, log2(uCell * uNearAt.z * float(textureSize(uNear, 0).x)))); // solved water knows for itself where it breaks
  float foam = mix(max(max(old * fade * uKeep, wake), max(cap, surf)), max(max(near.z, wake), cap), near.y);
  vec3 sw = uLayer < 3 ? swash(at_) : vec3(0.0); sw.y *= 1.0 - near.y; foam = mix(foam, max(sw.z, wake), sw.y);
  float boil = max(mix(now, near.z, near.y), max(-was.x, 0.0) * pow(uFade, 2.4) * uKeep) * (1.0 - sw.y);
  o = vec4(g, sw.y > 0.01 ? sw.y : -boil, foam); // z: how far this is a beach's wave, or below nought, how hard a crest is breaking
}`;

const RIPPLES = /* glsl */ `${HEAD}
uniform sampler2D uRip;
void main() {
  vec2 s = vec2(0.0); float lap = 0.0, h = 0.0;
  for (int i = 0; i < ${NR}; i++) {
    vec4 c = texelFetch(uRip, ivec2(i, 0), 0); // whole waves across the patch (x, y), phase, slope
    float a = dot(c.xy, vUv) * ${TAU} + c.z, co = cos(a);
    float k = length(c.xy);
    s += c.xy / k * co * c.w; lap -= sin(a) * c.w * k;
  }
  o = vec4(s, dot(s, s), lap * ${(TAU / RIPPLE).toFixed(6)});
}`;

function dataTex(data, w, h, format, type, filter = THREE.NearestFilter, depth = 0) {
  const t = depth ? new THREE.DataArrayTexture(data, w, h, depth) : new THREE.DataTexture(data, w, h);
  t.format = format; t.type = type; t.minFilter = t.magFilter = filter; t.needsUpdate = true;
  return t;
}
const half = (a) => { const o = new Uint16Array(a.length), f = THREE.DataUtils.toHalfFloat; for (let i = 0; i < a.length; i++) o[i] = f(Math.max(-65000, Math.min(65000, a[i]))); return o; };

const envTex = (d) => dataTex(d, SWELL_AREA.n, SWELL_AREA.n, THREE.RGBAFormat, THREE.HalfFloatType, THREE.LinearFilter, NSWELL / 2);
const fetchTex = (d) => dataTex(d, FETCH_AREA.n, FETCH_AREA.n, THREE.RGBAFormat, THREE.HalfFloatType, THREE.LinearFilter, 4);
const shoreTex = (d) => dataTex(d, GROUND_AREA.n, GROUND_AREA.n, THREE.RGBAFormat, THREE.UnsignedByteType, THREE.LinearFilter);
const MIX = `${HEAD} uniform sampler2D uA; uniform sampler2D uB; uniform float uMix; void main() { ivec2 c = ivec2(gl_FragCoord.xy); o = mix(texelFetch(uA, c, 0), texelFetch(uB, c, 0), uMix); }`;

export class SeaGpu {
  constructor(renderer, bathymetry, { n = 256 } = {}) {
    this.renderer = renderer; this.n = n;
    const opt = { type: THREE.HalfFloatType, format: THREE.RGBAFormat, depthBuffer: false, minFilter: THREE.LinearFilter, magFilter: THREE.LinearFilter };
    const arr = (layers = LEVELS) => new THREE.WebGLArrayRenderTarget(n, n, layers, opt);
    this.shape = arr(); this.surf = [arr(), arr()]; this.surge = [arr(2), arr(2)];
    this.ripple = new THREE.WebGLRenderTarget(256, 256, { ...opt, wrapS: THREE.RepeatWrapping, wrapT: THREE.RepeatWrapping, minFilter: THREE.LinearMipmapLinearFilter, generateMipmaps: true, anisotropy: 8 });
    const v3 = (a) => ({ value: new THREE.Vector3(a.x0, a.z0, a.size) });
    const src = (s) => s.replaceAll('float(N_)', `${n}.0`).replaceAll('N_', `${n}`).replaceAll('WIDE_', `${GROUND_AREA.n}.0`);
    this.pShape = new Pass(src(SHAPE), { uComp: { value: null }, uEnv: { value: null }, uFetch: { value: null }, uAmp: { value: null }, uEnvTo: { value: null }, uFetchTo: { value: null }, uMix: { value: 0 }, uGround: { value: null }, uCentre: { value: new THREE.Vector2() }, uCell: { value: 1 }, uLevel: { value: 0 }, uCap: { value: 1 }, uRow: { value: 1 }, uLayer: { value: 0 }, uWake: { value: null }, uNS: { value: 0 }, uN: { value: 0 }, uSwellArea: v3(SWELL_AREA), uFetchArea: v3(FETCH_AREA), uGroundArea: v3(GROUND_AREA) });
    this.pSurf = new Pass(src(SURF), { uShape: { value: this.shape.texture }, uOld: { value: null }, uWake: { value: null }, uLayer: { value: 0 }, uShift: { value: new THREE.Vector2() }, uCell: { value: 1 }, uFade: { value: 1 }, uThresh: { value: 0 }, uSoft: { value: 0.15 }, uKeep: { value: 0 }, uTime: { value: 0 }, uShore: { value: null }, uCentre: this.pShape.uniforms.uCentre, uGroundArea: this.pShape.uniforms.uGroundArea });
    this.pSurge = new Pass(src(SURGE), { uShape: { value: this.shape.texture }, uOld: { value: null }, uShore: this.pSurf.uniforms.uShore, uCentre: this.pShape.uniforms.uCentre, uShift: { value: new THREE.Vector2() }, uGroundArea: this.pShape.uniforms.uGroundArea, uCell: { value: 1 }, uDt: { value: 0 }, uKeep: { value: 0 }, uTime: { value: 0 }, uNG: { value: GROUND_AREA.n }, uLayer: { value: 0 }, uFrom: { value: 0 } });
    this.rip = dataTex(new Float32Array(NR * 4), NR, 1, THREE.RGBAFormat, THREE.FloatType);
    this.pRip = new Pass(RIPPLES, { uRip: { value: this.rip } });
    this.centre = CELL.map(() => [0, 0]); this.first = true; this.drift = [0, 0]; this.still = CELL.map(() => [0, 0]);
    // What the surface's shader needs: each window's centre and cell, and the slopes it cannot show.
    this.uniforms = { uShape: { value: this.shape.texture }, uSurf: { value: this.surf[0].texture }, uRipple: { value: this.ripple.texture }, uWin: { value: CELL.map((c) => new THREE.Vector4(0, 0, 1 / (n * c), 0)) }, uAllMss: { value: 0 }, uNear: { value: dataTex(new Uint8Array(4), 1, 1, THREE.RGBAFormat, THREE.UnsignedByteType) }, uNearAt: { value: new THREE.Vector4() } };
    for (const p of [this.pShape, this.pSurf, this.pSurge]) Object.assign(p.uniforms, { uNear: this.uniforms.uNear, uNearAt: this.uniforms.uNearAt });
    const { uGround: ground, uShore: shore } = { ...this.pShape.uniforms, uShore: this.pSurf.uniforms.uShore };
    this.beach = new Beach(bathymetry, { ground, shore }, GROUND_AREA); for (const p of [this.pShape, this.pSurf, this.pSurge]) Object.assign(p.uniforms, this.beach.uniforms);
    this.nearRow = LEVELS + 1; // of the waves' table
    this.flip = 0;
  }

  setGround(data, felt) {
    const both = new Float32Array(data.length * 2); for (let i = 0; i < data.length; i++) { both[i * 2] = data[i]; both[i * 2 + 1] = felt[i]; }
    this.pShape.uniforms.uGround.value?.dispose();
    this.pShape.uniforms.uGround.value = dataTex(half(both), GROUND_AREA.n, GROUND_AREA.n, THREE.RGFormat, THREE.HalfFloatType, THREE.LinearFilter);
  }

  setWaves(w, wind) {
    this.waves = w; this.first = true;
    const to = (wind.from * Math.PI) / 180; this.blown = [-Math.sin(to) * wind.speed * 0.02, Math.cos(to) * wind.speed * 0.02];
    const u = this.pShape.uniforms, { ns, count: N } = w;
    for (const k of ['uComp', 'uEnv', 'uFetch', 'uAmp', 'uEnvTo', 'uFetchTo']) u[k].value?.dispose();
    u.uEnvTo.value = u.uFetchTo.value = null; u.uMix.value = 0;
    u.uEnv.value = envTex(packSwell(w.field.envs)); u.uFetch.value = fetchTex(packFetch(w.fetch, w.gain));
    u.uAmp.value = dataTex(half([...w.amps, ...w.power]), NFETCH, w.nw + ND, THREE.RedFormat, THREE.HalfFloatType, THREE.LinearFilter);
    this.comp = new Float32Array(N * (LEVELS + 2) * 4);
    u.uComp.value = dataTex(this.comp, N, LEVELS + 2, THREE.RGBAFormat, THREE.FloatType);
    u.uNS.value = ns; u.uN.value = N; u.uLevel.value = w.level; u.uCap.value = BREAK;
    // Which waves each window can carry (four cells or more a wave), and the spread of the surface's folding in it.
    this.weight = CELL.map((c) => Array.from(w.k, (k) => { const t = Math.min(1, Math.max(0, (TAU / k / c - 3) / 3)); return t * t * (3 - 2 * t); }));
    const amp = Array.from({ length: N }, (_, m) => (m < ns ? w.plan.swell[m].amp : w.amps[(m - ns) * NFETCH + NFETCH - 1]));
    const mss = (lv) => amp.reduce((s, a, m) => s + (this.weight[lv][m] * a * w.k[m]) ** 2 / 2, 0);
    // Whitecaps: the share of the sea they cover by Monahan and O'Muircheartaigh (1980), W = 2.95e-6 U^3.52. A cap is
    // actively breaking for only part of its life, so half of that share is started afresh by folding.
    const W = Math.min(0.12, 2.95e-6 * wind.speed ** 3.52) / 2;
    const z = W < 1e-7 ? 9 : quantile(W);
    this.fold = CELL.map((_, i) => { const s = Math.sqrt(mss(i)); return { thresh: 1 - z * s, soft: Math.max(0.05, 0.7 * s) }; });
    for (let m = 0; m < N; m++) this.comp.set([w.ux[m], w.uz[m], w.k[m], m < ns ? 0 : w.dirOf[m - ns]], m * 4);
    // The rest of the slope: Cox and Munk (1954), 0.003 + 0.00512 U in all, less what the windows carry.
    const total = 0.003 + 0.00512 * wind.speed, all = mss(0);
    this.setRipples(Math.max(0.0012, total - all), wind);
    this.uniforms.uWin.value.forEach((v, i) => { v.w = Math.max(0, all - mss(i)); });
    this.uniforms.uAllMss.value = all;
    this.mss = { total, all, windows: CELL.map((_, i) => mss(i)) };
  }

  setShore(data) {
    this.pSurf.uniforms.uShore.value?.dispose(); this.between?.dispose(); this.between = null;
    this.pSurf.uniforms.uShore.value = shoreTex(data);
  }

  // The tide on the move (tides.js): its height, the two sets of maps it stands between, and how far it is from the first to the second.
  setTide(level, from, to, mix) {
    const u = this.pShape.uniforms, s = this.pSurf.uniforms; u.uLevel.value = level; if (!from) return;
    for (const k of [from, to]) if (k && !k.tex) k.tex = { env: envTex(k.packed), fetch: fetchTex(k.fetchPacked), shore: shoreTex(k.shore) };
    if (!this.between) { // the maps of the sea as it was are done with
      u.uEnv.value.dispose(); u.uFetch.value.dispose(); s.uShore.value.dispose();
      this.between = new THREE.WebGLRenderTarget(GROUND_AREA.n, GROUND_AREA.n, { depthBuffer: false, minFilter: THREE.LinearFilter, magFilter: THREE.LinearFilter }); s.uShore.value = this.between.texture;
      this.pMix ??= new Pass(MIX, { uA: { value: null }, uB: { value: null }, uMix: { value: 0 } }); this.mixed = {};
    }
    u.uEnv.value = from.tex.env; u.uFetch.value = from.tex.fetch; u.uEnvTo.value = to?.tex.env ?? null; u.uFetchTo.value = to?.tex.fetch ?? null; u.uMix.value = mix;
    const m = this.mixed; // the shore's map is large, so it is drawn again only when it has something new to show
    if (m.from !== from || m.to !== to || Math.abs(m.mix - mix) > 0.01) { const p = this.pMix.uniforms; p.uA.value = from.tex.shore; p.uB.value = (to ?? from).tex.shore; p.uMix.value = mix; this.pMix.render(this.renderer, this.between); this.mixed = { from, to, mix }; }
  }

  setRipples(mss, wind) {
    let s = 99; const rnd = () => { s = (Math.imul(s, 1664525) + 1013904223) >>> 0; return s / 4294967296; };
    const [ux, uz] = [-Math.sin((wind.from * Math.PI) / 180), Math.cos((wind.from * Math.PI) / 180)];
    const out = [];
    let e = 0;
    while (out.length < NR) {
      // Even in log of wavelength, from the patch's quarter down to 5 cm; spread as cos^2 about the wind.
      const L = (RIPPLE / 4) * Math.pow(0.05 / (RIPPLE / 4), (out.length + rnd()) / NR), th = (Math.asin(rnd() * 2 - 1)) * 0.95;
      const c = Math.cos(th), q = Math.sin(th), x = Math.round(((ux * c - uz * q) * RIPPLE) / L), y = Math.round(((ux * q + uz * c) * RIPPLE) / L);
      if (!x && !y) continue;
      const k = (TAU * Math.hypot(x, y)) / RIPPLE;
      out.push([x, y, rnd() * TAU, 1, Math.sqrt(9.81 * k + 7.3e-5 * k ** 3)]); // surface tension over density 7.3e-5
      e += 0.5;
    }
    const a = Math.sqrt(mss / e);
    this.ripples = out.map((r) => { r[3] = a; return r; }); this.rippleMss = mss;
  }

  surgeAt(out) { SURGE_CELLS.forEach((l, i) => out[i].set(this.centre[l][0] * CELL[l], this.centre[l][1] * CELL[l], 1 / (this.n * CELL[l]), 0)); }

  // The stream at the eye carries the ripples and foam round it, and the wind the top of the water: about 2% of its own speed.
  advance(dt, x, z) { const c = this.waves.streamAt(x, z), [a, b] = this.blown; this.drift[0] += (c[0] + a) * dt; this.drift[1] += (c[1] + b) * dt; }
  // Where the windows are now; then draw(), once the wakes have been laid into them.
  move(t, x, z) {
    const w = this.waves, u = this.pShape.uniforms, N = w.count;
    const shift = [];
    for (let l = 0; l < LEVELS; l++) {
      const c = CELL[l], k = this.centre[l], nx = Math.round(x / c), nz = Math.round(z / c);
      // Foam goes with the stream: its grid slides a whole cell at a time under the drift.
      const dx = Math.round(this.drift[0] / c) , dz = Math.round(this.drift[1] / c), o = this.last?.[l] ?? [dx, dz];
      this.still[l] = [nx - k[0], nz - k[1]];
      shift.push([nx - k[0] - (dx - o[0]), nz - k[1] - (dz - o[1])]);
      (this.last ??= [])[l] = [dx, dz];
      this.centre[l] = [nx, nz];
      const cx = nx * c, cz = nz * c, win = this.uniforms.uWin.value[l];
      win.x = cx; win.y = cz;
      for (let m = 0, b = (l + 1) * N * 4; m < N; m++, b += 4) {
        this.comp[b] = w.kx[m]; this.comp[b + 1] = w.kz[m]; this.comp[b + 3] = this.weight[l][m];
        this.comp[b + 2] = (w.kx[m] * cx + w.kz[m] * cz - w.w[m] * t + w.ph[m]) % TAU;
      }
    }
    u.uComp.value.needsUpdate = true; this.shift = shift; this.t = t; this.beach.update(t, u.uLevel.value, x, z);
  }
  // The waves' phases at the middle of the near water's square.
  nearPhase(x, z) {
    const w = this.waves, N = w.count;
    for (let m = 0, b = this.nearRow * N * 4; m < N; m++, b += 4) { this.comp[b] = w.kx[m]; this.comp[b + 1] = w.kz[m]; this.comp[b + 2] = (w.kx[m] * x + w.kz[m] * z - w.w[m] * this.t + w.ph[m]) % TAU; this.comp[b + 3] = 1; }
    this.pShape.uniforms.uComp.value.needsUpdate = true;
  }
  draw(dt, wake) {
    const r = this.renderer, u = this.pShape.uniforms, s = this.pSurf.uniforms, { shift } = this;
    u.uWake.value = s.uWake.value = wake;
    for (let l = 0; l < LEVELS; l++) {
      u.uRow.value = l + 1; u.uLayer.value = l; u.uCell.value = CELL[l]; u.uCentre.value.set(this.centre[l][0] * CELL[l], this.centre[l][1] * CELL[l]);
      this.pShape.render(r, this.shape, l);
    }
    const from = this.surf[this.flip], to = this.surf[(this.flip ^= 1)];
    s.uOld.value = from.texture; s.uKeep.value = this.first ? 0 : 1; s.uFade.value = Math.exp(-dt / 3.2); s.uTime.value = this.t % 3600;
    for (let l = 0; l < LEVELS; l++) {
      u.uCentre.value.set(this.centre[l][0] * CELL[l], this.centre[l][1] * CELL[l]);
      s.uLayer.value = l; s.uCell.value = CELL[l]; s.uShift.value.set(...shift[l]);
      s.uThresh.value = this.fold[l].thresh; s.uSoft.value = this.fold[l].soft;
      this.pSurf.render(r, to, l);
    }
    // How high the water has got on the rocks. It belongs to the land, so unlike foam it does not go with the stream.
    const g = this.pSurge.uniforms; g.uOld.value = this.surge[1 - this.flip].texture; g.uDt.value = Math.min(dt, 0.25); g.uKeep.value = s.uKeep.value; g.uTime.value = s.uTime.value;
    SURGE_CELLS.forEach((l, i) => {
      u.uCentre.value.set(this.centre[l][0] * CELL[l], this.centre[l][1] * CELL[l]);
      g.uLayer.value = i; g.uFrom.value = l; g.uCell.value = CELL[l]; g.uShift.value.set(...this.still[l]);
      this.pSurge.render(r, this.surge[this.flip], i);
    });
    this.uniforms.uSurf.value = to.texture; this.first = false;
    const d = this.rip.image.data;
    this.ripples.forEach((q, i) => { d[i * 4] = q[0]; d[i * 4 + 1] = q[1]; d[i * 4 + 2] = (q[2] - q[4] * this.t) % TAU; d[i * 4 + 3] = q[3]; });
    this.rip.needsUpdate = true;
    this.pRip.render(r, this.ripple);
  }
}

// How many standard deviations a normal variable goes beyond with probability p (Abramowitz and Stegun 26.2.23).
export function quantile(p) {
  const t = Math.sqrt(-2 * Math.log(p));
  return t - (2.515517 + 0.802853 * t + 0.010328 * t * t) / (1 + 1.432788 * t + 0.189269 * t * t + 0.001308 * t ** 3);
}

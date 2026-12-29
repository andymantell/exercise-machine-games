// The clouds as volumes: a layer of tiling 3D noise that a ray is walked through, lit by the sun through the cloud between, so that the low sun burns their edges
// and leaves their undersides dark; and how much of the sun reaches each place in the air, kept as a volume of its own, so that the haze carries shafts of light
// between them. sky.js paints them into its map for the water, the lights and lesser machines; Clouds here walks them again for every pixel of the view.
// After Schneider and Vos 2015 (the noise, Guerrilla), Wrenninge 2013 (light scattered many times) and Hillaire 2020 (the air).
// Approximations, stated: the shapes are noise and not that day's; the sun is followed 14 km through the cloud and no further, and the sheet is thinned far off
// beneath a low sun, for otherwise broken cloud would hide nearly every sunset; clouds do not shade the sea and the land one by one.
import * as THREE from 'three';
import { Pass } from './pass.js';

export const BASE = 650, REACH = 40000, HIGH = 2200; // m: the clouds' base; how far off, and how high, the light among them is known

export const AIR_GLSL = /* glsl */ `
uniform vec3 uSun, uSunE; uniform float uHaze; // the sun, or by night the moon
const float RG = 6360e3, RT = 6460e3;
const vec3 BR = vec3(5.802e-6, 13.558e-6, 33.1e-6); const vec3 OZ = vec3(0.650e-6, 1.881e-6, 0.085e-6);
const vec3 BM = 3.996e-6 * vec3(0.78, 1.0, 1.28); // haze takes more of the blue than the red (Angstrom's exponent 1.2 or so), which is half of a red sunset
vec3 dens(float h) { return vec3(exp(-h / 8000.0), uHaze * exp(-h / 1200.0), max(0.0, 1.0 - abs(h - 25e3) / 15e3)); }
vec3 ext(vec3 d) { return BR * d.x + BM * 1.11 * d.y + OZ * d.z; }
float top(vec3 p, vec3 d, float r) { float b = dot(p, d), c = dot(p, p) - r * r, q = b * b - c; return q < 0.0 ? -1.0 : -b + sqrt(q); }
vec3 trans(vec3 p, vec3 d) {
  float b = dot(p, d), c = dot(p, p) - RG * RG;
  if (b < 0.0 && b * b - c > 0.0) return vec3(0.0);
  float L = top(p, d, RT); vec3 s = vec3(0.0); float prev = 0.0;
  for (int i = 1; i <= 10; i++) { float q = float(i) / 10.0; float t = L * q * q; s += ext(dens(length(p + d * (t + prev) * 0.5) - RG)) * (t - prev); prev = t; }
  return exp(-s);
}
float hg(float c, float g) { return 0.0795775 * (1.0 - g * g) / pow(1.0 + g * g - 2.0 * g * c, 1.5); }`;

const FIELD = /* glsl */ `
uniform sampler3D uNoise; uniform float uCover, uThick, uT, uLow; uniform vec2 uDrift; uniform vec3 uSunAt;
// How thick the cloud is at p (m, the eye's own x and z, y above the sea), 0 to 1. h: how far up the layer.
float cloudAt(vec3 p, float h, float lod, float far) {
  vec3 q = (p + vec3(uDrift.x, 0.0, uDrift.y)) / 7000.0;
  float heap = textureLod(uNoise, vec3(q.xz * 0.19, 0.31).xzy, 0.0).r; // fair weather gathers its clouds in some places and leaves others open
  float cover = uCover * (1.0 - 0.55 * uLow * smoothstep(9000.0, 26000.0, far)) + (heap - 0.5) * 0.35 * (1.0 - uCover);
  vec4 a = textureLod(uNoise, q * vec3(1.0, 1.5, 1.0), lod);
  float tall = mix(0.45, 1.0, smoothstep(0.35, 0.75, heap)) ; // not all grow as high
  float shape = smoothstep(0.0, 0.07, h) * (1.0 - smoothstep(tall * 0.35, tall, h));
  float d = a.r - (1.0 - sqrt(cover) * shape) * 0.86;
  if (d < -0.02) return 0.0;
  // Billows eaten out of the edges at two scales: rounded heaps higher up, ragged shreds along the base.
  vec4 b = textureLod(uNoise, q * vec3(3.6, 4.2, 3.6) + vec3(0.0, uT * 0.0005, 0.0), lod);
  float heaps = b.g * 0.7 + b.b * 0.3, soft = 1.0 - smoothstep(0.25, 0.8, d);
  d -= (1.0 - mix(1.0 - heaps, heaps, smoothstep(0.0, 0.18, h))) * 0.42 * soft;
  if (d <= 0.0) return 0.0;
  if (lod < 1.6) { vec4 e = textureLod(uNoise, q * 17.0 + vec3(uT * 0.0011, 0.0, 0.0), lod); d -= (1.0 - (e.g * 0.6 + e.b * 0.4)) * 0.20 * soft * (1.0 - smoothstep(0.8, 1.6, lod)); }
  return clamp(d * 7.0, 0.0, 1.0);
}
`;

// One layer of the light: the share of the sun that comes through the clouds to each place round the eye.
const LIGHT = /* glsl */ `
in vec2 vUv; out vec4 o; uniform vec3 uSun; uniform float uLayer; ${FIELD}
void main() {
  vec2 w = vUv * 2.0 - 1.0; vec3 p = vec3(uSunAt.x + sign(w.x) * w.x * w.x * ${REACH}.0, uLayer * ${HIGH}.0, uSunAt.z + sign(w.y) * w.y * w.y * ${REACH}.0);
  vec3 s = normalize(vec3(uSun.x, max(uSun.y, 0.012), uSun.z)); float od = 0.0;
  float a = max(0.0, (${BASE}.0 - p.y) / s.y), b = min((${BASE}.0 + uThick - p.y) / s.y, a + 14000.0), dt = max(b - a, 0.0) / 28.0;
  if (dt > 0.0) for (int i = 0; i < 28; i++) { vec3 q = p + s * (a + (float(i) + 0.5) * dt); od += cloudAt(q, (q.y - ${BASE}.0) / uThick, clamp(log2(dt / 70.0), 0.0, 3.0), length(q.xz - uSunAt.xz)) * dt; }
  o = vec4(exp(-od * 0.010), exp(-od * 0.0012), 0.0, 1.0); // soft: the haze and the cloud itself throw light into the shade
}`;

// over(): the clouds and the shafts between them over the clear air behind, looking from eye (m) along d.
export const CLOUDS_GLSL = /* glsl */ `
${FIELD}
uniform sampler3D uLight; uniform vec3 uAmb; uniform float uShafts, uCirrus; uniform sampler2D uPast; uniform float uStorm;
vec2 lit(vec3 p) { vec2 w = (p.xz - uSunAt.xz) / ${REACH}.0; w = sign(w) * sqrt(min(abs(w), 1.0)); return p.y > ${HIGH}.0 ? vec2(1.0) : textureLod(uLight, vec3(w * 0.5 + 0.5, clamp(p.y / ${HIGH}.0, 0.0, 1.0)), 0.0).rg; }
vec3 globe(vec3 p, vec2 eye) { return vec3(p.x - eye.x, RG + p.y, p.z - eye.y); }
// The fan of rays from round the edges of the cloud before the sun: how much cloud stands between this part of the sky and the sun, as the eye sees them, in the
// last map painted. The volume of light above is too coarse to show them. Works on the picture and not in the air, so a shortcut.
float fan(vec3 d, float jit) {
  float s = 0.0;
  for (int i = 0; i < 22; i++) { float q = (float(i) + jit) / 22.0; vec3 w = normalize(mix(uSun, d, q * q * 0.9 + 0.02)); s += textureLod(uPast, vec2(atan(w.x, -w.z) * 0.15915494 + 0.5, sqrt(clamp(asin(clamp(w.y, 0.0, 1.0)) * 0.63661977, 0.0, 1.0)) * 0.998 + 0.001), 1.0).a; }
  return s / 22.0;
}
vec4 over(vec3 eye, vec3 d, vec3 air, float jit) {
  vec3 c0 = vec3(0.0, RG + max(eye.y, 2.0), 0.0); float mu = dot(d, uSun), near = 0.0;
  // High, thin cirrus: streaks along the wind aloft.
  if (uCirrus > 0.0 && d.y > 0.015) {
    float tc = top(c0, d, RG + 8500.0); vec3 pc = c0 + d * tc; vec2 c = (pc.xz + eye.xz + uDrift * 3.0) / 30000.0, r = vec2(c.x * 0.8 + c.y * 0.6, c.y * 0.8 - c.x * 0.6);
    float wisp = textureLod(uNoise, vec3(r.x * 0.5, 0.2, r.y * 1.4), 0.0).r, n = wisp * 0.62 + textureLod(uNoise, vec3(r.x * 1.3 + wisp * 0.3, 0.7, r.y * 7.0), 0.0).r * 0.26 + textureLod(uNoise, vec3(r.x * 5.0, 0.4, r.y * 23.0 + wisp), 0.0).g * 0.12;
    float a = smoothstep(0.60 - 0.12 * uCirrus, 0.86, n) * 0.5 * uCirrus * smoothstep(0.015, 0.16, d.y);
    air = mix(air, uSunE * trans(pc, uSun) * (0.05 + hg(mu, 0.65) * 0.8) + air * 0.75, a);
  }
  // Where the ray is in the layer.
  float R0 = RG + ${BASE}.0, R1 = R0 + uThick, h0 = length(c0), a0, a1;
  float bb = dot(c0, d), q0 = bb * bb - dot(c0, c0) + R0 * R0, qg = bb * bb - dot(c0, c0) + RG * RG;
  if (h0 < R0) { a0 = top(c0, d, R0); a1 = top(c0, d, R1); if (bb < 0.0 && qg > 0.0) a1 = -1.0; }
  else if (h0 < R1) { a0 = 0.0; a1 = (bb < 0.0 && q0 > 0.0) ? -bb - sqrt(q0) : top(c0, d, R1); }
  else { float q1 = bb * bb - dot(c0, c0) + R1 * R1; a0 = -bb - sqrt(max(q1, 0.0)); a1 = (q1 < 0.0 || bb > 0.0) ? -1.0 : (q0 > 0.0 ? -bb - sqrt(q0) : -bb + sqrt(q1)); }
  float T = 1.0, S = 0.0, A = 0.0, dist = 0.0, sum = 0.0; a1 = min(a1, a0 + 24000.0);
  if (uCover > 0.02 && a1 > a0 && a0 < 70000.0) {
    float ds = (a1 - a0) / float(STEPS), lod = clamp(log2(ds / 230.0), 0.0, 3.0);
    // Three lobes, each for light scattered more often than the last: weaker, going deeper, and more even in all directions.
    float p1 = 0.75 * hg(mu, 0.82) + 0.25 * hg(mu, -0.15), p2 = 0.75 * hg(mu, 0.45) + 0.25 * hg(mu, -0.1), p3 = 0.0795775;
    for (int i = 0; i < STEPS; i++) {
      float t = a0 + (float(i) + jit) * ds; vec3 g = c0 + d * t; float y = length(g) - RG, h = (y - ${BASE}.0) / uThick; vec3 p = vec3(g.x + eye.x, y, g.z + eye.z);
      if (h < 0.0 || h > 1.0) continue;
      float far = length(p.xz - eye.xz), c = cloudAt(p, h, lod, far);
      if (c <= 0.0) continue;
      float od = 0.0;
      for (int j = 0; j < 5; j++) { float l = 22.0 * exp2(float(j)); vec3 q = p + uSun * l * 1.4; float hh = (q.y - ${BASE}.0) / uThick; if (hh < 1.0 && hh > 0.0) od += cloudAt(q, hh, lod + float(j) * 0.4, far) * l; }
      vec2 v = lit(p + uSun * 750.0); od *= 0.030;
      float k = exp(-0.030 * c * ds);
      float s = v.x * exp(-od) * p1 + v.y * (0.50 * exp(-od * 0.35) * p2 + 0.22 * exp(-od * 0.10) * p3);
      S += T * (1.0 - k) * s * 2.6; A += T * (1.0 - k) * mix(0.50, 1.0, h * h) ;
      dist += T * (1.0 - k) * t; sum += T * (1.0 - k); T *= k; if (T < 0.01) { T = 0.0; break; }
    }
  }
  vec3 cloud = vec3(0.0); float fade = 0.0, seen = 60000.0;
  if (sum > 0.0) { dist /= sum; seen = mix(60000.0, dist, 1.0 - T); vec3 pm = c0 + d * dist; cloud = S * mix(0.42, 1.0, uLow) * uSunE * trans(pm, uSun) + A * (1.0 - 0.3 * uCover * uCover) * mix(uAmb * vec3(0.72, 0.80, 1.05), dot(uAmb, vec3(0.25, 0.60, 0.15)) * vec3(0.80, 0.86, 0.95), uCover * uCover); fade = exp(-dist * (1.2e-5 + 2.0e-5 * uHaze)) * (1.0 - smoothstep(35000.0, 62000.0, dist)); }
  // The shafts: what the haze would have scattered to the eye had the clouds not stood in the sun's way.
  if (uShafts > 0.0 && uSun.y > -0.03) {
    float L = min(d.y > 0.0 ? ${HIGH}.0 / max(d.y, 0.02) : 60000.0, min(seen, 45000.0)), prev = 0.0, dark = 0.0, all = 0.0;
    for (int i = 0; i < SHAFT; i++) {
      float q = (float(i) + jit) / float(SHAFT), t = L * q * q, dt = L * (2.0 * q) / float(SHAFT); vec3 g = c0 + d * t; float y = length(g) - RG;
      float w = exp(-y * y / 3.6e6) * exp(-t * 2.2e-5 * uHaze) * dt;
      all += w; dark += w * (1.0 - lit(vec3(g.x + eye.x, y, g.z + eye.z)).x);
    }
    // Among clouds what is lit is brighter than the mean and what is not is darker, more than the haze alone would have it, as a camera set for contrast shows them.
    float some = smoothstep(0.05, 0.4, uCover), much = uShafts * mix(0.15, 1.0, uLow);
    air *= clamp(1.0 + much * (0.62 * some - dark / max(all, 1e-6)) * all / (all + 300.0) * smoothstep(-0.4, 0.75, mu), 0.3, 1.7);
    air *= clamp(1.0 + much * 1.3 * (fan(d, jit) - 1.0 + 0.5 * some) * smoothstep(0.45, 0.93, mu) * smoothstep(0.0, 0.05, d.y), 0.4, 1.6);
  }
  vec4 all_ = vec4(mix(air, cloud + air * T, fade), mix(1.0, T, min(fade * 5.0, 1.0)));
  // In a gale, a bank of rain cloud stands low across the sky from the sun, slate dark, for the lit rock and spray to show against.
  if (uStorm > 0.0) {
    vec2 a = normalize(d.xz + 1e-5), b = normalize(uSun.xz + 1e-5); float edge = textureLod(uNoise, vec3(atan(d.x, -d.z) * 0.6, d.y * 1.7, 0.6), 1.0).r;
    float bank = uStorm * (1.0 - smoothstep(-0.45, 0.35, dot(a, b))) * (1.0 - smoothstep(0.10, 0.42, d.y + (edge - 0.5) * 0.35));
    all_ = vec4(mix(all_.rgb, dot(uAmb, vec3(0.25, 0.60, 0.15)) * vec3(0.36, 0.44, 0.49) * (0.8 + 0.4 * edge), bank * 0.88), all_.a * (1.0 - bank));
  }
  return all_;
}
`;

// The noise, worked out by the graphics card. r: billows (smooth noise eaten into by cells); g, b: finer and finer cells, in three octaves each.
const NOISE = /* glsl */ `
in vec2 vUv; out vec4 o; uniform float uLayer;
uvec3 mixed(uvec3 v) { v = v * 1664525u + 1013904223u; v.x += v.y * v.z; v.y += v.z * v.x; v.z += v.x * v.y; v ^= v >> 16u; v.x += v.y * v.z; v.y += v.z * v.x; v.z += v.x * v.y; return v; }
vec3 rnd(vec3 c, float per) { return vec3(mixed(uvec3(mod(c, per)) + uvec3(uint(per) * 7u))) / 4294967295.0; }
float cells(vec3 p, float per) { p *= per; vec3 i = floor(p), f = p - i; float m = 9.0;
  for (int z = -1; z < 2; z++) for (int y = -1; y < 2; y++) for (int x = -1; x < 2; x++) { vec3 c = vec3(x, y, z), r = c + rnd(i + c + per, per) - f; m = min(m, dot(r, r)); }
  return 1.0 - min(1.0, sqrt(m)); }
float grad(vec3 c, vec3 f, float per) { return dot(normalize(rnd(c + per, per) * 2.0 - 1.0 + 1e-4), f); }
float smoothNoise(vec3 p, float per) { p *= per; vec3 i = floor(p), f = p - i, u = f * f * f * (f * (f * 6.0 - 15.0) + 10.0); vec2 e = vec2(0.0, 1.0);
  return mix(mix(mix(grad(i, f, per), grad(i + e.yxx, f - e.yxx, per), u.x), mix(grad(i + e.xyx, f - e.xyx, per), grad(i + e.yyx, f - e.yyx, per), u.x), u.y),
    mix(mix(grad(i + e.xxy, f - e.xxy, per), grad(i + e.yxy, f - e.yxy, per), u.x), mix(grad(i + e.xyy, f - e.xyy, per), grad(i + e.yyy, f - e.yyy, per), u.x), u.y), u.z); }
float cell3(vec3 p, float per) { return cells(p, per) * 0.625 + cells(p, per * 2.0) * 0.25 + cells(p, per * 4.0) * 0.125; }
void main() {
  vec3 p = vec3(vUv, uLayer); float s = 0.0, a = 0.5, per = 4.0;
  for (int i = 0; i < 5; i++) { s += a * smoothNoise(p, per); per *= 2.0; a *= 0.55; }
  float w = cell3(p, 5.0), n = clamp(s * 1.15 + 0.5, 0.0, 1.0);
  o = vec4(clamp(mix(w - 0.15, 1.0, n) * 1.25 - 0.32, 0.0, 1.0), cell3(p, 4.0), cell3(p, 9.0), 1.0);
}`;

function volume(w, h, d, opt = {}) {
  const rt = new THREE.WebGL3DRenderTarget(w, h, d, { depthBuffer: false, ...opt });
  Object.assign(rt.texture, { format: THREE.RGBAFormat, type: THREE.UnsignedByteType, minFilter: THREE.LinearFilter, magFilter: THREE.LinearFilter, ...opt });
  return rt;
}

export function makeNoise(renderer, n) {
  const rt = volume(n, n, n, { wrapS: THREE.RepeatWrapping, wrapT: THREE.RepeatWrapping, minFilter: THREE.LinearMipmapLinearFilter });
  rt.texture.wrapR = THREE.RepeatWrapping;
  const pass = new Pass(NOISE, { uLayer: { value: 0 } });
  for (let k = 0; k < n; k++) { pass.uniforms.uLayer.value = (k + 0.5) / n; if (k === n - 1) rt.texture.generateMipmaps = true; pass.render(renderer, rt, k); }
  rt.texture.generateMipmaps = false; pass.material.dispose();
  return rt.texture;
}

// The sun among the clouds, a layer or so a frame.
export class Light {
  constructor(renderer, uniforms, n = 160, layers = 24) {
    this.renderer = renderer; this.layers = layers; this.k = 0; this.target = volume(n, n, layers);
    this.pass = new Pass(LIGHT, { ...uniforms, uLayer: { value: 0 } });
  }
  get texture() { return this.target.texture; }
  layer(k) { this.pass.uniforms.uLayer.value = k / (this.layers - 1) ; this.pass.render(this.renderer, this.target, k); }
  all() { for (let k = 0; k < this.layers; k++) this.layer(k); }
  step() { this.layer(this.k = (this.k + 1) % this.layers); }
}

const VIEW = (steps, shaft) => /* glsl */ `
#define STEPS ${steps}
#define SHAFT ${shaft}
in vec2 vUv; out vec4 o; uniform mat4 uRay, uWas; uniform vec3 uEye; uniform float uFrame, uKeep; uniform sampler2D uAir, uLast; uniform vec2 uSize;
${AIR_GLSL}
${CLOUDS_GLSL}
vec2 skyUv(vec3 d) { return vec2(atan(d.x, -d.z) * 0.15915494 + 0.5, sqrt(clamp(asin(clamp(d.y, 0.0, 1.0)) * 0.63661977, 0.0, 1.0)) * 0.998 + 0.001); }
void main() {
  vec4 w = uRay * vec4(vUv * 2.0 - 1.0, 1.0, 1.0); vec3 d = normalize(w.xyz);
  float jit = fract(52.9829189 * fract(dot(gl_FragCoord.xy, vec2(0.06711056, 0.00583715))) + uFrame * 0.61803399);
  vec4 now = over(uEye, d, textureLod(uAir, skyUv(d), 0.0).rgb, jit);
  now = vec4(min(now.rgb, vec3(60.0)), now.a);
  // What this place in the sky looked like before, for a picture without grain.
  vec4 b = uWas * vec4(d, 0.0); vec2 u = b.xy / b.w * 0.5 + 0.5;
  if (uKeep > 0.0 && b.w > 0.0 && all(greaterThan(u, vec2(0.0))) && all(lessThan(u, vec2(1.0)))) now = mix(now, textureLod(uLast, u, 0.0), uKeep);
  o = now;
}`;

// The clouds for every pixel of the view, at a share of its size, kept and bettered from frame to frame. The dome in sky.js draws them.
export class Clouds {
  constructor(renderer, uniforms, { steps = 80, shaft = 24, scale = 0.5 } = {}) {
    this.renderer = renderer; this.scale = scale; this.frame = 0; this.fresh = true;
    const opt = { type: THREE.HalfFloatType, depthBuffer: false, minFilter: THREE.LinearFilter, magFilter: THREE.LinearFilter };
    this.maps = [0, 1].map(() => new THREE.WebGLRenderTarget(4, 4, opt));
    this.pass = new Pass(VIEW(steps, shaft), { ...uniforms, uRay: { value: new THREE.Matrix4() }, uWas: { value: new THREE.Matrix4() }, uEye: { value: new THREE.Vector3() }, uFrame: { value: 0 }, uKeep: { value: 0 }, uLast: { value: null }, uSize: { value: new THREE.Vector2() } });
    this.turn = new THREE.Matrix4(); this.view = new THREE.Matrix4();
  }
  get texture() { return this.maps[0].texture; }
  render(camera, w, h) {
    const u = this.pass.uniforms, W = Math.max(4, Math.round(w * this.scale)), H = Math.max(4, Math.round(h * this.scale));
    if (this.maps[0].width !== W || this.maps[0].height !== H) { this.maps.forEach((m) => m.setSize(W, H)); this.fresh = true; }
    u.uWas.value.copy(this.view); u.uLast.value = this.maps[0].texture; u.uKeep.value = this.fresh ? 0 : 0.9; u.uFrame.value = this.frame = (this.frame + 1) % 1024;
    // Only which way the eye looks: what is this far off does not shift as it moves.
    this.turn.copy(camera.matrixWorldInverse).setPosition(0, 0, 0); this.view.multiplyMatrices(camera.projectionMatrix, this.turn);
    u.uRay.value.copy(this.view).invert(); u.uEye.value.copy(camera.position);
    this.pass.render(this.renderer, this.maps[1]); this.maps.reverse(); this.fresh = false;
  }
}

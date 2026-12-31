// The big seas that burst on the rocks, for machines with the graphics to spare (spray.js draws them on the rest). Each is a cloud
// of some thousands of lumps of water, and where every one is at any moment follows from when its burst began, so a whole
// burst costs the processor one line in a table. A crest runs along the rock and goes up in jets: heavy white water low
// down, fingers of drops torn off the ends, and mist shed on the way, which the wind takes. What comes down on the rock
// slides over it and runs off, from the lie of the land there (LAND). To shade it the burst is first drawn as the sun
// sees it, four layers deep, which tells how much water the light has come through to reach each lump. Then all the lumps are
// added up, in no order, into a picture of their own: how thick the water is and its colour, the nearest counting most.
// The shape of the jets, the lumps' sizes and how white they are is by eye, against photographs of gales on these rocks.
import * as THREE from 'three';
import { Pass } from './pass.js';
import { Crests } from './crest.js';

const SLOTS = 48, ACROSS = 8, DOWN = 6, TILE = 128, LAND = 32, ROW = 4; // ACROSS x DOWN: the bursts' tiles in the sun's picture

const VERT = /* glsl */ `
precision highp sampler2D; precision highp sampler2DArray; precision highp int;
uniform sampler2D uData, uLit; uniform sampler2DArray uLand; uniform vec3 uBlow, uSunDir; uniform vec2 uRes; uniform float uNow, uTide; uniform int uEach, uFirst; uniform float uThin;
out vec2 vQ; out vec2 vN; out float vTau; out float vD; out float vSoft; out float vAge; flat out float vKind;
#ifdef SUN
out vec2 vT; flat out float vS;
#else
flat out vec4 vLit; out float vFront;
#endif
uvec3 mixed(uvec3 v) { v = v * 1664525u + 1013904223u; v.x += v.y * v.z; v.y += v.z * v.x; v.z += v.x * v.y; v ^= v >> 16u; v.x += v.y * v.z; v.y += v.z * v.x; v.z += v.x * v.y; return v; }
vec3 rnd(int a, float b, int c) { return vec3(mixed(uvec3(uint(a), uint(b), uint(c)))) / 4294967295.0; }
vec4 at; float span, layer;
float land(vec2 p) { vec2 u = (p - at.xz) / span + 0.5; return max(abs(u.x - 0.5), abs(u.y - 0.5)) > 0.48 ? -9.0 : textureLod(uLand, vec3(u, layer), 0.0).r + uTide; }
// Where a thing thrown at v is after t: the air stops it at the rate k, and in the end it goes at e.
vec3 fly(vec3 v, vec3 e, float k, float t) { return e * t + (v - e) * (1.0 - exp(-k * t)) / k; }
void main() {
  int b = gl_InstanceID / uEach, i = gl_InstanceID - b * uEach; b += uFirst;
  at = texelFetch(uData, ivec2(0, b), 0); vec4 B = texelFetch(uData, ivec2(1, b), 0), C = texelFetch(uData, ivec2(2, b), 0); span = C.x; layer = C.y; // x, y, z, when; way to sea, height, half its width; land's span, its layer, seed, how long it goes up
  vec3 r = rnd(i, C.z, 7), s = rnd(i, C.z, 11); int jet = i % 97; vec3 g = rnd(jet, C.z, 13), h = rnd(jet, C.z, 17);
  float share = float(i) / float(uEach), kind = share < 0.30 ? 0.0 : share < 0.72 ? 1.0 : 2.0; // heavy water, fingers, mist
  vec3 n = vec3(B.x, 0.0, B.y), side = vec3(-B.y, 0.0, B.x); float high = B.z, half_ = B.w, first = fract(C.z * 0.137) * 1.6 - 0.8;
  float u = g.x + g.y - 1.0, t = uNow - at.w - abs(u - first) * half_ / 14.0 - (kind > 1.5 ? r.y : r.y * r.y) * C.w * (0.4 + 0.6 * h.x);
  float top = (1.0 - 0.8 * u * u) * (0.22 + 0.78 * g.z * g.z * g.z), v0 = sqrt(2.0 * 9.81 * high * top) * 1.22, part = kind < 0.5 ? 0.12 + 0.80 * pow(r.z, 0.8) : 0.45 + 0.62 * sqrt(r.z);
  vec3 way = vec3(0.0, 1.0, 0.0) + n * (h.y * 0.62 - 0.24) + side * (u * 0.55 + (h.z - 0.5) * 0.35) + (s - 0.5) * (kind < 0.5 ? 0.42 : (0.08 + 0.42 * s.x * s.x) * part);
  vec3 from = vec3(at.x, at.y, at.z) + side * (u * half_ + (r.x - 0.5) * half_ * 0.22) + n * (s.x * 5.0 - 2.0);
  float k = kind < 0.5 ? 0.22 : 0.34, life = 2.0 * v0 * part / 9.81 + 1.3; vec3 fall = uBlow * (kind < 0.5 ? 0.35 : 0.6) - vec3(0.0, 9.81 / k, 0.0), v = way * v0 * part, p;
  float size = high * (kind < 0.5 ? 0.026 + 0.040 * s.y : 0.010 + 0.022 * s.y * s.y) + (kind < 0.5 ? 0.4 : 0.25), tau, grow, age;
  vec3 vel; if (kind < 0.5) size *= mix(1.15, 0.5, part);
  if (kind > 1.5) { // let go somewhere along the jet's way, and left to the wind
    float off = (0.10 + 0.75 * s.z) * life; vec3 at0 = from + fly(v, fall, k, off), v1 = fall + (v - fall) * exp(-k * off); t -= off; life = (3.0 + 5.0 * s.x) * min(1.0, 0.35 + high * 0.02);
    vec3 e = uBlow * (0.55 + 0.4 * s.y) - vec3(0.0, 0.5 + 1.8 * h.x, 0.0); p = at0 + fly(v1 * 0.8, e, 1.3, max(t, 0.0)); vel = e; size = high * (0.035 + 0.055 * s.y) + 0.7; age = t / life; grow = 0.7 + 2.0 * sqrt(max(age, 0.0)); tau = 0.13 * (1.0 - smoothstep(0.30, 1.0, age));
  } else { p = from + fly(v, fall, k, max(t, 0.0)); vel = fall + (v - fall) * exp(-k * max(t, 0.0)); age = t / life; grow = kind < 0.5 ? 0.65 + 1.9 * sqrt(max(age, 0.0)) : 0.6 + 1.0 * max(age, 0.0); tau = (kind < 0.5 ? 0.85 : 0.75) * (1.0 - smoothstep(kind < 0.5 ? 0.45 : 0.6, 1.0, age)); }
  if (kind > 0.5 && kind < 1.5) tau *= mix(1.0, 0.22, smoothstep(0.70, 1.07, part)); tau *= smoothstep(0.0, 0.06, age) / (0.4 + 0.6 * grow * grow);
  if (kind < 0.5) tau *= 1.0 - 0.7 * smoothstep(0.55, 0.92, part); // thin where it is thrown highest: single lumps must not show
  // Eddies: neighbours go together, more as they slow.
  float stir = min(max(t, 0.0), 4.0) * 0.045 * high * (kind > 1.5 ? 0.55 : 0.22); vec3 w = p / (4.0 + high * 0.16) + C.z;
  p += stir * vec3(sin(w.y * 1.3 + 2.0 * sin(w.z * 0.7)), sin(w.x * 1.1 + 2.0 * sin(w.y * 0.8)) * 0.6, sin(w.x * 0.9 + 2.0 * sin(w.y * 1.1)));
  size *= grow * sqrt(sqrt(uThin)); tau *= sqrt(uThin); // fewer lumps, each larger and thicker
  // On the rock: pushed out to its face, and then it lies on it.
  for (int j = 0; j < 6; j++) { if (land(p.xz) <= p.y) break; p += n * (0.6 + 0.05 * high); }
  float floor_ = land(p.xz), lies = floor_ > uTide ? smoothstep(-0.2, 0.6, floor_ - p.y) : 0.0; if (lies > 0.0) { p.y = floor_ + size * 0.2; tau *= 1.0 - 0.45 * lies; }
  tau *= smoothstep(uTide - 1.5, uTide + 0.5, p.y);
  vQ = position.xy; vN = r.xy; vKind = kind; vAge = clamp(age, 0.0, 1.0); vSoft = size;
  bool gone = t <= 0.0 || age >= 1.0 || tau < 0.002;
#ifdef SUN
  vec3 L = normalize(uSunDir), X = normalize(cross(L, vec3(0.0, 1.0, 0.0))), Y = cross(X, L), c = p - at.xyz - vec3(0.0, high * 0.5, 0.0); float R = high * 0.75 + half_ * 0.9 + 6.0, deep = high * 0.34 + half_ * abs(dot(L, side)) * 0.9 + 4.0;
  vec2 m = vec2(dot(c, X), dot(c, Y)) / R; vS = 0.5 - 0.5 * dot(c, L) / deep; float sz = max(size / R, 2.0 / ${TILE}.0); vTau = tau * min(1.0, (size / R) * (size / R) / (sz * sz)); vT = m + position.xy * sz; vD = 0.0;
  int tile = int(layer); gl_Position = gone ? vec4(2.0, 2.0, 2.0, 1.0) : vec4((vec2(ivec2(tile % ${ACROSS}, tile / ${ACROSS})) + vT * 0.5 + 0.5) / vec2(${ACROSS}.0, ${DOWN}.0) * 2.0 - 1.0, 0.0, 1.0);
#else
  vec4 q = viewMatrix * vec4(p, 1.0); vD = -q.z; float pix = projectionMatrix[1][1] * uRes.y * 0.5 / max(vD, 0.3), wide = max(size, 0.8 / pix); tau *= size * size / (wide * wide) * smoothstep(0.5, 6.0, vD - size);
  vec2 d = (viewMatrix * vec4(vel, 0.0)).xy; float speed = length(d); d = kind < 1.5 && speed > 0.5 ? d / speed : vec2(cos(s.x * 6.3), sin(s.x * 6.3));
  float longer = kind > 1.5 ? 1.0 : 1.0 + min(speed * (kind < 0.5 ? 0.04 : 0.13), kind < 0.5 ? 0.9 : 2.6);
  q.xy += (d * position.y * longer + vec2(d.y, -d.x) * position.x) * wide; vTau = tau;
  vFront = exp(clamp((distance(cameraPosition, at.xyz) - vD) / (1.4 + high * 0.09), -9.0, 6.0));
  // How much water the sun has come through: between the layers of its picture.
  vec3 L = normalize(uSunDir), X = normalize(cross(L, vec3(0.0, 1.0, 0.0))), Y = cross(X, L), c = p - at.xyz - vec3(0.0, high * 0.5, 0.0); float R = high * 0.75 + half_ * 0.9 + 6.0, deep = high * 0.34 + half_ * abs(dot(L, side)) * 0.9 + 4.0;
  vec2 m = vec2(dot(c, X), dot(c, Y)) / R; float z = clamp(0.5 - 0.5 * dot(c, L) / deep, 0.0, 1.0) * 4.0, through = 0.0; int tile = int(layer);
  if (max(abs(m.x), abs(m.y)) < 0.97) { vec4 a = textureLod(uLit, (vec2(ivec2(tile % ${ACROSS}, tile / ${ACROSS})) + m * 0.5 + 0.5) / vec2(${ACROSS}.0, ${DOWN}.0), 0.0); through = z < 1.0 ? a.x * z : z < 2.0 ? mix(a.x, a.y, z - 1.0) : z < 3.0 ? mix(a.y, a.z, z - 2.0) : mix(a.z, a.w, z - 3.0); }
  vLit = vec4(through, clamp((p.y - at.y) / high, 0.0, 1.0), kind < 0.5 ? (1.0 - vAge) * (1.0 - vAge) * h.z : 0.0, 0.0);
  gl_Position = gone ? vec4(2.0, 2.0, 2.0, 1.0) : projectionMatrix * q;
#endif
}`;

const SHAPE = /* glsl */ `precision highp float; precision highp sampler2D; in vec2 vQ; in vec2 vN; in float vTau; in float vD; in float vSoft; in float vAge; flat in float vKind; uniform sampler2D uLumps; float heap = 0.5;
float body() {
  float r = dot(vQ, vQ); if (r > 1.0) return 0.0; float f = 1.0 - r;
  if (vKind > 0.5 && vKind < 1.5) { // a thread of drops
    vec2 u = vQ * vec2(0.075, 0.13) + vN; float n = texture(uLumps, u).b * 0.55 + texture(uLumps, u * 0.37 + 0.3).g * 0.45; return vTau * f * f * smoothstep(0.40, 0.72, n + 0.16 * f) * 3.0; }
#ifdef CREST
  { vec2 u = vQ * 0.13 + vN; float n = texture(uLumps, u).g * 0.45 + texture(uLumps, u * 2.7).g * 0.35 + texture(uLumps, u * 4.1).b * 0.20; heap = n; return vTau * smoothstep(0.30 + vAge * 0.35, 0.85 + vAge * 0.35, f + (n - 0.5) * 3.4) * min(1.0, f * 5.0) * 2.0; } // packed bubbles: a hard, ragged edge
#endif
  vec2 u = vQ * 0.17 + vN; float n = texture(uLumps, u).r * 0.42 + texture(uLumps, u * 2.3).g * 0.33 + texture(uLumps, u * 1.7 + 0.2).b * 0.25;
  return vTau * f * smoothstep(0.10 + vAge * 0.2, 0.95 + vAge * 0.2, f + (n - 0.5) * 2.6) * 2.4; }`;
const SUN_FRAG = /* glsl */ `${SHAPE} in vec2 vT; flat in float vS; out vec4 o;
void main() { if (max(abs(vT.x), abs(vT.y)) > 0.98) discard; o = vec4(body()) * step(vec4(vS), vec4(0.25, 0.5, 0.75, 9.0)); }`;
const FRAG = /* glsl */ `${SHAPE} flat in vec4 vLit; in float vFront; layout(location = 0) out vec4 o; layout(location = 1) out vec4 thick;
uniform vec3 uSunDir, uSunColor, uSkyE, uFogColor; uniform float uFogDensity; uniform vec2 uRes, uFull; uniform sampler2D uDepth; uniform mat4 projectionMatrix;
void main() {
  float a = body(); if (a < 0.001) discard;
  float solid = projectionMatrix[3][2] / (texelFetch(uDepth, ivec2(gl_FragCoord.xy / uRes * uFull), 0).r * 2.0 - 1.0 + projectionMatrix[2][2]); a *= smoothstep(-0.15, 0.6, (solid - vD) / vSoft); if (a < 0.001) discard;
  vec3 V = normalize(vec3((gl_FragCoord.xy / uRes * 2.0 - 1.0) / vec2(projectionMatrix[0][0], projectionMatrix[1][1]), -1.0)), S = (viewMatrix * vec4(uSunDir, 0.0)).xyz;
  // Sunlight straight in, and what has been round among the drops, which goes much deeper.
  float t = vLit.x, sun = 0.62 * exp(-0.30 * t) + 0.46 / (1.0 + 0.22 * t), facing = 0.86 + 0.22 * dot(vQ, S.xy), glow = pow(max(dot(V, S), 0.0), 6.0) * 1.2 * exp(-0.35 * t);
  vec3 c = 0.90 * 0.31831 * (uSunColor * (sun * facing + glow) + uSkyE * (0.50 + 0.45 * vLit.y + 0.08 * vQ.y)) * mix(vec3(1.0), vec3(0.66, 0.93, 0.88), vLit.z * 0.8); // young heavy water still has the sea's green in it
#ifdef CREST
  c *= clamp(1.0 + (heap - 0.5) * 2.2 + 0.30 * dot(vQ, normalize(S.xy + 1e-4)), 0.45, 1.35);
#endif
  float w = a * min(vFront, 400.0) * 0.1; // kept small: half floats end at 65504
  o = vec4(mix(uFogColor, c, exp(-1.978 * vD * uFogDensity)) * w, w); thick = vec4(a);
}`;
const SHOW = `in vec2 vUv; out vec4 o; uniform sampler2D uSum; uniform sampler2D uThick;
void main() {
  float t = texture(uThick, vUv).r; if (t < 0.003) discard; vec4 s = texture(uSum, vUv); o = vec4(s.rgb / max(s.a, 1e-5), 1.0 - exp(-t));
#ifdef TONE_MAPPING
  o.rgb = toneMapping(o.rgb);
#endif
  o = linearToOutputTexel(o); }`;

export class Bursts {
  // each: lumps in a burst. shared: spray.js's uniforms. heightAt: the land.
  constructor(shared, heightAt, each, surface = null, far = 0) {
    this.each = each; this.heightAt = heightAt; this.live = []; this.free = Array.from({ length: SLOTS }, (_, i) => i); this.size = new THREE.Vector2();
    this.data = new THREE.DataTexture(new Float32Array(SLOTS * ROW * 4), ROW, SLOTS, THREE.RGBAFormat, THREE.FloatType);
    this.land = new THREE.DataArrayTexture(new Uint16Array(LAND * LAND * SLOTS), LAND, LAND, SLOTS); Object.assign(this.land, { format: THREE.RedFormat, type: THREE.HalfFloatType, minFilter: THREE.LinearFilter, magFilter: THREE.LinearFilter, unpackAlignment: 2, needsUpdate: true });
    const plain = { type: THREE.HalfFloatType, depthBuffer: false, minFilter: THREE.LinearFilter, magFilter: THREE.LinearFilter };
    this.sun = new THREE.WebGLRenderTarget(ACROSS * TILE, DOWN * TILE, plain); this.sum = new THREE.WebGLRenderTarget(4, 4, { ...plain, count: 2 });
    this.uniforms = { ...shared, uData: { value: this.data }, uLand: { value: this.land }, uLit: { value: this.sun.texture }, uEach: { value: each }, uFirst: { value: 0 }, uThin: { value: 1 }, uRes: { value: new THREE.Vector2() }, uFull: shared.uRes };
    const g = this.geometry = new THREE.InstancedBufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute([-1, -1, 0, 1, -1, 0, 1, 1, 0, -1, 1, 0], 3)); g.setIndex([0, 1, 2, 0, 2, 3]); g.instanceCount = 0;
    const make = (frag, defines) => { const m = new THREE.Mesh(g, new THREE.ShaderMaterial({ glslVersion: THREE.GLSL3, defines, uniforms: this.uniforms, vertexShader: VERT, fragmentShader: frag, transparent: true, depthTest: false, depthWrite: false, side: THREE.DoubleSide, blending: THREE.CustomBlending, blendSrc: THREE.OneFactor, blendDst: THREE.OneFactor, blendSrcAlpha: THREE.OneFactor, blendDstAlpha: THREE.OneFactor, toneMapped: false })), s = new THREE.Scene(); m.frustumCulled = false; s.add(m); return s; };
    this.asSun = make(SUN_FRAG, { SUN: '' }); this.asSeen = make(FRAG, {});
    this.crests = surface ? new Crests(this.uniforms, surface, FRAG) : null; this.far = far;
    this.show = new Pass(SHOW, { uSum: { value: this.sum.textures[0] }, uThick: { value: this.sum.textures[1] } }, { transparent: true, depthTest: false });
  }

  // How much it matters to an eye at c: large and near first, and what is behind the eye last.
  worth(b, c) {
    const x = b.x - c.position.x, z = b.z - c.position.z, d = Math.hypot(x, z), e = c.matrixWorld.elements;
    return (b.high ** 2 / (d + 60)) * (-(x * e[8] + z * e[10]) > d * 0.2 - 80 ? 1 : 0.1);
  }
  // y: the water's height there; wide: half its length along the rock; nx, nz: the way to open water. False: not worth it.
  add({ x, z, y, nx, nz, high, wide, t }, eye) {
    if (!this.free.length) {
      if (!eye) return false; let low = this.live[0]; for (const b of this.live) if (this.worth(b, eye) * (b.ends - t) < this.worth(low, eye) * (low.ends - t)) low = b;
      if (this.worth(low, eye) * (low.ends - t) > this.worth({ x, z, high }, eye) * 6) return false;
      this.live.splice(this.live.indexOf(low), 1); this.free.push(low.layer);
    }
    const layer = this.free.pop(), span = 2.2 * (wide + high * 0.8) + 10, d = this.land.image.data, o = layer * LAND * LAND, c = span / LAND, level = this.uniforms.uTide.value;
    for (let j = 0; j < LAND; j++) for (let i = 0; i < LAND; i++) d[o + j * LAND + i] = THREE.DataUtils.toHalfFloat(Math.max(-9, this.heightAt(x + (i + 0.5 - LAND / 2) * c, z + (j + 0.5 - LAND / 2) * c) - level));
    this.land.addLayerUpdate(layer); this.land.needsUpdate = true;
    const lasts = 0.5 + 0.14 * Math.sqrt(high), l = Math.hypot(nx, nz) || 1;
    this.live.push({ x, z, high, layer, ends: t + (1.8 * wide) / 14 + lasts + 1.2 * Math.sqrt(high) + 1 + 8 * Math.min(1, 0.35 + high * 0.02), row: [x, y, z, t, nx / l, nz / l, high, wide, span, layer, Math.floor(Math.random() * 60000), lasts, 0, 0, 0, 0] });
    return true;
  }
  clear() { for (const b of this.live) this.free.push(b.layer); this.live = []; }
  update(t) { this.live = this.live.filter((b) => (b.ends > t) || (this.free.push(b.layer), false)); }

  // After the water, before what else flies: onto the canvas.
  render(renderer, camera) {
    const { crests } = this, foam = crests?.on; if (!this.live.length && !foam) return;
    // Those that are small in the picture are drawn with fewer lumps.
    const { position: c } = camera, tall = (b) => (b.high * camera.projectionMatrix.elements[5] * 0.5 * this.size.y) / Math.hypot(b.x - c.x, b.z - c.z, 1), groups = [[], [], []], draws = [];
    renderer.getDrawingBufferSize(this.size); const share = this.size.y > 1300 ? 0.5 : 1, w = Math.ceil(this.size.x * share), h = Math.ceil(this.size.y * share);
    if (this.sum.width !== w || this.sum.height !== h) this.sum.setSize(w, h); this.uniforms.uRes.value.set(w, h);
    for (const b of this.live) { const px = tall(b); groups[px > 110 ? 0 : px > 35 ? 1 : 2].push(b); }
    let first = 0; groups.forEach((g, k) => { if (g.length) draws.push([first, g.length, [1, 4, 16][k]]); for (const b of g) this.data.image.data.set(b.row, first++ * ROW * 4); }); this.data.needsUpdate = true;
    const a = renderer.getClearAlpha(), was = renderer.getClearColor(new THREE.Color()), auto = renderer.autoClear; renderer.setClearColor(0, 0); renderer.autoClear = false;
    for (const [to, scene] of [[this.sun, this.asSun], [this.sum, this.asSeen]]) { renderer.setRenderTarget(to); renderer.clear(true, false, false);
      for (const [at, count, thin] of draws) { const u = this.uniforms; u.uFirst.value = at; u.uThin.value = thin; u.uEach.value = Math.round(this.each / thin); this.geometry.instanceCount = count * u.uEach.value; renderer.render(scene, camera); } }
    if (foam) { crests.lay(this.uniforms.uNow.value, camera, h, this.far); if (crests.count) { renderer.setRenderTarget(this.sum); renderer.render(crests.scene, camera); } }
    renderer.setRenderTarget(null); renderer.setClearColor(was, a); renderer.autoClear = auto;
    this.show.render(renderer, null);
  }
}

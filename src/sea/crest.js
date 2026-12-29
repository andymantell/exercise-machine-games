// The tumbling white water on a breaking wave, for machines with the graphics to spare (surface.js lays flat foam on the rest).
// gpu.js says where a crest is breaking now (surf's z, below nought). Here a grid of lumps of foam travels in with the
// waves, and those a breaking crest reaches heap up on it, roll and sink back as it goes on: the picture is of a heavy, boiling
// ridge, not of any drop's true path. The grid is laid only where the camera looks, finer near it and coarser far off, and
// it is drawn into the bursts' own picture (burst.js), so the two mix. How high the foam stands and how it rolls are by eye, against gale photographs.
import * as THREE from 'three';
import { WINDOW_GLSL } from './surface.js';

const SIDE = 16, EACH = SIDE * SIDE * 4, MOST = 900, ROOT = 512, FINEST = 4; // lumps along a block; in a block; blocks; metres across the largest and smallest block

const VERT = /* glsl */ `
precision highp sampler2D; precision highp sampler2DArray; precision highp int;
uniform sampler2D uBlocks; uniform vec2 uRes, uGo; uniform float uNow, uTide; uniform vec3 uSunDir, uBlow; ${WINDOW_GLSL}
out vec2 vQ; out vec2 vN; out float vTau; out float vD; out float vSoft; out float vAge; flat out float vKind; flat out vec4 vLit; out float vFront;
uvec3 mixed(uvec3 v) { v = v * 1664525u + 1013904223u; v.x += v.y * v.z; v.y += v.z * v.x; v.z += v.x * v.y; v ^= v >> 16u; v.x += v.y * v.z; v.y += v.z * v.x; v.z += v.x * v.y; return v; }
float knot(ivec2 c) { return float(mixed(uvec3(uvec2(c), 5u)).x) / 4294967295.0; }
float soft(vec2 p) { vec2 i = floor(p), f = p - i; ivec2 c = ivec2(i); f *= f * (3.0 - 2.0 * f); return mix(mix(knot(c), knot(c + ivec2(1, 0)), f.x), mix(knot(c + ivec2(0, 1)), knot(c + 1), f.x), f.y); }
void main() {
  int b = gl_InstanceID / ${EACH}, i = gl_InstanceID - b * ${EACH}, j = i / 4; vec4 B = texelFetch(uBlocks, ivec2(0, b), 0), C = texelFetch(uBlocks, ivec2(1, b), 0); // where it is; its lumps' spacing, how far to the eye; its number on the travelling grid
  vec2 c = vec2(j % ${SIDE}, j / ${SIDE}); uvec2 id = uvec2(ivec2(C.xy) * ${SIDE} + ivec2(c)); vec3 r = vec3(mixed(uvec3(id, uint(i % 4) + uint(C.z) * 7u))) / 4294967295.0;
  float beat = 1.1 + 0.9 * r.y, turns = uNow / beat + r.x * 17.0, n = floor(turns), a = turns - n; vec3 s = vec3(mixed(uvec3(id, uint(n) * 4u + uint(i % 4) + 91u))) / 4294967295.0; // each lump rises, rolls over and is made again
  vec2 p = B.xy + (c + 0.15 + 0.7 * s.xy) * B.z; float lv = max(reach(p), log2(max(B.z * 0.5, 0.25) * 4.0) * 0.5);
  vec4 f = win(uSurf, p, lv); vec2 w = p - uGo * uNow; float lump = soft(w / 13.0) * 0.6 + soft(w / 5.0 + 40.0) * 0.4, boil = smoothstep(0.12, 0.62, -f.z + (lump - 0.5) * 0.5 + (r.z - 0.5) * 0.1); // here and there it breaks harder
  gl_Position = vec4(2.0, 2.0, 2.0, 1.0); vQ = position.xy; vN = s.xy; vKind = 0.0; vTau = vD = vSoft = vAge = vFront = 0.0; vLit = vec4(0.0);
  if (boil <= 0.01) return;
  vec4 d = win(uShape, p, lv); float tall = clamp(0.3 + 0.42 * max(d.y, 0.0), 0.3, 4.0) * boil * (0.35 + 1.3 * lump * lump), up = s.z * s.z, roll = sin(3.1416 * a);
  bool flung = i % 4 == 3; // some are thrown clear of the rest and torn up
  float size = max(tall * (0.16 + 0.26 * r.y * r.y), B.z * 0.42) * (0.7 + 0.5 * a), h = tall * (0.10 + 0.75 * up) * (0.35 + 0.65 * roll); vec2 go = uGo / max(length(uGo), 0.1);
  if (flung) { h = tall * (0.5 + 1.1 * up) * (0.3 + 0.9 * roll); size *= 0.4 + 0.5 * r.y; vKind = 1.0; }
  vec3 q = vec3(p.x + d.x, uTide + d.y + h, p.y + d.z); q.xz += go * (0.6 - a) * tall * 0.9 + (flung ? uBlow.xz * a * a * 0.35 : vec2(0.0));
  vec4 e = viewMatrix * vec4(q, 1.0); vD = -e.z; float pix = projectionMatrix[1][1] * uRes.y * 0.5 / max(vD, 0.3), wide = max(size, 0.9 / pix);
  float tau = (flung ? 0.35 : 1.3) * smoothstep(0.0, 0.5, boil) * smoothstep(0.0, 0.18, a) * (1.0 - smoothstep(0.6, 1.0, a)); tau *= size * size / (wide * wide) * smoothstep(0.5, 5.0, vD - size);
  float t = s.x * 6.28; e.xy += (vec2(cos(t), sin(t)) * position.x * 1.35 + vec2(-sin(t), cos(t)) * position.y * 0.85) * wide; vQ = vec2(cos(t) * position.x - sin(t) * position.y, sin(t) * position.x + cos(t) * position.y);
  vTau = tau; vAge = a * 0.6; vSoft = size; vFront = exp(clamp((B.w - vD) / (0.5 + 0.012 * B.w), -4.0, 6.0)) * exp(-B.w * 0.004);
  // Low in the heap little light comes in; the side of the wave away from the sun has less of it.
  vec3 N = normalize(vec3(-f.x, 1.0, -f.y)); float high = clamp(h / max(tall, 0.1), 0.0, 1.0);
  high = clamp(high + (r.y - 0.5) * 0.5, 0.0, 1.0); vLit = vec4((1.0 - high) * 4.5 + 3.0 * smoothstep(0.45, -0.15, dot(N, uSunDir)) + 2.0 * s.y, mix(-0.25, 1.0, high), 0.35 * (1.0 - high) * r.x, 0.0);
  gl_Position = projectionMatrix * e;
}`;

export class Crests {
  // uniforms: the bursts' own, which its fragment shader reads too; surface: for the sea's windows.
  constructor(uniforms, surface, frag) {
    this.data = new THREE.DataTexture(new Float32Array(MOST * 8), 2, MOST, THREE.RGBAFormat, THREE.FloatType); this.count = 0; this.on = false; this.go = new THREE.Vector2();
    const w = surface.uniforms, g = this.geometry = new THREE.InstancedBufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute([-1, -1, 0, 1, -1, 0, 1, 1, 0, -1, 1, 0], 3)); g.setIndex([0, 1, 2, 0, 2, 3]); g.instanceCount = 0;
    this.uniforms = { ...uniforms, uShape: w.uShape, uSurf: w.uSurf, uWin: w.uWin, uBlocks: { value: this.data }, uGo: { value: this.go } };
    const m = new THREE.Mesh(g, new THREE.ShaderMaterial({ glslVersion: THREE.GLSL3, uniforms: this.uniforms, defines: { CREST: '' }, vertexShader: VERT, fragmentShader: frag, transparent: true, depthTest: false, depthWrite: false, side: THREE.DoubleSide, blending: THREE.CustomBlending, blendSrc: THREE.OneFactor, blendDst: THREE.OneFactor, blendSrcAlpha: THREE.OneFactor, blendDstAlpha: THREE.OneFactor, toneMapped: false }));
    m.frustumCulled = false; this.scene = new THREE.Scene(); this.scene.add(m);
  }
  // The largest swell and the wind say which way the waves go; the foam falls back a little from the crest it is on.
  setSea({ swell = [], wind }) {
    const big = swell.reduce((a, b) => ((b.hs ?? 0) > (a?.hs ?? 0) ? b : a), null), from = ((big ? big.from : wind.from) * Math.PI) / 180;
    this.on = wind.speed > 7 || (big?.hs ?? 0) > 1.5; this.go.set(-Math.sin(from), Math.cos(from)).multiplyScalar(big ? Math.min(11, big.tp * 0.8) : wind.speed * 0.4);
  }
  // Which blocks of the grid the camera sees, the nearer the smaller, down to where a lump is some pixels wide.
  lay(t, camera, height, far) {
    const { x: ex, z: ez } = camera.position, P = camera.projectionMatrix.elements, m = camera.matrixWorld.elements, d = this.data.image.data, px = 2 / (P[5] * height);
    const fx = -m[8], fz = -m[10], l = Math.hypot(fx, fz), steep = l < 0.5, half = Math.atan(1 / P[0] / Math.max(0.2, l)), ox = this.go.x * t, oz = this.go.y * t; let n = 0;
    const seen = (x, z, r) => { const dx = x - ex, dz = z - ez, away = Math.hypot(dx, dz); if (away - r > far) return -1; if (away > r * 1.1 && !steep) { const off = Math.acos(Math.max(-1, Math.min(1, (dx * fx + dz * fz) / (away * l)))); if (off - Math.asin(Math.min(1, r / away)) > half) return -1; } return Math.max(1, away - r); };
    let list = []; const a = Math.floor((ex - ox - far) / ROOT), b = Math.floor((ez - oz - far) / ROOT), k = Math.ceil((2 * far) / ROOT) + 1;
    for (let j = 0; j < k; j++) for (let i = 0; i < k; i++) list.push([a + i, b + j, ROOT]);
    while (list.length && n < MOST) {
      const next = [];
      for (const [i, j, s] of list) {
        const x = (i + 0.5) * s + ox, z = (j + 0.5) * s + oz, away = seen(x, z, s * 0.75 + 4); if (away < 0) continue;
        if (s > FINEST && s / SIDE > Math.max(FINEST / SIDE, 7 * px * away, 0.006 * away)) { for (let q = 0; q < 4; q++) next.push([i * 2 + (q & 1), j * 2 + (q >> 1), s / 2]); continue; }
        if (n < MOST) d.set([x - s / 2, z - s / 2, s / SIDE, Math.hypot(x - ex, z - ez), ((i % 4096) + 4096) % 4096, ((j % 4096) + 4096) % 4096, Math.log2(s), 0], n++ * 8);
      }
      list = next;
    }
    this.count = n; this.data.needsUpdate = true; this.geometry.instanceCount = n * EACH;
  }
}

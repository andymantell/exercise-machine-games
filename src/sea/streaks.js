// The long streaks that lights lay on the water at night: windows ashore, lighthouses, buoys. The sea's own mirroring (surface.js) finds only what has a surface on screen, and a lamp is a point.
// Each light is drawn as a strip lying flat on the water, from under the eye to under the lamp, holding what waves of the sea's present roughness would send to the eye from it: the same sum as
// the sun's glitter. That gives a picture the size of the screen, and the water reads it off the slope of its own ripples, which breaks the streaks up and sets them moving.
// Approximations, stated: a light that is hidden from the eye is taken as hidden from the water in front of it too, and one that is off the screen as not hidden; and lights are far
// stronger here beside the moon than their panes are drawn, though still weaker than real ones (GAIN, by eye).
import * as THREE from 'three';
import { GLOW } from '../app/lamps.js';

const GAIN = 22, LEAST = 2e-4; // LEAST: what adds less light than this at its best is left out

const KINDS = {
  // env.lights.windows: Lamps in app/lamps.js
  windows: { head: 'in vec3 place; in vec2 way; in vec4 pane; uniform vec4 uLit;', light: `
    vec3 P = place, I = vec3(0.0); { vec2 to = cameraPosition.xz - P.xz; float face = dot(way, to / max(length(to), 1e-3));
    if (pane.z < uLit.x) I = mix(vec3(${GLOW.join(', ')}), vec3(1.0, 0.72, 0.42), fract(pane.z * 7.3) * 0.7) * pane.x * pane.y * max(0.0, face) * uLit.y; }` },
  // env.lights.marks: the lamps of scilly/marks.js; lamp: how lit it is now, its radius, its power
  marks: { head: 'in vec3 spot; in vec3 color; in vec3 lamp; uniform vec4 uLit;', light: 'vec3 P = spot, I = color * lamp.x * 2.5 * pow(lamp.z, 5.0) * uLit.z;' },
};

const VERT = ({ head, light }) => /* glsl */ `
precision highp float; ${head}
uniform sampler2D uDepth; uniform float uTide, uAllMss, uFogDensity; uniform float uPixel; out vec2 vW; flat out vec3 vP; flat out vec3 vI; flat out vec2 vA;
void main() {
  gl_Position = vec4(2.0, 2.0, 2.0, 1.0); vW = vec2(0.0); vP = vI = vec3(0.0); vA = vec2(1.0, 0.0); ${light}
  float he = max(cameraPosition.y - uTide, 0.3), hl = P.y - uTide; vec2 a = P.xz - cameraPosition.xz; float D = length(a); if (hl < 0.2 || D < 1.0 || I.r + I.g + I.b <= 0.0) return; a /= D;
  float S = 2.8 * sqrt(uAllMss), sinB = (he + hl) / length(vec2(he + hl, D)), E = ${GAIN}.0 / (D * D + 4.0);
  if (max(I.r, I.g) * E * (0.02 + 0.98 * pow(1.0 - sinB, 5.0)) / (3.14 * uAllMss * 4.0 * max(sinB, 0.12)) < ${LEAST}) return;
  vec4 c = viewMatrix * vec4(P, 1.0), q = projectionMatrix * c; vec2 uv = q.xy / q.w * 0.5 + 0.5; // hidden from here?
  if (c.z < 0.0 && uv.x > 0.0 && uv.x < 1.0 && uv.y > 0.0 && uv.y < 1.0) { float z = projectionMatrix[3][2] / (textureLod(uDepth, uv, 0.0).r * 2.0 - 1.0 + projectionMatrix[2][2]); if (-c.z > z * 1.01 + 1.5) return; }
  float t = mix(he / (2.0 * S + hl / D), D - hl / (2.0 * S + he / D), position.y * 0.5 + 0.5), wide = S * mix(he, hl, t / D) + 2.0 * uPixel * t;
  vA = a; vP = P; vI = I * ${GAIN}.0 * exp(-1.978 * uFogDensity * hl); vW = cameraPosition.xz + a * t + vec2(-a.y, a.x) * wide * position.x;
  gl_Position = projectionMatrix * viewMatrix * vec4(vW.x, uTide, vW.y, 1.0);
}`;
const FRAG = /* glsl */ `
precision highp float; uniform float uTide, uAllMss, uFogDensity; in vec2 vW; flat in vec3 vP; flat in vec3 vI; flat in vec2 vA; out vec4 o;
void main() {
  vec3 w = vec3(vW.x, uTide, vW.y), v = cameraPosition - w, l = vP - w; float dist = length(v), way = length(l); v /= dist; l /= way;
  vec3 h = normalize(v + l); vec2 s = -h.xz / max(h.y, 0.05); float along = dot(s, vA), across = dot(s, vec2(-vA.y, vA.x));
  float rough = uAllMss * mix(0.3, 1.0, smoothstep(4.0, 120.0, dist)); // near by, the water's own ripples do the rest
  float a = rough + 2.0 * pow(fwidth(along), 2.0), c = rough + 2.0 * pow(fwidth(across), 2.0); // never thinner than can be drawn
  float D = exp(-along * along / a - across * across / c) / (3.14159 * sqrt(a * c)), F = 0.02 + 0.98 * pow(1.0 - max(dot(h, v), 0.0), 5.0);
  o = vec4(vI * F * D / (4.0 * max(v.y, 0.12)) * smoothstep(0.0, 0.02, l.y) / (way * way + 4.0) * exp(-1.978 * uFogDensity * way), 1.0);
}`;

export class Streaks {
  // uniforms: the water's own (surface.js)
  constructor(env, uniforms) {
    this.env = env; this.target = new THREE.WebGLRenderTarget(4, 4, { type: THREE.HalfFloatType, depthBuffer: false });
    this.uniforms = uniforms; uniforms.uStreaks = { value: this.target.texture }; uniforms.uStreakOn = { value: 0 };
    this.scene = new THREE.Scene(); this.scene.matrixWorldAutoUpdate = false; this.pixel = { value: 0.002 }; this.kinds = {};
    const quad = new THREE.Float32BufferAttribute([-1, -1, 0, 1, -1, 0, 1, 1, 0, -1, 1, 0], 3);
    for (const [name, kind] of Object.entries(KINDS)) {
      const m = new THREE.Mesh(new THREE.InstancedBufferGeometry(), new THREE.ShaderMaterial({ glslVersion: THREE.GLSL3, vertexShader: VERT(kind), fragmentShader: FRAG, transparent: true, depthTest: false, depthWrite: false, side: THREE.DoubleSide,
        blending: THREE.CustomBlending, blendSrc: THREE.OneFactor, blendDst: THREE.OneFactor,
        uniforms: { uDepth: uniforms.uDepth, uTide: uniforms.uTide, uAllMss: uniforms.uAllMss, uFogDensity: uniforms.uFogDensity, uLit: env.uniforms.uLit, uPixel: this.pixel } }));
      m.geometry.setAttribute('position', quad); m.geometry.setIndex([0, 1, 2, 0, 2, 3]); m.frustumCulled = false; m.visible = false; this.scene.add(m); this.kinds[name] = m;
    }
  }

  // After the world is drawn and before the water, which reads the picture. width, height: the screen's
  render(renderer, camera, width, height) {
    const on = this.env.uniforms.uNight.value > 0.01; this.uniforms.uStreakOn.value = on ? 1 : 0; if (!on) return;
    for (const [name, m] of Object.entries(this.kinds)) {
      const from = this.env.lights?.[name]; m.visible = !!from; if (!from || m.from === from) continue;
      m.from = from; for (const [k, a] of Object.entries(from.attributes)) m.geometry.setAttribute(k, a); m.geometry.instanceCount = from.count;
    }
    const h = Math.min(540, height >> 1), w = Math.round((h * width) / height), t = this.target; if (t.width !== w || t.height !== h) t.setSize(w, h);
    this.pixel.value = 2 / (camera.projectionMatrix.elements[5] * h);
    const colour = renderer.getClearColor(new THREE.Color()), alpha = renderer.getClearAlpha(), sh = renderer.shadowMap.autoUpdate, mask = camera.layers.mask;
    renderer.shadowMap.autoUpdate = false; renderer.setClearColor(0, 0); camera.layers.set(0); renderer.setRenderTarget(t); renderer.clear(true, false, false); renderer.render(this.scene, camera);
    renderer.setRenderTarget(null); renderer.setClearColor(colour, alpha); camera.layers.mask = mask; renderer.shadowMap.autoUpdate = sh;
  }
}

// In the water's shader: what the lights ashore lay on it here, off a slope of its own. V: towards the eye
export const STREAKS_GLSL = /* glsl */ `
uniform sampler2D uStreaks; uniform float uStreakOn;
vec3 streaks(vec3 V, vec2 slope, vec2 uv) {
  vec3 r = reflect(-V, normalize(vec3(-slope.x, 1.0, -slope.y))); r.y = -max(abs(r.y), 0.002); // where on flat water the same ray would have gone up from
  vec3 p = (uView * vec4(r, 0.0)).xyz; if (p.z > -0.05) return vec3(0.0);
  vec2 q = vec2(uProj[0][0] * p.x + uProj[2][0] * p.z, uProj[1][1] * p.y + uProj[2][1] * p.z) / -p.z * 0.5 + 0.5; q = clamp(q, vec2(0.002), vec2(0.998));
  vec3 c = textureLod(uStreaks, q, 0.0).rgb; return c / (1.0 + max(c.r, c.g) * 0.9);
}`;

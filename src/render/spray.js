// Spray and foam as GPU particles: thrown up where the solver says the water is white, flying ballistically,
// then riding the surface as flecks of foam carried by the solved flow until they fade. They give the white
// water body: the solver's surface is one sheet, the particles are what flies off it.
//
// State lives in two float textures (position + life, velocity + kind), updated by one fragment pass with two
// outputs; the particles are drawn as soft point sprites read straight from those textures.
// Stated: particles do not push the water or the raft; they are look only.
import * as THREE from 'three';
import { DX } from '../river/sim.js';

const UPDATE = /* glsl */ `
precision highp float;
precision highp int;
precision highp sampler2D;
uniform sampler2D uPos;    // xyz world, w life (s left; <= 0 dead)
uniform sampler2D uVel;    // xyz velocity, w kind (0 spray in the air, 1 foam on the surface)
uniform sampler2D uState;  // the solver: (w, hu, hv, B)
uniform sampler2D uAux;    // the solver: (air, foam, churn, roller)
uniform vec2 uCorner;
uniform int uN;
uniform float uDt;
uniform float uTime;
uniform float uRate;       // spawn chances a second for a dead particle, scaled by the water's whiteness
layout(location = 0) out vec4 oPos;
layout(location = 1) out vec4 oVel;
const float DX = ${DX.toFixed(6)};

float hash(vec2 p) { p = fract(p * vec2(443.897, 441.423)); p += dot(p, p.yx + 19.19); return fract((p.x + p.y) * p.x); }
vec4 st(ivec2 c) { return texelFetch(uState, clamp(c, ivec2(0), ivec2(uN - 1)), 0); }
vec4 ax(ivec2 c) { return texelFetch(uAux, clamp(c, ivec2(0), ivec2(uN - 1)), 0); }
ivec2 cellOf(vec2 xz) { return ivec2(floor((xz - uCorner) / DX)); }
bool inside(ivec2 c) { return c.x >= 1 && c.y >= 1 && c.x < uN - 1 && c.y < uN - 1; }

void main() {
  ivec2 id = ivec2(gl_FragCoord.xy);
  vec4 p = texelFetch(uPos, id, 0);
  vec4 v = texelFetch(uVel, id, 0);
  vec2 seed = vec2(id) + fract(uTime * vec2(0.6180339, 0.4142136)) * 997.;

  if (p.w <= 0.) {
    // Dead: try to be born at a random cell, with a chance set by how white the water is there.
    ivec2 c = ivec2(hash(seed) * float(uN), hash(seed + 3.1) * float(uN));
    vec4 s = st(c), a = ax(c);
    float h = s.x - s.w;
    float white = smoothstep(0.04, 0.3, a.x) + a.z * 0.35 + smoothstep(0.5, 2.5, a.w) * 0.6;
    if (!inside(c) || h < 0.1 || hash(seed + 7.7) > white * uRate * uDt) { oPos = vec4(0., -1e4, 0., 0.); oVel = vec4(0.); return; }
    vec2 vel = s.yz / h;
    vec2 jitter = vec2(hash(seed + 1.3), hash(seed + 2.9)) - 0.5;
    vec3 pos = vec3(uCorner.x + (float(c.x) + 0.5 + jitter.x) * DX, s.x + 0.05, uCorner.y + (float(c.y) + 0.5 + jitter.y) * DX);
    // Spray where the water is torn (high churn, a roller, fast water): thrown up and along; else foam flecks.
    float tear = clamp(a.z * 1.2 + smoothstep(1., 3., a.w) * 0.5, 0., 1.);
    bool spray = hash(seed + 5.5) < tear * 0.75;
    float up = spray ? (1.0 + 3.5 * hash(seed + 4.4)) * (0.4 + tear) : 0.;
    vec2 kick = (vec2(hash(seed + 8.1), hash(seed + 9.3)) - 0.5) * (spray ? 2.5 : 0.3);
    // Rollers throw water back upstream over the pile.
    vec2 back = length(vel) > 0.1 ? -normalize(vel) * a.w * 0.6 : vec2(0.);
    oPos = vec4(pos, spray ? 1.2 + hash(seed + 6.6) * 1.5 : 1.5 + hash(seed + 6.6) * 3.);
    oVel = vec4(vel.x * 0.8 + kick.x + back.x, up, vel.y * 0.8 + kick.y + back.y, spray ? 0. : 1.);
    return;
  }

  ivec2 c = cellOf(p.xz);
  if (!inside(c)) { oPos = vec4(0., -1e4, 0., 0.); oVel = vec4(0.); return; }
  vec4 s = st(c);
  float h = s.x - s.w;
  vec2 wv = h > 0.03 ? s.yz / h : vec2(0.);
  float life = p.w - uDt;
  if (v.w < 0.5) {
    // In the air: gravity and a little air drag toward the water's own motion.
    v.y -= 9.81 * uDt;
    v.xz += (wv - v.xz) * min(1., uDt * 0.8);
    p.xyz += v.xyz * uDt;
    if (p.y < s.x && v.y < 0.) {
      // Landed: becomes a fleck of foam, or vanishes on dry rock.
      if (h < 0.03) life = 0.;
      p.y = s.x; v = vec4(wv, 0., 1.); life = min(life + 1.5, 3.);
    }
  } else {
    // On the surface: carried by the solved flow.
    v.xz = wv;
    p.xz += wv * uDt;
    p.y = s.x + 0.02;
    if (h < 0.03) life = 0.;
  }
  oPos = vec4(p.xyz, life);
  oVel = v;
}
`;

export class Spray {
  constructor(renderer, sim, { size = 256, rate = 30 } = {}) {
    this.renderer = renderer;
    this.sim = sim;
    this.size = size;
    const mk = () => {
      const rt = new THREE.WebGLRenderTarget(size, size, {
        count: 2, type: THREE.FloatType, format: THREE.RGBAFormat, minFilter: THREE.NearestFilter,
        magFilter: THREE.NearestFilter, depthBuffer: false, generateMipmaps: false,
      });
      return rt;
    };
    this.rt = [mk(), mk()];
    // Start all dead.
    const init = new THREE.DataTexture(new Float32Array(size * size * 4), size, size, THREE.RGBAFormat, THREE.FloatType);
    init.needsUpdate = true;
    this.update = new THREE.RawShaderMaterial({
      glslVersion: THREE.GLSL3,
      vertexShader: 'in vec3 position; void main() { gl_Position = vec4(position.xy, 0., 1.); }',
      fragmentShader: UPDATE,
      uniforms: {
        uPos: { value: init }, uVel: { value: init }, uState: { value: null }, uAux: { value: null },
        uCorner: { value: new THREE.Vector2() }, uN: { value: sim.n }, uDt: { value: 0 }, uTime: { value: 0 },
        uRate: { value: rate },
      },
      depthTest: false, depthWrite: false,
    });
    this.scene = new THREE.Scene();
    const g = new THREE.BufferGeometry();
    g.setAttribute('position', new THREE.BufferAttribute(new Float32Array([-1, -1, 0, 3, -1, 0, -1, 3, 0]), 3));
    const quad = new THREE.Mesh(g, this.update);
    quad.frustumCulled = false;
    this.scene.add(quad);
    this.camera = new THREE.Camera();

    // Drawing: one point a particle, positions from the texture.
    const geo = new THREE.BufferGeometry();
    const idx = new Float32Array(size * size * 3);
    for (let i = 0; i < size * size; i++) { idx[i * 3] = i % size; idx[i * 3 + 1] = Math.floor(i / size); }
    geo.setAttribute('position', new THREE.BufferAttribute(idx, 3));
    this.material = new THREE.ShaderMaterial({
      glslVersion: THREE.GLSL3,
      transparent: true, depthWrite: false,
      uniforms: {
        uPos: { value: null }, uVel: { value: null }, uScale: { value: 300 },
        uSunDir: { value: new THREE.Vector3(0, 1, 0) }, uSunColor: { value: new THREE.Color(1, 1, 1) },
        uFogColor: { value: new THREE.Color() }, uFogDensity: { value: 0 },
      },
      vertexShader: /* glsl */ `
        precision highp sampler2D;
        uniform sampler2D uPos; uniform sampler2D uVel; uniform float uScale;
        out float vAlpha; out float vKind; out float vDist;
        void main() {
          vec4 p = texelFetch(uPos, ivec2(position.xy), 0);
          vec4 v = texelFetch(uVel, ivec2(position.xy), 0);
          vKind = v.w;
          if (p.w <= 0.) { gl_Position = vec4(2., 2., 2., 1.); gl_PointSize = 0.; vAlpha = 0.; return; }
          vec4 mv = viewMatrix * vec4(p.xyz, 1.);
          gl_Position = projectionMatrix * mv;
          vDist = -mv.z;
          float size = v.w < 0.5 ? 0.1 + 0.14 * fract(position.x * 0.37) : 0.06 + 0.06 * fract(position.y * 0.53);
          gl_PointSize = clamp(size * uScale / max(0.5, -mv.z), 1.5, 28.);
          vAlpha = clamp(p.w * 1.5, 0., 1.) * (v.w < 0.5 ? 0.8 : 0.5);
        }`,
      fragmentShader: /* glsl */ `
        precision highp float;
        uniform vec3 uSunDir; uniform vec3 uSunColor; uniform vec3 uFogColor; uniform float uFogDensity;
        in float vAlpha; in float vKind; in float vDist;
        out vec4 outColor;
        void main() {
          vec2 q = gl_PointCoord * 2. - 1.;
          float r2 = dot(q, q);
          if (r2 > 1.) discard;
          // A little sphere of water: lit from the sun's side, soft at its edge.
          vec3 n = vec3(q.x, -q.y, sqrt(1. - r2));
          float light = 0.55 + 0.45 * max(dot(n, normalize(vec3(uSunDir.x, uSunDir.y, 0.4))), 0.);
          vec3 col = vec3(0.92, 0.96, 0.97) * light * (uSunColor * 0.45 + 0.6);
          float a = vAlpha * exp(-r2 * 1.8) * (vKind < 0.5 ? 1. : 0.8); // soft: droplets and mist, not marbles
          float fog = 1. - exp(-pow(uFogDensity * vDist, 2.));
          outColor = vec4(mix(col, uFogColor, fog), a);
        }`,
    });
    this.points = new THREE.Points(geo, this.material);
    this.points.frustumCulled = false;
    this.points.renderOrder = 3;
    this.time = 0;
  }

  step(dt) {
    if (dt <= 0) return;
    this.time += dt;
    const u = this.update.uniforms, sim = this.sim;
    const src = this.rt[0], dst = this.rt[1];
    if (this.started) { u.uPos.value = src.textures[0]; u.uVel.value = src.textures[1]; }
    this.started = true;
    u.uState.value = sim.state[0].texture;
    u.uAux.value = sim.aux[0].texture;
    u.uCorner.value.set(sim.cornerX, sim.cornerZ);
    u.uDt.value = dt;
    u.uTime.value = this.time;
    const r = this.renderer, prev = r.getRenderTarget();
    r.setRenderTarget(dst);
    r.render(this.scene, this.camera);
    r.setRenderTarget(prev);
    this.rt = [dst, src];
    this.material.uniforms.uPos.value = dst.textures[0];
    this.material.uniforms.uVel.value = dst.textures[1];
  }
}

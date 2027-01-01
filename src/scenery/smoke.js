// Smoke from the chimneys: which are smoking on a day and at an hour, and the plume of each, a ribbon that leans and thins with the one wind (src/app/wind.js) and breaks up as it goes.
// Nobody has counted them: how many fires are lit (LIT, HOURS) is judged, and which houses have one is by chance, always the same ones on the same day. The tops of the chimneys are where the
// houses are drawn with pots (tools/scenery/flues.mjs).
//
// createSmoke(ctx) gives { update(camera, dt, sea) }. It goes among what the sea draws after the water (sea.over), as it is seen through. No day, as on the photo map: no smoke.
import * as THREE from 'three';
import { WIND, windUniforms } from '../app/wind.js';
import { lumps } from '../sea/spray.js';
import FLUES from './made/flues.gen.js';

export const WIDE = 6; // numbers a chimney in flues.gen.js: x, y, z, from, to, house
const MANY = 56, STEPS = 16, FAR = 1100, LOOK = 1; // plumes drawn at most; lengths of ribbon to each; m; s between looks for the nearest
const LIT = [0.5, 0.48, 0.4, 0.27, 0.14, 0.06, 0.03, 0.03, 0.07, 0.2, 0.36, 0.48]; // the share of chimneys that smoke on an evening of each month
const HOURS = [[0, 0.3], [5, 0.15], [7, 0.55], [9, 0.7], [12, 0.45], [15, 0.5], [18, 1], [21, 1], [24, 0.3]]; // and what share of those do at each hour

const chance = (n) => { const s = Math.sin(n * 12.9898 + 4.1) * 43758.5453; return s - Math.floor(s); };
// The share of chimneys smoking on a day and at a time: 'YYYY-MM-DD', 'HH:MM'.
export function share(date, time) {
  const month = +date.slice(5, 7) - 1 + (+date.slice(8, 10) - 15) / 30.5, i = Math.floor(month), t = month - i, [h, m] = time.split(':').map(Number), at = h + m / 60, k = HOURS.findIndex(([q]) => q > at), [a, p] = HOURS[k - 1], [b, q] = HOURS[k];
  return (LIT[(i + 12) % 12] * (1 - t) + LIT[(i + 13) % 12] * t) * (p + ((q - p) * (at - a)) / (b - a));
}
// The chimneys that smoke: [x, y, z, how thick, 0 to 1].
export function smoking(date, time, year = 9999) {
  const much = share(date, time), day = Math.round(Date.parse(`${date}T00:00Z`) / 864e5), out = [];
  for (let i = 0; i < FLUES.length; i += WIDE) { const [x, y, z, from, to, id] = FLUES.slice(i, i + WIDE); if ((from && year < from) || (to && year >= to)) continue; const k = chance((id % 9973) * 1.37 + i * 0.61 + (day % 4001) * 7.77); if (k < much) out.push([x, y, z, 0.45 + 0.55 * chance(i + day % 977)]); }
  return out;
}

const VERT = /* glsl */ `in vec4 flue; in vec2 which; uniform vec2 uRes; uniform float uGone;
out vec2 vQ; out float vS; out float vA; out float vD; out float vSeed; out float vW;
${WIND}
vec3 along(float s, float reach, float go) { // where the smoke is after s metres of wind
  float i = which.y * 40.0, w = 0.12 * s + 0.06 * min(s, 2.0);
  float side = w * (sin((s - uGone) * 0.42 + i) * 0.6 + sin((s - uGone) * 1.1 + i * 1.7) * 0.35), high = 11.0 / (1.0 + 0.3 * go) * (1.0 - exp(-s / (2.5 + 1.3 * go))) + 0.06 * s;
  high += w * 0.5 * sin((s - uGone) * 0.61 + i * 2.3);
  return flue.xyz + vec3(uWind.x * s - uWind.y * side, high, uWind.y * s + uWind.x * side);
}
void main() {
  float go = max(uWind.z * 0.6, 0.4), reach = clamp(5.0 + go * 6.0, 8.0, 42.0), t = position.y * position.y * 0.6 + position.y * 0.4, s = t * reach, e = 0.15 + s * 0.03; // closer together where it leaves the pot
  vec3 p = along(s, reach, go), q = along(s + e, reach, go), o = along(max(0.0, s - e), reach, go);
  vec4 v = viewMatrix * vec4(p, 1.0); vec3 to = mat3(viewMatrix) * (q - o); vec2 way = to.xy - v.xy / min(v.z, -0.1) * to.z; float l = length(way); way = l > 1e-4 ? way / l : vec2(1.0, 0.0);
  float blow = gust(p.xz), pix = projectionMatrix[1][1] * uRes.y * 0.5 / max(-v.z, 0.3), wide = (0.17 + 0.24 * pow(s, 0.75)) * (0.85 + 0.25 * blow), wider = max(wide, 0.8 / pix);
  v.xy += vec2(way.y, -way.x) * position.x * wider;
  vQ = vec2(position.x, t); vS = (s - uGone) ; vW = wide; vSeed = which.y; vD = -v.z;
  vA = flue.w * which.x * (wide / wider) * (1.0 - smoothstep(0.3, 1.0, t)) / (1.0 + 0.6 * t + 0.03 * uWind.z * blow) * smoothstep(0.5, 3.0, vD);
  gl_Position = projectionMatrix * v; }`;
const FRAG = /* glsl */ `precision highp float; in vec2 vQ; in float vS; in float vA; in float vD; in float vSeed; in float vW; out vec4 o;
uniform vec3 uSunDir, uSunColor, uSkyE, uFogColor; uniform float uFogDensity; uniform vec2 uRes; uniform sampler2D uLumps; uniform sampler2D uDepth; uniform mat4 projectionMatrix;
void main() {
  vec2 a = vec2(vS * 0.10, vQ.x * (0.05 + vW * 0.09)) + vSeed * vec2(3.1, 1.7);
  float n = texture(uLumps, a).r * 0.6 + texture(uLumps, a * 2.3 + 0.37).g * 0.4, r = abs(vQ.x), body = 1.0 - r * r;
  float thick = body + (n - 0.5) * (2.2 + 1.6 * vQ.y), c = vA * smoothstep(0.1 + 0.25 * vQ.y, 1.0 + 0.3 * vQ.y, thick) * smoothstep(0.0, 0.65, 1.0 - r);
  float solid = projectionMatrix[3][2] / (texelFetch(uDepth, ivec2(gl_FragCoord.xy), 0).r * 2.0 - 1.0 + projectionMatrix[2][2]); c *= smoothstep(0.0, 0.6, solid - vD); // it sinks softly into a roof behind it
  c *= 0.9; if (c < 0.004) discard;
  vec3 V = normalize(vec3((gl_FragCoord.xy / uRes * 2.0 - 1.0) / vec2(projectionMatrix[0][0], projectionMatrix[1][1]), -1.0)), S = (viewMatrix * vec4(uSunDir, 0.0)).xyz; float through = pow(max(dot(V, S), 0.0), 4.0) * 0.7;
  vec3 k = vec3(0.72, 0.75, 0.80) * 0.31831 * (uSunColor * (0.5 + 0.15 * n + through) * smoothstep(-0.05, 0.1, uSunDir.y) + uSkyE); float f = vD * uFogDensity;
  o = vec4(mix(uFogColor, k, exp(-1.978 * f)), c);
#ifdef TONE_MAPPING
  o.rgb = toneMapping(o.rgb);
#endif
  o = linearToOutputTexel(o); }`;

export function createSmoke(ctx) {
  let mesh = null, wait = 0, when = '', fires = [], gone = 0; const at = new THREE.Vector3(Infinity);
  const make = (sea) => {
    const g = new THREE.InstancedBufferGeometry(), P = [], I = []; for (let i = 0; i <= STEPS; i++) { P.push(-1, i / STEPS, 0, 1, i / STEPS, 0); if (i) I.push(i * 2 - 2, i * 2 - 1, i * 2 + 1, i * 2 - 2, i * 2 + 1, i * 2); }
    g.setAttribute('position', new THREE.Float32BufferAttribute(P, 3)); g.setIndex(I); g.setAttribute('flue', new THREE.InstancedBufferAttribute(new Float32Array(MANY * 4), 4)); g.setAttribute('which', new THREE.InstancedBufferAttribute(new Float32Array(MANY * 2), 2)); g.instanceCount = 0;
    const u = sea.surface.uniforms, uniforms = { ...ctx.env.uniforms, ...windUniforms(ctx.env), uSkyE: u.uSkyE, uRes: u.uRes, uDepth: u.uDepth, uLumps: { value: lumps() }, uGone: { value: 0 } };
    mesh = new THREE.Mesh(g, new THREE.ShaderMaterial({ glslVersion: THREE.GLSL3, transparent: true, depthWrite: false, side: THREE.DoubleSide, uniforms, vertexShader: VERT, fragmentShader: FRAG })); mesh.name = 'smoke'; mesh.frustumCulled = false; mesh.visible = false; sea.over.add(mesh);
  };
  return { get fires() { return fires; }, update(camera, dt, sea) {
    const now = sea?.conditions, key = now?.date ? `${now.date} ${now.time} ${ctx.year}` : ''; if (key !== when) { when = key; fires = key ? smoking(now.date, now.time ?? '12:00', ctx.year ?? 9999) : []; wait = 0; }
    if (!fires.length) { if (mesh) mesh.visible = false; return; }
    if (!mesh) make(sea);
    gone = (gone + Math.max(ctx.env.wind.speed * 0.6, 0.4) * dt) % 1e5; mesh.material.uniforms.uGone.value = gone; wait -= dt;
    if (wait > 0 && at.distanceTo(camera.position) < 25) return; wait = LOOK; at.copy(camera.position);
    const far = fires.map((f) => [Math.hypot(f[0] - at.x, f[1] - at.y, f[2] - at.z), f]).filter(([d]) => d < FAR).sort((a, b) => a[0] - b[0]), edge = far[MANY]?.[0] ?? FAR, g = mesh.geometry, { flue, which } = g.attributes, n = Math.min(MANY, far.length);
    for (let i = 0; i < n; i++) { const [d, f] = far[n - 1 - i]; flue.array.set(f, i * 4); which.array[i * 2] = Math.min(1, (edge - d) / (edge * 0.2)); which.array[i * 2 + 1] = chance(f[0] * 1.3 + f[2] * 0.7); } // the farthest first, as one is seen through another
    flue.needsUpdate = which.needsUpdate = true; g.instanceCount = n; mesh.visible = n > 0;
  } };
}

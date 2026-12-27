// A plain ground colour by height and slope, standing in until the scenery's material covers it: sand, bare granite
// (weed below half tide), and turf above the spray.
import * as THREE from 'three';

export function plainGround() {
  const m = new THREE.MeshLambertMaterial({ color: 0xffffff });
  m.onBeforeCompile = (s) => {
    s.vertexShader = s.vertexShader.replace('#include <common>', '#include <common>\nvarying vec3 vW; varying vec3 vN;')
      .replace('#include <begin_vertex>', '#include <begin_vertex>\nvW = (modelMatrix * vec4(position, 1.0)).xyz; vN = normal;');
    s.fragmentShader = s.fragmentShader.replace('#include <common>', `#include <common>
varying vec3 vW; varying vec3 vN;
float h2(vec2 p) { return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }
float vn(vec2 p) { vec2 i = floor(p), f = fract(p); f = f * f * (3.0 - 2.0 * f);
  return mix(mix(h2(i), h2(i + vec2(1, 0)), f.x), mix(h2(i + vec2(0, 1)), h2(i + vec2(1, 1)), f.x), f.y); }`)
      .replace('#include <color_fragment>', `#include <color_fragment>
{ float steep = 1.0 - normalize(vN).y, n = vn(vW.xz * 0.05) * 0.6 + vn(vW.xz * 0.31) * 0.4, y = vW.y + (n - 0.5) * 1.6;
  vec3 sand = vec3(0.74, 0.68, 0.54), rock = mix(vec3(0.36, 0.33, 0.29), vec3(0.5, 0.47, 0.42), n);
  vec3 weed = vec3(0.13, 0.11, 0.05), turf = mix(vec3(0.17, 0.22, 0.08), vec3(0.27, 0.25, 0.12), n);
  float bare = smoothstep(0.012, 0.05, steep + (n - 0.5) * 0.015);
  vec3 shore = mix(sand, mix(weed, rock, smoothstep(-0.5, 1.4, y)), bare);
  float green = smoothstep(3.0, 4.6, y) * (1.0 - smoothstep(0.16, 0.34, steep));
  diffuseColor.rgb = mix(shore, turf, green); }`);
  };
  return m;
}

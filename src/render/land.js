// The sky. (The valley, the land and its trees, is made a stretch at a time: river/valley.js and render/valley.js.)
import * as THREE from 'three';

export function makeSky(env) {
  const geo = new THREE.SphereGeometry(4000, 32, 16);
  const mat = new THREE.ShaderMaterial({
    side: THREE.BackSide, depthWrite: false,
    uniforms: env.uniforms,
    vertexShader: `varying vec3 vDir; void main() { vDir = normalize(position); vec4 p = projectionMatrix * modelViewMatrix * vec4(position, 1.); gl_Position = p.xyww; }`,
    fragmentShader: `
      uniform vec3 uSunDir; uniform vec3 uSunColor; uniform vec3 uSkyTop; uniform vec3 uSkyHorizon; uniform vec3 uFogColor;
      varying vec3 vDir;
      void main() {
        vec3 d = normalize(vDir);
        float t = clamp(d.y, 0., 1.);
        vec3 c = mix(uSkyHorizon, uSkyTop, pow(t, 0.6));
        float sun = max(dot(d, uSunDir), 0.);
        c += uSunColor * (pow(sun, 1500.) * 30. + pow(sun, 8.) * 0.2);
        c = mix(uFogColor, c, smoothstep(-0.05, 0.08, d.y));
        gl_FragColor = vec4(c, 1.);
      }`,
  });
  const m = new THREE.Mesh(geo, mat);
  m.frustumCulled = false;
  m.renderOrder = -1;
  return m;
}

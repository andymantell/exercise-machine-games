// The headland's surface in three.js's node language: granite, the shore's bands of weed and lichen, and turf on the flats.
// One material for the land and the boulders. The bands are the game's own (src/scenery/ground.js), the grain is new.
import * as THREE from 'three/webgpu';
import { Fn, abs, bumpMap, cameraPosition, float, floor, fract, max, mix, mx_fractal_noise_float, mx_noise_float, normalWorldGeometry, positionWorld, smoothstep, texture, vec2, vec3 } from 'three/tsl';

export function stoneMaterial(colour, turf) {
  const m = new THREE.MeshStandardNodeMaterial({ roughness: 0.92, metalness: 0 });
  const p = positionWorld, y = p.y, far = p.distance(cameraPosition);
  const near = smoothstep(90, 15, far), broad = mx_fractal_noise_float(p.mul(0.11), 3), mid = mx_fractal_noise_float(p.mul(0.7), 3), grain = mx_noise_float(p.mul(9)), flat = smoothstep(0.62, 0.86, normalWorldGeometry.y.add(mid.mul(0.12)));
  m.colorNode = Fn(() => {
    const crystal = fract(floor(p.mul(70)).dot(vec3(12.9898, 78.233, 37.719)).sin().mul(43758.5)).sub(0.5).mul(near); // feldspar and mica, a centimetre or so
    const c = mix(vec3(0.27, 0.245, 0.21), vec3(0.43, 0.41, 0.375), mid.mul(0.6).add(0.5)).mul(broad.mul(0.25).add(1)).mul(grain.mul(near).mul(0.12).add(1)).add(crystal.mul(0.05)).toVar();
    const spot = smoothstep(0.1, 0.34, mx_fractal_noise_float(p.mul(5).add(31), 4)).mul(smoothstep(-0.1, 0.3, broad)), yy = y.add(broad.mul(1.2));
    c.assign(mix(c, vec3(0.055, 0.052, 0.048), smoothstep(2.1, 2.9, yy).mul(smoothstep(5, 3.4, yy)).mul(0.6))); // black lichen, in the splash
    c.assign(mix(c, vec3(0.40, 0.26, 0.10), spot.mul(smoothstep(3.4, 4.6, yy)).mul(smoothstep(14, 8, yy)).mul(0.5))); // orange above it
    c.assign(mix(c, vec3(0.36, 0.38, 0.32), smoothstep(0.02, 0.35, mx_fractal_noise_float(p.mul(3.1).add(7), 3)).mul(smoothstep(6, 11, yy)).mul(0.45))); // grey-green on top
    c.assign(mix(c, c.mul(vec3(0.62, 0.55, 0.46)), smoothstep(2.8, 1.4, yy))); // barnacles and damp
    c.assign(mix(c, vec3(0.05, 0.044, 0.018), smoothstep(0.9, -0.2, yy).mul(0.92))); // weed
    if (turf) {
      const g = texture(colour, p.xz.sub(vec2(-7936, -8448)).div(13824)).rgb, green = flat.mul(smoothstep(6, 9, yy.add(mid.mul(2))));
      c.assign(mix(c, g.mul(grain.mul(0.35).add(0.95)).mul(mid.mul(0.4).add(1)), green));
    }
    return c;
  })();
  m.bumpMap = null;
  const height = max(mx_fractal_noise_float(p.mul(3.3), 4).mul(0.05), float(-0.02)).add(abs(mx_noise_float(p.mul(1.1).add(5))).oneMinus().pow(14).mul(-0.05)).mul(smoothstep(160, 40, far));
  m.normalNode = bumpMap(height, float(1));
  return m;
}

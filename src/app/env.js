// The light and air everything shares. Shaders take these uniform objects as they are (do not copy the values), so
// one change to the sun or the haze reaches the sea, the land and the boats together.
import * as THREE from 'three';
import './air.js';
import './lamps.js';
import { makeShade } from './shade.js';
import { Wind } from './wind.js';

export function makeEnv(scene) {
  const uniforms = {
    uTime: { value: 0 }, // s
    uSunDir: { value: new THREE.Vector3(-0.35, 0.62, 0.7).normalize() }, // towards the sun
    uSunColor: { value: new THREE.Color(1.0, 0.94, 0.84) },
    uSkyTop: { value: new THREE.Color(0.16, 0.36, 0.7) },
    uSkyHorizon: { value: new THREE.Color(0.66, 0.79, 0.9) },
    uFogColor: { value: new THREE.Color(0.66, 0.78, 0.88) },
    uFogDensity: { value: 0.00009 }, // FogExp2's density: about 9 km of clear air
    uNight: { value: 0 }, // 0 by day to 1 by night, as lamps are lit: by the sun's height alone, whichever of sun and moon uSunDir points to
    uDark: { value: 0 }, // 0 to 1 as the eye loses its colours, later than lamps are lit
    uLit: { value: new THREE.Vector4() }, // lit windows: x the share of them, y how bright, z night (app/lamps.js)
    uTide: { value: 0 }, // m above mean sea level; the sea sets this and the next two
    uSurge: { value: null }, uSurgeAt: { value: [new THREE.Vector4(), new THREE.Vector4()] }, // how high the water stands on the rocks (src/sea/wash.js)
  };
  scene.fog = new THREE.FogExp2(0, uniforms.uFogDensity.value);
  scene.fog.color = uniforms.uFogColor.value;
  const fog = scene.fog; // its density is a number of its own: whoever changes uFogDensity sets it too, or the land keeps the old haze (src/sea/sky.js)
  const around = new THREE.LightProbe(); // what falls from the sky and comes back off the ground, by direction: the sea's sky works it out (src/sea/sky.js)
  around.sh.coefficients[0].set(1.1, 1.2, 1.3);
  const sun = new THREE.DirectionalLight(0xfff0dd, 2.8);
  sun.castShadow = true;
  sun.shadow.mapSize.set(2048, 2048);
  Object.assign(sun.shadow.camera, { left: -14, right: 14, top: 14, bottom: -14, near: 1, far: 160 });
  sun.shadow.bias = -0.0006; sun.shadow.normalBias = 0.02;
  scene.add(around, sun, sun.target);
  const lx = new THREE.Vector3(), ly = new THREE.Vector3(), up = new THREE.Vector3(0, 1, 0), t = new THREE.Vector3();
  const env = {
    uniforms, around, sun, fog,
    // Keep the shadow box round the player's boat, moved in whole shadow texels so shadows do not shimmer.
    // half: how far it reaches each way, m, for something bigger than a boat.
    follow(p, half = 14) {
      const c0 = sun.shadow.camera; if (c0.right !== half) { Object.assign(c0, { left: -half, right: half, top: half, bottom: -half }); c0.updateProjectionMatrix(); }
      const dir = uniforms.uSunDir.value, texel = (half * 2) / 2048;
      lx.crossVectors(up, dir).normalize(); ly.crossVectors(dir, lx).normalize();
      const a = Math.round(p.dot(lx) / texel) * texel, b = Math.round(p.dot(ly) / texel) * texel, c = p.dot(dir);
      t.set(0, 0, 0).addScaledVector(lx, a).addScaledVector(ly, b).addScaledVector(dir, c);
      sun.position.copy(t).addScaledVector(dir, 80);
      sun.target.position.copy(t);
    },
  };
  env.wind = new Wind(uniforms); // uWind, uBlown and uGusts, and the same for code (wind.js)
  env.shade = makeShade(scene, env);
  return env;
}

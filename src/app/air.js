// The haze between the eye and things, for everything three.js draws with its own shaders. What is seen through d metres of air keeps exp(-3.912 d / visibility)
// of its light (Koschmieder), so islands pale one behind the other; and the air is not one colour: it glows towards the sun, as the sky there does.
// The sea does the same for itself (sea/surface.js), and the photo button in its finish (photo/trace.js).
import * as THREE from 'three';

export const THIN = 1.978; // our density is 1.978 / visibility: times this, 2 % is left at the visibility
const K = 0.76; // how far haze throws light forward
// 1 looking at the sun, falling away from it.
export const glow = (mu) => ((1 - K) ** 2 / (1 + K * K - 2 * K * mu)) ** 1.5;
export const air = { glow: new Float32Array(3), sun: new Float32Array([0, 1, 0]) }; // shared by every material: plain arrays are not copied with the uniforms

const swap = (chunk, from, to) => { const c = THREE.ShaderChunk[chunk]; if (!c.includes(from)) throw new Error(`three.js has changed a shader: see src/app/air.js (${chunk})`); THREE.ShaderChunk[chunk] = c.replace(from, to); };
swap('fog_pars_vertex', 'varying float vFogDepth;', 'varying float vFogDepth; varying vec3 vAirWay;');
swap('fog_vertex', 'vFogDepth = - mvPosition.z;', 'vFogDepth = - mvPosition.z; vAirWay = ( vec4( mvPosition.xyz, 0.0 ) * viewMatrix ).xyz;');
swap('fog_pars_fragment', 'varying float vFogDepth;', 'varying float vFogDepth; varying vec3 vAirWay; uniform vec3 uAirGlow; uniform vec3 uAirSun;');
swap('fog_fragment', 'float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );', `float airFar = length( vAirWay ), fogFactor = 1.0 - exp( - ${THIN} * fogDensity * airFar );`);
swap('fog_fragment', 'fogColor, fogFactor', `max( vec3( 0.0 ), fogColor + uAirGlow * pow( ${((1 - K) ** 2).toFixed(4)} / ( ${(1 + K * K).toFixed(4)} - ${(2 * K).toFixed(2)} * dot( vAirWay / airFar, uAirSun ) ), 1.5 ) ), fogFactor`);
for (const k of ['basic', 'lambert', 'phong', 'standard', 'physical', 'toon', 'points', 'sprite', 'dashed']) if (THREE.ShaderLib[k]) Object.assign(THREE.ShaderLib[k].uniforms, { uAirGlow: { value: air.glow }, uAirSun: { value: air.sun } });

// At the very edge of a triangle, far off above all, what is carried across it can run past its ends, and a shiny surface then makes no number, an endless one or one
// below nothing. The sea keeps blurred copies of the picture for its reflections (sea/index.js), where one such pixel grows to a black block. So none leaves a material.
// By its bits: a compiler may take a plain comparison with no number away.
const MOST = 1000; // brighter than any glint; the picture itself holds 65,504
swap('opaque_fragment', 'gl_FragColor =', `if ( any( equal( floatBitsToUint( outgoingLight ) & uvec3( 0x7f800000u ), uvec3( 0x7f800000u ) ) ) ) outgoingLight = clamp( diffuseColor.rgb, 0.0, 1.0 ) * 0.5;
outgoingLight = clamp( outgoingLight, 0.0, ${MOST.toFixed(1)} );
gl_FragColor =`);

// Things in shade are held a little nearer to things in the sun than ACES has them, whose dark end is made for film: a camera opens its shadows so, and the eye does more.
export const LIFT = { most: 0.9, over: 0.16 }; // up to 1.9 times as bright, falling away by a third with every `over` of light. The photo button does the same (photo/trace.js); the water, set by photographs as it was, does not
swap('tonemapping_pars_fragment', 'color *= toneMappingExposure / 0.6;', `color *= toneMappingExposure;
#ifndef PLAIN_TONE
color *= ( 1.0 + ${LIFT.most.toFixed(2)} * exp( - dot( color, vec3( 0.2126, 0.7152, 0.0722 ) ) / ${LIFT.over.toFixed(3)} ) );
#endif
color /= 0.6;`);

// From the sky just above the horizon, `row` of n colours round from north by east (as sky.js maps it), split into an even part, returned, and what glows.
export function fit(row, n, sun) {
  const flat = Math.hypot(sun.x, sun.z) || 1e-6, even = [0, 0, 0]; let sg = 0, sgg = 0; const g = [];
  for (let i = 0; i < n; i++) { const az = ((i + 0.5) / n - 0.5) * 2 * Math.PI, v = glow((Math.sin(az) * sun.x - Math.cos(az) * sun.z)); g.push(v); sg += v; sgg += v * v; }
  const det = n * sgg - sg * sg;
  for (let k = 0; k < 3; k++) {
    let s = 0, sv = 0; for (let i = 0; i < n; i++) { s += row[i * 3 + k]; sv += row[i * 3 + k] * g[i]; }
    const b = flat > 0.05 && det > 1e-6 ? Math.max(0, (n * sv - sg * s) / det) : 0; air.glow[k] = b; even[k] = Math.max(0, (s - b * sg) / n);
  }
  air.sun[0] = sun.x; air.sun[1] = sun.y; air.sun[2] = sun.z;
  return even;
}

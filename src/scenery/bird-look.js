// How the birds of bird-shapes.js are bent and lit on the graphics card: every bird of a kind, pose and level in one draw, each with its own wings, neck, legs and tail.
//
// An instance has, besides its place:
//   aWing   the arm's lift and the hand's over it, radians; how far folded, 0 to 1; the wing's twist, leading edge down
//   aBody   the head down and round, radians; the legs back from straight down; the stride, one leg forward and the other back
//   aTail   the tail down, radians; how far spread, 1 as made; young, 0 or 1; how light, about 1
import * as THREE from 'three';
import { KINDS, joints, shape } from './bird-shapes.js';

const swap = (src, from, to) => { if (!src.includes(from)) throw new Error(`three.js has changed: no ${from} (src/scenery/bird-look.js)`); return src.replace(from, to); };
const BEND = /* glsl */`
attribute vec4 rig, aWing, aBody, aTail;
uniform vec3 uShoulder, uWrist, uHip, uNeck;
void spin( inout vec2 v, float a ) { float c = cos( a ), s = sin( a ); v = vec2( v.x * c - v.y * s, v.x * s + v.y * c ); }
void bend( inout vec3 p, inout vec3 n ) {
  float side = rig.x;
  if ( abs( side ) > 0.5 ) {
    p.x *= side; n.x *= side;
    float h = rig.y, in1 = aWing.z, far = clamp( ( p.x - uShoulder.x ) / ( uWrist.x - uShoulder.x ), 0.0, 1.0 );
    vec3 q = p - uWrist; // the hand, about the wrist
    spin( q.xz, h * in1 * -2.55 ); spin( n.xz, h * in1 * -2.55 );
    spin( q.xy, h * aWing.y ); spin( n.xy, h * aWing.y );
    p = q + uWrist - uShoulder; // the arm, about the shoulder
    p.x -= in1 * 0.74 * far * ( uWrist.x - uShoulder.x ); // elbow and wrist shut up together
    spin( p.yz, far * aWing.w ); spin( n.yz, far * aWing.w );
    spin( p.xz, in1 * 1.0 ); spin( n.xz, in1 * 1.0 );
    spin( p.xy, aWing.x * ( 0.35 + 0.65 * far ) ); spin( n.xy, aWing.x * ( 0.35 + 0.65 * far ) );
    p += uShoulder; p.x *= side; n.x *= side;
  }
  if ( rig.z > 0.0 ) {
    vec3 q = p - uNeck; spin( q.yz, rig.z * aBody.x ); spin( n.yz, rig.z * aBody.x ); spin( q.zx, rig.z * aBody.y ); spin( n.zx, rig.z * aBody.y ); p = q + uNeck;
  }
  if ( rig.w > 2.5 ) { vec3 q = p - vec3( 0.0, 0.0, -uHip.y * 2.0 - 0.1 ); p.x *= aTail.y; spin( p.yz, aTail.x ); spin( n.yz, aTail.x ); }
  else if ( rig.w > 0.5 ) { float a = aBody.z + ( rig.w > 1.5 ? -1.0 : 1.0 ) * aBody.w; vec2 o = uHip.yz; p.yz -= o; spin( p.yz, a ); spin( n.yz, a ); p.yz += o; }
}`;
const GLOW = /* glsl */`
#if NUM_DIR_LIGHTS > 0
{ // the sun through a spread wing, seen from its dark side
  float through = max( 0.0, - dot( normal, directionalLights[ 0 ].direction ) ) * vThin;
  reflectedLight.directDiffuse += through * directionalLights[ 0 ].color * diffuseColor.rgb * vec3( 0.13, 0.12, 0.10 );
}
#endif
#include <lights_fragment_end>`;

function bent(m, uniforms, depth) {
  m.onBeforeCompile = (s) => {
    Object.assign(s.uniforms, uniforms);
    s.vertexShader = swap(s.vertexShader, '#include <common>', `#include <common>\n${BEND}${depth ? '' : '\nattribute vec3 young; varying float vThin;'}`);
    if (depth) { s.vertexShader = swap(s.vertexShader, '#include <begin_vertex>', 'vec3 transformed = position, bn = vec3( 0.0, 1.0, 0.0 ); bend( transformed, bn );'); return; }
    s.vertexShader = swap(s.vertexShader, '#include <beginnormal_vertex>', 'vec3 objectNormal = normal, bentAt = position; bend( bentAt, objectNormal );');
    s.vertexShader = swap(s.vertexShader, '#include <begin_vertex>', 'vec3 transformed = bentAt; vThin = abs( rig.x );');
    s.vertexShader = swap(s.vertexShader, '#include <color_vertex>', '#include <color_vertex>\nvColor.rgb = mix( vColor.rgb, young, aTail.z ) * aTail.w;');
    s.fragmentShader = swap(swap(s.fragmentShader, '#include <common>', '#include <common>\nvarying float vThin;'), '#include <lights_fragment_end>', GLOW);
  };
  m.customProgramCacheKey = () => (depth ? 'bird shade' : 'bird'); return m;
}

const looks = new Map();
function look(kind) {
  if (looks.has(kind)) return looks.get(kind);
  const k = KINDS[kind], j = joints(kind), v = (a) => ({ value: new THREE.Vector3(...a) }), uniforms = { uShoulder: v(j.shoulder), uWrist: v(j.wrist), uHip: v(j.hip) };
  const fly = { ...uniforms, uNeck: v([0, 0, k.long * (k.shag ? 0.12 : 0.13)]) }, stand = { ...uniforms, uNeck: v(k.shag ? [0, k.long * 0.15, k.long * 0.05] : [0, k.girth * 0.2, k.long * 0.11]) };
  const make = (u) => ({ skin: bent(new THREE.MeshStandardMaterial({ vertexColors: true, roughness: k.shag ? 0.42 : 0.8 }), u), shade: bent(new THREE.MeshDepthMaterial(), u, true) });
  const l = { fly: make(fly), stand: make(stand) }; looks.set(kind, l); return l;
}

// Room for many birds of one kind, pose and level. begin(), add(...) for each, then end().
export class Flock {
  constructor(kind, pose, level, room = 32) { Object.assign(this, { kind, pose, level }); this.mesh = null; this.make(room); this.count = 0; }

  make(room) {
    const a = shape(this.kind, this.pose, this.level), g = new THREE.BufferGeometry(), { skin, shade } = look(this.kind)[this.pose === 'fly' ? 'fly' : 'stand'], old = this.mesh;
    for (const [n, size] of [['position', 3], ['normal', 3], ['color', 3], ['young', 3], ['rig', 4]]) g.setAttribute(n, new THREE.BufferAttribute(a[n], size)); g.setIndex(new THREE.BufferAttribute(a.index, 1));
    for (const n of ['aWing', 'aBody', 'aTail']) g.setAttribute(n, new THREE.InstancedBufferAttribute(new Float32Array(room * 4), 4).setUsage(THREE.DynamicDrawUsage));
    const m = new THREE.InstancedMesh(g, skin, room); m.instanceMatrix.setUsage(THREE.DynamicDrawUsage); m.customDepthMaterial = shade; m.frustumCulled = false; m.receiveShadow = this.level > 0; m.castShadow = this.level > 0; m.name = 'birds'; m.matrixAutoUpdate = false; m.visible = false;
    if (old) { m.instanceMatrix.array.set(old.instanceMatrix.array); for (const n of ['aWing', 'aBody', 'aTail']) g.attributes[n].array.set(old.geometry.attributes[n].array); old.parent?.add(m); old.removeFromParent(); old.geometry.dispose(); old.dispose(); }
    this.mesh = m; this.room = room;
  }

  begin() { this.count = 0; }

  add(matrix, wing, body, tail) { // the last three are arrays of four
    if (this.count === this.room) this.make(this.room * 2); const i = this.count++, { instanceMatrix, geometry: { attributes: t } } = this.mesh;
    instanceMatrix.array.set(matrix.elements, i * 16); t.aWing.array.set(wing, i * 4); t.aBody.array.set(body, i * 4); t.aTail.array.set(tail, i * 4);
  }

  end() {
    const { mesh: m, count: n } = this; m.count = n; m.visible = n > 0; if (!n) return;
    for (const [a, size] of [[m.instanceMatrix, 16], ...['aWing', 'aBody', 'aTail'].map((k) => [m.geometry.attributes[k], 4])]) { a.clearUpdateRanges(); a.addUpdateRange(0, n * size); a.needsUpdate = true; }
  }
}

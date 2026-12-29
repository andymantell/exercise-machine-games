// What holds a mooring buoy: a weedy rope and chain from under it down to a sinker on the seabed. (Andy, 2026-12-29: "mooring ropes should go to the bottom of the seabed".)
// It is long enough for the top of a spring tide, so it stands steep at high water and trails along the bottom at low; on a beach that dries it lies on the sand.
// The sea is drawn over the solid world and shows what is under it, so the rope fades into the depth by itself.
//
// How it is made is general practice for small moorings, not measured here: the length (1.25 times the deepest water, and 1.5 m), the thickness, the sinker and the weed are judged.
import * as THREE from 'three';

export const SPRING = 2.9; // m over mean sea level: about the top of a big spring tide here
const LONG = 24, ROUND = 6, SEEN = 170; // rings, sides; m within which they are drawn at detail 1
const put = (src, at, more) => { if (!src.includes(at)) throw new Error(`three.js has changed: no ${at} (src/scenery/risers.js)`); return src.replace(at, more); };

// Where the sinker lies and which way the rope bends, for a buoy moored at x, z with the wind coming from the direction (ux, uz), and the sea at `level`.
export function lead(x, z, ux, uz, level, heightAt) {
  const bed = heightAt(x, z), rope = 1.25 * Math.max(0.5, SPRING - bed) + 1.5, deep = Math.max(0, level - bed), out = Math.sqrt(Math.max(1, rope * rope - deep * deep)) * 0.72; // some of it always hangs slack
  const foot = { x: x + ux * out, z: z + uz * out }, mid = { x: x + ux * out * 0.16, z: z + uz * out * 0.16 }; foot.y = heightAt(foot.x, foot.z) + 0.06; mid.y = Math.min(heightAt(mid.x, mid.z), foot.y + 0.5) + 0.03;
  return { foot, mid, rope };
}

export class Risers {
  // most: how many there can be; dress(material): what else the material needs, as the sea's mirror (close.js)
  constructor(most, heightAt, dress = (m) => m) {
    Object.assign(this, { heightAt, most, group: new THREE.Group(), kept: new Map(), n: 0 }); this.group.name = 'mooring ropes';
    const g = new THREE.InstancedBufferGeometry(), at = [], idx = [];
    for (let i = 0; i <= LONG; i++) for (let k = 0; k <= ROUND; k++) at.push(Math.cos((k / ROUND) * 2 * Math.PI), i / LONG, Math.sin((k / ROUND) * 2 * Math.PI));
    for (let i = 0; i < LONG; i++) for (let k = 0; k < ROUND; k++) { const a = i * (ROUND + 1) + k, b = a + ROUND + 1; idx.push(a, b, a + 1, a + 1, b, b + 1); }
    g.setAttribute('position', new THREE.Float32BufferAttribute(at, 3)); g.setAttribute('normal', new THREE.Float32BufferAttribute(at, 3)); g.setIndex(idx);
    for (const [name, size] of [['aTop', 4], ['aMid', 3], ['aFoot', 3]]) g.setAttribute(name, new THREE.InstancedBufferAttribute(new Float32Array(most * size), size).setUsage(THREE.DynamicDrawUsage));
    const m = dress(new THREE.MeshStandardMaterial({ roughness: 0.95, side: THREE.DoubleSide })), old = m.onBeforeCompile;
    m.onBeforeCompile = (s, r) => {
      old?.call(m, s, r);
      s.vertexShader = put(put(put(s.vertexShader, '#include <common>', `#include <common>
attribute vec4 aTop; attribute vec3 aMid, aFoot; varying float vDown;
vec3 ropeOut, ropeAt;
void lay() { // a bend from the buoy, steep, to the sinker, along the bottom
  float u = position.y; vec3 a = aTop.xyz, way = 2.0 * (1.0 - u) * (aMid - a) + 2.0 * u * (aFoot - aMid); way = normalize(way + vec3(1e-4, -1e-4, 0.0));
  vec3 side = normalize(cross(way, vec3(0.31, 0.12, 0.94))), up = cross(side, way); ropeOut = side * position.x + up * position.z;
  vDown = u * length(aFoot - a); ropeAt = mix(mix(a, aMid, u), mix(aMid, aFoot, u), u);
  ropeAt += ropeOut * aTop.w * (1.0 + 0.45 * sin(vDown * 9.0 + a.x) * sin(vDown * 3.7 + a.z) * smoothstep(0.0, 0.3, u));
}`), '#include <beginnormal_vertex>', 'lay(); vec3 objectNormal = ropeOut;'), '#include <begin_vertex>', 'vec3 transformed = ropeAt;');
      s.fragmentShader = put(put(s.fragmentShader, '#include <common>', '#include <common>\nvarying float vDown;'), '#include <color_fragment>', '#include <color_fragment>\ndiffuseColor.rgb = mix( mix( vec3( 0.2, 0.17, 0.075 ), vec3( 0.075, 0.085, 0.022 ), smoothstep( 0.2, 1.4, vDown ) ), vec3( 0.07, 0.045, 0.028 ), 0.5 + 0.5 * sin( vDown * 5.3 ) * sin( vDown * 1.9 + 1.0 ) );');
    };
    m.customProgramCacheKey = () => 'mooring rope'; this.rope = new THREE.Mesh(g, m); this.rope.frustumCulled = false; this.rope.receiveShadow = false; g.instanceCount = 0;
    this.block = new THREE.InstancedMesh(new THREE.CylinderGeometry(0.46, 0.56, 0.36, 10), dress(new THREE.MeshStandardMaterial({ color: 0x3d3b2a, roughness: 1, flatShading: true })), most); this.block.frustumCulled = false; this.block.count = 0;
    this.group.add(this.rope, this.block); this.m4 = new THREE.Matrix4();
  }
  begin(eye, finer = 1, t = 0) { this.n = 0; this.eye = eye; this.far = SEEN * finer; this.t = t; }
  // top: where it leaves the buoy; x, z: the mooring; (ux, uz): towards the wind, which must hold still, as the sinker does; r: how thick
  add(top, x, z, ux, uz, level, r = 0.026) {
    if (this.n >= this.most || Math.hypot(this.eye.x - x, this.eye.y, this.eye.z - z) > this.far) return;
    const key = `${x} ${z}`; let k = this.kept.get(key);
    if (k) { if (Math.abs(level - k.seen) < 0.5) { k.seen = level; level = k.level; } } // a tide that rises or falls as you watch leaves the sinker where it lies
    if (!k || k.ux !== ux || k.uz !== uz || k.level !== level || Math.abs(this.t - k.t) > 2) this.kept.set(key, (k = { ...lead(x, z, ux, uz, level, this.heightAt), ux, uz, level, seen: k && k.level === level ? k.seen : level, t: this.t })); // looked at again now and then: the fine ground comes in late
    const { aTop, aMid, aFoot } = this.rope.geometry.attributes, i = this.n++; aTop.setXYZW(i, top.x, top.y, top.z, r); aMid.setXYZ(i, k.mid.x, Math.min(k.mid.y, top.y - 0.05), k.mid.z); aFoot.setXYZ(i, k.foot.x, k.foot.y, k.foot.z);
    const big = 0.6 + r * 14; this.block.setMatrixAt(i, this.m4.makeScale(big, big, big).setPosition(k.foot.x, k.foot.y, k.foot.z));
  }
  end() { this.rope.geometry.instanceCount = this.block.count = this.n; this.group.visible = this.n > 0; if (this.n) { for (const a of ['aTop', 'aMid', 'aFoot']) this.rope.geometry.attributes[a].needsUpdate = true; this.block.instanceMatrix.needsUpdate = true; } }
}

// The valley: the river's bed and banks as one mesh along the course, conifers on the slopes, and the sky.
import * as THREE from 'three';
import { bedAt } from '../river/world.js';

const OUTER = 90; // m of land drawn each side of the centre line

export function makeLand(course, world) {
  const rock = { rock: 0 };
  const dsStep = 0.5;
  // Columns: dense across the channel (by a fraction of the half-width), coarser up the valley sides.
  const inner = [];
  for (let u = -1.6; u <= 1.6001; u += 0.025) inner.push(u);
  const outer = [2, 2.5, 3.2, 4, 5, 6.5, 8.5];
  const pos = [], col = [];
  const rows = [];
  const cGrass = new THREE.Color(0.24, 0.31, 0.13), cGrass2 = new THREE.Color(0.17, 0.24, 0.1);
  const cRock = new THREE.Color(0.36, 0.35, 0.33), cRockDark = new THREE.Color(0.22, 0.21, 0.2);
  const cGravel = new THREE.Color(0.38, 0.34, 0.27), cWet = new THREE.Color(0.16, 0.15, 0.12);
  const tmp = new THREE.Color();
  let nCols = 0;
  for (let s = 0; s <= course.length + 0.001; s += dsStep) {
    const hw = course.halfWidthAt(s);
    const us = [...outer.slice().reverse().map((u) => -u), ...inner, ...outer];
    nCols = us.length;
    const lvl = course.levelAt(s);
    for (const u of us) {
      let n = u * hw;
      if (Math.abs(u) > 1.7) n = Math.sign(u) * Math.min(OUTER, hw * 1.6 + (Math.abs(u) - 1.6) * 12);
      const p = course.worldAt(s, n);
      // Inside the solver's reach the bed is the baked grid, so what is drawn is what the water flows over.
      let y = course.bedSN(s, n, rock);
      if (Math.abs(n) < hw + 14) y = bedAt(world, p.x, p.z);
      pos.push(p.x, y, p.z);
      const above = y - lvl;
      const h = Math.sin(p.x * 12.9898 + p.z * 78.233) * 43758.5453;
      const jitter = h - Math.floor(h);
      if (rock.rock > 0.5) tmp.copy(cRock).lerp(cRockDark, jitter * 0.6);
      else if (above < 0.15) tmp.copy(cWet).lerp(cGravel, jitter * 0.4);
      else if (above < 1.4) tmp.copy(cGravel).lerp(cGrass, Math.min(1, (above - 0.15) / 1.2));
      else tmp.copy(cGrass).lerp(cGrass2, jitter);
      if (rock.rock > 0 && rock.rock <= 0.5) tmp.lerp(cRock, rock.rock);
      col.push(tmp.r, tmp.g, tmp.b);
    }
    rows.push(s);
  }
  const idx = [];
  for (let r = 0; r < rows.length - 1; r++)
    for (let j = 0; j < nCols - 1; j++) {
      const a = r * nCols + j, b = a + 1, c = a + nCols, d = c + 1;
      idx.push(a, b, c, b, d, c);
    }
  const geo = new THREE.BufferGeometry();
  geo.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3));
  geo.setAttribute('color', new THREE.Float32BufferAttribute(col, 3));
  geo.setIndex(idx.length > 65535 ? new THREE.Uint32BufferAttribute(idx, 1) : idx);
  geo.computeVertexNormals();
  // Steep faces are rock whatever the rule said.
  const nrm = geo.attributes.normal, cc = geo.attributes.color;
  for (let i = 0; i < nrm.count; i++) {
    const steep = 1 - nrm.getY(i);
    if (steep > 0.35) {
      const t = Math.min(1, (steep - 0.35) * 3);
      cc.setXYZ(i, cc.getX(i) + (cRock.r - cc.getX(i)) * t, cc.getY(i) + (cRock.g - cc.getY(i)) * t, cc.getZ(i) + (cRock.b - cc.getZ(i)) * t);
    }
  }
  const mat = new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.92, metalness: 0 });
  const mesh = new THREE.Mesh(geo, mat);
  mesh.receiveShadow = true;
  mesh.castShadow = true;
  return mesh;
}

// Conifers on the valley sides, where the ground is not too steep.
// Where the trees stand: on the valley sides, off the steep rock. Drawn as EZ-Tree pines near the raft
// (trees.js) and as low cones far off; `showFar(indices)` picks which spots the cones draw.
export function makeTrees(course, seed = 3) {
  let a = seed;
  const rand = () => ((a = (a * 1664525 + 1013904223) >>> 0) / 4294967296);
  const trunk = new THREE.CylinderGeometry(0.12, 0.2, 1, 5);
  trunk.translate(0, 0.5, 0);
  const crown = new THREE.ConeGeometry(1, 1, 7);
  crown.translate(0, 0.5, 0);
  const max = 2600;
  const mTrunk = new THREE.InstancedMesh(trunk, new THREE.MeshStandardMaterial({ color: 0x3a2a1c, roughness: 1 }), max);
  const mCrown = new THREE.InstancedMesh(crown, new THREE.MeshStandardMaterial({ color: 0xffffff, roughness: 0.95 }), max);
  const m = new THREE.Matrix4(), q = new THREE.Quaternion(), sc = new THREE.Vector3(), p = new THREE.Vector3();
  const spots = [];
  for (let tries = 0; tries < max * 4 && spots.length < max; tries++) {
    const s = rand() * course.length;
    const hw = course.halfWidthAt(s);
    const side = rand() < 0.5 ? -1 : 1;
    const n = side * (hw + 5 + Math.pow(rand(), 0.7) * (OUTER - hw - 8));
    const y0 = course.bedSN(s, n), y1 = course.bedSN(s, n + 1), y2 = course.bedSN(s + 1, n);
    if (Math.hypot(y1 - y0, y2 - y0) > 0.9) continue; // too steep: bare rock
    const w = course.worldAt(s, n);
    const h = 7 + rand() * 11;
    const r = h * (0.2 + rand() * 0.08);
    const rot = rand() * 6.28;
    const colour = new THREE.Color().setHSL(0.28 + rand() * 0.06, 0.32 + rand() * 0.15, 0.16 + rand() * 0.08);
    spots.push({ x: w.x, y: y0 - 0.2, z: w.z, h, r, rot, colour: new THREE.Color().setHSL(0.22 + rand() * 0.08, 0.2 + rand() * 0.2, 0.75 + rand() * 0.2), cone: colour });
  }
  mCrown.castShadow = true;
  const g = new THREE.Group();
  g.add(mTrunk, mCrown);
  const showFar = (indices) => {
    let c = 0;
    for (const i of indices) {
      const t = spots[i];
      q.setFromAxisAngle(new THREE.Vector3(0, 1, 0), t.rot);
      m.compose(p.set(t.x, t.y, t.z), q, sc.set(1, t.h * 0.35, 1));
      mTrunk.setMatrixAt(c, m);
      m.compose(p.set(t.x, t.y + 0.2 + t.h * 0.2, t.z), q, sc.set(t.r, t.h * 0.85, t.r));
      mCrown.setMatrixAt(c, m);
      mCrown.setColorAt(c, t.cone);
      c++;
    }
    mTrunk.count = mCrown.count = c;
    mTrunk.instanceMatrix.needsUpdate = mCrown.instanceMatrix.needsUpdate = true;
    if (mCrown.instanceColor) mCrown.instanceColor.needsUpdate = true;
  };
  showFar(spots.map((_, i) => i));
  return { group: g, spots, showFar };
}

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

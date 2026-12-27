// Hedges, trees and bushes, each where the LiDAR found it and as tall (tools/scenery/plants.py). Hedges are lumpy walls of
// leaves; trees and bushes are instances of a few clumps. Near ones are drawn full, far ones from a plainer clump.
import * as THREE from 'three';
import { groundTextures } from './ground.js';

const CELL = 320;
const rand = (n) => { const s = Math.sin(n * 127.1 + 311.7) * 43758.5453; return s - Math.floor(s); };

// Leaves for every plant: dark in the hollows, lit at the tips, with a ragged edge where the surface turns away.
function leafMaterial(env, noise, instanced) {
  const m = new THREE.MeshLambertMaterial({ vertexColors: true });
  m.onBeforeCompile = (s) => {
    Object.assign(s.uniforms, { uNoise: { value: noise }, uTime: env.uniforms.uTime });
    s.vertexShader = s.vertexShader.replace('#include <common>', '#include <common>\nvarying vec3 vWorld; varying vec3 vOut; uniform float uTime;')
      .replace('#include <begin_vertex>', `#include <begin_vertex>
        ${instanced ? 'vec4 w0 = modelMatrix * instanceMatrix * vec4(position, 1.0); vOut = normalize(mat3(modelMatrix) * mat3(instanceMatrix) * normal);' : 'vec4 w0 = modelMatrix * vec4(position, 1.0); vOut = normal;'}
        vWorld = w0.xyz;`);
    s.fragmentShader = s.fragmentShader.replace('#include <common>', '#include <common>\nvarying vec3 vWorld; varying vec3 vOut; uniform sampler2D uNoise;')
      .replace('#include <color_fragment>', `#include <color_fragment>
        vec3 n0 = abs(vOut); vec2 q = n0.y > max(n0.x, n0.z) ? vWorld.xz : n0.x > n0.z ? vWorld.zy : vWorld.xy;
        vec4 a = texture2D(uNoise, q * 0.23), b = texture2D(uNoise, q * 0.71 + 0.3);
        float leaf = a.b * 0.55 + b.b * 0.45, dist = length(vWorld - cameraPosition);
        if (dist < 500.0 && abs(dot(normalize(vOut), normalize(cameraPosition - vWorld))) < (leaf < 0.55 ? 0.34 : 0.1) * (1.0 - dist / 500.0)) discard;
        diffuseColor.rgb *= 0.3 + 1.25 * smoothstep(0.25, 0.85, leaf); diffuseColor.rgb = mix(diffuseColor.rgb, diffuseColor.rgb * vec3(1.35, 1.15, 0.6), a.r * 0.5);
        float bump = leaf * 0.8;`)
      .replace('#include <normal_fragment_maps>', `#include <normal_fragment_maps>
        { vec3 sx = dFdx(-vViewPosition), sy = dFdy(-vViewPosition), R1 = cross(sy, normal), R2 = cross(normal, sx); float det = dot(sx, R1);
          normal = normalize(abs(det) * normal - sign(det) * (dFdx(bump) * R1 + dFdy(bump) * R2) * exp(-dist * 0.01)); }`);
  };
  return m;
}

// Runs of hedge as one mesh a cell: a rounded section, bulged by noise, that follows the ground and the measured height.
function hedgeCells(data) {
  const cells = new Map(), ring = [[-0.5, 0], [-0.56, 0.45], [-0.42, 0.85], [0, 1], [0.42, 0.85], [0.56, 0.45], [0.5, 0]];
  for (let o = 0; o < data.length;) {
    const n = data[o++], pts = [];
    for (let i = 0; i < n; i++, o += 5) pts.push([data[o] / 2, data[o + 1] / 2, data[o + 3] / 10, data[o + 4] / 10, data[o + 2] / 10]);
    const key = `${Math.floor(pts[0][0] / CELL)},${Math.floor(pts[0][1] / CELL)}`;
    if (!cells.has(key)) cells.set(key, { p: [], n: [], c: [], i: [] });
    const m = cells.get(key), at = m.p.length / 3, tone = rand(o), grey = tone > 0.8; // about one in five is a greyer plant, a guess
    for (let i = 0; i < n; i++) {
      const [x, z, h, w, y] = pts[i], a = pts[Math.max(0, i - 1)], b = pts[Math.min(n - 1, i + 1)], L = Math.hypot(b[0] - a[0], b[1] - a[1]) || 1;
      const nx = -(b[1] - a[1]) / L, nz = (b[0] - a[0]) / L, end = i === 0 || i === n - 1 ? 0.55 : 1;
      ring.forEach(([u, v], k) => {
        const j = 0.8 + 0.4 * rand(o + i * 7 + k * 3), s = u * w * j * end, t = v * h * (v > 0.5 ? 0.88 + 0.24 * rand(o + i * 5 + k) : 1) * (0.75 + 0.25 * end);
        m.p.push(x + nx * s, y - 0.8 + t * (1 + 0.8 / h), z + nz * s);
        const l = Math.hypot(u * 2, v * 0.9); m.n.push((nx * u * 2) / l, (v * 0.9) / l, (nz * u * 2) / l);
        const d = 0.45 + 0.55 * v, q = grey ? [0.15, 0.18, 0.11] : [0.085 + 0.04 * tone, 0.145 + 0.04 * tone, 0.048]; m.c.push(q[0] * d, q[1] * d, q[2] * d);
      });
      if (i) for (let k = 0; k < 6; k++) { const e = at + (i - 1) * 7 + k; m.i.push(e, e + 1, e + 7, e + 1, e + 8, e + 7); }
    }
  }
  return cells;
}

// A crown of 1 m radius standing on y = 0, 1 m tall: a few lobes, or a layered spread for the wind-cut pines.
// detail 1 close to, 0 for a few hundred metres, -1 a single lump for the far shore.
function crown(kind, seed, detail) {
  const p = [], n = [], c = [], add = (g, cx, cy, cz, r, ry) => {
    const a = g.attributes.position;
    for (let i = 0; i < a.count; i++) {
      const x = a.getX(i), y = a.getY(i), z = a.getZ(i), k = 0.82 + 0.36 * rand(Math.round(x * 50) * 3 + Math.round(y * 50) * 7 + Math.round(z * 50) * 13 + seed);
      const py = Math.max(kind === 2 ? -0.6 : 0.02, cy + y * ry * k); p.push(cx + x * r * k, py, cz + z * r * k);
      const w = kind === 2 ? Math.max(0, y) + 0.7 : y / 0.8 + 0.25, l = Math.hypot(x, w, z) || 1; n.push(x / l, w / l, z / l); const d = kind === 2 ? 0.8 + 0.2 * Math.max(0, py) : 0.4 + 0.6 * Math.min(1, py); c.push(d, d, d);
    }
  };
  const ball = new THREE.IcosahedronGeometry(1, Math.max(0, detail));
  if (detail < 0) add(ball, 0, kind === 2 ? 0.1 : 0.5, 0, 0.95, kind === 2 ? 0.9 : 0.52);
  else if (kind === 2) for (let i = 0; i < (detail ? 4 : 2); i++) add(ball, i ? Math.cos(i * 2.2 + seed) * 0.55 : 0, 0.1, i ? Math.sin(i * 2.2 + seed) * 0.55 : 0, i ? 0.62 : 0.8, i ? 0.6 + 0.2 * rand(i) : 0.9);
  else {
    const lobes = detail ? (kind === 1 ? 4 : 5) : 2;
    for (let i = 0; i < lobes; i++) {
      const a = i * 2.4 + seed, r = i ? 0.42 : 0, s = kind === 1 ? 0.62 : 0.6 - 0.04 * i;
      add(ball, Math.cos(a) * r, kind === 1 ? 0.62 + 0.2 * rand(i + seed) : 0.42 + 0.28 * rand(i + seed) - (i ? 0.05 : -0.05), Math.sin(a) * r, s, kind === 1 ? 0.2 : 0.34);
    }
    if (detail) {
      const trunk = new THREE.CylinderGeometry(0.05, 0.08, 0.7, 5, 1, true).toNonIndexed(), t = trunk.attributes;
      for (let i = 0; i < t.position.count; i++) { p.push(t.position.getX(i), t.position.getY(i) + 0.33, t.position.getZ(i)); n.push(t.normal.getX(i), 0, t.normal.getZ(i)); c.push(1.1, 0.75, 0.9); }
    }
  }
  const g = new THREE.BufferGeometry();
  g.setAttribute('position', new THREE.Float32BufferAttribute(p, 3)); g.setAttribute('normal', new THREE.Float32BufferAttribute(n, 3)); g.setAttribute('color', new THREE.Float32BufferAttribute(c, 3));
  return g;
}

export async function createPlants(ctx, load) {
  const [{ noise }, hedges, trees] = await Promise.all([groundTextures(), load('hedges.bin').then((r) => r.arrayBuffer()), load('trees.bin').then((r) => r.arrayBuffer())]);
  const group = new THREE.Group(), solid = leafMaterial(ctx.env, noise, false), many = leafMaterial(ctx.env, noise, true);
  for (const m of hedgeCells(new Int16Array(hedges)).values()) {
    const g = new THREE.BufferGeometry();
    g.setAttribute('position', new THREE.Float32BufferAttribute(m.p, 3)); g.setAttribute('normal', new THREE.Float32BufferAttribute(m.n, 3)); g.setAttribute('color', new THREE.Float32BufferAttribute(m.c, 3)); g.setIndex(m.i);
    group.add(new THREE.Mesh(g, solid));
  }
  const d = new Int16Array(trees), cells = new Map();
  for (let i = 0; i < d.length; i += 6) {
    const key = `${Math.floor(d[i] / 2 / CELL)},${Math.floor(d[i + 1] / 2 / CELL)},${d[i + 5]}`;
    if (!cells.has(key)) cells.set(key, []);
    cells.get(key).push(i);
  }
  const near = [0, 1, 2].map((k) => crown(k, 3 + k, k === 2 ? 1 : 1)), mid = [0, 1, 2].map((k) => crown(k, 5 + k, 0)), far = [0, 1, 2].map((k) => crown(k, 5 + k, -1));
  const M = new THREE.Matrix4(), Q = new THREE.Quaternion(), P = new THREE.Vector3(), S = new THREE.Vector3(), C = new THREE.Color(), up = new THREE.Vector3(0, 1, 0), blocks = [];
  for (const [key, list] of cells) {
    const kind = +key.split(',')[2], levels = [near, mid, far].map((g) => new THREE.InstancedMesh(g[kind], many, list.length)), [full] = levels;
    let k = 0;
    for (const i of list) {
      const x = d[i] / 2, z = d[i + 1] / 2, h = d[i + 3] / 10, r = d[i + 4] / 10;
      P.set(x, d[i + 2] / 10 - 0.5, z); Q.setFromAxisAngle(up, rand(i) * 6.28); S.set(r * 1.25, h * 1.02 + 0.5, r * 1.25); M.compose(P, Q, S);
      const v = 0.75 + 0.5 * rand(i + 9); kind === 1 ? C.setRGB(0.055 * v, 0.09 * v, 0.04 * v) : kind === 2 ? C.setRGB(0.135 * v, 0.165 * v, 0.07 * v) : C.setRGB(0.10 * v, 0.155 * v, 0.05 * v);
      full.setMatrixAt(k, M); full.setColorAt(k, C); k++;
    }
    full.computeBoundingSphere();
    for (const l of levels) { l.instanceColor = full.instanceColor; l.instanceMatrix = full.instanceMatrix; l.boundingSphere = full.boundingSphere; group.add(l); }
    blocks.push({ levels, kind, at: full.boundingSphere, wide: key.split(',').map((v, i) => (i < 2 ? Math.floor(v / 5) : v)).join() });
  }
  // Far off, five blocks by five are drawn as one, to save draw calls, and farther still some of them are left out:
  // they are put in a mixed order, so that those left are spread about.
  const wide = new Map();
  for (const b of blocks) { if (!wide.has(b.wide)) wide.set(b.wide, []); wide.get(b.wide).push(b); }
  const groups = [...wide.values()].map((parts) => {
    const kind = parts[0].kind, all = new THREE.InstancedMesh(far[kind], many, parts.reduce((s, b) => s + b.levels[0].count, 0)), join = (get) => { const a = new Float32Array(parts.reduce((s, b) => s + get(b).length, 0)); let o = 0; for (const b of parts) { a.set(get(b), o); o += get(b).length; } return a; };
    all.instanceMatrix = new THREE.InstancedBufferAttribute(join((b) => b.levels[0].instanceMatrix.array), 16); all.instanceColor = new THREE.InstancedBufferAttribute(join((b) => b.levels[0].instanceColor.array), 3);
    const m = all.instanceMatrix.array, c = all.instanceColor.array, swap = (a, w, i, j) => { for (let k = 0; k < w; k++) { const t = a[i * w + k]; a[i * w + k] = a[j * w + k]; a[j * w + k] = t; } };
    for (let i = all.count - 1; i > 0; i--) { const j = Math.floor(rand(i) * (i + 1)); swap(m, 16, i, j); swap(c, 3, i, j); }
    all.computeBoundingSphere(); group.add(all);
    return { parts, kind, all, count: all.count, at: all.boundingSphere };
  });
  return {
    group,
    update(camera) {
      for (const g of groups) {
        const off = Math.max(0, g.at.center.distanceTo(camera.position) - g.at.radius), whole = off > 450;
        g.all.visible = whole && !(g.kind === 2 && off > 1100);
        g.all.count = Math.ceil(g.count * Math.min(1, Math.max(0.3, 1.35 - off / 2400)));
        for (const b of g.parts) {
          const gap = Math.max(0, b.at.center.distanceTo(camera.position) - b.at.radius), want = whole ? -1 : gap < 60 ? 0 : gap < 450 ? 1 : b.kind === 2 && gap > 1100 ? -1 : 2;
          b.levels.forEach((l, i) => { l.visible = i === want; });
        }
      }
    },
  };
}

// What the wind does to plants made leaf by leaf into the shared mesh (garden.js, kit/planting.js): each bends from where it is rooted, a flax from the ground, a palm's leaves from
// the top of its trunk. The shader (material.js) turns every point about that root by the shared wind (../app/wind.js, `bent`). No three.js, so it runs in the worker and in Node.
// Each point says so in the numbers a wall has for its windows (mesh.js): kind [layer, LEAF_OPEN, how far over the root in steps, how far it bends], face: from the root to the point, x and z.
import { LAYER } from './textures.js';

export const LEAF_OPEN = 11;
const UP = 0.04, UNDER = 100, BEND = 100; // kind's third byte runs from 4 m under the root to 6.2 m over it; the fourth is radians for each metre out, in hundredths

// Everything added to the mesh since it had `from` points is a plant rooted at [x, y, z]. give: how far its tips bend in a full gale, in radians: about 0.9 the long leaves of a palm or a flax,
// 0.2 a shrub, 0.1 a tree; size: how far out those tips are, in metres. leaves: its leaves but not its bark, where they come off a trunk that stands still; whole: over what its parts
// said of themselves before, for a tree put together from shrubs.
export function sways(mesh, from, [x, y, z], give, size, { leaves = false, whole = false } = {}) {
  const bend = Math.min(255, Math.round((give / Math.max(0.1, size)) * BEND)); if (bend < 1 || !mesh.position) return; const { position: p, face, kind } = mesh;
  for (let i = from, n = mesh.vertices; i < n; i++) {
    const open = kind[i * 4 + 1]; if ((open && !(whole && open === LEAF_OPEN)) || (leaves && kind[i * 4] !== LAYER.render)) continue;
    face[i * 2] = p[i * 3] - x; face[i * 2 + 1] = p[i * 3 + 2] - z; kind[i * 4 + 1] = LEAF_OPEN; kind[i * 4 + 3] = bend;
    kind[i * 4 + 2] = Math.min(255, Math.max(0, UNDER + Math.round((p[i * 3 + 1] - y) / UP)));
  }
}

// How far the wind has moved this point of a plant from where it was made.
export const SWAYS = `vec3 swayed() {
  vec3 off = vec3(face.x, (kind.z - ${UNDER}.0) * ${UP}, face.y), at = (modelMatrix * vec4(position, 1.0)).xyz; float far = distance(at, cameraPosition); if (far > 260.0) return vec3(0.0);
  return bent(at - off, off, kind.w * ${1 / BEND}) * (1.0 - smoothstep(180.0, 260.0, far)) / length(modelMatrix[0].xyz);
}`;

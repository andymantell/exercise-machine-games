// Cloth on built things, which the wind moves: flags on staffs, bunting, washing. The shape they are made in is how they hang in the picture that was copied; while they are drawn the shader
// (material.js) takes each point back to what holds it and blows it out from there by the shared wind (../app/wind.js). No three.js, so it runs in the worker and in Node.
// Each point of cloth says so in the numbers a wall has for its windows (mesh.js): kind [layer, CLOTH_OPEN, how far it stands off the cloth, 225 a flag, 240 hung with a wall behind it, 250 hung free],
//   a flag   face: from the point to the staff, x and z; uv: metres along the cloth from the staff, metres up to the staff's place
//   hung     face: across the cloth, x and z (out from the wall, if there is one); uv: metres along the line, metres below it
export const CLOTH_OPEN = 9;
const OFF = 1e4; // a step of 0.1 mm

// clothOn(mesh): .staff(p, [x, y, z], u, off) and .hung(p, n, u, d, free) note what holds a point p and give p back, to make faces with in any way; done() then marks those points in all that was added since.
// x, y, z: the place on the staff; u: metres along the cloth; off: metres in front of the cloth, for what is sewn on it, towards the side on the left as it blows away from one, seen from above with north up.
export function clothOn(mesh) {
  const from = mesh.vertices, held = new Map(), note = (p, ...how) => { held.set(p.join(), how); return p; };
  return {
    staff: (p, [x, y, z], u, off = 0) => note(p, [x - p[0], z - p[2]], [u, y - p[1]], off, 225),
    hung: (p, n, u, d, free = false) => note(p, n, [u, d], 0, free ? 250 : 240),
    done() {
      for (let i = from; i < mesh.vertices; i++) {
        const h = held.get(mesh.position.slice(i * 3, i * 3 + 3).join()); if (!h) continue; const [face, uv, off, what] = h;
        mesh.face[i * 2] = face[0]; mesh.face[i * 2 + 1] = face[1]; mesh.uv[i * 2] = uv[0]; mesh.uv[i * 2 + 1] = uv[1];
        mesh.kind[i * 4 + 1] = CLOTH_OPEN; mesh.kind[i * 4 + 2] = Math.min(255, Math.max(0, 128 + Math.round(off * OFF))); mesh.kind[i * 4 + 3] = what;
      }
    },
  };
}

// How far the wind has moved this point from where it was made.
export const MOVES = `vec3 moved() {
  vec3 made = (modelMatrix * vec4(position, 1.0)).xyz, to; bool flag = kind.w < 232.0;
  vec3 held = flag ? made + vec3(face.x, uv.y, face.y) : vec3(made.x, 0.0, made.z); vec2 air = uWind.xy * uWind.z * gust(held.xz);
  if (flag) to = held + streams(held, uv.x, air, uWind.w) + clothSide * (kind.z - 128.0) * ${(1 / OFF).toFixed(5)};
  else { to = swings(held, uv.x, uv.y, normalize(face), kind.w > 245.0 ? 1.0 : 0.0, air, uWind.w); to += made + vec3(0.0, uv.y, 0.0); } // made hanging straight down
  return (to - made) / length(modelMatrix[0].xyz);
}`;

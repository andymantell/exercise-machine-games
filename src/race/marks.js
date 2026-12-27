// The buoys of a race. Sourced (docs/races.md): Nut Rock's crews line up between marker buoys; the St Agnes line is
// marked by tall buoys; the finish is from the end of the quay to a large orange buoy with chequers. Sizes, and the
// colour of the start buoys, are estimated.
import * as THREE from 'three';

function chequers() {
  const c = Object.assign(document.createElement('canvas'), { width: 128, height: 64 }), g = c.getContext('2d');
  g.fillStyle = '#ef5a1a'; g.fillRect(0, 0, 128, 64);
  for (let y = 0; y < 2; y++) for (let x = 0; x < 16; x++) { g.fillStyle = (x + y) % 2 ? '#111' : '#f4f4f0'; g.fillRect(x * 8, 24 + y * 8, 8, 8); }
  const t = new THREE.CanvasTexture(c);
  t.colorSpace = THREE.SRGBColorSpace;
  return t;
}

export class Marks {
  constructor(course, count) {
    this.group = new THREE.Group();
    this.buoys = [];
    const orange = new THREE.MeshStandardMaterial({ color: 0xef5a1a, roughness: 0.5 });
    const add = (geo, mat, p, rise) => {
      const m = new THREE.Mesh(geo, mat);
      m.castShadow = true;
      this.group.add(m); this.buoys.push({ m, x: p.x, z: p.z, rise });
    };
    const first = course.pts[0].half;
    if (course.def.start === 'berths') {
      const ball = new THREE.SphereGeometry(0.4, 16, 12);
      for (let i = 0; i <= count; i++) add(ball, orange, course.at(-14, ((i - count / 2) * 14) / first), 0.12);
    } else {
      const tall = new THREE.CylinderGeometry(0.45, 0.6, 2.4, 14);
      for (const lane of [-1.12, 1.12]) add(tall, orange, course.at(0, lane), 0.7);
    }
    const end = course.pts.at(-1).half;
    const big = new THREE.SphereGeometry(0.95, 24, 16), mat = new THREE.MeshStandardMaterial({ map: chequers(), roughness: 0.5 });
    // Into St Mary's the quay head is one end of the line; anywhere else the line has a buoy at each end.
    const quay = course.def.to === "St Mary's Quay";
    add(big, mat, course.at(course.length, 50 / end), 0.45);
    if (!quay) add(big, mat, course.at(course.length, -50 / end), 0.45);
    this.s = {};
  }

  update(sea, t) {
    for (const { m, x, z, rise } of this.buoys) {
      const w = sea.sample(x, z, t, this.s);
      m.position.set(x, w.y + rise, z);
      m.rotation.set(Math.asin(w.nz) * 0.8, 0, -Math.asin(w.nx) * 0.8);
    }
  }
}

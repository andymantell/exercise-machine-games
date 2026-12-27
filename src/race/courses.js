// The race courses. docs/races.md says where each came from and what is estimated.
//
// A course is a line of points on the British National Grid with the half width of clear water a fleet may spread
// over at each. The first point is the middle of the start line and the last the middle of the finish line. Gigs race
// down it side by side: each keeps its own share of the width (-1 the starboard edge .. +1 the port edge).
import { fromGrid } from '../app/grid.js';

// St Mary's quay head to a buoy: the finish of every race into the harbour. The quay head is from OpenStreetMap; the
// buoy is placed square to the course, at an estimated 100 m.
const FINISH = [90322, 11015, 36];

export const COURSES = [
  {
    id: 'nut-rock', name: 'Nut Rock', from: 'Nut Rock', to: "St Mary's Quay", nm: 1.18,
    blurb: "A straight sprint from Nut Rock, off Samson, to St Mary's Quay. The course of the World Championship heats and finals, and of the islands' own swap races.",
    points: [[88980, 12740, 84], [89680, 11840, 70], FINISH],
    start: 'berths',
    // The cox's own marks: [grid point on the course, what they see there].
    calls: [
      [[89680, 11840], "Daymark's on Crow Rock. That's halfway!"],
      [[90080, 11325], 'On the marks! Sixty to go!'],
    ],
  },
  {
    id: 'st-agnes', name: 'St Agnes', from: 'St Agnes', to: "St Mary's Quay", nm: 1.6,
    blurb: "The long race: from off St Agnes, past the Bartholomews and the Steval, under the Garrison and round the Newman to St Mary's Quay. The World Championships open with it, and the men's Dustcart Trophy ran from St Agnes to St Mary's.",
    points: [[88140, 9440, 150], [88720, 9960, 90], [89190, 10440, 50], [89600, 10960, 45], [89870, 11190, 45], [90090, 11210, 45], FINISH],
    start: 'line',
    calls: [
      [[89190, 10440], 'Steval abeam. Keep her long!'],
      [[89600, 10960], 'Under the Garrison now.'],
      [[89870, 11190], "Round the Newman, and there's the quay!"],
    ],
  },
  {
    id: 'turks-head', name: 'Turks Head', from: "St Mary's", to: 'St Agnes', nm: 1.55,
    blurb: "The other way: out of St Mary's, past the Steval and across the Sound to St Agnes. The Turks Head Trophy ran from St Mary's to St Agnes.",
    points: [[90090, 11230, 60], [89870, 11190, 50], [89600, 10960, 45], [89190, 10440, 50], [88760, 9560, 60], [88530, 8960, 35]],
    start: 'line',
    calls: [
      [[89190, 10440], 'Steval abeam. Now across the Sound.'],
      [[88760, 9560], 'Half a mile to St Agnes!'],
    ],
  },
  {
    id: 'old-wreck', name: 'Old Wreck', from: 'Old Wreck buoy', to: "St Mary's Quay", nm: 2.74,
    blurb: "From the Old Wreck buoy, north of Annet, across to St Mary's Quay. The 2009 fixtures have it as the Old Wreck race, for the Round Table Trophy.",
    points: [[85730, 9560, 110], [86900, 10300, 90], [88400, 10980, 70], [89700, 11320, 50], [90090, 11210, 45], FINISH],
    start: 'line',
    calls: [[[88400, 10980], 'Halfway, and the Garrison ahead.'], [[90090, 11210], "There's the quay. Bring her home!"]],
  },
  {
    id: 'morley-cup', name: 'Morley Cup', from: "Higher Town, St Martin's", to: "St Mary's Quay", nm: 2.73,
    blurb: "St Martin's to St Mary's: from off Higher Town quay, down past Crow Rock and Creeb to St Mary's Quay. The Morley Cup is still raced in August.",
    points: [[92960, 14900, 60], [92500, 14350, 70], [91800, 13720, 60], [90820, 13170, 55], [90420, 12420, 60], [90270, 11700, 60], FINISH],
    start: 'line',
    calls: [[[91800, 13720], 'Across Crow Sound. Good length!'], [[90820, 13170], 'Crow Rock abeam!'], [[90420, 12420], 'Creeb abeam. A mile to the quay!']],
  },
];

// A training row goes round St Mary's Road, the open water west of the harbour, for as long as the session lasts.
// Made up for the game: no race runs here.
const ROUND = [[89950, 11330, 25], [89200, 12450, 25], [88350, 12000, 25], [87000, 11350, 25], [86950, 10450, 25], [88300, 10750, 25], [89550, 11150, 25]];
export const TRAINING = { id: 'training', name: "St Mary's Road", points: Array.from({ length: 6 }, () => ROUND).flat() };

export const courseById = (id) => COURSES.find((c) => c.id === id) ?? COURSES[0];

export class Course {
  constructor(def) {
    this.def = def;
    this.pts = def.points.map(([e, n, half]) => ({ ...fromGrid(e, n), half }));
    this.s = [0];
    for (let i = 1; i < this.pts.length; i++) this.s.push(this.s[i - 1] + Math.hypot(this.pts[i].x - this.pts[i - 1].x, this.pts[i].z - this.pts[i - 1].z));
    this.length = this.s.at(-1);
    this.calls = (def.calls ?? []).map(([[e, n], text]) => { const p = fromGrid(e, n); return { s: this.project(p.x, p.z).s, text }; });
  }

  leg(s) {
    let i = 0;
    while (i < this.pts.length - 2 && s > this.s[i + 1]) i++;
    return i;
  }

  // The point s metres down the course (beyond either end it carries straight on), at `lane` of the width.
  at(s, lane = 0) {
    const i = this.leg(s), a = this.pts[i], b = this.pts[i + 1], len = this.s[i + 1] - this.s[i];
    const t = (s - this.s[i]) / len, tx = (b.x - a.x) / len, tz = (b.z - a.z) / len;
    const half = a.half + (b.half - a.half) * Math.max(0, Math.min(1, t));
    // Port of a course (tx, tz) is (tz, -tx).
    const o = lane * half;
    return { x: a.x + (b.x - a.x) * t + tz * o, z: a.z + (b.z - a.z) * t - tx * o, tx, tz, half };
  }

  // How far down the course a point is, and how far to port of its middle. near: where it was last (keeps a boat on
  // its own leg where the course doubles back).
  project(x, z, near = null) {
    let best = null;
    const last = this.pts.length - 2, k = near === null ? null : this.leg(near);
    for (let i = k === null ? 0 : Math.max(0, k - 1); i <= (k === null ? last : Math.min(last, k + 1)); i++) {
      const a = this.pts[i], b = this.pts[i + 1], len = this.s[i + 1] - this.s[i];
      const tx = (b.x - a.x) / len, tz = (b.z - a.z) / len;
      let u = (x - a.x) * tx + (z - a.z) * tz;
      u = Math.max(i === 0 ? -Infinity : 0, Math.min(i === last ? Infinity : len, u));
      const dx = x - (a.x + tx * u), dz = z - (a.z + tz * u), d = Math.hypot(dx, dz);
      if (!best || d < best.d) best = { s: this.s[i] + u, off: dx * tz - dz * tx, d };
    }
    return best;
  }
}

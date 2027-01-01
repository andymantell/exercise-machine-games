// The parts a building is made of where photographs show it well enough to make it by hand (src/scenery/made): walls with real holes in
// them, windows with frames, box windows, copings, gutters, balconies. All sizes are metres.
//
// Everything is placed in a frame: u runs along the wall, o out from it, y up. No three.js, so it runs in the worker and in Node.
// level 1 draws a window as one flat piece that the material paints (material.js); level 2 makes every bar; level 3 is kit.js, joint by joint.
import { WALLS, COVERS, lin } from './looks.js';
import { LAYER } from './textures.js';
import * as kit from './kit.js';

export const LOOK = {
  white: { layer: LAYER.render, color: lin(0xf1efe8) },
  black: { layer: LAYER.render, color: lin(0x26241f) },
  tarred: { layer: LAYER.boards, color: lin(0x3b3029) },
  coping: { layer: LAYER.concrete, color: lin(0xb9ad98) },
  lichen: { layer: LAYER.concrete, color: lin(0xb08c4c) }, // the orange lichen on ridges and copings out here
  lead: { layer: LAYER.render, color: lin(0x8f9298) },
};
const GLASS = { layer: LAYER.render, color: lin(0xffffff) };
const SASH = { layer: LAYER.render, color: lin(0x3a3d42) }; // a roof window's frame
const PAINTED = 6, PANE = 7; // kinds of opening in material.js

export const paneSeed = (u, y) => Math.abs(Math.round(u * 7 + y * 13)) & 255; // a number of a window's own, the same at every level of detail: whether it is lit goes by it (material.js)

export class Frame {
  // x, z: where u and o are nothing. (tx, tz) along the wall; out is to its right hand as seen from above with north up... see `n`.
  constructor(x, z, tx, tz) { const l = Math.hypot(tx, tz); this.x = x; this.z = z; this.t = [tx / l, tz / l]; this.n = [-tz / l, tx / l]; }

  at(u, o, y) { return [this.x + this.t[0] * u + this.n[0] * o, y, this.z + this.t[1] * u + this.n[1] * o]; }

  // The frame of a wall that stands across this one, at u, o: `way` 1 looks along +u, -1 along -u. Its u runs with this one's o, the way its own hand needs.
  across(u, o, way) { const [x, , z] = this.at(u, o, 0); return way > 0 ? new Frame(x, z, -this.n[0], -this.n[1]) : new Frame(x, z, this.n[0], this.n[1]); }

  // The frame that looks the other way from the same place.
  back(u = 0, o = 0) { const [x, , z] = this.at(u, o, 0); return new Frame(x, z, -this.t[0], -this.t[1]); }
}

const sub = (a, b) => [a[0] - b[0], a[1] - b[1], a[2] - b[2]], cross = (a, b) => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]], dot = (a, b) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2];

const apart = (a, b) => Math.hypot(...a.color.map((v, i) => v - b.color[i]));
// A door from afar, as a number for `openings` in material.js: 20 a plank one, 21 glass in its upper half, 22 glass nearly to its foot; 4 more where its frame is nearer the leaf's colour than white.
export const farDoor = (kind, leaf, frame) => 20 + ({ half: 1, farm: 1, twin: 1, glazed: 2 }[kind] ?? 0) + (frame?.color && apart(frame, leaf) < apart(frame, LOOK.white) ? 4 : 0);

export class Maker {
  constructor(mesh, level) { this.mesh = mesh; this.level = level; }

  // A flat piece through points (u, o, y), facing roughly (u, o, y) `out`.
  flat(f, points, out, look) {
    const p = points.map((q) => f.at(...q)), n = cross(sub(p[1], p[0]), sub(p[2], p[0])), d = [f.t[0] * out[0] + f.n[0] * out[1], out[2], f.t[1] * out[0] + f.n[1] * out[1]];
    this.mesh.poly(dot(n, d) < 0 ? p.reverse() : p, look);
  }

  box(f, u0, u1, o0, o1, y0, y1, look, { under = false, back = false } = {}) {
    if (this.level > 2 && Math.min(u1 - u0, o1 - o0, y1 - y0) > 0.012 && Math.max(u1 - u0, o1 - o0, y1 - y0) < 30) { kit.block(this, f, u0, u1, o0, o1, y0, y1, look, { back, c: look.layer === LAYER.concrete ? 0.01 : 0.005 }); return; }
    const q = (a, b, c, d, out) => this.flat(f, [a, b, c, d], out, look);
    q([u0, o1, y0], [u1, o1, y0], [u1, o1, y1], [u0, o1, y1], [0, 1, 0]);
    q([u0, o0, y0], [u0, o1, y0], [u0, o1, y1], [u0, o0, y1], [-1, 0, 0]);
    q([u1, o0, y0], [u1, o1, y0], [u1, o1, y1], [u1, o0, y1], [1, 0, 0]);
    q([u0, o0, y1], [u1, o0, y1], [u1, o1, y1], [u0, o1, y1], [0, 0, 1]);
    if (under) q([u0, o0, y0], [u1, o0, y0], [u1, o1, y0], [u0, o1, y0], [0, 0, -1]);
    if (back) q([u0, o0, y0], [u1, o0, y0], [u1, o0, y1], [u0, o0, y1], [0, -1, 0]);
  }

  // A wall from u0 to u1 at o, from y0 up to `top`, a line of [u, y] from left to right, with holes for its windows:
  // { u0, u1, y0, y1, style, sill, lintel, deep }. `look` is the wall's finish.
  wall(f, { u0, u1, o = 0, y0, top, look, holes = [] }) {
    const face = { ...look, whole: true }, roof = (u) => { for (let i = 1; i < top.length; i++) if (u <= top[i][0] + 1e-6) { const [a, p] = top[i - 1], [b, q] = top[i]; return p + ((q - p) * (u - a)) / (b - a || 1); } return top.at(-1)[1]; };
    const us = [...new Set([u0, u1, ...top.map((t) => t[0]), ...holes.flatMap((h) => [h.u0, h.u1])].filter((u) => u >= u0 && u <= u1))].sort((a, b) => a - b);
    for (let i = 1; i < us.length; i++) {
      const a = us[i - 1], b = us[i], mid = (a + b) / 2, cut = holes.filter((h) => h.u0 < mid && h.u1 > mid).sort((p, q) => p.y0 - q.y0); let y = y0;
      if (b - a < 1e-4) continue;
      for (const h of cut) { if (h.y0 > y + 1e-3) this.flat(f, [[a, o, y], [b, o, y], [b, o, h.y0], [a, o, h.y0]], [0, 1, 0], face); y = h.y1; }
      this.flat(f, [[a, o, y], [b, o, y], [b, o, roof(b - 1e-6)], [a, o, roof(a + 1e-6)]], [0, 1, 0], face);
    }
    for (const h of holes) this.opening(f, o, h, look);
  }

  opening(f, o, { u0, u1, y0, y1, style = 'cross', deep = 0.13, sill = true, lintel = null, surround = null, ...more }, look) { // surround: { look, w, sill }: a flat band of stone round it on every side, and a thicker stone under it
    const back = style && deep < this.mesh.least && this.level < 1 ? o : o - deep; // from afar its sides are too narrow to be drawn, and the glass set back would let the sky through beside it
    this.flat(f, [[u0, o, y0], [u0, back, y0], [u0, back, y1], [u0, o, y1]], [1, 0, 0], look);
    this.flat(f, [[u1, o, y0], [u1, back, y0], [u1, back, y1], [u1, o, y1]], [-1, 0, 0], look);
    this.flat(f, [[u0, o, y1], [u1, o, y1], [u1, back, y1], [u0, back, y1]], [0, 0, -1], look);
    this.flat(f, [[u0, o, y0], [u1, o, y0], [u1, back, y0], [u0, back, y0]], [0, 0, 1], LOOK.coping);
    if (surround) {
      const { look: band, w = 0.2, sill: ledge = sill } = surround, p = o + 0.008, foot = y0 - (ledge ? 0.14 : 0), b = (a, c, y, z) => (this.level > 2 ? kit.block(this, f, a, c, o - 0.05, p, y, z, band, { c: 0.006 }) : this.flat(f, [[a, p, y], [c, p, y], [c, p, z], [a, p, z]], [0, 1, 0], band));
      b(u0 - w, u0, y0, y1); b(u1, u1 + w, y0, y1); b(u0 - w, u1 + w, y1, y1 + w); if (ledge && this.level > 0) this.box(f, u0 - w - 0.02, u1 + w + 0.02, o - 0.05, o + 0.07, foot, y0, band, { under: true });
      for (const [u, s] of [[u0, 1], [u1, -1]]) this.flat(f, [[u + s * 0.002, p, y0], [u + s * 0.002, back, y0], [u + s * 0.002, back, y1], [u + s * 0.002, p, y1]], [s, 0, 0], band); this.flat(f, [[u0, p, y1 - 0.002], [u1, p, y1 - 0.002], [u1, back, y1 - 0.002], [u0, back, y1 - 0.002]], [0, 0, -1], band);
      sill = false;
    }
    if (this.level > 1 && sill) this.box(f, u0 - 0.06, u1 + 0.06, o - 0.02, o + 0.06, y0 - 0.09, y0, LOOK.coping, { under: true });
    if (this.level > 1 && lintel) this.box(f, u0 - 0.16, u1 + 0.16, o - 0.02, o + 0.012, y1, y1 + 0.24, lintel, { under: true });
    if (style) this.window(f, back, { ...more, u0, u1, y0, y1, style }); // style: null leaves a bare hole
  }

  // Glass and its frame, standing at o. Styles: cross (two lights with a bar across), pair, tall (one light with a bar), one, door, a number of
  // equal lights, or { split: where the uprights stand (0..1), vent: where each light has a bar (0..1 up, 0 for none), grid: [across, up] small panes }.
  window(f, o, { u0, u1, y0, y1, style = 'cross', frame = 0.065, look = LOOK.white, ...more }) {
    if (style === 'door' && this.level > 1) { this.door(f, o, { u0, u1, y0, y1, kind: more.leaf, look: more.paint, step: more.step, panes: more.panes, pane: more.pane, lock: more.lock, plain: more.plain, boarded: more.boarded, straps: more.straps, leaves: more.leaves, metal: more.metal, plate: more.plate, platelook: more.platelook, sun: more.sun, ...(typeof frame === 'object' && { frame }) }); return; }
    if (more.paint) look = more.paint;
    if (this.level > 2) { kit.window(this, f, o, { seed: paneSeed(u0, y0), ...more, u0, u1, y0, y1, style, frame, look }); return; }
    const own = typeof style === 'object', lights = own ? style.split.length + 1 : typeof style === 'number' ? style : { cross: 2, pair: 2, tall: 1, one: 1, door: 2 }[style], bar = style === 'cross' || style === 'tall' ? y0 + (y1 - y0) * 0.6 : 0;
    const pane = (kind, door) => ({ ...GLASS, whole: true, open: kind, door, seed: style === 'door' ? kit.HALL : paneSeed(u0, y0), face: [u1 - u0, y1 - y0], uv: (p) => [(p[0] - f.x) * f.t[0] + (p[2] - f.z) * f.t[1] - u0, p[1] - y0] });
    const quad = [[u0, o, y0], [u1, o, y0], [u1, o, y1], [u0, o, y1]];
    if (this.level < 2) { // in its own paint, which the vertex colour carries
      const leaf = style === 'door' && (more.paint ?? kit.doorPaint(f, u0, y0));
      this.flat(f, quad, [0, 1, 0], { ...pane(PAINTED, leaf ? farDoor(more.leaf, leaf, frame) : (bar ? 10 : 0) + lights), color: (leaf || look).color }); return;
    }
    this.flat(f, quad, [0, 1, 0], { ...pane(PANE, style === 'door' ? 1 : 0), ...(own && style.curtains === false && { face: [0.6, 1], uv: () => [0.3, 0] }) }); // without curtains here too where the near one has none
    const w = frame, t = o + 0.05, b = (a, c, y, z, q = t) => this.box(f, a, c, o, q, y, z, look, { under: y > y0 });
    b(u0, u1, y0, y0 + w); b(u0, u1, y1 - w, y1); b(u0, u0 + w, y0 + w, y1 - w); b(u1 - w, u1, y0 + w, y1 - w);
    const edges = [u0 + w * 0.5];
    for (let i = 1; i < lights; i++) { const m = u0 + (u1 - u0) * (own ? style.split[i - 1] : i / lights); edges.push(m); b(m - w * 0.55, m + w * 0.55, y0 + w, y1 - w); }
    edges.push(u1 - w * 0.5);
    if (bar) b(u0 + w, u1 - w, bar - w * 0.5, bar + w * 0.5, t - 0.008);
    if (own) for (let i = 0; i < lights; i++) {
      const l = edges[i] + w * 0.5, r = edges[i + 1] - w * 0.5, v = style.vent?.[i], [across, high] = style.grid ?? [1, 1];
      if (v) b(l, r, y0 + (y1 - y0) * v - w * 0.45, y0 + (y1 - y0) * v + w * 0.45, t - 0.008);
      for (let k = 1; k < across; k++) { const m = l + ((r - l) * k) / across; b(m - 0.014, m + 0.014, y0 + w, y1 - w, o + 0.03); }
      for (let k = 1; k < high; k++) { const m = y0 + ((y1 - y0) * k) / high; b(l, r, m - 0.014, m + 0.014, o + 0.03); }
    }
  }

  // A door with its frame. kind: as in kit.js, or null for one by its size and its luck. From further off it is one painted board.
  door(f, o, d) {
    if (this.level > 2) { kit.door(this, f, o, d); return; }
    const { u0, u1, y0, y1, look = kit.doorPaint(f, u0, y0) } = d, w = 0.05, q = (a, b, c, e, h, l) => this.flat(f, [[a, h, c], [b, h, c], [b, h, e], [a, h, e]], [0, 1, 0], l);
    q(u0, u1, y0, y1, o, d.frame ?? kit.PAINTS.white); q(u0 + w, u1 - w, y0, y1 - w, o + 0.012, look);
    if (d.kind === 'slit') { const c = (u0 + u1) / 2, [pw, p0, p1] = d.pane ?? [0.16, 1.3, 1.67]; q(c - pw / 2, c + pw / 2, y0 + p0, y0 + p1, o + 0.02, LOOK.black); }
    if (d.kind === 'twin') for (const [a, b] of [[u0 + 0.1, (u0 + u1) / 2 - 0.035], [(u0 + u1) / 2 + 0.035, u1 - 0.1]]) q(a, b, y0 + (y1 - y0) * 0.48, y1 - 0.12, o + 0.02, LOOK.black);
    if (d.kind === 'glazed' || d.kind === 'half' || d.kind === 'farm') q(u0 + 0.15, u1 - 0.15, y0 + (d.kind === 'glazed' ? 0.3 : 1.05), y1 - 0.16, o + 0.02, { ...GLASS, open: PANE, door: 1, seed: kit.HALL, face: [u1 - u0, y1 - y0], uv: (p) => [(p[0] - f.x) * f.t[0] + (p[2] - f.z) * f.t[1] - u0, p[1] - y0] });
  }

  porch(f, o, p) { kit.porch(this, f, o, p); }
  coping(f, o, p) { kit.coping(this, f, o, p); }
  sashBay(f, o, p) { kit.sashBay(this, f, o, p); }
  lightWall(f, o, p) { kit.lightWall(this, f, o, p); }
  streetDoor(f, o, p) { kit.streetDoor(this, f, o, p); }
  breast(f, o, p) { kit.breast(this, f, o, p); }
  lamp(f, u, o, y, look) { kit.lamp(this, f, u, o, y, look); }

  // A window standing up out of a roof, its face at o, with its own little roof running back `into` the slope: gabled when `peak`, else flat.
  dormer(f, o, { u0, u1, y0, y1, peak = 0, into = 2.5, wide = 0.22, style = 2, look = LOOK.white, cheeks = look, cover = COVERS.slate, foot = 0.9, trim = look, lip = 0.12, over = 0.1, seams = false, ridge = null, eave = 0.16, ...more }) { // eave: how far over the window's head its roof begins; below 0 the window runs up into the gable. trim: the boards up its gable; lip, over: how far its roof stands out at the sides and before; seams: rolls in sheet lead
    const a = u0 - wide, b = u1 + wide, m = (u0 + u1) / 2, y = y1 + eave;
    this.wall(f, { u0: a, u1: b, o, y0: y0 - foot, top: peak ? [[a, y], [m, y + peak], [b, y]] : [[a, y], [b, y]], look, holes: [{ deep: 0.07, ...more, u0, u1, y0, y1, style }] });
    for (const [s, u] of [[-1, a], [1, b]]) this.flat(f, [[u, o, y0 - foot], [u, o - into, y0 - foot], [u, o - into, y], [u, o, y]], [s, 0, 0], cheeks);
    if (!peak) { this.box(f, a - 0.08, b + 0.08, o - into, o + 0.12, y - 0.02, y + 0.12, look, { under: true }); return; }
    const fall = peak / (m - a);
    if (seams && this.level > 1) { const roll = (p, q) => this.mesh.bar(f.at(...p), f.at(...q), 0.014, cheeks, 6); roll([m, o, y1 + 0.08], [m, o, y + peak - 0.05]); for (const u of [a, b]) for (let d = 0.02; d < into * 0.75; d += 0.6) roll([u, o - d, y0 - foot], [u, o - d, y]); }
    if (ridge && this.level > 1) this.mesh.bar(f.at(m, o + over, y + peak + 0.06), f.at(m, o - into, y + peak + 0.06), 0.035, ridge, 8);
    if (trim !== look) for (const [s, u] of [[-1, a - lip], [1, b + lip]]) this.flat(f, [[m, o + over, y + peak - 0.02], [m, o - into, y + peak - 0.02], [u, o - into, y - lip * fall - 0.02], [u, o + over, y - lip * fall - 0.02]], [-s * fall, 0, -1], trim); // the underside
    for (const [s, u] of [[-1, a - lip], [1, b + lip]]) {
      const e = y - lip * fall;
      this.flat(f, [[m, o + over, y + peak + 0.06], [m, o - into, y + peak + 0.06], [u, o - into, e + 0.06], [u, o + over, e + 0.06]], [s * fall, 0, 1], cover);
      if (this.level > 2) { kit.block(this, f, 0, Math.abs(u - m), o + 0.075, o + over, trim === look ? -0.1 : -0.15, 0.045, trim, { back: true, way: ([a, p, h]) => [m + s * a, p, y + peak - a * fall + h] }); continue; }
      this.flat(f, [[m, o + over, y + peak - 0.08], [m, o + over, y + peak + 0.06], [u, o + over, e + 0.06], [u, o + over, e - 0.08]], [0, 1, 0], trim);
    }
  }

  // A roof of two slopes from u0 to u1, its ridge at `mid`; sides [o, y] are where each meets the head of its wall.
  roof(f, { u0, u1, mid = 0, ridge, front, back, cover = COVERS.slate, eaves = 0.2, gutter = true, tiles = LOOK.lichen, spout = LOOK.black, hip = {} }) { // hip: { left, right }: how far in from that end the ridge begins, where the roof falls to the end too
    const fine = this.level > 2;
    for (const [s, end] of [[1, front], [-1, back]]) {
      if (!end) continue;
      const fall = (ridge - end[1]) / Math.abs(end[0] - mid), o = end[0] + s * eaves, y = end[1] - fall * eaves, T = fine ? 0.05 : 0.09;
      const slope = [[u0 + (hip.left ?? 0), mid, ridge + T], [u1 - (hip.right ?? 0), mid, ridge + T], [u1, o, y + T], [u0, o, y + T]];
      if (cover.stain && this.level > 1) { // a cover whose colour changes from place to place, `stain`: point => colour, is drawn in squares of about 0.7 m, for colours are kept at corners
        const across = Math.ceil((u1 - u0) / 0.7), down = Math.ceil(Math.abs(o - mid) / 0.6), on = (i, j) => { const [a, b, c, d] = slope, h = i / across, v = j / down; return a.map((_, k) => (a[k] * (1 - h) + b[k] * h) * (1 - v) + (d[k] * (1 - h) + c[k] * h) * v); };
        for (let i = 0; i < across; i++) for (let j = 0; j < down; j++) this.flat(f, [on(i, j), on(i + 1, j), on(i + 1, j + 1), on(i, j + 1)], [0, s * fall, 1], { ...cover, color: cover.stain });
      } else this.flat(f, slope, [0, s * fall, 1], { ...cover, whole: true });
      this.flat(f, [[u0, o, y], [u1, o, y], [u1, o, y + T], [u0, o, y + T]], [0, s, 0], LOOK.black);
      this.flat(f, [[u0, o, y], [u1, o, y], [u1, end[0], end[1] - 0.02], [u0, end[0], end[1] - 0.02]], [0, 0, -1], LOOK.black);
      if (fine) { if (gutter) kit.gutter(this, f, u0, u1, o, y + 0.02, spout, s); if (cover.layer === LAYER.slate) kit.slateEdge(this, f, u0, u1, o, y + T, fall, cover, { way: s }); }
      else if (gutter && this.level > 1) this.box(f, u0, u1, Math.min(o, o + s * 0.11), Math.max(o, o + s * 0.11), y - 0.07, y + 0.05, spout, { under: true, back: true });
    }
    for (const [run, u, way] of [[hip.left, u0, -1], [hip.right, u1, 1]]) if (run) {
      const T = fine ? 0.05 : 0.09, foot = [front, back].map((end, i) => { const s = i ? -1 : 1, fall = (ridge - end[1]) / Math.abs(end[0] - mid); return [u, end[0] + s * eaves, end[1] - fall * eaves]; }), tip = [u - way * run, mid, ridge + T], lift = ([a, b, c]) => [a, b, c + T];
      this.flat(f, [lift(foot[0]), lift(foot[1]), tip], [way, 0, 1], cover); this.flat(f, [foot[0], foot[1], lift(foot[1]), lift(foot[0])], [way, 0, 0], LOOK.black);
      this.flat(f, [foot[0], foot[1], [u - way * eaves, back[0], back[1] - 0.02], [u - way * eaves, front[0], front[1] - 0.02]], [0, 0, -1], LOOK.black);
      if (gutter && fine) { const g = f.across(u, mid, way), at = foot.map((p) => { const q = f.at(...p); return (q[0] - g.x) * g.t[0] + (q[2] - g.z) * g.t[1]; }); kit.gutter(this, g, Math.min(...at), Math.max(...at), 0, foot[0][2] + 0.02, spout); }
      if (tiles && this.level > 1) for (const p of foot) this.mesh.bar(f.at(...lift(p)), f.at(...tip), 0.1, tiles, 6);
    }
    u0 += hip.left ?? 0; u1 -= hip.right ?? 0;
    if (tiles && fine) kit.ridge(this, f, u0, u1, mid, ridge + 0.12, front ? (ridge - front[1]) / Math.abs(front[0] - mid) : 0.7, tiles);
    else if (tiles && this.level > 1) for (const s of [1, -1]) this.flat(f, [[u0, mid, ridge + 0.17], [u1, mid, ridge + 0.17], [u1, mid + s * 0.15, ridge + 0.05], [u0, mid + s * 0.15, ridge + 0.05]], [0, s, 1], tiles);
  }

  // A wall standing up through the roof at the end of a bay, with a coping of cast stone and a kneeler at the foot of each side.
  parapet(f, { u, wide = 0.32, mid = 0, ridge, front, back, y0, look, rise = 0.24, band = 0, cope = LOOK.coping, capped = LOOK.lichen }) { // band: only this much of its faces under the roof's line, where a wall with windows stands behind
    const a = u - wide / 2, b = u + wide / 2, top = ridge + rise;
    for (const [way, at] of [[-1, a], [1, b]]) if (band) for (const end of [front, back]) this.flat(f, [[at, end[0], end[1] - band], [at, end[0], end[1] + rise], [at, mid, top], [at, mid, ridge - band]], [way, 0, 0], look); else this.flat(f, [[at, front[0], y0], [at, front[0], front[1] + rise], [at, mid, top], [at, back[0], back[1] + rise], [at, back[0], y0]], [way, 0, 0], look);
    for (const [s, end] of [[1, front], [-1, back]]) {
      this.flat(f, [[a, end[0], y0], [b, end[0], y0], [b, end[0], end[1] + rise], [a, end[0], end[1] + rise]], [0, s, 0], look);
      const c = a - 0.05, d = b + 0.05, T = 0.1, e = [end[0] + s * 0.07, end[1] + rise - 0.03], up = [0, s * 0.7, 1];
      this.flat(f, [[c, mid, top + T], [d, mid, top + T], [d, e[0], e[1] + T], [c, e[0], e[1] + T]], up, cope);
      for (const [way, at] of [[-1, c], [1, d]]) this.flat(f, [[at, mid, top], [at, mid, top + T], [at, e[0], e[1] + T], [at, e[0], e[1]]], [way, 0, 0], cope);
      const k0 = Math.min(end[0] - s * 0.3, e[0]), k1 = Math.max(end[0] - s * 0.3, e[0]);
      this.box(f, c, d, k0, k1 + (s > 0 ? 0.02 : 0), e[1] - 0.26, e[1] + T, cope, { under: true, back: true });
      if (this.level > 1) this.flat(f, [[c, mid, top + T + 0.012], [d, mid, top + T + 0.012], [d, mid + (e[0] - mid) * 0.22, top + T + 0.012 + (e[1] - top) * 0.22], [c, mid + (e[0] - mid) * 0.22, top + T + 0.012 + (e[1] - top) * 0.22]], up, capped);
    }
  }

  // A box window hung on the wall under its own little white gable.
  boxWindow(f, o, { u0, u1, y0, y1, deep = 0.42, peak = 0.85, into = 2.2, cover = COVERS.slate }) {
    const e = o + deep, m = (u0 + u1) / 2, fine = this.level > 1;
    this.window(f, e, { u0, u1, y0, y1 });
    for (const [s, u] of [[-1, u0], [1, u1]]) {
      const side = f.across(u, o, s), a = s > 0 ? -deep : 0; // its u runs in from the front on the right, out on the left
      this.window(side, 0, { u0: a, u1: a + deep, y0, y1, style: 'one' });
    }
    this.box(f, u0 - 0.06, u1 + 0.06, o, e + 0.08, y0 - 0.12, y0, LOOK.tarred, { under: true });
    if (fine) for (const u of [u0 + 0.1, u1 - 0.17]) this.flat(f, [[u, o, y0 - 0.55], [u, o, y0 - 0.12], [u, e - 0.05, y0 - 0.12]], [-1, 0, 0], LOOK.tarred), this.flat(f, [[u + 0.07, o, y0 - 0.55], [u + 0.07, o, y0 - 0.12], [u + 0.07, e - 0.05, y0 - 0.12]], [1, 0, 0], LOOK.tarred), this.flat(f, [[u, o, y0 - 0.55], [u + 0.07, o, y0 - 0.55], [u + 0.07, e - 0.05, y0 - 0.12], [u, e - 0.05, y0 - 0.12]], [0, 1, -1], LOOK.tarred);
    this.flat(f, [[u0, e + 0.05, y1], [u1, e + 0.05, y1], [m, e + 0.05, y1 + peak]], [0, 1, 0], LOOK.white);
    const lip = 0.13, fall = peak / (m - u0);
    for (const [s, u] of [[-1, u0 - lip], [1, u1 + lip]]) {
      const y = y1 - lip * fall;
      this.flat(f, [[m, e + 0.14, y1 + peak + 0.06], [m, o - into, y1 + peak + 0.06], [u, o - into, y + 0.06], [u, e + 0.14, y + 0.06]], [s * fall, 0, 1], cover);
      this.flat(f, [[m, e + 0.14, y1 + peak - 0.09], [m, e + 0.14, y1 + peak + 0.06], [u, e + 0.14, y + 0.06], [u, e + 0.14, y - 0.09]], [0, 1, 0], LOOK.black); // barge board
      this.flat(f, [[m, e + 0.14, y1 + peak - 0.09], [m, o, y1 + peak - 0.09], [u, o, y - 0.09], [u, e + 0.14, y - 0.09]], [0, 0, -1], LOOK.black);
    }
  }

  // A bay hung on the wall: a flat front of `lights` and a slanting light each side, a slate cap, a stone shelf and corbel under it.
  bay(f, o, { u0, u1, y0, y1, deep = 0.7, splay = 0.6, lights = 4, cap = 0.9, cover = COVERS.slate, shelf = LOOK.coping }) {
    const e = o + deep, a = u0 + splay, b = u1 - splay, m = (u0 + u1) / 2, plan = [[u0, o], [a, e], [b, e], [u1, o]];
    plan.slice(1).forEach(([u, q], i) => {
      const [v, p] = plan[i], P = f.at(v, p, 0), Q = f.at(u, q, 0), side = new Frame(P[0], P[2], Q[0] - P[0], Q[2] - P[2]), L = Math.hypot(u - v, q - p);
      this.window(side, 0, { u0: 0, u1: L, y0, y1, style: i === 1 ? lights : 'one' });
    });
    const ring = (g, y) => [[u0 - g, o, y], [a - g * 0.4, e + g, y], [b + g * 0.4, e + g, y], [u1 + g, o, y]];
    const rim = ring(0.14, y1 - 0.02), low = ring(0.14, y1 - 0.12), tip = [m, o, y1 + cap];
    for (let i = 0; i < 3; i++) {
      const out = [[-1, 1, 1], [0, 1, 1], [1, 1, 1]][i];
      this.flat(f, [rim[i], rim[i + 1], tip], out, cover); this.flat(f, [low[i], low[i + 1], rim[i + 1], rim[i]], [out[0], out[1], 0], LOOK.black);
    }
    this.flat(f, low, [0, 0, -1], LOOK.black);
    const s0 = ring(0.1, y0 - 0.14), s1 = ring(0.1, y0);
    for (let i = 0; i < 3; i++) this.flat(f, [s0[i], s0[i + 1], s1[i + 1], s1[i]], [[-1, 1, 0], [0, 1, 0], [1, 1, 0]][i], shelf);
    this.flat(f, s1, [0, 0, 1], shelf); this.flat(f, s0, [0, 0, -1], shelf);
    if (this.level > 1) { // the corbel
      const w = Math.min(0.5, (u1 - u0) * 0.16), t = y0 - 0.14, d = deep * 0.75, l = t - 0.62;
      this.flat(f, [[m - w, o + d, t], [m + w, o + d, t], [m + w * 0.4, o, l], [m - w * 0.4, o, l]], [0, 1, -1], shelf);
      for (const s of [-1, 1]) this.flat(f, [[m + s * w, o, t], [m + s * w, o + d, t], [m + s * w * 0.4, o, l]], [s, 0, -0.3], shelf);
    }
  }

  // Corner stones, long and short in turn, standing a little proud: at u on the wall at o, running to `way` (1 or -1) and round the corner by `turn`.
  quoins(f, { u, o, y0, y1, way = 1, look = LOOK.coping, high = 0.3 }) {
    if (this.level < 2) return;
    for (let y = y0, i = 0; y + high * 0.9 < y1; y += high, i++) {
      const w = i % 2 ? 0.26 : 0.42, a = way > 0 ? u - 0.02 : u - w, b = way > 0 ? u + w : u + 0.02;
      this.box(f, a, b, o - (i % 2 ? 0.42 : 0.26), o + 0.022, y + 0.015, y + high - 0.015, look);
    }
  }

  pipe(f, u, o, y0, y1, look = LOOK.black) { if (this.level > 2) kit.pipe(this, f, u, o, y0, y1, look); else if (this.level > 1) this.mesh.bar(f.at(u, o + 0.07, y0), f.at(u, o + 0.07, y1), 0.04, look, 6); }

  // Railings of upright boards along a line of [u, o] points, their feet at y.
  railing(f, line, y, { high = 1.05, gap = 0.135, board = 0.085, look = LOOK.tarred } = {}) {
    for (let i = 1; i < line.length; i++) {
      const [a, p, yp = y] = line[i - 1], [b, q, yq = y] = line[i], L = Math.hypot(b - a, q - p), P = f.at(a, p, 0), Q = f.at(b, q, 0), g = new Frame(P[0], P[2], Q[0] - P[0], Q[2] - P[2]), h = (u) => yp + ((yq - yp) * u) / L;
      if (this.level < 2) { // from afar: its two rails and a third as many boards, so that what is behind still shows through
        const slip = (u0, u1, lo, hi) => { for (const s of [1, -1]) this.flat(g, [[u0, 0, h(u0) + lo], [u1, 0, h(u1) + lo], [u1, 0, h(u1) + hi], [u0, 0, h(u0) + hi]], [0, s, 0], look); };
        slip(0, L, high - 0.09, high); slip(0, L, 0, 0.12); const n = Math.max(1, Math.round(L / (gap * 3))); for (let i = 0; i < n; i++) slip(((i + 0.5) * L) / n - board * 0.9, ((i + 0.5) * L) / n + board * 0.9, 0, high); continue;
      }
      for (let u = gap / 2; u < L; u += gap) this.box(g, u - board / 2, u + board / 2, -0.012, 0.012, h(u) + 0.02, h(u) + high - 0.05, look, { back: true });
      for (const [lo, hi, w] of [[high - 0.06, high, 0.05], [0.08, 0.16, 0.035]]) {
        for (const s of [1, -1]) this.flat(g, [[0, s * w, h(0) + lo], [L, s * w, h(L) + lo], [L, s * w, h(L) + hi], [0, s * w, h(0) + hi]], [0, s, 0], look);
        this.flat(g, [[0, -w, h(0) + hi], [L, -w, h(L) + hi], [L, w, h(L) + hi], [0, w, h(0) + hi]], [0, 0, 1], look);
      }
    }
  }

  chimney(f, { u, o, y0, y1, l = 0.9, w = 0.55, look, pots = 2, ...more }) {
    if (this.level > 2) { kit.chimney(this, f, { ...more, u, o, y0, y1, l, w, look, pots }); return; }
    this.box(f, u - w / 2, u + w / 2, o - l / 2, o + l / 2, y0, y1, look, { back: true });
    this.box(f, u - w / 2 - 0.07, u + w / 2 + 0.07, o - l / 2 - 0.07, o + l / 2 + 0.07, y1, y1 + 0.12, LOOK.coping, { back: true, under: true });
    if (this.level > 1) for (let i = 0; i < pots; i++) { const c = o + (i - (pots - 1) / 2) * 0.4; this.mesh.bar(f.at(u, c, y1 + 0.1), f.at(u, c, y1 + 0.42), 0.11, kit.PAINTS[more.clay] ?? { layer: LAYER.render, color: lin(0x9a5c48) }, 8); }
  }

  // A window lying in a slope that falls from [mid, ridge] to [o, y]: a dark frame standing out of the slates, plain glass in it, and grey flashing round it.
  skylight(f, { u0, u1, mid, ridge, o, y, from, to, bar = false, sash = SASH }) {
    const long = Math.hypot(o - mid, y - ridge), up = [(ridge - y) / long * Math.sign(o - mid), Math.abs(o - mid) / long], out = [0, up[0], up[1]];
    const at = (u, k, h) => [u, mid + (o - mid) * k + up[0] * h, ridge + (y - ridge) * k + up[1] * h], w = 0.07, e = w / long;
    const lying = (a, b, k, l, h, look) => this.flat(f, [at(a, k, h), at(b, k, h), at(b, l, h), at(a, l, h)], out, look);
    lying(u0 - 0.1, u1 + 0.1, from - 0.07 / long, to + 0.16 / long, 0.1, LOOK.lead);
    for (const [a, b, k, l] of [[u0, u1, from, from + e], [u0, u1, to - e, to], [u0, u0 + w, from + e, to - e], [u1 - w, u1, from + e, to - e]]) lying(a, b, k, l, 0.2, sash);
    for (const [p, q, way] of [[[u0, from], [u1, from], [0, -(o - mid), ridge - y]], [[u0, to], [u1, to], [0, o - mid, y - ridge]], [[u0, from], [u0, to], [-1, 0, 0]], [[u1, from], [u1, to], [1, 0, 0]]]) this.flat(f, [at(...p, 0.05), at(...q, 0.05), at(...q, 0.2), at(...p, 0.2)], way, sash);
    if (bar) lying((u0 + u1) / 2 - 0.018, (u0 + u1) / 2 + 0.018, from + e, to - e, 0.185, sash);
    lying(u0 + w, u1 - w, from + e, to - e, 0.17, { ...GLASS, open: PANE, door: 0, seed: 3, face: [0.6, 1], uv: () => [0.3, 0] }); // too narrow, as the paint is told, for curtains (material.js): they would cover it all with folds
  }
}
export { WALLS, COVERS, lin };

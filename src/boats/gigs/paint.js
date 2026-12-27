// The paint and lettering of a gig's sides and transom, drawn once at load on canvases.
// The side texture is one side wide (t: stern to bow) by two sides high (the lower half port, the upper starboard),
// so the name reads forwards on both.
//
// Lettering: 'block' is the plain sign-painter's capitals the island gigs carried in every photograph from the 1950s
// to the 1990s, drawn here as strokes. 'serif' and 'italic' are for later gigs and use the phone's own serif.
import * as THREE from 'three';
import { STRAKES } from './lines.js';

const W = 2048, H = 512;

// Capitals on a grid 4 wide and 6 high, y down. Each letter: [width, stroke, stroke...], a stroke is x,y pairs; a
// 'q' entry bends through its middle point.
const GLYPHS = {
  A: [4, [0, 6, 2, 0, 4, 6], [0.75, 4, 3.25, 4]],
  B: [3.6, [0, 3, 2.1, 3, 'q', 3.6, 3, 3.6, 4.5, 'q', 3.6, 6, 2.1, 6, 0, 6, 0, 0, 2, 0, 'q', 3.3, 0, 3.3, 1.5, 'q', 3.3, 3, 2, 3]],
  C: [3.8, [3.7, 1.3, 'q', 3.2, 0, 2, 0, 'q', 0, 0, 0, 3, 'q', 0, 6, 2, 6, 'q', 3.2, 6, 3.7, 4.7]],
  D: [3.8, [0, 0, 1.6, 0, 'q', 3.8, 0, 3.8, 3, 'q', 3.8, 6, 1.6, 6, 0, 6, 0, 0]],
  E: [3.2, [3.2, 0, 0, 0, 0, 6, 3.2, 6], [0, 3, 2.7, 3]],
  F: [3.2, [3.2, 0, 0, 0, 0, 6], [0, 3, 2.7, 3]],
  G: [4, [3.8, 1.3, 'q', 3.2, 0, 2, 0, 'q', 0, 0, 0, 3, 'q', 0, 6, 2.1, 6, 'q', 3.9, 6, 3.9, 3.4, 2.3, 3.4]],
  H: [3.8, [0, 0, 0, 6], [3.8, 0, 3.8, 6], [0, 3, 3.8, 3]],
  I: [0, [0, 0, 0, 6]],
  L: [3, [0, 0, 0, 6, 3, 6]],
  M: [4.6, [0, 6, 0, 0, 2.3, 4.2, 4.6, 0, 4.6, 6]],
  N: [3.8, [0, 6, 0, 0, 3.8, 6, 3.8, 0]],
  O: [4, [2, 0, 'q', 4, 0, 4, 3, 'q', 4, 6, 2, 6, 'q', 0, 6, 0, 3, 'q', 0, 0, 2, 0]],
  P: [3.5, [0, 6, 0, 0, 2, 0, 'q', 3.5, 0, 3.5, 1.7, 'q', 3.5, 3.4, 2, 3.4, 0, 3.4]],
  R: [3.6, [0, 6, 0, 0, 2, 0, 'q', 3.5, 0, 3.5, 1.6, 'q', 3.5, 3.2, 2, 3.2, 0, 3.2], [1.9, 3.2, 3.6, 6]],
  S: [3.5, [3.4, 1.2, 'q', 2.9, 0, 1.75, 0, 'q', 0.2, 0, 0.2, 1.5, 'q', 0.2, 2.6, 1.8, 3, 'q', 3.5, 3.4, 3.5, 4.6, 'q', 3.5, 6, 1.75, 6, 'q', 0.4, 6, 0, 4.7]],
  T: [3.8, [0, 0, 3.8, 0], [1.9, 0, 1.9, 6]],
  U: [3.8, [0, 0, 0, 4, 'q', 0, 6, 1.9, 6, 'q', 3.8, 6, 3.8, 4, 3.8, 0]],
  V: [4, [0, 0, 2, 6, 4, 0]],
  W: [5.4, [0, 0, 1.3, 6, 2.7, 1.2, 4.1, 6, 5.4, 0]],
  X: [3.8, [0, 0, 3.8, 6], [3.8, 0, 0, 6]],
  Y: [3.8, [0, 0, 1.9, 3, 3.8, 0], [1.9, 3, 1.9, 6]],
  Z: [3.6, [0, 0, 3.6, 0, 0, 6, 3.6, 6]],
  '-': [1.6, [0, 3, 1.6, 3]],
  ' ': [1.6],
};
const STROKE = 0.95, gap = (name) => name.gap ?? 1.55; // of the grid, a stroke's width and the space between letters

// Metres wide a name is at a letter height in metres, and its drawing, centred on 0, 0 with y down.
function drawName(g, name, colour) {
  const h = name.height;
  g.save();
  if (name.slant) g.transform(1, 0, -name.slant, 1, 0, 0);
  if (name.face === 'block') {
    const k = h / 6, chars = [...name.text];
    const wide = chars.reduce((w, c) => w + GLYPHS[c][0] + gap(name), -gap(name));
    g.scale(k, k); g.translate(-wide / 2, -3);
    g.strokeStyle = colour; g.lineWidth = STROKE; g.lineJoin = 'miter'; g.miterLimit = 3; g.lineCap = 'butt';
    let x = 0;
    for (const c of chars) {
      for (const s of GLYPHS[c].slice(1)) {
        g.beginPath(); g.moveTo(x + s[0], s[1]);
        for (let i = 2; i < s.length;) {
          if (s[i] === 'q') { g.quadraticCurveTo(x + s[i + 1], s[i + 2], x + s[i + 3], s[i + 4]); i += 5; } else { g.lineTo(x + s[i], s[i + 1]); i += 2; }
        }
        g.stroke();
      }
      x += GLYPHS[c][0] + gap(name);
    }
  } else {
    // Fonts are laid out in whole units, so draw at 100 to the em and scale down. Capitals are about 0.7 em.
    const k = h / 70;
    g.scale(k, k); g.fillStyle = colour; g.textAlign = 'center'; g.textBaseline = 'alphabetic';
    g.font = `${name.face === 'italic' ? 'italic ' : ''}bold 100px Georgia, "Noto Serif", "Liberation Serif", serif`;
    g.fillText(name.text, 0, 35);
  }
  g.restore();
}
export function nameWidth(name) {
  if (name.face !== 'block') return name.text.length * name.height * 0.98;
  return ([...name.text].reduce((w, c) => w + GLYPHS[c][0] + gap(name), -gap(name)) * name.height) / 6;
}

const canvas = (w, h) => Object.assign(document.createElement('canvas'), { width: w, height: h });
function texture(c) {
  const t = new THREE.CanvasTexture(c);
  t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8;
  return t;
}

// lines: gigLines(); livery: one of the boat's. The top plank is painted by the fittings, so here it is under them.
export function sideTexture(lines, livery) {
  const c = canvas(W, H), g = c.getContext('2d'), half = H / 2, { colours: col } = livery;
  const px = (t) => t * W, py = (s) => (1 - s) * half; // within one side, gunwale at the top
  const boot = lines.draught + (livery.boot ?? 0.05);
  for (const side of [0, 1]) { // 0: port, the lower half of the canvas (v from 0 to 0.5); 1: starboard
    g.save(); g.translate(0, side ? 0 : half);
    g.beginPath(); g.rect(0, 0, W, half); g.clip();
    g.fillStyle = col.hull; g.fillRect(0, 0, W, half);
    // The top plank.
    g.fillStyle = col.band; g.fillRect(0, 0, W, py(1 - 1 / STRAKES));
    // Bottom paint, to a level line that lifts a little towards the ends.
    g.fillStyle = col.bottom; g.beginPath(); g.moveTo(0, half);
    for (let i = 0; i <= 128; i++) { const t = i / 128; g.lineTo(px(t), py(lines.sAt(t, boot + 0.07 * (2 * t - 1) ** 4))); }
    g.lineTo(W, half); g.fill();
    // The name, on the bow, its middle between the rubbing strake and the bottom paint, following the planks.
    if (livery.name) {
      const n = livery.name, w = nameWidth(n), zEnd = lines.zStem(0.75) - 1.0, zMid = zEnd - w / 2, t = lines.tAt(zMid);
      const sTop = 1 - 1.25 / STRAKES, s = (sTop + lines.sAt(t, boot)) / 2;
      const e = 0.01, a = lines.P(t, s - e), b = lines.P(t, s + e), girth = Math.hypot(b[0] - a[0], b[1] - a[1]) / (2 * e);
      const ky = half / girth, kx = W / (lines.L - 0.3);
      g.save(); g.translate(px(t), py(s));
      g.scale(side ? kx : -kx, ky); // the bow is on the right hand from starboard, on the left from port
      if (n.shadow) { g.save(); g.translate(0.014, 0.013); drawName(g, n, n.shadow); g.restore(); }
      drawName(g, n, n.colour);
      g.restore();
    }
    // The shadow and the dirt under each lap, and the nails' faint columns.
    for (let k = 1; k < STRAKES; k++) {
      const y = py(k / STRAKES);
      const l = g.createLinearGradient(0, y - 1, 0, y + 6);
      l.addColorStop(0, 'rgba(10,12,16,0.55)'); l.addColorStop(0.3, 'rgba(10,12,16,0.22)'); l.addColorStop(1, 'rgba(10,12,16,0)');
      g.fillStyle = l; g.fillRect(0, y - 1, W, 7);
    }
    g.restore();
  }
  return texture(c);
}

// The transom's face, 0.46 m square, its lettering either side of the rudder.
export const TRANSOM = 0.46;
export function transomTexture(lines, livery) {
  const c = canvas(256, 256), g = c.getContext('2d'), k = 256 / TRANSOM, t = livery.transom;
  g.fillStyle = livery.colours.hull; g.fillRect(0, 0, 256, 256);
  g.fillStyle = livery.colours.bottom; g.fillRect(0, (lines.sheer(0) - lines.draught - (livery.boot ?? 0.05) - 0.07) * k, 256, 256);
  if (t) {
    g.setTransform(k, 0, 0, k, 128, 0);
    for (const [text, x] of [[t.left, -0.115], [t.right, 0.115]]) {
      const n = { text, face: 'block', height: 0.03 };
      g.save(); g.translate(x, 0.085); drawName(g, n, t.colour); g.restore();
    }
  }
  return texture(c);
}

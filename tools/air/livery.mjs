// Draws the aircraft's sides as flat pictures for air.py to lay on:   node tools/air/livery.mjs FOLDER [twinotter islander s76]
// In metres from the nose (s, aft) and the ground (z, up), as read off side-on photographs (docs/aircraft.md). For each side a picture of the paint and a mask: red is glass,
// green a seam or the edge of a door, blue bare metal. Registrations are not on it: the game letters them, so that one model can be several aircraft (src/air/letters.js).
import { mkdirSync } from 'node:fs';
import sharp from 'sharp';

const TO = process.argv[2] ?? '/tmp/air', DOTS = 440; // a metre
mkdirSync(TO, { recursive: true });
const P = (pts) => pts.map(([s, z], i) => `${i ? 'L' : 'M'}${s},${-z}`).join(' ') + 'Z';
const poly = (pts, fill, more = '') => `<path d="${P(pts)}" fill="${fill}" ${more}/>`;
// A closed shape whose corners are rounded to r
const round = (pts, r, fill, more = '') => {
  const n = pts.length, d = pts.map((p, i) => {
    const a = pts[(i + n - 1) % n], b = pts[(i + 1) % n], u = Math.hypot(a[0] - p[0], a[1] - p[1]), v = Math.hypot(b[0] - p[0], b[1] - p[1]), k = Math.min(r, u / 2, v / 2);
    return `${i ? 'L' : 'M'}${p[0] + ((a[0] - p[0]) / u) * k},${-(p[1] + ((a[1] - p[1]) / u) * k)} Q${p[0]},${-p[1]} ${p[0] + ((b[0] - p[0]) / v) * k},${-(p[1] + ((b[1] - p[1]) / v) * k)}`;
  }); return `<path d="${d.join(' ')}Z" fill="${fill}" ${more}/>`;
};
const box = (a, b, c, d) => [[a, c], [b, c], [b, d], [a, d]];
const edge = (pts, r, w = 0.012) => round(pts, r, 'none', `stroke="#0f0" stroke-width="${w}"`);
const seam = (pts, w = 0.006, k = 0.6) => `<path d="${P(pts).slice(0, -1)}" fill="none" stroke="#0f0" stroke-opacity="${k}" stroke-width="${w}"/>`;
// "Skybus" as it is lettered on the aircraft, traced from G-BIHO side-on: it is not the lettering of the airline's newer mark. 595 to the metre; s, z: the foot of the S.
const skybus = (s, z, k = 1, c = '#1b4595', right = false) => {
  const line = (d) => `<path d="${d}" fill="none" stroke="${c}" stroke-width="47"/>`, fill = (d, f = c) => `<path d="${d}" fill="${f}"/>`, flag = (d, f) => `<path transform="translate(620 1118) scale(1.029 0.993) translate(-618 -1676)" d="${d}" fill="url(#${f})"/>`;
  return `<defs><clipPath id="big"><rect x="49" y="700" width="184" height="400"/></clipPath><clipPath id="small"><rect x="1248" y="840" width="156" height="260"/></clipPath><linearGradient id="sea" x1="0" x2="1"><stop offset="0" stop-color="#1b7fc4"/><stop offset="1" stop-color="#1c2f7c"/></linearGradient><linearGradient id="fire" x1="0" x2="1"><stop offset="0" stop-color="#d5202b"/><stop offset="1" stop-color="#8f1420"/></linearGradient></defs>
<g transform="translate(${s} ${-z}) scale(${(right ? -k : k) / 595} ${k / 595}) translate(${right ? -1410 : -48} -1078)"><g clip-path="url(#big)">${line('M250,802 C205,760 168,748 140,750 C95,752 70,785 73,822 C77,868 128,888 164,918 C203,950 219,975 217,1008 C214,1045 184,1059 148,1059 C108,1059 78,1045 28,998')}</g>${line('M314,735 V1078')}${fill('M338,958 L428,855 H488 L398,952 L505,1078 H442Z')}
${fill('M500,855 H557 L645,992 L616,1046Z')}${fill('M676,855 H732 L562,1192 H510Z')}${line('M782,740 V1077')}${line('M790,893 C825,870 855,867 880,874 C925,885 948,922 948,965 C948,1027 912,1061 858,1062 C834,1063 810,1061 782,1056')}
${line('M1037,858 V985 C1037,1040 1055,1062 1095,1062 C1130,1062 1165,1040 1187,1008')}${line('M1187,858 V1078')}<g clip-path="url(#small)">${line('M1422,908 C1380,881 1346,873 1325,876 C1287,881 1274,905 1278,926 C1285,958 1340,963 1369,990 C1396,1015 1386,1050 1355,1060 C1320,1070 1280,1060 1226,1026')}</g>
${flag('M740,1713 L812,1683 C880,1674 960,1686 1020,1708 L945,1745 C910,1715 830,1705 740,1713Z', 'sea')}${flag('M618,1762 L700,1729 C790,1718 860,1728 910,1760 L834,1799 C790,1765 710,1752 618,1762Z', 'sea')}${flag('M965,1760 L1038,1723 C1110,1735 1180,1731 1245,1723 L1199,1753 C1130,1762 1040,1764 965,1760Z', 'fire')}${flag('M857,1812 L930,1776 C1010,1783 1090,1780 1174,1769 L1129,1801 C1030,1814 940,1817 857,1812Z', 'fire')}</g>`; };

// draw(right): { paint, mask }. Both sides are drawn with the nose at the left; on the right one words are drawn mirrored, so that they read rightly once laid on.
const CRAFT = {};
export const TAIL = { white: '#f2f4f4', light: '#45ace0', royal: '#124ba6', orange: '#ec662b' };

// ---- the Twin Otter, from G-BIHO side-on at St Mary's and G-CEWM at Land's End. The photograph's heights were read against a level line 0.032 off hers: hence lift
CRAFT.twinotter = { long: 16, high: 6.2, draw: (right) => {
  const up = ([s, z]) => [s, z - 0.081 + 0.032 * s], U = (q) => q.map(up), T = TAIL, band = (c, top, bottom) => poly([...U(top), ...U(bottom).reverse()], c, `stroke="${c}" stroke-width="0.004"`);
  const le = [12.3, 1.8], E = 16.4;
  const a1 = [[13.5, 4.62], [13.95, 4.79], [15.58, 5.36], [E, 5.64]], a2 = [[13.3, 4.33], [13.8, 4.5], [14.05, 4.58], [14.3, 4.67], [14.55, 4.72], [14.8, 4.735], [15.1, 4.71], [15.4, 4.65], [15.7, 4.58], [E, 4.4]], a3 = [[13.3, 4.36], [13.73, 4.35], [14.6, 4.325], [15.66, 4.25], [E, 4.2]];
  const a4 = [[13.2, 3.9], [13.47, 3.82], [13.87, 3.72], [14.4, 3.83], [15.62, 4.09], [E, 4.25]], a5 = [[13.2, 3.9], [13.47, 3.82], [13.87, 3.72], [14.5, 3.52], [15.5, 3.2], [E, 2.9]], a6 = [[12.9, 3.285], [13.17, 3.28], [15.5, 3.15], [E, 3.1]], a7 = [[12.9, 3.285], [13.15, 3.25], [13.53, 3.18], [14.1, 2.99], [14.7, 2.76], [15.4, 2.52], [E, 2.15]], a8 = [[12.3, 2.54], [12.78, 2.53], [15.38, 2.44], [E, 2.4]];
  const belly = [[9.2, 2.64], [9.45, 2.575], [9.8, 2.49], [10.3, 2.36], [10.8, 2.23], [11.5, 2.07], [12.5, 1.76], [13.1, 1.555], [13.6, 1.37], [13.95, 1.22]];
  let paint = `<rect x="-1" y="-7" width="18" height="8" fill="${T.white}"/>` + poly([...U(belly), [E, 0.8], [E, 4], [12.3, 4], [12.2, 2.9], [9.2, 2.9]], T.royal);
  paint += band(T.light, a7, a8) + band(T.white, a6, a7) + band(T.orange, a5, a6) + band(T.light, a4, a5) + band(T.royal, a3, a4) + band(T.light, a2, a3) + band(T.white, a1, a2) + poly([...U(a1), [E, 6.3], [13.5, 6.3]], T.orange);
  paint += poly([[-0.5, 0], [0.36, 0], [0.38, 1.1], [0.36, 2.2], [-0.5, 2.2]], '#131416'); // the radome
  let mask = ''; const glass = (pts, r, rim = 0.035) => { paint += round(pts, r, '#14181b', `stroke="#33373b" stroke-width="${rim}"`); mask += round(pts, r, '#f00') + edge(pts, r, 0.014); };
  const z = (s, a) => up([s, a])[1];
  for (const [a, b] of [[3.79, 4.13], [4.34, 4.68], [5.22, 5.56], [5.76, 6.1], [6.25, 6.59], [6.81, 7.15]]) glass(box(a, b, 2.055, 2.395), 0.11);
  glass(box(8.48, 8.81, z(8.6, 1.94), z(8.6, 2.27)), 0.1);
  glass(U([[2.5, 2.175], [2.655, 2.175], [2.72, 2.43], [2.7, 2.45]]), 0.03, 0.02); glass(U([[2.69, 2.175], [3.03, 2.175], [3.17, 2.6], [2.95, 2.615]]), 0.04, 0.02);
  glass(U([[2.3, 2.315], [2.44, 2.28], [2.86, 2.66], [2.85, 2.73], [2.56, 2.71]]), 0.03, 0.025);
  mask += edge(U([[2.42, 2.12], [3.22, 2.12], [3.3, 2.66], [2.95, 2.66]]), 0.04, 0.008) + seam(U([[3.22, 2.12], [3.1, 1.95], [2.76, 1.44], [2.62, 1.43], [2.55, 1.6]])) + seam([[3.32, 0.8], [3.32, 2.9]]) + seam([[2.05, 0.8], [2.05, 2.5]]);
  mask += edge(box(0.66, 1.46, 1.16, 1.94), 0.05, 0.008); // the nose baggage door
  mask += edge(box(4.22, 4.8, 1.63, 2.45), 0.16, 0.008); // the emergency exits
  if (!right) { mask += edge(box(7.55, 8.32, z(8, 1.16), z(8, 2.5)), 0.02, 0.016) + edge(box(7.5, 8.37, z(8, 1.12), z(8, 2.54)), 0.02, 0.01); paint += edge(box(7.52, 8.345, z(8, 1.14), z(8, 2.52)), 0.02, 0.045).replace('#0f0', '#c9cccd'); }
  else mask += edge(box(7.55, 8.3, z(8, 1.16), z(8, 2.45)), 0.03, 0.014);
  mask += edge(box(9.46, 10.17, z(9.8, 1.13), z(9.8, 2.1)), 0.03, 0.007); // the rear baggage door
  for (const s of [5.15, 7.25, 9.02, 10.85, 12.45]) mask += seam([[s, 0.7], [s, 3]], 0.005, 0.45);
  mask += seam([[3.3, 1.6], [12.9, 2.02]], 0.004, 0.35) + seam([[3.3, 2.52], [9, 2.63]], 0.004, 0.35);
  for (const [s, a] of [[3.57, 1], [6.69, 1]]) for (const [x, y, dx, dy] of [[s, 1.91, 1, 1], [s + 0.62, 1.91, -1, 1], [s, 2.5, 1, -1], [s + 0.62, 2.5, -1, -1]]) paint += `<path d="M${x + dx * 0.08},${-y} L${x},${-y} L${x},${-(y + dy * 0.08)}" stroke="#b3202a" stroke-width="0.024" fill="none"/>`; // where to cut in an emergency
  paint += [[0.5, 1.63, 0.08, 0.035], [0.68, 1.33, 0.12, 0.014], [1.4, 1.28, 0.08, 0.014]].map(([s, y, w, h]) => `<rect x="${s}" y="${-y}" width="${w}" height="${h}" fill="#b3202a"/>`).join('');
  for (const [s, y] of [[3.82, 1.32], [7.13, 1.38]]) paint += `<circle cx="${s}" cy="${-y}" r="0.065" fill="#5d3b38"/><rect x="${s + 0.1}" y="${-y + 0.03}" width="0.09" height="0.06" fill="#16181a"/>`;
  // the rudder: its hinge, and the ribs pressed in it
  const hinge = [[14.53, 5.45], [14.5, 5.13], [15.02, 5.13], [14.93, 4.75], [14.42, 3.1], [14.33, 2.5], [14.28, 1.9], [14.2, 1.3]]; mask += seam(U(hinge), 0.02, 1);
  for (let k = 0; k < 44; k++) { const y = 1.78 + k * 0.081, te = 15.27 + (y - 1.68) * 0.145; if (y < 5.25) paint += `<path d="M${14.45 + Math.max(0, (y - 1.8) * 0.24)},${-up([14.9, y])[1]} L${te - 0.19},${-up([14.9, y])[1]}" stroke="#000" stroke-opacity=".17" stroke-width="0.014"/>`; }
  mask += seam(U([[15.11, 1.8], [15.6, 5.25]]), 0.01, 0.8);
  paint += skybus(3.748, 1.415, 1, '#1b4595', right); return { paint, mask };
} };

// ---- the Islander, from G-SSKY near enough side-on at Land's End. W turns a place on that photograph (squashed a tenth in height by its lens) into hers
CRAFT.islander = { long: 11.2, high: 4.6, draw: (right) => {
  const W = ([s, z]) => [s, (z - 0.38) / 0.9 + 0.37], U = (q) => q.map(W), T = TAIL, band = (c, top, bottom) => poly([...U(top), ...U(bottom).reverse()], c, `stroke="${c}" stroke-width="0.004"`), E = 11.3, F = 8.2;
  const a1 = [[F, 3.02], [9.65, 3.47], [10.6, 3.78], [E, 4]], a2 = [[F, 2.9], [9.5, 3.3], [9.7, 3.36], [9.9, 3.41], [10.2, 3.43], [10.6, 3.4], [E, 3.3]], a3 = [[F, 3.22], [9.42, 3.2], [10.6, 3.17], [E, 3.15]], a4 = [[F, 3.1], [9.25, 2.84], [9.5, 2.78], [10.6, 3.02], [E, 3.18]], a5 = [[F, 3.1], [9.25, 2.84], [9.5, 2.78], [10.55, 2.49], [E, 2.3]], a6 = [[F, 2.45], [10.55, 2.45], [E, 2.45]], a7 = [[F, 2.452], [9.05, 2.44], [9.3, 2.4], [9.8, 2.24], [10.55, 2.03], [E, 1.85]], a8 = [[F, 1.97], [10.5, 1.95], [E, 1.95]];
  let paint = `<rect x="-1" y="-5" width="13" height="6" fill="${T.white}"/>` + poly([...U([[7.45, 1.79], [7.6, 1.765], [8.2, 1.6], [8.8, 1.42], [9.3, 1.25], [9.55, 1.12]]), [E, 0.9], [E, 3], ...U([[8.7, 2.2], [8.55, 1.99], [7.5, 1.86]])], T.royal);
  paint += band(T.light, a7, a8) + band(T.white, a6, a7) + band(T.orange, a5, a6) + band(T.light, a4, a5) + band(T.royal, a3, a4) + band(T.light, a2, a3) + band(T.white, a1, a2) + poly([...U(a1), [E, 4.7], [F, 4.7]], T.orange);
  let mask = ''; const glass = (pts, r, rim = 0.03) => { paint += round(pts, r, '#14181b', `stroke="#3a3e42" stroke-width="${rim}"`); mask += round(pts, r, '#f00') + edge(pts, r, 0.012); };
  glass([[1.17, 1.345], [1.3, 1.27], [1.5, 1.25], [1.8, 1.25], [1.88, 1.6], [1.86, 1.72], [1.7, 1.77], [1.6, 1.72]], 0.08, 0.025); // the screen and the glass beside it
  glass([[2.02, 1.23], [2.56, 1.23], [2.63, 1.67], [2.1, 1.67]], 0.07); glass([[2.7, 1.23], [3.36, 1.23], [3.16, 1.67], [2.77, 1.67]], 0.07); glass([[4.63, 1.22], [5.12, 1.22], [5.12, 1.28], [4.86, 1.64], [4.63, 1.64]], 0.05);
  mask += seam([[1.79, 0.4], [1.98, 1.5], [1.9, 1.82]], 0.008) + seam([[2.66, 0.52], [2.72, 1.28], [2.7, 1.78]], 0.008) + seam([[1.85, 0.53], [2.66, 0.53]], 0.008);
  mask += (right ? seam([[2.72, 0.53], [3.45, 0.53], [3.5, 1.2]], 0.008) : '') + seam([[4.56, 0.53], [5.37, 0.53], [5.45, 0.95], [5.0, 1.68], [4.6, 1.68]], 0.01);
  mask += edge([[5.97, 1.05], [6.46, 1.17], [6.54, 1.7], [6.1, 1.7]], 0.05, 0.01); // the baggage door
  for (const [a, b] of [[0.4, 0.4], [5.55, 5.35], [8.03, 7.89]]) mask += seam([[a, 2], [b, 0.3]], 0.006, 0.5);
  mask += seam([[9.98, 4.3], [9.85, 3.1], [9.74, 1.95]], 0.018, 1) + seam([[10.44, 3.13], [10.47, 1.95]], 0.01, 0.8) + seam([[9.86, 4.05], [10.25, 4.05], [10.1, 3.6]], 0.01, 0.8);
  paint += `<rect x="4.4" y="-0.46" width="0.95" height="0.05" fill="#2a2c2e"/>`;
  paint += skybus(2.2, 0.68, 0.7, '#1b4595', right); return { paint, mask };
} };

// ---- the helicopter, from G-IOSH at Penzance: her colours are read off one photograph, taken from ahead of her left side, so the run of the stripes aft is less sure. FONTS: Bodoni Moda (open licence) has to be installed
CRAFT.s76 = { long: 13.4, high: 4.0, draw: (right) => {
  const sea = '#1190d6', navy = '#2b2f8c', smooth = (q) => { let d = `M${q[0][0]},${-q[0][1]}`; for (let i = 1; i < q.length - 1; i++) d += ` Q${q[i][0]},${-q[i][1]} ${i < q.length - 2 ? `${(q[i][0] + q[i + 1][0]) / 2},${-(q[i][1] + q[i + 1][1]) / 2}` : `${q[i + 1][0]},${-q[i + 1][1]}`}`; return d; };
  const sweep = (a, b, c) => `<path d="${smooth(a)} ${smooth([...b].reverse()).replace('M', 'L')}Z" fill="${c}"/>`;
  let paint = '<rect x="-1" y="-5" width="16" height="6" fill="#f3f4f5"/>', mask = ''; const glass = (pts, r, rim = 0.02, c = '#15191c') => { paint += round(pts, r, c, `stroke="#26292c" stroke-width="${rim}"`); mask += round(pts, r, '#f00') + edge(pts, r, 0.012); };
  paint += sweep([[2.2, 0.72], [3.0, 0.80], [3.8, 0.90], [4.5, 1.05], [5.05, 1.3], [5.38, 1.65], [5.5, 2.05]], [[2.2, 0.705], [3.0, 0.76], [3.8, 0.835], [4.5, 0.95], [5.1, 1.15], [5.5, 1.52], [5.66, 2.05]], sea) + sweep([[2.02, 0.645], [3.0, 0.745], [3.8, 0.815], [4.5, 0.93], [5.12, 1.13], [5.53, 1.5], [5.69, 2.05]], [[2.02, 0.64], [3.0, 0.68], [3.8, 0.73], [4.5, 0.82], [5.2, 1.02], [5.66, 1.4], [5.84, 2.05]], navy);
  paint += sweep([[3.45, 2.37], [4.1, 2.42], [4.45, 2.53], [4.7, 2.7], [4.8, 2.95]], [[3.45, 2.355], [4.1, 2.38], [4.5, 2.47], [4.8, 2.66], [4.92, 2.95]], sea) + sweep([[3.3, 2.335], [4.1, 2.36], [4.52, 2.45], [4.83, 2.65], [4.95, 2.95]], [[3.3, 2.33], [4.1, 2.31], [4.6, 2.38], [4.93, 2.6], [5.08, 2.95]], navy);
  glass([[1.23, 1.345], [1.45, 1.27], [1.67, 1.21], [1.78, 1.25], [2.22, 1.95], [2.2, 2.02], [2.0, 2.035], [1.9, 1.95]], 0.05, 0.02); // the screen
  glass([[1.86, 1.25], [2.6, 1.25], [2.72, 1.55], [2.74, 1.93], [2.4, 1.95], [2.25, 1.9]], 0.09); glass([[2.92, 1.27], [3.16, 1.27], [3.2, 1.86], [2.98, 1.86]], 0.06, 0.035); glass([[3.48, 1.25], [4.12, 1.25], [4.16, 1.88], [3.53, 1.88]], 0.07, 0.035); glass([[4.38, 1.3], [4.62, 1.3], [4.68, 1.8], [4.44, 1.8]], 0.05, 0.035);
  glass([[0.58, 0.78], [0.72, 0.66], [1.0, 0.64], [1.03, 1.06], [0.88, 1.08], [0.66, 0.98]], 0.13); glass([[1.09, 0.62], [1.22, 0.55], [1.42, 0.68], [1.54, 1.08], [1.1, 1.08]], 0.09); // windows by the pilots' feet
  mask += edge([[1.74, 0.53], [2.78, 0.53], [2.8, 1.3], [2.82, 2.02], [2.35, 2.04], [1.78, 1.2]], 0.1, 0.01) + edge([[3.34, 0.55], [4.28, 0.55], [4.26, 1.98], [3.42, 1.98]], 0.06, 0.012) + seam([[0.0, 0.85], [0.66, 0.8]], 0.016, 1) + seam([[0.56, 0.5], [0.66, 0.8], [0.6, 1.22]], 0.008);
  mask += seam([[7.94, 2.05], [7.06, 1.0], [7.06, 0.5]], 0.008) + seam([[10.6, 1], [10.6, 2]], 0.01) + seam([[2.3, 2.2], [7.4, 2.12]], 0.006, 0.7) + seam([[11.05, 1.25], [12.62, 3.4]], 0.014) + edge([[7.42, 0.72], [7.84, 0.72], [7.8, 1.02], [7.5, 1.02]], 0.03, 0.008);
  const words = (t, s, z, long, high, font, fill, more = '') => `<g transform="translate(${right ? s + long : s} ${-z}) scale(${right ? -0.01 : 0.01} 0.01)"><text font-family="${font}" font-size="${high * 100}" textLength="${long * 100}" lengthAdjust="spacingAndGlyphs" fill="${fill}" ${more}>${t}</text></g>`; // high: the size of the type
  paint += words('Penzance', 1.9, 0.86, 0.78, 0.24, 'Bodoni Moda', '#111', 'font-style="italic" font-weight="600"') + words('HELICOPTERS', right ? 1.98 : 2.24, 0.785, 0.33, 0.065, 'Liberation Sans Narrow', '#2b3568', 'font-style="italic"') + words('S', 6.02, 2.5, 0.08, 0.14, 'Liberation Serif', '#333a66') + words('TARSPEED', right ? 5.5 : 6.11, 2.5, 0.52, 0.11, 'Liberation Serif', '#333a66');
  return { paint, mask };
} };

for (const name of process.argv.slice(3).length ? process.argv.slice(3) : Object.keys(CRAFT)) {
  const { long, high, draw } = CRAFT[name];
  for (const side of ['left', 'right']) {
    const right = side === 'right', w = Math.round(long * DOTS), h = Math.round(high * DOTS), svg = (body, back) => Buffer.from(`<svg xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink" width="${w}" height="${h}" viewBox="0 ${-high} ${long} ${high}"><rect x="0" y="${-high}" width="${long}" height="${high}" fill="${back}"/>${body}</svg>`);
    const { paint, mask } = draw(right);
    await sharp(svg(paint, '#f2f4f4'), { limitInputPixels: false }).png().toFile(`${TO}/${name}_${side}.png`); await sharp(svg(mask, '#000'), { limitInputPixels: false }).png().toFile(`${TO}/${name}_${side}_mask.png`);
  }
  console.log(name, 'painted');
}

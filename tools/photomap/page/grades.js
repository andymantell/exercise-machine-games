// How each building in the game was made, graded by the photographs it was made from (Andy, 2027-01-01): for the colours on the map and in 3D, and the Worst buildings tab.
// built.json (built.py) has the closest photo behind each one made by hand: [tenths of a pixel to the metre on its clearest wall, P-number, 1 if from the air, 1 if little but the roof shows],
// or [0] where its photos show too little of it to measure. guesses.json lists those made with no photograph, to a likely style.
export const CLOSE = 150; // a window is then some 15 to 20 pixels across, so that its panes and frame can be made out. Of the photos from the air only a few low ones come so near
export const GRADES = [ // worst first
  { key: 'plain', name: 'Plain block', say: 'Nobody has modelled it yet. It is a simple block of about the right size, and its windows and doors are made up.' },
  { key: 'guess', name: 'Best guess', say: 'Modelled, but no photo shows it. It has a likely style, to put right when a photo turns up.' },
  { key: 'far', name: 'Distant photo', say: 'Modelled from photos taken far off or from the air. Its shape and colours come from them, but small details are guessed.' },
  { key: 'near', name: 'Close photo', say: 'Modelled from a photo close enough to see its windows clearly. Any side no photo shows is still guessed.' },
];
const wall = (row) => Math.max(...row.slice(0, 4));

// t: a building of map.json; photos: those that show it, the clearest first (covers.js `gather`); how: { built, made, guesses }, made being the ids made by hand as the page was built
export function gradeOf(t, photos, { built, made, guesses }) {
  if (!t?.r || t.q === undefined || t.k === 'quay') return null; // not a building, or left out of the game
  if (guesses.has(t.i)) return 'guess';
  const b = built[t.i]; if (b) return b[0] >= CLOSE && !b[3] ? 'near' : 'far';
  return !made.has(t.i) ? 'plain' : photos?.length && wall(photos[0].row) >= CLOSE ? 'near' : 'far'; // made since built.py was last run: by the photos there are
}
// The closest photo there is, if it is near enough and not what the building was made from: then it waits for Claude, and not for another photo.
export function better(t, grade, photos, { built }, name) {
  if (!grade || grade === 'near' || !photos?.length || wall(photos[0].row) < CLOSE) return '';
  const p = name(photos[0].photo); return built[t.i]?.[1] && p === `P${built[t.i][1]}` ? '' : p || 'a photo';
}
// What the grade rests on, in a sentence. linked: photos joined to it by hand that are not worked out yet.
export function because(t, grade, photos, how, name, linked = []) {
  const b = how.built[t.i], by = better(t, grade, photos, how, name), best = photos?.[0], far = best && Math.max(...best.row) >= 25;
  if (grade === 'plain') return by ? `${by} shows it close, so it only waits to be modelled.` : far ? `The best photo so far is ${name(best.photo)}, which ${wall(best.row) ? 'is a distant one' : 'shows only its roof'}.` : linked.length ? `${linked.map(name).filter(Boolean).slice(0, 3).join(', ') || 'A photo'} may show it, but how close is not worked out yet.` : 'No photo of it yet.';
  const more = by ? ` ${by} may show it closer, for Claude to look at.` : '';
  if (grade === 'guess') return `No photo was used.${more}`;
  if (!b) return 'Modelled since the grades were last worked out.';
  if (!b[1]) return `The photos it was made from show only a little of it.${more}`;
  return `The closest photo it was made from is P${b[1]}${b[2] ? ', taken from the air' : ''}${b[3] ? ', which shows little but its roof' : ''}.${more}`;
}
// The list. Worst grade first, and in each grade those that show most from a race. pick: a grade, or '' for where a new photo would help.
export function listOf(things, grade, waits, pick) {
  const rank = Object.fromEntries(GRADES.map((g, i) => [g.key, i])), shows = (t) => (t.q ? (t.o || 0) / t.q : 0);
  const fits = (g, t) => (pick ? g === pick : g && g !== 'near' && !waits(t));
  return things.map((t) => [t, grade(t)]).filter(([t, g]) => fits(g, t)).sort((a, b) => rank[a[1]] - rank[b[1]] || shows(b[0]) - shows(a[0]) || (b[0].s || 0) - (a[0].s || 0)).map((e) => e[0]);
}

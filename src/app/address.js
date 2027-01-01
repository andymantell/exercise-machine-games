// The page's address holds the game as it stands, so that a copied one brings the same view back, here or for someone else (Andy, 2026-12-29).
// What the switches mean, and which are left out: docs/debug-tools.md, "The address".

// The switches: they come from ?a=b, or from #a=b as some hosts keep only the hash.
export function readSwitches({ search, hash }) {
  const q = new URLSearchParams(search);
  for (const [k, v] of new URLSearchParams(hash.slice(1))) if (!q.has(k)) q.set(k, v);
  return q;
}

// The switches written here, by the rowing and by the explorer: one list, as people go from the one to the other and what only the first knows is not to trail along.
// Any other that the page was opened with stays as it was.
const OWN = ['go', 'row', 'mode', 'race', 'year', 'gig', 'level', 'others', 'true', 'seed', 'sea', 'tide', 'date', 'time', 'lifeboats', 'session', 'nowarm', 'steady', 'int', 'age',
  'around', 'scene', 'at', 'story', 'height', 'kept', 'fly', 'pace', 'panel', 'cam', 'auto', 'near'];
const REST = 250, LONG = 2000; // ms: how often it is looked at; and between two writes while something goes on changing, as browsers allow only so many

// The address's query. query: what the page was opened with, a URLSearchParams. now: the switches as things stand; undefined, null and '' are left out.
export function addressOf(query, now) {
  const all = new URLSearchParams([...query].filter(([k]) => !OWN.includes(k) && !(k in now)));
  for (const [k, v] of Object.entries(now)) if (v !== undefined && v !== null && v !== '') all.set(k, v);
  return `${all}`.replaceAll('%2C', ',').replaceAll('%3A', ':').replaceAll('%40', '@'); // these are safe as they are, and easier to read
}

// Writes it as things change, once they rest or every other second, over the same entry in the browser's history. now(): the switches.
// Does nothing in someone else's frame. Returns { leave(now) }, which loads the page afresh at other switches.
export function keepAddress(query, now) {
  const own = window.top === window, at = (s) => `${location.pathname}${s ? `?${s}` : ''}`;
  let last = null, wrote = own ? location.search.slice(1) : null, when = 0;
  if (own) setInterval(() => {
    const s = addressOf(query, now()), still = s === last, t = performance.now(); last = s;
    if (s === wrote || !(still || t - when > LONG)) return;
    wrote = s; when = t;
    try { history.replaceState(history.state, '', at(s)); } catch (e) { console.warn('the address:', e.message); }
  }, REST);
  return { leave: (other) => { if (own) location.assign(at(addressOf(query, other))); else location.reload(); } };
}

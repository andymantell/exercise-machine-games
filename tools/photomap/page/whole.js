// The whole of a large collection. One read of the page's store holds 1,000 documents at most, so it is read in parts, split by the value of a field
// that every document has, and put together again: `next` hears of it only when every part has come, and it is from the cache if any part is.
// A part that fills up is cut in two by itself, and again until none is full, so a collection can grow without anyone touching this file.
export const MOST = 1000;
// Where the parts start out. They only save the page a few reads as it opens: a good cut leaves about 500 in each part.
export const NUMBERS = [800, 1600, 2400, 3200, 4000]; // photos and covers, by `no`
export const PHOTOS = ['b', 'fl5', 'j', 'p1', 'p3', 'p6', 'tc12', 'tc13', 'tc14', 'tc15', 'tc16', 'u']; // links, by the id of their `photo`: p724, tc1403, fl589... or letters made up by the store

// Where to cut a full part: three quarters of the way up what came of it, so that the lower half has room to grow and there are few parts (the page may
// have 64 reads open at once). The cut must be above the lowest value, or nothing is cut off; undefined if they all have the same one.
export function cutOf(values) {
  const v = [...values].sort((a, b) => (a < b ? -1 : a > b ? 1 : 0)), at = v[Math.floor(v.length * 0.75)];
  return at > v[0] ? at : v.find((x) => x > v[0]);
}

// full(): a part is full and can't be cut, as all of it has one value of the field, so some may be missing.
export function whole(collection, field, cuts, next, error, full = () => {}) {
  let parts = [], over = false;
  const read = (from, to) => {
    const part = { snap: null, stop: null, gone: false };
    part.end = () => { part.gone = true; part.stop?.(); };
    part.start = () => {
      let q = collection; if (from !== undefined) q = q.where(field, '>=', from); if (to !== undefined) q = q.where(field, '<', to);
      part.stop = q.limit(MOST).onSnapshot((s) => {
        if (part.gone) return;
        if (s.docs.length >= MOST) {
          const cut = cutOf(s.docs.map((d) => d.data()[field]));
          if (cut !== undefined) { const two = [read(from, cut), read(cut, to)]; parts = parts.flatMap((p) => (p === part ? two : [p])); part.end(); for (const p of two) p.start(); return; }
          full();
        }
        part.snap = s; if (parts.some((p) => !p.snap)) return;
        next({ docs: parts.flatMap((p) => p.snap.docs), metadata: { fromCache: parts.some((p) => p.snap.metadata?.fromCache) } });
      }, (e) => { if (!part.gone && !over) error(e); });
      if (part.gone) part.stop?.(); // it was cut before it had anything to stop
    };
    return part;
  };
  parts = [undefined, ...cuts].map((from, i) => read(from, cuts[i])); for (const p of [...parts]) p.start();
  return () => { over = true; for (const p of parts) p.end(); };
}

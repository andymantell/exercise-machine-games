// The whole of a large collection. One read of the page's store holds 1,000 documents at most, so it is read in parts, split by the value of a field
// that every document has, and put together again: `next` hears of it only when every part has come, and it is from the cache if any part is.
export const MOST = 1000;
export const NUMBERS = [800, 1600, 2400, 3200, 4000]; // photos and covers, by `no`
export const PHOTOS = ['c', 'g', 'p2', 'p3', 'p4', 'p5', 'p6', 'p7', 'p8', 'p9', 'q']; // links, by the id of their `photo`: p724 or letters made up by the store

// full(part): a part has reached the most it can hold, so some may be missing and it wants cutting finer.
export function whole(collection, field, cuts, next, error, full = () => {}) {
  const parts = new Array(cuts.length + 1).fill(null);
  const stops = parts.map((_, i) => {
    let q = collection; if (i) q = q.where(field, '>=', cuts[i - 1]); if (i < cuts.length) q = q.where(field, '<', cuts[i]);
    return q.limit(MOST).onSnapshot((s) => {
      parts[i] = s; if (s.docs.length >= MOST) full(i); if (parts.some((p) => !p)) return;
      next({ docs: parts.flatMap((p) => p.docs), metadata: { fromCache: parts.some((p) => p.metadata?.fromCache) } });
    }, error);
  });
  return () => stops.forEach((f) => f?.());
}

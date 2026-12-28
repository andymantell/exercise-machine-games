// Conversations with Claude, kept in a page's own store: the comments in the game (comment.js, review.js) and on the photo
// map (tools/photomap/page/comments.js). How they are kept and answered: docs/debug-tools.md.
const two = (n) => String(n).padStart(2, '0');
export const stamp = (d) => `${d.getFullYear()}-${two(d.getMonth() + 1)}-${two(d.getDate())}_${two(d.getHours())}${two(d.getMinutes())}${two(d.getSeconds())}`;
export const blobOf = (canvas, type) => new Promise((yes, no) => canvas.toBlob((b) => (b ? yes(b) : no(new Error('no picture'))), type, 0.9));
export const day = (at) => new Date(at).toLocaleString('en-GB', { day: 'numeric', month: 'short', hour: '2-digit', minute: '2-digit' });

const replies = (c) => Object.values(c.replies ?? {}).sort((a, b) => (a.at < b.at ? -1 : 1));

// Everything said in a comment, oldest first: Andy's own words, then the replies from both sides.
export const said = (c) => [{ who: 'andy', at: c.at, text: c.text, picture: c.picture, build: c.build }, ...replies(c)];

// 'look': Claude spoke last, so it is for Andy to look at. 'waiting': for Claude. 'done': Andy is happy with it.
export const stateOf = (c) => (c.state === 'done' ? 'done' : said(c).at(-1).who === 'claude' ? 'look' : 'waiting');
export const PILES = [['look', 'Claude has answered'], ['waiting', 'Waiting for Claude'], ['done', 'Done']];

// Where to look: at the last box Andy drew in it.
export const spotOf = (c) => replies(c).filter((r) => r.box).at(-1) ?? c;

// A box from a screen of one shape on a screen of another: the camera sees the same height on both.
export function reshape([l, t, r, b], [w, h], [W, H]) {
  const k = w / h / (W / H), x = (v) => 0.5 + (v - 0.5) * k;
  return [x(l), t, x(r), b];
}

export class Talk {
  // anchor: the element that the comments which wake Claude are pinned to.
  constructor(anchor) {
    this.anchor = anchor;
    // On claude.ai the page has somewhere to keep them and a way to wake Claude; anywhere else each of these is null.
    const use = (n) => (window.claude?.use ? window.claude.use(n).catch(() => null) : Promise.resolve(null));
    this.home = Promise.all(['db', 'assets', 'comments'].map(use)).then(([db, assets, talk]) => (this.here = { db, assets, talk }));
  }

  // Says something to Claude in a comment on the page, all of a visit's in one thread. Whether it was told.
  async wake(text) {
    const { talk } = this.here ?? {};
    try {
      if (!talk || await talk.canSendToClaude() !== 'available') return false;
      const to = this.thread ? { threadId: this.thread } : { anchor: await talk.anchorFor(this.anchor) };
      this.thread = (await talk.sendToClaude({ ...to, text: text.slice(0, 1200) })).threadId;
      return true;
    } catch (e) { console.warn('comment: Claude was not told', e); this.thread = null; return false; }
  }

  // Replies are kept by the time they were made, so that one from each side at once both stay. A reply opens a comment again. also: other fields to set.
  add(id, key, reply, also = {}) { return this.here.db.doc(`comments/${id}`).update({ ...also, state: 'open', replies: { [key]: { who: 'andy', ...reply } } }); }

  // A reply in words alone. Gives whether Claude was told.
  async answer(id, reply, key) {
    const [told] = await Promise.all([this.wake(`Reply on comment ${id}: ${reply.text}`), this.add(id, key, reply)]);
    return told;
  }
}

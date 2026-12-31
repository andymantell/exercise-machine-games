// A page left open while a newer build goes live: the files it has not fetched yet are gone from the site, so whatever loads late
// (the photo button) fails until the page is loaded again.

/** Whether the site now serves another build than this page's. false when it cannot be asked, as with no net. script: this page's own main script. */
export async function outOfDate(script, { page = location.href.split(/[?#]/)[0], ask = fetch } = {}) {
  try {
    const r = await ask(page, { cache: 'no-store' }); if (!r.ok) return false;
    return !(await r.text()).includes(script.split(/[?#]/)[0].split('/').pop());
  } catch { return false; }
}

/** Offers to load the newer build. to: the address to go to, or null to load this one again. */
export function offerReload(words, button, to = null) {
  document.getElementById('newer')?.remove();
  const box = Object.assign(document.createElement('div'), { id: 'newer' }), p = Object.assign(document.createElement('p'), { textContent: words }), row = document.createElement('div');
  box.setAttribute('role', 'alertdialog'); box.setAttribute('aria-label', 'The game has been updated');
  const add = (text, act) => { const b = Object.assign(document.createElement('button'), { className: 'small', type: 'button', textContent: text }); b.addEventListener('click', act); row.append(b); return b; };
  const go = add(button, () => (to ? location.assign(to) : location.reload())); add('Not now', () => box.remove());
  box.append(p, row); document.body.append(box); go.focus();
}

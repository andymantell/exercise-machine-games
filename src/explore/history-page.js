// One place's page as HTML. Every statement carries where it comes from, straight under it, and the sources are listed in full at the end.
const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c]);
const link = (url, words) => `<a href="${esc(url)}" target="_blank" rel="noopener">${esc(words)}</a>`;

// The statements of a place, wherever they stand in it: what test/history.test.js checks.
export const statements = (place) => [...place.sections.flatMap((s) => s.parts.flatMap((p) => p.versions ?? [p])), ...place.links];

// places: everything a link can lead to, chapters too. A chapter stands nowhere, so there is only reading it.
export function pageHtml(place, sources, places) {
  const go = (to) => `${to.at ? 'Go to' : 'Read'} ${esc(to.at ? to.name : to.name.replace(/^\d+\. /, ''))}`;
  const cite = (from) => `<cite>${from.map(({ source, where }) => link(sources[source].url, sources[source].short) + (where ? `, ${esc(where)}` : '')).join('; ')}</cite>`;
  const quotes = (from) => from.filter((f) => f.quote).map((f) => `<blockquote>“${esc(f.quote)}”</blockquote>`).join('');
  const said = ({ says, from }) => `<p>${esc(says)}</p>${quotes(from)}${cite(from)}`;
  const part = (p) => (p.differ ? `<div class="part differ"><b>${esc(p.differ)} The sources differ.</b><ul>${p.versions.map((v) => `<li>${said(v)}</li>`).join('')}</ul></div>`
    : p.ours ? `<div class="part ours"><b>Our own working, not a source's</b>${said({ says: p.ours, from: p.from })}</div>`
      : `<div class="part">${said(p)}</div>`);
  const used = [...new Set([...statements(place).flatMap((s) => s.from.map((f) => f.source))])];
  const entry = (id, note) => { const s = sources[id]; return `<li>${esc(s.by)}${s.year ? `, ${s.year}` : ''}. ${link(s.url, s.title)}. ${note ? esc(note) : `${esc(s.rights)}.`.replace('..', '.')}</li>`; };
  return [
    ...place.sections.map((s) => `<h3>${esc(s.title)}</h3>${s.parts.map(part).join('')}`),
    place.links.length ? `<h3>${place.at ? 'Linked places' : 'Read on'}</h3>${place.links.map((l) => `<div class="part">${said(l)}<button type="button" class="go" data-go="${esc(l.to)}">${go(places.find((q) => q.id === l.to))}</button></div>`).join('')}` : '',
    place.missing.length ? `<h3>Not found yet</h3><p>We have found no source that says:</p><ul class="missing">${place.missing.map((m) => `<li>${esc(m)}</li>`).join('')}</ul>` : '',
    `<h3>Sources</h3><ol>${used.map((id) => entry(id)).join('')}${(place.more ?? []).map((m) => entry(m.source, m.says)).join('')}</ol>`,
  ].join('');
}

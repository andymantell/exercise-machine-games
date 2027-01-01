// Puts a finished, committed and tested branch on main in one go: merges main in (merge.mjs), pushes, opens the pull request and merges it, and goes round again when another branch got there first.
// Usage: node tools/scenery/land.mjs "Title" BODY.md. If merge.mjs leaves files to you, put them right, `git add` them and run this again: it finds the pull request it opened.
import { execFileSync, spawnSync } from 'node:child_process';
import { existsSync, readFileSync } from 'node:fs';
import { dirname } from 'node:path';
import { fileURLToPath } from 'node:url';

const here = dirname(fileURLToPath(import.meta.url)), merge = [`${here}/.merge.mjs`, `${here}/merge.mjs`].find(existsSync); // .merge.mjs: main's newest, where a branch is older (photo-tools' land.sh puts it there)
const [title, body] = process.argv.slice(2); if (!title || !body || !existsSync(body)) { console.log('Usage: node tools/scenery/land.mjs "Title" BODY.md'); process.exit(1); }
const git = (...a) => execFileSync('git', a, { stdio: ['ignore', 'pipe', 'pipe'] }).toString().trim(), stop = (why) => { console.log(why); process.exit(1); }, wait = (s) => new Promise((r) => setTimeout(r, s * 1000));
const branch = git('branch', '--show-current'), repo = git('remote', 'get-url', 'origin').match(/([^/:]+\/[^/]+?)(\.git)?$/)[1];
const gh = (...a) => { const r = spawnSync('gh', ['api', ...a], { maxBuffer: 1 << 26 }); let d = {}; try { d = JSON.parse(r.stdout); } catch { d = { message: `${r.stdout}${r.stderr}`.trim() }; } return { ok: !r.status, d }; };
if (!branch || branch === 'main') stop('Not on a branch of your own.');

const start = Date.now(); let number = 0;
for (let go = 1; go <= 12; go++) {
  const m = spawnSync('node', [merge], { stdio: 'inherit' }); if (m.status) process.exit(1);
  const p = spawnSync('git', ['push', '-u', 'origin', branch]); if (p.status) stop(`${p.stderr}\nThe push was refused, and nothing is merged. If the branch on GitHub holds only what is on main already: git push --force-with-lease -u origin ${branch}, then run this again.`);
  const head = git('rev-parse', 'HEAD'); if (!git('diff', '--name-only', 'origin/main', head)) stop('Nothing here that main has not got.');
  if (!number) {
    const open = gh(`repos/${repo}/pulls?state=open&head=${repo.split('/')[0]}:${branch}`); number = open.ok && open.d[0]?.number;
    if (!number) { const made = gh(`repos/${repo}/pulls`, '-f', `title=${title}`, '-f', `head=${branch}`, '-f', 'base=main', '-f', `body=${readFileSync(body, 'utf8')}`); if (!made.ok) stop(`No pull request: ${made.d.message}`); number = made.d.number; }
  }
  // GitHub takes a few seconds to see a push, and says no meanwhile: only if main has moved is there anything to merge again. sha: never an older state of the branch.
  for (let ask = 0; ask < 10; ask++) {
    const r = gh('-X', 'PUT', `repos/${repo}/pulls/${number}/merge`, '-f', 'merge_method=squash', '-f', `sha=${head}`);
    if (r.ok && r.d.merged) { console.log(`Merged: pull request ${number}, ${r.d.sha.slice(0, 7)}, ${Math.round((Date.now() - start) / 1000)} s, ${go === 1 ? 'first go' : `${go} goes`}. https://github.com/${repo}/pull/${number}`); process.exit(0); }
    git('fetch', 'origin', 'main'); if (spawnSync('git', ['merge-base', '--is-ancestor', 'origin/main', 'HEAD']).status) { console.log('Another branch got there first: going round again.'); break; }
    if (ask === 9) stop(`Pull request ${number} is open but GitHub will not merge it: ${r.d.message}`); await wait(2 + ask);
  }
  await wait(Math.random() * 3);
}
stop(`Pull request ${number} is open; main moved every time. Run this again.`);

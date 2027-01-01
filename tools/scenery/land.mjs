// Puts a finished, committed and tested branch on main in one go: merges main in (merge.mjs), pushes, opens the pull request and merges it, and goes round again when another branch got there first.
// Usage: node tools/scenery/land.mjs "Title" BODY.md. If merge.mjs leaves files to you, put them right, `git add` them and run this again: it finds the pull request it opened.
// Before anything is pushed it looks whether two houses gave different parts of the kit one name, which would stop the live site from building, and names the one to change. That alone, without landing: node tools/scenery/land.mjs --check
import { execFileSync, spawnSync } from 'node:child_process';
import { existsSync, readFileSync, readdirSync } from 'node:fs';
import { dirname } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

const here = dirname(fileURLToPath(import.meta.url)), merge = [`${here}/.merge.mjs`, `${here}/merge.mjs`].find(existsSync); // .merge.mjs: main's newest, where a branch is older (photo-tools' land.sh puts it there)
const [title, body] = process.argv.slice(2), only = title === '--check'; if (!only && (!title || !body || !existsSync(body))) { console.log('Usage: node tools/scenery/land.mjs "Title" BODY.md'); process.exit(1); }
const git = (...a) => execFileSync('git', a, { stdio: ['ignore', 'pipe', 'pipe'] }).toString().trim(), stop = (why) => { console.log(why); process.exit(1); }, wait = (s) => new Promise((r) => setTimeout(r, s * 1000));
const branch = git('branch', '--show-current'), repo = git('remote', 'get-url', 'origin').match(/([^/:]+\/[^/]+?)(\.git)?$/)[1];
const gh = (...a) => { const r = spawnSync('gh', ['api', ...a], { maxBuffer: 1 << 26 }); let d = {}; try { d = JSON.parse(r.stdout); } catch { d = { message: `${r.stdout}${r.stderr}`.trim() }; } return { ok: !r.status, d }; };

// What is wrong with the kit as it stands after main came in, or null. Seconds, where the tests take a minute: names first, as they can be told plainly, then whether every house still loads.
function wrong() {
  const top = git('rev-parse', '--show-toplevel'), KIT = 'src/scenery/kit/', all = [], onMain = (f) => { const r = spawnSync('git', ['show', `origin/main:${f}`], { maxBuffer: 1 << 26 }); return r.status ? '' : r.stdout.toString(); };
  for (const file of readdirSync(`${top}/${KIT}`).filter((f) => f.endsWith('.js'))) {
    const theirs = new Set(onMain(KIT + file).split('\n')); readFileSync(`${top}/${KIT}${file}`, 'utf8').split('\n').forEach((text, i) => { const q = text.match(/^(export )?(?:const|let|function\*?|class) (\w+)/); if (q) all.push({ name: q[2], out: !!q[1], file, line: i + 1, yours: !theirs.has(text) }); });
  }
  const say = []; for (const p of all.filter((v, i) => all.findIndex((w) => w.name === v.name && (w.file === v.file || (w.out && v.out))) !== i)) {
    const same = all.filter((w) => w.name === p.name && (w.file === p.file || (w.out && p.out))), at = (w) => `${KIT}${w.file}:${w.line}`, mine = same.find((w) => w.yours) ?? p;
    say.push(`Two parts are called ${p.name}: ${same.map(at).join(' and ')}. Change the name of ${mine.yours ? 'yours' : 'the newer'}, ${at(mine)}, there${mine.out ? ' and where your house imports it' : ' and where that file uses it'}; or, if they do the same, take yours out.`);
  }
  if (say.length) return `${[...new Set(say)].join('\n')}\nThen: node tools/kit/index.mjs, commit, and run this again. Nothing was pushed.`;
  const load = spawnSync('node', ['--input-type=module', '-e', `await import(${JSON.stringify(pathToFileURL(`${top}/src/scenery/made/index.js`).href)})`], { cwd: top }); // leftover marks of a merge, a part that is gone under its old name
  return load.status ? `The houses don't load since main came in, so the live site would not build. Put this right, commit, and run this again. Nothing was pushed.\n${load.stderr.toString().split('\n').slice(0, 8).join('\n')}` : null;
}
if (only) { const why = wrong(); if (why) stop(why); console.log('Every part has a name of its own, and every house loads.'); process.exit(0); }
if (!branch || branch === 'main') stop('Not on a branch of your own.');

const start = Date.now(); let number = 0;
for (let go = 1; go <= 12; go++) {
  const m = spawnSync('node', [merge], { stdio: 'inherit' }); if (m.status) process.exit(1);
  const why = wrong(); if (why) stop(why);
  const p = spawnSync('git', ['push', '-u', 'origin', branch]); if (p.status) stop(`${p.stderr}\nThe push was refused, and nothing is merged. If the branch on GitHub holds only what is on main already: git push --force-with-lease -u origin ${branch}, then run this again.`);
  const head = git('rev-parse', 'HEAD'); if (!git('diff', '--name-only', 'origin/main', head)) stop('Nothing here that main has not got.');
  if (!number) {
    const open = gh(`repos/${repo}/pulls?state=open&head=${repo.split('/')[0]}:${branch}`); number = open.ok && open.d[0]?.number;
    if (!number) { const made = gh(`repos/${repo}/pulls`, '-f', `title=${title}`, '-f', `head=${branch}`, '-f', 'base=main', '-f', `body=${readFileSync(body, 'utf8')}`); if (!made.ok) stop(`No pull request: ${made.d.message}`); number = made.d.number; }
  }
  // GitHub takes a few seconds to see a push, and says no meanwhile: only if main has moved is there anything to merge again. sha: never an older state of the branch. Main is looked at before each try, as GitHub would also merge onto a main that nobody has checked this branch against.
  for (let ask = 0; ask < 10; ask++) {
    git('fetch', 'origin', 'main'); if (spawnSync('git', ['merge-base', '--is-ancestor', 'origin/main', 'HEAD']).status) { console.log('Another branch got there first: going round again.'); break; }
    const r = gh('-X', 'PUT', `repos/${repo}/pulls/${number}/merge`, '-f', 'merge_method=squash', '-f', `sha=${head}`);
    if (r.ok && r.d.merged) { console.log(`Merged: pull request ${number}, ${r.d.sha.slice(0, 7)}, ${Math.round((Date.now() - start) / 1000)} s, ${go === 1 ? 'first go' : `${go} goes`}. https://github.com/${repo}/pull/${number}`); process.exit(0); }
    if (ask === 9) stop(`Pull request ${number} is open but GitHub will not merge it: ${r.d.message}`); await wait(2 + ask);
  }
  await wait(Math.random() * 3);
}
stop(`Pull request ${number} is open; main moved every time. Run this again.`);

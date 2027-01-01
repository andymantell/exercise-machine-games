// Brings main into a modelling branch and puts right by itself what two houses made at once always clash over: the files that are built (trees, hedges, paths, walls, ground, own.gen.js, rests.gen.js, docs/kit/settings.md), and lists that both added lines to (KEEP).
// Usage: node tools/scenery/merge.mjs [BRANCH, origin/main if left out]. Commit your work first. land.mjs runs this for you, then pushes and merges. If it names files it leaves to you, put those right, `git add` them, and run it again.
import { execFileSync, spawnSync } from 'node:child_process';
import { existsSync, mkdtempSync, readFileSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { fileURLToPath } from 'node:url';
import { FILES, bytesOf, changed, difference, rowsOf } from './own.mjs';

const root = fileURLToPath(new URL('../../', import.meta.url)), BASE = 'tools/scenery/base/', REST = 'src/scenery/made/rests.gen.js', CAMPS = 'src/scenery/made/camps.gen.js', FLUES = 'src/scenery/made/flues.gen.js', SETTINGS = 'docs/kit/settings.md';
const BUILT = [...FILES, 'cover.png', 'ground.webp'].map((n) => `public/scenery/${n}`).concat('src/scenery/made/own.gen.js', `${BASE}ground.sum`, REST, CAMPS, FLUES, SETTINGS);
// Lists where a line of theirs and a line of yours at the same spot are simply both wanted. Code is not among them: that is for whoever wrote it to read. Only the kit's families are (src/scenery/kit/),
// where two houses each add a part at the end; two parts of one name there fail in test/kit.test.js, and their import lines take every name of either side.
const KEEP = (f) => /^docs\/.*\.md$/.test(f) || /^src\/scenery\/kit\/\w+\.js$/.test(f) || ['tools/scenery/lettering.py', 'src/scenery/made/letters.gen.js'].includes(f);
const git = (...a) => execFileSync('git', a, { cwd: root, maxBuffer: 1 << 28 }), words = (...a) => git(...a).toString().trim(), clashing = () => words('diff', '--name-only', '--diff-filter=U').split('\n').filter(Boolean);
const run = (...a) => execFileSync('node', a, { cwd: root, stdio: ['ignore', 'pipe', 'inherit'] }).toString().trim().split('\n').at(-1);

const merging = existsSync(words('rev-parse', '--path-format=absolute', '--git-path', 'MERGE_HEAD'));
if (!merging) {
  if (words('status', '--porcelain', '-uno')) { console.log('Commit your work first.'); process.exit(1); }
  const other = process.argv[2] ?? 'origin/main'; if (other.startsWith('origin/')) git('fetch', 'origin', other.slice(7));
  const r = spawnSync('git', ['merge', '--no-commit', '--no-ff', other], { cwd: root }); if (r.status && !clashing().length) { console.log(`${r.stdout}${r.stderr}`); process.exit(1); }
  if (!existsSync(words('rev-parse', '--path-format=absolute', '--git-path', 'MERGE_HEAD'))) { console.log('Nothing new in', other); process.exit(0); }
}
// The import lines of a part of the kit on both sides made one list, every name either side takes, which then stands in all versions alike, so that only the parts themselves are left to merge.
const IMPORT = /^import (?:\{ (.*) \}|(\w+)) from '(.*)';\n/gm;
function imported(versions) {
  const from = new Map(), whole = new Set(); for (const v of versions) for (const [line, names, , file] of v.matchAll(IMPORT)) if (names) from.set(file, new Set([...(from.get(file) ?? []), ...names.split(', ')])); else whole.add(line);
  const list = [...whole, ...[...from].map(([file, names]) => `import { ${[...names].join(', ')} } from '${file}';\n`)].join(''); return (text) => { let first = true; return text.replace(IMPORT, () => { const put = first ? list : ''; first = false; return put; }); };
}
// Both sides' lines where each only added some; null if either changed or took out a line that was there.
function added(file) {
  const d = mkdtempSync(`${tmpdir()}/merge-`), names = [2, 1, 3].map((k) => `${d}/${k}`); let was; try { was = [2, 1, 3].map((k) => git('show', `:${k}:${file}`).toString()); } catch { return null; }
  const one = file.endsWith('.js') ? imported([was[0], was[2]]) : (text) => text; names.forEach((f, i) => writeFileSync(f, one(was[i])));
  let ok = true; const text = spawnSync('git', ['merge-file', '-p', '--diff3', ...names], { maxBuffer: 1 << 28 }).stdout.toString().replace(/^<{7} .*\n([^]*?)^\|{7} .*\n([^]*?)^={7}\n([^]*?)^>{7} .*\n/gm, (_, ours, before, theirs) => { if (before) ok = false; return theirs + ours; });
  return ok ? text : null;
}
const mine = [];
for (const file of clashing()) {
  const n = file.slice(BASE.length);
  if (BUILT.includes(file)) git('checkout', '--theirs', '--', file); // built again below
  else if (file.startsWith(BASE) && FILES.includes(n)) { // both changed what everything is built from: the rows of each
    const [was, ours, theirs] = [1, 2, 3].map((k) => rowsOf(n, git('show', `:${k}:${file}`))), both = changed(theirs.rows, difference(was.rows, ours.rows)); writeFileSync(root + file, bytesOf(n, { ...theirs, rows: both.rows })); if (both.lost) console.log(`${file}: ${both.lost} rows that you took out or changed, they did too`);
  } else { const text = KEEP(file) ? added(file) : null; if (text === null) { mine.push(file); continue; } writeFileSync(root + file, text); console.log(`${file}: their lines and yours are both in`); }
  git('add', '--', file);
}
if (mine.length) { console.log(`Yours to put right, then git add and run this again:\n  ${mine.join('\n  ')}`); process.exit(1); }
// Main changed the built files themselves, as was done before there was own/: what it changed goes into base/, which they are built from.
const theirs = words('rev-parse', 'MERGE_HEAD'), was = words('merge-base', 'HEAD', 'MERGE_HEAD'), touched = (...p) => words('diff', '--name-only', was, theirs, '--', ...p).split('\n').filter(Boolean);
if (!touched(BASE, 'tools/scenery/own/').length) for (const file of touched(...BUILT.slice(0, 6))) {
  const n = file.split('/').at(-1), base = root + BASE + n, at = (c) => git('show', `${c}:${file}`);
  if (FILES.includes(n)) { const now = rowsOf(n, readFileSync(base)), both = changed(now.rows, difference(rowsOf(n, at(was)).rows, rowsOf(n, at(theirs)).rows)); writeFileSync(base, bytesOf(n, { ...now, rows: both.rows })); if (both.lost) console.log(`${file}: ${both.lost} rows it took out are not in base/`); } else writeFileSync(base, at(theirs));
  git('add', '--', BASE + n); console.log(`${file}: changed on main itself, taken into base/`);
}
console.log('own.mjs:', run('tools/scenery/own.mjs')); console.log('rest.mjs:', run('tools/close/rest.mjs')); console.log('flues.mjs:', run('tools/scenery/flues.mjs')); run('tools/kit/index.mjs');
git('add', '--', ...BUILT); git('commit', '--no-edit'); console.log(`Merged: ${words('log', '-1', '--format=%h %s')}. Push and merge: your own tests passing once is enough, another house's merge needs no second run.`);

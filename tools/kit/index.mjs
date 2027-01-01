// Writes docs/kit/settings.md: every part of the kit with all its settings and what they are when left out, read from the source, and every plant and piece of furniture. `node tools/kit/index.mjs`; test/kit.test.js says when it is old.
import { readFileSync, writeFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';

const at = (p) => fileURLToPath(new URL(`../../${p}`, import.meta.url)), read = (p) => readFileSync(at(`src/scenery/${p}`), 'utf8');
// The settings of a function whose brackets open at i: all up to the bracket that closes them.
const args = (s, i) => { let deep = 0; for (let j = i; j < s.length; j++) { if ('({['.includes(s[j])) deep++; else if (')}]'.includes(s[j]) && !--deep) return s.slice(i, j + 1).replace(/\s+/g, ' ').replace(/^\((?:m, )?/, '(').replaceAll('LOOK.', '').replaceAll('PAINTS.', ''); } return ''; };
const parts = (file) => { const s = read(file); return [...s.matchAll(/^export (?:function (\w+)|const (\w+) = )(?=\()/gm)].filter((q) => q[1] || /^\([^;]*?\) =>/.test(s.slice(q.index + q[0].length, q.index + q[0].length + 700))).map((q) => `- \`${q[1] ?? q[2]}${args(s, q.index + q[0].length)}\``).join('\n'); };
const methods = (file, name) => { const s = read(file), from = s.indexOf(`export class ${name}`), body = s.slice(from, s.indexOf('\n}', from)); return [...body.matchAll(/^ {2}(\w+)(?=\()/gm)].filter((q) => q[1] !== 'constructor').map((q) => { const line = body.slice(q.index, body.indexOf('\n', q.index)); return `- \`${q[1]}${args(body, q.index + q[0].length)}\`${/\{ \/\/ /.test(line) ? `: ${line.split('{ // ')[1]}` : ''}`; }).join('\n'); };
const plants = () => { const s = read('garden.js'), from = s.indexOf('PLANTS = {'), body = s.slice(from, s.indexOf('\n};', from)); return [...body.matchAll(/^ {2}(\w+)\(/gm)].map((q) => { const line = body.slice(q.index, body.indexOf('\n', q.index)), note = line.match(/ \/\/ (.*)$/); return note ? `- \`${q[1]}\`: ${note[1]}` : `\`${q[1]}\``; }); };

export function text() {
  const all = plants(), noted = all.filter((l) => l.startsWith('- ')), bare = all.filter((l) => !l.startsWith('- '));
  return `# The kit's settings
Made by \`node tools/kit/index.mjs\` from the source. Do not edit. What each part is for: [parts.md](parts.md). \`f\` is a Frame (u along the wall, o out of it, y up), sizes are metres, what stands after \`=\` holds when you say nothing. Look for the part's name here before opening its file.

## On the maker: \`m.wall(f, ...)\` (parts.js)
${methods('parts.js', 'Maker')}

## kit.js: \`window(m, f, ...)\`
${parts('kit.js')}

## recipes.js, finishes ([recipes.md](recipes.md))
${parts('recipes.js')}

## kit-villa.js
${parts('kit-villa.js')}

## kit-gothic.js
${parts('kit-gothic.js')}

## kit-outdoor.js
${parts('kit-outdoor.js')}

## drywall.js and garden.js
${parts('drywall.js')}
${parts('garden.js')}

## A frame (parts.js)
${methods('parts.js', 'Frame')}

## Plants and furniture for \`garden\` rows (garden.js)
${bare.join(', ')}

${noted.join('\n')}
`;
}
if (process.argv[1] === fileURLToPath(import.meta.url)) { const t = text(); writeFileSync(at('docs/kit/settings.md'), t); console.log(t.length, 'letters'); }

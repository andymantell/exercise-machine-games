// Writes src/air/regs.gen.js from the NAME_regs.json that air.py leaves in a folder.   node tools/air/regs.mjs FOLDER
import { readFile, writeFile } from 'node:fs/promises';
const from = process.argv[2] ?? '/tmp/air'; let out = '';
for (const n of ['twinotter', 'islander', 's76']) { const r = JSON.parse(await readFile(`${from}/${n}_regs.json`, 'utf8')); out += `  ${n}: {\n${Object.entries(r).map(([k, v]) => `    ${k}: [${v.flat().map((x) => +x.toFixed(3)).join(', ')}],\n`).join('')}  },\n`; }
await writeFile(new URL('../../src/air/regs.gen.js', import.meta.url), `// Made by tools/air/regs.mjs: where each aircraft wears her registration, a grid of 11 by 4 places a hair off her skin in the order it is read: [x, y, z] of each, one row after another from the bottom.\nexport default {\n${out}};\n`);

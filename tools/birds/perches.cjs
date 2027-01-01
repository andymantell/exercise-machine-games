// Where birds can stand, off what the game draws: writes public/scenery/perches.json. With `npm run dev` running:  node tools/birds/perches.cjs [only names with these letters]
// Run it again when quays, roofs or rocks where birds stand have changed much. About twenty minutes for all; those not asked for are kept, and MISSING=1 does only those not done yet. Change no source file meanwhile: the page would load again.
const { chromium } = require('playwright'), { readFileSync, writeFileSync, existsSync } = require('fs'), { resolve } = require('path');
(async () => {
  const { ROCKS, TOWN, SHORES } = await import('../../src/scenery/birds-where.js'), { Heights } = await import('../../src/scilly/heights.js'), only = process.argv[2], file = resolve(__dirname, '../../public/scenery/perches.json'), old = existsSync(file) ? JSON.parse(readFileSync(file)) : { places: {} }, out = { about: 'Made by tools/birds/perches.cjs: where birds stand. places: x, z in 5 cm and y in cm from the place, and 1 where it is level all round. shores: a spot at the edge and the way down it.', places: old.places, shores: {} };
  const save = () => writeFileSync(file, JSON.stringify(out));
  const map = await Heights.load(async (f) => new Response(readFileSync(resolve(__dirname, '../../public/scilly', f)))); map.maxFine = 999;
  for (const [name, , x, z] of SHORES) { // the nearest of the edge, and the way the beach slopes there
    await map.want(x, z, 320); let best = null; for (let r = 0; r < 300 && !best; r += 5) for (let a = 0; a < 6.28; a += 0.3) { const X = x + r * Math.cos(a), Z = z + r * Math.sin(a), h = map.at(X, Z); if (h < 0.1 || h > 0.9) continue; const gx = map.at(X + 20, Z) - map.at(X - 20, Z), gz = map.at(X, Z + 20) - map.at(X, Z - 20), l = Math.hypot(gx, gz); if (l / 40 > 0.015 && l / 40 < 0.18) { best = [Math.round(X), Math.round(Z), Math.round((-gx / l) * 100) / 100, Math.round((-gz / l) * 100) / 100]; break; } }
    if (!best) throw new Error(`no edge at ${name}`); out.shores[name] = best;
  }
  save();
  const jobs = [...ROCKS.map(([n, x, z, r, ...pairs]) => ({ n, x, z, r, kind: 'rocks', most: Math.min(110, 14 + Math.round(pairs.reduce((a, b) => a + b, 0) * 0.9)) })), ...TOWN.map(([n, x, z, r, b, kind]) => ({ n, x, z, r, kind, most: Object.values(b).reduce((a, c) => a + c, 0) * 3 }))].filter((j) => (only ? j.n.includes(only) : !process.env.MISSING || !out.places[j.n]));
  const run = async (mine) => {
    const b = await chromium.launch({ args: ['--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist'] }), p = await b.newPage({ viewport: { width: 320, height: 200 } }); p.on('pageerror', (e) => console.log('pageerror:', e.message));
    await p.goto(`${process.env.URL || 'http://localhost:5173/'}explore.html?go&shot&detail=1&birds=0&dt=0.03`); await p.waitForFunction(() => window.__ready || window.__error, null, { timeout: 600000 });
    while (mine.length) {
      const j = mine.shift(), t = Date.now(), k = j.r > 260 ? 2 : 1, half = j.r / k, spots = []; let found = 0;
      for (let u = 0; u < k; u++) for (let v = 0; v < k; v++) { const c = [j.x + (k > 1 ? (u * 2 - 1) * half : 0), j.z + (k > 1 ? (v * 2 - 1) * half : 0), half]; const q = await p.evaluate(async ([a, o]) => (await import('/tools/birds/perches-page.js')).perches(a, o), [c, { kind: j.kind, most: Math.ceil(j.most / (k * k) * (k > 1 ? 1.3 : 1)), reach: half * (k > 1 ? 1.5 : 1) }]); spots.push(...q.spots); found += q.found; }
      out.places[j.n] = spots.flatMap(([x, z, y, f]) => [Math.round((x - j.x) * 20), Math.round((z - j.z) * 20), Math.round(y * 100), f]); save(); console.log(j.n, `${spots.length} of ${j.most}, from ${found}; y ${Math.min(...spots.map((s) => s[2]))} to ${Math.max(...spots.map((s) => s[2]))}; ${((Date.now() - t) / 1000).toFixed(0)} s`);
    }
    await b.close();
  };
  await Promise.all([run(jobs), run(jobs), run(jobs)]);
})();

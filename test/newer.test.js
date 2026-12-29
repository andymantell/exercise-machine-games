import test from 'node:test';
import assert from 'node:assert/strict';
import { outOfDate } from '../src/app/newer.js';

const site = (html, ok = true) => ({ page: 'https://x.test/', ask: async () => ({ ok, text: async () => html }) }), mine = 'https://x.test/assets/index-AAA.js';

test('a page is out of date once the site names another main script', async () => {
  assert.equal(await outOfDate(mine, site('<script src="./assets/index-BBB.js">')), true);
  assert.equal(await outOfDate(mine, site('<script src="./assets/index-AAA.js">')), false);
});

test('with no net, or a site that is down, it does not claim there is a newer one', async () => {
  assert.equal(await outOfDate(mine, { page: 'https://x.test/', ask: async () => { throw new TypeError('Failed to fetch'); } }), false);
  assert.equal(await outOfDate(mine, site('gone', false)), false);
});

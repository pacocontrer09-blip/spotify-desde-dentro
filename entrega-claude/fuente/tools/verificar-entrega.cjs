const assert = require('node:assert/strict');
const { pathToFileURL } = require('node:url');
const path = require('node:path');
const { chromium } = require(process.env.PLAYWRIGHT_PATH || 'playwright');

async function run() {
  const url = pathToFileURL(path.resolve(process.argv[2])).href;
  const browser = await chromium.launch({ channel: 'chrome', headless: true, args: ['--disable-webgl'] });
  try {
    for (const viewport of [{ width: 1366, height: 768 }, { width: 390, height: 844 }]) {
      const page = await browser.newPage({ viewport, reducedMotion: 'reduce' });
      const errors = [];
      page.on('pageerror', error => errors.push(error.message.slice(0, 300)));
      page.on('console', message => { if (message.type() === 'error') errors.push(message.text().slice(0, 300)); });
      await page.goto(url);
      await page.locator('.slide h1').first().waitFor({ timeout: 12000 }).catch(error => {
        throw new Error('Arranque: ' + errors.join(' / ') + ' ' + error.message);
      });
      await page.evaluate(() => document.fonts.ready);
      for (let i = 0; i < 26; i++) {
        const sec = page.locator('.slide:not(.leaving)');
        assert.equal(await page.locator('#counter').innerText(), (i + 1) + ' / 26');
        assert.equal(await sec.locator('[data-step]').count(), 0);
        if (i < 25) assert.ok(await sec.locator('footer em').innerText());
        if (i === 4) assert.equal(await sec.locator('.node, .exchanges > div').count(), 7);
        if (i === 24) assert.equal((await sec.locator('h1').textContent()).toLowerCase(),'gracias');
        if (i === 25) {
          assert.ok(await sec.locator('a[href^=https]').count() > 20);
          assert.equal(await page.locator('.static-screen').count(), 1);
        }
        const bad = await sec.evaluate(el => {
          const stage = el.getBoundingClientRect();
          return [...el.querySelectorAll('h1, .deck-lead, li, .art-list, .network, .foot, .bibliography')].filter(node => {
            const r = node.getBoundingClientRect();
            return r.bottom > stage.bottom + 1 || r.right > stage.right + 1 || r.top < stage.top - 1;
          }).map(node => node.className || node.tagName);
        });
        assert.deepEqual(bad, [], 'Desborde en diapositiva ' + (i + 1));
        if (i < 25) await page.locator('#btn-next').click();
      }
      await page.keyboard.press('Home');
      await page.keyboard.press('ArrowRight');
      assert.equal(await page.locator('#counter').innerText(), '2 / 26');
      assert.deepEqual(errors, []);
      await page.close();
      console.log(viewport.width + 'px: 26 pantallas, navegación, ponentes, mapa y referencias correctos.');
    }
    const motion = await browser.newPage();
    await motion.goto(url + '#23');
    await motion.locator('#btn-next').click();
    await motion.waitForTimeout(1500);
    assert.equal(await motion.locator('.slide').count(), 1);
    assert.equal(await motion.locator('.closing .ch').count(), 7);
    await motion.locator('#btn-next').click();
    assert.equal(await motion.locator('.static-screen .references-slide').count(), 1);
    assert.equal(await motion.locator('.leaving').count(), 0);
    console.log('Cierre animado y corte a referencias verificados.');
  } finally {
    await browser.close();
  }
}
run().catch(error => { console.error(error.message); process.exitCode = 1; });

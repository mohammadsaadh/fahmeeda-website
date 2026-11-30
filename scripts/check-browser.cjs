const assert = require('node:assert/strict');
const { mkdir } = require('node:fs/promises');
const { chromium } = require('playwright');

async function check() {
  const browser = await chromium.launch();
  try {
    await mkdir('screenshots', { recursive: true });
    for (const width of [390, 1440]) {
      const page = await browser.newPage({ viewport: { width, height: 900 } });
      const errors = [];
      page.on('pageerror', error => errors.push(error.message));
      for (const route of ['/', '/services/', '/services/technical-seo/', '/services/answer-engine-optimization/', '/services/ai-search-visibility/', '/case-studies/', '/blog/', '/about/', '/contact/']) {
        await page.goto('http://localhost:4173' + route, { waitUntil:'domcontentloaded' });
        assert.equal(await page.locator('h1').count(), 1, route);
        assert(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth + 1), route + ' overflows at ' + width);
        if (route === '/' || route === '/contact/') {
          await page.screenshot({ path:'screenshots/' + width + (route === '/' ? '-home' : '-contact') + '.png' });
        }
      }
      await page.goto('http://localhost:4173/services/technical-seo/');
      await page.getByRole('link', { name:'Discuss this engagement' }).click();
      await page.waitForFunction(() => document.querySelector('[name="contact_service"]')?.value === 'seo');
      assert.match(await page.getByRole('link',{name:'Choose a time'}).getAttribute('href'), /^https:\/\//);
      assert.deepEqual(errors, []);
      await page.close();
    }
  } finally {
    await browser.close();
  }
}
check().catch(error => { console.error(error); process.exitCode = 1; });

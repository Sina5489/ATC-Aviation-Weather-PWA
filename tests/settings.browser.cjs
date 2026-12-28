const { chromium } = require('playwright');
const assert = require('node:assert/strict');

(async () => {
  const browser = await chromium.launch({ headless: true });
  const errors = [];
  const translationRequests = [];
  try {
    const context = await browser.newContext({ timezoneId: 'Europe/Amsterdam', locale: 'en-NL', serviceWorkers: 'block' });
    const page = await context.newPage();
    page.on('pageerror', error => errors.push(error.message));
    page.on('request', request => {
      const url = request.url();
      if (url.startsWith('https://translate.googleapis.com/')) {
        const parsed = new URL(url);
        translationRequests.push({ target: parsed.searchParams.get('tl'), source: parsed.searchParams.get('q') || '' });
      }
    });
    await page.route('**/*', async route => {
      const url = route.request().url();
      if (url.startsWith('https://translate.googleapis.com/')) {
        const parsed = new URL(url);
        const source = parsed.searchParams.get('q') || '';
        return route.fulfill({ status: 200, contentType: 'application/json', headers: { 'access-control-allow-origin': '*' }, body: JSON.stringify([[[ 'translated:' + source ]]]) });
      }
      if (url.startsWith('http://127.0.0.1:4173/') || url.startsWith('https://cdn.jsdelivr.net/')) return route.continue();
      return route.abort();
    });
    for (const file of ['atc-weather-app.html', 'index.html']) {
      await page.goto('http://127.0.0.1:4173/' + file, { waitUntil: 'domcontentloaded' });
      await page.waitForSelector('#btn-open-settings');
      await page.waitForFunction(() => typeof window.getRegionalAirportIcaos === 'function');
      await page.waitForTimeout(1200);
      assert.equal(await page.locator('#btn-open-settings').count(), 1, file + ': settings gear exists');
      assert.equal(await page.evaluate(() => document.documentElement.lang), 'en', file + ': English is the default language');
      const airports = await page.locator('#quick-chips-wrapper').innerText();
      assert.match(airports, /EHAM/, file + ': Amsterdam airport is suggested');
      assert.match(airports, /EHRD/, file + ': Rotterdam airport is suggested');
      await page.locator('#btn-open-settings').click();
      await page.waitForSelector('#atc-settings-modal.show');
      assert.equal(await page.locator('a[href="mailto:abbaspakdel3@gmail.com"]').count(), 1);
      assert.equal(await page.locator('a[href="https://t.me/abbaspakdel"]').count(), 1);
      assert.equal(await page.locator('a[href="tel:+989194366232"]').count(), 1);
      await page.locator('#atc-language-search').fill('Persian');
      await page.locator('.atc-language-option').filter({ hasText: 'Persian' }).click();
      await page.waitForFunction(() => document.documentElement.lang === 'fa' && document.documentElement.dir === 'rtl');
      assert.equal(await page.locator('body').evaluate(el => getComputedStyle(el).direction), 'rtl');
      await page.waitForRequest(request => {
        const url = new URL(request.url());
        return url.hostname === 'translate.googleapis.com' && url.searchParams.get('tl') === 'fa';
      }, { timeout: 8000 });
      assert.ok(translationRequests.some(item => item.target === 'fa'), file + ': translation service called for Persian');
      await page.locator('#atc-language-search').fill('Dutch');
      await page.locator('.atc-language-option').filter({ hasText: 'Dutch' }).click();
      await page.waitForFunction(() => document.documentElement.lang === 'nl' && document.documentElement.dir === 'ltr');
      assert.equal(await page.locator('body').evaluate(el => getComputedStyle(el).direction), 'ltr');
      assert.equal(await page.evaluate(() => localStorage.getItem('atc_language')), 'nl');
      await page.reload({ waitUntil: 'domcontentloaded' });
      await page.waitForFunction(() => document.documentElement.lang === 'nl');
      console.log('PASS ' + file + ': settings, contact links, Amsterdam airport suggestions, Persian RTL, Dutch LTR, saved language');
      await page.evaluate(() => localStorage.clear());
    }
    if (errors.length) { console.error('Browser page errors:', errors); process.exitCode = 1; }
    else console.log('PASS: no uncaught browser JavaScript errors');
  } finally { await browser.close(); }
})().catch(error => { console.error(error); process.exitCode = 1; });
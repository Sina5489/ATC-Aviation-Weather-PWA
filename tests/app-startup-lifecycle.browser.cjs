const { chromium } = require('playwright');
const assert = require('node:assert/strict');

(async () => {
  const browser = await chromium.launch({ headless: true });
  try {
    for (const file of ['atc-weather-app.html', 'index.html']) {
      const context = await browser.newContext({ serviceWorkers: 'block' });
      const page = await context.newPage();
      const lifecycle = [];
      page.on('close', () => lifecycle.push('close'));
      page.on('crash', () => lifecycle.push('crash'));
      page.on('framenavigated', frame => {
        if (frame === page.mainFrame()) lifecycle.push('navigate:' + frame.url());
      });
      await page.addInitScript(() => {
        const original = window.close.bind(window);
        window.close = function (...args) {
          console.error('[lifecycle] window.close called', new Error().stack);
          return undefined;
        };
        window.addEventListener('pagehide', e => console.error('[lifecycle] pagehide', e.persisted));
        window.addEventListener('unload', () => console.error('[lifecycle] unload'));
        window.__nativeClose = original;
      });
      await page.route('**/*', route => {
        const url = route.request().url();
        if (url.startsWith('http://127.0.0.1:4173/') || url.startsWith('https://cdn.jsdelivr.net/')) return route.continue();
        return route.abort();
      });
      await page.goto('http://127.0.0.1:4173/' + file, { waitUntil: 'domcontentloaded' });
      await page.waitForTimeout(1200);
      assert.equal(page.isClosed(), false, file + ': app remains open for 1.2 seconds after startup; lifecycle=' + JSON.stringify(lifecycle));
      assert.equal(await page.locator('#btn-open-settings').count(), 1, file + ': settings UI exists');
      console.log('PASS app startup lifecycle: ' + file);
      await context.close();
    }
  } finally {
    await browser.close();
  }
})().catch(error => { console.error(error); process.exitCode = 1; });

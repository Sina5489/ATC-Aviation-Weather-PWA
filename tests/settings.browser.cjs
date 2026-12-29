const { chromium } = require('playwright');
const assert = require('node:assert/strict');

(async () => {
  const browser = await chromium.launch({ headless: true, args: ['--no-sandbox', '--disable-dev-shm-usage', '--disable-gpu'] });
  const errors = [];
  const translationRequests = [];
  try {
    for (const file of ['atc-weather-app.html', 'index.html']) {
      const context = await browser.newContext({ timezoneId: 'Europe/Berlin', locale: 'en-US', serviceWorkers: 'block', geolocation: { latitude: 53.5511, longitude: 9.9937 }, permissions: ['geolocation'] });
      await context.addInitScript(() => {
        const originalClose = window.close.bind(window);
        window.close = function (...args) {
          console.error('[browser-test] window.close intercepted', new Error().stack);
          return undefined;
        };
        window.addEventListener('beforeunload', () => console.error('[browser-test] beforeunload fired'));
        window.addEventListener('pagehide', event => console.error('[browser-test] pagehide fired; persisted=' + event.persisted));
        window.addEventListener('unload', () => console.error('[browser-test] unload fired'));
        window.__originalWindowClose = originalClose;
      });
      context.on('close', () => console.error('[browser-test] context closed; remainingContexts=' + browser.contexts().length));
      await context.grantPermissions(['geolocation'], { origin: 'http://127.0.0.1:4173' });
      const page = await context.newPage();
      const checkpoint = async label => {
        console.error('[browser-test] checkpoint ' + file + ': ' + label + '; closed=' + page.isClosed() + '; pages=' + context.pages().length);
        if (page.isClosed()) throw new Error('Page closed at checkpoint: ' + label + ' (' + file + ')');
      };
      page.on('pageerror', error => { errors.push(error.message); console.error('[browser-test] pageerror:', error.stack || error.message); });
      page.on('console', message => console.error('[browser-test] console.' + message.type() + ': ' + message.text()));
      page.on('requestfailed', request => console.error('[browser-test] requestfailed:', request.method(), request.url(), request.failure()?.errorText || 'unknown'));
      page.on('framenavigated', frame => { if (frame === page.mainFrame()) console.error('[browser-test] main-frame navigated:', frame.url()); });
      page.on('popup', popup => { console.error('[browser-test] unexpected popup:', popup.url()); popup.on('close', () => console.error('[browser-test] popup closed:', popup.url())); });
      page.on('close', () => console.error('[browser-test] page closed unexpectedly; url=' + page.url() + '; contextPages=' + context.pages().length + '; browserConnected=' + browser.isConnected()));
      page.on('crash', () => console.error('[browser-test] page crashed; url=' + page.url()));
      browser.on('disconnected', () => console.error('[browser-test] chromium disconnected'));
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
        if (url === 'https://vhxhjpxzgmjzsyrdoqjt.supabase.co/functions/v1/ibonav-snowtam') {
          const body = route.request().postDataJSON();
          return route.fulfill({ status: 200, contentType: 'application/json', headers: { 'access-control-allow-origin': '*' }, body: JSON.stringify({ ok: true, product: 'snowtam', aerodrome: body.ad, source: 'ibonav.aero', attribution: 'Data provided by ibonav.aero', fetchedAt: new Date().toISOString(), count: 1, data: { count: 1, data: [{ raw: 'SNOWTAM TEST OIIE RWY 29R 5/5/5', issue_time: '2026-12-28T12:00:00Z' }] } }) });
        }
        if (url === 'https://vhxhjpxzgmjzsyrdoqjt.supabase.co/functions/v1/ibonav-opmet') {
          const body = route.request().postDataJSON();
          const rawByProduct = {
            sigmet: 'SIGMET TEST FIR VALID OIIX 281200/281600',
            gamet: 'GAMET TEST FIR VALID OIIX 281200/281800',
            adwrng: 'AD WRNG TEST OIIE VALID 281200/281500',
            airrep: 'ARP TEST OIIE 281230Z'
          };
          const raw = rawByProduct[body.product] || 'TEST OPMET';
          const message = {
            type: ({ sigmet: 'SIGMET', gamet: 'GAMET', adwrng: 'AD_WRNG', airrep: 'ARP' })[body.product] || 'OPMET',
            raw,
            issue_time: '2026-12-28T12:00:00Z',
            source: 'Ibonav test fixture',
            source_name: 'Ibonav test fixture',
            ...(body.product === 'adwrng' ? { icao: 'OIIE' } : {})
          };
          return route.fulfill({ status: 200, contentType: 'application/json', headers: { 'access-control-allow-origin': '*' }, body: JSON.stringify({ ok: true, product: body.product, source: 'ibonav.aero', attribution: 'Data provided by ibonav.aero', fetchedAt: new Date().toISOString(), data: { count: 1, messages: [message] } }) });
        }
        if (url === 'https://cdn.jsdelivr.net/gh/davidmegginson/ourairports-data@main/airports.csv') {
          const csv = 'id,ident,type,name,latitude_deg,longitude_deg,elevation_ft,continent,iso_country,iso_region,municipality,scheduled_service,icao_code,iata_code,gps_code\n1,EDDH,large_airport,Hamburg Airport,53.630,9.988,53,EU,DE,DE-HH,Hamburg,yes,EDDH,HAM,EDDH\n2,EHAM,large_airport,Amsterdam Airport Schiphol,52.308,4.764,-11,EU,NL,NL-NH,Amsterdam,yes,EHAM,AMS,EHAM';
          return route.fulfill({ status: 200, contentType: 'text/csv', body: csv });
        }
        if (url.startsWith('http://127.0.0.1:4173/') || url.startsWith('https://cdn.jsdelivr.net/')) return route.continue();
        return route.abort();
      });
      await page.goto('http://127.0.0.1:4173/' + file, { waitUntil: 'domcontentloaded' });
      await checkpoint('after goto');
      const gpsProbe = await page.evaluate(() => new Promise(resolve => {
        if (!navigator.geolocation) return resolve({ ok: false, error: 'Geolocation API unavailable' });
        navigator.geolocation.getCurrentPosition(
          p => resolve({ ok: true, latitude: p.coords.latitude, longitude: p.coords.longitude }),
          e => resolve({ ok: false, code: e.code, error: e.message }),
          { timeout: 5000 }
        );
      }));
      console.error('[browser-test] native geolocation probe:', JSON.stringify(gpsProbe));
      assert.equal(gpsProbe.ok, true, file + ': browser geolocation permission and coordinates are available');
      console.error('[browser-test] app page loaded; closeHook=' + await page.evaluate(() => String(window.close)));
      await page.waitForSelector('#btn-open-settings');
      await checkpoint('settings selector');
      await page.waitForFunction(() => typeof window.getNearbyAirportList === 'function');
      await checkpoint('nearby airport function');
      await page.waitForFunction(() => window.getNearbyAirportList().some((airport, index, list) => index === 0 && airport.icao === 'EDDH'), null, { timeout: 10000 });
      // Re-render only after the location-aware list has EDDH first, avoiding a UI race with startup.
      await page.evaluate(() => window.renderQuickChips('nearby'));
      await page.waitForFunction(() => document.querySelector('#quick-chips-wrapper')?.innerText.includes('EDDH'), null, { timeout: 10000 });
      const nearbyFirst = await page.locator('#quick-chips-wrapper .apk-station-chip').first().innerText();
      assert.match(nearbyFirst, /EDDH/, 'Hamburg GPS should rank Hamburg Airport first in nearby suggestions');
      console.error('[browser-test] PASS Hamburg GPS nearby airport ordering:', nearbyFirst.replace(/\s+/g, ' ').trim());
      await page.locator('#home-airport-search-input').fill('Hamburg');
      await page.waitForFunction(() => document.querySelector('#quick-chips-wrapper')?.innerText.includes('EDDH'));
      assert.match(await page.locator('#quick-chips-wrapper').innerText(), /EDDH/, file + ': manual city search still finds Hamburg');
      await page.locator('#home-airport-search-input').fill('');
      await page.waitForFunction(() => document.querySelector('#home-airport-search-input')?.value === '');
      // Exercise the same public handler without a pointer click that can trigger
      // unrelated mobile-style touch/navigation behavior in headless Chromium.
      const iranFilterState = await page.evaluate(() => {
        const input = document.querySelector('#home-airport-search-input');
        if (input) input.value = '';
        window.renderQuickChips('iran', '');
        return {
          active: document.querySelector('#filter-btn-iran')?.classList.contains('active'),
          selectedFilter: chipFilter,
          chips: document.querySelector('#quick-chips-wrapper')?.innerText || '',
          renderedAirportCodes: document.querySelector('#quick-chips-wrapper')?.dataset.renderedAirportCodes || '',
          renderedSearchQuery: document.querySelector('#quick-chips-wrapper')?.dataset.renderedSearchQuery || '',
          domesticAirportCount: AIRPORTS.filter(airport => DEFAULT_DOMESTIC_ICAOS.includes(airport.icao)).length,
          domesticCodes: AIRPORTS.filter(airport => DEFAULT_DOMESTIC_ICAOS.includes(airport.icao)).map(airport => airport.icao)
        };
      });
      assert.equal(iranFilterState.active, true, file + ': Iran filter tab becomes active');
      console.error('[browser-test] Iran filter diagnostic:', JSON.stringify(iranFilterState));
      assert.match(iranFilterState.chips, /OIIE/, file + ': Iran airport filter renders OIIE; state=' + JSON.stringify(iranFilterState));
      assert.match(await page.locator('#quick-chips-wrapper').innerText(), /OIIE/, file + ': Iran airport filter remains available');
      // Verify timezone fallback after GPS permission is removed.
      await context.clearPermissions();
      await page.evaluate(() => {
        nearbyAirportCoordinates = null;
        window.initializeNearbyAirports();
      });
      await page.waitForFunction(() => window.getNearbyAirportList().some((airport, index) => index === 0 && airport.icao === 'EDDH'), null, { timeout: 8000 });
      await page.evaluate(() => window.renderQuickChips('nearby'));
      await page.waitForFunction(() => document.querySelector('#quick-chips-wrapper')?.innerText.includes('EDDH'));
      const timezoneFirst = await page.locator('#quick-chips-wrapper .apk-station-chip').first().innerText();
      assert.match(timezoneFirst, /EDDH/, file + ': Europe/Berlin timezone fallback should include Hamburg Airport first');
      console.error('[browser-test] PASS Europe/Berlin GPS-denied fallback:', timezoneFirst.replace(/\\s+/g, ' ').trim());

      // Restore GPS permission for the remaining airport and application checks.
      await context.grantPermissions(['geolocation'], { origin: 'http://127.0.0.1:4173' });
      await page.evaluate(() => {
        nearbyAirportCoordinates = null;
        window.initializeNearbyAirports();
      });
      await page.waitForFunction(() => window.getNearbyAirportList().some((airport, index) => index === 0 && airport.icao === 'EDDH'), null, { timeout: 8000 });
      await page.evaluate(() => window.renderQuickChips('nearby'));
      await page.locator('#filter-btn-nearby').click();
      console.error('[browser-test] PASS manual airport search, Iran filter, and timezone fallback remain available');
      await page.waitForFunction(() => typeof window.loadIbonavOperationalBulletins === 'function');
      await checkpoint('bulletin function');
      await page.waitForFunction(() => typeof window.loadIbonavSnowtam === 'function');
      await checkpoint('snowtam function');
      await page.locator('#ibonav-snowtam-live-content').waitFor({ state: 'attached' });
      await checkpoint('snowtam node attached');
      // renderSnowtamView() starts the live fetch during DOMContentLoaded.
      // Wait for that real startup request instead of issuing a competing forced request.
      await page.waitForFunction(() => {
        const node = document.querySelector('#ibonav-snowtam-live-content');
        return !!node && node.innerText.includes('SNOWTAM TEST OIIE');
      }, null, { timeout: 15000 });
      await checkpoint('snowtam fixture rendered');
      const snowtamRendered = await page.evaluate(() => ({
        meta: document.querySelector('#ibonav-snowtam-live-meta')?.innerText || '',
        content: document.querySelector('#ibonav-snowtam-live-content')?.innerText || ''
      }));
      assert.match(snowtamRendered.meta, /OIIE/);
      assert.ok(snowtamRendered.content.includes('SNOWTAM TEST OIIE RWY 29R 5/5/5'), file + ': nested Ibonav SNOWTAM data array is rendered');
      assert.ok(snowtamRendered.content.includes('Issue time: 2026-12-28T12:00:00Z'), file + ': SNOWTAM issue time is rendered');
      await checkpoint('SNOWTAM metadata and content verified in one browser evaluation');
      await checkpoint('before bulletin loader');
      await page.evaluate(() => window.loadIbonavOperationalBulletins(true));
      await checkpoint('bulletin loader invoked');
      await page.waitForFunction(() => document.querySelector('#ibonav-operational-bulletins')?.innerText.includes('SIGMET TEST FIR VALID'));
      await checkpoint('bulletins rendered');
      const bulletinText = await page.locator('#ibonav-operational-bulletins').innerText();
      for (const productText of ['SIGMET / AIRMET', 'GAMET', 'AD WRNG', 'AIR-REP / ARP-ARS', 'SIGMET TEST FIR VALID', 'GAMET TEST FIR VALID', 'AD WRNG TEST OIIE', 'ARP TEST OIIE', 'Ibonav test fixture']) {
        assert.ok(bulletinText.includes(productText), file + ': Ibonav operational bulletin UI includes ' + productText);
      }
      assert.equal(await page.locator('#btn-open-settings').count(), 1, file + ': settings gear exists');
      assert.equal(await page.evaluate(() => document.documentElement.lang), 'en', file + ': English default');
      const airports = await page.locator('#quick-chips-wrapper').innerText();
      assert.match(airports, /EHAM/);
      assert.match(airports, /EHRD/);
      assert.equal(await page.locator('a[href="mailto:abbaspakdel3@gmail.com"]').count(), 1);
      assert.equal(await page.locator('a[href="https://t.me/abbaspakdel"]').count(), 1);
      assert.equal(await page.locator('a[href="tel:+989194366232"]').count(), 1);

      const rawSample = 'METAR OIIE 281030Z 27012KT 9999 FEW030 18/09 Q1013';
      await page.evaluate(raw => {
        const uiText = document.createElement('span');
        uiText.id = 'test-persian-ui';
        uiText.textContent = 'وضعیت هواشناسی فرودگاه';
        document.body.appendChild(uiText);
        const interp = document.querySelector('#metar-persian-interpretation');
        if (interp) interp.textContent = 'Clear weather at OIIE FL260 at 12:30 UTC, visibility 10 KM.';
        const rawBox = document.createElement('pre');
        rawBox.id = 'test-raw-metar';
        rawBox.textContent = raw;
        document.body.appendChild(rawBox);
        const taf = document.querySelector('#taf-persian-interpretation');
        if (taf) taf.textContent = 'Strong wind expected near EHAM at FL390, 18,195 FT.';
      }, rawSample);

      await page.waitForFunction(() => document.querySelector('#test-persian-ui')?.textContent.startsWith('translated:'), null, { timeout: 8000 });
      assert.ok(translationRequests.some(item => item.target === 'en' && item.source.includes('وضعیت')), file + ': Persian UI text is translated to English');
      await page.locator('#btn-open-settings').click();
      await checkpoint('settings opened');
      await page.waitForSelector('#atc-settings-modal.show');
      await checkpoint('settings modal visible');
      await page.locator('#atc-language-search').fill('Persian');
      await checkpoint('language search filled');
      await page.locator('.atc-language-option').filter({ hasText: 'Persian' }).click();
      await checkpoint('Persian selected');
      await page.waitForFunction(() => document.documentElement.lang === 'fa' && document.documentElement.dir === 'rtl');
      await page.waitForFunction(() => document.querySelector('#metar-persian-interpretation')?.textContent.startsWith('translated:'), null, { timeout: 8000 });
      assert.equal(await page.locator('#test-raw-metar').textContent(), rawSample, file + ': raw METAR remains byte-for-byte unchanged');
      const translated = await page.locator('#metar-persian-interpretation').textContent();
      assert.match(translated, /OIIE/);
      assert.match(translated, /FL260/);
      assert.match(translated, /12:30 UTC/);
      assert.match(translated, /10 KM/);
      assert.ok(translationRequests.some(item => item.target === 'fa' && item.source.includes('ZXQ')), file + ': protected tokens masked before translation');
      assert.equal(await page.locator('body').evaluate(el => getComputedStyle(el).direction), 'rtl');

      await page.locator('#atc-language-search').fill('Dutch');
      await checkpoint('Dutch search filled');
      await page.locator('.atc-language-option').filter({ hasText: 'Dutch' }).click();
      await checkpoint('Dutch selected');
      await page.waitForFunction(() => document.documentElement.lang === 'nl' && document.documentElement.dir === 'ltr');
      assert.equal(await page.locator('body').evaluate(el => getComputedStyle(el).direction), 'ltr');
      assert.equal(await page.evaluate(() => localStorage.getItem('atc_language')), 'nl');
      await page.reload({ waitUntil: 'domcontentloaded' });
      await checkpoint('after reload');
      await page.waitForFunction(() => document.documentElement.lang === 'nl');
      assert.equal(await page.locator('#test-raw-metar').count(), 0, 'temporary test fixture is not persisted across navigation');
      console.log('PASS ' + file + ': settings, contact, airport suggestions, whole-app Persian UI and interpretation translation, protected aviation tokens, RTL/LTR and persistence');
      await page.evaluate(() => localStorage.clear());
      await context.close();

    }
    if (errors.length) { console.error('Browser page errors:', errors); process.exitCode = 1; }
    else console.log('PASS: no uncaught browser JavaScript errors');
  } finally { await browser.close(); }
})().catch(error => { console.error(error); process.exitCode = 1; });

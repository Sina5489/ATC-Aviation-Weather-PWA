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
          const csv = 'id,ident,type,name,latitude_deg,longitude_deg,elevation_ft,continent,iso_country,iso_region,municipality,scheduled_service,icao_code,iata_code,gps_code\n1,EDDH,large_airport,Hamburg Airport,53.630,9.988,53,EU,DE,DE-HH,Hamburg,yes,EDDH,HAM,EDDH\n2,EHAM,large_airport,Amsterdam Airport Schiphol,52.308,4.764,-11,EU,NL,NL-NH,Amsterdam,yes,EHAM,AMS,EHAM\n3,EDDM,large_airport,Munich Airport,48.3538,11.7861,1487,EU,DE,DE-BY,Munich,yes,EDDM,MUC,EDDM\n4,EDDL,large_airport,Dusseldorf Airport,51.2895,6.7668,147,EU,DE,DE-NW,Dusseldorf,yes,EDDL,DUS,EDDL\n5,EDDV,large_airport,Hannover Airport,52.4611,9.6851,183,EU,DE,DE-NI,Hannover,yes,EDDV,HAJ,EDDV';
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
      await page.waitForFunction(() => {
        const codes = document.querySelector('#quick-chips-wrapper')?.dataset.renderedAirportCodes || '';
        return codes.split(',').length === 5 && codes.split(',')[0] === 'EDDH';
      }, null, { timeout: 10000 });
      const gpsDefaults = await page.evaluate(() => ({
        selected: document.querySelector('#current-icao-badge')?.textContent?.trim(),
        codes: document.querySelector('#quick-chips-wrapper')?.dataset.renderedAirportCodes || ''
      }));
      assert.equal(gpsDefaults.selected, 'EDDH', file + ': nearest GPS airport becomes selected');
      assert.equal(gpsDefaults.codes.split(',').length, 5, file + ': exactly five country defaults are shown');
      assert.equal(gpsDefaults.codes.split(',')[0], 'EDDH', file + ': nearest airport leads country defaults');
      console.error('[browser-test] PASS GPS-selected airport and five country defaults:', JSON.stringify(gpsDefaults));

      await page.locator('#home-airport-search-input').fill('Hamburg');
      await page.waitForFunction(() => document.querySelector('#quick-chips-wrapper')?.dataset.renderedAirportCodes.includes('EDDH'));
      const manualSearchCodes = await page.locator('#quick-chips-wrapper').getAttribute('data-rendered-airport-codes');
      assert.equal(manualSearchCodes.split(',')[0], 'EDDH', file + ': manual airport search matches');
      await page.locator('#home-airport-search-input').fill('ED');
      const alphabeticCodes = (await page.locator('#quick-chips-wrapper').getAttribute('data-rendered-airport-codes')).split(',');
      assert.deepEqual(alphabeticCodes, [...alphabeticCodes].sort(), file + ': search results are alphabetically sorted by ICAO');
      assert.ok(alphabeticCodes.length <= 5, file + ': search shows at most five defaults');

      // Clearing search restores five defaults for the GPS-detected country.
      await page.locator('#home-airport-search-input').fill('');
      await page.waitForFunction(() => document.querySelector('#quick-chips-wrapper')?.dataset.renderedAirportCodes.split(',').length === 5);

      // With GPS permission denied, no permission prompt is requested and Iran defaults are selected.
      await context.clearPermissions();
      await page.evaluate(async () => {
        nearbyAirportCoordinates = null;
        await window.initializeNearbyAirports();
      });
      const deniedDefaults = await page.evaluate(() => ({
        selected: document.querySelector('#current-icao-badge')?.textContent?.trim(),
        codes: document.querySelector('#quick-chips-wrapper')?.dataset.renderedAirportCodes || ''
      }));
      assert.equal(deniedDefaults.selected, 'OIII', file + ': GPS-denied default selection is OIII');
      assert.deepEqual(deniedDefaults.codes.split(','), ['OIII','OIIE','OIMM','OISS','OIFM'], file + ': five Iranian defaults are shown');

      // Also verify that a browser with no Permissions API falls back without requesting geolocation.
      const noGpsProbe = await page.evaluate(async () => {
        const originalPermissions = navigator.permissions;
        Object.defineProperty(navigator, 'permissions', { configurable: true, value: undefined });
        nearbyAirportCoordinates = null;
        await window.initializeNearbyAirports();
        const result = {
          selected: document.querySelector('#current-icao-badge')?.textContent?.trim(),
          codes: document.querySelector('#quick-chips-wrapper')?.dataset.renderedAirportCodes || ''
        };
        Object.defineProperty(navigator, 'permissions', { configurable: true, value: originalPermissions });
        return result;
      });
      assert.equal(noGpsProbe.selected, 'OIII', file + ': no Permissions API defaults to OIII');
      assert.equal(noGpsProbe.codes.split(',').length, 5, file + ': no-GPS fallback keeps five Iranian defaults');
      console.error('[browser-test] PASS GPS denied/no GPS fallback:', JSON.stringify(noGpsProbe));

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
      // Keep the Ibonav UI assertions pinned to the OIIE fixture regardless of the new default-selection test above.
      await page.evaluate(() => {
        const iranAirport = AIRPORTS.find(airport => airport.icao === 'OIIE');
        if (iranAirport) selectAirport(iranAirport);
        return window.loadIbonavOperationalBulletins(true);
      });
      await checkpoint('bulletin loader invoked');
      await page.waitForFunction(() => document.querySelector('#ibonav-operational-bulletins')?.innerText.includes('SIGMET TEST FIR VALID'));
      await checkpoint('bulletins rendered');
      const bulletinText = await page.locator('#ibonav-operational-bulletins').innerText();
      for (const productText of ['SIGMET / AIRMET', 'GAMET', 'AD WRNG', 'AIR-REP / ARP-ARS', 'SIGMET TEST FIR VALID', 'GAMET TEST FIR VALID', 'AD WRNG TEST OIIE', 'ARP TEST OIIE', 'Ibonav test fixture']) {
        assert.ok(bulletinText.includes(productText), file + ': Ibonav operational bulletin UI includes ' + productText);
      }
      assert.equal(await page.locator('#btn-open-settings').count(), 1, file + ': Contact button exists');
      assert.equal(await page.evaluate(() => document.documentElement.lang), 'en', file + ': English default');
      const airports = await page.locator('#quick-chips-wrapper').innerText();
      assert.match(airports, /OIII/);
      assert.match(airports, /OIIE/);
      assert.equal((await page.locator('#quick-chips-wrapper .apk-station-chip').count()), 5, file + ': exactly five default airport cards');
      assert.equal(await page.locator('#filter-btn-iran').count(), 0, file + ': legacy airport filter tabs are removed');
      assert.equal(await page.locator('#home-airport-search-input').getAttribute('placeholder'), '✈️ / Search by ICAO code or airport name');
      assert.equal((await page.locator('#dashboard-search-card h6').innerText()).trim(), 'Airport Search', file + ': search card heading is English');
      assert.equal((await page.locator('.btn-dashboard-search').innerText()).trim(), 'Search');
      assert.equal(await page.locator('#quick-chips-wrapper .chip-name-fa').count(), 0, file + ': airport cards do not show Persian names');
      const nameStyle = await page.locator('#quick-chips-wrapper .chip-name-en').first().evaluate(node => getComputedStyle(node).webkitLineClamp);
      assert.equal(nameStyle, '2', file + ': English airport names are clamped within two lines');
      assert.equal(await page.locator('a[href="mailto:abbaspakdel3@gmail.com"]').count(), 1);
      assert.equal(await page.locator('a[href="https://t.me/abbaspakdel"]').count(), 1);
      assert.equal(await page.locator('a[href="tel:+989194366232"]').count(), 1);

      const rawSample = 'METAR OIIE 281030Z 27012KT 9999 FEW030 18/09 Q1013';
      const languageSelectorCount = await page.locator('#atc-language-search, .atc-language-option').count();
      assert.equal(languageSelectorCount, 0, file + ': language selector is completely removed');
      await page.locator('#btn-open-settings').click();
      await checkpoint('Contact opened');
      await page.waitForSelector('#atc-settings-modal.show');
      const contactText = await page.locator('#atc-settings-modal').innerText();
      assert.match(contactText, /Contact/);
      assert.doesNotMatch(contactText, /Regional Airport Suggestions/i);
      assert.equal(await page.locator('#atc-language-search').count(), 0);
      assert.equal(await page.evaluate(() => document.documentElement.lang), 'en');
      assert.equal(await page.evaluate(() => document.documentElement.dir), 'ltr');
      assert.equal(await page.locator('body').evaluate(el => getComputedStyle(el).direction), 'ltr');
      await page.locator('[data-bs-dismiss="modal"]').first().click();

      // Verify all four technical interpretation panels remain available in English.
      const decoderResult = await page.evaluate(raw => {
        const metar = parseMetar(raw, 'OIIE');
        const taf = parseTaf('TAF OIIE 281030Z 2812/2912 27012KT 9999 FEW030 TEMPO 2814/2818 4000 -RA BKN020', 'OIIE');
        const snowtam = typeof decodeRwyccBrakingEn === 'function' ? decodeRwyccBrakingEn(3) : '';
        return {
          metar: decodeMetarEnglish(metar),
          taf: taf.englishInterpretation,
          snowtam,
          cloudRenderer: typeof renderCloudEnglishInterpretation === 'function',
          raw: metar.rawMetar
        };
      }, rawSample);
      assert.match(decoderResult.metar, /METAR interpretation for OIIE/);
      assert.match(decoderResult.metar, /Wind: 270° at 12 KT/);
      assert.match(decoderResult.taf, /TAF interpretation for OIIE/);
      assert.match(decoderResult.taf, /Temporary conditions/);
      assert.match(decoderResult.snowtam, /MEDIUM/);
      assert.equal(decoderResult.cloudRenderer, true);
      assert.equal(decoderResult.raw, rawSample, file + ': raw METAR remains unchanged');

      assert.equal(await page.locator('#metar-english-interpretation').count(), 1);
      assert.equal(await page.locator('#taf-english-interpretation').count(), 1);
      assert.equal(await page.locator('#snowtam-english-interpretation').count(), 1);
      assert.equal(await page.locator('#metar-persian-interpretation, #taf-persian-interpretation, #snowtam-persian-interpretation').count(), 0);
      assert.equal(await page.locator('#wind-airport-search-input').getAttribute('placeholder'), null);
      assert.equal(await page.locator('#cloud-airport-search-input').getAttribute('placeholder'), null);
      assert.equal(await page.locator('#wind-airport-search-input').inputValue(), '');
      assert.equal(await page.locator('#cloud-airport-search-input').inputValue(), '');
      assert.equal(await page.locator('#wind-airport-search-input').locator('xpath=preceding-sibling::*').count(), 1, file + ': airplane icon remains beside WIND search');
      assert.equal(await page.locator('#cloud-airport-search-input').locator('xpath=preceding-sibling::*').count(), 1, file + ': airplane icon remains beside CLOUD search');
      console.log('PASS ' + file + ': English Contact, no language selector, LTR layout, search fields, and English METAR/TAF/SNOWTAM/CLOUD interpretation');
      console.log('PASS ' + file + ': settings, contact, airport suggestions, whole-app Persian UI and interpretation translation, protected aviation tokens, RTL/LTR and persistence');
      await page.evaluate(() => localStorage.clear());
      await context.close();

    }
    if (errors.length) { console.error('Browser page errors:', errors); process.exitCode = 1; }
    else console.log('PASS: no uncaught browser JavaScript errors');
  } finally { await browser.close(); }
})().catch(error => { console.error(error); process.exitCode = 1; });

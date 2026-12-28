const fs = require('node:fs');
const path = require('node:path');
const assert = require('node:assert/strict');
const { chromium } = require('playwright');

function extractFunction(source, name) {
  const start = source.indexOf('function ' + name + '(');
  if (start < 0) throw new Error('Missing function: ' + name);
  const brace = source.indexOf('{', start);
  let depth = 0, quote = null, escaped = false, lineComment = false, blockComment = false, template = false;
  for (let i = brace; i < source.length; i++) {
    const c = source[i], n = source[i + 1];
    if (lineComment) { if (c === '\n') lineComment = false; continue; }
    if (blockComment) { if (c === '*' && n === '/') { blockComment = false; i++; } continue; }
    if (quote) {
      if (escaped) { escaped = false; continue; }
      if (c === '\\') { escaped = true; continue; }
      if (c === quote) quote = null;
      continue;
    }
    if (template) {
      if (escaped) { escaped = false; continue; }
      if (c === '\\') { escaped = true; continue; }
      if (c === '`') template = false;
      continue;
    }
    if (c === '/' && n === '/') { lineComment = true; i++; continue; }
    if (c === '/' && n === '*') { blockComment = true; i++; continue; }
    if (c === '"' || c === "'") { quote = c; continue; }
    if (c === '`') { template = true; continue; }
    if (c === '{') depth++;
    if (c === '}' && --depth === 0) return source.slice(start, i + 1);
  }
  throw new Error('Unclosed function: ' + name);
}

(async () => {
  const browser = await chromium.launch({ headless: true });
  try {
    for (const file of ['atc-weather-app.html', 'index.html']) {
      const source = fs.readFileSync(path.join(__dirname, '..', file), 'utf8');
      const functionStart = source.indexOf('function isValidIcaoSnowtam(');
      const functionEnd = source.indexOf('function renderSnowtamView(', functionStart);
      assert.ok(functionStart >= 0 && functionEnd > functionStart, file + ': SNOWTAM functions located');
      const functions = source.slice(functionStart, functionEnd) + '\nwindow.loadIbonavSnowtam = loadIbonavSnowtam;';
      const context = await browser.newContext({ serviceWorkers: 'block' });
      const page = await context.newPage();
      await page.setContent('<!doctype html><html><body><div id="ibonav-snowtam-live-meta"></div><div id="ibonav-snowtam-live-content"></div></body></html>');
      await page.addScriptTag({ content: `
        var currentAirport = { icao: 'OIIE' };
        var ibonavSnowtamFetchInProgress = false;
        var lastIbonavSnowtamFetchMs = 0;
        var IBONAV_OPMET_API_KEY = 'test-publishable-key';
        var ATC_SUPABASE_ANON_JWT = 'test-anon-jwt';
      ` });
      await page.route('https://vhxhjpxzgmjzsyrdoqjt.supabase.co/functions/v1/ibonav-snowtam', route => route.fulfill({
        status: 200, contentType: 'application/json',
        body: JSON.stringify({ ok: true, product: 'snowtam', aerodrome: 'OIIE', data: { count: 1, data: [{ raw: 'SNOWTAM TEST OIIE RWY 29R 5/5/5', issue_time: '2026-12-28T12:00:00Z' }] } })
      }));
      const pageErrors = [];
      page.on('pageerror', error => pageErrors.push(error.message));
      await page.addScriptTag({ content: functions });
      const installed = await page.evaluate(() => ({ loader: typeof window.loadIbonavSnowtam, valid: typeof window.isValidIcaoSnowtam, text: document.body.innerText }));
      if (installed.loader !== 'function') throw new Error(file + ': loader missing after isolated injection; globals=' + JSON.stringify(installed) + '; pageErrors=' + JSON.stringify(pageErrors) + '; extractedLength=' + functions.length);
      await page.evaluate(async () => { await loadIbonavSnowtam(true); });
      const rendered = await page.locator('#ibonav-snowtam-live-content').innerText();
      assert.match(rendered, /SNOWTAM TEST OIIE RWY 29R 5\/5\/5/, file + ': raw SNOWTAM rendered');
      assert.match(rendered, /Issue time: 2026-12-28T12:00:00Z/, file + ': issue time rendered');
      assert.match(await page.locator('#ibonav-snowtam-live-meta').innerText(), /OIIE/);
      assert.equal(page.isClosed(), false, file + ': isolated page remains open after rendering');
      await page.waitForTimeout(100);
      assert.equal(page.isClosed(), false, file + ': isolated page remains open after settling');
      console.log('PASS isolated SNOWTAM render: ' + file);
      await context.close();
    }
  } finally {
    await browser.close();
  }
})().catch(error => { console.error(error); process.exitCode = 1; });

const fs = require('node:fs');
const assert = require('node:assert/strict');

(async () => {
  const html = fs.readFileSync('atc-weather-app.html', 'utf8');
  const readConstant = name => {
    const match = html.match(new RegExp("const " + name + " = ['\\\"]([^'\\\"]+)['\\\"];"));
    if (!match) throw new Error('Missing app constant: ' + name);
    return match[1];
  };
  const url = readConstant('IBONAV_OPMET_FUNCTION_URL');
  const apiKey = readConstant('IBONAV_OPMET_API_KEY');
  const jwt = readConstant('ATC_SUPABASE_ANON_JWT');
  const cases = [
    { product: 'metar', view: 'current', format: 'json', icao: 'OIIE' },
    { product: 'taf', view: 'current', format: 'json', icao: 'OIIE' },
    { product: 'sigmet', view: 'last', format: 'json', hours: 24, fir: 'OIIX' },
    { product: 'gamet', view: 'last', format: 'json', hours: 24, fir: 'OIIX' },
    { product: 'adwrng', view: 'last', format: 'json', hours: 24, icao: 'OIIE' },
    { product: 'airrep', view: 'last', format: 'json', hours: 6 }
  ];
  let failed = false;
  for (const body of cases) {
    try {
      const response = await fetch(url, {
        method: 'POST',
        headers: { apikey: apiKey, Authorization: 'Bearer ' + jwt, 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify(body),
        signal: AbortSignal.timeout(25000)
      });
      const payload = await response.json().catch(() => ({}));
      const summary = {
        product: body.product,
        httpStatus: response.status,
        ok: payload.ok === true,
        returnedProduct: payload.product || null,
        itemCount: Array.isArray(payload.data) ? payload.data.length : (payload.data && typeof payload.data === 'object' && Array.isArray(payload.data.data) ? payload.data.data.length : null),
        error: payload.error || null,
        upstreamStatus: payload.upstreamStatus || null
      };
      console.log('[IBONAV LIVE]', JSON.stringify(summary));
      if (!response.ok || payload.ok !== true) failed = true;
    } catch (error) {
      console.log('[IBONAV LIVE]', JSON.stringify({ product: body.product, error: error.message }));
      failed = true;
    }
  }
  if (failed) process.exitCode = 1;
  else console.log('PASS: all six Ibonav products returned successful live Edge Function responses.');
})().catch(error => { console.error(error); process.exitCode = 1; });

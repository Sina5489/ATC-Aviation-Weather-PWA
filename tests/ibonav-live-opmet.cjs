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
  console.log('[IBONAV LIVE] Running six live product response-shape checks.');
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
      const inspectShape = (value, depth = 0) => {
        if (Array.isArray(value)) return { type: 'array', length: value.length, firstItem: value.length && depth < 3 ? inspectShape(value[0], depth + 1) : null };
        if (value && typeof value === 'object') {
          const keys = Object.keys(value).slice(0, 12);
          const arrays = keys.filter(key => Array.isArray(value[key])).map(key => ({ key, length: value[key].length }));
          return { type: 'object', keys, arrays, nested: depth < 2 ? keys.filter(key => value[key] && typeof value[key] === 'object').slice(0, 3).map(key => ({ key, shape: inspectShape(value[key], depth + 1) })) : [] };
        }
        return { type: typeof value, stringLength: typeof value === 'string' ? value.length : undefined };
      };
      const summary = {
        product: body.product,
        httpStatus: response.status,
        ok: payload.ok === true,
        returnedProduct: payload.product || null,
        upstreamCount: payload.count ?? null,
        dataShape: inspectShape(payload.data),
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

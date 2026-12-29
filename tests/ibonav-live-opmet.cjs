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
      const data = payload.data;
      const messages = data && Array.isArray(data.messages) ? data.messages : null;
      const schemaValid = !!data
        && Number.isInteger(data.count)
        && messages !== null
        && data.count === messages.length
        && messages.every(message =>
          message && typeof message === 'object'
          && typeof message.type === 'string'
          && typeof message.issue_time === 'string'
          && (message.raw === null || typeof message.raw === 'string')
        );
      const summary = {
        product: body.product,
        httpStatus: response.status,
        ok: payload.ok === true,
        returnedProduct: payload.product || null,
        messageCount: data && Number.isInteger(data.count) ? data.count : null,
        messagesArray: Array.isArray(messages),
        sampleTypes: messages ? [...new Set(messages.map(message => message.type))].slice(0, 5) : [],
        sampleSources: messages ? [...new Set(messages.map(message => message.source).filter(Boolean))].slice(0, 5) : [],
        schemaValid,
        error: payload.error || null,
        upstreamStatus: payload.upstreamStatus || null
      };
      console.log('[IBONAV LIVE]', JSON.stringify(summary));
      if (!response.ok || payload.ok !== true || !schemaValid) failed = true;
    } catch (error) {
      console.log('[IBONAV LIVE]', JSON.stringify({ product: body.product, error: error.message }));
      failed = true;
    }
  }
  // Exercise the same Supabase Edge Function used by the app for live AviationWeather.gov METAR/TAF.
  const weatherBase = readConstant('ATC_ADS_SUPABASE_URL');
  const weatherKey = readConstant('ATC_ADS_SUPABASE_KEY');
  const weatherUrl = (weatherBase.endsWith('/') ? weatherBase.slice(0, -1) : weatherBase) + '/functions/v1/aviation-weather';
  for (const icao of ['OIII', 'OIIE', 'EDDH']) {
    for (const product of ['metar', 'taf']) {
      try {
        const response = await fetch(weatherUrl, {
          method: 'POST',
          headers: { apikey: weatherKey, 'Content-Type': 'application/json', Accept: 'application/json' },
          body: JSON.stringify({ type: product, icao }),
          signal: AbortSignal.timeout(25000)
        });
        const payload = await response.json().catch(() => ({}));
        const dataIsArray = Array.isArray(payload.data);
        const summary = {
          product, icao, httpStatus: response.status, ok: payload.ok === true,
          returnedType: payload.type || null, upstreamStatus: payload.upstreamStatus ?? null,
          reportAvailable: payload.reportAvailable === true,
          records: dataIsArray ? payload.data.length : (payload.data == null ? 0 : null),
          dataArray: dataIsArray, error: payload.error || null
        };
        console.log('[AVIATIONWEATHER LIVE]', JSON.stringify(summary));
        // A 204/no-report response is a valid live result; upstream/network errors are not.
        if (!response.ok || payload.ok !== true || payload.type !== product
          || ![200, 204].includes(payload.upstreamStatus)
          || (payload.reportAvailable === true && !dataIsArray)) failed = true;
      } catch (error) {
        console.log('[AVIATIONWEATHER LIVE]', JSON.stringify({ product, icao, error: error.message }));
        failed = true;
      }
    }
  }

  if (failed) process.exitCode = 1;
  else console.log('PASS: Ibonav OPMET and live AviationWeather.gov METAR/TAF Edge Function checks passed.');
})().catch(error => { console.error(error); process.exitCode = 1; });

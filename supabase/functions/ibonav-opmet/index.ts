// Secure server-side gateway for ibonav.aero AIS PIB OPMET.
// Keep the personal API token exclusively in Supabase Edge Function secrets.
// API attribution is returned to the client and must be displayed with the data.
const BASE = "https://ais-pib-api.ibosoft.net.tr:2087";
const cors = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Headers": "authorization, x-client-info, apikey, content-type",
  "Access-Control-Allow-Methods": "GET, POST, OPTIONS",
  "Content-Type": "application/json; charset=utf-8",
  "Cache-Control": "no-store",
};
const PRODUCTS: Record<string, string> = {
  metar: "metar-speci",
  taf: "taf",
  sigmet: "sigmet-airmet",
  gamet: "gamet",
  adwrng: "ad-wrng",
  airrep: "arp-ars",
  swx: "swx",
  tc: "tc",
  va: "va",
  vona: "vona",
};
function reply(body: unknown, status = 200) {
  return new Response(JSON.stringify(body), { status, headers: cors });
}
function validCodes(value: string, pattern: RegExp): boolean {
  return value.split(",").every((part) => pattern.test(part.trim().toUpperCase()));
}
Deno.serve(async (request: Request) => {
  if (request.method === "OPTIONS") return new Response("ok", { headers: cors });
  if (request.method !== "POST") return reply({ ok: false, error: "POST method required" }, 405);
  const personalToken = Deno.env.get("IBONAV_API_TOKEN")?.trim() ?? "";
  if (!personalToken) return reply({ ok: false, error: "Ibonav server credential is not configured" }, 503);
  let body: Record<string, unknown>;
  try { body = await request.json(); } catch { return reply({ ok: false, error: "Invalid JSON body" }, 400); }
  const productKey = String(body.product ?? "").trim().toLowerCase();

  // SNOWTAM is distributed through the worldwide NOTAM API, not OPMET Messages.
  if (productKey === "snowtam") {
    const icao = String(body.icao ?? "").trim().toUpperCase();
    if (!icao || !validCodes(icao, /^[A-Z0-9]{4}$/)) {
      return reply({ ok: false, error: "Valid ICAO code required for SNOWTAM" }, 400);
    }
    try {
      const params = new URLSearchParams({
        ad: icao,
        messageType: "SNOWTAM",
        status: "active",
        limit: "100",
      });
      params.set("access_token", personalToken);
      const upstream = await fetch(`${BASE}/notam/search?${params.toString()}`, {
        headers: { "Accept": "application/json", "User-Agent": "ATC-Aviation-Weather/2.0" },
      });
      const text = await upstream.text();
      let data: unknown = text;
      try { data = text ? JSON.parse(text) : null; } catch { /* retain raw diagnostic response */ }
      if (!upstream.ok) return reply({ ok: false, product: productKey, upstreamStatus: upstream.status, error: data }, 502);
      return reply({ ok: true, product: productKey, source: "ibonav.aero", attribution: "Data provided by ibonav.aero", fetchedAt: new Date().toISOString(), data });
    } catch (error) {
      return reply({ ok: false, product: productKey, error: error instanceof Error ? error.message : String(error) }, 502);
    }
  }

  // Model Forecast has a separate endpoint family and cycle/forecast parameters.
  if (productKey === "model-latest") {
    try {
      const params = new URLSearchParams();
      params.set("access_token", personalToken);
      const upstream = await fetch(`${BASE}/model-forecast/latest?${params.toString()}`, {
        headers: { "Accept": "application/json", "User-Agent": "ATC-Aviation-Weather/2.0" },
      });
      const text = await upstream.text();
      let data: unknown = text;
      try { data = text ? JSON.parse(text) : null; } catch { /* retain raw diagnostic response */ }
      if (!upstream.ok) return reply({ ok: false, product: productKey, upstreamStatus: upstream.status, error: data }, 502);
      return reply({ ok: true, product: productKey, source: "ibonav.aero", attribution: "Data provided by ibonav.aero", fetchedAt: new Date().toISOString(), data });
    } catch (error) {
      return reply({ ok: false, product: productKey, error: error instanceof Error ? error.message : String(error) }, 502);
    }
  }

  if (productKey === "model-winds") {
    const lat = Number(body.lat), lon = Number(body.lon);
    const issueTime = String(body.issue_time ?? "");
    const forecastHour = Number(body.forecast_hour);
    const levels = Array.isArray(body.fl) ? body.fl.map(Number) : [];
    if (!Number.isFinite(lat) || lat < -90 || lat > 90 || !Number.isFinite(lon) || lon < -180 || lon > 180) {
      return reply({ ok: false, error: "Valid latitude and longitude required" }, 400);
    }
    if (!/^\\d{8}_\\d{2}$/.test(issueTime)) return reply({ ok: false, error: "Valid issue_time (YYYYMMDD_HH) required" }, 400);
    if (!Number.isInteger(forecastHour) || forecastHour < 0 || forecastHour > 24 || forecastHour % 3 !== 0) {
      return reply({ ok: false, error: "forecast_hour must be 0, 3, 6 ... 24" }, 400);
    }
    if (!levels.length || levels.some((fl) => !Number.isInteger(fl) || fl < 0 || fl > 610)) {
      return reply({ ok: false, error: "One or more valid flight levels (0-610) required" }, 400);
    }
    try {
      const params = new URLSearchParams({
        lat: String(lat), lon: String(lon), issue_time: issueTime,
        forecast_hour: String(forecastHour), std: "true", parameter_type: "all",
      });
      for (const fl of levels) params.append("fl", String(fl));
      params.set("access_token", personalToken);
      const upstream = await fetch(`${BASE}/model-forecast/winds-temperatures/query?${params.toString()}`, {
        headers: { "Accept": "application/json", "User-Agent": "ATC-Aviation-Weather/2.0" },
      });
      const text = await upstream.text();
      let data: unknown = text;
      try { data = text ? JSON.parse(text) : null; } catch { /* retain raw diagnostic response */ }
      if (!upstream.ok) return reply({ ok: false, product: productKey, upstreamStatus: upstream.status, error: data }, 502);
      return reply({ ok: true, product: productKey, source: "ibonav.aero", attribution: "Data provided by ibonav.aero", fetchedAt: new Date().toISOString(), data });
    } catch (error) {
      return reply({ ok: false, product: productKey, error: error instanceof Error ? error.message : String(error) }, 502);
    }
  }

  const endpoint = PRODUCTS[productKey];
  if (!endpoint) return reply({ ok: false, error: "Unsupported OPMET product" }, 400);
  const view = String(body.view ?? "current").toLowerCase();
  const format = String(body.format ?? "json").toLowerCase();
  if (productKey === "swx" && format !== "json") return reply({ ok: false, error: "SWX supports JSON format only" }, 400);
  const layer = String(body.layer ?? "").trim().toLowerCase();
  if (["tc", "va", "vona"].includes(productKey) && format === "geojson" && !["points", "extent"].includes(layer)) {
    return reply({ ok: false, error: "GeoJSON for TC, VA and VONA requires layer=points or layer=extent" }, 400);
  }
  if (layer && !["tc", "va", "vona"].includes(productKey)) return reply({ ok: false, error: "layer is only supported for TC, VA and VONA" }, 400);
  if (!["current", "latest", "last"].includes(view)) return reply({ ok: false, error: "Invalid view" }, 400);
  if (!["json", "geojson"].includes(format)) return reply({ ok: false, error: "Invalid format" }, 400);
  // GeoJSON is supported for all mapped OPMET products; geometry depends on product.
  const params = new URLSearchParams({ view, format });
  if (view === "latest") {
    const at = String(body.at ?? "now");
    if (at !== "now" && !/^\d{8}_\d{4}$/.test(at)) return reply({ ok: false, error: "Invalid latest-at value" }, 400);
    params.set("at", at);
  }
  if (["tc", "va", "vona"].includes(productKey) && format === "geojson") params.set("layer", layer);
  if (view === "last") {
    const hours = Number(body.hours ?? 6);
    const maxHours = ["metar", "airrep"].includes(productKey) ? 8 : 48;
    if (!Number.isFinite(hours) || hours <= 0 || hours > maxHours) return reply({ ok: false, error: `hours must be greater than 0 and no more than ${maxHours}` }, 400);
    params.set("hours", String(hours));
  }
  const icao = String(body.icao ?? "").trim().toUpperCase();
  const fir = String(body.fir ?? "").trim().toUpperCase();
  if (["metar", "taf", "adwrng"].includes(productKey)) {
    if (!icao || !validCodes(icao, /^[A-Z0-9]{4}$/)) return reply({ ok: false, error: "Valid ICAO code(s) required" }, 400);
    params.set("icao", icao);
  }
  if (["sigmet", "gamet"].includes(productKey) && fir) {
    if (!validCodes(fir, /^[A-Z0-9]{4}$/)) return reply({ ok: false, error: "Invalid FIR code" }, 400);
    params.set("fir", fir);
  }
  // GAMET now exposes the area field in each message; never send/read retired region_code.
  const bbox = String(body.bbox ?? "").trim();
  if (bbox) {
    const v = bbox.split(",").map(Number);
    if (v.length !== 4 || v.some((n) => !Number.isFinite(n)) || v[0] < -180 || v[0] > 180 || v[2] < -180 || v[2] > 180 || v[1] < -90 || v[1] > 90 || v[3] < -90 || v[3] > 90 || v[0] > v[2] || v[1] > v[3]) {
      return reply({ ok: false, error: "Invalid WGS84 bbox" }, 400);
    }
    if (format !== "geojson") return reply({ ok: false, error: "bbox requires geojson format" }, 400);
    params.set("bbox", bbox);
  }
  try {
    // Server-to-server requests may use the personal token directly.
    // It is read only from the Edge Function secret and never returned to the browser.
    params.set("access_token", personalToken);
    const url = `${BASE}/opmet-messages/${endpoint}?${params.toString()}`;
    const upstream = await fetch(url, {
      headers: { "Accept": format === "geojson" ? "application/geo+json, application/json" : "application/json", "User-Agent": "ATC-Aviation-Weather/2.0" },
    });
    const text = await upstream.text();
    let data: unknown = text;
    try { data = text ? JSON.parse(text) : null; } catch { /* retain raw diagnostic response */ }
    if (!upstream.ok) return reply({ ok: false, product: productKey, upstreamStatus: upstream.status, error: data }, 502);
    return reply({ ok: true, product: productKey, source: "ibonav.aero", attribution: "Data provided by ibonav.aero", fetchedAt: new Date().toISOString(), data });
  } catch (error) {
    return reply({ ok: false, product: productKey, error: error instanceof Error ? error.message : String(error) }, 502);
  }
});

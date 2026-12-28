// Secure server-side gateway for ibonav.aero AIS PIB OPMET.
// Keep the personal API token exclusively in Supabase Edge Function secrets.
// API attribution is returned to the client and must be displayed with the data.
const BASE = "https://ais-pib-api.ibosoft.net.tr:2087";
const AUTH_URL = "https://auth.ibosoft.net.tr/api/gateway/token";
const cors = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Headers": "authorization, x-client-info, apikey, content-type",
  "Access-Control-Allow-Methods": "GET, POST, OPTIONS",
  "Content-Type": "application/json; charset=utf-8",
  "Cache-Control": "no-store",
};
const PRODUCTS: Record<string, string> = {
  metar: "metar-speci", taf: "taf", sigmet: "sigmet-airmet",
  gamet: "gamet", adwrng: "ad-wrng", airrep: "arp-ars",
};
let cachedAccessToken = "";
let tokenExpiresAt = 0;
function reply(body: unknown, status = 200) {
  return new Response(JSON.stringify(body), { status, headers: cors });
}
function validCodes(value: string, pattern: RegExp): boolean {
  return value.split(",").every((part) => pattern.test(part.trim().toUpperCase()));
}
async function getAccessToken(personalToken: string): Promise<string> {
  if (cachedAccessToken && Date.now() < tokenExpiresAt - 5 * 60_000) return cachedAccessToken;
  const response = await fetch(AUTH_URL, {
    method: "POST",
    headers: { "Authorization": `Bearer ${personalToken}`, "Accept": "application/json", "User-Agent": "ATC-Aviation-Weather/2.0" },
  });
  const payload = await response.json().catch(() => ({}));
  if (!response.ok || !payload?.success || typeof payload?.token !== "string") {
    throw new Error(`Ibonav authorization failed (HTTP ${response.status})`);
  }
  cachedAccessToken = payload.token;
  tokenExpiresAt = Date.now() + Math.max(60, Number(payload.expires_in) || 3600) * 1000;
  return cachedAccessToken;
}
Deno.serve(async (request: Request) => {
  if (request.method === "OPTIONS") return new Response("ok", { headers: cors });
  if (request.method !== "POST") return reply({ ok: false, error: "POST method required" }, 405);
  const personalToken = Deno.env.get("IBONAV_API_TOKEN")?.trim() ?? "";
  if (!personalToken) return reply({ ok: false, error: "Ibonav server credential is not configured" }, 503);
  let body: Record<string, unknown>;
  try { body = await request.json(); } catch { return reply({ ok: false, error: "Invalid JSON body" }, 400); }
  const productKey = String(body.product ?? "").trim().toLowerCase();
  const endpoint = PRODUCTS[productKey];
  if (!endpoint) return reply({ ok: false, error: "Unsupported OPMET product" }, 400);
  const view = String(body.view ?? "current").toLowerCase();
  const format = String(body.format ?? "json").toLowerCase();
  if (!["current", "latest", "last"].includes(view)) return reply({ ok: false, error: "Invalid view" }, 400);
  if (!["json", "geojson"].includes(format)) return reply({ ok: false, error: "Invalid format" }, 400);
  if (format === "geojson" && !["sigmet", "gamet"].includes(productKey)) {
    return reply({ ok: false, error: "GeoJSON is currently enabled only for SIGMET/AIRMET and GAMET" }, 400);
  }
  const params = new URLSearchParams({ view, format });
  if (view === "latest") {
    const at = String(body.at ?? "now");
    if (at !== "now" && !/^\d{8}_\d{4}$/.test(at)) return reply({ ok: false, error: "Invalid latest-at value" }, 400);
    params.set("at", at);
  }
  if (view === "last") {
    const hours = Number(body.hours ?? 6);
    const maxHours = productKey === "gamet" ? 48 : 8;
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
    const accessToken = await getAccessToken(personalToken);
    params.set("access_token", accessToken);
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

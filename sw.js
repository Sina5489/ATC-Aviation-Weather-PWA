// Refresh the existing PWA shell after the weather-app startup fix; keep the cache name to preserve scope.
const CACHE_NAME = 'atc-weather-pwa-v14';
const CORE_ASSETS = [
  './',
  './index.html',
  './atc-weather-app.html',
  './settings.css',
  './settings.js',
  './style.css',
  './app.js',
  './manifest.json',
  './header-icon.png',
  './icon.png',
  './icon-192.png',
  './icon-512.png'
];

const CDN_ASSETS = [
  'https://cdn.jsdelivr.net/npm/bootstrap@5.3.3/dist/css/bootstrap.rtl.min.css',
  'https://cdn.jsdelivr.net/npm/bootstrap-icons@1.11.3/font/bootstrap-icons.min.css',
  'https://cdn.jsdelivr.net/npm/bootstrap@5.3.3/dist/js/bootstrap.bundle.min.js'
];

self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME).then(async (cache) => {
      await Promise.allSettled(
        CORE_ASSETS.map((url) =>
          cache.add(new Request(url, { cache: 'reload' })).catch((err) => {
            console.warn('[SW] Failed to cache local asset:', url, err);
          })
        )
      );
      await Promise.allSettled(
        CDN_ASSETS.map((url) =>
          cache.add(url).catch((err) => {
            console.warn('[SW] Failed to cache CDN asset:', url, err);
          })
        )
      );
    })
  );
  self.skipWaiting();
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys().then((keys) =>
      Promise.all(
        keys
          .filter((key) => key !== CACHE_NAME)
          .map((key) => caches.delete(key))
      )
    )
  );
  self.clients.claim();
});

self.addEventListener('message', (event) => {
  if (event.data && event.data.type === 'SKIP_WAITING') {
    self.skipWaiting();
  }
});

self.addEventListener('fetch', (event) => {
  const req = event.request;
  if (req.method !== 'GET') return;

  const url = new URL(req.url);

  // Skip caching live weather/ad APIs and downloadable archives
  const isWeatherOrArchive =
    url.pathname.startsWith('/api/') ||
    url.pathname.includes('/api/aviation/') ||
    url.hostname.includes('aviationweather.gov') ||
    url.hostname.includes('metar.vatsim.net') ||
    url.hostname.includes('tgftp.nws.noaa.gov') ||
    url.hostname.includes('open-meteo.com') ||
    url.hostname.includes('allorigins') ||
    url.hostname.includes('supabase.co') ||
    url.pathname.endsWith('.zip') ||
    url.pathname.endsWith('.apk');

  if (isWeatherOrArchive) {
    event.respondWith(
      fetch(req).catch(() => caches.match(req))
    );
    return;
  }

  const isSameOrigin = url.origin === self.location.origin;
  const isCdn = url.hostname === 'cdn.jsdelivr.net';

  // Network-first with HTTP cache bypass for same-origin app shell & cache fallback offline
  const networkFetch = isSameOrigin
    ? fetch(new Request(req, { cache: 'no-cache' })).catch(() => fetch(req))
    : fetch(req);

  event.respondWith(
    networkFetch
      .then((networkRes) => {
        if (networkRes && (networkRes.status === 200 || networkRes.type === 'opaque') && (isSameOrigin || isCdn)) {
          const copy = networkRes.clone();
          caches.open(CACHE_NAME).then((cache) => cache.put(req, copy)).catch(() => {});
        }
        return networkRes;
      })
      .catch(async () => {
        const cached = await caches.match(req);
        if (cached) return cached;
        if (req.mode === 'navigate') {
          return caches.match('./index.html');
        }
        return Response.error();
      })
  );
});

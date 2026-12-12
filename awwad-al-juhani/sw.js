const APP_VERSION = 'mutanafisun-pwa-v1.5.7';
const CORE_CACHE = `${APP_VERSION}-core`;
const RUNTIME_CACHE = `${APP_VERSION}-runtime`;

const ASSETS_TO_CACHE = [
  './',
  './index.html',
  './tailwind.min.css',
  './manifest.json',
  './preview.png',
  './data/hisn_azkar.json',
  './data/quran_mutashabihat.json'
];

self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(CORE_CACHE)
      .then((cache) => cache.addAll(ASSETS_TO_CACHE))
      .catch(() => {})
  );
  self.skipWaiting();
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys()
      .then((keys) =>
        Promise.all(
          keys
            .filter((k) => k !== CORE_CACHE && k !== RUNTIME_CACHE)
            .map((k) => caches.delete(k))
        )
      )
      .then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', (event) => {
  const { request } = event;
  if (request.method !== 'GET') return;

  const url = new URL(request.url);

  // عدم حجز طلبات Supabase أو Telegram أو api.alquran.cloud في الكاش
  if (
    url.hostname.includes('supabase.co') ||
    url.hostname.includes('api.telegram.org') ||
    url.hostname.includes('api.alquran.cloud')
  ) {
    return;
  }

  // ترك الطلبات الخارجية غير الأساسية تمر مباشرة للمتصفح دون اعتراض
  if (url.origin !== self.location.origin) {
    return;
  }

  event.respondWith(
    (async () => {
      try {
        const res = await fetch(request);
        if (res && res.ok && res.type === 'basic') {
          const resClone = res.clone();
          const isCoreAsset = ASSETS_TO_CACHE.some((asset) => {
            const cleanAsset = asset === './' ? '/' : asset.replace(/^\.\//, '/');
            return url.pathname.endsWith(cleanAsset) || (asset === './' && url.pathname.endsWith('/'));
          });
          const targetCache = isCoreAsset ? CORE_CACHE : RUNTIME_CACHE;

          caches.open(targetCache)
            .then((cache) => cache.put(request, resClone))
            .catch(() => {});
        }
        return res;
      } catch {
        const cached = await caches.match(request);
        if (cached) return cached;

        if (request.mode === 'navigate') {
          const fallbackIndex = await caches.match('./index.html');
          if (fallbackIndex) return fallbackIndex;
        }

        return new Response('غير متصل بالإنترنت', {
          status: 503,
          statusText: 'Service Unavailable',
          headers: { 'Content-Type': 'text/plain; charset=utf-8' }
        });
      }
    })()
  );
});


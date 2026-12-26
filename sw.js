/* Kallim service worker — offline shell + cached lessons for a static export */
const VERSION = 'kallim-v3';
const BASE = new URL(self.registration.scope).pathname; // "/" on Vercel, "/kallim/" on Pages

const PRECACHE = [
  BASE,
  `${BASE}courses/`,
  `${BASE}library/`,
  `${BASE}review/`,
  `${BASE}pronunciation/`,
  `${BASE}vocabulary/`,
  `${BASE}exam/`,
  `${BASE}dashboard/`,
  `${BASE}placement/`,
  `${BASE}plan/`,
  `${BASE}search/`,
  `${BASE}offline/`,
  `${BASE}manifest.webmanifest`,
  `${BASE}fonts/fonts.css`,
  `${BASE}fonts/messiri-arabic.woff2`,
  `${BASE}fonts/messiri-latin.woff2`,
  `${BASE}fonts/manrope-400-latin.woff2`,
  `${BASE}fonts/manrope-700-latin.woff2`,
  `${BASE}icons/icon-192.png`,
  `${BASE}icons/icon-512.png`,
  `${BASE}images/hero.webp`,
];

self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(VERSION)
      .then((cache) => Promise.all(PRECACHE.map((url) => cache.add(new Request(url, { cache: 'reload' })).catch(() => null))))
      .then(() => self.skipWaiting())
  );
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys()
      .then((keys) => Promise.all(keys.filter((k) => k !== VERSION).map((k) => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

function isStatic(url) {
  return url.pathname.includes('/_next/static/')
    || url.pathname.includes('/fonts/')
    || url.pathname.includes('/images/')
    || url.pathname.includes('/icons/')
    || url.pathname.endsWith('.woff2')
    || url.pathname.endsWith('.webp')
    || url.pathname.endsWith('.png')
    || url.pathname.endsWith('.css')
    || url.pathname.endsWith('.js');
}

self.addEventListener('fetch', (event) => {
  const req = event.request;
  if (req.method !== 'GET') return;
  const url = new URL(req.url);
  if (url.origin !== self.location.origin) return;

  // صفحات: من الشبكة الأول، ولو مفيش نت من الكاش أو صفحة الأوفلاين
  if (req.mode === 'navigate') {
    event.respondWith(
      fetch(req)
        .then((res) => {
          const copy = res.clone();
          caches.open(VERSION).then((cache) => cache.put(req, copy)).catch(() => {});
          return res;
        })
        .catch(() =>
          caches.match(req, { ignoreSearch: true })
            .then((cached) => cached || caches.match(`${BASE}offline/`, { ignoreSearch: true }))
            .then((cached) => cached || new Response('', { status: 504, statusText: 'offline' }))
        )
    );
    return;
  }

  // أصول ثابتة: من الكاش الأول (سرعة + أوفلاين)، والتحديث في الخلفية
  if (isStatic(url)) {
    event.respondWith(
      caches.match(req).then((cached) => {
        const network = fetch(req)
          .then((res) => {
            if (res && res.status === 200) {
              const copy = res.clone();
              caches.open(VERSION).then((cache) => cache.put(req, copy)).catch(() => {});
            }
            return res;
          })
          .catch(() => cached);
        return cached || network;
      })
    );
    return;
  }

  event.respondWith(fetch(req).catch(() => caches.match(req, { ignoreSearch: true })));
});

// استقبال رسالة من الصفحة لتحديث الكاش فورًا بعد نشر نسخة جديدة
self.addEventListener('message', (event) => {
  if (event.data === 'skip-waiting') self.skipWaiting();
});

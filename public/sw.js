/* Kallim service worker — offline shell for a static export on GitHub Pages */
const VERSION = 'kallim-v1';
const BASE = new URL(self.registration.scope).pathname; // e.g. /kallim/

const PRECACHE = [
  BASE,
  `${BASE}courses/`,
  `${BASE}placement/`,
  `${BASE}pricing/`,
  `${BASE}about/`,
  `${BASE}contact/`,
  `${BASE}offline/`,
  `${BASE}manifest.webmanifest`,
  `${BASE}fonts/fonts.css`,
  `${BASE}icons/icon-192.png`,
  `${BASE}icons/icon-512.png`,
  `${BASE}images/hero.webp`,
  `${BASE}images/how-it-works.webp`,
  `${BASE}images/cover-a1.webp`,
];

self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(VERSION).then((cache) =>
      Promise.all(PRECACHE.map((url) => cache.add(new Request(url, { cache: 'reload' })).catch(() => null)))
    ).then(() => self.skipWaiting())
  );
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys().then((keys) => Promise.all(keys.filter((k) => k !== VERSION).map((k) => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', (event) => {
  const req = event.request;
  if (req.method !== 'GET') return;
  const url = new URL(req.url);
  if (url.origin !== self.location.origin) return;

  if (req.mode === 'navigate') {
    event.respondWith(
      fetch(req)
        .then((res) => {
          const copy = res.clone();
          caches.open(VERSION).then((cache) => cache.put(req, copy)).catch(() => {});
          return res;
        })
        .catch(() =>
          caches.match(req).then((cached) => cached || caches.match(`${BASE}offline/`))
        )
    );
    return;
  }

  if (url.pathname.includes('/_next/static/') || url.pathname.includes('/fonts/') || url.pathname.includes('/images/') || url.pathname.includes('/icons/')) {
    event.respondWith(
      caches.match(req).then((cached) =>
        cached ||
        fetch(req).then((res) => {
          const copy = res.clone();
          caches.open(VERSION).then((cache) => cache.put(req, copy)).catch(() => {});
          return res;
        }).catch(() => cached)
      )
    );
    return;
  }

  event.respondWith(fetch(req).catch(() => caches.match(req)));
});

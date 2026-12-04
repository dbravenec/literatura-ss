/* ==========================================================================
   SPŠ Mechatronika – Service Worker
   Strategie: Network-First (vždy čerstvá verze online, zejména pro data/*),
   při výpadku sítě se použije cache → celý portál funguje offline.
   ========================================================================== */
'use strict';

const CACHE = 'sps-mechatronika-v10';
const PRECACHE = [
  './',
  './index.html',
  './style.css',
  './app.js',
  './portal.js',
  './visuals.js',
  './data/index.js',
  './data/literatura.js',
  './data/sps.js',
  './data/elektrotechnika.js',
  './data/automatizace.js',
  './manifest.json',
  './icons/icon.svg',
  './icons/icon-192.png',
  './icons/icon-512.png',
  './icons/icon-maskable-512.png',
  './icons/apple-touch-icon.png',
  './icons/favicon-32.png'
];

self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(CACHE)
      .then((cache) => cache.addAll(PRECACHE))
      .then(() => self.skipWaiting())
  );
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys()
      .then((keys) => Promise.all(keys.filter((k) => k !== CACHE).map((k) => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', (event) => {
  const req = event.request;
  if (req.method !== 'GET') return;
  const url = new URL(req.url);

  const isSameOrigin = url.origin === self.location.origin;
  const isKatexCdn = url.hostname === 'cdn.jsdelivr.net' && url.pathname.includes('/katex@');
  if (!isSameOrigin && !isKatexCdn) return;

  event.respondWith(
    fetch(req)
      .then((res) => {
        if (res && (res.ok || res.type === 'opaque')) {
          const copy = res.clone();
          const key = isSameOrigin ? new Request(url.origin + url.pathname) : req;
          caches.open(CACHE).then((cache) => cache.put(key, copy));
        }
        return res;
      })
      .catch(() =>
        caches.match(req, { ignoreSearch: isSameOrigin }).then((hit) => {
          if (hit) return hit;
          if (req.mode === 'navigate') return caches.match('./index.html');
          return Response.error();
        })
      )
  );
});

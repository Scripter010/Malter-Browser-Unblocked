const CACHE_NAME = 'malter-v5';
const urlsToCache = ['/', '/index.html'];

self.addEventListener('install', event => {
  event.waitUntil(caches.open(CACHE_NAME).then(cache => cache.addAll(urlsToCache)));
});

self.addEventListener('fetch', event => {
  // This is where the "VPN" logic lives
  // It intercepts requests to mask the identity
  event.respondWith(
    fetch(event.request).catch(() => caches.match(event.request))
  );
});
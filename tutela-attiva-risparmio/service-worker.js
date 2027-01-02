const CACHE_PREFIX = 'amev-tutela-risparmio-';
const CACHE_NAME = `${CACHE_PREFIX}v1`;
const SHELL = [
  '/tutela-attiva-risparmio/',
  '/tutela-attiva-risparmio/index.html',
  '/tutela-attiva-risparmio/manifest.webmanifest',
  '/tutela-attiva-risparmio/pwa.js',
  '/esame-preventivo.css',
  '/icon-192.png',
  '/icon-512.png',
  ...Array.from({ length: 10 }, (_, index) =>
    `/Images/esame-preventivo-bancario/pagina-${String(index + 1).padStart(2, '0')}.webp`)
];

self.addEventListener('install', event => {
  event.waitUntil(caches.open(CACHE_NAME).then(cache => cache.addAll(SHELL)));
});

self.addEventListener('activate', event => {
  event.waitUntil((async () => {
    const names = await caches.keys();
    await Promise.all(names
      .filter(name => name.startsWith(CACHE_PREFIX) && name !== CACHE_NAME)
      .map(name => caches.delete(name)));
    await self.clients.claim();
  })());
});

self.addEventListener('fetch', event => {
  const request = event.request;
  const url = new URL(request.url);
  if (request.method !== 'GET' || url.origin !== self.location.origin || !SHELL.includes(url.pathname)) return;

  event.respondWith((async () => {
    const cache = await caches.open(CACHE_NAME);
    try {
      const response = await fetch(request);
      if (response.ok) await cache.put(url.pathname, response.clone());
      return response;
    } catch (error) {
      const cached = await cache.match(url.pathname);
      if (cached) return cached;
      throw error;
    }
  })());
});

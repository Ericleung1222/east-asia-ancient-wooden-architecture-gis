const SHELL = 'gis-shell-v2';
const TILES = 'sat-tiles-v1';
const SHELL_FILES = ['offline.html', 'manifest.webmanifest', 'icon-512.png'];

self.addEventListener('install', e => {
  e.waitUntil(caches.open(SHELL).then(c => c.addAll(SHELL_FILES)).then(() => self.skipWaiting()));
});
self.addEventListener('activate', e => {
  e.waitUntil(
    caches.keys()
      .then(keys => Promise.all(keys.filter(k => k !== SHELL && k !== TILES).map(k => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});
self.addEventListener('fetch', e => {
  const url = new URL(e.request.url);
  if (url.hostname.endsWith('tiles.maps.eox.at')) {
    e.respondWith(
      caches.open(TILES).then(async cache => {
        const hit = await cache.match(e.request.url);
        if (hit) return hit;
        const res = await fetch(e.request);
        if (res && (res.ok || res.type === 'opaque')) cache.put(e.request.url, res.clone());
        return res;
      })
    );
    return;
  }
  if (url.hostname === 'unpkg.com') {
    e.respondWith(
      caches.open(SHELL).then(async cache => {
        const hit = await cache.match(e.request.url);
        if (hit) return hit;
        const res = await fetch(e.request);
        if (res && (res.ok || res.type === 'opaque')) cache.put(e.request.url, res.clone());
        return res;
      })
    );
    return;
  }
  if (url.origin === location.origin) {
    // Network first so updates arrive; fall back to cache when offline.
    e.respondWith(
      fetch(e.request)
        .then(res => {
          const copy = res.clone();
          caches.open(SHELL).then(c => c.put(e.request, copy));
          return res;
        })
        .catch(() => caches.match(e.request, { ignoreSearch: true }))
    );
  }
});

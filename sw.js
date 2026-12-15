// Keeps the app working offline (for example in a store with bad reception).
// Bump VERSION whenever app files change so phones pick up the new version.
const VERSION = 'v20';
const FILES = ['./', 'index.html', 'styles.css', 'app.js', 'data.js', 'manifest.webmanifest',
  'icons/icon.svg', 'icons/icon-180.png', 'icons/icon-192.png', 'icons/icon-512.png',
  'icons/stores/lidl.svg', 'icons/stores/ah.svg', 'icons/stores/jumbo.svg', 'icons/stores/aldi.svg', 'icons/stores/kruidvat.svg',
  'icons/stores/etos.svg', 'icons/stores/dm.svg', 'icons/stores/amazon.svg'];

self.addEventListener('install', e => {
  e.waitUntil(caches.open(VERSION).then(c => c.addAll(FILES.map(f => new Request(f, { cache: 'reload' })))).then(() => self.skipWaiting()));
});

self.addEventListener('activate', e => {
  e.waitUntil(caches.keys()
    .then(keys => Promise.all(keys.filter(k => k !== VERSION).map(k => caches.delete(k))))
    .then(() => self.clients.claim()));
});

// Network first (so updates arrive), falling back to the saved copy when offline.
// 'no-cache' makes the browser check with the server every time instead of reusing
// its own short-term copy, so a new version shows up on the next open.
self.addEventListener('fetch', e => {
  if (e.request.method !== 'GET') return;
  // Only this app's own files; Google Sheet requests always go straight to the network.
  if (new URL(e.request.url).origin !== self.location.origin) return;
  e.respondWith(
    fetch(e.request.url, { cache: 'no-cache' })
      .then(res => {
        const copy = res.clone();
        caches.open(VERSION).then(c => c.put(e.request, copy));
        return res;
      })
      .catch(() => caches.match(e.request, { ignoreSearch: true }))
  );
});

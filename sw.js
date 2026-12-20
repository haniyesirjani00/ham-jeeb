// Keeps the app working offline. Data sync with GitHub always goes to the network.
const CACHE = 'ham-jeeb-v1';
const SHELL = ['./', 'index.html', 'manifest.webmanifest', 'vazirmatn.woff2', 'fonts/IRANSans-Regular.woff2', 'fonts/IRANSans-Bold.woff2', 'icon-192.png', 'icon-512.png'];
self.addEventListener('install', e => { e.waitUntil(caches.open(CACHE).then(c => c.addAll(SHELL)).then(() => self.skipWaiting())); });
self.addEventListener('activate', e => {
  e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k !== CACHE).map(k => caches.delete(k)))).then(() => self.clients.claim()));
});
self.addEventListener('fetch', e => {
  const url = new URL(e.request.url);
  if (e.request.method !== 'GET' || url.origin !== location.origin) return;
  const key = url.pathname.endsWith('/') ? './' : e.request;
  // network first (so updates arrive), cache as fallback when offline
  e.respondWith(fetch(e.request).then(r => {
    if (r.ok) { const copy = r.clone(); caches.open(CACHE).then(c => c.put(key, copy)); }
    return r;
  }).catch(() => caches.match(key, {ignoreSearch: true}).then(r => r || caches.match('./'))));
});

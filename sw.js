// Modo sin internet: la primera vez que se abre la presentación se guarda; después abre aunque no haya red.
// Red primero (para recibir siempre la versión más nueva) y, si no hay conexión, la copia guardada.
const CACHE = 'spotify-por-dentro-v1';
const FILES = ['./', './index.html', './app/manifest.webmanifest', './app/icon-192.png', './app/icon-512.png', './app/apple-touch-icon.png', './app/favicon-32.png'];
self.addEventListener('install', e => { e.waitUntil(caches.open(CACHE).then(c => c.addAll(FILES)).then(() => self.skipWaiting())); });
self.addEventListener('activate', e => { e.waitUntil(caches.keys().then(k => Promise.all(k.filter(n => n !== CACHE).map(n => caches.delete(n)))).then(() => self.clients.claim())); });
self.addEventListener('fetch', e => {
  if (e.request.method !== 'GET' || new URL(e.request.url).origin !== location.origin) return;
  e.respondWith(fetch(e.request).then(r => { const copy = r.clone(); caches.open(CACHE).then(c => c.put(e.request, copy)); return r; })
    .catch(() => caches.match(e.request).then(m => m || caches.match('./index.html'))));
});

// Офлайн-кеш. При изменении файлов увеличь VERSION.
const VERSION = 'zubki-v2';
const FILES = [
  "fonts/fonts.css",
  "fonts/nunito-800-cyrillic-ext.woff2",
  "fonts/nunito-800-cyrillic.woff2",
  "fonts/nunito-800-latin.woff2",
  "fonts/nunito-900-cyrillic-ext.woff2",
  "fonts/nunito-900-cyrillic.woff2",
  "fonts/nunito-900-latin.woff2",
  "fonts/unbounded-900-cyrillic-ext.woff2",
  "fonts/unbounded-900-cyrillic.woff2",
  "fonts/unbounded-900-latin.woff2",
  "icons/apple-touch-icon.png",
  "icons/icon-192.png",
  "icons/icon-512.png",
  "img/bg-candy.webp",
  "img/bg-sea.webp",
  "img/brush-candy.webp",
  "img/brush-sea.webp",
  "img/dirty-0.webp",
  "img/dirty-1.webp",
  "img/dirty-2.webp",
  "img/dirty-3.webp",
  "img/mouth.webp",
  "img/pirate-happy.webp",
  "img/pirate.webp",
  "img/princess-happy.webp",
  "img/princess.webp",
  "img/teeth-0.webp",
  "img/teeth-1.webp",
  "img/teeth-2.webp",
  "img/teeth-3.webp",
  "./",
  "manifest.webmanifest",
];
self.addEventListener('install', e => {
  e.waitUntil(caches.open(VERSION).then(c => c.addAll(FILES)).then(() => self.skipWaiting()));
});
self.addEventListener('activate', e => {
  e.waitUntil(caches.keys().then(keys => Promise.all(keys.filter(k => k !== VERSION).map(k => caches.delete(k)))).then(() => self.clients.claim()));
});
self.addEventListener('fetch', e => {
  if (e.request.method !== 'GET' || e.request.url.endsWith('.mp4')) return;
  if (e.request.mode === 'navigate') {
    // свежая страница из сети, без сети — из кеша
    e.respondWith(fetch(e.request).then(r => { const c = r.clone(); caches.open(VERSION).then(k => k.put('./', c)); return r; })
      .catch(() => caches.match('./')));
    return;
  }
  e.respondWith(caches.match(e.request, { ignoreSearch: true }).then(r => r || fetch(e.request)));
});

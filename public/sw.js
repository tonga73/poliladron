// La app completa se guarda al instalar y siempre abre desde el teléfono.
// server.js reemplaza la versión: cada deploy se descarga en segundo plano y se usa al volver a abrir.
const C = 'poliladron-__VERSION__';
const FILES = ['/', '/manifest.webmanifest', '/icon-180.png', '/icon-192.png', '/icon-512.png', '/icon-maskable.png',
  '/fonts/figtree-latin-400-normal.woff2', '/fonts/figtree-latin-600-normal.woff2', '/fonts/figtree-latin-800-normal.woff2', '/fonts/gloock-latin-400-normal.woff2'];
self.addEventListener('install', e => e.waitUntil(
  caches.open(C).then(c => c.addAll(FILES.map(u => new Request(u, { cache: 'reload' })))).then(() => self.skipWaiting())));
self.addEventListener('activate', e => e.waitUntil(
  caches.keys().then(ks => Promise.all(ks.filter(k => k.startsWith('poliladron-') && k !== C).map(k => caches.delete(k)))).then(() => self.clients.claim())));
self.addEventListener('fetch', e => {
  const u = new URL(e.request.url);
  if (e.request.method !== 'GET' || u.origin !== location.origin || u.pathname === '/health') return;
  const key = e.request.mode === 'navigate' ? '/' : u.pathname;
  e.respondWith(caches.open(C).then(c => c.match(key)).then(r => r || fetch(e.request)));
});

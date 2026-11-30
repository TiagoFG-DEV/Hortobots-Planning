// Service Worker — Hortobots Planning Mobile (v0.1)
// Estratégia: Offline-first para shell do app e dados JSON da API;
// exclui fotos e vídeos de mídia pesada do cache offline conforme política mobile.

const APP_CACHE = 'hortobots-app-v0.1';
const DATA_CACHE = 'hortobots-data-v0.1';

const SHELL_URLS = [
  '/',
  '/index.html',
  '/manifest.webmanifest',
  '/icon-32.png',
  '/icon-192.png',
  '/icon-512.png'
];

const MEDIA_EXT_RE = /\.(mp4|webm|mov|ogg|m4v|avi|mkv|jpg|jpeg|png|webp|gif|heic)(\?|$)/i;

self.addEventListener('install', event => {
  event.waitUntil(
    caches.open(APP_CACHE).then(cache => cache.addAll(SHELL_URLS).catch(() => {}))
  );
  self.skipWaiting();
});

self.addEventListener('activate', event => {
  event.waitUntil(
    caches.keys().then(keys =>
      Promise.all(
        keys
          .filter(k => k !== APP_CACHE && k !== DATA_CACHE)
          .map(k => caches.delete(k))
      )
    )
  );
  self.clients.claim();
});

self.addEventListener('fetch', event => {
  const req = event.request;
  if (req.method !== 'GET') return;

  const url = new URL(req.url);

  // Não cachear fotos e vídeos de mídia do usuário / uploads
  if (url.pathname.includes('/uploads/') || url.pathname.includes('/media/') || MEDIA_EXT_RE.test(url.pathname)) {
    if (!SHELL_URLS.includes(url.pathname) && !url.pathname.startsWith('/assets/')) {
      return;
    }
  }

  // Dados da API (JSON): Network-first com fallback para cache offline
  if (url.pathname.startsWith('/api/')) {
    event.respondWith(
      fetch(req)
        .then(res => {
          if (res && res.ok) {
            const clone = res.clone();
            caches.open(DATA_CACHE).then(cache => cache.put(req, clone));
          }
          return res;
        })
        .catch(() => caches.match(req))
    );
    return;
  }

  // Shell e assets estáticos: Stale-while-revalidate
  event.respondWith(
    caches.match(req).then(cached => {
      const networkFetch = fetch(req)
        .then(res => {
          if (res && res.ok) {
            const clone = res.clone();
            caches.open(APP_CACHE).then(cache => cache.put(req, clone));
          }
          return res;
        })
        .catch(() => cached);
      return cached || networkFetch;
    })
  );
});

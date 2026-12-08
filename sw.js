// Stessa Idea: cache per giocare anche offline.
// I file del gioco arrivano sempre dalla rete quando c'è connessione; il numero qui sotto
// serve a svuotare la cache vecchia quando cambi questo file.
const CACHE = 'stessa-idea-v10';
const ASSETS = [
  './',
  './index.html',
  './manifest.webmanifest',
  './icons/icon-192.png',
  './icons/icon-512.png',
  './icons/icon-maskable-512.png',
  './icons/apple-touch-icon.png'
];

self.addEventListener('install', e => {
  e.waitUntil(caches.open(CACHE).then(c => c.addAll(ASSETS)).then(() => self.skipWaiting()));
});

self.addEventListener('activate', e => {
  e.waitUntil(
    caches.keys()
      .then(keys => Promise.all(keys.filter(k => k !== CACHE).map(k => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

// Risponde subito dalla cache e intanto scarica la versione aggiornata.
// Mette in cache solo i file del gioco, i font, le librerie dai CDN e le foto di Wikipedia.
// Tutto il resto (per esempio il server che collega i telefoni) passa diretto.
const CDN = /(^|\.)(fonts\.googleapis\.com|fonts\.gstatic\.com|cdn\.jsdelivr\.net|cdnjs\.cloudflare\.com|upload\.wikimedia\.org|en\.wikipedia\.org)$/;
self.addEventListener('fetch', e => {
  if (e.request.method !== 'GET') return;
  const url = new URL(e.request.url);
  const own = url.origin === self.location.origin;
  if (!own && !CDN.test(url.hostname)) return;
  // File del gioco: prima la rete, così ogni aggiornamento arriva subito; la cache serve solo offline.
  if (own) {
    e.respondWith(
      fetch(e.request).then(res => {
        if (res && res.ok) caches.open(CACHE).then(c => c.put(e.request, res.clone()));
        return res;
      }).catch(() => caches.match(e.request).then(hit => hit || caches.match('./index.html')))
    );
    return;
  }
  // Font, librerie e foto: prima la cache (non cambiano), poi la rete.
  e.respondWith(
    caches.open(CACHE).then(cache =>
      cache.match(e.request).then(hit => {
        const net = fetch(e.request).then(res => {
          if (res && (res.ok || res.type === 'opaque')) cache.put(e.request, res.clone());
          return res;
        }).catch(() => hit);
        return hit || net;
      })
    )
  );
});

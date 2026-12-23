// Offline-Cache für die Aufmaß-App. Bei Änderungen VERSION erhöhen.
const VERSION = 'aufmass-v59';
const FILES = ['./', './index.html', './manifest.webmanifest', './icon-180.png', './icon-192.png', './icon-512.png', './lib/html2pdf.bundle.min.js', './lib/pdf.min.mjs', './lib/pdf.worker.min.mjs', './lib/jspdf.umd.min.js'];

self.addEventListener('install', e => {
  e.waitUntil(caches.open(VERSION).then(c => c.addAll(FILES)).then(() => self.skipWaiting()));
});

self.addEventListener('activate', e => {
  e.waitUntil(
    caches.keys().then(keys => Promise.all(keys.filter(k => k !== VERSION).map(k => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

// Netz zuerst (damit Updates ankommen), sonst Cache (offline beim Kunden).
self.addEventListener('fetch', e => {
  if (e.request.method !== 'GET') return;
  if (new URL(e.request.url).origin !== location.origin) return;   // Abgleich-Server nie zwischenspeichern
  e.respondWith(
    fetch(e.request, { cache: 'no-cache' })   // immer beim Server nachfragen, nicht den Browser-Cache nehmen
      .then(res => {
        const copy = res.clone();
        caches.open(VERSION).then(c => c.put(e.request, copy));
        return res;
      })
      .catch(() => caches.match(e.request, { ignoreSearch: true }).then(r => r || caches.match('./index.html')))
  );
});

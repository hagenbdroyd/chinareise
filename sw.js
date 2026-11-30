// Offline-Speicher der Chinareise – automatisch erzeugt von tools/release.py
const CACHE = 'chinareise-v14';
const ASSETS = [
  './',
  'index.html',
  'manifest.webmanifest',
  'icons/icon-180.png',
  'vendor/fonts.css?v=14',
  'styles.css?v=14',
  'vendor/hanzi-writer.min.js?v=14',
  'vendor/hanzi-data.js?v=14',
  'app.js?v=14',
  'vendor/fonts/mashanzheng-0.woff2',
  'vendor/fonts/nunito-0.woff2',
  'vendor/fonts/nunito-1.woff2',
  'vendor/fonts/nunito-10.woff2',
  'vendor/fonts/nunito-11.woff2',
  'vendor/fonts/nunito-12.woff2',
  'vendor/fonts/nunito-13.woff2',
  'vendor/fonts/nunito-14.woff2',
  'vendor/fonts/nunito-15.woff2',
  'vendor/fonts/nunito-16.woff2',
  'vendor/fonts/nunito-17.woff2',
  'vendor/fonts/nunito-18.woff2',
  'vendor/fonts/nunito-19.woff2',
  'vendor/fonts/nunito-2.woff2',
  'vendor/fonts/nunito-3.woff2',
  'vendor/fonts/nunito-4.woff2',
  'vendor/fonts/nunito-5.woff2',
  'vendor/fonts/nunito-6.woff2',
  'vendor/fonts/nunito-7.woff2',
  'vendor/fonts/nunito-8.woff2',
  'vendor/fonts/nunito-9.woff2',
  'icons/icon-192.png',
  'icons/icon-512.png',
];

self.addEventListener('install', (e) => {
  e.waitUntil(caches.open(CACHE).then((c) => c.addAll(ASSETS)).then(() => self.skipWaiting()));
});
self.addEventListener('activate', (e) => {
  e.waitUntil(caches.keys()
    .then((keys) => Promise.all(keys.filter((k) => k.startsWith('chinareise-') && k !== CACHE).map((k) => caches.delete(k))))
    .then(() => self.clients.claim()));
});
self.addEventListener('fetch', (e) => {
  const req = e.request;
  if (req.method !== 'GET' || new URL(req.url).origin !== location.origin) return;
  // Seite selbst: erst Netz (für Updates), offline aus dem Speicher
  if (req.mode === 'navigate') {
    e.respondWith(fetch(req).then((res) => {
      const copy = res.clone(); caches.open(CACHE).then((c) => c.put('./', copy)); return res;
    }).catch(() => caches.match('./')));
    return;
  }
  // Alles andere (versionierte Dateien): erst Speicher, sonst Netz
  e.respondWith(caches.match(req).then((hit) => hit || fetch(req).then((res) => {
    if (res.ok) { const copy = res.clone(); caches.open(CACHE).then((c) => c.put(req, copy)); }
    return res;
  })));
});

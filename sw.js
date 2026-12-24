// Rehberi telefona indirir, internetsiz açar.
const AD = 'phuket-cep-2026.12.24-bb7a52';
const DOSYA = ['./', 'manifest.webmanifest', 'ikon-180.png', 'ikon-192.png', 'ikon-512.png'];
self.addEventListener('install', e => e.waitUntil(caches.open(AD).then(c => c.addAll(DOSYA.map(d => new Request(d, { cache: 'reload' })))).then(() => self.skipWaiting())));
self.addEventListener('activate', e => e.waitUntil(caches.keys().then(l => Promise.all(l.filter(a => a.startsWith('phuket-cep-') && a !== AD).map(a => caches.delete(a)))).then(() => self.clients.claim())));
self.addEventListener('fetch', e => {
  const u = new URL(e.request.url);
  if (e.request.method !== 'GET' || u.origin !== location.origin) return;
  const sayfa = e.request.mode === 'navigate';
  e.respondWith(caches.open(AD).then(c => c.match(sayfa ? './' : e.request, { ignoreSearch: true })).then(r => r || fetch(e.request)));
});

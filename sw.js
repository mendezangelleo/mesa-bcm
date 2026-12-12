// Guarda la app para usarla sin conexión. Red primero (siempre la versión más nueva), caché si no hay señal.
const CACHE = 'mesa-bcm-v7';
const FILES = ['./', './index.html', './bank.json', './guia.json', './manifest.webmanifest', './icon-192.png', './icon-512.png', './estudiar.html', './temas/00.json', './temas/01.json', './temas/02.json', './temas/03.json', './temas/04.json', './temas/05.json', './temas/06.json', './temas/07.json', './temas/08.json', './temas/09.json', './temas/10.json', './temas/11.json', './temas/12.json', './temas/13.json', './temas/14.json', './temas/15.json', './temas/16.json', './temas/17.json', './temas/18.json'];
self.addEventListener('install', e => { e.waitUntil(caches.open(CACHE).then(c => c.addAll(FILES))); self.skipWaiting(); });
self.addEventListener('activate', e => { e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k !== CACHE).map(k => caches.delete(k))))); self.clients.claim(); });
self.addEventListener('fetch', e => {
  const u = new URL(e.request.url);
  if (e.request.method !== 'GET' || u.origin !== location.origin) return;
  e.respondWith(fetch(e.request.url,{cache:'no-cache'}).then(r => { const copy = r.clone(); caches.open(CACHE).then(c => c.put(e.request, copy)); return r; })
    .catch(() => caches.match(e.request, { ignoreSearch: true }).then(r => r || caches.match('./index.html'))));
});

self.addEventListener('install', e => {
  self.skipWaiting();
  e.waitUntil(caches.open('dmalu-v2').then(c => c.addAll(['./','./index.html','./manifest.json','./logo.png'])));
});
self.addEventListener('activate', e => {
  e.waitUntil(caches.keys().then(keys => Promise.all(keys.map(k => { if(k !== 'dmalu-v2') return caches.delete(k); }))));
  return self.clients.claim();
});
self.addEventListener('fetch', e => {
  e.respondWith(fetch(e.request).catch(() => caches.match(e.request)));
});

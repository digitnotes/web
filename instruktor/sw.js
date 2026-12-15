// DigitNotes Inštruktor – service worker (obseg: /web/instruktor/)
const C = 'dni-v3-2-0';
const SHELL = ['./', 'index.html', 'ins.css', 'ins.js', 'theme.js', 'manifest.webmanifest', 'Logo.png', 'icon-192.png', '../app/app.css', '../app/config.js'];
self.addEventListener('install', e => { self.skipWaiting(); e.waitUntil(caches.open(C).then(c => c.addAll(SHELL)).catch(() => {})); });
self.addEventListener('activate', e => e.waitUntil(caches.keys().then(k => Promise.all(k.filter(x => x !== C && x.startsWith('dni-')).map(x => caches.delete(x)))).then(() => self.clients.claim())));
// samo lastne datoteke aplikacije; zahtev na strežnik (osebni podatki) NE shranjujemo
self.addEventListener('fetch', e => {
  const u = new URL(e.request.url);
  if (e.request.method !== 'GET' || u.origin !== location.origin) return;
  e.respondWith(fetch(e.request, { cache: 'no-cache' }).then(r => { if (r.ok) { const c = r.clone(); caches.open(C).then(x => x.put(e.request, c)); } return r; })
    .catch(() => caches.match(e.request).then(r => r || (e.request.mode === 'navigate' ? caches.match('index.html') : undefined))));
});
self.addEventListener('push', e => {
  let m = {}; try { m = e.data ? e.data.json() : {}; } catch { m = { body: e.data && e.data.text() }; }
  e.waitUntil(self.registration.showNotification(m.title || 'DigitNotes Inštruktor', { body: m.body || 'Imaš novo obvestilo.', icon: 'icon-192.png', badge: 'icon-192.png', tag: m.tag || 'dni', vibrate: [200, 100, 200], data: { url: m.url || './' } }));
});
self.addEventListener('notificationclick', e => {
  e.notification.close();
  const url = e.notification.data?.url || './';
  e.waitUntil(self.clients.matchAll({ type: 'window', includeUncontrolled: true }).then(l => { for (const c of l) if ('navigate' in c) return c.navigate(url).then(w => w && w.focus()); return self.clients.openWindow(url); }));
});

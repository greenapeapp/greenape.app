// Offline-Speicher von greenape.app.
// WICHTIG: VERSION bei jedem Hochladen ändern, sonst bekommen die Handys die neue App nicht.
const VERSION = '2026-12-31-11';
const CACHE = 'greenape-app-' + VERSION;

const APP = ['index.html', 'sim.html', 'karte.html', 'nativ.js', 'figuren.js', 'tiefen.js', 'zonen.js', 'regeln.js', 'messung.js', 'seetiefen.js', 'koeder3d.js', 'koeder3d2.js', 'koeder3d3.js', 'koeder3d4.js', 'KOEDERDATEI.txt', 'koeder-beispiel.json', 'gelaende.js', 'gelaende-nah.jpg', 'gelaende-fern.jpg', 'manifest.webmanifest', 'icons/icon-180.png', 'icons/icon-192.png', 'icons/icon-512.png'];
const LIBS = [
  'https://cdn.jsdelivr.net/npm/three@0.147.0/build/three.min.js',
  'https://cdn.jsdelivr.net/npm/three@0.147.0/examples/js/controls/OrbitControls.js',
  'https://cdn.jsdelivr.net/npm/fflate@0.8.2/umd/index.js',
  'https://cdn.jsdelivr.net/npm/pdfjs-dist@3.11.174/legacy/build/pdf.min.js',
  'https://cdn.jsdelivr.net/npm/pdfjs-dist@3.11.174/legacy/build/pdf.worker.min.js',
  // Gleiche Version wie FBV in index.html
  'https://www.gstatic.com/firebasejs/12.8.0/firebase-app.js',
  'https://www.gstatic.com/firebasejs/12.8.0/firebase-auth.js',
  'https://www.gstatic.com/firebasejs/12.8.0/firebase-firestore.js',
];
// Gleiche Adressen wie in index.html und sim.html
const FONTS = [
  'https://fonts.googleapis.com/css2?family=Barlow:wght@400;500;600&family=Barlow+Condensed:ital,wght@1,700;1,800&display=swap',
  'https://fonts.googleapis.com/css2?family=Barlow:wght@400;500;600;700&display=swap',
];
const FONT_HOSTS = ['fonts.googleapis.com', 'fonts.gstatic.com'];
const ANY = { ignoreVary: true };

// Fremde Dateien haben eine feste Version, darum zuerst im alten Speicher suchen
async function keep(cache, url) {
  const old = await caches.match(url, ANY);
  const res = old || await fetch(url, { mode: 'cors', credentials: 'omit' });
  if (!res.ok) throw new Error(url + ' ' + res.status);
  await cache.put(url, res.clone());
  return res;
}
async function keepFont(cache, url) {
  const css = await (await keep(cache, url)).text();
  await Promise.all([...css.matchAll(/url\((https:[^)]+)\)/g)].map(m => keep(cache, m[1])));
}

self.addEventListener('install', e => e.waitUntil((async () => {
  const cache = await caches.open(CACHE);
  // Alles oder nichts: fehlt eine dieser Dateien, bleibt die alte Version aktiv
  await cache.addAll(APP.map(u => new Request(u, { cache: 'reload' })));
  await Promise.all(LIBS.map(u => keep(cache, u)));
  // Ohne Schriften läuft die App auch
  await Promise.allSettled(FONTS.map(u => keepFont(cache, u)));
})()));

self.addEventListener('activate', e => e.waitUntil((async () => {
  for (const k of await caches.keys()) if (k.startsWith('greenape-app-') && k !== CACHE) await caches.delete(k);
  await self.clients.claim();
})()));

self.addEventListener('message', e => { if (e.data === 'neue-version') self.skipWaiting(); });

// Tippen auf eine Meldung des Handys öffnet die App
self.addEventListener('notificationclick', e => {
  e.notification.close();
  const t = e.notification.data?.termin;
  e.waitUntil(self.clients.matchAll({ type: 'window' }).then(l => {
    if (!l[0]) return self.clients.openWindow(t ? './?termin=' + encodeURIComponent(t) : './');
    if (t) l[0].postMessage({ termin: t });
    return l[0].focus();
  }));
});

// Meldung von der Zwischenstelle, kommt auch bei geschlossener App. Das iPhone verlangt, dass jede angezeigt wird
self.addEventListener('push', e => {
  let m = {};
  try { m = e.data.json(); } catch {}
  e.waitUntil(self.registration.showNotification(m.titel || 'greenape', { body: m.text || 'Es gibt etwas Neues bei den Reservationen.', tag: 'res-' + (m.termin || ''), renotify: true, icon: 'icons/icon-192.png', lang: 'de-CH', data: { termin: m.termin } }));
});

self.addEventListener('fetch', e => {
  const url = new URL(e.request.url);
  if (e.request.method !== 'GET') return;
  const own = url.origin === location.origin, font = FONT_HOSTS.includes(url.hostname);
  if (!own && !font && !LIBS.includes(url.href)) return;
  e.respondWith((async () => {
    const cache = await caches.open(CACHE);
    const start = own && url.pathname === new URL(self.registration.scope).pathname;
    const hit = await cache.match(start ? 'index.html' : e.request, { ...ANY, ignoreSearch: own });
    if (hit) return hit;
    return font ? keep(cache, url.href) : fetch(e.request);
  })());
});

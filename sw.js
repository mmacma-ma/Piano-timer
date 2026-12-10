// Offline support. The app's own files: served from cache and refreshed in the background.
// The piano-recognition library and model (pinned versions on other sites): downloaded once, then kept.
const CACHE = 'piano-timer-v2';
const SHELL = ['./', './index.html', './manifest.webmanifest', './icon.svg',
  './icon-192.png', './icon-512.png', './apple-touch-icon.png'];

self.addEventListener('install', e => {
  e.waitUntil(caches.open(CACHE).then(c => c.addAll(SHELL)).then(() => self.skipWaiting()));
});

self.addEventListener('activate', e => {
  e.waitUntil(caches.keys().then(keys => Promise.all(keys.map(k => {
    if (k === CACHE) return null;
    // carry the big recogniser files over instead of downloading them again
    return caches.open(k).then(old => old.keys().then(reqs => caches.open(CACHE).then(cur =>
      Promise.all(reqs.filter(r => new URL(r.url).origin !== self.location.origin)
        .map(r => old.match(r).then(res => res && cur.put(r, res))))
    ))).then(() => caches.delete(k));
  }))).then(() => self.clients.claim()));
});

const save = (req, res) => {
  if (res && (res.ok || res.type === 'opaque')) {
    const copy = res.clone();
    caches.open(CACHE).then(c => c.put(req, copy));
  }
  return res;
};

self.addEventListener('fetch', e => {
  const req = e.request;
  if (req.method !== 'GET' || !req.url.startsWith('http')) return;
  const sameOrigin = new URL(req.url).origin === self.location.origin;
  e.respondWith(caches.match(req, { ignoreSearch: sameOrigin }).then(hit => {
    if (hit && !sameOrigin) return hit;
    const net = fetch(req).then(res => save(req, res)).catch(() => hit);
    return hit || net;
  }));
});

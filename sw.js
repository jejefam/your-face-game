
const CACHE = 'face-1iugx38', LIST = ["./","manifest.webmanifest","icon-192.png","icon-512.png","assets/index-BpGt7eL4.js","assets/web-B-EcH-LF.js","assets/web-BqBup_gC.js","assets/web-D-okXqIX.js","assets/web-DC3uWEr0.js","assets/index-dLhAM2ZW.css"]
self.addEventListener('install', (e) => e.waitUntil(caches.open(CACHE).then((c) => c.addAll(LIST.map((u) => new Request(u, { cache: 'reload' })))).then(() => self.skipWaiting())))
self.addEventListener('activate', (e) => e.waitUntil(caches.keys().then((ks) => Promise.all(ks.filter((k) => k.startsWith('face-') && k !== CACHE).map((k) => caches.delete(k)))).then(() => self.clients.claim())))
self.addEventListener('message', (e) => { if (Array.isArray(e.data)) e.waitUntil(caches.open(CACHE).then((c) => Promise.allSettled(e.data.filter((u) => new URL(u).origin === location.origin).map((u) => c.add(u))))) })
const save = (req, res) => { if (res.ok) { const copy = res.clone(); caches.open(CACHE).then((c) => c.put(req, copy)) } return res }
self.addEventListener('fetch', (e) => {
  const req = e.request
  if (req.method !== 'GET' || new URL(req.url).origin !== location.origin) return
  if (req.mode === 'navigate') e.respondWith(fetch(req.url, { cache: 'no-cache' }).then((r) => save('./', r)).catch(() => caches.match('./')))
  else e.respondWith(caches.match(req).then((hit) => hit || fetch(req).then((r) => save(req, r))))
})

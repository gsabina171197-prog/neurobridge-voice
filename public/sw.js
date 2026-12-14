// NeuroBridge Voice — çevrimdışı çalışma için basit service worker.
// Strateji: sayfa istekleri için önce ağ (güncel sürüm), ağ yoksa önbellek;
// diğer dosyalar için önce önbellek. İletişim aracının internet kesildiğinde de açılması hedeflenir.
const CACHE = 'neurobridge-voice-v1'

self.addEventListener('install', (event) => {
  // Ana sayfayı ve sayfanın yüklediği derlenmiş JS/CSS dosyalarını (adları derlemede değişir) önceden önbelleğe al
  event.waitUntil(
    caches.open(CACHE).then(async (c) => {
      await c.addAll(['./', './manifest.webmanifest', './icon-192.png', './favicon.svg'])
      const html = await (await fetch('./')).text()
      const assets = [...html.matchAll(/(?:src|href)="(\.\/assets\/[^"]+)"/g)].map((m) => m[1])
      await c.addAll(assets)
    }),
  )
  self.skipWaiting()
})

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys().then((keys) => Promise.all(keys.filter((k) => k !== CACHE).map((k) => caches.delete(k)))),
  )
  self.clients.claim()
})

self.addEventListener('fetch', (event) => {
  const req = event.request
  if (req.method !== 'GET' || new URL(req.url).origin !== self.location.origin) return
  if (req.mode === 'navigate') {
    event.respondWith(
      fetch(req)
        .then((res) => {
          caches.open(CACHE).then((c) => c.put(req, res.clone()))
          return res
        })
        .catch(() => caches.match(req).then((r) => r || caches.match('./index.html'))),
    )
    return
  }
  event.respondWith(
    caches.match(req).then(
      (cached) =>
        cached ||
        fetch(req).then((res) => {
          if (res.ok) caches.open(CACHE).then((c) => c.put(req, res.clone()))
          return res
        }),
    ),
  )
})

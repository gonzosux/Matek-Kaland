// Let the new worker wait until all tabs using the previous version close.
const prefix = 'matekaland-' + self.registration.scope + '-'
const current = prefix + version
const files = Object.keys(integrity)
// Only repair with the exact bytes from this build, even during a release.
const requestFile = file => new Request(file, { cache: 'no-cache', integrity: integrity[file] })
self.addEventListener('install', event => {
  event.waitUntil(caches.open(current).then(cache => cache.addAll(files.map(requestFile))))
})
self.addEventListener('message', event => {
  const port = event.ports[0]
  if (event.data !== 'check-cache' || !port) return
  event.waitUntil((async () => {
    try {
      const cache = await caches.open(current)
      const present = new Set((await cache.keys()).map(request => request.url))
      const missing = files.filter(file => !present.has(new URL(file, self.registration.scope).href))
      if (missing.length) await cache.addAll(missing.map(requestFile))
      port.postMessage(true)
    } catch {
      port.postMessage(false)
    }
  })())
})
self.addEventListener('activate', event => {
  event.waitUntil((async () => {
    for (const name of await caches.keys()) {
      if (name.startsWith(prefix) && name !== current) await caches.delete(name)
    }
    await self.clients.claim()
  })())
})
self.addEventListener('fetch', event => {
  const request = event.request
  if (request.method !== 'GET' || !request.url.startsWith(self.registration.scope)) return
  const url = new URL(request.url)
  url.search = ''
  const key = url.href === self.registration.scope ? './index.html' : url.href
  event.respondWith((async () => {
    const cached = await caches.match(key, { cacheName: current }).catch(() => undefined)
    return cached || fetch(request)
  })())
})

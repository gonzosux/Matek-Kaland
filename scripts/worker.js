// Let the new worker wait until all tabs using the previous version close.
const prefix = 'matekaland-' + self.registration.scope + '-'
const current = prefix + version
self.addEventListener('install', event => {
  event.waitUntil(caches.open(current).then(cache => cache.addAll(files)))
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
    const cache = await caches.open(current)
    return await cache.match(key) || fetch(request)
  })())
})

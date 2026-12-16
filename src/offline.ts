const unavailable = 'Az offline játék nem biztosított. Kapcsolódj az internethez, és töltsd újra az oldalt!'
const ready = 'A játék internet nélkül is elérhető ezen az eszközön.'

// A registered worker may have lost some or all of its cached files.
function verify(worker: ServiceWorker) {
  return new Promise<boolean>(resolve => {
    const { port1, port2 } = new MessageChannel()
    function done(ok: boolean) {
      clearTimeout(timer)
      port1.close()
      resolve(ok)
    }
    const timer = setTimeout(() => done(false), 10000)
    port1.onmessage = event => done(event.data === true)
    worker.postMessage('check-cache', [port2])
  })
}

export function monitorOffline(label: HTMLElement) {
  if (!import.meta.env.PROD || !('serviceWorker' in navigator)) {
    label.textContent = 'Az offline játék itt nem érhető el.'
    return
  }

  let sequence = 0
  async function check() {
    const id = ++sequence
    label.textContent = 'Az offline játék ellenőrzése folyamatban van.'
    const timeout = setTimeout(() => {
      if (sequence === id) label.textContent = unavailable
    }, 20000)
    let message = unavailable
    try {
      const scope = new URL('./', location.href).href
      let registration = await navigator.serviceWorker.getRegistration(scope)
      if (registration?.scope !== scope) {
        registration = await navigator.serviceWorker.register('./sw.js', { scope })
      }
      if (registration.waiting) {
        message = 'Frissítés érkezett. Zárd be a játék összes ablakát, majd nyisd meg újra!'
      } else {
        const { active } = await navigator.serviceWorker.ready
        if (active && await verify(active)) message = ready
      }
    } catch {
      // Storage can be disabled or full. The online game still works.
    } finally {
      clearTimeout(timeout)
      if (sequence === id) label.textContent = message
    }
  }

  window.addEventListener('online', check)
  window.addEventListener('offline', check)
  document.getElementById('settings')!.addEventListener('click', check)
  void check()
}

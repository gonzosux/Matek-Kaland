// Optional same-origin PWA upgrade test with two real production builds.
import assert from 'node:assert/strict'
import { chromium, webkit } from 'playwright'
import { preview } from 'vite'

const previous = process.argv[2]
if (!previous) throw new Error('Add meg a v0.2.1 dist könyvtárát!')
const base = '/Matek-Kaland/'
const url = 'http://127.0.0.1:4197' + base
function serve(outDir) {
  return preview({ base, build: {outDir}, preview: { host: '127.0.0.1', port: 4197, strictPort: true } })
}

for (const engine of [chromium, webkit]) {
  const browser = await engine.launch()
  let server = await serve(previous)
  try {
    const context = await browser.newContext({
      hasTouch: true, isMobile: true, viewport: {width:640, height:360}, deviceScaleFactor: 3, reducedMotion: 'reduce',
    })
    const page = await context.newPage()
    await page.goto(url)
    await page.waitForFunction(() => navigator.serviceWorker.controller && document.querySelector('#offline').innerText.includes('internet nélkül'))
    assert.equal(await page.locator('#options .version').textContent(), 'v0.2.1')
    await page.locator('#site').tap()
    await page.getByText('8', {exact:true}).tap()
    assert.equal(await page.evaluate(() => localStorage.getItem('matekaland.bridge')), '{"version":1,"step":1}')

    await server.close()
    server = await serve('dist')
    await page.evaluate(async () => { await (await navigator.serviceWorker.ready).update() })
    await page.waitForFunction(async () => !!(await navigator.serviceWorker.ready).waiting)
    // Observe activation from outside the game scope, without keeping the
    // old worker alive. Closing its last tab starts an asynchronous handover.
    const probe = await context.newPage()
    const probeURL = new URL('/probe', url).href
    await probe.route(probeURL, route => route.fulfill({ contentType: 'text/html', body: 'OK' }))
    await probe.goto(probeURL)
    await page.close()
    await probe.waitForFunction(async scope => {
      const reg = await navigator.serviceWorker.getRegistration(scope)
      return reg?.active?.state === 'activated' && !reg.waiting && !reg.installing
    }, base)
    await probe.close()
    await context.setOffline(true)
    const offline = await context.newPage()
    await offline.goto(url)
    await offline.locator('#site').waitFor()
    assert.equal(await offline.locator('#options .version').textContent(), 'v0.2.2')
    await offline.waitForFunction(() => document.querySelector('#offline').innerText.includes('internet nélkül'))
    assert.equal((await offline.evaluate(() => caches.keys())).length, 1)
    await offline.locator('#site').tap()
    assert.equal(await offline.locator('#formula').textContent(), '14 − 6 = ?')
    await offline.getByText('8', {exact:true}).tap()
    await offline.getByText('Tovább').tap()
    assert.equal(await offline.locator('#stars').textContent(), '1')
    console.log(engine.name(), browser.version(), 'v0.2.1 → v0.2.2, offline folytatás, egy gyorsítótár, egy csillag')
  } finally {
    await browser.close()
    await server.close()
  }
}

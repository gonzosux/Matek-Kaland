// Local, opt-in measurement. No profiling code or telemetry in the shipped app.
import { chromium } from 'playwright'
import { preview } from 'vite'

const base = '/Matek-Kaland/'
const server = await preview({
  base, build: { outDir: process.argv[2] || 'dist' },
  preview: { host: '127.0.0.1', port: 4192, strictPort: true },
})
const browser = await chromium.launch()
const runs = []

async function measure(page) {
  await page.goto('http://127.0.0.1:4192' + base)
  await page.waitForFunction(() => window.firstMapPaint > 0)
  return page.evaluate(() => Math.round(window.firstMapPaint))
}

try {
  for (let i = 0; i < 5; i++) {
    const context = await browser.newContext({
      hasTouch: true, isMobile: true, viewport: { width: 1366, height: 1024 }, deviceScaleFactor: 2,
    })
    await context.addInitScript(() => {
      const proto = CanvasRenderingContext2D.prototype
      const clear = proto.clearRect
      window.framesDrawn = 0
      proto.clearRect = function (...args) {
        if (this.canvas.parentElement?.id === 'map' && !document.getElementById('site')?.hidden) {
          window.framesDrawn++
          if (window.framesDrawn === 1) {
            requestAnimationFrame(() => { window.firstMapPaint = performance.now() })
          }
        }
        return clear.apply(this, args)
      }
    })
    const page = await context.newPage()
    const cdp = await context.newCDPSession(page)
    async function heap() {
      await cdp.send('HeapProfiler.collectGarbage')
      const { usedSize } = await cdp.send('Runtime.getHeapUsage')
      return Math.round(usedSize / 1024)
    }
    const coldMs = await measure(page)
    await page.waitForFunction(() => document.getElementById('offline').textContent.includes('internet nélkül'))
    const idleFrames = await page.evaluate(async () => {
      const initial = window.framesDrawn
      await new Promise(resolve => setTimeout(resolve, 1000))
      return window.framesDrawn - initial
    })
    const heapKiB = await heap()
    await page.evaluate(() => {
      for (let i = 0; i < 30; i++) {
        document.querySelector('#site').click()
        document.querySelector('#task .close').click()
      }
    })
    await page.waitForTimeout(300)
    const after30KiB = await heap()
    await context.setOffline(true)
    const offlineMs = await measure(page)
    runs.push({ coldMs, offlineMs, idleFrames, heapKiB, after30KiB })
    await context.close()
  }
  const median = Object.fromEntries(Object.keys(runs[0]).map(key =>
    [key, runs.map(run => run[key]).sort((a,b) => a-b)[2]]))
  console.log(JSON.stringify({ chromium: browser.version(), runs, median }, null, 2))
} finally {
  await browser.close()
  await server.close()
}

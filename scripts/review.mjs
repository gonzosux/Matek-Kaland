// Opt-in review images. Pass the dist directory built from 4ee74ca.
import { readFileSync } from 'node:fs'
import { join } from 'node:path'
import { chromium } from 'playwright'
import { preview } from 'vite'

const previous = process.argv[2]
if (!previous) throw new Error('Add meg a v0.2.1 dist könyvtárát!')
const dir = 'docs/screenshots/v0.2.2/'
const browser = await chromium.launch()
const base = '/Matek-Kaland/'
const viewport = { width: 1366, height: 1024 }

async function capture(outDir, old) {
  const server = await preview({ base, build: { outDir }, preview: { host: '127.0.0.1', port: 4193, strictPort: true } })
  const page = await browser.newPage({ viewport, deviceScaleFactor: 2, hasTouch: true, isMobile: true, reducedMotion: 'reduce' })
  async function shot(name, clip) {
    await page.evaluate(() => Promise.all(Array.from(document.images).filter(i => i.src).map(i => i.decode())))
    await page.screenshot({path: dir + name + '.jpg', clip, scale: 'css', quality: 89})
  }
  try {
    await page.goto('http://127.0.0.1:4193' + base)
    await page.waitForSelector('#site')
    if (!old) {
      await shot('falu')
      await page.locator('#hide').tap()
      await shot('colopok', { x: 320, y: 354, width: 730, height: 390 })
      await page.locator('#site').tap()
      await page.getByText('8', {exact:true}).tap()
      await shot('deszkak')
      await page.setViewportSize({width:640,height:360})
      await shot('mobil-siker')
      await page.setViewportSize(viewport)
      await page.locator('#task .close').tap()
      await page.waitForSelector('#go:has-text("Folytatás")', { state: 'attached' })
      await shot('vaz', { x: 320, y: 354, width: 730, height: 390 })
      await page.locator('#site').tap()
      await page.getByText('8', {exact:true}).tap()
      await shot('almak')
      await page.getByText('Tovább').tap()
    } else {
      await page.evaluate(() => localStorage.setItem('matekaland.bridge','{"version":1,"step":2}'))
      await page.reload()
    }
    await page.waitForSelector('#go[aria-label="Gyakorlás"], #go:has-text("Gyakorlás")')
    await shot(old ? 'elotte' : 'utana')
    await page.screenshot({path: dir + (old ? 'hid-regi' : 'hid-uj') + '.jpg', quality: 92,
      clip: { x: 324, y: 380, width: 718, height: 342 }})
    if (!old) {
      await page.setViewportSize({width:640,height:360})
      await page.locator('#hedgehog').tap()
      await shot('mobil')
    }
  } finally {
    await page.close()
    await server.close()
  }
}

async function compare() {
  const page = await browser.newPage({ viewport: {width:1092, height:500} })
  const actors = [
    ['Kislány','girl/point'],['Szivárványtündér','fairy/point'],['Tövis','hedgehog/carry'],
    ['Mogyoró','rabbit/apples'],['Furfang','fox/side'],
    ['Tövis · pihenő','hedgehog/carry','hedgehog/idle'],
    ['Mogyoró · integetés','rabbit/wave'],['Szivárványtündér · taps','fairy/clap'],
  ]
  function image(dist, pose) {
    const data = readFileSync(join(dist,'art/characters',pose+'.webp')).toString('base64')
    return '<img src="data:image/webp;base64,'+data+'">'
  }
  for (const [part,rows] of [actors.slice(0,5),actors.slice(5)].entries()) {
    await page.setContent(`<style>
      body{margin:0;display:grid;grid-template-columns:repeat(4,1fr);background:#3d245a;color:white;font: bold 20px system-ui;text-align:center}
      header{padding:18px;background:#482878}b{grid-column:span 4;color:#ffe593;padding:8px}
      div{display:grid;place-items:center;background:#fff9e7;padding:8px 0}
      div:nth-of-type(4n),div:nth-of-type(4n-1){background:#15233f}
      img{max-width:266px}
    </style>
    <header>v0.2.1 · világos</header><header>v0.2.2 · világos</header>
    <header>v0.2.1 · sötét</header><header>v0.2.2 · sötét</header>` +
      rows.map(([name, before, after = before]) => '<b>'+name+'</b>'+
        ('<div>'+image(previous,before)+'</div><div>'+image('dist',after)+'</div>').repeat(2)).join(''))
    await page.evaluate(() => Promise.all(Array.from(document.images, image => image.decode())))
    await page.screenshot({path: dir + (part ? 'pozok' : 'karakterek') + '.jpg', fullPage:true, quality:96})
  }
}

try {
  await capture('dist', false)
  await capture(previous, true)
  await compare()
} finally {
  await browser.close()
}

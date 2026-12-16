import { chromium } from 'playwright'
import { pathToFileURL } from 'node:url'

const browser = await chromium.launch()
try {
  const page = await browser.newPage({ viewport: { width: 1160, height: 900 } })
  await page.goto(pathToFileURL('docs/compare.html').href)
  await page.evaluate(() => Promise.all(Array.from(document.images, image => image.decode())))
  await page.screenshot({path: 'docs/screenshots/karakterek.jpg', fullPage: true, quality: 94})
} finally {
  await browser.close()
}

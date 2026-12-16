import { test, expect } from '@playwright/test'
import { cast, scenery } from '../src/art'

test('átlátszó karakterek és díszletek az offline csomagban', async ({ page }) => {
  await page.goto('./')
  await expect(page.locator('#site')).toBeVisible()
  await page.evaluate(async () => { await navigator.serviceWorker.ready })
  const paths = [
    ...Object.values(cast).map(actor => actor.image), cast.fairy.success, cast.rabbit.apples, cast.hedgehog.carry,
    ...[...scenery, 'board', 'apple'].map(id => './art/scenery/' + id + '.webp'), './art/bridge.webp',
  ]
  const invalid = await page.evaluate(async files => {
    const bad = []
    for (const file of files) {
      const img = new Image()
      img.src = file
      await img.decode()
      const canvas = document.createElement('canvas')
      canvas.width = img.width
      canvas.height = img.height
      const ctx = canvas.getContext('2d')!
      ctx.drawImage(img, 0, 0)
      const rgba = ctx.getImageData(0, 0, img.width, img.height).data
      // Soft edges and downsampling can cap opaque regions at 253 or 254.
      const alpha = rgba.filter((_, i) => i % 4 === 3)
      if (!await caches.match(file) || !alpha.includes(0) || !alpha.some(a => a >= 250)) bad.push(file)
      if (file.includes('/characters/')) {
        // Gaps in the ponytail and between the girl's chin, hair and raised arm.
        if (file.endsWith('girl/point.webp') && (alpha[110*img.width+163] || alpha[79*img.width+177])) bad.push(file)
        if (file.includes('/fairy/') && alpha.filter(a => a > 130 && a < 220).length < 2000) bad.push(file)
        const filled = alpha.filter(a => a > 0).length / alpha.length
        if (!alpha.some(a => a > 0 && a < 255) || !alpha.includes(255) || filled < .23 || filled > .85 || img.width >= 400 || img.height >= 400 ||
            alpha.some((a,i) => a && (i < img.width || i >= alpha.length-img.width ||
            i%img.width === 0 || i%img.width === img.width-1))) bad.push(file)
      }
    }
    return bad
  }, paths)
  expect(invalid).toEqual([])
  expect(await page.evaluate(() => performance.getEntriesByType('resource')
    .filter(r => /reference-sheets|approved-branding/.test(r.name)))).toEqual([])
})

test('szereplők érintése és a v0.1 részmentés folytatása széles mobilnézetben', async ({ page, browserName }) => {
  await page.setViewportSize({ width: 844, height: 390 })
  await page.addInitScript(() => localStorage.setItem('matekaland.bridge', '{"version":1,"step":1}'))
  await page.goto('./')
  await expect(page.locator('#words')).toContainText('deszkák')
  for (const id of ['girl', 'hedgehog', 'fox', 'rabbit'] as const) {
    await page.locator('#' + id).tap()
    await expect(page.locator('#speaker')).toHaveText(cast[id].name)
    await expect(page.locator('#friend')).toHaveAttribute('src', id === 'rabbit' ? cast.rabbit.apples : cast[id].image)
    await page.locator('#go').tap()
  }
  if (process.env.SCREENSHOTS && browserName === 'chromium') {
    await page.screenshot({path: 'docs/screenshots/mobil.jpg', quality: 90})
  }
  await page.locator('#site').tap()
  await expect(page.locator('#formula')).toHaveText('14 − 6 = ?')
  await page.getByRole('button', { name: '8', exact: true }).tap()
  await page.getByText('Tovább').tap()
  await expect(page.locator('#friend')).toHaveAttribute('src', cast.fairy.success)
  expect(await page.evaluate(() => localStorage.getItem('matekaland.bridge'))).toBe('{"version":1,"step":2}')
})

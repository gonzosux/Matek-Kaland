import { devices, expect, test, type Page } from '@playwright/test'
import pkg from '../package.json' with { type: 'json' }

async function checkTargets(page: Page, selector: string) {
  const invalid = await page.locator(selector).evaluateAll(elements => elements.filter(el => {
    const { x, y, width, height, bottom, right } = el.getBoundingClientRect()
    const hit = document.elementFromPoint(x + width / 2, y + height / 2)
    return width < 44 || height < 44 || x < 0 || y < 0 || bottom > innerHeight ||
      right > innerWidth || !el.contains(hit)
  }).map(el => el.outerHTML.slice(0, 90)))
  expect(invalid).toEqual([])
}

for (const [width, height, dpr] of [[1366, 1024, 2], [1024, 768, 2], [1280, 800, 2], [640, 360, 3]] as const) {
  test.describe(`${width}×${height} @${dpr}x`, () => {
    test.use({
      viewport: { width, height }, deviceScaleFactor: dpr,
      userAgent: async ({ browserName }, use) => {
        if (browserName === 'chromium') await use(devices['Pixel 7']!.userAgent)
        else await use(undefined)
      },
    })
    test('érintési célok, képarány, verzió és forgatás feladat közben', async ({ page, browserName }) => {
      await page.goto('./')
      await expect(page.locator('#site')).toBeVisible()
      expect(await page.evaluate(() => [innerWidth, innerHeight, devicePixelRatio])).toEqual([width, height, dpr])
      const canvas = page.locator('canvas')
      await expect(canvas).toHaveAttribute('width', '1448')
      await expect(canvas).toHaveAttribute('height', '1086')
      const box = (await canvas.boundingBox())!
      expect(box.width / box.height).toBeCloseTo(4 / 3, 2)
      await checkTargets(page, '#world button:visible')
      async function capture(name: string) {
        if (process.env.DEVICE_SHOTS) {
          await page.screenshot({ path: `${process.env.DEVICE_SHOTS}/${browserName}-${width}-${name}.jpg`, quality: 87 })
        }
      }
      await capture('world')
      await page.locator('#settings').tap()
      await expect(page.locator('#options .version')).toHaveText('v' + pkg.version)
      await expect(page.locator('#offline')).toContainText('internet nélkül')
      await checkTargets(page, '#options button, #options label')
      await capture('settings')
      await page.locator('#options .close').tap()
      await page.locator('#site').tap()
      await checkTargets(page, '#task button')
      await capture('task')
      await page.setViewportSize({ width: height, height: width })
      await expect(page.locator('#portrait')).toBeVisible()
      await page.setViewportSize({ width, height })
      await page.getByRole('button', { name: '8', exact: true }).tap()
      await expect(page.locator('.solved')).toBeVisible()
      await checkTargets(page, '#task button')
      const next = (await page.locator('#answers .next').boundingBox())!
      const close = (await page.locator('#task .close').boundingBox())!
      expect(next.x + next.width).toBeLessThan(close.x)
      await capture('frame')
      await page.getByText('Tovább').tap()
      await page.getByRole('button', { name: '8', exact: true }).tap()
      await expect(page.locator('#formula')).toHaveText('14 − 6 = 8')
      await checkTargets(page, '#task button')
      await expect(page.locator('#objects')).toBeInViewport({ ratio: 1 })
      await page.getByText('Tovább').tap()
      await page.locator('#hide').tap()
      await checkTargets(page, '#world button:visible')
    })
  })
}

test('hiányzó offline fájl jelzése és pótlása, részmentés folytatása hálózat nélkül', async ({ page, context }) => {
  await page.goto('./')
  const status = page.locator('#offline')
  await expect(status).toContainText('internet nélkül')
  await page.locator('#site').tap()
  await page.getByRole('button', { name: '8', exact: true }).tap()
  await page.locator('#task .close').tap()
  await context.setOffline(true)
  await expect(status).toContainText('internet nélkül')
  const removed = await page.evaluate(async () => {
    const [name] = await caches.keys()
    return (await caches.open(name!)).delete('./art/scenery/apple.webp')
  })
  expect(removed).toBe(true)
  await page.locator('#settings').tap()
  await expect(status).toContainText('nem biztosított')
  await context.setOffline(false)
  await expect(status).toContainText('internet nélkül')
  expect(await page.evaluate(async () => !!await caches.match('./art/scenery/apple.webp'))).toBe(true)
  await context.setOffline(true)
  await page.reload()
  await expect(page.locator('#words')).toContainText('deszkák')
  await page.locator('#site').tap()
  await expect(page.locator('#formula')).toHaveText('14 − 6 = ?')
  await page.getByRole('button', { name: '8', exact: true }).tap()
  await expect(page.locator('#stars')).toHaveText('1')
  expect(await page.evaluate(() => localStorage.getItem('matekaland.bridge'))).toBe('{"version":1,"step":2}')
})

test('másik ablakból mentett előrelépéskor a nyitott régi feladat bezárul', async ({ page, context }) => {
  await page.goto('./')
  await page.locator('#site').tap()
  const other = await context.newPage()
  await other.goto('./')
  await other.locator('#site').tap()
  await other.getByRole('button', { name: '8', exact: true }).tap()
  await expect(page.locator('#task')).toBeHidden()
  await expect(page.locator('#words')).toContainText('deszkák')
  await other.getByText('Tovább').tap()
  await other.getByRole('button', { name: '8', exact: true }).tap()
  await expect(page.locator('#stars')).toHaveText('1')
  await expect(page.locator('#site')).toBeHidden()
})

test('az álló térkép csak a vászon helyreállításakor rajzolódik újra', async ({ page }) => {
  await page.goto('./')
  await expect(page.locator('#site')).toBeVisible()
  const pixels = await page.locator('canvas').evaluate(async element => {
    const canvas = element as HTMLCanvasElement
    const ctx = canvas.getContext('2d')!
    const pixel = () => Array.from(ctx.getImageData(724, 610, 1, 1).data)
    const before = pixel()
    ctx.fillStyle = '#ff00ff'
    ctx.fillRect(724, 610, 1, 1)
    await new Promise(resolve => setTimeout(resolve, 300))
    const idle = pixel()
    canvas.dispatchEvent(new Event('contextrestored'))
    return [before, idle, pixel()]
  })
  expect(pixels[0]).not.toEqual(pixels[1])
  expect(pixels[1]).toEqual([255, 0, 255, 255])
  expect(pixels[2]).toEqual(pixels[0])
})

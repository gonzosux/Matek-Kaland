import { test, expect, type Page } from '@playwright/test'

async function capture(page: Page, name: string) {
  if (process.env.SCREENSHOTS && test.info().project.name === 'chromium') {
    await page.evaluate(() => Promise.all(Array.from(document.images).filter(i => i.src).map(i => i.decode())))
    await page.screenshot({ path: `docs/screenshots/${name}.jpg`, quality: 90 })
  }
}

test('érintés, segítség, mentés, offline újranyitás és gyakorlás', async ({ page, context }) => {
  const errors: string[] = []
  page.on('pageerror', err => errors.push(err.message))
  await page.goto('./')
  const site = page.locator('#site')
  const choose = (n: number) => page.getByRole('button', { name: String(n), exact: true }).tap()
  await expect(site).toBeVisible()
  await expect(page.locator('canvas')).toBeVisible()
  await capture(page, 'falu')
  if (process.env.SCREENSHOTS && test.info().project.name === 'chromium') {
    await page.screenshot({ path: 'docs/screenshots/tunder.jpg', clip: { x: 0, y: 635, width: 1366, height: 389 }, quality: 94 })
  }
  await site.tap()
  await expect(page.locator('.boards .count')).toHaveCount(8)
  await capture(page, 'deszkak')
  const wrong = page.locator('#answers button').filter({ hasNotText: /^8$/ }).first()
  await wrong.tap()
  await expect(page.getByRole('status')).toContainText('együtt')
  await wrong.tap()
  await expect(page.locator('.help .count')).toHaveCount(8)
  await choose(8)
  await expect(page.locator('#hint')).toContainText('Ügyes')
  await capture(page, 'epites')
  await page.reload()
  await expect(page.locator('#words')).toContainText('deszkák')
  await site.tap()
  await expect(page.locator('.apples .count')).toHaveCount(8)
  await capture(page, 'almak')
  await choose(8)
  await expect(page.locator('#stars')).toHaveText('1')
  await expect(site).toBeHidden()
  await capture(page, 'hid')
  await page.locator('#settings').tap()
  await expect(page.locator('#offline')).toContainText('internet nélkül')
  expect(errors).toEqual([])
  await context.setOffline(true)
  await page.close()
  const reopened = await context.newPage()
  await reopened.goto('./')
  await expect(reopened.locator('#stars')).toHaveText('1')
  await expect(reopened.locator('#site')).toBeHidden()
  await expect.poll(() => isBridgeVisible(reopened)).toBe(true)
  await reopened.getByRole('button', { name: 'Gyakorlás' }).tap()
  await reopened.getByRole('button', { name: '6', exact: true }).tap()
  await reopened.getByRole('button', { name: 'Tovább' }).tap()
  await reopened.getByRole('button', { name: '9', exact: true }).tap()
  await expect(reopened.locator('#stars')).toHaveText('1')
  await expect(reopened.locator('#words')).toContainText('Remekül')
})

test('hibás mentés, egér, elforgatás és bemutatott megoldás', async ({ page }) => {
  await page.addInitScript(() => localStorage.setItem('matekaland.bridge', '{'))
  await page.goto('./')
  await expect(page.getByRole('alert')).toContainText('megsérült')
  await page.setViewportSize({ width: 768, height: 1024 })
  await expect(page.locator('#portrait')).toBeVisible()
  await page.setViewportSize({ width: 1024, height: 768 })
  await page.locator('#go').click()
  for (let i = 0; i < 3; i++) await page.locator('#answers button').filter({ hasNotText: /^8$/ }).first().click()
  await expect(page.locator('#formula')).toHaveText('12 + 8 = 20')
  await page.getByText('Új példa').click()
  await page.getByRole('button', { name: '6', exact: true }).click()
  await page.getByText('Tovább').click()
  await page.getByRole('button', { name: '8', exact: true }).click()
  await expect(page.locator('#stars')).toHaveText('1')
  await expect(page.getByRole('alert')).toBeEmpty()
})

test('tiltott mentés és kis fekvő képernyő', async ({ page }) => {
  await page.addInitScript(() => Object.defineProperty(window, 'localStorage', {
    get() { throw new Error('tiltva') },
  }))
  await page.setViewportSize({ width: 667, height: 375 })
  await page.goto('./')
  await expect(page.getByRole('alert')).toContainText('nem érhető el')
  await page.locator('#site').tap()
  for (const button of await page.locator('#task button').all()) {
    await expect(button).toBeInViewport({ ratio: 1 })
    const bounds = await button.boundingBox()
    expect(Math.min(bounds!.width, bounds!.height)).toBeGreaterThanOrEqual(44)
  }
  await page.getByRole('button', { name: '8', exact: true }).tap()
  await page.getByText('Tovább').tap()
  await expect(page.locator('#formula')).toHaveText('14 − 6 = ?')
})

test('falubeli szereplők és az alapértelmezett építési animáció', async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'no-preference' })
  await page.goto('./')
  await expect(page.locator('#site')).toBeVisible()
  await page.touchscreen.tap(991, 505)
  await expect(page.locator('#speaker')).toHaveText('Mogyoró')
  await capture(page, 'mogyoro')
  await page.mouse.click(302, 321)
  await expect(page.locator('#words')).toContainText('házikód')
  await page.locator('#site').tap()
  await page.getByRole('button', { name: '8', exact: true }).tap()
  await page.getByText('Tovább').tap()
  await page.getByRole('button', { name: '8', exact: true }).tap()
  await expect(page.locator('#words')).toContainText('Felépült')
  await expect.poll(() => isBridgeVisible(page)).toBe(true)
})

// Golden planks replace blue water in the center of the crossing.
function isBridgeVisible(page: Page) {
  return page.locator('canvas').evaluate(canvas => {
    const pixel = (canvas as HTMLCanvasElement).getContext('2d')!.getImageData(724, 610, 1, 1).data
    return pixel[0]! > pixel[2]!
  })
}

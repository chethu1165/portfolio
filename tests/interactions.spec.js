import { test, expect } from '@playwright/test'

test('navigation and actions', async ({ page }, info) => {
  const errors = []
  page.on('pageerror', (error) => errors.push(error.message))
  page.on('console', (message) => {
    if (message.type() === 'error') errors.push(message.text())
  })
  await page.setViewportSize({ width: 1366, height: 850 })
  await page.emulateMedia({ colorScheme: 'light' })
  await page.goto('/')
  await expect(page.locator('canvas')).toBeVisible()
  await page.waitForTimeout(1200)
  await page.screenshot({ path: info.outputPath('scene.png') })
  await page.getByRole('button', { name: 'Download Resume' }).click()
  await expect(page.locator('.toast')).toContainText('not available')
  await page.locator('.hero-social .social').first().click()
  await expect(page.locator('.toast')).toContainText('GitHub')
  await page.getByRole('link', { name: 'View My Work' }).click()
  await expect(page).toHaveURL(/#projects$/)
  await expect(page.locator('.desktop-nav [aria-current]')).toHaveText('Projects')
  await page.waitForTimeout(1000)
  await page.screenshot({ path: info.outputPath('projects.png') })
  for (const [filter, count] of [
    ['Backend', 2],
    ['Full Stack', 2],
    ['Mobile', 2],
    ['Web', 2],
    ['All', 4],
  ]) {
    await page.getByRole('button', { name: filter, exact: true }).click()
    await expect(page.locator('.project')).toHaveCount(count)
    await page.waitForTimeout(400)
  }
  for (const name of ['NexusCart', 'RideX', 'Expork', 'DevAnt']) {
    await page.locator('.project').filter({ hasText: name }).getByText('View details').click()
    const modal = page.getByRole('dialog')
    await expect(modal).toHaveAccessibleName(name)
    await modal.getByText('Live demo').click()
    await expect(modal.getByRole('status')).toContainText('not available')
    await page.keyboard.press('Escape')
    await expect(modal).toHaveCount(0)
  }
  for (const label of ['About', 'Skills', 'Experience', 'Contact']) {
    await page.locator('.desktop-nav').getByText(label).click()
    await expect(page.locator('.desktop-nav [aria-current]')).toHaveText(label)
    await page.waitForTimeout(1150)
    await page.screenshot({ path: info.outputPath(label + '.png') })
  }
  const submit = page.getByText('Send Message')
  await submit.click()
  await expect(page.locator('input:invalid').first()).toBeVisible()
  await page.getByLabel('Name', { exact: true }).fill('Test User')
  await page.locator('input[type=email]').fill('test@example.org')
  await page.locator('textarea').fill('Sample local test message')
  await submit.click()
  await expect(page.locator('form [role=status]')).toContainText('not sent')
  await page.getByRole('link', { name: 'Back to top' }).click()
  await expect(page.locator('.desktop-nav [aria-current]')).toHaveText('Home')
  expect(errors).toEqual([])
})

test('mobile fallback and keyboard navigation', async ({ page }, info) => {
  await page.setViewportSize({ width: 320, height: 760 })
  await page.emulateMedia({ reducedMotion: 'reduce', colorScheme: 'dark' })
  await page.addInitScript(() => {
    const getContext = HTMLCanvasElement.prototype.getContext
    HTMLCanvasElement.prototype.getContext = function (type, ...args) {
      if (type === 'webgl2') return null
      return getContext.call(this, type, ...args)
    }
  })
  await page.goto('/')
  await expect(page.locator('html')).toHaveAttribute('data-theme', 'dark')
  await page.waitForTimeout(800)
  await expect(page.locator('.backup')).toBeVisible()
  const menu = page.getByRole('button', { name: 'Menu' })
  await menu.click()
  await page.keyboard.press('Escape')
  await expect(menu).toHaveAttribute('aria-expanded', 'false')
  await menu.click()
  await page.locator('.mobile-nav').getByText('Projects').click()
  await expect(page).toHaveURL(/#projects$/)
  await page.waitForTimeout(700)
  await page.screenshot({ path: info.outputPath('mobile.png') })
  await page.getByText('View details').first().click()
  await expect(page.getByRole('dialog')).toBeVisible()
  await page.getByLabel('Close details').click()
  await expect(page.getByRole('dialog')).toHaveCount(0)
  expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBe(320)
})

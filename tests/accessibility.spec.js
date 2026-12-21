import { test, expect } from '@playwright/test'
import AxeBuilder from '@axe-core/playwright'

for (const colorScheme of ['light', 'dark']) {
  test('accessibility in ' + colorScheme, async ({ page }) => {
    await page.emulateMedia({ reducedMotion: 'reduce', colorScheme })
    await page.goto('/')
    await page.locator('h1').waitFor()
    await page.evaluate(() => document.fonts.ready)
    const { violations } = await new AxeBuilder({ page })
      .withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa'])
      .analyze()
    expect(violations.map((v) => [v.id, v.nodes.map((n) => [n.target, n.failureSummary])])).toEqual([])
  })
}

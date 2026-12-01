import { expect, test } from '@playwright/test';

test('the studio comes first and Hex needs no placeholder media', async ({ page }) => {
  await page.goto('/');
  const sections = page.locator('main > section');
  await expect(sections.nth(0)).toContainText('We make games as a form of artistic expression.');
  await expect(sections.nth(1).getByRole('heading')).toHaveText('Hex');
  await expect(sections.nth(1)).toContainText('the game we’re making now');
  await expect(sections.nth(1).locator('img, video, iframe')).toHaveCount(0);
  await expect(sections.nth(2)).toContainText('exists to create art through games');
});

for (const reducedMotion of ['no-preference', 'reduce']) {
  test(`decorative motion honors ${reducedMotion}`, async ({ page }) => {
    await page.emulateMedia({ reducedMotion });
    await page.goto('/');
    const mark = page.locator('.mark-layer');
    await expect(mark).toHaveCSS('animation-name', reducedMotion === 'reduce' ? 'none' : 'mark-reveal');
    if (reducedMotion === 'no-preference') await expect(mark).toHaveCSS('animation-iteration-count', '1');
    await expect(page.getByRole('heading', { level: 1 })).toBeVisible();
    await page.getByRole('navigation', { name: 'Primary' }).getByRole('link', { name: 'Hex' }).click();
    await expect(page.locator('#hex')).toBeFocused();
  });
}

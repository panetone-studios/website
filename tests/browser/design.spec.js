import { expect, test } from '@playwright/test';

test('the design reference renders the guide and production styles', async ({ page }) => {
  await page.goto('/design');
  for (const title of ['Palette', 'Typography', 'Spacing and layout', 'Components and accessibility', 'Motion']) {
    await expect(page.getByRole('heading', { name: title, exact: true })).toBeVisible();
  }
  const specimens = page.getByRole('region', { name: 'The system in use.' });
  const swatch = specimens.getByRole('listitem').filter({ hasText: '--paper' });
  const rootBackground = await page.locator('html').evaluate((node) => getComputedStyle(node).backgroundColor);
  await expect(swatch).toHaveCSS('background-color', rootBackground);
  const example = specimens.getByRole('button', { name: 'Example button' });
  await expect(example).toBeVisible();
  const buttonColor = await example.evaluate((node) => getComputedStyle(node).backgroundColor);
  await page.goto('/');
  await expect(page.locator('#about')).toHaveCSS('background-color', buttonColor);
  if (process.env.VITE_STUDIO_EMAIL) await expect(page.getByRole('button', { name: 'Open email app' })).toHaveCSS('background-color', buttonColor);
});

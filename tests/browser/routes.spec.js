import { expect, test } from '@playwright/test';

test('home and design render when opened directly', async ({ page }) => {
  await page.goto('/');
  await expect(page.getByRole('heading', { level: 1 })).toHaveText('Panetone Studios');
  await page.goto('/design');
  const designTitle = page.getByRole('heading', { level: 1, name: 'Panetone design system' });
  await expect(designTitle).toBeVisible();
  expect((await page.reload()).status()).toBe(200);
  await expect(designTitle).toBeVisible();
  await page.goto('/');
  await page.getByRole('navigation', { name: 'Sitemap' }).getByRole('link', { name: 'Design system' }).click();
  await expect(page).toHaveURL(/\/design$/);
  await expect(designTitle).toBeVisible();
});

test('header and sitemap link to all homepage sections from both routes', async ({ page }) => {
  for (const path of ['/', '/design']) {
    for (const nav of ['Primary', 'Sitemap']) {
      for (const name of ['Hex', 'About', 'Contact']) {
        const id = name.toLowerCase();
        await page.goto(path);
        await page.getByRole('navigation', { name: nav }).getByRole('link', { name, exact: true }).click();
        await expect(page).toHaveURL(new RegExp(`/#${id}$`));
        await expect(page.locator(`#${id}`)).toBeFocused();
      }
    }
  }
});

test('keyboard navigation shows focus in header and footer', async ({ page }) => {
  await page.goto('/design');
  const links = [page.getByRole('link', { name: 'Skip to content' }), ...await page.locator('header a, footer a').all()];
  for (const link of links) {
    await page.keyboard.press('Tab');
    await expect(link).toBeFocused();
    await expect(link).toHaveCSS('outline-style', 'solid');
  }
  await page.keyboard.press('Enter');
  await expect(page).toHaveURL(/\/design$/);
});

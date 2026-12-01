import { expect, test } from '@playwright/test';

for (const viewport of [{ width: 320, height: 640 }, { width: 1440, height: 900 }]) {
  for (const reducedMotion of ['no-preference', 'reduce']) {
    test(`release preview at ${viewport.width}px with ${reducedMotion}`, async ({ page }) => {
      await page.setViewportSize(viewport);
      await page.emulateMedia({ reducedMotion });
      const fitsViewport = () => page.evaluate(() => document.documentElement.scrollWidth <= window.innerWidth);
      await page.goto('/');
      await expect(page.getByRole('heading', { level: 1 })).toBeInViewport();
      await expect(page.getByText('We make games as a form of artistic expression.')).toBeInViewport();
      expect(await fitsViewport()).toBe(true);
      await page.getByRole('link', { name: 'Design system' }).click();
      await expect(page.getByRole('heading', { name: 'Panetone design system' })).toBeVisible();
      expect(await fitsViewport()).toBe(true);
      await page.getByRole('navigation', { name: 'Primary' }).getByRole('link', { name: 'Contact' }).click();
      await expect(page).toHaveURL(/\/#contact$/);
      await expect(page.getByRole('heading', { name: 'Get in touch.' })).toBeInViewport();
      expect(await fitsViewport()).toBe(true);
    });
  }
}

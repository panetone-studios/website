import { expect, test } from '@playwright/test';

test('both routes share the inline header logo and footer logo game', async ({ page }) => {
  for (const route of ['/', '/design']) {
    await page.goto(route);
    const home = page.getByRole('banner').getByRole('link', { name: 'Panetone Studios home' });
    await expect(home).toHaveAttribute('href', '/');
    await expect(home.locator('svg')).toHaveCSS('height', '50px');
    await expect(home.locator('svg path').first()).toBeAttached();
    await expect(home).toHaveText('');
    const game = page.getByRole('contentinfo').getByRole('region', { name: 'Bite the Panetone logos' });
    await expect(game.getByRole('button', { name: /^Panetone logo/ })).toHaveCount(5);
  }
});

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

test('fixed header changes surface and direct hashes clear it', async ({ page }) => {
  await page.setViewportSize({ width: 320, height: 640 });
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await page.goto('/#hex');
  const header = page.getByRole('banner');
  const hex = page.locator('#hex');
  await expect(hex).toBeFocused();
  await expect(header).toHaveCSS('position', 'fixed');
  await expect(header).toHaveCSS('transition-duration', '0s');
  const cyan = await header.evaluate((node) => `rgb(${getComputedStyle(node).getPropertyValue('--cyan').trim().slice(1).match(/../g).map((value) => parseInt(value, 16)).join(', ')})`);
  await expect(header).toHaveCSS('background-color', cyan);
  const ink = await page.locator('#hex').evaluate((node) => getComputedStyle(node).backgroundColor);
  await expect(header).toHaveCSS('border-bottom-color', ink);
  expect((await hex.boundingBox()).y).toBeGreaterThanOrEqual((await header.boundingBox()).height);
  await page.evaluate(() => window.scrollTo(0, 0));
  await expect(header).toHaveCSS('background-color', 'rgba(0, 0, 0, 0)');
  await expect(header).toHaveCSS('border-bottom-color', 'rgba(0, 0, 0, 0)');
});

for (const [width, stacked] of [[320, true], [768, true], [1440, false]]) {
  test(`flat footer and copyright fit at ${width}px`, async ({ page }) => {
    await page.setViewportSize({ width, height: 720 });
    await page.goto('/');
    const footer = page.getByRole('contentinfo');
    const sitemap = footer.getByRole('navigation', { name: 'Sitemap' });
    const game = footer.getByRole('region', { name: 'Bite the Panetone logos' });
    const contact = footer.getByRole('region', { name: 'Contact' });
    const copyright = page.getByText('© 2026 Panetone Studios', { exact: true });
    await copyright.scrollIntoViewIfNeeded();
    await expect(copyright).toBeVisible();
    const navBox = await sitemap.boundingBox();
    const gameBox = await game.boundingBox();
    const contactBox = await contact.boundingBox();
    if (stacked) {
      expect(contactBox.y).toBeGreaterThan(navBox.y + navBox.height);
      expect(gameBox.y).toBeGreaterThan(contactBox.y + contactBox.height);
      expect(gameBox.x).toBeCloseTo(navBox.x);
    } else {
      expect(contactBox.x).toBeGreaterThan(navBox.x + navBox.width);
      expect(gameBox.x).toBeGreaterThan(contactBox.x + contactBox.width);
      const rowEnd = await footer.locator('.footer-row').evaluate((row) => (
        row.getBoundingClientRect().bottom - Number.parseFloat(getComputedStyle(row).paddingBlockEnd)
      ));
      expect(gameBox.y + gameBox.height).toBeCloseTo(rowEnd, 0);
    }
    await expect(footer).toHaveCSS('transform', 'none');
    const footerBox = await footer.boundingBox();
    const aboutBox = await page.locator('#about').boundingBox();
    const copyrightBox = await page.locator('.copyright').boundingBox();
    expect(footerBox.y).toBeCloseTo(aboutBox.y + aboutBox.height, 0);
    expect(copyrightBox.y).toBeCloseTo(footerBox.y + footerBox.height, 0);
    expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBe(width);
  });
}

test.describe('landscape phone footer', () => {
  test.use({ hasTouch: true, viewport: { width: 932, height: 430 } });

  test('stacks the footer on wider landscape phones', async ({ page }) => {
    await page.goto('/');
    const footer = page.getByRole('contentinfo');
    await expect(footer.locator('.footer-row')).toHaveCSS('flex-direction', 'column');
    await expect(footer.locator('.footer-details')).toHaveCSS('flex-direction', 'column');
    await expect(footer.getByRole('button', { name: 'Bite sound' })).toBeVisible();
  });
});

test('skip link moves focus to main', async ({ page }) => {
  await page.goto('/');
  await page.keyboard.press('Tab');
  await expect(page.getByRole('link', { name: 'Skip to content' })).toBeFocused();
  await page.keyboard.press('Enter');
  await expect(page.getByRole('main')).toBeFocused();
});

test('header and sitemap link to all homepage sections from both routes', async ({ page }) => {
  for (const path of ['/', '/design']) {
    for (const nav of ['Primary', 'Sitemap']) {
      for (const [name, id] of [['HexaBit', 'hex'], ['About', 'about']]) {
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
  const controls = [
    page.getByRole('link', { name: 'Skip to content' }),
    ...await page.locator('header a').all(),
    page.getByRole('combobox', { name: 'Language English' }),
    page.getByRole('button', { name: 'Example button' }),
    ...await page.locator('footer a').all(),
  ];
  for (const control of controls) {
    await page.keyboard.press('Tab');
    await expect(control).toBeFocused();
    await expect(control).toHaveCSS('outline-style', 'solid');
  }
  await page.getByRole('navigation', { name: 'Sitemap' }).getByRole('link', { name: 'Design system' }).focus();
  await page.keyboard.press('Enter');
  await expect(page).toHaveURL(/\/design$/);
});

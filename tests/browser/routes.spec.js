import { expect, test } from '@playwright/test';

test('both routes share the inline studio logo', async ({ page }) => {
  for (const route of ['/', '/design']) {
    await page.goto(route);
    const home = page.getByRole('banner').getByRole('link', { name: 'Panetone Studios home' });
    await expect(home).toHaveAttribute('href', '/');
    await expect(home.locator('svg')).toHaveCSS('height', '50px');
    await expect(home.locator('svg path').first()).toBeAttached();
    await expect(home).toHaveText('');
    await expect(page.getByRole('contentinfo').getByRole('img', { name: 'Panetone Studios' })).toBeVisible();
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

for (const width of [320, 1440]) {
  test(`flat footer and copyright fit at ${width}px`, async ({ page }) => {
    await page.setViewportSize({ width, height: 720 });
    await page.goto('/');
    const footer = page.getByRole('contentinfo');
    const sitemap = footer.getByRole('navigation', { name: 'Sitemap' });
    const logo = footer.getByRole('img', { name: 'Panetone Studios' });
    const contact = footer.getByRole('region', { name: 'Contact' });
    const copyright = page.getByText('© 2026 Panetone Studios', { exact: true });
    await copyright.scrollIntoViewIfNeeded();
    await expect(copyright).toBeVisible();
    const navBox = await sitemap.boundingBox();
    const logoBox = await logo.boundingBox();
    const contactBox = await contact.boundingBox();
    if (width === 320) {
      expect(contactBox.y).toBeGreaterThan(navBox.y + navBox.height);
      expect(logoBox.y).toBeGreaterThan(contactBox.y + contactBox.height);
    } else {
      expect(contactBox.x).toBeGreaterThan(navBox.x + navBox.width);
      expect(logoBox.x).toBeGreaterThan(contactBox.x + contactBox.width);
      expect(logoBox.y + logoBox.height).toBeCloseTo(navBox.y + navBox.height, 0);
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

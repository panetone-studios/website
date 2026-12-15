import { expect, test } from '@playwright/test';

test('both routes share the inline header logo and footer logo game', async ({ page }) => {
  for (const route of ['/', '/design']) {
    await page.goto(route);
    await expect(page.getByRole('contentinfo')).toHaveCount(1);
    await expect(page.getByRole('contentinfo').getByText('© 2026 Panetone Studios', { exact: true })).toHaveCount(1);
    const home = page.getByRole('banner').getByRole('link', { name: 'Panetone Studios home' });
    await expect(home).toHaveAttribute('href', '/');
    await expect(home.locator('svg')).toHaveCSS('height', '128px');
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
  await page.getByRole('navigation', { name: 'Site', exact: true }).getByRole('link', { name: 'Design system' }).click();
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
  await expect(header).toHaveCSS('background-color', 'rgba(0, 0, 0, 0)');
  const surface = header.locator('.header-surface');
  await expect(surface.locator('.nav-row')).toHaveCSS('padding-block-start', '12px');
  const gutter = await page.locator('.hero').evaluate((node) => getComputedStyle(node).paddingInlineStart);
  await expect(surface.locator('.nav-row')).toHaveCSS('padding-inline-start', gutter);
  await expect(surface).toHaveCSS('transition-duration', '0s');
  const cyan = await surface.evaluate((node) => `rgb(${getComputedStyle(node).getPropertyValue('--header-background-scrolled').trim().slice(1).match(/../g).map((value) => parseInt(value, 16)).join(', ')})`);
  await expect(surface).toHaveCSS('background-color', cyan);
  const ink = await page.locator('#hex').evaluate((node) => getComputedStyle(node).backgroundColor);
  const rules = header.locator('.header-rule');
  await expect(rules).toHaveCount(3);
  await expect(rules.last()).toHaveCSS('background-color', ink);
  const headerWidth = (await header.boundingBox()).width;
  for (const rule of await rules.all()) {
    await expect(rule).toHaveCSS('animation-name', 'none');
    await expect(rule).toHaveCSS('width', `${headerWidth}px`);
  }
  const { y, height } = await surface.boundingBox();
  expect((await rules.first().boundingBox()).y).toBe(y + height);
  expect((await hex.boundingBox()).y).toBeGreaterThanOrEqual((await header.boundingBox()).height);
  await page.evaluate(() => window.scrollTo(0, 0));
  await expect(surface).toHaveCSS('background-color', 'rgba(0, 0, 0, 0)');
  for (const rule of await rules.all()) {
    await expect(rule).toHaveCSS('width', '0px');
  }
});

test('header rules grow from the left and reach full width in sequence', async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'no-preference' });
  await page.goto('/');
  const header = page.getByRole('banner');
  const { width, height, x } = await header.boundingBox();

  await page.evaluate(() => window.scrollTo({ top: 100, behavior: 'instant' }));
  await expect(header).toHaveAttribute('data-scrolled', 'true');
  const { start, staggered } = await header.evaluate((node) => {
    const rules = [...node.querySelectorAll('.header-rule')];
    const animations = rules.map((rule) => rule.getAnimations()[0]);
    const timings = animations.map((animation) => animation.effect.getComputedTiming());
    animations.forEach((animation) => animation.pause());
    const sample = (time) => {
      animations.forEach((animation) => { animation.currentTime = time; });
      return rules.map((rule) => rule.getBoundingClientRect().toJSON());
    };
    return {
      start: sample(0),
      staggered: timings.map(({ endTime }) => sample(endTime)),
    };
  });

  expect(start.map((rule) => rule.width)).toEqual([0, 0, 0]);
  for (const [index, frame] of staggered.entries()) {
    expect(frame[index].width).toBe(width);
    if (index < 2) {
      expect(frame[index + 1].x).toBe(x);
      expect(frame[index + 1].width).toBe(0);
    }
  }
  const finish = staggered.at(-1);
  expect(finish.map((rule) => rule.width)).toEqual([width, width, width]);
  expect(finish[0].bottom).toBe(finish[1].top);
  expect(finish[1].bottom).toBe(finish[2].top);
  await expect.poll(async () => (await header.boundingBox()).height).toBeLessThan(height);
});

for (const [width, stacked] of [[320, true], [768, true], [1440, false]]) {
  test(`flat footer and copyright fit at ${width}px`, async ({ page }) => {
    await page.setViewportSize({ width, height: 720 });
    await page.goto('/');
    const footer = page.getByRole('contentinfo');
    const sitemap = footer.getByRole('navigation', { name: 'Site', exact: true });
    const game = footer.getByRole('region', { name: 'Bite the Panetone logos' });
    const contact = footer.getByRole('region', { name: 'Contact' });
    const copyright = page.getByText('© 2026 Panetone Studios', { exact: true });
    await copyright.scrollIntoViewIfNeeded();
    await expect(copyright).toBeVisible();
    const navBox = await sitemap.boundingBox();
    const gameBox = await game.boundingBox();
    const contactBox = await contact.boundingBox();
    expect(gameBox.y + gameBox.height).toBeLessThan(navBox.y);

    if (stacked) {
      expect(contactBox.y).toBeGreaterThan(navBox.y + navBox.height);
      const gutter = await footer.evaluate((node) => parseFloat(getComputedStyle(node.querySelector('.container')).paddingLeft));
      expect(gameBox.x + gutter).toBeCloseTo(navBox.x, 1);
    } else {
      expect(contactBox.x).toBeGreaterThan(navBox.x + navBox.width);
      const information = await footer.locator('.footer-details').boundingBox();
      expect(contactBox.x + contactBox.width).toBeCloseTo(information.x + information.width - 32, 0);
    }
    await expect(footer).toHaveCSS('transform', 'none');
    const footerBox = await footer.boundingBox();
    const lastSectionBox = await page.locator('main > section').last().boundingBox();
    const copyrightBox = await page.locator('.copyright').boundingBox();
    expect(footerBox.y).toBeCloseTo(lastSectionBox.y + lastSectionBox.height, 0);
    expect(copyrightBox.y + copyrightBox.height).toBeCloseTo(footerBox.y + footerBox.height, 0);
    expect(copyrightBox.y).toBeGreaterThan(contactBox.y + contactBox.height);
    expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBe(width);
  });
}

test.describe('landscape phone footer', () => {
  test.use({ hasTouch: true, viewport: { width: 932, height: 430 } });

  test('stacks the footer on wider landscape phones', async ({ page }) => {
    await page.goto('/');
    const footer = page.getByRole('contentinfo');
    const columns = await footer.locator('.footer-column').all();
    expect(columns).toHaveLength(3);

    const boxes = await Promise.all(columns.map((column) => column.boundingBox()));
    expect(boxes[1].y).toBeGreaterThan(boxes[0].y + boxes[0].height);
    expect(boxes[2].y).toBeGreaterThan(boxes[1].y + boxes[1].height);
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

test('header and footer link to all homepage sections from both routes', async ({ page }) => {
  for (const path of ['/', '/design']) {
    for (const nav of ['Primary', 'footer']) {
      for (const [name, id] of [['HexaBit', 'hex'], ['ATHID', 'athid'], ['Zumbizim', 'zumbizim'], ['About us', 'about'], ['Our Manifesto', 'manifesto']]) {
        await page.goto(path);
        const scope = nav === 'footer' ? page.getByRole('contentinfo') : page.getByRole('navigation', { name: nav });
        if (nav === 'Primary' && ['hex', 'athid', 'zumbizim'].includes(id)) {
          await scope.getByRole('button', { name: 'Projects', exact: true }).click();
        }

        await scope.getByRole('link', { name, exact: true }).click();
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
    page.locator('.header-home'),
    page.getByRole('button', { name: 'Projects', exact: true }),
    ...await page.locator('header nav a:visible').all(),
    page.getByRole('combobox', { name: 'Language English' }),
    page.getByRole('button', { name: 'Example button' }),
    ...await page.locator('footer a, footer button').all(),
  ];
  for (const control of controls) {
    await page.keyboard.press('Tab');
    await expect(control).toBeFocused();
    await expect(control).toHaveCSS('outline-style', 'solid');
  }
  await page.getByRole('navigation', { name: 'Site', exact: true }).getByRole('link', { name: 'Design system' }).focus();
  await page.keyboard.press('Enter');
  await expect(page).toHaveURL(/\/design$/);
});

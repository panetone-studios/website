import { expect, test } from '@playwright/test';

const englishTitle = 'Hi! Welcome to Panetone Studios!';

async function trackSplitReveal(page) {
  await page.addInitScript(() => {
    window.aboutReveal = { delays: [], ended: 0 };
    const animateElement = Element.prototype.animate;

    Element.prototype.animate = function (keyframes, options) {
      const animation = animateElement.call(this, keyframes, options);
      if (this.hasAttribute('data-about-glyph') && 'opacity' in keyframes) {
        window.aboutReveal.delays.push(animation.effect.getTiming().delay);
        animation.addEventListener('finish', () => { window.aboutReveal.ended += 1; }, { once: true });
      }
      return animation;
    };
  });
}

async function expectReadableAbout(page) {
  const about = page.locator('#about');
  await expect(about).toBeFocused();
  await expect(about.getByRole('heading', { level: 2, name: englishTitle, exact: true })).toHaveCount(1);
  await expect(about.getByRole('paragraph')).toBeInViewport();
  await expect.poll(() => about.evaluate((section) => {
    const header = document.querySelector('.site-header');
    return section.getBoundingClientRect().top - header.getBoundingClientRect().bottom;
  })).toBeGreaterThanOrEqual(0);
}

test('About reveals its letters in order once, not on re-entry or language change', async ({ page }) => {
  await page.setViewportSize({ width: 1440, height: 720 });
  await page.emulateMedia({ reducedMotion: 'no-preference' });
  await trackSplitReveal(page);
  await page.goto('/');

  const heading = page.locator('#about').getByRole('heading', { level: 2 });
  await expect(heading).not.toBeInViewport();
  expect(await page.evaluate(() => window.aboutReveal.delays)).toEqual([]);

  await page.getByRole('banner').getByRole('link', { name: 'About us', exact: true }).click();
  await expectReadableAbout(page);
  const glyphCount = englishTitle.replaceAll(' ', '').length;
  await expect.poll(() => page.evaluate(() => window.aboutReveal.ended)).toBe(glyphCount);
  const delays = await page.evaluate(() => window.aboutReveal.delays);
  expect(delays).toHaveLength(glyphCount);
  expect(delays[0]).toBe(0);
  expect(delays.slice(1).every((delay, index) => delay > delays[index])).toBe(true);
  expect(delays.at(-1)).toBeLessThanOrEqual(320);

  await page.evaluate(() => window.scrollTo(0, 0));
  await expect(heading).not.toBeInViewport();
  await heading.scrollIntoViewIfNeeded();
  await expect(heading).toBeInViewport();
  await page.getByRole('combobox', { name: /Language English/ }).click();
  await page.getByRole('option', { name: 'Português (Brasil)', exact: true }).click();
  await expect(heading).toHaveAccessibleName('Olá! Boas-vindas à Panetone Studios!');
  expect(await heading.evaluate((node) => node.getAnimations({ subtree: true }).length)).toBe(0);

  await page.getByRole('combobox', { name: /Idioma Português/ }).click();
  await page.getByRole('option', { name: 'English', exact: true }).click();
  await expect(heading).toHaveAccessibleName(englishTitle);
  expect(await heading.evaluate((node) => node.getAnimations({ subtree: true }).length)).toBe(0);
  expect(await page.evaluate(() => window.aboutReveal.delays)).toEqual(delays);
  await expect(page).toHaveURL(/\/#about$/);
});

test('About waits to reveal until the heading is visible below the fixed header', async ({ page }) => {
  await page.setViewportSize({ width: 1440, height: 360 });
  await page.emulateMedia({ reducedMotion: 'no-preference' });
  await trackSplitReveal(page);
  await page.goto('/');
  await page.evaluate(() => document.fonts.ready);

  const header = page.getByRole('banner');
  const heading = page.locator('#about-title');
  await expect(heading).not.toBeInViewport();
  await page.evaluate(() => window.scrollTo(0, 1));
  await expect(header.locator('.studio-logo')).toHaveCSS('height', '50px');

  const headingBottom = await heading.evaluate(async (element) => {
    const fixedHeader = document.querySelector('.site-header');
    const headerBottom = fixedHeader.getBoundingClientRect().bottom;
    const scrollTarget = window.scrollY + element.getBoundingClientRect().bottom - headerBottom / 2;
    window.scrollTo(0, scrollTarget);
    await new Promise((resolve) => requestAnimationFrame(() => requestAnimationFrame(resolve)));
    return element.getBoundingClientRect().bottom;
  });

  const headerBounds = await header.boundingBox();
  expect(headerBounds).not.toBeNull();
  expect(headingBottom).toBeGreaterThan(0);
  expect(headingBottom).toBeLessThan(headerBounds.y + headerBounds.height);
  expect(await page.evaluate(() => window.aboutReveal.delays)).toEqual([]);

  await page.getByRole('banner').getByRole('link', { name: 'About us', exact: true }).click();
  await expect.poll(() => page.evaluate(() => window.aboutReveal.ended)).toBe(englishTitle.replaceAll(' ', '').length);
});

for (const fallback of ['reduced motion', 'no intersection observer']) {
  test(`About is immediately static and readable with ${fallback}`, async ({ page }) => {
    if (fallback === 'reduced motion') {
      await page.emulateMedia({ reducedMotion: 'reduce' });
    } else {
      await page.emulateMedia({ reducedMotion: 'no-preference' });
      await page.addInitScript(() => { window.IntersectionObserver = undefined; });
    }
    await trackSplitReveal(page);
    await page.goto('/#about');

    await expectReadableAbout(page);
    const heading = page.locator('#about').getByRole('heading', { level: 2 });
    expect(await heading.evaluate((node) => node.getAnimations({ subtree: true }).length)).toBe(0);
    expect(await page.evaluate(() => window.aboutReveal.delays)).toEqual([]);
  });
}

test('About holds below the header for a short scroll, then releases before the manifesto', async ({ page }) => {
  await page.setViewportSize({ width: 1440, height: 900 });
  await page.emulateMedia({ reducedMotion: 'no-preference' });
  await page.goto('/#about');

  const panel = page.locator('#about .about-panel');
  const header = page.locator('.site-header');
  const manifesto = page.locator('#manifesto');
  await page.evaluate(() => document.fonts.ready);
  await expect(header.locator('.studio-logo')).toHaveCSS('height', '50px');
  await expect(panel).toHaveCSS('position', 'sticky');

  await page.evaluate(() => {
    const section = document.querySelector('#about');
    const headerBottom = document.querySelector('.site-header').getBoundingClientRect().bottom;
    const sectionTop = window.scrollY + section.getBoundingClientRect().top;
    window.scrollTo(0, sectionTop - headerBottom + 10);
  });
  const heldTop = (await panel.boundingBox()).y;
  const headerBounds = await header.boundingBox();
  expect(Math.abs(heldTop - (headerBounds.y + headerBounds.height))).toBeLessThan(1);

  const initialScroll = await page.evaluate(() => window.scrollY);
  await page.evaluate(() => window.scrollBy(0, 10));
  await expect.poll(() => page.evaluate(() => window.scrollY)).toBe(initialScroll + 10);
  expect((await panel.boundingBox()).y).toBeCloseTo(heldTop);

  await page.evaluate(() => window.scrollBy(0, 50));
  await expect.poll(async () => (await panel.boundingBox()).y).toBeLessThan(heldTop - 15);
  const panelBounds = await panel.boundingBox();
  expect(panelBounds.y + panelBounds.height).toBeLessThanOrEqual((await manifesto.boundingBox()).y);

  await page.evaluate(() => window.scrollBy(0, 450));
  await expect(manifesto.getByRole('heading', { name: 'Our Manifesto' })).toBeInViewport();
});

test('pinch zoom drops the reading hold when the visible viewport is too short', async ({ browser, baseURL }) => {
  const context = await browser.newContext({
    baseURL,
    viewport: { width: 1024, height: 680 },
    isMobile: true,
    hasTouch: true,
    reducedMotion: 'no-preference',
  });

  try {
    const page = await context.newPage();
    await page.goto('/#about');
    const panel = page.locator('#about .about-panel');
    await expect(panel).toHaveCSS('position', 'sticky');

    const session = await context.newCDPSession(page);
    await session.send('Emulation.setPageScaleFactor', { pageScaleFactor: 2 });
    await expect.poll(() => page.evaluate(() => visualViewport.scale)).toBe(2);
    await expect(panel).toHaveCSS('position', 'static');

    await session.send('Emulation.setPageScaleFactor', { pageScaleFactor: 1 });
    await expect(panel).toHaveCSS('position', 'sticky');
  } finally {
    await context.close();
  }
});

test('the greeting keeps whole words where they fit at 200% text size', async ({ page }) => {
  await page.setViewportSize({ width: 320, height: 800 });
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await page.goto('/#about');
  await page.addStyleTag({ content: ':root { font-size: 200%; }' });
  await page.evaluate(() => document.fonts.ready);

  const about = page.locator('#about');
  const heading = about.getByRole('heading', { level: 2, name: englishTitle });
  const welcome = heading.getByText('Welcome', { exact: true });
  const welcomeLineCount = await welcome.evaluate((word) => {
    const glyphTops = [...word.children].map((glyph) => glyph.getBoundingClientRect().top);
    return new Set(glyphTops).size;
  });

  expect(welcomeLineCount).toBe(1);
  await expect(about.locator('[translate="no"]')).toHaveCount(2);
  expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBe(320);
});

for (const { label, width, height, reducedMotion } of [
  { label: 'a narrow viewport', width: 320, height: 800, reducedMotion: 'no-preference' },
  { label: 'a short wide viewport', width: 1440, height: 360, reducedMotion: 'no-preference' },
  { label: 'reduced motion', width: 1440, height: 900, reducedMotion: 'reduce' },
]) {
  test(`About scrolls normally with ${label}`, async ({ page }) => {
    await page.setViewportSize({ width, height });
    await page.emulateMedia({ reducedMotion });
    await page.goto('/#about');

    const panel = page.locator('#about .about-panel');
    await expect(panel).toHaveCSS('position', 'static');
    const paragraph = panel.getByRole('paragraph');
    await paragraph.scrollIntoViewIfNeeded();
    await expect(paragraph).toBeInViewport();
    await page.locator('#hex .current-work').scrollIntoViewIfNeeded();
    await expect(page.locator('#hex .current-work')).toBeInViewport();
  });
}

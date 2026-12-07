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

function panelDecoration(panel, property, layer = '::before') {
  return panel.evaluate((node, [name, pseudo]) => getComputedStyle(node, pseudo).getPropertyValue(name), [property, layer]);
}

const panelBackdrop = (panel, property) => panelDecoration(panel, property);

test('fixed header panels stay separate and centered on both routes', async ({ page }) => {
  await page.setViewportSize({ width: 1280, height: 720 });
  for (const route of ['/', '/design']) {
    await page.goto(route);
    const header = page.getByRole('banner');
    await expect(header).toHaveCSS('position', 'fixed');
    await expect(header).toHaveCSS('background-color', 'rgba(0, 0, 0, 0)');
    const panels = header.locator('.header-panel');
    await expect(panels).toHaveCount(3);
    const boxes = () => Promise.all([0, 1, 2].map((index) => panels.nth(index).boundingBox()));
    const before = await boxes();
    const [logo, nav, actions] = before;
    expect(logo.x + logo.width).toBeLessThan(nav.x);
    expect(nav.x + nav.width).toBeLessThan(actions.x);
    expect(nav.x + nav.width / 2).toBeCloseTo(640, 0);
    const navLinks = header.getByRole('navigation', { name: 'Primary' });
    await expect(navLinks.getByRole('link', { name: 'About' })).toHaveCSS('text-transform', 'none');
    for (const panel of await panels.all()) {
      expect(await panelBackdrop(panel, 'opacity')).toBe('0');
      await expect(panel).toHaveCSS('opacity', '1');
    }
    const colors = await page.evaluate(() => Object.fromEntries(['cyan', 'magenta', 'ink'].map((name) => {
      const hex = getComputedStyle(document.documentElement).getPropertyValue(`--${name}`).trim();
      return [name, `rgb(${hex.slice(1).match(/../g).map((part) => parseInt(part, 16)).join(', ')})`];
    })));
    const borderOpacity = (index) => panelDecoration(panels.nth(index), 'opacity', '::after');
    expect(await Promise.all([0, 1, 2].map(borderOpacity))).toEqual(['0', '1', '1']);
    for (const panel of await panels.all()) {
      expect(await panelDecoration(panel, 'border-top', '::after')).toBe(`2px solid ${colors.ink}`);
    }
    await page.evaluate((route) => window.scrollTo({
      top: route === '/' ? document.querySelector('#hex').offsetTop : 300,
      behavior: 'instant',
    }), route);
    expect(await page.evaluate(() => window.scrollY)).toBeGreaterThan(0);
    expect(await boxes()).toEqual(before);
    for (const panel of await panels.all()) {
      await expect.poll(() => panelBackdrop(panel, 'opacity')).toBe('1');
      expect(await panelBackdrop(panel, 'background-color')).toBe(colors.cyan);
      expect(await panelBackdrop(panel, 'box-shadow')).toBe(`${colors.magenta} 4px 4px 0px 0px`);
      await expect(panel).not.toHaveCSS('border-radius', '0px');
    }
    await expect.poll(() => borderOpacity(0)).toBe('1');
    await page.evaluate(() => window.scrollTo({ top: 0, behavior: 'instant' }));
    for (const panel of await panels.all()) {
      await expect.poll(() => panelBackdrop(panel, 'opacity')).toBe('0');
      await expect(panel).toHaveCSS('opacity', '1');
    }
    expect(await Promise.all([0, 1, 2].map(borderOpacity))).toEqual(['0', '1', '1']);
    expect(await boxes()).toEqual(before);
  }
});

for (const reducedMotion of ['no-preference', 'reduce']) {
  test(`header backdrop respects ${reducedMotion} motion`, async ({ page }) => {
    await page.emulateMedia({ reducedMotion });
    await page.goto('/');
    const header = page.getByRole('banner');
    const panel = header.locator('.header-panel').first();
    const duration = parseFloat(await panelBackdrop(panel, 'transition-duration'));
    if (reducedMotion === 'reduce') {
      expect(duration).toBe(0);
    } else {
      expect(duration).toBeGreaterThan(0);
      expect(await panelBackdrop(panel, 'transition-property')).toBe('opacity');
    }
    await page.evaluate(() => window.scrollTo({ top: 1, behavior: 'instant' }));
    await expect(header).toHaveAttribute('data-scrolled', 'true');
    if (reducedMotion === 'reduce') expect(await panelBackdrop(panel, 'opacity')).toBe('1');
    else await expect.poll(() => panelBackdrop(panel, 'opacity')).toBe('1');
    await expect(panel).toHaveCSS('opacity', '1');
  });
}

test('direct section hashes clear the measured fixed header', async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'reduce' });
  for (const [url, id] of [['/#hex', 'hex'], ['/design#contact', 'contact']]) {
    await page.goto(url);
    const header = page.getByRole('banner');
    const section = page.locator(`#${id}`);
    await expect(section).toBeFocused();
    expect((await section.boundingBox()).y).toBeGreaterThanOrEqual((await header.boundingBox()).height);
  }
});

for (const reducedMotion of ['no-preference', 'reduce']) {
  test(`section-link underline responds to hover and keyboard focus with ${reducedMotion}`, async ({ page }) => {
    await page.emulateMedia({ reducedMotion });
    await page.goto('/');
    const header = page.getByRole('banner');
    const nav = header.getByRole('navigation', { name: 'Primary' });
    const hex = nav.getByRole('link', { name: 'HexaBit' });
    const about = nav.getByRole('link', { name: 'About' });
    const boxes = () => Promise.all([hex.boundingBox(), about.boundingBox()]);
    const before = await boxes();
    const stroke = (link) => link.evaluate((node) => {
      const style = getComputedStyle(node, '::after');
      return {
        scale: new DOMMatrixReadOnly(style.transform).a,
        width: parseFloat(style.width),
        origin: parseFloat(style.transformOrigin),
        duration: parseFloat(style.transitionDuration),
      };
    });
    expect((await stroke(hex)).scale).toBe(0);
    if (reducedMotion === 'no-preference') {
      // Pause the pseudo-element's transition as soon as it starts so sampling doesn't race the clock.
      await hex.evaluate((node) => {
        node.addEventListener('transitionrun', () => {
          node.getAnimations({ subtree: true }).find(({ transitionProperty }) => transitionProperty === 'transform').pause();
        }, { once: true });
      });
      await hex.hover();
      await expect.poll(() => hex.evaluate((node) => node.getAnimations({ subtree: true }).some(({ playState }) => playState === 'paused'))).toBe(true);
      const frames = await hex.evaluate((node) => {
        const animation = node.getAnimations({ subtree: true }).find(({ playState }) => playState === 'paused');
        const { duration } = animation.effect.getComputedTiming();
        const scales = [0, duration / 2, duration].map((time) => {
          animation.currentTime = time;
          return new DOMMatrixReadOnly(getComputedStyle(node, '::after').transform).a;
        });
        animation.finish();
        return scales;
      });
      expect(frames[0]).toBe(0);
      expect(frames[1]).toBeGreaterThan(0);
      expect(frames[1]).toBeLessThan(1);
      expect(frames[2]).toBe(1);
    } else {
      await hex.hover();
      expect(await stroke(hex)).toMatchObject({ scale: 1, duration: 0 });
    }
    expect((await stroke(hex)).origin).toBe(0);
    expect((await stroke(hex)).width).toBeCloseTo(before[0].width, 2);
    expect(await boxes()).toEqual(before);
    await page.mouse.move(0, 0);
    await expect.poll(async () => (await stroke(hex)).scale).toBe(0);
    await header.getByRole('link', { name: 'Panetone Studios home' }).focus();
    await page.keyboard.press('Tab');
    await expect(hex).toBeFocused();
    await page.keyboard.press('Tab');
    await expect(about).toBeFocused();
    await expect(about).toHaveCSS('outline-style', 'solid');
    await expect.poll(async () => (await stroke(about)).scale).toBe(1);
    expect((await stroke(about)).width).toBeCloseTo(before[1].width, 2);
    expect(await boxes()).toEqual(before);
  });
}

test('phones keep the email visible and leave section links in the footer', async ({ page }) => {
  await page.setViewportSize({ width: 320, height: 640 });
  await page.emulateMedia({ reducedMotion: 'reduce' });
  for (const route of ['/', '/design']) {
    await page.goto(route);
    const header = page.getByRole('banner');
    const email = header.getByRole('button', { name: /@/ });
    await expect(header.getByRole('navigation')).toHaveCount(0);
    await expect(header.getByRole('button')).toHaveCount(1);
    await expect(header.getByRole('combobox')).toBeVisible();
    await header.getByRole('link', { name: 'Panetone Studios home' }).focus();
    await page.keyboard.press('Tab');
    await expect(email).toBeFocused();
    await page.keyboard.press('Tab');
    await expect(header.getByRole('combobox')).toBeFocused();
    const before = await email.boundingBox();
    await page.evaluate(() => window.scrollTo({ top: 300, behavior: 'instant' }));
    await expect(email).toBeInViewport({ ratio: 1 });
    expect(await email.boundingBox()).toEqual(before);
    expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBe(320);
    await page.getByRole('navigation', { name: 'Sitemap' }).getByRole('link', { name: 'HexaBit' }).click();
    await expect(page.locator('#hex')).toBeFocused();
    await expect(email).toBeInViewport({ ratio: 1 });
  }
});

test('a long email label wraps inside the phone header without clipping', async ({ page }) => {
  await page.setViewportSize({ width: 320, height: 640 });
  await page.goto('/');
  const header = page.getByRole('banner');
  const email = header.getByRole('button', { name: /@/ });
  // Stress the layout with the same text node that renders a configured address.
  const longerAddress = 'partnerships-and-publishing-inquiries@panetonestudios.example';
  await email.evaluate((link, address) => { link.textContent = address; }, longerAddress);
  await expect(email).toHaveText(longerAddress);
  const textFits = await email.evaluate((link) => {
    const range = document.createRange();
    range.selectNodeContents(link);
    const bounds = link.getBoundingClientRect();
    const lines = [...range.getClientRects()];
    return lines.length > 1 && lines.every((line) => line.left >= bounds.left && line.right <= bounds.right);
  });
  expect(textFits).toBe(true);
  await expect(email).toBeInViewport({ ratio: 1 });
  await expect(header.getByRole('combobox')).toBeInViewport({ ratio: 1 });
  const { height } = await header.boundingBox();
  await expect.poll(() => page.locator('#main').evaluate((node) => parseFloat(getComputedStyle(node).marginTop))).toBeCloseTo(height, 2);
  expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBe(320);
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
    const header = page.getByRole('banner');
    await expect(header.getByRole('navigation')).toHaveCount(0);
    await expect(header.getByRole('button', { name: /@/ })).toBeInViewport({ ratio: 1 });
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
    ...await page.locator('header a, .header-contact').all(),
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

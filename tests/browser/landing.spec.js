import { expect, test } from '@playwright/test';

test('the studio comes first and HexaBit needs no placeholder media', async ({ page }) => {
  await page.goto('/');
  const sections = page.locator('main > section');
  const manifesto = sections.nth(2);
  const founders = sections.nth(3);
  const spotlight = sections.nth(4);

  const hero = sections.nth(0);
  await expect(hero.getByRole('heading', { level: 1 })).toHaveText('Panetone Studios');
  await expect(hero.getByRole('paragraph')).toHaveText("We're officially on air! A new studio, endless possibilities. Welcome!");
  await expect(sections.nth(1)).toHaveId('about');
  await expect(manifesto).toHaveId('manifesto');
  await expect(manifesto.getByRole('heading')).toHaveText('Our Manifesto');
  await expect(founders.getByRole('heading', { level: 2 })).toHaveText('Behind Panetone');
  await expect(spotlight).toHaveId('hex');
  await expect(spotlight.locator(':scope > :first-child')).toHaveClass(/\bcurrent-work\b/);
  await expect(spotlight.getByRole('heading')).toHaveText('HexaBit');
  await expect(spotlight).toContainText('HexaBit is the game we’re making now');
  await expect(spotlight.locator('img, video, iframe')).toHaveCount(0);
  await expect(page.locator('#athid').getByRole('heading')).toHaveText('ATHID');
  await expect(page.locator('#zumbizim').getByRole('heading')).toHaveText('Zumbizim');
});

for (const width of [320, 1280]) {
  test(`About keeps its reading order at ${width}px`, async ({ page }) => {
    await page.setViewportSize({ width, height: 800 });
    await page.emulateMedia({ reducedMotion: 'reduce' });
    await page.goto('/#about');

    const about = page.locator('#about');
    const heading = about.getByRole('heading', { level: 2 });
    const paragraph = about.getByRole('paragraph');
    const headingBounds = await heading.boundingBox();
    const paragraphBounds = await paragraph.boundingBox();

    expect(headingBounds).not.toBeNull();
    expect(paragraphBounds).not.toBeNull();
    if (width === 320) {
      expect(paragraphBounds.x).toBeCloseTo(headingBounds.x);
      expect(paragraphBounds.y).toBeGreaterThan(headingBounds.y + headingBounds.height);
    } else {
      expect(paragraphBounds.x).toBeGreaterThan(headingBounds.x + headingBounds.width);
      const lineHeight = await heading.evaluate((node) => parseFloat(getComputedStyle(node).lineHeight));
      expect(paragraphBounds.y).toBeGreaterThanOrEqual(headingBounds.y);
      expect(paragraphBounds.y - headingBounds.y).toBeLessThan(lineHeight);
    }
    expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBe(width);
  });
}

test('the ticker loops IN PROGRESS to the left without controls', async ({ page }) => {
  await page.setViewportSize({ width: 320, height: 640 });
  await page.goto('/#hex');
  const spotlight = page.locator('#hex');
  const strip = spotlight.locator('.current-work');
  const track = strip.locator('.ticker-track');
  await expect(strip).not.toContainText('Current work');
  await expect(strip.locator('button')).toHaveCount(0);
  await expect(track.locator('span').nth(2)).toHaveText('IN PROGRESS');
  expect((await strip.boundingBox()).y).toBeLessThan((await spotlight.getByRole('heading').boundingBox()).y);
  await expect(track).toHaveCSS('animation-iteration-count', 'infinite');
  await expect.poll(() => track.evaluate((node) => new DOMMatrix(getComputedStyle(node).transform).m41)).toBeLessThan(0);
  const cycleDuration = await track.evaluate((node) => node.getAnimations()[0].effect.getComputedTiming().duration);
  expect(cycleDuration).toBeLessThan(5000);
  expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBe(320);
});

for (const reducedMotion of ['no-preference', 'reduce']) {
  test(`decorative motion honors ${reducedMotion}`, async ({ page }) => {
    await page.emulateMedia({ reducedMotion });
    await page.goto('/');
    if (reducedMotion === 'reduce') {
      await expect(page.locator('.ticker-track')).toHaveCSS('animation-name', 'none');
      await expect(page.locator('.ticker-track').getByText('IN PROGRESS').first()).toBeVisible();
    }
    await expect(page.getByRole('heading', { level: 1 })).toBeVisible();
    await page.getByRole('button', { name: 'Projects', exact: true }).click();
    await page.getByRole('navigation', { name: 'Primary' }).getByRole('link', { name: 'HexaBit' }).click();
    await expect(page.locator('#hex')).toBeFocused();

    await page.goto('/design');
    const mark = page.locator('.mark-layer');
    await expect(mark).toHaveCSS('animation-name', reducedMotion === 'reduce' ? 'none' : 'mark-reveal');
    if (reducedMotion === 'no-preference') {
      await expect(mark).toHaveCSS('animation-iteration-count', '1');
    }
  });
}

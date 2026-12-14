import { expect, test } from '@playwright/test';

test('the studio comes first and HexaBit needs no placeholder media', async ({ page }) => {
  await page.goto('/');
  const sections = page.locator('main > section');
  await expect(sections.nth(0)).toContainText('We make games as a form of artistic expression.');
  await expect(sections.nth(1).getByRole('heading')).toHaveText('HexaBit');
  await expect(sections.nth(1)).toContainText('HexaBit is the game we’re making now');
  await expect(sections.nth(1).locator('img, video, iframe')).toHaveCount(0);
  await expect(page.locator('#about')).toContainText('exists to create art through games');
  await expect(page.locator('#athid').getByRole('heading')).toHaveText('ATHID');
  await expect(page.locator('#zumbizim').getByRole('heading')).toHaveText('Zumbizim');
  await expect(page.locator('#manifesto').getByRole('heading')).toHaveText('Our Manifesto');
});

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
    const mark = page.locator('.mark-layer');
    await expect(mark).toHaveCSS('animation-name', reducedMotion === 'reduce' ? 'none' : 'mark-reveal');
    if (reducedMotion === 'no-preference') await expect(mark).toHaveCSS('animation-iteration-count', '1');
    else {
      await expect(page.locator('.ticker-track')).toHaveCSS('animation-name', 'none');
      await expect(page.locator('.ticker-track').getByText('IN PROGRESS').first()).toBeVisible();
    }
    await expect(page.getByRole('heading', { level: 1 })).toBeVisible();
    await page.getByRole('button', { name: 'Projects', exact: true }).click();
    await page.getByRole('navigation', { name: 'Primary' }).getByRole('link', { name: 'HexaBit' }).click();
    await expect(page.locator('#hex')).toBeFocused();
  });
}

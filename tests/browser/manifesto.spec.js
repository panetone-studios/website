import { expect, test } from '@playwright/test';

async function scrollThroughManifesto(manifesto, progress) {
  await manifesto.evaluate((section, fraction) => {
    const bounds = section.getBoundingClientRect();
    const sectionStart = window.scrollY + bounds.top;
    const scrollDistance = bounds.height - document.documentElement.clientHeight;
    window.scrollTo(0, sectionStart + fraction * scrollDistance);
  }, progress);
}

async function expectOnlyPassage(passages, activeIndex) {
  await expect(passages.nth(activeIndex)).toHaveCSS('opacity', '1');
  const opacities = await passages.evaluateAll((elements) => (
    elements.map((element) => getComputedStyle(element).opacity)
  ));
  const expectedOpacities = ['0', '0', '0', '0'];
  expectedOpacities[activeIndex] = '1';
  expect(opacities).toEqual(expectedOpacities);
}

test('the manifesto holds both columns, reveals each passage in scroll order, and releases', async ({ page }) => {
  await page.setViewportSize({ width: 1440, height: 900 });
  await page.emulateMedia({ reducedMotion: 'no-preference' });
  await page.goto('/#manifesto');
  await page.evaluate(() => document.fonts.ready);

  const manifesto = page.getByRole('region', { name: 'Our Manifesto' });
  const panel = manifesto.locator('.manifesto-panel');
  const heading = manifesto.getByRole('heading', { level: 2 });
  const passages = manifesto.getByRole('paragraph');
  await expect(manifesto).toBeFocused();
  await expect(panel).toHaveCSS('position', 'sticky');
  await expect(passages).toHaveCount(4);
  await expect(passages.last()).toHaveText('And we’re just getting started.');
  await expectOnlyPassage(passages, 0);

  await scrollThroughManifesto(manifesto, 0.12);
  const headingBounds = await heading.boundingBox();
  const firstPassageBounds = await passages.first().boundingBox();
  const headerBottom = await page.getByRole('banner').evaluate((header) => header.getBoundingClientRect().bottom);
  const heldTop = (await panel.boundingBox()).y;
  expect(heldTop).toBeCloseTo(headerBottom, 0);
  expect(firstPassageBounds.x).toBeGreaterThan(headingBounds.x + headingBounds.width);

  for (const [fraction, index] of [[0.38, 1], [0.63, 2], [0.88, 3], [0.38, 1]]) {
    await scrollThroughManifesto(manifesto, fraction);
    await expectOnlyPassage(passages, index);
    expect((await panel.boundingBox()).y).toBeCloseTo(heldTop, 0);
    expect((await heading.boundingBox()).y).toBeCloseTo(headingBounds.y, 0);
  }

  await page.locator('#hex .current-work').scrollIntoViewIfNeeded();
  await expect(page.locator('#hex .current-work')).toBeInViewport();
  expect((await panel.boundingBox()).y).toBeLessThan(heldTop);
});

test('the manifesto does not change page height as the header shrinks', async ({ page }) => {
  await page.setViewportSize({ width: 1280, height: 720 });
  await page.emulateMedia({ reducedMotion: 'no-preference' });
  await page.goto('/');
  await page.evaluate(() => document.fonts.ready);

  const manifesto = page.locator('#manifesto');
  await expect(manifesto.locator('.manifesto-panel')).toHaveCSS('position', 'sticky');
  const initialHeight = await manifesto.evaluate((section) => section.offsetHeight);

  await page.evaluate(() => window.scrollTo(0, 1));
  await expect(page.getByRole('banner').locator('.studio-logo')).toHaveCSS('height', '50px');
  expect(await manifesto.evaluate((section) => section.offsetHeight)).toBe(initialHeight);
});

for (const { label, width, height, reducedMotion } of [
  { label: 'a narrow viewport', width: 375, height: 800, reducedMotion: 'no-preference' },
  { label: 'a short viewport', width: 1440, height: 430, reducedMotion: 'no-preference' },
  { label: 'reduced motion', width: 1440, height: 900, reducedMotion: 'reduce' },
]) {
  test(`the full manifesto reads in normal flow with ${label}`, async ({ page }) => {
    await page.setViewportSize({ width, height });
    await page.emulateMedia({ reducedMotion });
    await page.goto('/#manifesto');

    const manifesto = page.locator('#manifesto');
    const passages = manifesto.getByRole('paragraph');
    await expect(manifesto.locator('.manifesto-panel')).toHaveCSS('position', 'static');
    await expect(passages).toHaveCount(4);

    let previousBottom = -Infinity;
    for (const passage of await passages.all()) {
      await expect(passage).toHaveCSS('opacity', '1');
      const bounds = await passage.evaluate((element) => element.getBoundingClientRect().toJSON());
      expect(bounds.top).toBeGreaterThan(previousBottom);
      previousBottom = bounds.bottom;
    }

    await passages.last().scrollIntoViewIfNeeded();
    await expect(passages.last()).toBeInViewport();
    expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBe(width);
  });
}

test('the manifesto updates to the supplied Portuguese wording without leaving the section', async ({ page }) => {
  await page.goto('/#manifesto');
  await page.getByRole('combobox', { name: /Language English/ }).click();
  await page.getByRole('option', { name: 'Português (Brasil)', exact: true }).click();

  const manifesto = page.getByRole('region', { name: 'Nosso Manifesto' });
  await expect(manifesto.getByRole('paragraph')).toHaveText([
    'A Panetone Studios é um estúdio brasileiro independente de jogos, movido pela curiosidade, criatividade e pelo amor genuíno ao que fazemos.',
    'Acreditamos nos jogos como meio de expressão artística e nas infinitas possibilidades que oferecem para criar experiências interativas, contar histórias e explorar ideias.',
    'Gostamos de experimentar, ir além do convencional e transformar ideias em projetos com personalidade própria, unindo diferentes habilidades e linguagens ao longo do processo de criação. Somos apaixonados pelo que fazemos e por tudo que ainda podemos descobrir através dele.',
    'E estamos só começando.',
  ]);
  await expect(page).toHaveURL(/\/#manifesto$/);
});

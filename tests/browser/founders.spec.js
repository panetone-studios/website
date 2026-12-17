import { expect, test } from '@playwright/test';

async function moveToViewportTop(locator, top) {
  await locator.evaluate((element, targetTop) => {
    const distance = element.getBoundingClientRect().top - targetTop;
    window.scrollBy({ top: distance, behavior: 'instant' });
  }, top);
}

const portraitFiles = [
  { id: 'malu', file: 'malu.jpg', width: 3038, height: 3165 },
  { id: 'eduardo', file: 'dudu.jpeg', width: 1774, height: 1538 },
];

async function expectLoadedPortrait(image, { file, width, height }) {
  await expect(image).toHaveAttribute('src', `/photos/${file}`);
  await expect(image).toHaveAttribute('width', String(width));
  await expect(image).toHaveAttribute('height', String(height));
  await expect.poll(() => image.evaluate((element) => [element.naturalWidth, element.naturalHeight])).toEqual([width, height]);
  await expect(image).toHaveCSS('border-top-width', '1px');
  await expect(image).toHaveCSS('border-top-left-radius', '10px');

  const { clientWidth, clientHeight } = await image.evaluate((element) => ({
    clientWidth: element.clientWidth,
    clientHeight: element.clientHeight,
  }));
  const proportionalWidth = clientHeight * width / height;
  expect(clientHeight).toBeGreaterThan(0);
  expect(Math.abs(clientWidth - proportionalWidth)).toBeLessThan(2);
}

async function expectPortrait(stage, activeId, inactiveId) {
  await expect(stage.locator(`[data-founder="${activeId}"]`)).toHaveCSS('opacity', '1');
  await expect(stage.locator(`[data-founder="${inactiveId}"]`)).toHaveCSS('opacity', '0');
}

test('the portraits crossfade in a shared sticky stage and reverse as the bios scroll', async ({ page }) => {
  await page.setViewportSize({ width: 1440, height: 900 });
  await page.emulateMedia({ reducedMotion: 'no-preference' });
  await page.goto('/#founders');
  await page.evaluate(() => document.fonts.ready);

  const section = page.getByRole('region', { name: 'Behind Panetone' });
  const stage = section.locator('.founder-stage');
  const frame = stage.locator('.founder-stage-frame');
  const malu = section.getByRole('heading', { name: 'Malu Fernandes' });
  const eduardo = section.getByRole('article', { name: 'Eduardo Régis' });
  await expect(section).toBeFocused();
  await expect(section.getByRole('heading', { level: 2 })).toBeInViewport();
  await expect(page.getByRole('banner').locator('.studio-logo')).toHaveCSS('height', '50px');
  await expect(stage).toHaveCSS('position', 'sticky');
  await expectPortrait(stage, 'malu', 'eduardo');
  await expect(frame).toHaveCSS('rotate', '-4deg');
  for (const portrait of portraitFiles) {
    const image = stage.locator(`[data-founder="${portrait.id}"] img`);
    await expectLoadedPortrait(image, portrait);
  }

  const profileFitsAtTop = await eduardo.evaluate((profile) => (
    window.innerHeight - profile.getBoundingClientRect().height
  ));
  await moveToViewportTop(eduardo, profileFitsAtTop + 24);
  await expect(eduardo.getByRole('heading', { level: 3 })).toBeInViewport();
  await expect(eduardo).not.toBeInViewport({ ratio: 1 });
  await expectPortrait(stage, 'malu', 'eduardo');

  await moveToViewportTop(eduardo, profileFitsAtTop - 24);
  await expect(eduardo).toBeInViewport({ ratio: 1 });
  await expectPortrait(stage, 'eduardo', 'malu');
  await expect(frame).toHaveCSS('rotate', '4deg');
  const frameClearsHeader = await frame.evaluate((element) => {
    const { top, bottom } = element.getBoundingClientRect();
    const headerBottom = document.querySelector('.site-header').getBoundingClientRect().bottom;
    return top >= headerBottom && bottom <= window.innerHeight;
  });
  expect(frameClearsHeader).toBe(true);

  await moveToViewportTop(eduardo, profileFitsAtTop + 24);
  await expectPortrait(stage, 'malu', 'eduardo');
  await expect(frame).toHaveCSS('rotate', '-4deg');

  await moveToViewportTop(malu, 60);
  const stickyTop = parseFloat(await stage.evaluate((element) => getComputedStyle(element).insetBlockStart));
  await expect.poll(async () => (await stage.boundingBox())?.y).toBeCloseTo(stickyTop, 0);

  await moveToViewportTop(malu, 0);
  await expect.poll(async () => (await stage.boundingBox())?.y).toBeCloseTo(stickyTop, 0);
  await expect.poll(async () => (await malu.boundingBox())?.y).toBeCloseTo(0, 0);
  await expect(section.getByRole('paragraph')).toHaveCount(2);

  const hex = page.locator('#hex');
  await moveToViewportTop(hex, stickyTop);
  await expect(hex.getByRole('heading')).toBeInViewport();
  const releasedBounds = await stage.boundingBox();
  expect(releasedBounds.y + releasedBounds.height).toBeLessThan((await hex.boundingBox()).y);
});

test('an oversized founder profile switches portraits when its top reaches the sticky frame', async ({ page }) => {
  await page.setViewportSize({ width: 1440, height: 900 });
  await page.emulateMedia({ reducedMotion: 'no-preference' });
  await page.goto('/#founders');
  await page.addStyleTag({ content: '.founder-profile:last-child p { min-block-size: 100vh; }' });

  const section = page.locator('#founders');
  const stage = section.locator('.founder-stage');
  const eduardo = section.getByRole('article', { name: 'Eduardo Régis' });
  await expect(page.getByRole('banner').locator('.studio-logo')).toHaveCSS('height', '50px');
  await expect(stage).toHaveCSS('position', 'sticky');
  const stickyTop = parseFloat(await stage.evaluate((element) => getComputedStyle(element).insetBlockStart));

  await moveToViewportTop(eduardo, stickyTop + 24);
  await expectPortrait(stage, 'malu', 'eduardo');

  await moveToViewportTop(eduardo, stickyTop - 24);
  await expect(eduardo).not.toBeInViewport({ ratio: 1 });
  await expectPortrait(stage, 'eduardo', 'malu');
});

for (const { label, width, height, reducedMotion, fontSize } of [
  { label: 'a narrow screen', width: 360, height: 800, reducedMotion: 'no-preference' },
  { label: 'a short screen', width: 1440, height: 430, reducedMotion: 'no-preference' },
  { label: 'reduced motion', width: 1440, height: 900, reducedMotion: 'reduce' },
  { label: 'enlarged text', width: 1440, height: 900, reducedMotion: 'no-preference', fontSize: '200%' },
]) {
  test(`the founder profiles keep their portraits in normal flow with ${label}`, async ({ page }) => {
    await page.setViewportSize({ width, height });
    await page.emulateMedia({ reducedMotion });
    await page.goto('/#founders');
    if (fontSize) {
      await page.addStyleTag({ content: `:root { font-size: ${fontSize}; }` });
    }

    const section = page.locator('#founders');
    await expect(section.locator('.founder-stage')).toBeHidden();
    const profiles = section.getByRole('article');
    await expect(profiles).toHaveCount(2);

    for (const [index, photo] of portraitFiles.entries()) {
      const profile = profiles.nth(index);
      const role = profile.getByRole('heading', { level: 4 });
      const portrait = profile.locator('img');
      const bio = profile.getByRole('paragraph');

      await portrait.scrollIntoViewIfNeeded();
      await expectLoadedPortrait(portrait, photo);
      const roleBounds = await role.boundingBox();
      const portraitBounds = await portrait.boundingBox();
      const bioBounds = await bio.boundingBox();
      expect(portraitBounds.y).toBeGreaterThan(roleBounds.y + roleBounds.height);
      expect(bioBounds.y).toBeGreaterThan(portraitBounds.y + portraitBounds.height);
      await expect(bio).toHaveCSS('animation-name', 'none');
    }

    expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBe(width);
  });
}

test('each founder’s tags use cyan, magenta, and yellow in order', async ({ page }) => {
  await page.goto('/#founders');

  const tags = page.locator('#founders').getByRole('listitem');
  await expect(tags).toHaveCount(6);
  const backgrounds = await tags.evaluateAll((items) => items.map((item) => getComputedStyle(item).backgroundColor));
  const palette = ['rgb(31, 153, 203)', 'rgb(221, 76, 104)', 'rgb(246, 218, 29)'];

  expect(backgrounds).toEqual([...palette, ...palette]);
});

test('Portuguese profiles preserve founder identity and use the supplied copy', async ({ page }) => {
  await page.goto('/#founders');
  await page.getByRole('combobox', { name: /Language English/ }).click();
  await page.getByRole('option', { name: 'Português (Brasil)', exact: true }).click();

  const section = page.getByRole('region', { name: 'Por trás da Panetone' });
  await expect(section.getByRole('heading', { level: 3 })).toHaveText(['Malu Fernandes', 'Eduardo Régis']);
  await expect(section.getByRole('heading', { level: 4 })).toHaveText([
    'Artista e diretora criativa',
    'Desenvolvedor mobile e game designer',
  ]);
  await expect(section.getByRole('paragraph').first()).toContainText('Ao longo da trajetória, trabalhei com ilustração, animação, direção de arte e desenvolvimento de personagens');
  await expect(section.getByRole('paragraph').last()).toHaveText('Desenvolvedor mobile e game designer com +5 anos de experiência, lidero tecnicamente a criação de mecânicas e sistemas funcionais.');
  await expect(section.getByRole('listitem')).toHaveText([
    'Direção criativa', 'Direção de arte', 'Concepção visual', 'Liderança técnica', 'Mecânicas', 'Sistemas de jogo',
  ]);
  await expect(page).toHaveURL(/\/#founders$/);
});

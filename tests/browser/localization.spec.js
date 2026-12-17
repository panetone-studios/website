import { expect, test } from '@playwright/test';
import { openNavigation } from './helpers/navigation.js';

function languageControl(page) {
  return page.getByRole('combobox', { name: /^(Language|Idioma) / });
}

async function chooseLanguage(page, name) {
  await openNavigation(page);
  await languageControl(page).click();
  await page.getByRole('option', { name, exact: true }).click();
}

for (const width of [320, 1440]) {
  test(`Contact and the language selector fit at ${width}px in both languages`, async ({
    page,
  }) => {
    await page.setViewportSize({ width, height: 900 });
    await page.goto("/");
    await page.evaluate(() => document.fonts.ready);
    await openNavigation(page);
    const trigger = languageControl(page);
    await expect(trigger).toHaveCSS("text-decoration-line", "none");
    await expect(trigger).toHaveCSS("border-top-width", "0px");
    await expect(trigger).toHaveCSS("background-color", "rgba(0, 0, 0, 0)");
    await expect(trigger.locator(".language-symbol")).toBeVisible();
    await expect(trigger.locator("svg:not(.language-symbol)")).toBeVisible();
    await expect(trigger.locator(".language-selector-codes")).toHaveCSS(
      "text-align",
      "end",
    );
    const { radius, yellow } = await page.evaluate(() => {
      const tokens = getComputedStyle(document.documentElement);
      return {
        radius: tokens.getPropertyValue("--button-radius").trim(),
        yellow: tokens.getPropertyValue("--yellow").trim(),
      };
    });
    const yellowColor = await page.evaluate((color) => {
      const node = document.createElement("span");
      node.style.color = color;
      document.body.append(node);
      const result = getComputedStyle(node).color;
      node.remove();
      return result;
    }, yellow);
    await expect(trigger).toHaveCSS("border-top-left-radius", radius);
    const languageWidths = [];

    for (const [name, contact] of [
      ["English", "Contact"],
      ["Português (Brasil)", "Contato"],
    ]) {
      await chooseLanguage(page, name);
      await expect(trigger.locator('.language-selector-codes')).toHaveText(name);
      const header = page.getByRole("banner");
      const link = await header
        .getByRole("link", { name: contact })
        .boundingBox();
      const control = await trigger.boundingBox();
      expect(control).not.toBeNull();
      expect(link).not.toBeNull();
      languageWidths.push(control.width);

      await expect(header.locator('.nav-link-reserve, [data-current="false"]')).toHaveCount(0);
      const labelWidths = await header.locator('a.nav-link').evaluateAll((links) => links.map((link) => {
        const text = link.querySelector('span')?.firstChild;

        if (!text) {
          throw new Error('Expected visible navigation text');
        }

        const range = document.createRange();
        range.selectNode(text);

        return { link: link.getBoundingClientRect().width, text: range.getBoundingClientRect().width };
      }));

      expect(labelWidths).toHaveLength(3);
      for (const sizes of labelWidths) {
        expect(sizes.link).toBeCloseTo(sizes.text, 1);
      }
      if (width >= 1200) {
        expect(control.x).toBeGreaterThan(link.x + link.width);
        expect(Math.abs(control.y + control.height / 2 - link.y - link.height / 2)).toBeLessThan(1);
      } else {
        expect(control.y).toBeGreaterThanOrEqual(link.y + link.height);
      }
      expect(control.x + control.width).toBeLessThanOrEqual(width);
      expect(Math.min(control.height, control.width)).toBeGreaterThanOrEqual(
        24,
      );
      expect(
        await page.evaluate(() => document.documentElement.scrollWidth),
      ).toBe(width);
      const headerBox = await header.boundingBox();
      expect(
        await page
          .locator("#main")
          .evaluate((node) => parseFloat(getComputedStyle(node).marginTop)),
      ).toBeCloseTo(headerBox.height, 2);

      await trigger.focus();
      await page.keyboard.press("Space");
      const list = page.getByRole("listbox");
      await expect(list.getByRole("option")).toHaveText([
        "English",
        "Português (Brasil)",
      ]);
      await expect(list).toHaveCSS("border-top-left-radius", radius);
      const popup = await list.boundingBox();
      expect(popup.x).toBeGreaterThanOrEqual(0);
      expect(popup.x + popup.width).toBeLessThanOrEqual(width);
      expect(popup.y).toBeGreaterThanOrEqual(control.y + control.height);
      expect(popup.y + popup.height).toBeLessThanOrEqual(900);
      for (const option of await list.getByRole("option").all()) {
        const box = await option.boundingBox();
        expect(Math.min(box.height, box.width)).toBeGreaterThanOrEqual(24);
      }
      const selected = list.getByRole("option", { name, exact: true });
      await expect(selected).toBeFocused();
      await expect(selected).toHaveCSS("outline-style", "solid");
      expect(
        await selected.evaluate((option) => {
          const { x, y, width, height } = option.getBoundingClientRect();
          return option.contains(
            document.elementFromPoint(x + width / 2, y + height / 2),
          );
        }),
      ).toBe(true);
      await expect(selected).toHaveCSS("background-color", yellowColor);
      await expect(selected.locator("svg")).toHaveCount(0);
      const dot = selected.locator(".language-option-dot");
      await expect(dot).toBeVisible();
      await expect(dot).toHaveCSS("border-radius", "50%");
      await expect(
        list
          .getByRole("option")
          .filter({ hasNotText: name })
          .locator(".language-option-dot"),
      ).toHaveCount(0);
      await page.keyboard.press("Escape");
      await expect(list).toBeHidden();
    }

    expect(languageWidths).toHaveLength(2);
    expect(languageWidths[1]).toBeGreaterThan(languageWidths[0]);
  });
}

for (const reducedMotion of ['no-preference', 'reduce']) {
  test(`selector motion respects ${reducedMotion}`, async ({ page }) => {
    await page.emulateMedia({ reducedMotion });
    await page.goto('/');
    const trigger = page.locator('.language-selector');
    const chevron = trigger.locator('svg:not(.language-symbol)');
    await expect(chevron).toHaveCSS('rotate', '0deg');
    await trigger.click();
    const popup = page.getByRole('listbox');
    await expect(popup).toHaveCSS('animation-name', reducedMotion === 'reduce' ? 'none' : 'language-options-enter');
    await expect(chevron).toHaveCSS('transition-property', reducedMotion === 'reduce' ? 'all' : 'rotate');
    await expect(chevron).toHaveCSS('rotate', '180deg');
    await page.keyboard.press('Escape');
    await expect(popup).toBeHidden();
    await expect(chevron).toHaveCSS('rotate', '0deg');
  });
}

test('pointer hover does not add an outline to either language option', async ({ page }) => {
  await page.goto('/');
  await languageControl(page).click();
  for (const name of ['English', 'Português (Brasil)']) {
    const option = page.getByRole('option', { name, exact: true });
    await option.hover();
    await expect(option).toHaveCSS('outline-style', 'none');
  }
  await page.keyboard.press('ArrowUp');
  const english = page.getByRole('option', { name: 'English', exact: true });
  await expect(english).toBeFocused();
  await expect(english).toHaveCSS('outline-style', 'solid');
});

test('keyboard users can cancel or commit a language without replaying navigation', async ({ page }) => {
  await page.goto('/#about');
  const trigger = languageControl(page);
  const root = page.locator('html');
  const description = page.locator('meta[name="description"]');
  await expect(root).toHaveAttribute('lang', 'en-US');
  await page.getByRole('banner').getByRole('link', { name: 'Contact' }).focus();
  await page.keyboard.press('Tab');
  await expect(trigger).toBeFocused();
  await expect(trigger).toHaveCSS('outline-style', 'solid');

  await page.evaluate(() => {
    document.querySelector('#about').scrollIntoView = () => { window.replayedAboutScroll = true; };
  });
  const english = page.getByRole('option', { name: 'English', selected: true });
  const portuguese = page.getByRole('option', { name: 'Português (Brasil)' });
  await page.keyboard.press('Space');
  await expect(english).toBeFocused();
  await page.keyboard.press('ArrowDown');
  await expect(portuguese).toBeFocused();
  await expect(root).toHaveAttribute('lang', 'en-US');
  expect(await page.evaluate(() => localStorage.getItem('panetone-locale'))).toBeNull();
  await page.keyboard.press('Escape');
  await expect(page.getByRole('listbox')).toBeHidden();
  await expect(trigger).toHaveAccessibleName('Language English');
  await expect(trigger).toBeFocused();

  await page.keyboard.press('Space');
  await expect(english).toBeFocused();
  await page.keyboard.press('ArrowDown');
  await expect(portuguese).toBeFocused();
  await page.keyboard.press('Enter');
  await expect(trigger).toHaveAccessibleName('Idioma Português (Brasil)');
  await expect(root).toHaveAttribute('lang', 'pt-BR');
  await expect(description).toHaveAttribute('content', /estúdio independente/);
  await expect(page).toHaveURL(/\/#about$/);
  await expect(trigger).toBeFocused();
  expect(await page.evaluate(() => window.replayedAboutScroll)).toBeUndefined();

  await page.reload();
  await expect(trigger).toHaveAccessibleName('Idioma Português (Brasil)');
  await page.locator('footer a[href="/design"]').click();
  await expect(page).toHaveTitle('Sistema de design | Panetone Studios');
  await expect(description).toHaveAttribute('content', /exemplos interativos/);
  await expect(trigger).toHaveAccessibleName('Idioma Português (Brasil)');
});

test('the trigger, list, and selected option expose accessible names in both languages', async ({ page }) => {
  await page.goto('/');
  const trigger = languageControl(page);
  for (const [label, name, locale] of [['Language', 'English', 'en-US'], ['Idioma', 'Português (Brasil)', 'pt-BR']]) {
    await chooseLanguage(page, name);
    await expect(trigger).toHaveAccessibleName(`${label} ${name}`);
    await trigger.click();
    const list = page.getByRole('listbox', { name: label, exact: true });
    const selected = list.getByRole('option', { name, selected: true });
    await expect(selected).toBeFocused();
    await expect(selected).toHaveAttribute('lang', locale);
    await expect(list.getByRole('option', { name: 'English' })).toHaveAttribute('lang', 'en-US');
    await expect(list.getByRole('option', { name: 'Português (Brasil)' })).toHaveAttribute('lang', 'pt-BR');
    await page.keyboard.press('Escape');
  }
});

test.describe('touch on a narrow screen', () => {
  test.use({ hasTouch: true, viewport: { width: 320, height: 640 } });

  test('tapping commits the selected language', async ({ page }) => {
    await page.goto('/');
    await openNavigation(page);
    const trigger = languageControl(page);
    await trigger.tap();
    await page.getByRole('option', { name: 'Português (Brasil)' }).tap();
    await expect(trigger).toHaveAccessibleName('Idioma Português (Brasil)');
    await expect(page.getByRole('listbox')).toBeHidden();
  });
});

test('homepage copy follows the selected locale without changing names or anchors', async ({ page }) => {
  await page.goto('/#about');
  const about = page.locator('#about');
  const heading = about.getByRole('heading', { level: 2 });
  const paragraph = about.getByRole('paragraph');
  const spotlight = page.locator('#hex');
  const englishHeading = 'Hi! Welcome to Panetone Studios!';
  const englishParagraph = 'Panetone Studios is a Brazilian indie game company driven by curiosity, creativity, and the passion for what we do.';

  await expect(heading).toHaveText(englishHeading);
  await expect(paragraph).toHaveText(englishParagraph);
  await expect(page.getByText("We're officially on air! A new studio, endless possibilities. Welcome!", { exact: true })).toBeVisible();

  await chooseLanguage(page, 'Português (Brasil)');
  await expect(heading).toHaveText('Olá! Boas-vindas à Panetone Studios!');
  await expect(paragraph).toHaveText('A Panetone Studios é uma empresa brasileira de jogos indie movida pela curiosidade, pela criatividade e pela paixão pelo que fazemos.');
  await expect(page).toHaveURL(/\/#about$/);
  await expect(page.getByText('Estamos oficialmente no ar! Um novo estúdio, infinitas possibilidades. Boas-vindas!', { exact: true })).toBeVisible();
  await expect(page.getByRole('img', { name: /fundadores do estúdio com um mascote de panetone/ })).toBeVisible();
  await expect(spotlight.getByText(/é o jogo que estamos desenvolvendo/)).toBeVisible();
  await expect(spotlight.getByRole('heading', { name: 'HexaBit' })).toBeVisible();
  await expect(page.getByRole('heading', { name: 'Panetone Studios', exact: true })).toBeVisible();

  await chooseLanguage(page, 'English');
  await expect(heading).toHaveText(englishHeading);
  await expect(paragraph).toHaveText(englishParagraph);
  await expect(page).toHaveURL(/\/#about$/);
});

test('shared labels translate without resetting game progress or changing the email link', async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await page.goto('/#contact');
  const footer = page.getByRole('contentinfo');
  const email = footer.getByRole('link', { name: /@/ });
  const destination = await email.getAttribute('href');
  expect(destination).toMatch(/^mailto:/);
  const logo = footer.locator('.footer-logo-piece').first();
  await logo.click();
  await expect(logo).toHaveAccessibleName('Panetone logo 1, 3 bites left');
  const originalColor = await logo.getAttribute('data-color');
  await footer.getByRole('button', { name: 'Bite sound' }).click();

  await chooseLanguage(page, 'Português (Brasil)');
  await expect(logo).toHaveAttribute('data-color', originalColor);
  await expect(footer.getByRole('button', { name: 'Som da mordida' })).toHaveAttribute('aria-pressed', 'false');
  await expect(footer.getByRole('heading', { name: 'dê uma mordida!' })).toBeVisible();
  await expect(footer.getByRole('link', { name: 'Feito com ❤️ por Er9' })).toHaveAttribute('href', 'https://github.com/erneani');
  await expect(footer.getByText('© 2026 Panetone Studios', { exact: true })).toHaveCount(1);
  await expect(page.getByRole('navigation', { name: 'Principal' }).getByRole('link', { name: 'Sobre nós', exact: true })).toBeVisible();
  await expect(page.getByRole('link', { name: 'Pular para o conteúdo' })).toHaveAttribute('href', '#main');
  await expect(footer.getByRole('region', { name: 'Contato' }).getByRole('link', { name: /@/ })).toHaveAttribute('href', destination);
  await expect(footer.getByRole('region', { name: 'Morda os logotipos da Panetone' })).toBeVisible();
  await expect(logo).toHaveAccessibleName('Logotipo da Panetone 1, restam 3 mordidas');
  await logo.click();
  await logo.click();
  await expect(logo).toHaveAccessibleName('Logotipo da Panetone 1, resta 1 mordida');
  await expect(footer.getByRole('button', { name: 'Som da mordida' })).toBeVisible();
  await chooseLanguage(page, 'English');
  await expect(logo).toHaveAccessibleName('Panetone logo 1, 1 bite left');
});

for (const reducedMotion of ['no-preference', 'reduce']) {
  test(`the translated ticker fits and respects ${reducedMotion} motion`, async ({ page }) => {
    await page.setViewportSize({ width: 320, height: 640 });
    await page.emulateMedia({ reducedMotion });
    await page.goto('/#hex');
    const strip = page.locator('.current-work');
    const track = strip.locator('.ticker-track');
    await expect(strip.locator('p')).toHaveText('IN PROGRESS');
    await chooseLanguage(page, 'Português (Brasil)');
    await expect(strip.locator('p')).toHaveText('EM ANDAMENTO');
    await expect(track).toHaveAttribute('aria-hidden', 'true');
    await expect(track.locator('span').first()).toHaveText('EM ANDAMENTO');
    expect(await track.locator('span').first().evaluate((cell) => {
      const text = document.createRange();
      text.selectNodeContents(cell);
      return text.getBoundingClientRect().width <= cell.getBoundingClientRect().width;
    })).toBe(true);
    await expect(track).toHaveCSS('animation-name', reducedMotion === 'reduce' ? 'none' : 'slide-left');
  });
}

test('the design route restores Portuguese while identifying the English guide', async ({ page }) => {
  await page.addInitScript(() => localStorage.setItem('panetone-locale', 'pt-BR'));
  await page.goto('/design');
  await expect(page.locator('html')).toHaveAttribute('lang', 'pt-BR');
  await expect(page.getByText('O guia abaixo está em inglês.')).toBeVisible();
  const guide = page.locator('.guide');
  await expect(guide).toHaveAttribute('lang', 'en');
  await expect(guide.getByRole('heading', { name: 'Panetone design system' })).toBeVisible();
  const specimens = page.getByRole('region', { name: 'O sistema em uso.' });
  await expect(specimens.getByRole('list', { name: 'Tokens de cor' })).toBeVisible();
  await expect(specimens.getByRole('button', { name: 'Botão de exemplo' })).toBeVisible();
});

test('the design guide documents the production selector', async ({ page }) => {
  await page.goto('/design');
  await expect(page.getByText(/Place the language selector immediately to the right of Contact/)).toBeVisible();
  await expect(languageControl(page)).toBeVisible();
});

for (const [locale, about, examples] of [
   ['en-US', 'About us', 'The system in use.'],
   ['pt-BR', 'Sobre nós', 'O sistema em uso.'],
]) {
  test(`the static preview serves both routes and section links in ${locale} without errors`, async ({ page }) => {
    const errors = [];
    page.on('pageerror', (error) => errors.push(error.message));
    page.on('console', (message) => {
      if (message.type() === 'error' || message.text().includes('missingKey')) errors.push(message.text());
    });
    await page.addInitScript((language) => localStorage.setItem('panetone-locale', language), locale);
    await page.goto('/design');
    await expect(page.getByRole('heading', { name: examples })).toBeVisible();
    await page.getByRole('banner').getByRole('link', { name: about }).click();
    await expect(page).toHaveURL(/\/#about$/);
    await expect(page.locator('#about')).toBeFocused();
    await page.getByRole('button', { name: /^(Projects|Projetos)$/ }).click();
    await page.getByRole('banner').getByRole('link', { name: 'HexaBit' }).click();
    await expect(page).toHaveURL(/\/#hex$/);
    await expect(page.locator('#hex')).toBeFocused();
    await expect(page.locator('html')).toHaveAttribute('lang', locale);
    expect(errors).toEqual([]);
  });
}

test('visitors can switch even when access to localStorage throws', async ({ page }) => {
  await page.addInitScript(() => {
    Object.defineProperty(window, 'localStorage', { get() { throw new Error('Storage unavailable'); } });
  });
  await page.goto('/');
  await expect(languageControl(page)).toHaveAccessibleName('Language English');
  await chooseLanguage(page, 'Português (Brasil)');
  await expect(page.locator('html')).toHaveAttribute('lang', 'pt-BR');
});

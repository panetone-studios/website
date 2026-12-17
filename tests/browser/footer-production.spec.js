import { expect, test } from '@playwright/test';
import { openNavigation } from './helpers/navigation.js';

async function selectPortuguese(page) {
  await openNavigation(page);
  await page.getByRole('combobox', { name: 'Language English' }).click();
  await page.getByRole('option', { name: 'Português (Brasil)', exact: true }).click();

  const closeMenu = page.getByRole('button', { name: 'Fechar menu', exact: true });

  if (await closeMenu.isVisible()) {
    await closeMenu.click();
  }
}

async function boundsOf(locator) {
  const bounds = await locator.boundingBox();
  expect(bounds, 'Expected a rendered element with measurable bounds').not.toBeNull();
  return bounds;
}

test('footer uses paper, token-sized type, and an accessible cyan link reveal', async ({ page }) => {
  await page.setViewportSize({ width: 1440, height: 900 });
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await page.goto('/');

  const footer = page.getByRole('contentinfo');
  const heading = footer.locator('.footer-game-controls h2');
  const link = footer.getByRole('link', { name: 'Our Manifesto', exact: true });
  const tokens = await footer.evaluate((node) => {
    const style = getComputedStyle(node);
    const color = (name) => {
      const swatch = document.createElement('span');
      swatch.style.color = style.getPropertyValue(name);
      node.append(swatch);
      const result = getComputedStyle(swatch).color;
      swatch.remove();
      return result;
    };

    return { paper: color('--paper'), cyan: color('--cyan'), magenta: color('--magenta') };
  });

  await expect(footer).toHaveCSS('background-color', tokens.paper);
  await expect(heading).toHaveCSS('font-size', '64px');
  await expect(heading.locator('.text-cyan')).toHaveText('bite');
  await expect(heading.locator('.text-cyan')).toHaveCSS('color', tokens.cyan);
  await expect(footer.locator('.footer-game-controls .lead')).toHaveCSS('font-size', '32px');
  await expect(footer.locator('.footer-heading').first()).toHaveCSS('font-size', '24px');
  await expect(footer.locator('.email-address')).toHaveCSS('color', tokens.magenta);
  await expect(footer.locator('.email-address')).toHaveCSS('font-size', '32px');
  await expect(footer.locator('.copyright-row')).toHaveCSS('font-size', '14px');
  await expect(link).toHaveAttribute('href', '/#manifesto');

  await link.hover();
  await expect(link).toHaveCSS('color', tokens.cyan);
  expect(await link.evaluate((node) => getComputedStyle(node, '::after').transform)).toBe('matrix(1, 0, 0, 1, 0, 0)');

  await page.mouse.move(0, 0);
  await link.focus();
  await expect(link).toHaveCSS('outline-style', 'solid');
  await expect(link).toHaveCSS('color', tokens.cyan);
});

for (const route of ['/', '/design']) {
  for (const width of [320, 390, 768, 1440]) {
    test(`production footer hierarchy fits ${route} at ${width}px in both locales`, async ({ page }) => {
      await page.setViewportSize({ width, height: 900 });
      await page.emulateMedia({ reducedMotion: 'reduce' });
      await page.goto(route);
      await page.evaluate(() => document.fonts.ready);

      const footer = page.getByRole('contentinfo');
      const columns = footer.locator('.footer-column');
      const separator = footer.locator('.footer-separator');
      const game = footer.locator('.footer-logo-game');
      const credit = footer.getByRole('link', { name: 'Made with ❤️ by Er9' });

      await expect(footer).toHaveCount(1);
      await expect(columns).toHaveCount(3);
      await expect(footer.locator('.footer-projects li')).toHaveText(['HexaBit', 'ATHID', 'Zumbizim']);
      await expect(footer.getByRole('link', { name: 'HexaBit', exact: true })).toHaveAttribute('href', '/#hex');
      await expect(footer.getByRole('link', { name: 'ATHID', exact: true })).toHaveAttribute('href', '/#athid');
      await expect(footer.getByRole('link', { name: 'Zumbizim', exact: true })).toHaveAttribute('href', '/#zumbizim');
      await expect(footer.locator('a[href^="tel:"]')).toHaveCount(0);
      await expect(credit).toHaveAttribute('href', 'https://github.com/erneani');
      await expect(separator.locator('..')).toHaveAttribute('aria-hidden', 'true');
      await expect(separator.locator(':scope > div')).toHaveCount(3);

      for (const locale of ['en', 'pt']) {
        if (locale === 'pt') {
          await selectPortuguese(page);
        }

        const gameBounds = await boundsOf(game);
        const separatorBounds = await boundsOf(separator);
        const informationBounds = await boundsOf(footer.locator('.footer-details'));
        const informationContent = await footer.locator('.footer-details').evaluate((node) => {
          const style = getComputedStyle(node);
          return { left: parseFloat(style.paddingLeft), right: parseFloat(style.paddingRight) };
        });
        const copyrightBounds = await boundsOf(footer.locator('.copyright'));
        const columnBounds = await Promise.all((await columns.all()).map(boundsOf));
        const instagramLabel = locale === 'pt'
          ? 'Conheça a @panetonestudios no Instagram'
          : 'Check out @panetonestudios on Instagram';
        const instagram = footer.locator('#contact').getByRole('link', { name: instagramLabel, exact: true });
        const instagramBounds = await boundsOf(instagram);
        const contactBounds = columnBounds[2];

        await expect(instagram).toHaveCSS('font-size', '16px');
        await expect(instagram).toHaveCSS('font-family', /^inter,/i);
        expect(instagramBounds.y + instagramBounds.height).toBeCloseTo(contactBounds.y + contactBounds.height, 0);

        expect(separatorBounds.y).toBeCloseTo(gameBounds.y + gameBounds.height, 0);
        expect(separatorBounds.x).toBeCloseTo(informationBounds.x, 0);
        expect(separatorBounds.width).toBeCloseTo(informationBounds.width, 0);
        expect(separatorBounds.x).toBeGreaterThan(0);
        expect(informationBounds.y).toBeGreaterThanOrEqual(separatorBounds.y + separatorBounds.height);
        expect(copyrightBounds.y).toBeCloseTo(informationBounds.y + informationBounds.height, 0);

        if (width >= 1024) {
          expect(columnBounds[0].y).toBeCloseTo(columnBounds[1].y, 0);
          expect(columnBounds[1].y).toBeCloseTo(columnBounds[2].y, 0);
          expect(columnBounds[1].x).toBeGreaterThan(columnBounds[0].x + columnBounds[0].width);
          expect(columnBounds[0].x).toBeCloseTo(informationBounds.x + informationContent.left, 0);
          expect(contactBounds.x + contactBounds.width).toBeCloseTo(informationBounds.x + informationBounds.width - informationContent.right, 0);
          expect(instagramBounds.x + instagramBounds.width).toBeCloseTo(contactBounds.x + contactBounds.width, 0);
        } else {
          expect(columnBounds[1].y).toBeGreaterThan(columnBounds[0].y + columnBounds[0].height);
          expect(contactBounds.y).toBeGreaterThan(columnBounds[1].y + columnBounds[1].height);
          expect(instagramBounds.x).toBeCloseTo(contactBounds.x, 0);
        }

        const panetone = footer.locator('.footer-logo-piece').first();
        const pieceBounds = await boundsOf(panetone);
        const previousSize = Math.max(44, Math.min(128, width * 0.09) * 0.8);
        expect(pieceBounds.width).toBeGreaterThan(previousSize);
        expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBe(width);
        await expect(footer.locator('.footer-heading').first()).toHaveCSS('text-transform', 'none');
        await expect(footer.locator('.copyright-row')).toHaveCSS('padding-top', '24px');
        await expect(footer.locator('.copyright-row')).toHaveCSS('padding-bottom', '32px');
        await expect(separator.locator(':scope > div').first()).toHaveCSS('height', '5px');
      }

      await expect(footer.getByRole('heading', { name: 'dê uma mordida!' })).toBeVisible();
      await expect(footer.getByText('É de graça', { exact: true })).toBeVisible();
      await expect(footer.getByRole('heading', { name: 'Projetos' })).toBeVisible();
      await expect(footer.getByRole('link', { name: 'Feito com ❤️ por Er9' })).toHaveAttribute('href', 'https://github.com/erneani');
      await expect(footer.getByText('© 2026 Panetone Studios', { exact: true })).toHaveCount(1);

      const originalHeight = await game.evaluate((node) => node.offsetHeight);
      await expect(game.locator('.footer-logo-piece')).toHaveCount(5);

      for (let pieceNumber = 0; pieceNumber < 5; pieceNumber++) {
        const piece = game.locator('.footer-logo-piece').first();

        for (let bite = 0; bite < 4; bite++) {
          await piece.press('Enter');
        }
      }

      await expect(game.locator('.footer-logo-piece')).toHaveCount(0);
      expect(await game.evaluate((node) => node.offsetHeight)).toBe(originalHeight);
    });
  }
}

for (const result of ['success', 'denied', 'unsupported']) {
  test(`email copying handles ${result} without navigation or false success`, async ({ page }) => {
    await page.addInitScript((outcome) => {
      window.copiedAddresses = [];
      Object.defineProperty(navigator, 'clipboard', {
        configurable: true,
        value: outcome === 'unsupported' ? undefined : {
          async writeText(value) {
            window.copiedAddresses.push(value);

            if (outcome === 'denied') {
              throw new DOMException('Denied', 'NotAllowedError');
            }
          },
        },
      });
    }, result);
    await page.goto('/#contact');

    const button = page.locator('.footer-copy-button');
    const status = page.locator('.footer-copy-status');
    const address = await page.locator('.email-address').innerText();
    const originalURL = page.url();

    expect(await page.evaluate(() => window.copiedAddresses)).toEqual([]);
    await expect(button).toHaveAccessibleName('Copy email address');
    await button.focus();
    await page.keyboard.press('Enter');
    await expect(button).toBeFocused();
    await expect(button).toHaveCSS('outline-style', 'solid');
    await expect(status).toHaveAttribute('role', 'status');

    if (result === 'success') {
      await expect(status).toHaveText('Email address copied.');
      expect(await page.evaluate(() => window.copiedAddresses)).toEqual([address]);
    } else {
      await expect(status).toHaveText("Couldn't copy. Select the email address and copy it manually.");
      await expect(status).not.toContainText('Email address copied.');
    }

    expect(page.url()).toBe(originalURL);
    await expect(page.locator('.email-address')).toHaveCSS('user-select', 'text');
    await expect(page.locator('.email-address')).toHaveAttribute('href', /^mailto:/);

    await selectPortuguese(page);
    await expect(button).toHaveAccessibleName('Copiar endereço de e-mail');
    await expect(status).toHaveText(result === 'success'
      ? 'Endereço de e-mail copiado.'
      : 'Não foi possível copiar. Selecione o endereço de e-mail e copie manualmente.');
  });
}

test('copy success is not announced until the clipboard promise resolves', async ({ page }) => {
  await page.addInitScript(() => {
    Object.defineProperty(navigator, 'clipboard', {
      configurable: true,
      value: { writeText: () => new Promise((resolve) => { window.finishCopy = resolve; }) },
    });
  });
  await page.goto('/#contact');

  const button = page.getByRole('button', { name: 'Copy email address' });
  const status = page.locator('.footer-copy-status');

  await button.click();
  await expect(button).toHaveAttribute('aria-busy', 'true');
  await expect(status).toHaveText('');
  await page.evaluate(() => window.finishCopy());
  await expect(status).toHaveText('Email address copied.');
  await expect(button).toHaveAttribute('aria-busy', 'false');
});

test('footer back-to-top stays on the current route and About us focuses its section', async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'reduce' });

  for (const route of ['/', '/design']) {
    await page.goto(route);
    await page.getByRole('navigation', { name: 'Site', exact: true }).getByRole('link', { name: 'Back to the top' }).click();

    await expect(page).toHaveURL((url) => url.pathname === route && url.hash === '');
    await expect.poll(() => page.evaluate(() => window.scrollY)).toBe(0);

    await page.getByRole('navigation', { name: 'Site', exact: true }).getByRole('link', { name: 'About us' }).click();
    await expect(page).toHaveURL((url) => url.pathname === '/' && url.hash === '#about');
    await expect(page.locator('#about')).toBeFocused();
    const contact = await boundsOf(page.locator('#about'));
    const header = await boundsOf(page.getByRole('banner'));
    expect(contact.y).toBeGreaterThanOrEqual(header.y + header.height);
  }
});

test('closing credit stacks at phone widths and aligns right on desktop', async ({ page }) => {
  await page.goto('/');

  for (const width of [320, 1440]) {
    await page.setViewportSize({ width, height: 900 });
    const row = page.locator('.copyright-row');
    const copyright = await boundsOf(row.locator('p'));
    const credit = row.getByRole('link');
    const creditBounds = await boundsOf(credit);

    if (width === 320) {
      expect(creditBounds.y).toBeGreaterThanOrEqual(copyright.y + copyright.height);
      expect(creditBounds.x).toBeCloseTo(copyright.x, 0);
    } else {
      expect(creditBounds.y).toBeCloseTo(copyright.y, 0);
      expect(creditBounds.x).toBeGreaterThan(copyright.x + copyright.width);
    }

    await credit.focus();
    await expect(credit).toHaveCSS('outline-style', 'solid');
  }
});

test('text zoom keeps footer controls and game pieces reachable on both routes', async ({ page }) => {
  await page.setViewportSize({ width: 320, height: 800 });
  await page.emulateMedia({ reducedMotion: 'reduce' });

  for (const route of ['/', '/design']) {
    await page.goto(route);
    await page.evaluate(() => { document.documentElement.style.fontSize = '200%'; });

    for (const locale of ['en', 'pt']) {
      if (locale === 'pt') {
        await selectPortuguese(page);
      }

      const stage = await boundsOf(page.locator('.footer-logo-stage'));
      const pieces = await page.locator('.footer-logo-piece').all();
      expect(pieces).toHaveLength(5);

      for (const piece of pieces) {
        const pieceBounds = await boundsOf(piece);
        expect(pieceBounds.x).toBeGreaterThanOrEqual(stage.x);
        expect(pieceBounds.x + pieceBounds.width).toBeLessThanOrEqual(stage.x + stage.width);
      }

      const copy = page.locator('.footer-copy-button');
      await copy.focus();
      await page.keyboard.press('Tab');
      await page.keyboard.press('Shift+Tab');
      await expect(copy).toBeFocused();
      await expect(copy).toBeInViewport();
      await expect(copy).toHaveCSS('outline-style', 'solid');
      expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBe(320);
    }

    await page.evaluate(() => localStorage.removeItem('panetone-locale'));
  }
});

test.describe('rotating phone game', () => {
  test.use({ hasTouch: true, viewport: { width: 390, height: 844 } });

  test('released pieces remain contained and keep bites after rotation', async ({ page }) => {
    await page.goto('/');
    const first = page.locator('.footer-logo-piece').first();
    await first.press('Enter');
    await page.locator('.footer-logo-game').evaluate((game) => {
      window.scrollBy(0, game.getBoundingClientRect().bottom - document.documentElement.clientHeight + 4);
    });
    await expect(first).toHaveAttribute('style', /--piece-angle/);
    await expect(first).toHaveAccessibleName('Panetone logo 1, 3 bites left');

    await page.setViewportSize({ width: 932, height: 430 });
    await page.locator('.footer-logo-game').evaluate((game) => {
      window.scrollBy(0, game.getBoundingClientRect().bottom - document.documentElement.clientHeight + 4);
    });

    await expect.poll(() => page.locator('.footer-logo-stage').evaluate((stage) => {
      const bounds = stage.getBoundingClientRect();
      const pieces = [...stage.querySelectorAll('button')];

      return pieces.length === 5 && pieces.every((piece) => {
        const box = piece.getBoundingClientRect();
        return box.left >= bounds.left && box.right <= bounds.right
          && box.top >= bounds.top && box.bottom <= bounds.bottom;
      });
    })).toBe(true);
    await expect(first).toHaveAccessibleName('Panetone logo 1, 3 bites left');
    await first.press('Enter');
    await expect(first).toHaveAccessibleName('Panetone logo 1, 2 bites left');
  });
});

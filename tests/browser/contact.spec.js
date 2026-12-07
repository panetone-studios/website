import { expect, test } from '@playwright/test';

for (const route of ['/', '/design']) {
  test(`header copies the same address the footer links to on ${route}`, async ({ page, context }) => {
    await context.grantPermissions(['clipboard-read', 'clipboard-write']);
    const address = process.env.VITE_STUDIO_EMAIL?.trim() || 'panetonestudios@gmail.com';
    const destination = `mailto:${encodeURIComponent(address).replace('%40', '@')}`;
    await page.goto(route);
    const header = page.getByRole('banner');
    const copy = header.getByRole('button', { name: `Copy email address: ${address}` });
    await expect(copy).toBeInViewport({ ratio: 1 });
    await expect(copy).toHaveText(address);
    await expect(copy).toHaveCSS('background-color', 'rgba(0, 0, 0, 0)');
    await expect(copy).toHaveCSS('box-shadow', 'none');
    await page.evaluate(() => navigator.clipboard.writeText(''));
    if (route === '/') {
      await copy.click();
    } else {
      await copy.focus();
      await page.keyboard.press('Enter');
    }
    await expect(header.getByRole('status')).toHaveText('Email address copied.');
    expect(await page.evaluate(() => navigator.clipboard.readText())).toBe(address);
    await expect(page).toHaveURL((url) => url.pathname === route && url.hash === '');
    expect(await page.evaluate(() => window.scrollY)).toBe(0);

    await page.goto(`${route}#contact`);
    const contact = page.getByRole('contentinfo').getByRole('region', { name: 'Contact' });
    await expect(contact).toBeFocused();
    await expect(contact).toBeInViewport();
    const email = contact.getByRole('link', { name: address, exact: true });
    await expect(email).toHaveAttribute('href', destination);
    await expect(email).toHaveCSS('user-select', 'text');
    const instagram = process.env.VITE_STUDIO_INSTAGRAM?.trim();
    const social = contact.getByRole('link', { name: 'Instagram' });
    if (instagram) await expect(social).toHaveAttribute('href', instagram);
    else await expect(social).toHaveCount(0);
    await expect(page.locator('main form')).toHaveCount(0);
  });
}

test('copy failure explains where to find the address in the active language', async ({ page }) => {
  await page.addInitScript(() => {
    localStorage.setItem('panetone-locale', 'pt-BR');
    Object.defineProperty(navigator.clipboard, 'writeText', {
      value: async () => { throw new Error('Clipboard denied'); },
    });
  });
  await page.goto('/');
  const header = page.getByRole('banner');
  await header.getByRole('button', { name: /^Copiar endereço de e-mail:/ }).click();
  await expect(header.getByRole('status')).toHaveText('Não foi possível copiar. O endereço também está no rodapé.');
});

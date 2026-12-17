import { expect, test } from '@playwright/test';

for (const route of ['/', '/design']) {
  test(`header contact CTA opens the footer on ${route}`, async ({ page }) => {
    await page.goto(route);
    const link = page.getByRole('navigation', { name: 'Primary' }).getByRole('link', { name: 'Contact' });
    await link.focus();
    await page.keyboard.press('Enter');
    await expect(page).toHaveURL((url) => url.pathname === route && url.hash === '#contact');
    const contact = page.getByRole('contentinfo').getByRole('region', { name: 'Contact' });
    await expect(contact).toBeFocused();
    await expect(contact).toBeInViewport();
    const address = process.env.VITE_STUDIO_EMAIL?.trim() || 'panetonestudios@gmail.com';
    const email = contact.getByRole('link', { name: address, exact: true });
    await expect(email).toHaveAttribute('href', `mailto:${encodeURIComponent(address).replace('%40', '@')}`);
    await expect(email).toHaveCSS('user-select', 'text');

    const instagram = process.env.VITE_STUDIO_INSTAGRAM?.trim() || 'https://www.instagram.com/panetonestudios/';
    const instagramLink = contact.getByRole('link', { name: 'Check out @panetonestudios on Instagram', exact: true });
    await expect(instagramLink).toHaveAttribute('href', instagram);

    await expect(page.locator('main form')).toHaveCount(0);
  });
}

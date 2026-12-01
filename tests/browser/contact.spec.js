import { chromium, expect, test } from '@playwright/test';
import { mkdir, mkdtemp, rm, writeFile } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import { join } from 'node:path';

const expectedAddress = process.env.VITE_STUDIO_EMAIL?.trim() || 'panetonestudios@gmail.com';

test('configured contact opens an email draft without sending it', async ({ baseURL }) => {
  const profile = await mkdtemp(join(tmpdir(), 'panetone-email-'));
  let browser;
  try {
    await mkdir(join(profile, 'Default'));
    await writeFile(join(profile, 'Default/Preferences'), JSON.stringify({ custom_handlers: {
      registered_protocol_handlers: [{ protocol: 'mailto', url: `${baseURL}/test-email-app?draft=%s`, default: true, is_confirmed: true }],
    } }));
    browser = await chromium.launchPersistentContext(profile, { channel: 'chromium' });
    const page = browser.pages()[0];
    await page.route('**/test-email-app?*', (route) => route.fulfill({ body: 'Test email app: draft only' }));
    await page.goto(baseURL);
    const contact = page.locator('#contact');
    const emailLink = contact.getByRole('link', { name: expectedAddress, exact: true });
    await expect(emailLink).toHaveAttribute('href', `mailto:${expectedAddress}`);
    await expect(emailLink).toHaveCSS('user-select', 'text');
    await contact.getByRole('textbox', { name: 'Subject' }).fill('Hex & art?');
    await contact.getByRole('textbox', { name: 'Message' }).fill('Hello!\nSecond line.');
    await contact.getByRole('button', { name: 'Open email app' }).click();
    await expect(page).toHaveURL(/test-email-app\?draft=/, { timeout: 5000 });
    const draft = new URL(new URL(page.url()).searchParams.get('draft'));
    expect(draft.pathname).toBe(expectedAddress);
    expect(draft.searchParams.get('subject')).toBe('Hex & art?');
    expect(draft.searchParams.get('body')).toBe('Hello!\r\nSecond line.');
  } finally {
    await browser?.close();
    await rm(profile, { recursive: true, force: true });
  }
});

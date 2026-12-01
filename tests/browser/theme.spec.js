import { expect, test } from '@playwright/test';

function luminance(hex) {
  const rgb = hex.match(/[\da-f]{2}/gi).map((value) => {
    const channel = Number.parseInt(value, 16) / 255;
    return channel <= .04045 ? channel / 12.92 : ((channel + .055) / 1.055) ** 2.4;
  });
  return .2126 * rgb[0] + .7152 * rgb[1] + .0722 * rgb[2];
}

test('shared surface pairs meet AA and have visible focus outlines', async ({ page }) => {
  await page.goto('/');
  const tokens = await page.evaluate(() => {
    const theme = getComputedStyle(document.documentElement);
    return Object.fromEntries(['ink', 'paper', 'cyan', 'magenta', 'yellow'].map((name) => [name, theme.getPropertyValue(`--${name}`).trim()]));
  });
  for (const surface of ['paper', 'cyan', 'magenta', 'yellow']) {
    expect((luminance(tokens[surface]) + .05) / (luminance(tokens.ink) + .05)).toBeGreaterThanOrEqual(4.5);
  }
  await page.evaluate(() => {
    document.getElementById('root').hidden = true;
    for (const surface of ['paper', 'ink', 'cyan', 'magenta', 'yellow']) {
      const wrapper = document.createElement('div');
      wrapper.className = `surface surface-${surface}`;
      const button = document.createElement('button');
      button.style.color = 'inherit';
      button.textContent = surface;
      wrapper.append(button);
      document.body.append(wrapper);
    }
  });
  for (const name of ['paper', 'ink', 'cyan', 'magenta', 'yellow']) {
    const button = page.getByRole('button', { name, exact: true });
    await page.keyboard.press('Tab');
    await expect(button).toBeFocused();
    await expect(button).toHaveCSS('outline-style', 'solid');
    await expect(button).toHaveCSS('outline-width', '3px');
    const rgb = tokens[name === 'ink' ? 'paper' : 'ink'].slice(1).match(/../g).map((x) => parseInt(x, 16));
    await expect(button).toHaveCSS('outline-color', `rgb(${rgb.join(', ')})`);
  }
});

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
    const textToken = name === 'ink' || name === 'cyan' ? 'paper' : 'ink';
    const rgb = tokens[textToken].slice(1).match(/../g).map((x) => parseInt(x, 16));
    await expect(button).toHaveCSS('outline-color', `rgb(${rgb.join(', ')})`);
  }
});

test('secondary ink meets AA on the paper game surface', async ({ page }) => {
  await page.goto('/');
  const tokens = await page.locator('.footer-logo-game').evaluate((node) => {
    const style = getComputedStyle(node);
    return {
      secondary: getComputedStyle(node.querySelector('.secondary-text')).color,
      paper: style.getPropertyValue('--paper').trim(),
    };
  });

  const [red, green, blue, alpha] = tokens.secondary.match(/[\d.]+/g).map(Number);
  const paperChannels = tokens.paper.match(/[\da-f]{2}/gi).map((channel) => parseInt(channel, 16));
  const compositeChannels = [red, green, blue].map((channel, index) => (
    Math.round(channel * alpha + paperChannels[index] * (1 - alpha)).toString(16).padStart(2, '0')
  ));
  const secondaryColor = `#${compositeChannels.join('')}`;
  const contrast = (luminance(tokens.paper) + 0.05) / (luminance(secondaryColor) + 0.05);
  expect(contrast).toBeGreaterThanOrEqual(4.5);
  await expect(page.locator('.footer-game-controls .secondary-text')).toHaveText('It’s free');
});

test('the scrolled header has an AA deep-cyan pair without changing the shared cyan accent', async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await page.goto('/');
  await page.evaluate(() => window.scrollTo(0, 100));

  const header = page.getByRole('banner');
  await expect(header).toHaveAttribute('data-scrolled', 'true');

  const tokens = await header.evaluate((node) => {
    const style = getComputedStyle(node);

    return {
      background: style.getPropertyValue('--header-background-scrolled').trim(),
      paper: style.getPropertyValue('--paper').trim(),
      cyan: getComputedStyle(document.documentElement).getPropertyValue('--cyan').trim(),
    };
  });
  const contrast = (luminance(tokens.paper) + 0.05) / (luminance(tokens.background) + 0.05);

  expect(contrast).toBeGreaterThanOrEqual(4.5);
  expect(tokens.cyan).toBe('#1f99cb');
  await expect(header.locator('.header-surface')).toHaveCSS('background-color', 'rgb(8, 119, 157)');
});

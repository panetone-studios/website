import { expect, test } from '@playwright/test';

const pieces = (page) => page.locator('.footer-logo-piece');

function piece(page, number) {
  return page.getByRole('button', { name: new RegExp(`^Panetone logo ${number}(?:,|$)`) });
}

test('each footer logo is bitten independently and disappears on the fourth bite', async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await page.goto('/');
  const footer = page.getByRole('contentinfo');
  const first = piece(page, 1);
  await first.scrollIntoViewIfNeeded();
  const original = await footer.boundingBox();

  await expect(pieces(page)).toHaveCount(5);
  await expect(first.locator('img')).toHaveAttribute('src', /PANETONELOGO_completa_1/);
  for (const asset of ['vetor', 'mordida_3', 'mordida_4']) {
    await first.click();
    await expect(first.locator('img')).toHaveAttribute('src', new RegExp(`PANETONELOGO_${asset}`));
    await expect(piece(page, 2).locator('img')).toHaveAttribute('src', /PANETONELOGO_completa_1/);
  }

  await first.click();
  await expect(first).toHaveCount(0);
  await expect(pieces(page)).toHaveCount(4);
  expect(await footer.boundingBox()).toEqual(original);
});

test('cyan, magenta, and yellow color the whole artwork and persist through bites', async ({ page }) => {
  await page.addInitScript(() => { Math.random = () => Number(sessionStorage.getItem('shuffle') ?? '0'); });
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await page.goto('/');
  const colorOrder = () => pieces(page).evaluateAll((buttons) => buttons.map((button) => button.dataset.color));
  const first = await colorOrder();
  expect([...first].sort()).toEqual(['cyan', 'cyan', 'magenta', 'magenta', 'yellow']);

  await page.evaluate(() => sessionStorage.setItem('shuffle', '0.99'));
  await page.reload();
  expect(await colorOrder()).not.toEqual(first);
  const cyan = page.locator('.footer-logo-piece[data-color="cyan"]').first();
  const tint = cyan.locator('.footer-logo-art');
  const cyanColor = await cyan.evaluate((node) => {
    const swatch = document.createElement('span');
    swatch.style.color = getComputedStyle(node).getPropertyValue('--cyan');
    document.body.append(swatch);
    const color = getComputedStyle(swatch).color;
    swatch.remove();
    return color;
  });
  await expect(tint).toHaveCSS('background-color', cyanColor);
  await expect(tint).toHaveCSS('mask-mode', 'luminance');
  const whole = await tint.getAttribute('style');
  for (let bite = 0; bite < 3; bite++) {
    await cyan.click();
    await expect(cyan).toHaveAttribute('data-color', 'cyan');
    await expect(tint).toHaveCSS('background-color', cyanColor);
    await expect(tint).toHaveAttribute('style', /data:image\/svg\+xml/);
  }
  expect(await tint.getAttribute('style')).not.toEqual(whole);
  await expect(page.locator('.site-header .footer-logo-tint')).toHaveCount(0);
  await expect(page.locator('.site-header .studio-logo')).toBeVisible();
});

test('keyboard bites hand focus to the next logo and then the empty game', async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await page.goto('/');
  const game = page.getByRole('region', { name: 'Bite the Panetone logos' });
  await expect(game.getByRole('heading', { name: 'take a bite!' })).toBeVisible();
  await piece(page, 1).focus();
  await expect(piece(page, 1)).toHaveCSS('outline-style', 'solid');

  for (const number of [1, 2, 3, 4, 5]) {
    const current = piece(page, number);
    await expect(current).toBeFocused();
    await page.keyboard.press('Space');
    await expect(current).toHaveAccessibleName(`Panetone logo ${number}, 3 bites left`);
    for (let bite = 1; bite < 4; bite++) {
      await page.keyboard.press('Enter');
    }
    await expect(current).toHaveCount(0);
  }
  await expect(game).toBeFocused();
});

const pileY = (logo) => logo.evaluate((node) => Number.parseFloat(node.style.getPropertyValue('--piece-y')));

test('the logos settle into a reachable pile and fall again when support is bitten away', async ({ page }) => {
  await page.goto('/');
  await showGameBottom(page, 4);
  const bottom = piece(page, 3);
  await expect.poll(() => pileY(bottom)).toBeGreaterThan(82);
  const middle = piece(page, 2);
  const beforeRemoval = await pileY(middle);
  for (let bite = 0; bite < 4; bite++) {
    await bottom.click();
  }
  await expect(bottom).toHaveCount(0);
  await expect.poll(() => pileY(middle)).toBeGreaterThan(beforeRemoval + 15);
  for (const number of [1, 2]) {
    await piece(page, number).click();
    await expect(piece(page, number).locator('img')).toHaveAttribute('src', /PANETONELOGO_vetor/);
  }
});

for (const width of [320, 1280]) {
  test(`released logos rebound and tumble at ${width}px`, async ({ page }) => {
    await page.setViewportSize({ width, height: 800 });
    await page.goto('/');
    const motion = await page.evaluate(async () => {
      const [top, , bottom] = document.querySelectorAll('.footer-logo-piece');
      const scale = bottom.parentElement.clientHeight / 100;
      const game = document.querySelector('.footer-logo-game');
      window.scrollBy(0, game.getBoundingClientRect().bottom - document.documentElement.clientHeight + 4);
      let deepest = 0;
      let rebound = 0;
      let tumble = 0;
      for (let frame = 0; frame < 100; frame++) {
        await new Promise(requestAnimationFrame);
        const y = Number.parseFloat(bottom.style.getPropertyValue('--piece-y'));
        const angle = Number.parseFloat(top.style.getPropertyValue('--piece-angle'));
        if (!Number.isFinite(y) || !Number.isFinite(angle)) {
          continue;
        }
        deepest = Math.max(deepest, y);
        rebound = Math.max(rebound, (deepest - y) * scale);
        tumble = Math.max(tumble, Math.abs(angle));
        if (rebound > 3.5 && tumble > 0.4 && y > 83) {
          break;
        }
      }
      return { rebound, tumble };
    });
    expect(motion.rebound).toBeGreaterThan(3.5);
    expect(motion.tumble).toBeGreaterThan(0.4);
    await expect.poll(() => pileY(piece(page, 3))).toBeGreaterThan(83);
  });
}

function showGameBottom(page, offset = 0) {
  return page.locator('.footer-logo-game').evaluate((game, gap) => {
    window.scrollBy(0, game.getBoundingClientRect().bottom - document.documentElement.clientHeight + gap);
  }, offset);
}

test('a fitting game releases before footer information and does not replay on scroll or resize', async ({ page }) => {
  await page.setViewportSize({ width: 1280, height: 1200 });
  await page.goto('/');
  const bottom = piece(page, 3);
  const game = page.locator('.footer-logo-game');
  await showGameBottom(page, -32);
  await expect(game).toBeInViewport();
  expect(await game.evaluate((node) => node.getBoundingClientRect().bottom)).toBeGreaterThan(1200);
  await expect(bottom).not.toHaveAttribute('style', /--piece-angle/);

  await showGameBottom(page, 4);
  await expect(page.locator('.copyright')).not.toBeInViewport();
  await expect.poll(() => pileY(bottom)).toBeGreaterThan(82);
  await page.evaluate(() => window.scrollTo(0, 0));
  await page.setViewportSize({ width: 320, height: 640 });
  await showGameBottom(page, 4);
  await expect.poll(() => pileY(bottom)).toBeGreaterThan(82);
  for (const logo of await pieces(page).all()) {
    const bounds = await logo.boundingBox();
    const stage = await page.locator('.footer-logo-stage').boundingBox();
    expect(bounds.x).toBeGreaterThanOrEqual(stage.x);
    expect(bounds.x + bounds.width).toBeLessThanOrEqual(stage.x + stage.width);
  }
});

test('an oversized game releases when its bottom enters a short viewport', async ({ page }) => {
  await page.setViewportSize({ width: 320, height: 360 });
  await page.goto('/');
  const game = page.locator('.footer-logo-game');
  await showGameBottom(page, -32);
  await expect(game).toBeInViewport();
  await expect(piece(page, 3)).not.toHaveAttribute('style', /--piece-angle/);
  await showGameBottom(page, 4);
  expect(await game.evaluate((node) => node.getBoundingClientRect().top)).toBeLessThan(0);
  await expect.poll(() => pileY(piece(page, 3))).toBeGreaterThan(82);
});

async function waitForPileToSettle(page) {
  await page.locator('.footer-logo-stage').evaluate(async (stage) => {
    let stillFrames = 0;
    let previous;
    // The larger play area has a longer drop than the former compact footer.
    const maximumFrames = 900;

    for (let frame = 0; frame < maximumFrames; frame++) {
      await new Promise(requestAnimationFrame);
      const current = [...stage.querySelectorAll('button')].map((button) => button.style.cssText).join(';');
      stillFrames = current === previous ? stillFrames + 1 : 0;
      if (stillFrames >= 12 && current.includes('--piece-angle')) {
        return;
      }
      previous = current;
    }
    throw new Error('Logo pile did not settle');
  });
}

const pose = (logo) => logo.evaluate((node) => ['--piece-x', '--piece-y', '--piece-angle']
  .map((property) => Number.parseFloat(node.style.getPropertyValue(property))));

async function sweepAcross(page, logo, pointerType = 'mouse') {
  const stage = page.locator('.footer-logo-stage');
  const bounds = await stage.boundingBox();
  const target = await logo.boundingBox();
  const from = { x: Math.min(bounds.x + bounds.width - 1, target.x + target.width + 8), y: target.y + target.height * 0.35 };
  const to = { x: target.x + target.width * 0.45, y: from.y };
  if (pointerType === 'mouse') {
    await page.mouse.move(from.x, bounds.y + 1);
    await page.mouse.move(from.x, from.y);
    await page.mouse.move(to.x, to.y, { steps: 4 });
  } else {
    for (const point of [from, to]) {
      await stage.dispatchEvent('pointermove', { pointerType, clientX: point.x, clientY: point.y });
    }
  }
}

test('a mouse sweep sends a settled logo beyond the launch area without taking a bite', async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await page.goto('/');
  const playArea = page.locator('.footer-play-area');
  const arena = await page.locator('.footer-logo-stage').boundingBox();
  expect(arena.width).toBe((await playArea.boundingBox()).width);
  for (const number of [5, 4, 3, 2]) {
    const extra = piece(page, number);
    for (let bite = 0; bite < 4; bite++) {
      await extra.press('Enter');
    }
  }
  await showGameBottom(page, 8);
  await page.emulateMedia({ reducedMotion: 'no-preference' });
  await waitForPileToSettle(page);
  const logo = piece(page, 1);
  const [x, , angle] = await pose(logo);
  const launchEdge = (await page.locator('.footer-logo-launch').boundingBox()).x;
  await sweepAcross(page, logo);
  await expect.poll(async () => (await pose(logo))[0]).toBeLessThan(x - 4);
  await expect.poll(async () => (await logo.boundingBox()).x).toBeLessThan(launchEdge - 30);
  await expect.poll(async () => Math.abs((await pose(logo))[2] - angle)).toBeGreaterThan(0.1);
  await expect(logo).toHaveAccessibleName('Panetone logo 1, 4 bites left');

  // Waiting while the pointer is parked must still let the pile settle.
  await waitForPileToSettle(page);
  await logo.click();
  await expect(logo).toHaveAccessibleName('Panetone logo 1, 3 bites left');
});

test('moving artwork cannot cover footer navigation or selectable contact text', async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await page.goto('/');
  await showGameBottom(page, 8);
  const footer = page.getByRole('contentinfo');
  await expect(footer.locator('.footer-details')).toHaveCSS('background-color', 'rgba(0, 0, 0, 0)');
  const design = footer.getByRole('link', { name: 'Design system' });
  const email = footer.locator('a[href^="mailto:"]');
  const placeLogoBehind = async (link) => {
    const hit = await link.evaluate((element) => {
      const stage = document.querySelector('.footer-logo-stage');
      const logo = stage.querySelector('.footer-logo-piece');
      const bounds = stage.getBoundingClientRect();
      const rect = element.getBoundingClientRect();
      const x = rect.left + rect.width / 2;
      const y = rect.top + rect.height / 2;
      logo.style.setProperty('--piece-x', `${(x - bounds.left) / bounds.width * 100}%`);
      logo.style.setProperty('--piece-y', `${(y - bounds.top) / bounds.height * 100}%`);
      return element.contains(document.elementFromPoint(x, y));
    });
    expect(hit).toBe(true);
  };
  await email.scrollIntoViewIfNeeded();
  await placeLogoBehind(email);
  await expect(email).toHaveCSS('user-select', 'text');
  await design.scrollIntoViewIfNeeded();
  await placeLogoBehind(design);
  await design.click();
  await expect(page).toHaveURL(/\/design$/);
});

test('touch movement does not push a released pile', async ({ page }) => {
  await page.goto('/');
  await showGameBottom(page, 8);
  await waitForPileToSettle(page);
  const logo = piece(page, 1);
  const before = await pose(logo);
  await sweepAcross(page, logo, 'touch');
  await waitForPileToSettle(page);
  expect(await pose(logo)).toEqual(before);
});

test('reduced motion prevents gravity and preserves bites when enabled mid-game', async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await page.goto('/design');
  await expect(page.getByText(/The footer logo game releases its stack/)).toBeVisible();
  await showGameBottom(page, 8);
  const bottom = piece(page, 3);
  await sweepAcross(page, bottom);
  await expect(bottom).not.toHaveAttribute('style', /--piece-angle/);
  await bottom.click();
  await expect(bottom).toHaveAccessibleName('Panetone logo 3, 3 bites left');

  await page.emulateMedia({ reducedMotion: 'no-preference' });
  await expect.poll(() => pileY(bottom)).toBeGreaterThan(82);
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await expect(bottom).not.toHaveAttribute('style', /--piece-angle/);
  await bottom.click();
  await expect(bottom).toHaveAccessibleName('Panetone logo 3, 2 bites left');
  await expect(bottom.locator('img')).toHaveAttribute('src', /PANETONELOGO_mordida_3/);
});

test('the sound toggle sits in the game corner and switches speaker icons', async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await page.goto('/');
  const sound = page.getByRole('button', { name: 'Bite sound' });
  for (const width of [1440, 320]) {
    await page.setViewportSize({ width, height: 800 });
    await showGameBottom(page, 8);
    const corner = await sound.evaluate((button) => {
      const game = button.closest('.footer-logo-game').getBoundingClientRect();
      const bounds = button.getBoundingClientRect();
      const style = getComputedStyle(button);
      return {
        right: game.right - bounds.right - Number.parseFloat(style.insetInlineEnd),
        bottom: game.bottom - bounds.bottom - Number.parseFloat(style.insetBlockEnd),
      };
    });
    expect(corner.right).toBeCloseTo(0, 1);
    expect(corner.bottom).toBeCloseTo(0, 1);
  }
  await expect(sound).toHaveText('');
  await expect(sound.locator('svg.lucide-volume-2')).toBeVisible();
  await sound.press('Space');
  await expect(sound).toHaveAttribute('aria-pressed', 'false');
  await expect(sound.locator('svg.lucide-volume-x')).toBeVisible();
});

test('only enabled bites play one crunch; muting does not disable bites', async ({ page }) => {
  await page.addInitScript(() => {
    window.crunches = 0;
    const start = AudioBufferSourceNode.prototype.start;
    AudioBufferSourceNode.prototype.start = function (...args) {
      window.crunches++;
      return start.apply(this, args);
    };
  });
  await page.goto('/');
  await showGameBottom(page, 8);
  await waitForPileToSettle(page);
  const logo = piece(page, 1);
  await sweepAcross(page, logo);
  await waitForPileToSettle(page);
  const count = () => page.evaluate(() => window.crunches);
  expect(await count()).toBe(0);
  await page.emulateMedia({ reducedMotion: 'reduce' });
  const sound = page.getByRole('button', { name: 'Bite sound' });

  await expect(sound).toHaveAttribute('aria-pressed', 'true');
  await logo.click();
  await expect.poll(count).toBe(1);
  await sound.click();
  await expect(sound).toHaveAttribute('aria-pressed', 'false');
  await logo.press('Space');
  await expect(logo).toHaveAccessibleName('Panetone logo 1, 2 bites left');
  expect(await count()).toBe(1);
  await sound.click();
  await logo.press('Enter');
  await expect.poll(count).toBe(2);
  await expect(logo).toHaveAccessibleName('Panetone logo 1, 1 bite left');
});

test('bites still work without browser audio', async ({ page }) => {
  await page.addInitScript(() => {
    Object.defineProperty(window, 'AudioContext', { value: undefined });
    Object.defineProperty(window, 'webkitAudioContext', { value: undefined });
  });
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await page.goto('/');
  const logo = piece(page, 2);
  await logo.click();
  await expect(logo).toHaveAccessibleName('Panetone logo 2, 3 bites left');
});

test('the pile pauses offscreen and resumes when it comes back into view', async ({ page }) => {
  await page.goto('/');
  await showGameBottom(page, 8);
  await page.evaluate(async () => {
    const logo = document.querySelector('.footer-logo-piece:last-child');
    while (!logo.style.getPropertyValue('--piece-y')) {
      await new Promise(requestAnimationFrame);
    }
    window.scrollTo(0, 0);
  });
  const bottom = piece(page, 3);
  await expect(bottom).not.toBeInViewport();
  const paused = await bottom.evaluate(async (node) => {
    await new Promise(requestAnimationFrame);
    const before = node.style.getPropertyValue('--piece-y');
    for (let frame = 0; frame < 8; frame++) {
      await new Promise(requestAnimationFrame);
    }
    return [before, node.style.getPropertyValue('--piece-y')];
  });
  expect(paused[0]).toBe(paused[1]);
  expect(Number.parseFloat(paused[0])).toBeLessThan(82);
  await showGameBottom(page, 8);
  await expect.poll(() => pileY(bottom)).toBeGreaterThan(82);
});

test.describe('touch play', () => {
  test.use({ hasTouch: true, viewport: { width: 320, height: 640 }, reducedMotion: 'reduce' });

  test('the shared footer supports taps without changing its links or the header logo', async ({ page }) => {
    const footer = page.getByRole('contentinfo');
    for (const route of ['/', '/design']) {
      await page.goto(route);
      await expect(page.getByRole('link', { name: 'Panetone Studios home' }).locator('.studio-logo')).toBeVisible();
      await expect(footer.getByRole('link', { name: 'Back to the top', exact: true })).toHaveAttribute('href', route);
      await expect(footer.getByRole('link', { name: 'Design System' })).toHaveAttribute('href', '/design');
      await expect(footer.locator('a[href^="mailto:"]')).toBeVisible();
      const current = piece(page, 3);
      await current.tap();
      await expect(current.locator('img')).toHaveAttribute('src', /PANETONELOGO_vetor/);
      await expect(footer.getByRole('navigation', { name: 'Site', exact: true })).toBeVisible();
      expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBe(320);
    }
  });
});

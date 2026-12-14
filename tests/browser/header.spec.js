import { expect, test } from "@playwright/test";
import { openNavigation } from "./helpers/navigation.js";

async function boundsOf(locator) {
  const bounds = await locator.boundingBox();

  expect(bounds, "Expected a visible element with measurable bounds").not.toBeNull();

  return bounds;
}

for (const route of ["/", "/design"]) {
  for (const reducedMotion of ["reduce", "no-preference"]) {
    test(`header shrinks without scroll feedback on ${route} with ${reducedMotion}`, async ({ page }) => {
      await page.setViewportSize({ width: 1440, height: 900 });
      await page.emulateMedia({ reducedMotion });
      await page.goto(route);
      await page.evaluate(() => document.fonts.ready);

      const header = page.getByRole("banner");
      const logo = header.locator(".studio-logo");
      const surface = header.locator(".header-surface");
      const about = header.getByRole("link", { name: "About us", exact: true });
      const expandedHeight = (await boundsOf(header)).height;
      const documentOffset = await page.locator("main").evaluate((node) => node.getBoundingClientRect().top + scrollY);

      await expect(logo).toHaveCSS("height", "128px");
      await expect(surface).toHaveCSS("background-color", "rgba(0, 0, 0, 0)");
      await expect(about).toHaveCSS("color", "rgb(23, 22, 22)");

      await page.evaluate(() => window.scrollTo({ top: 1, behavior: "instant" }));
      await expect(header).toHaveAttribute("data-scrolled", "true");

      const transition = await logo.evaluate((node) => {
        const animation = node.getAnimations()[0];

        if (!animation) {
          return null;
        }

        animation.pause();
        animation.currentTime = animation.effect.getTiming().duration / 2;
        const height = node.getBoundingClientRect().height;
        animation.finish();

        return height;
      });

      if (reducedMotion === "no-preference") {
        expect(transition).not.toBeNull();
        expect(transition).toBeGreaterThan(50);
        expect(transition).toBeLessThan(128);
      } else {
        expect(transition).toBeNull();
      }

      await expect(logo).toHaveCSS("height", "50px");
      await expect(surface).toHaveCSS("background-color", "rgb(8, 119, 157)");
      await expect(about).toHaveCSS("color", "rgb(255, 249, 235)");
      await expect(header.locator(".language-selector")).toHaveCSS("color", "rgb(255, 249, 235)");
      await expect.poll(async () => (await boundsOf(header)).height).toBeLessThan(expandedHeight);
      expect(await page.evaluate(() => scrollY)).toBe(1);
      expect(await page.locator("main").evaluate((node) => node.getBoundingClientRect().top + scrollY)).toBe(documentOffset);

      await page.evaluate(() => window.scrollTo({ top: 0, behavior: "instant" }));
      await expect(header).toHaveAttribute("data-scrolled", "false");
      await expect(logo).toHaveCSS("height", "128px");
      await expect(surface).toHaveCSS("background-color", "rgba(0, 0, 0, 0)");
    });
  }
}

test("projects disclosure supports arrows, Escape, outside clicks, and repeated destinations", async ({ page }) => {
  await page.goto("/");
  const trigger = page.getByRole("button", { name: "Projects", exact: true });
  const options = page.locator(".projects-options");

  await trigger.focus();
  await page.keyboard.press("ArrowDown");
  await expect(options.getByRole("link")).toHaveText(["HexaBit", "ATHID", "Zumbizim"]);
  await expect(options.getByRole("link", { name: "HexaBit" })).toBeFocused();
  await page.keyboard.press("ArrowUp");
  await expect(options.getByRole("link", { name: "Zumbizim" })).toBeFocused();
  await page.keyboard.press("Escape");
  await expect(trigger).toBeFocused();
  await expect(options).toBeHidden();

  await trigger.click();
  await page.locator("h1").click();
  await expect(options).toBeHidden();

  for (let attempt = 0; attempt < 2; attempt += 1) {
    await trigger.click();
    await options.getByRole("link", { name: "ATHID" }).click();
    await expect(page).toHaveURL(/\/#athid$/);
    await expect(page.locator("#athid")).toBeFocused();
    await expect(options).toBeHidden();
  }
});

for (const width of [320, 768, 1199]) {
  test(`mobile disclosure works at ${width}px and closes after navigation`, async ({ page }) => {
    await page.setViewportSize({ width, height: 800 });
    await page.emulateMedia({ reducedMotion: "reduce" });
    await page.goto("/design");
    const panel = page.getByRole("navigation", { name: "Primary" });
    const toggle = page.locator(".mobile-menu-toggle");

    await expect(panel).toBeHidden();
    await expect(toggle).toHaveAccessibleName("Open menu");
    const toggleBox = await boundsOf(toggle);
    expect(Math.min(toggleBox.width, toggleBox.height)).toBeGreaterThanOrEqual(44);

    await openNavigation(page);
    await expect(toggle).toHaveAccessibleName("Close menu");
    await page.getByRole("button", { name: "Projects", exact: true }).click();
    await panel.getByRole("link", { name: "Zumbizim" }).click();
    await expect(page).toHaveURL(/\/#zumbizim$/);
    await expect(panel).toBeHidden();
    await expect(page.locator("#zumbizim")).toBeFocused();

    const sectionBox = await boundsOf(page.locator("#zumbizim"));
    const headerBox = await boundsOf(page.getByRole("banner"));
    expect(sectionBox.y).toBeGreaterThanOrEqual(headerBox.height);

    await openNavigation(page);
    await panel.getByRole("link", { name: "About us", exact: true }).focus();
    await page.keyboard.press("Escape");
    await expect(panel).toBeHidden();
    await expect(toggle).toBeFocused();
    expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBe(width);
  });
}

test("Contact stars twinkle for five seconds and restart only on returning to the top", async ({ page }) => {
  await page.setViewportSize({ width: 1440, height: 900 });
  await page.emulateMedia({ reducedMotion: "no-preference" });
  const initialTime = new Date("2026-12-14T12:00:00Z");
  await page.clock.install({ time: initialTime });
  await page.clock.pauseAt(initialTime);
  await page.goto("/");
  const sparkle = page.locator(".contact-sparkles");
  const stars = sparkle.locator(".contact-star");
  const contact = page.locator(".header-contact");

  await expect(sparkle).toHaveAttribute("data-running", "true");
  await expect(stars).toHaveCount(3);
  await expect(stars.first()).toHaveCSS("animation-name", "contact-star-twinkle");
  await expect(stars.first()).toHaveCSS("animation-duration", "0.7s");
  await expect(stars.first().locator("svg")).toHaveCSS("animation-name", "contact-star-rotate");
  await expect(sparkle).toHaveCSS("pointer-events", "none");
  await expect(sparkle).toHaveAttribute("aria-hidden", "true");
  await expect(contact).toHaveCSS("color", "rgb(23, 22, 22)");

  await page.clock.runFor(4999);
  await expect(sparkle).toHaveAttribute("data-running", "true");
  await page.clock.runFor(1);
  await expect(sparkle).toHaveAttribute("data-running", "false");
  await expect(sparkle).toBeHidden();
  await expect(stars.first()).toHaveCSS("animation-name", "none");
  await expect(contact).toHaveCSS("color", "rgb(23, 22, 22)");

  await page.clock.runFor(5000);
  await expect(sparkle).toBeHidden();

  await page.evaluate(() => window.scrollTo(0, 20));
  await expect(sparkle).toHaveAttribute("data-active", "false");
  await expect(sparkle).toBeHidden();
  await page.evaluate(() => window.scrollTo(0, 0));
  await expect(sparkle).toHaveAttribute("data-running", "true");
  await page.clock.runFor(500);
  await page.evaluate(() => window.scrollTo(0, 20));
  await expect(sparkle).toHaveAttribute("data-running", "false");
  await expect(stars.first()).toHaveCSS("animation-name", "none");

  await page.evaluate(() => window.scrollTo(0, 0));
  await expect(sparkle).toHaveAttribute("data-running", "true");
  await page.emulateMedia({ reducedMotion: "reduce" });
  await expect(sparkle).toHaveAttribute("data-running", "false");
  await expect(stars.first()).toHaveCSS("animation-name", "none");
  await expect(stars.first().locator("svg")).toHaveCSS("animation-name", "none");
});

test("stars change position between twinkles without moving the text", async ({ page }) => {
  await page.emulateMedia({ reducedMotion: "no-preference" });
  await page.goto("/");
  await page.evaluate(() => document.fonts.ready);
  const sparkle = page.locator(".contact-sparkles");
  const star = sparkle.locator(".contact-star").first();
  const contact = page.locator(".header-contact");

  await expect(sparkle).toHaveAttribute("data-running", "true");
  const originalPosition = await star.getAttribute("style");
  const originalBox = await boundsOf(contact);

  await expect.poll(() => star.getAttribute("style")).not.toBe(originalPosition);
  expect(await boundsOf(contact)).toEqual(originalBox);
  await expect(contact).toHaveCSS("color", "rgb(23, 22, 22)");

  await page.emulateMedia({ reducedMotion: "reduce" });
  await star.evaluate((node) => {
    node.style.setProperty("--star-x", "100%");
    node.style.setProperty("--star-scale", "1");
  });
  const widths = await contact.evaluate((node) => ({ content: node.clientWidth, scroll: node.scrollWidth }));

  expect(widths.scroll).toBeLessThanOrEqual(widths.content + 1);
  expect(await boundsOf(contact)).toEqual(originalBox);
});

test("mobile stars start when Contact becomes visible and do not reset their budget on menu toggles", async ({ page }) => {
  await page.setViewportSize({ width: 320, height: 900 });
  await page.emulateMedia({ reducedMotion: "no-preference" });
  const initialTime = new Date("2026-12-14T12:00:00Z");
  await page.clock.install({ time: initialTime });
  await page.clock.pauseAt(initialTime);
  await page.goto("/");
  const sparkle = page.locator(".contact-sparkles");

  await page.clock.runFor(6000);
  await expect(sparkle).toHaveAttribute("data-running", "false");
  await openNavigation(page);
  await expect(sparkle).toHaveAttribute("data-running", "true");
  await page.clock.runFor(1000);
  await page.getByRole("button", { name: "Close menu", exact: true }).click();
  await expect(sparkle).toHaveAttribute("data-running", "false");

  await page.clock.runFor(4000);
  await openNavigation(page);
  await expect(sparkle).toHaveAttribute("data-running", "false");
  await expect(sparkle).toBeHidden();
});

test("header hover and keyboard focus reveal the footer-style underline without layout shifts", async ({ page }) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.goto("/");
  const link = page.getByRole("banner").getByRole("link", { name: "Contact", exact: true });
  const originalBox = await boundsOf(link);

  await link.hover();
  await expect(link).toHaveCSS("color", "rgb(31, 153, 203)");
  expect(await link.evaluate((node) => getComputedStyle(node, "::after").transform)).toBe("matrix(1, 0, 0, 1, 0, 0)");
  expect(await boundsOf(link)).toEqual(originalBox);

  await page.evaluate(() => window.scrollTo(0, 100));
  await link.hover();
  await expect(link).toHaveCSS("color", "rgb(255, 249, 235)");
  expect(await link.evaluate((node) => getComputedStyle(node, "::after").backgroundColor)).toBe("rgb(255, 249, 235)");
  await page.mouse.move(0, 0);
  await link.focus();
  await page.keyboard.press("Tab");
  await page.keyboard.press("Shift+Tab");
  await expect(link).toHaveCSS("color", "rgb(255, 249, 235)");
  await expect(link).toHaveCSS("outline-style", "solid");
});

test("the mobile panel stays vertical and scrollable with projects expanded and doubled text", async ({ page }) => {
  await page.setViewportSize({ width: 320, height: 800 });
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.goto("/");
  await page.evaluate(() => {
    document.documentElement.style.fontSize = "200%";
  });
  await openNavigation(page);
  await page.getByRole("button", { name: "Projects", exact: true }).click();

  const panel = page.locator(".mobile-menu-panel");
  const actions = panel.locator(".header-actions");
  const manifesto = panel.getByRole("link", { name: "Our Manifesto", exact: true });
  const manifestoBox = await boundsOf(manifesto);
  const actionsBox = await boundsOf(actions);

  expect(actionsBox.y).toBeGreaterThanOrEqual(manifestoBox.y + manifestoBox.height);
  await expect(panel).toHaveCSS("overflow-y", "auto");

  await page.getByRole("combobox").click();
  await page.getByRole("option", { name: "Português (Brasil)", exact: true }).click();
  const languageBox = await boundsOf(page.getByRole("combobox"));

  expect(languageBox.x).toBeGreaterThanOrEqual(0);
  expect(languageBox.x + languageBox.width).toBeLessThanOrEqual(320);
  await expect(page.getByRole("combobox")).toHaveAccessibleName("Idioma Português (Brasil)");
  await page.getByRole("button", { name: "Fechar menu", exact: true }).click();
  await expect(panel).toBeHidden();
  expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBe(320);
});

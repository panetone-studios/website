import { expect, test } from "@playwright/test";
import { openNavigation } from './helpers/navigation.js';

const families = ["Bricolage Grotesque", "Inter", "JetBrains Mono"];
const sample = "Panetone Studios — expressão, ação, criação, café ©";

async function expectFamily(locator, family) {
  await expect(locator).toHaveCSS("font-family", new RegExp(family, "i"));
}

async function expectSectionBelowHeader(page, selector) {
  const section = page.locator(selector);

  await expect(section).toBeFocused();

  const sectionBox = await section.boundingBox();
  const headerBox = await page.locator("header").boundingBox();

  expect(sectionBox).not.toBeNull();
  expect(headerBox).not.toBeNull();
  expect(sectionBox.y).toBeGreaterThanOrEqual(headerBox.height - 1);
}

for (const path of ["/", "/design"]) {
  test(`studio faces load from the same origin on ${path}`, async ({
    page,
  }) => {
    const responses = [];

    page.on("response", (response) => {
      if (response.request().resourceType() === "font") {
        responses.push(response);
      }
    });

    await page.goto(path);

    const loaded = await page.evaluate(
      async ({ families, sample }) => {
        return Promise.all(
          families.map(async (family) => {
            const faces = await document.fonts.load(
              `700 16px "${family}"`,
              sample,
            );

            return (
              faces.length > 0 &&
              faces.every(
                (face) => face.status === "loaded" && face.display === "swap",
              )
            );
          }),
        );
      },
      { families, sample },
    );

    expect(loaded).toEqual([true, true, true]);
    expect(responses).toHaveLength(3);

    for (const response of responses) {
      expect(response.ok()).toBe(true);
      expect(new URL(response.url()).origin).toBe(new URL(page.url()).origin);
      expect(response.url()).toMatch(/\.woff2$/);
    }
  });

  for (const delivery of ["delayed", "failed"]) {
    test(`${delivery} fonts leave text and controls usable on ${path}`, async ({
      page,
    }) => {
      await page.emulateMedia({ reducedMotion: "reduce" });

      let release;
      const fontDelivery = new Promise((resolve) => {
        release = resolve;
      });

      let requested;
      const fontRequested = new Promise((resolve) => {
        requested = resolve;
      });

      await page.route("**/*.woff2", async (route) => {
        requested();

        if (delivery === "failed") {
          await route.abort();
          return;
        }

        await fontDelivery;
        await route.continue();
      });

      await page.goto(path, { waitUntil: "domcontentloaded" });
      await fontRequested;

      try {
        const title = page.locator("h1");

        await expect(title).toBeVisible();

        const textWidth = await title.evaluate((node) => {
          const range = document.createRange();

          range.selectNodeContents(node);

          return range.getBoundingClientRect().width;
        });

        expect(textWidth).toBeGreaterThan(0);

        const trigger = page.getByRole("combobox");

        await trigger.click();
        await page
          .getByRole("option", { name: "Português (Brasil)", exact: true })
          .click();

        await expect(page.locator("html")).toHaveAttribute("lang", "pt-BR");

        if (path === "/design") {
          const button = page.getByRole("button", { name: "Botão de exemplo" });

          await button.focus();
          await page.keyboard.down("Space");
          await expect(button).toHaveCSS("box-shadow", "none");
          await page.keyboard.up("Space");
        }

        await page.locator(".header-contact").click();
        await expect(page.locator("#contact")).toBeFocused();
      } finally {
        release();
      }

      if (delivery === "delayed") {
        await page.evaluate(() => document.fonts.ready);

        const headerHeight = await page
          .locator("header")
          .evaluate((node) => node.getBoundingClientRect().height);
        const mainOffset = await page
          .locator("#main")
          .evaluate((node) => parseFloat(getComputedStyle(node).marginTop));

        expect(mainOffset).toBeGreaterThan(headerHeight);

        await page.locator('header a[href="/#about"]').click();
        await expectSectionBelowHeader(page, "#about");
      }
    });
  }
}

for (const path of ["/", "/design"]) {
  for (const locale of ["en-US", "pt-BR"]) {
    test(`production roles and Contact semantics on ${path} in ${locale}`, async ({
      page,
    }) => {
      await page.emulateMedia({ reducedMotion: "reduce" });
      await page.addInitScript(
        (language) => localStorage.setItem("panetone-locale", language),
        locale,
      );

      await page.goto(path);
      await page.evaluate(() => document.fonts.ready);

      await expectFamily(page.locator("h1"), "Bricolage Grotesque");
      await expectFamily(page.locator(".lead").first(), "Bricolage Grotesque");
      await expectFamily(page.locator(".copyright-row"), "Inter");
      await expectFamily(page.locator('header a[href="/#about"]'), "Inter");
      await expectFamily(page.locator(".label").first(), "JetBrains Mono");
      await expectFamily(page.getByRole("combobox"), "JetBrains Mono");

      const contact = page.locator(".header-contact");

      await expectFamily(contact, "Inter");
      await expect(contact).toHaveAttribute("href", `${path}#contact`);
      await expect(contact).not.toHaveClass(/\bbutton\b/);
      await expect(contact).toHaveCSS("background-color", "rgba(0, 0, 0, 0)");
      await expect(contact).toHaveCSS("box-shadow", "none");
      await expect(contact).toHaveCSS("border-top-width", "0px");
      expect(
        await contact.evaluate((node) => node.closest("button")),
      ).toBeNull();

      await contact.focus();
      await page.keyboard.press("Tab");
      await page.keyboard.press("Shift+Tab");

      await expect(contact).toBeFocused();
      await expect(contact).toHaveCSS("outline-style", "solid");

      await contact.hover();
      await page.mouse.down();
      await expect(contact).toHaveCSS("transform", "none");
      await page.mouse.up();

      await expect(page.locator("#contact")).toBeFocused();
      expect(new URL(page.url()).pathname).toBe(path);

      await page.getByRole("combobox").click();
      await expectFamily(
        page.getByRole("option").first(),
        "Bricolage Grotesque",
      );
      await page.keyboard.press("Escape");

      if (path === "/") {
        await expectFamily(page.locator(".current-work"), "JetBrains Mono");
      } else {
        await expectFamily(page.locator("code").first(), "JetBrains Mono");
        await expectFamily(page.locator(".small-text").first(), "Inter");
        const buttons = await page.locator(".button").all();

        expect(buttons.length).toBeGreaterThan(0);

        for (const button of buttons) {
          await expectFamily(button, "JetBrains Mono");
        }
      }
    });
  }
}

for (const width of [320, 720, 1440]) {
  for (const locale of ["en-US", "pt-BR"]) {
    test(`typography fits at ${width}px in ${locale}`, async ({ page }) => {
      await page.setViewportSize({ width, height: 900 });
      await page.emulateMedia({ reducedMotion: "reduce" });
      await page.addInitScript(
        (language) => localStorage.setItem("panetone-locale", language),
        locale,
      );

      for (const path of ["/", "/design"]) {
        await page.goto(path);
        await page.evaluate(() => document.fonts.ready);
        await openNavigation(page);

        expect(
          await page.evaluate(() => document.documentElement.scrollWidth),
        ).toBe(width);

        const overflow = await page
          .locator(
            "h1, h2, h3, h4, .lead, .founder-copy, header a, .language-selector, .footer-links",
          )
          .evaluateAll((nodes) => {
            return nodes
              .filter((node) => node.scrollWidth > node.clientWidth + 1)
              .map((node) => node.textContent);
          });

        expect(overflow).toEqual([]);

        const contact = await page.locator(".header-contact").boundingBox();
        const language = await page.getByRole("combobox").boundingBox();

        expect(contact).not.toBeNull();
        expect(language).not.toBeNull();
        if (width >= 1200) {
          expect(contact.x + contact.width).toBeLessThan(language.x);
        } else {
          expect(language.y).toBeGreaterThanOrEqual(contact.y + contact.height);
        }

        await page.locator(".header-contact").click();
        await expectSectionBelowHeader(page, "#contact");
      }
    });
  }
}

for (const [locale, title] of [
  ["en-US", "Typography in use"],
  ["pt-BR", "Tipografia em uso"],
]) {
  test(`reference specimens use production roles in ${locale}`, async ({
    page,
  }) => {
    await page.addInitScript(
      (language) => localStorage.setItem("panetone-locale", language),
      locale,
    );

    await page.goto("/design");

    const specimens = page.getByRole("region", { name: title, exact: true });

    await expect(specimens).toBeVisible();
    await expectFamily(specimens.locator(".display"), "Bricolage Grotesque");
    await expectFamily(specimens.locator(".lead"), "Bricolage Grotesque");
    await expectFamily(specimens.locator(".small-text"), "Inter");
    await expectFamily(specimens.locator(".label"), "JetBrains Mono");
    await expectFamily(specimens.locator("code"), "JetBrains Mono");

    await expect(page.locator(".guide")).toHaveAttribute("lang", "en");
    await expect(page.locator(".guide")).toContainText(
      "Keep the header’s Contact resource as an Inter navigation link",
    );
    await expect(page.locator(".guide")).toContainText("Fonts are self-hosted");
    await expect(page.locator(".guide")).not.toContainText(
      "Use the shared button appearance for prominent navigation links",
    );
  });
}

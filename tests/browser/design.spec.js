import { expect, test } from "@playwright/test";

for (const reducedMotion of ["no-preference", "reduce"]) {
  test(`shared buttons depress on pointer and keyboard press with ${reducedMotion}`, async ({
    page,
  }) => {
    await page.emulateMedia({ reducedMotion });
    await page.goto("/design");
    const button = page.getByRole("button", { name: "Example button" });
    await button.scrollIntoViewIfNeeded();
    const { x, y, width, height } = await button.boundingBox();
    await expect(button).not.toHaveCSS("box-shadow", "none");
    await page.mouse.move(x + width / 2, y + height / 2);
    await page.mouse.down();
    await expect(button).toHaveCSS("box-shadow", "none");
    expect((await button.boundingBox()).y).toBeGreaterThan(y);
    await page.mouse.up();
    await page.mouse.move(0, 0);
    await expect(button).toHaveCSS("transform", "none");
    await expect(button).toBeFocused();
    await page.keyboard.down("Space");
    await expect(button).toHaveCSS("box-shadow", "none");
    await page.keyboard.up("Space");
    await expect(button).toHaveCSS("transform", "none");
    await expect(button).not.toHaveCSS("box-shadow", "none");
    expect((await button.boundingBox()).y).toBe(y);
  });
}

test("the design reference renders the guide and production styles", async ({
  page,
}) => {
  await page.goto("/design");
  for (const title of [
    "Palette",
    "Typography",
    "Spacing and layout",
    "Components and accessibility",
    "Motion",
  ]) {
    await expect(
      page.getByRole("heading", { name: title, exact: true }),
    ).toBeVisible();
  }
  await expect(page.getByText(/Place About immediately after the hero/)).toBeVisible();
  await expect(page.getByText(/Reveal the About heading once when it enters view/)).toBeVisible();
  await expect(page.locator("#about")).toHaveCount(0);

  const specimens = page.getByRole("region", { name: "The system in use." });
  const swatch = specimens.getByRole("listitem").filter({ hasText: "--paper" });
  const rootBackground = await page
    .locator("html")
    .evaluate((node) => getComputedStyle(node).backgroundColor);
  await expect(swatch).toHaveCSS("background-color", rootBackground);
  const example = specimens.getByRole("button", { name: "Example button" });
  await expect(example).toBeVisible();
  const buttonColor = await example.evaluate(
    (node) => getComputedStyle(node).backgroundColor,
  );
  await page.goto("/");
  await expect(page.locator("#about")).toHaveCSS(
    "background-color",
    buttonColor,
  );
  const contact = page
    .getByRole("navigation", { name: "Primary" })
    .getByRole("link", { name: "Contact" });
  await expect(contact).toHaveCSS("background-color", "rgba(0, 0, 0, 0)");
  await expect(contact).toHaveCSS("box-shadow", "none");
  await expect(contact).not.toHaveClass(/\bbutton\b/);
});

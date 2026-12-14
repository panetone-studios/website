export async function openNavigation(page) {
  const toggle = page.getByRole("button", { name: /^(Open menu|Abrir menu)$/ });

  if (await toggle.isVisible()) {
    await toggle.click();
  }
}

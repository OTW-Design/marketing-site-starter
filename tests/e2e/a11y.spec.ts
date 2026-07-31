import { expect, test } from "@playwright/test";

test.describe("accessibility & responsive shell", () => {
  test("exposes landmarks and a skip link", async ({ page }) => {
    await page.goto("/");

    await expect(page.getByRole("banner")).toBeVisible();
    await expect(page.getByRole("main")).toBeVisible();
    await expect(page.getByRole("contentinfo")).toBeVisible();

    await page.keyboard.press("Tab");
    await expect(page.getByRole("link", { name: /skip to content/i })).toBeFocused();
  });

  test("every image and icon-only control has an accessible name", async ({
    page,
  }) => {
    await page.goto("/");

    const unnamedImages = await page
      .locator("img:not([alt])")
      .count();
    expect(unnamedImages).toBe(0);

    for (const button of await page.getByRole("button").all()) {
      const name = (await button.textContent())?.trim();
      const label = await button.getAttribute("aria-label");
      expect(Boolean(name || label)).toBeTruthy();
    }
  });

  test("mobile menu opens and lists the navigation", async ({
    page,
    isMobile,
  }) => {
    test.skip(!isMobile, "desktop renders the inline nav instead");

    await page.goto("/");
    await page.getByRole("button", { name: /open menu/i }).click();

    const dialog = page.getByRole("dialog");
    await expect(dialog).toBeVisible();
    await expect(dialog.getByRole("link", { name: "Pricing" })).toBeVisible();
  });

  test("does not scroll horizontally", async ({ page }) => {
    await page.goto("/");

    const overflow = await page.evaluate(
      () =>
        document.documentElement.scrollWidth -
        document.documentElement.clientWidth,
    );
    expect(overflow).toBeLessThanOrEqual(1);
  });
});

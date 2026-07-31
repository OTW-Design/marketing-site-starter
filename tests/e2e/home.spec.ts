import { expect, test } from "@playwright/test";

test.describe("landing page", () => {
  test.beforeEach(async ({ page }) => {
    await page.goto("/");
  });

  test("renders the hero with a single h1", async ({ page }) => {
    const h1 = page.getByRole("heading", { level: 1 });
    await expect(h1).toHaveCount(1);
    await expect(h1).toBeVisible();
  });

  test("renders every marketing section", async ({ page }) => {
    for (const id of ["features", "testimonials", "pricing", "faq", "cta"]) {
      await expect(page.locator(`#${id}`)).toBeVisible();
    }
  });

  test("FAQ items expand", async ({ page }) => {
    const trigger = page
      .locator("#faq")
      .getByRole("button", { name: /what is in the starter/i });
    await trigger.click();
    await expect(
      page.getByText(/Playwright QA suite/i).first(),
    ).toBeVisible();
  });

  test("the email capture form is labelled and validated", async ({ page }) => {
    const email = page.locator("#cta-email");
    await expect(email).toHaveAttribute("type", "email");
    await expect(email).toHaveAttribute("required", "");
    await expect(page.locator('label[for="cta-email"]')).toHaveCount(1);
  });

  test("has no obviously broken internal anchors", async ({ page }) => {
    const hrefs = await page
      .locator('a[href^="#"]')
      .evaluateAll((links) =>
        links.map((link) => link.getAttribute("href") ?? ""),
      );

    for (const href of hrefs.filter((h) => h.length > 1)) {
      await expect(page.locator(href)).toHaveCount(1);
    }
  });
});

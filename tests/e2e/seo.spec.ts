import { expect, test } from "@playwright/test";

test.describe("SEO", () => {
  test("head contains title, description, canonical and social cards", async ({
    page,
  }) => {
    await page.goto("/");

    await expect(page).toHaveTitle(/Megaphone/);
    await expect(page.locator('meta[name="description"]')).toHaveAttribute(
      "content",
      /.{50,}/,
    );
    await expect(page.locator('link[rel="canonical"]')).toHaveCount(1);
    await expect(page.locator('meta[property="og:title"]')).toHaveCount(1);
    await expect(page.locator('meta[property="og:image"]')).toHaveCount(1);
    await expect(page.locator('meta[name="twitter:card"]')).toHaveAttribute(
      "content",
      "summary_large_image",
    );
  });

  test("emits Organization, WebSite and FAQPage structured data", async ({
    page,
  }) => {
    await page.goto("/");

    const blocks = await page
      .locator('script[type="application/ld+json"]')
      .allTextContents();

    const types = blocks.map((block) => JSON.parse(block)["@type"]);
    expect(types).toEqual(
      expect.arrayContaining(["Organization", "WebSite", "FAQPage"]),
    );
  });

  test("serves robots.txt and sitemap.xml", async ({ request }) => {
    const robots = await request.get("/robots.txt");
    expect(robots.ok()).toBeTruthy();
    expect(await robots.text()).toContain("Sitemap:");

    const sitemap = await request.get("/sitemap.xml");
    expect(sitemap.ok()).toBeTruthy();
    expect(await sitemap.text()).toContain("<urlset");
  });

  test("generates the icon and Open Graph images", async ({ request }) => {
    for (const path of ["/icon", "/opengraph-image", "/twitter-image"]) {
      const response = await request.get(path);
      expect(response.ok(), `${path} should render`).toBeTruthy();
      expect(response.headers()["content-type"]).toContain("image/png");
    }
  });
});

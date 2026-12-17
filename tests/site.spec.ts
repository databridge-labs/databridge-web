import { test, expect } from "@playwright/test";
test("homepage navigation and example tabs", async ({ page }) => {
  await page.goto("/");
  await expect(page.getByRole("heading", { level: 1 })).toContainText(
    "Built as code.",
  );
  const diagram = page.getByRole("figure", {
    name: /DataBridge connector vision/,
  });
  await expect(diagram.getByText("Databases", { exact: true })).toHaveCount(2);
  await expect(diagram.getByText("APIs", { exact: true })).toBeVisible();
  await expect(diagram.getByText("Warehouses", { exact: true })).toBeVisible();
  for (const stage of ["Extract", "Transform", "Validate", "Deliver"]) {
    await expect(diagram.getByText(stage, { exact: true })).toBeVisible();
  }
  await expect(diagram.getByText("Available integrations")).toHaveCount(0);
  const deployment = page.getByRole("region", {
    name: "One engine. Two ways to run it.",
  });
  await expect(
    deployment.getByRole("heading", { name: "DataBridge OSS" }),
  ).toBeVisible();
  const bridgehouse = deployment.getByRole("article", { name: "Bridgehouse" });
  await expect(bridgehouse.getByText("Planned", { exact: true })).toBeVisible();
  await expect(
    bridgehouse.getByRole("link", { name: "Explore Bridgehouse" }),
  ).toHaveAttribute("href", "/cloud");
  const ecosystem = page.getByRole("region", {
    name: "Building for the modern data ecosystem",
  });
  await expect(ecosystem.getByRole("listitem")).toHaveCount(23);
  await expect(
    ecosystem.getByText(/All other logos represent the planned ecosystem/),
  ).toBeVisible();
  await expect(page.locator(".db-community-stats")).toHaveCount(0);
  await expect(
    ecosystem.getByRole("img", { name: "Microsoft Fabric" }),
  ).toBeVisible();
  await expect(
    ecosystem.getByRole("img", { name: "Apache Parquet" }),
  ).toBeVisible();
  await expect(ecosystem.locator(".db-stack-row")).toHaveCount(2);
  await ecosystem.getByRole("button", { name: "Pause logo animation" }).click();
  await expect(
    ecosystem.getByRole("button", { name: "Resume logo animation" }),
  ).toBeVisible();
  await ecosystem
    .getByRole("button", { name: "Resume logo animation" })
    .click();
  await page.getByRole("button", { name: "Product", exact: true }).click();
  await expect(
    page.getByRole("link", { name: "Engine", exact: true }).first(),
  ).toBeVisible();
  await page.keyboard.press("Escape");
  await page.getByRole("tab", { name: "CLI" }).click();
  await expect(page.getByRole("tabpanel")).toContainText("databridge run");
  await expect(page.getByRole("tabpanel")).toContainText("Rows loaded: 2");
  await page.getByRole("tab", { name: "CLI" }).press("ArrowRight");
  await expect(page.getByRole("tab", { name: "Python SDK" })).toHaveAttribute(
    "aria-selected",
    "true",
  );
  await page.getByRole("tab", { name: "Pipeline YAML" }).click();
  await page.evaluate(() => {
    (document.activeElement as HTMLElement)?.blur();
    window.scrollTo({ top: 0, behavior: "instant" });
  });
  await page.screenshot({
    path: "test-results/home-desktop.png",
    fullPage: true,
  });
});
test("integration filters", async ({ page }) => {
  await page.goto("/integrations");
  await page.getByPlaceholder("Search integrations").fill("SQLite");
  await expect(page.getByRole("heading", { name: "SQLite" })).toBeVisible();
  await expect(page.getByRole("heading", { name: "ClickHouse" })).toHaveCount(
    0,
  );
  await page.getByRole("link", { name: /SQLite/ }).click();
  await expect(page.getByRole("heading", { level: 1 })).toHaveText("SQLite");
});
for (const width of [320, 375, 390, 768, 1024, 1440, 1920])
  test(`responsive width ${width}`, async ({ page }) => {
    await page.setViewportSize({ width, height: 900 });
    await page.emulateMedia({ reducedMotion: "reduce" });
    await page.goto("/");
    expect(
      await page.evaluate(() => document.documentElement.scrollWidth),
    ).toBeLessThanOrEqual(width);
    if (width <= 390) {
      const diagram = page.getByRole("figure", {
        name: /DataBridge connector vision/,
      });
      const bounds = await diagram.boundingBox();
      expect(bounds?.height).toBeLessThanOrEqual(280);
    }
    if (width === 390) {
      await page.getByRole("button", { name: "Open navigation" }).click();
      await expect(
        page
          .getByRole("navigation", { name: "Main navigation" })
          .getByRole("link", { name: "Documentation" }),
      ).toBeVisible();
      await page.keyboard.press("Escape");
      await page.evaluate(() => {
        (document.activeElement as HTMLElement)?.blur();
        window.scrollTo({ top: 0, behavior: "instant" });
      });
      await page.screenshot({
        path: "test-results/home-mobile.png",
        fullPage: true,
      });
    }
  });

test("copy code and canonical metadata", async ({ page, context }) => {
  await context.grantPermissions(["clipboard-read", "clipboard-write"]);
  await page.goto("/");
  await expect(page.locator('link[rel="canonical"]')).toHaveAttribute(
    "href",
    "https://databridge.xanmoy.com",
  );
  await page.getByRole("button", { name: "Copy code" }).click();
  await expect(page.getByRole("button", { name: "Copied" })).toBeVisible();
  expect(await page.evaluate(() => navigator.clipboard.readText())).toContain(
    "version: 1",
  );
});
test("all sitemap pages respond", async ({ request }) => {
  test.setTimeout(60000);
  const sitemap = await request.get("/sitemap.xml");
  expect(sitemap.ok()).toBeTruthy();
  const xml = await sitemap.text();
  const urls = Array.from(
    xml.matchAll(/<loc>(.*?)<\/loc>/g),
    (m) => new URL(m[1]).pathname,
  );
  expect(urls.length).toBeGreaterThan(12);
  for (const url of urls)
    expect((await request.get(url)).status(), url).toBe(200);
});

test("official documentation stays on the website origin", async ({
  page,
  request,
}) => {
  test.setTimeout(90000);
  const root = await request.get("/docs", { maxRedirects: 0 });
  expect(root.status()).toBe(308);
  expect(root.headers().location).toBe("/docs/");
  const legacy = await request.get("/docs/getting-started", {
    maxRedirects: 0,
  });
  expect(legacy.status()).toBe(308);
  expect(legacy.headers().location).toBe("/docs/");
  const doc = await request.get("/docs/");
  expect(doc.status()).toBe(200);
  const html = await doc.text();
  expect(html).toMatch(/DataBridge documentation/i);
  expect(html).toContain('href="https://databridge.xanmoy.com/docs/"');

  const search = await request.get("/docs/search-index.json");
  expect(search.ok()).toBeTruthy();
  const index = await search.json();
  expect(Array.isArray(index)).toBeTruthy();
  expect(index[0].documents.length).toBeGreaterThan(0);

  const nested = await request.get("/docs/architecture/system-design/");
  expect(nested.ok()).toBeTruthy();
  const css = html.match(/href="(\/docs\/assets\/css\/[^"]+\.css)"/);
  expect(css).not.toBeNull();
  const stylesheet = await request.get(css![1]);
  expect(stylesheet.ok()).toBeTruthy();
  expect(stylesheet.headers()["content-type"]).toContain("text/css");

  await page.goto("/");
  const docsLink = page
    .getByRole("navigation", { name: "Main navigation" })
    .getByRole("link", { name: "Documentation" });
  await expect(docsLink).toHaveAttribute("href", "/docs/");
  await docsLink.click();
  await expect(page).toHaveURL(/\/docs\/$/);
  await expect(page).toHaveTitle(/Documentation \| DataBridge Docs/i);
  await expect(
    page.getByRole("heading", { name: /^DataBridge documentation$/i }),
  ).toBeVisible();
  const query = page.getByRole("textbox", { name: "Search", exact: true });
  await query.click();
  await query.fill("connector");
  await expect(
    page.locator('[class*="suggestion_"] [class*="hitTitle_"]').first(),
  ).toBeVisible({ timeout: 20000 });
});

test("Bridgehouse product page", async ({ page }) => {
  await page.goto("/cloud");
  await expect(page.getByRole("heading", { level: 1 })).toHaveText(
    "Bridgehouse",
  );
  await expect(page.getByText("Planned", { exact: true })).toBeVisible();
});

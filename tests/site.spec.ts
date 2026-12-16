import { test, expect } from "@playwright/test";
test("homepage navigation and example tabs", async ({ page }) => {
  await page.goto("/");
  await expect(page.getByRole("heading", { level: 1 })).toContainText(
    "Your pipelines.",
  );
  await page.getByRole("button", { name: "Product", exact: true }).click();
  await expect(
    page.getByRole("link", { name: "Engine", exact: true }).first(),
  ).toBeVisible();
  await page.keyboard.press("Escape");
  await page.getByRole("tab", { name: "CLI" }).click();
  await expect(page.getByRole("tabpanel")).toContainText("databridge run");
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
  expect(await doc.text()).toContain("DataBridge Documentation");
  expect(await doc.text()).toContain(
    'href="https://databridge.xanmoy.com/docs/"',
  );
  const search = await request.get("/docs/search/search_index.json");
  expect(search.ok()).toBeTruthy();
  expect((await search.json()).docs.length).toBeGreaterThan(0);
  const nested = await request.get("/docs/architecture/system-design/");
  expect(nested.ok()).toBeTruthy();
  const css = (await doc.text()).match(
    /href="(assets\/stylesheets\/[^"]+\.css)"/,
  );
  expect(css).not.toBeNull();
  expect(
    (await request.get("/docs/" + css![1])).headers()["content-type"],
  ).toContain("text/css");
  await page.goto("/");
  const docsLink = page
    .getByRole("navigation", { name: "Main navigation" })
    .getByRole("link", { name: "Documentation" });
  await expect(docsLink).toHaveAttribute("href", "/docs/");
  // The isolated browser can lack CDN egress. Relay MkDocs’ real Mermaid script through the Node test process.
  await page.route(
    "https://unpkg.com/mermaid@11/dist/mermaid.min.js",
    async (route) => {
      const response = await fetch(route.request().url(), {
        signal: AbortSignal.timeout(20000),
      });
      await route.fulfill({
        status: response.status,
        contentType: "application/javascript",
        body: Buffer.from(await response.arrayBuffer()),
      });
    },
  );
  await docsLink.click();
  await expect(page).toHaveURL(/\/docs\/$/);
  await expect(page).toHaveTitle("DataBridge Documentation");
  const query = page.getByPlaceholder("Search", { exact: true });
  await query.fill("connector");
  await expect(page.locator(".md-search-result__list a").first()).toBeVisible({
    timeout: 20000,
  });
});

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
  await page.screenshot({
    path: "test-results/home-desktop.png",
    fullPage: true,
  });
});
test("integration filters and docs", async ({ page }) => {
  await page.goto("/integrations");
  await page.getByPlaceholder("Search integrations").fill("SQLite");
  await expect(page.getByRole("heading", { name: "SQLite" })).toBeVisible();
  await expect(page.getByRole("heading", { name: "ClickHouse" })).toHaveCount(
    0,
  );
  await page.getByRole("link", { name: /SQLite/ }).click();
  await expect(page.getByRole("heading", { level: 1 })).toHaveText("SQLite");
  await page.goto("/docs/getting-started");
  await expect(
    page.getByRole("heading", { name: "Getting started", exact: true }),
  ).toBeVisible();
  await expect(page.getByRole("button", { name: "Copy code" })).toHaveCount(3);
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
      await page.screenshot({
        path: "test-results/home-mobile.png",
        fullPage: true,
      });
    }
  });

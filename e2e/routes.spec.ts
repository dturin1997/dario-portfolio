import AxeBuilder from "@axe-core/playwright";
import { expect, test } from "@playwright/test";

for (const route of ["/", "/resume", "/projects", "/projects/portfolio", "/contact"]) {
  test(route + " has accessible content", async ({ page }) => {
    await page.goto(route);
    await expect(page.locator("main h1")).toBeVisible();
    const result = await new AxeBuilder({ page }).analyze();
    expect(result.violations.map(({ id, nodes }) =>
      [id, nodes.map(node => node.target)]
    )).toEqual([]);
  });
}

test("navigation adapts without horizontal overflow", async ({ page }) => {
  await page.goto("/");
  for (const [width, height] of [
    [320, 568], [390, 844], [844, 390], [768, 1024],
    [1024, 1366], [1440, 900], [3440, 1440], [3840, 2160],
  ]) {
    await page.setViewportSize({ width, height });
    await expect(page.locator("nav:visible a:visible")).toHaveCount(4);
    expect(await page.evaluate(() => document.documentElement.scrollWidth))
      .toBeLessThanOrEqual(width);
  }
});

test("filter and read a case study on a narrow phone", async ({ page }) => {
  await page.setViewportSize({ width: 320, height: 568 });
  await page.goto("/projects");
  await page.getByRole("button", { name: "Database" }).click();
  await expect(page.getByRole("status")).toHaveText(/No projects/);
  await page.getByRole("button", { name: "Frontend" }).click();
  await page.getByRole("link", { name: "Developer portfolio" }).click();
  await expect(page).toHaveURL("/projects/portfolio");
  await expect(page.locator("nav:visible [aria-current=page]")).toHaveAttribute("href", "/projects");
  await expect(page.getByRole("heading", { name: "Architecture" })).toBeVisible();
});

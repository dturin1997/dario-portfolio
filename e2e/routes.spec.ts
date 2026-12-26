import AxeBuilder from "@axe-core/playwright";
import { expect, test } from "@playwright/test";

for (const route of ["/", "/resume", "/projects", "/projects/portfolio", "/projects/instaverse", "/projects/best-online-shop", "/contact"]) {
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
  await expect(page.getByRole("link", { name: "Inventory reservations" })).toBeVisible();
  await page.getByRole("button", { name: "Frontend" }).click();
  await page.getByRole("link", { name: "Developer portfolio" }).click();
  await expect(page).toHaveURL("/projects/portfolio");
  await expect(page.locator("nav:visible [aria-current=page]")).toHaveAttribute("href", "/projects");
  await expect(page.getByRole("heading", { name: "Architecture" })).toBeVisible();
});

test("scroll targets clear the mobile ribbon", async ({ page }) => {
  await page.goto("/");
  for (const [width, height] of [
    [320, 568], [390, 844], [430, 932], [568, 320], [768, 1024],
  ]) {
    await page.setViewportSize({ width, height });
    const navigation = page.locator(".app-navigation-region");
    const padding = await page.evaluate(() =>
      parseFloat(getComputedStyle(document.documentElement).scrollPaddingBottom)
    );
    expect(padding, `clearance at ${width}×${height}`).toBeGreaterThanOrEqual(
      (await navigation.boundingBox())!.height
    );
    if (width < 640) {
      const link = page.locator("footer a").first();
      await link.evaluate(el => el.scrollIntoView({ block: "end", behavior: "instant" }));
      const box = (await link.boundingBox())!;
      expect(box.y + box.height).toBeLessThanOrEqual((await navigation.boundingBox())!.y);
    }
  }
});

test("Best Online Shop opens from the resume", async ({ page }) => {
  await page.goto("/resume");
  await page.getByRole("link", { name: "Best Online Shop", exact: true }).click();
  await expect(page).toHaveURL("/projects/best-online-shop");
  await expect(page.getByRole("link", { name: "View demo" })).toHaveAttribute("href", "https://mern.djturin.dev/");
});

test("Best Online Shop is filterable and links directly to the demo", async ({ page }) => {
  const demo = "https://mern.djturin.dev/";
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto("/projects");
  const shop = page.getByRole("article").filter({ hasText: "Best Online Shop" });
  await expect(shop).toBeVisible();
  await page.getByRole("button", { name: "Frontend" }).click();
  await expect(shop).toHaveCount(0);
  await page.getByRole("button", { name: "Full stack" }).click();
  await expect(page.getByRole("article")).toHaveCount(2);
  await expect(shop.getByRole("listitem")).toHaveText(["MongoDB", "Express.js", "React", "Node.js"]);
  const link = shop.getByRole("link", { name: /View demo/ });
  await expect(link).toHaveAttribute("href", demo);
  await shop.getByRole("link", { name: "Best Online Shop", exact: true }).click();
  await expect(page).toHaveURL("/projects/best-online-shop");
  await expect(page.getByRole("link", { name: "View demo" })).toHaveAttribute("href", demo);
  await page.goBack();
  // Keep the external service out of CI while checking the actual link navigation.
  await page.route(demo, route => route.fulfill({ contentType: "text/html", body: "" }));
  await link.click();
  await expect(page).toHaveURL(demo);
});

test("Instaverse connects About Me, Resume and the full-stack catalog", async ({ page }) => {
  const detail = "/projects/instaverse";
  const demo = "https://instaverse.djturin.dev/";
  for (const route of ["/", "/resume"]) {
    await page.goto(route);
    await page.getByRole("link", { name: "Instaverse", exact: true }).click();
    await expect(page).toHaveURL(detail);
  }
  await expect(page.getByRole("link", { name: "View demo" })).toHaveAttribute("href", demo);
  await expect(page.getByRole("link", { name: "View frontend on GitHub" }))
    .toHaveAttribute("href", "https://github.com/dturin1997/instaverse-client");

  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto("/projects");
  const card = page.getByRole("article").filter({ hasText: "Instaverse" });
  await expect(card).toBeVisible();
  await page.getByRole("button", { name: "Frontend" }).click();
  await expect(card).toHaveCount(0);
  await page.getByRole("button", { name: "Full stack" }).click();
  await expect(card.getByRole("link", { name: "Instaverse", exact: true })).toHaveAttribute("href", detail);
  await expect(card.getByRole("link", { name: /View demo/ })).toHaveAttribute("href", demo);
});

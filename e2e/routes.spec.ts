import AxeBuilder from "@axe-core/playwright";
import { expect, test } from "@playwright/test";
import { siteConfig } from "../src/config/site";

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
    await expect(page.locator("nav:visible a:visible")).toHaveCount(width < 1024 ? 0 : 4);
    await expect(page.getByRole("button", { name: "Menu" })).toBeVisible({ visible: width < 1024 });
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
  await expect(page.locator("dialog [aria-current=page]")).toHaveAttribute("href", "/projects");
  await expect(page.getByRole("heading", { name: "Architecture" })).toBeVisible();
});

test("mobile footer has no fixed navigation or ribbon clearance", async ({ page }) => {
  await page.goto("/");
  for (const [width, height] of [
    [320, 568], [390, 844], [430, 932], [568, 320], [768, 1024],
  ]) {
    await page.setViewportSize({ width, height });
    await expect(page.locator(".app-navigation-region")).toBeHidden();
    await expect(page.locator(".app-footer-region")).toHaveCSS("padding-bottom", "0px");
    if (width < 640) {
      const link = page.locator("footer a").first();
      await link.evaluate(el => el.scrollIntoView({ block: "end", behavior: "instant" }));
      const box = (await link.boundingBox())!;
      expect(box.y + box.height).toBeLessThanOrEqual(height);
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

test("header actions share one compact row on tablets and landscape phones", async ({ page }) => {
  await page.goto("/");
  const header = page.getByRole("banner");
  for (const [width, height] of [[768, 1024], [844, 390], [640, 360], [1023, 1366]]) {
    await page.setViewportSize({ width, height });
    const actions = [
      header.getByRole("link", { name: "GitHub profile" }),
      header.getByRole("link", { name: "LinkedIn profile" }),
      header.getByRole("button", { name: "Menu" }),
    ];
    const [github, linkedin, menu] = await Promise.all(actions.map(async action => {
      await expect(action).toBeVisible();
      return (await action.boundingBox())!;
    }));
    expect(linkedin.x - github.x - github.width).toBeCloseTo(8);
    expect(menu.x - linkedin.x - linkedin.width).toBeCloseTo(8);
    expect(github.y).toBeCloseTo(menu.y);
  }
});

test("footer profiles stay at bottom right from small phones through 4K", async ({ page }) => {
  await page.goto("/");
  const footer = page.getByRole("contentinfo");
  for (const [width, height] of [
    [320, 568], [390, 844], [568, 320], [768, 1024], [844, 390],
    [1024, 768], [1080, 1920], [1440, 900], [3440, 1440], [3840, 2160],
  ]) {
    await page.setViewportSize({ width, height });
    for (const name of ["GitHub profile", "LinkedIn profile"]) {
      const link = footer.getByRole("link", { name });
      await expect(link).toBeVisible();
      await expect(link).toHaveAttribute("href", name === "GitHub profile"
        ? siteConfig.socialLinks.github : siteConfig.socialLinks.linkedin);
    }
    const last = (await footer.getByRole("link", { name: "LinkedIn profile" }).boundingBox())!;
    const bounds = (await footer.boundingBox())!;
    expect(last.x + last.width).toBeCloseTo(bounds.x + bounds.width);
    expect(bounds.y + bounds.height - last.y - last.height).toBeCloseTo(24);
  }
});

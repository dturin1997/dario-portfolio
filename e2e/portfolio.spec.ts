import AxeBuilder from "@axe-core/playwright";
import { expect, test, type Page } from "@playwright/test";

const routes = [
  ["/", "Dario Turin"],
  ["/resume", "Dario Turin"],
  ["/projects", "Projects"],
  ["/contact", "Get in touch"],
] as const;

const nav = (page: Page) => page.getByRole("navigation", { name: "Primary navigation" });
const wheel = (page: Page) => nav(page).locator("svg[data-rotation]");

const menu = (page: Page) => page.getByRole("button", { name: "Menu", exact: true });

async function openNavigation(page: Page) {
  if (page.viewportSize()!.width < 1024) await menu(page).click();
}

async function checkRoute(page: Page, index: number) {
  const [path, heading] = routes[index];
  await expect(page).toHaveURL(path);
  await expect(page.getByRole("heading", { level: 1, name: heading })).toBeVisible();
  await openNavigation(page);
  await expect(nav(page).locator('[aria-current="page"]')).toHaveAttribute("href", path);
  if (await page.getByRole("dialog").isVisible()) {
    await page.keyboard.press("Escape");
  } else {
    await expect(wheel(page)).toHaveAttribute("data-rotation", String(-45 * index));
  }
}

async function checkWidth(page: Page) {
  expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(true);
}

routes.forEach(([path], index) => {
  test(path + " loads and fits the viewport", async ({ page, isMobile }) => {
    expect((await page.goto(path))?.ok()).toBe(true);
    await checkRoute(page, index);
    await checkWidth(page);
    await expect(isMobile ? menu(page) : nav(page)).toBeInViewport({ ratio: 0.99 });
    if (isMobile) await expect(wheel(page)).toBeHidden();
    else await expect(wheel(page)).toHaveAttribute("viewBox", "0 0 260 520");
  });

  test(path + " meets automated WCAG A and AA checks", async ({ page }) => {
    await page.goto(path);
    await checkRoute(page, index);
    await page.evaluate(() => document.fonts.ready.then(() => undefined));
    const { violations } = await new AxeBuilder({ page })
      .withTags(["wcag2a", "wcag2aa", "wcag21a", "wcag21aa", "wcag22a", "wcag22aa"])
      .analyze();
    expect(violations.map(({ id, nodes }) => ({
      id, failures: nodes.map(({ target, failureSummary }) => ({ target, failureSummary })),
    }))).toEqual([]);
  });
});

test("click or tap updates navigation through back and forward", async ({ page, hasTouch }) => {
  await page.goto("/");
  await openNavigation(page);
  const projects = nav(page).locator('a[href="/projects"]');
  if (hasTouch) await projects.tap();
  else await projects.click();
  await checkRoute(page, 2);
  await page.goBack();
  await checkRoute(page, 0);
  await page.goForward();
  await checkRoute(page, 2);
});

test("Tab and Enter activate a section", async ({ page }) => {
  await page.goto("/");
  await openNavigation(page);
  await nav(page).locator('a[href="/"]').focus();
  await page.keyboard.press("Tab");
  await expect(nav(page).locator('a[href="/resume"]')).toBeFocused();
  await page.keyboard.press("Enter");
  await checkRoute(page, 1);
});

test("drag moves continuously and snaps to the nearest section", async ({ page, isMobile, browserName }) => {
  await page.goto("/");
  const svg = isMobile ? page.locator("main") : wheel(page);
  await expect(svg).toBeVisible();
  const box = await svg.boundingBox();
  if (!box) throw new Error("Missing navigation bounds");
  const radius = box.height * 170 / 520;
  const x = box.x;
  const y = box.y + box.height / 2;
  // Chromium exposes touch sequences via CDP. WebKit supports tap and mouse drag.
  const touch = isMobile && browserName === "chromium"
    ? await page.context().newCDPSession(page)
    : null;
  // Begin inside the edge band, clear of the system gesture area.
  for (let delta = 0; delta <= 36; delta += 3) {
    const angle = (22.5 - delta) * Math.PI / 180;
    const point = isMobile
      ? { x: page.viewportSize()!.width - 40 - delta * 5, y: box.y + 10 }
      : { x: x + radius * Math.cos(angle), y: y + radius * Math.sin(angle) };
    if (touch) {
      await touch.send("Input.dispatchTouchEvent", {
        type: delta ? "touchMove" : "touchStart",
        touchPoints: [point],
      });
    } else {
      await page.mouse.move(point.x, point.y);
      if (!delta) await page.mouse.down();
    }
  }
  if (isMobile) {
    await expect(page.locator(".route-preview > div")).toContainText("TIVIT");
  } else {
    await expect(svg).toHaveAttribute("data-gesture-phase", "dragging");
    const rotation = Number(await svg.getAttribute("data-rotation"));
    expect(rotation).toBeLessThan(-22.5);
    expect(rotation).toBeGreaterThan(-45);
  }
  if (touch) await touch.send("Input.dispatchTouchEvent", { type: "touchEnd", touchPoints: [] });
  else await page.mouse.up();
  await checkRoute(page, 1);
  if (!isMobile) await expect(svg).toHaveAttribute("data-gesture-phase", "idle");
});

test("compact layouts retain all navigation links", async ({ page, isMobile }) => {
  await page.setViewportSize(isMobile ? { width: 320, height: 568 } : { width: 844, height: 390 });
  await page.goto("/");
  await expect(wheel(page)).toBeHidden();
  await expect(page.locator(".app-navigation-region")).toBeHidden();
  await openNavigation(page);
  await expect(nav(page).getByRole("link")).toHaveCount(4);
  for (const [path] of routes) {
    await expect(nav(page).locator(`a[href="${path}"]`)).toBeInViewport();
  }
  await checkWidth(page);
});

import { expect, test } from "@playwright/test";
import AxeBuilder from "@axe-core/playwright";

test("mouse previews both neighbours, reverses, cancels and commits once", async ({ page }) => {
  await page.goto("/", { waitUntil: "networkidle" });
  const main = page.locator("main");
  const box = (await main.boundingBox())!;
  const x = box.x + box.width / 2;
  const y = box.y + 10;
  const preview = page.locator(".route-preview > div");
  const live = page.locator("[data-route-live]");
  const before = await page.evaluate(() => history.length);
  await page.mouse.move(x, y);
  await page.mouse.down();
  await page.mouse.move(x - 270, y);
  await expect(preview).toContainText("TIVIT");
  await expect(preview).toHaveCSS("opacity", "0.5");
  await expect(live).toHaveCSS("opacity", "0.5");
  await page.mouse.move(x + 200, y);
  await expect(preview).toContainText("Email");
  await page.mouse.move(x + 40, y);
  await page.mouse.up();
  await expect(preview).toHaveCount(0);
  await expect(live).toHaveCSS("opacity", "1");
  await page.mouse.down();
  await page.mouse.move(x - 220, y);
  await page.mouse.up();
  await expect(page).toHaveURL("/resume");
  expect(await page.evaluate(() => history.length)).toBe(before + 1);
  await page.goBack();
  await expect(page).toHaveURL("/");
});

test("glass menu traps focus, dismisses and selects a section", async ({ page }) => {
  await page.setViewportSize({ width: 320, height: 568 });
  await page.goto("/", { waitUntil: "networkidle" });
  const button = page.getByRole("button", { name: "Menu" });
  await button.click();
  const dialog = page.getByRole("dialog");
  await expect(dialog).toBeVisible();
  const close = dialog.getByRole("button", { name: "Close" });
  const bounds = (await close.boundingBox())!;
  const firstLink = (await dialog.getByRole("link").first().boundingBox())!;
  expect(firstLink.y - bounds.y - bounds.height).toBeGreaterThanOrEqual(10);
  expect(bounds.height).toBe(bounds.width);
  expect(await close.evaluate(el => parseFloat(getComputedStyle(el).borderRadius)))
    .toBeGreaterThanOrEqual(bounds.width / 2);
  expect((await new AxeBuilder({ page }).include("dialog").analyze()).violations).toEqual([]);
  await page.keyboard.press("Escape");
  await expect(button).toBeFocused();
  await button.click();
  await dialog.getByText("Projects").click();
  await expect(page).toHaveURL("/projects");
  await expect(dialog).toBeHidden();
});

test("portrait, landscape and wide screens fit", async ({ page }) => {
  await page.goto("/");
  for (const [width, height] of [[320, 568], [844, 390], [768, 1024], [1080, 1920], [3840, 2160]]) {
    await page.setViewportSize({ width, height });
    await expect(page.locator("svg[data-rotation]")).toBeVisible({ visible: width >= 1024 });
    expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBe(width);
  }
});

test("center and inset touch drags navigate both ways and leave the Safari edge alone", async ({ page, browserName }) => {
  test.skip(browserName !== "chromium", "CDP provides native touch sequences");
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto("/", { waitUntil: "networkidle" });
  const session = await page.context().newCDPSession(page);
  async function drag(start: number, dx: number, y = 125, dy = 0) {
    for (let i = 0; i <= 8; i++) {
      await session.send("Input.dispatchTouchEvent", {
        type: i ? "touchMove" : "touchStart",
        touchPoints: [{ x: start + dx * i / 8, y: y + dy * i / 8 }],
      });
    }
    await session.send("Input.dispatchTouchEvent", { type: "touchEnd", touchPoints: [] });
  }
  await drag(195, -150, 422);
  await expect(page).toHaveURL("/resume");
  // The résumé contact link occupies the exact center. Start just above it.
  await drag(195, 150, 390);
  await expect(page).toHaveURL("/");
  await drag(8, 160);
  await expect(page.locator(".route-preview > *")).toHaveCount(0);
  await drag(350, -160);
  await expect(page).toHaveURL("/resume");
  await drag(40, 160);
  await expect(page).toHaveURL("/");
  await drag(195, 12, 422, -180);
  await expect.poll(() => page.evaluate(() => scrollY)).toBeGreaterThan(0);
  await expect(page).toHaveURL("/");
});

for (const [path, selector, destination] of [
  ["/", 'main a[href="/resume"]', "/contact"],
  ["/resume", "main a[download]", "/"],
  ["/projects", "main button", "/resume"],
  ["/projects/portfolio", "main a", "/resume"],
  ["/contact", "address a", "/projects"],
  ["/es", "main a[download]", "/es#contacto"],
]) {
  test("touch swipes over controls on " + path, async ({ page }) => {
    await page.setViewportSize({ width: 390, height: 844 });
    await page.goto(path, { waitUntil: "networkidle" });
    const target = page.locator(selector).first();
    await target.scrollIntoViewIfNeeded();
    // Dispatch to the control itself on both engines, including WebKit where
    // the automation API provides native taps but no touch drag sequence.
    for (const [type, x] of [["pointerdown", 60], ["pointermove", 205], ["pointerup", 205]] as const) {
      await target.dispatchEvent(type, {
        pointerType: "touch", pointerId: 7, isPrimary: true,
        button: 0, clientX: x, clientY: 320,
      });
    }
    await expect(page).toHaveURL(destination);
  });
}

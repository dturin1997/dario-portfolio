import { expect, test } from "@playwright/test";

test.use({ hasTouch: true, reducedMotion: "reduce" });

for (const [width, height] of [[390, 844], [844, 390]]) {
  test(`bottom ribbon loops in both directions at ${width}×${height}`, async ({ page }) => {
    await page.setViewportSize({ width, height });
    await page.goto("/");
    const tape = page.getByRole("navigation", { name: "Primary navigation" });
    const links = tape.getByRole("link");
    await expect(links).toHaveCount(4);
    const box = (await tape.boundingBox())!;
    expect(box.x).toBe(0);
    expect(box.width).toBe(width);
    expect(box.y + box.height).toBeCloseTo(height, 0);

    async function swipe(direction: number) {
      const y = box.y + box.height / 2;
      await page.mouse.move(width / 2, y);
      await page.mouse.down();
      await page.mouse.move(width / 2 + direction * width / 4, y, { steps: 8 });
      await page.mouse.up();
    }

    for (const [direction, path] of [
      [1, "/contact"], [-1, "/"], [-1, "/resume"], [-1, "/projects"],
      [-1, "/contact"], [-1, "/"],
    ] as const) {
      await swipe(direction);
      await expect(page).toHaveURL(path);
      await expect(links.nth(1)).toHaveAttribute("aria-current", "page");
      await expect(links.nth(1)).toHaveAttribute("href", path);
    }
    await page.goBack();
    await expect(links.nth(1)).toHaveAttribute("href", "/contact");
    await page.goForward();
    await expect(links.nth(1)).toHaveAttribute("href", "/");
    await tape.getByRole("link", { name: "Projects" }).tap();
    await expect(page).toHaveURL("/projects");
    await links.first().focus();
    await page.keyboard.press("ArrowLeft");
    await expect(links.last()).toBeFocused();
    await page.keyboard.press("Enter");
    await expect(page).toHaveURL("/");
  });
}

test("cancelled movement returns to the same page", async ({ page, browserName }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto("/");
  const tape = page.getByRole("navigation", { name: "Primary navigation" });
  const current = tape.locator('a[aria-current="page"]');
  // The server-rendered links are visible before React attaches handlers.
  // Confirm keyboard interaction before dispatching a synthetic gesture.
  await expect(async () => {
    await tape.getByRole("link").first().press("ArrowRight");
    await expect(current).toBeFocused({ timeout: 500 });
  }).toPass({ timeout: 5000 });

  const before = (await current.boundingBox())!.x;
  const session = browserName === "chromium"
    ? await page.context().newCDPSession(page)
    : null;
  async function touch(type: "touchStart" | "touchMove" | "touchCancel", x: number) {
    if (session) {
      await session.send("Input.dispatchTouchEvent", {
        type, touchPoints: type === "touchCancel" ? [] : [{ x, y: 805 }],
      });
    } else {
      const event = { touchStart: "pointerdown", touchMove: "pointermove", touchCancel: "pointercancel" };
      await current.dispatchEvent(event[type], {
        pointerId: 8, pointerType: "touch", isPrimary: true, clientX: x, clientY: 805, button: 0,
      });
    }
  }
  await touch("touchStart", 170);
  for (let x = 160; x >= 100; x -= 10) await touch("touchMove", x);
  await expect.poll(async () => (await current.boundingBox())!.x).toBeLessThan(before - 50);
  await touch("touchCancel", 100);
  await expect.poll(async () => (await current.boundingBox())!.x).toBeCloseTo(before);
  await expect(page).toHaveURL("/");
});

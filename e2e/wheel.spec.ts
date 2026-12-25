import { expect, test } from "@playwright/test";

test.use({ viewport: { width: 390, height: 844 }, hasTouch: true, reducedMotion: "reduce" });

test("touch drag snaps, wraps and restores history", async ({ page, browserName }) => {
  test.skip(browserName !== "chromium", "Native touch movement uses Chromium CDP");
  await page.goto("/");
  const wheel = page.locator("svg[data-rotation]:visible");
  await wheel.waitFor();
  const box = (await wheel.boundingBox())!;
  const session = await page.context().newCDPSession(page);
  for (const direction of [1, -1]) {
    if (direction === -1) {
      await wheel.evaluate(svg => {
        svg.setPointerCapture = () => { throw new DOMException("Capture unavailable"); };
      });
    }
    for (let i = 0; i <= 10; i++) {
      const angle = (-112.5 + direction * i * 4.5) * Math.PI / 180;
      await session.send("Input.dispatchTouchEvent", {
        type: i ? "touchMove" : "touchStart",
        touchPoints: [{
          x: box.x + box.width * (0.5 + 0.33 * Math.cos(angle)),
          y: box.y + box.height + box.width * 0.33 * Math.sin(angle),
        }],
      });
    }
    await expect(wheel).toHaveAttribute("data-gesture-phase", "dragging");
    await session.send("Input.dispatchTouchEvent", { type: "touchEnd", touchPoints: [] });
    await expect(page).toHaveURL(direction === 1 ? "/contact" : "/");
  }
  await page.goBack();
  await expect(wheel).toHaveAttribute("data-rotation", "-135");
  await page.goForward();
  await expect(wheel).toHaveAttribute("data-rotation", "0");
});

test("tap, arrow focus and Enter navigate with reduced motion", async ({ page }) => {
  await page.goto("/");
  const wheel = page.locator("svg[data-rotation]:visible");
  const resume = wheel.locator('a[href="/resume"]');
  await resume.locator("path").first().tap();
  await expect(page).toHaveURL("/resume");
  await resume.focus();
  await page.keyboard.press("ArrowRight");
  await expect(wheel.locator('a[href="/projects"]')).toBeFocused();
  await page.keyboard.press("Enter");
  await expect(page).toHaveURL("/projects");
  expect(await wheel.locator("a > path").first().evaluate(
    el => parseFloat(getComputedStyle(el).transitionDuration)
  )).toBeLessThan(0.001);
});

test("mouse drag snaps on desktop", async ({ page }) => {
  await page.setViewportSize({ width: 1440, height: 900 });
  await page.goto("/");
  const wheel = page.locator("svg[data-rotation]:visible");
  const box = (await wheel.boundingBox())!;
  const x = box.x + box.width * 0.6;
  const y = box.y + box.width;
  await page.mouse.move(x, y + box.width * 0.25);
  await page.mouse.down();
  await page.mouse.move(x, y - box.width * 0.25, { steps: 10 });
  await expect(wheel).toHaveAttribute("data-gesture-phase", "dragging");
  await page.mouse.up();
  await expect(page).toHaveURL("/resume");
});

test("touch cancellation restores the route and permits another drag", async ({ page }) => {
  await page.goto("/");
  const wheel = page.locator("svg[data-rotation]:visible");
  const sector = wheel.locator('a[href="/resume"] > path');
  const box = (await wheel.boundingBox())!;
  // Synthetic events exercise the fallback path on both engines. They do
  // not create native pointer capture or emulate Safari's gesture handling.
  async function touch(type: string, degrees: number) {
    const angle = degrees * Math.PI / 180;
    await sector.dispatchEvent(type, {
      pointerId: 42,
      pointerType: "touch",
      isPrimary: true,
      button: 0,
      clientX: box.x + box.width * (0.5 + 0.33 * Math.cos(angle)),
      clientY: box.y + box.height + box.width * 0.33 * Math.sin(angle),
    });
  }

  await touch("pointerdown", -112.5);
  await touch("pointermove", -150);
  await expect(wheel).toHaveAttribute("data-gesture-phase", "dragging");
  await touch("pointercancel", -150);
  await expect(wheel).toHaveAttribute("data-gesture-phase", "idle");
  await expect(wheel).toHaveAttribute("data-rotation", "0");
  await expect(page).toHaveURL("/");

  await touch("pointerdown", -112.5);
  await touch("pointermove", -157.5);
  await touch("pointerup", -157.5);
  await expect(page).toHaveURL("/resume");
});

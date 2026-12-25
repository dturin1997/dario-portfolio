import { expect, test } from "@playwright/test";

test.use({ hasTouch: true, reducedMotion: "reduce" });

for (const [width, height] of [[390, 844], [844, 390]]) {
  test(`bottom tape loops in both directions at ${width}×${height}`, async ({ page }) => {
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

test("cancelled movement returns to the same page", async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto("/");
  const tape = page.getByRole("navigation", { name: "Primary navigation" });
  const current = tape.locator('a[aria-current="page"]');
  const before = (await current.boundingBox())!;
  for (const [type, clientX] of [
    ["pointerdown", 170], ["pointermove", 100], ["pointercancel", 100],
  ] as const) {
    await tape.dispatchEvent(type, { pointerId: 8, pointerType: "touch", isPrimary: true, clientX, button: 0 });
    if (type === "pointermove") expect((await current.boundingBox())!.x).toBeLessThan(before.x);
  }
  expect((await current.boundingBox())!.x).toBeCloseTo(before.x);
  await expect(page).toHaveURL("/");
});

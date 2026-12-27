import { expect, test } from "@playwright/test";

test("wheel angle controls both route layers before snapping", async ({ page }) => {
  await page.goto("/", { waitUntil: "networkidle" });
  const wheel = page.locator("svg[data-rotation]:visible");
  const box = (await wheel.boundingBox())!;
  async function rotate(degrees: number) {
    const angle = degrees * Math.PI / 180;
    await page.mouse.move(
      box.x + box.height * 0.33 * Math.cos(angle),
      box.y + box.height * (0.5 + 0.33 * Math.sin(angle)),
      { steps: 4 },
    );
  }
  await rotate(-22.5);
  await page.mouse.down();
  await rotate(-50);
  const incoming = page.locator(".route-preview > div");
  await expect(incoming).toContainText("TIVIT");
  const progress = -Number(await wheel.getAttribute("data-rotation")) / 45;
  expect(progress).toBeGreaterThan(0.5);
  expect(progress).toBeLessThan(1);
  expect(await incoming.evaluate(node => Number(getComputedStyle(node).opacity))).toBeCloseTo(progress);
  expect(await page.locator("[data-route-live]").evaluate(
    node => Number(getComputedStyle(node).opacity),
  )).toBeCloseTo(1 - progress);
  const outgoingBox = (await page.locator("[data-route-live]").boundingBox())!;
  const incomingBox = (await incoming.boundingBox())!;
  // WebKit rounds transformed bounds independently to fractional CSS pixels.
  const gap = incomingBox.x - outgoingBox.x - outgoingBox.width;
  const gutter = await page.locator(".app-shell").evaluate(el => parseFloat(getComputedStyle(el).paddingLeft));
  expect(Math.abs(gap - gutter)).toBeLessThan(1);
  await expect(page).toHaveURL("/");
  await page.mouse.up();
  await expect(page).toHaveURL("/resume");
  await expect(wheel).toHaveAttribute("data-rotation", "-45");
  await expect(incoming).toHaveCount(0);
});

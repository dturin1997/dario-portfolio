import { expect, test } from "@playwright/test";

for (const [path, selector, previous] of [
  ["/", 'main a[href="/resume"]', "/contact"],
  ["/resume", "main a[download]", "/"],
  ["/projects", "article h2 a", "/resume"],
  ["/projects", "main button", "/resume"],
  ["/contact", "address a", "/projects"],
  ["/contact", "textarea", "/projects"],
  ["/es", "main a[download]", "/es#contacto"],
]) {
  test("mouse drag from " + selector + " on " + path, async ({ page }) => {
    await page.goto(path, { waitUntil: "networkidle" });
    const target = page.locator(selector).first();
    await target.scrollIntoViewIfNeeded();
    const box = (await target.boundingBox())!;
    const x = box.x + Math.min(box.width / 2, 40);
    const y = box.y + Math.min(box.height / 2, 16);
    await page.mouse.move(x, y);
    await page.mouse.down();
    await page.mouse.move(x + 155, y + 3, { steps: 10 });
    await expect(page.locator(".route-preview > *")).toHaveCount(1);
    await page.mouse.up();
    await expect(page).toHaveURL(previous);
  });
}

test("dragging heading text selects it without changing routes", async ({ page }) => {
  await page.goto("/", { waitUntil: "networkidle" });
  const heading = page.locator("main h1").first();
  const box = (await heading.boundingBox())!;
  await page.mouse.move(box.x + 2, box.y + box.height / 2);
  await page.mouse.down();
  await page.mouse.move(box.x + 150, box.y + box.height / 2, { steps: 10 });
  await page.mouse.up();
  expect(await page.evaluate(() => getSelection()?.toString().length)).toBeGreaterThan(1);
  await expect(page.locator(".route-preview > *")).toHaveCount(0);
  await expect(page).toHaveURL("/");
});

import { expect, test } from "@playwright/test";

test.use({ viewport: { width: 390, height: 844 }, isMobile: true, hasTouch: true });

test("near-edge card swipes navigate both ways and title taps still open the project", async ({ page, browserName }) => {
  test.skip(browserName !== "chromium", "Native touch movement requires CDP");
  await page.goto("/projects", { waitUntil: "networkidle" });
  const session = await page.context().newCDPSession(page);
  const title = page.locator("article h2 a").first();
  const href = await title.getAttribute("href");
  for (const [direction, destination] of [[1, "/resume"], [-1, "/contact"]] as const) {
    await title.evaluate(el => el.scrollIntoView({ block: "center", behavior: "instant" }));
    const box = (await title.boundingBox())!;
    // Swipe from the title link on the left and the card margin on the right.
    const start = direction === 1 ? box.x + 6 : 360;
    for (let i = 0; i <= 8; i++) {
      await session.send("Input.dispatchTouchEvent", {
        type: i ? "touchMove" : "touchStart",
        touchPoints: [{ x: start + direction * i * 20, y: box.y + 12 }],
      });
    }
    await session.send("Input.dispatchTouchEvent", { type: "touchEnd", touchPoints: [] });
    await expect(page).toHaveURL(destination);
    await page.goBack();
    await expect(page).toHaveURL("/projects");
    await expect(title).toBeVisible();
  }
  await title.evaluate(el => el.scrollIntoView({ block: "center", behavior: "instant" }));
  await title.tap();
  await expect(page).toHaveURL(href!);
});

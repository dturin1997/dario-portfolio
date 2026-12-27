import { expect, test } from "@playwright/test";

test.use({ viewport: { width: 390, height: 844 }, hasTouch: true, isMobile: true });

test("contact links and form fields accept repeated horizontal swipes", async ({ page, browserName }) => {
  test.skip(browserName !== "chromium", "Native touch movement requires CDP");
  const session = await page.context().newCDPSession(page);
  async function swipe(selector: string, dx: number) {
    const target = page.locator(selector).first();
    await target.evaluate(el => el.scrollIntoView({ block: "center", behavior: "instant" }));
    const box = (await target.boundingBox())!;
    for (let i = 0; i <= 8; i++) {
      await session.send("Input.dispatchTouchEvent", {
        type: i ? "touchMove" : "touchStart",
        touchPoints: [{ x: box.x + box.width / 2 + dx * i / 8, y: box.y + box.height / 2 }],
      });
    }
    await session.send("Input.dispatchTouchEvent", { type: "touchEnd", touchPoints: [] });
  }

  await page.goto("/contact", { waitUntil: "networkidle" });
  await swipe("address a", 40);
  await swipe("address a", 150);
  await expect(page).toHaveURL("/projects");

  await page.goBack();
  await expect(page).toHaveURL("/contact");
  await expect(page.locator("form")).toBeVisible();
  // Exercise an editable field without configuring or submitting email.
  await page.locator("fieldset").evaluate(field => field.removeAttribute("disabled"));
  const input = page.locator('input[name="name"]');
  await input.evaluate(el => el.scrollIntoView({ block: "center", behavior: "instant" }));
  await input.tap();
  await expect(input).toBeFocused();
  await input.fill("Unsent draft");
  await swipe('input[name="name"]', -150);
  await expect(page.locator(".route-preview > *")).toHaveCount(0);
  await expect(input).toHaveValue("Unsent draft");
  await input.blur();
  await swipe("textarea", -45);
  await swipe("textarea", -150);
  await expect(page).toHaveURL("/");
});

test("a contact label supports both horizontal swipes and taps", async ({ page }) => {
  await page.goto("/contact", { waitUntil: "networkidle" });
  const label = page.locator("form label").first();
  await label.scrollIntoViewIfNeeded();
  const box = (await label.boundingBox())!;
  // WebKit automation supports touch taps but needs synthetic pointer moves.
  for (const [type, x] of [["pointerdown", 200], ["pointermove", 60], ["pointerup", 60]] as const) {
    await label.dispatchEvent(type, {
      isPrimary: true, pointerType: "touch", pointerId: 15,
      clientX: x, clientY: box.y + 5, button: 0,
    });
  }
  await expect(page).toHaveURL("/");
  await page.goBack();
  await expect(page).toHaveURL("/contact");
  await expect(page.locator("form")).toBeVisible();
  await page.locator("fieldset").evaluate(field => field.removeAttribute("disabled"));
  await label.tap({ position: { x: 16, y: 10 } });
  await expect(label.locator("input")).toBeFocused();
});

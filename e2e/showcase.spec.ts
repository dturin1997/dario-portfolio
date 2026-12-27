import { expect, test } from "@playwright/test";
import AxeBuilder from "@axe-core/playwright";

for (const path of ["/es", "/projects/inventory-reservations"]) {
  test(path + " fits small screens and exposes share metadata", async ({ page }) => {
    await page.setViewportSize({ width: 320, height: 640 });
    await page.goto(path);
    const image = await page.locator('meta[property="og:image"]').getAttribute("content");
    expect(image).toMatch(/^https:\/\/djturin\.dev\/share\//);
    expect((await page.request.get(new URL(image!).pathname)).status()).toBe(200);
    expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(320);
    expect((await new AxeBuilder({ page }).withTags(["wcag2a", "wcag2aa", "wcag21aa"]).analyze()).violations).toEqual([]);
  });
}

test("the inventory walkthrough shows both outcomes and offers SQL", async ({ page }) => {
  await page.goto("/projects/inventory-reservations");
  const a = page.getByRole("button", { name: /Order A/ });
  const b = page.getByRole("button", { name: /Order B/ });
  await a.click();
  await b.click();
  await expect(page.getByRole("status")).toContainText("2 of 5 units left. Order B rejected");
  await page.getByRole("button", { name: "Reset" }).click();
  await b.click();
  await expect(page.getByRole("status")).toContainText("1 of 5 units left. Order B reserved");
  const script = await page.request.get("/projects/inventory.sql");
  expect(await script.text()).toContain("PROCEDURE reserve_stock");
});

test("Spanish profile includes localized contact fields and language links", async ({ page }) => {
  await page.goto("/");
  await page.locator("main").getByText("Español").click();
  await expect(page).toHaveURL("/es");
  await expect(page.getByLabel("Correo electrónico")).toBeVisible();
  await expect(page.getByRole("button", { name: "Enviar mensaje" })).toBeVisible();
  await expect(page.locator("main").getByText("English")).toHaveAttribute("href", "/");
});

for (const width of [390, 1440]) {
  test(`Spanish navigation keeps the visitor on the translated page at ${width}px`, async ({ page }) => {
    await page.setViewportSize({ width, height: 844 });
    await page.goto("/es");
    const nav = page.getByRole("navigation", { name: "Navegación principal" });
    if (width < 1024) await page.getByRole("button", { name: "Menú" }).click();
    await nav.getByRole("link", { name: "Contacto" }).focus();
    await page.keyboard.press("Enter");
    await expect(page).toHaveURL("/es#contacto");
    const links = width < 1024 ? page.locator("dialog") : nav;
    await expect(links.locator('[aria-current="page"]')).toHaveAttribute("href", "#contacto");
    await page.goBack();
    await expect(links.locator('[aria-current="page"]')).toHaveAttribute("href", "#perfil");
  });
}

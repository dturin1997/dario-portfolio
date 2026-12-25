import { expect, test } from "@playwright/test";
import { readFile } from "node:fs/promises";

test("read the resume and download the original PDF", async ({ page }) => {
  await page.goto("/");
  await page.getByRole("link", { name: "View resume" }).click();
  await expect(page).toHaveURL("/resume");
  await expect(page.getByText("TIVIT", { exact: true })).toBeVisible();
  await page.getByText("Additional experience").click();
  await expect(page.getByText(/Kelvion/)).toBeVisible();
  const path = "/Dario-Turin-Resume.pdf";
  await expect(page.getByRole("link", { name: "View PDF" })).toHaveAttribute("href", path);
  const attachment = await page.request.get(path + "?download=1");
  expect(attachment.headers()["content-disposition"]).toContain("attachment");
  expect((await page.request.get(path)).headers()["content-disposition"]).toBeUndefined();
  const download = page.waitForEvent("download");
  await page.getByRole("link", { name: "Download PDF" }).click();
  const file = await download;
  expect(file.suggestedFilename()).toBe(path.slice(1));
  expect((await readFile(await file.path())).equals(await readFile("public" + path))).toBe(true);
});

test("mobile contact links use the approved addresses", async ({ page }) => {
  await page.setViewportSize({ width: 320, height: 568 });
  await page.goto("/contact");
  await expect(page.getByRole("link", { name: /Email/ })).toHaveAttribute("href", "mailto:dj.turin@hotmail.com");
  await expect(page.getByRole("link", { name: /Phone/ })).toHaveAttribute("href", "tel:+19188550180");
  expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(320);
});

test("the portrait loads beside the introduction on phones and desktops", async ({ page }) => {
  await page.goto("/");
  const photo = page.getByRole("img", { name: "Portrait of Dario Turin" });
  for (const width of [320, 390, 768, 1024, 1440]) {
    await page.setViewportSize({ width, height: 800 });
    await photo.evaluate(image => (image as HTMLImageElement).decode());
    const box = (await photo.boundingBox())!;
    expect(box.width).toBeGreaterThan(60);
    expect(box.height).toBeCloseTo(box.width, 0);
    expect(box.x + box.width).toBeLessThanOrEqual(width);
    expect(box.y + box.height).toBeLessThan(800);
  }
});

test("contact offers a message form without requiring a mail service", async ({ page }) => {
  await page.goto("/contact");
  const form = page.getByRole("form", { name: "Send a message" });
  await expect(form).toBeVisible();
  for (const name of ["Name", "Email", "Subject", "Message"]) {
    await expect(form.getByLabel(name, { exact: true })).toHaveAttribute("required", "");
  }
  await expect(form.getByRole("button", { name: /Open email app|Send message/ })).toBeVisible();
});

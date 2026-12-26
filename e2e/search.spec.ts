import { expect, test } from "@playwright/test";

test("public search listings have distinct metadata and canonical URLs", async ({ page, request }) => {
  const origin = "https://djturin.dev";
  const robots = await request.get("/robots.txt");
  expect(await robots.text()).toContain(`Sitemap: ${origin}/sitemap.xml`);
  const xml = await (await request.get("/sitemap.xml")).text();
  const urls = Array.from(xml.matchAll(/<loc>([^<]+)<\/loc>/g), match => match[1]);
  expect(urls).toEqual(expect.arrayContaining(["/", "/resume", "/projects", "/contact",
    "/projects/instaverse", "/projects/best-online-shop", "/projects/portfolio"].map(path => origin + path)));

  const descriptions = new Set<string>();
  const titles = new Set<string>();
  for (const url of urls) {
    expect(new URL(url).origin).toBe(origin);
    await page.goto(new URL(url).pathname);
    await expect(page.locator('link[rel="canonical"]')).toHaveAttribute("href", url);
    await expect(page.locator('meta[property="og:url"]')).toHaveAttribute("content", url);
    await expect(page).toHaveTitle(/Dario Turin/);
    titles.add(await page.title());
    const description = await page.locator('meta[name="description"]').getAttribute("content");
    expect(description).toBeTruthy();
    descriptions.add(description!);
  }
  expect(descriptions.size).toBe(urls.length);
  expect(titles.size).toBe(urls.length);
});

test("profile and hiring links identify the developer and lead to contact", async ({ page }) => {
  await page.goto("/");
  const data = JSON.parse(await page.locator('script[type="application/ld+json"]').innerText());
  expect(data["@graph"]).toContainEqual(expect.objectContaining({
    "@type": "ProfilePage",
    mainEntity: expect.objectContaining({ name: "Dario Turin", jobTitle: "Software & Database Developer" }),
  }));
  for (const path of ["/", "/resume", "/projects/instaverse"]) {
    await page.goto(path);
    await page.getByRole("link", { name: /a role/ }).click();
    await expect(page).toHaveURL("/contact");
  }
});

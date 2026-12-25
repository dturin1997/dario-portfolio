import { defineConfig } from "@playwright/test";

const baseURL = "http://127.0.0.1:3100";

export default defineConfig({
  testDir: "./e2e",
  workers: 2,
  use: { baseURL, trace: "retain-on-failure" },
  projects: (["chromium", "webkit"] as const).flatMap((browserName) => {
    const launchOptions = browserName === "chromium"
      ? { executablePath: process.env.CHROMIUM_PATH }
      : {};
    return [
      {
        name: browserName,
        use: { browserName, launchOptions, viewport: { width: 1440, height: 900 } },
      },
      {
        name: browserName + "-mobile",
        testMatch: "**/portfolio.spec.ts",
        use: {
          browserName, launchOptions, isMobile: true, hasTouch: true,
          viewport: { width: 390, height: 844 },
        },
      },
    ];
  }),
  webServer: {
    command: "npm run start -- --hostname 127.0.0.1 --port 3100",
    url: baseURL,
  },
});

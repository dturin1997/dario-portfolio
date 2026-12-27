# Dario Turin · Software & Database Developer

[Visit the portfolio](https://www.djturin.dev) · [Browser test configuration](playwright.config.ts) · [Test suite](e2e)

This Next.js and TypeScript portfolio gives visitors four destinations — About, Résumé, Projects and Contact. The navigation changes with the space available.

- On desktop, rotate the wheel to switch sections.
- In short desktop windows, compact links keep the destinations visible.
- On mobile, open the header menu or swipe inward from near either edge to cycle through sections in either orientation.

## Run locally

Use Node.js 24 and npm. Install the locked dependencies from the repository root.

```sh
git clone https://github.com/dturin1997/dario-portfolio.git
cd dario-portfolio
npm ci
npm run dev
```

Open [localhost:3000](http://localhost:3000). Stop the development server before building.

## Verify a change

```sh
npm run lint
npm test
npm run build
npx playwright install chromium webkit
npm run test:e2e
```

Vitest runs once with `npm test`. For interactive development, use `npm run test:watch`.

Playwright starts the production build on port 3100. Leave that port free and rebuild after source changes. Chromium and WebKit run at 1440 × 900. The mobile projects run `portfolio.spec.ts` at 390 × 844 with touch enabled. Failed runs retain traces.

For a manual check, navigate to Projects, refresh, then use Back and Forward. Confirm that the highlighted destination matches the URL and visible content. Repeat on a physical phone in portrait and landscape.

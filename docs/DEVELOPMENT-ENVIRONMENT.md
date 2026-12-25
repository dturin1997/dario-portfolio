# Development environment

Use Node.js 24 and npm. Preserve package-lock.json. In Codex Cloud select the repository and migration branch for the task, and configure the environment setup script as `bash scripts/codex-setup.sh` (or use its contents if the checkout is not yet available). Dependency installation requires registry access during setup. Agent internet access can remain disabled unless a task requires it.

Run `bash scripts/verify.sh` after setup and after implementation. It stops on the first failing check; diagnose and rerun. For local Windows PowerShell use `npm ci`, `npm run lint`, `npx --no-install tsc --noEmit`, `npm test`, `npm run build` in order, checking exit codes. Start development with `npm run dev`; serve a successful production build with `npm run start`.

No production secrets are required for the baseline. Do not commit credentials. Cloud environment settings and successful execution must be verified separately; these scripts alone do not provision a cloud environment.

## Browser and component tests

Use Node 24.15 or later in the 24.x line. After setup, run
`bash scripts/verify.sh` for lint, TypeScript, Vitest and a production build.
Vitest runs the existing rotation and gesture logic tests in Node and the
React Testing Library wheel tests in jsdom.

Install Chromium and WebKit with `npx playwright install --with-deps chromium webkit`
(Linux system packages may require administrator access). Run `npm run test:e2e`
after each fresh build. Playwright starts and stops the production server on
127.0.0.1 port 3100. Use `npm run test:e2e -- --project=webkit-mobile` to
run one project. Open a failure trace with `npx playwright show-trace <trace.zip>`
using the path printed by Playwright.

Desktop and mobile projects check all four routes, navigation, history and
responsive layout. Chromium mobile uses emulated touch for dragging.
WebKit mobile uses touch for taps and mouse input for dragging.
Neither verifies physical iPhone dragging or visual sharpness.
Axe checks WCAG A and AA rules through 2.2. Manual review is still required
for conformance, including keyboard usability, focus visibility and reading order.

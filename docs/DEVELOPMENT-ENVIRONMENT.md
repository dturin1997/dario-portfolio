# Development environment

Use Node.js 24 and npm. Preserve package-lock.json. In Codex Cloud select the repository and migration branch for the task, and configure the environment setup script as `bash scripts/codex-setup.sh` (or use its contents if the checkout is not yet available). Dependency installation requires registry access during setup. Agent internet access can remain disabled unless a task requires it.

Run `bash scripts/verify.sh` after setup and after implementation. It stops on the first failing check; diagnose and rerun. For local Windows PowerShell use `npm ci`, `npm run lint`, `npx --no-install tsc --noEmit`, `npm test`, `npm run build` in order, checking exit codes. Start development with `npm run dev`; serve a successful production build with `npm run start`.

No production secrets are required for the baseline. Do not commit credentials. Cloud environment settings and successful execution must be verified separately; these scripts alone do not provision a cloud environment. Browser and accessibility testing are subsequent work.

After setup, run `npx playwright install --with-deps chromium webkit` once. Run `npm run e2e` after a successful production build. Playwright starts Next.js on loopback port 3100. Where downloads are restricted, use `CHROMIUM_PATH=/usr/bin/chromium npm run e2e -- --project=chromium` with a compatible system browser. This skips WebKit.

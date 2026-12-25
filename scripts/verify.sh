#!/usr/bin/env bash
set -euo pipefail
cd "$(dirname "$0")/.."
npm run lint
npx --no-install next typegen
npx --no-install tsc --noEmit
npm test
npm run build

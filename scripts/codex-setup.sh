#!/usr/bin/env bash
set -euo pipefail
cd "$(dirname "$0")/.."
node --version
npm --version
node -e 'if (Number(process.versions.node.split(".")[0]) !== 24) { console.error("Use Node.js 24"); process.exit(1) }'
npm ci

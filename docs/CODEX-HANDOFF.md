# Codex development handoff

Start tasks from chore/codex-migration until its changes are approved and integrated into the intended development base. Read AGENTS.md, ROADMAP.md, KNOWN-ISSUES.md, DESIGN-REFERENCES.md and DEVELOPMENT-ENVIRONMENT.md. Inspect current Git state; do not reset existing work.

## Execution priorities
1. Establish a verified baseline with bash scripts/codex-setup.sh and bash scripts/verify.sh. Inspect CI results and fix failures.
2. Add compatible Playwright Chromium/WebKit, component and axe accessibility coverage; integrate into CI.
3. Verify the rotating wheel on desktop and the header menu and horizontal swipes on mobile in portrait and landscape. Keep physical iPhone acceptance open until the owner verifies the gestures.
4. Complete About Me and Resume using approved content and assets.
5. Implement projects catalog, filters, detail routes and database case studies.
6. Complete contact links and secure email form; defer credentials-dependent functionality if necessary.
7. Perform integrated responsive, accessibility and production-build verification and prepare preview release.

Work in focused, independently reviewable tasks and branches. Implement, test, diagnose and iterate without requesting routine confirmations. Use actual test evidence. Commit changes and prepare pull requests where supported; target the current approved development base, not main by default. Never merge, force-push or release production without owner approval. Report changes, tests, blockers, commit/PR and next task. Do not claim to continue working after the task ends.

## Outstanding migration checks
- Codex Cloud runtime and dependency installation not yet verified.
- CI workflow committed; successful run not yet verified.
- Original 14 design references remain private; Codex access not confirmed.
- Approved resume PDF and personal assets require explicit publication approval.
- Browser/component/accessibility tests remain to be implemented.

Owner handles personal content, credentials, paid services, major redesign approval, physical iPhone verification and production release approval. Continue independent work not blocked by these items.

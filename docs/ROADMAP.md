# Development roadmap

Baseline: migration from feature/semi-wheel-navigation commit 4f80357. Repository inspection on 2026-12-25. Git is authoritative; update statuses after actual verification.

| Milestone | Status | Remaining work |
| --- | --- | --- |
| 1 Setup, layout, design system | Implemented | Regression checks |
| 2 Desktop wheel and infinite-loop mobile bottom ribbon | Partial | Verify dragging and snapping on a physical phone in both orientations |
| 3 About Me | Implemented | Review portrait and biography in preview |
| 4 Resume | Implemented | Keep HTML and the approved ATS PDF synchronized |
| 5 Projects | Partial | Approved database case studies, diagrams and results |
| 6 Contact | Partial | Configure Turnstile and Resend, verify delivery |
| 7 Testing and deployment | Partial | Physical device testing, preview review and approved production release |

The catalog includes Instaverse, Best Online Shop and the portfolio itself. The project data model accepts diagrams, Oracle SQL, PL/SQL, schemas and plans. Keep unpublished work out of the catalog. The contact form uses server-side delivery and stays disabled until configured. See DEVELOPMENT-ENVIRONMENT.md for browser testing and contact configuration.

## Remaining checks

1. Review the draft changes in dependency order. Confirm the combined preview at phone and desktop sizes.
2. Check bottom ribbon swiping and snapping on a physical iPhone (KNOWN-ISSUES.md).
3. Add approved project assets. Only the ATS PDF is approved for public download.
4. Configure a preview-only email integration and verify delivery to an approved inbox.
5. Repeat production verification and browser tests before requesting release approval.

Use AGENTS.md for development policies and DESIGN-REFERENCES.md for visual guidance. Original images are private and not yet confirmed accessible to Codex. Do not invent missing assets or professional details. Keep each PR focused and report verification evidence.

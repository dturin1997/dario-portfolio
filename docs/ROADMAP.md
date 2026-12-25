# Development roadmap

Baseline: migration from feature/semi-wheel-navigation commit 4f80357. Repository inspection on 2026-12-25. Git is authoritative; update statuses after actual verification.

| Milestone | Status | Remaining work |
| --- | --- | --- |
| 1 Setup, layout, design system | Implemented | Regression checks |
| 2 Semi-wheel navigation | Partial | Verify drag and sharpness on physical iPhone after capture and backdrop changes |
| 3 About Me | Partial | Approved photo, expanded biography and career goals |
| 4 Resume | Partial | Approved work history, education, credentials and PDF file |
| 5 Projects | Partial | Approved database case studies, diagrams and results |
| 6 Contact | Partial | Confirm LinkedIn, configure Turnstile and Resend, verify delivery |
| 7 Testing and deployment | Partial | Physical device testing, preview review and approved production release |

The catalog documents the portfolio itself. The project data model accepts diagrams, Oracle SQL, PL/SQL, schemas and plans. Keep unpublished work out of the catalog. The resume and contact pages hide unconfigured features. See DEVELOPMENT-ENVIRONMENT.md for browser testing and contact configuration.

## Remaining checks

1. Review the draft changes in dependency order. Confirm the combined preview at phone and desktop sizes.
2. Check touch and sharpness on a physical iPhone (KNOWN-ISSUES.md).
3. Add approved professional material, test the actual PDF and review profile links.
4. Configure a preview-only email integration and verify delivery to an approved inbox.
5. Repeat production verification and browser tests before requesting release approval.

Use AGENTS.md for development policies and DESIGN-REFERENCES.md for visual guidance. Original images are private and not yet confirmed accessible to Codex. Do not invent missing assets or professional details. Keep each PR focused and report verification evidence.

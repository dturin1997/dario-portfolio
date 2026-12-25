# Development roadmap

Baseline: migration from feature/semi-wheel-navigation commit 4f80357. Repository inspection on 2026-12-25. Git is authoritative; update statuses after actual verification.

| Milestone | Status | Remaining work |
| --- | --- | --- |
| 1 Setup, layout, design system | Implemented | Regression checks |
| 2 Semi-wheel navigation | Partial | Resolve iPhone defects, verify gestures, keyboard, history and reduced motion |
| 3 About Me | Basic | Approved biography, photo, skills, objectives and links |
| 4 Resume | Placeholder | Approved HTML content and PDF viewing/download |
| 5 Projects | Placeholder | Typed catalog, filters, cards, dynamic details and database case studies |
| 6 Contact | Basic | Verify links; add secure form when credentials available |
| 7 Testing and deployment | Partial | CI, browser/accessibility tests, preview and approved production release |

Existing home page has introductory heading, architectural illustration, projects CTA and development focus cards. Resume and Projects use SectionPlaceholder. Contact has location and social links. Shared shell and tokens exist. Semi-wheel geometry, rotation, gestures and unit tests exist on migration branch. Previous session reported 96 rotation tests; this is historical, not a fresh test result.

## Execution order
1. Establish baseline: npm ci, npm run lint, npx tsc --noEmit, npm test, npm run build. Record actual results and environment blockers.
2. Investigate known navigation bugs (see KNOWN-ISSUES.md). Preserve working navigation; do not block all other work on physical device verification.
3. Complete About Me and Resume with approved content.
4. Implement project catalog and case studies using verified data.
5. Complete contact links and secure form; defer email delivery if credentials unavailable.
6. Add CI and browser/accessibility coverage incrementally; deploy previews and request production approval.

Use AGENTS.md for development policies and DESIGN-REFERENCES.md for visual guidance. Original images are private and not yet confirmed accessible to Codex. Do not invent missing assets or professional details. Keep each PR focused and report verification evidence.

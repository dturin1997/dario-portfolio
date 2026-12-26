# Checking Google Search after a release

The production origin is https://djturin.dev. Each published project in the catalog gets its own canonical page and sitemap entry. Keep page descriptions distinct and use only experience documented in the resume or project sources.

## Release checks

1. Check /robots.txt and /sitemap.xml on production. The sitemap should contain only public HTML pages on the production domain. The resume PDF remains downloadable.
2. Inspect the source of the home, resume, projects and contact pages. Verify the title, description and canonical URL before JavaScript runs. Keep previews out of the index.
3. In [Google Search Console](https://search.google.com/search-console), select the verified property for djturin.dev. Submit https://djturin.dev/sitemap.xml in Sitemaps after the first release.
4. Use URL Inspection on the homepage. Compare the last crawl, indexed HTML and Google-selected canonical with the live test. Request indexing once for updated priority pages. Allow time for a recrawl.
5. In Performance, compare two equal periods after indexing. Separate name and domain searches from searches such as “Tulsa software developer” and “ASP.NET Core developer”. Check impressions, clicks and click-through rate by query and landing page. Compare with actual recruiter inquiries separately. Search Console cannot attribute an individual email to a search.

Google generates [title links](https://developers.google.com/search/docs/appearance/title-link), [snippets](https://developers.google.com/search/docs/appearance/snippet) and [sitelinks](https://developers.google.com/search/docs/appearance/sitelinks) automatically. Results can differ by query and language.

## Portfolio assets and measurement

- The English profile and /es reference each other as language alternatives. The Spanish overview links to English technical details and the original PDF.
- Regenerate the 1200 × 630 social JPEGs with `node scripts/share-cards.mjs` after installing Playwright Chromium, or point CHROMIUM_PATH at a local Chromium executable. Add a matching JPEG when adding a project slug. Preview images are static and do not load as page content.
- Project screenshots are WebP captures of the public demos. Keep user posts, private accounts and customer data out of future captures.
- Vercel Web Analytics runs only on production. The pageview filter drops unknown paths, hashes, query strings, custom events and visits with Do Not Track or Global Privacy Control enabled. Do not add form data to analytics. Review counts in Vercel under Analytics, within the Hobby plan allowance.
- Monitor actual Core Web Vitals in Search Console once sufficient field data is available. Local browser timings vary with host load.

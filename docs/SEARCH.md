# Checking Google Search after a release

The production origin is https://djturin.dev. Each published project in the catalog gets its own canonical page and sitemap entry. Keep page descriptions distinct and use only experience documented in the resume or project sources.

## Release checks

1. Check /robots.txt and /sitemap.xml on production. The sitemap should contain only public HTML pages on the production domain. The resume PDF remains downloadable.
2. Inspect the source of the home, resume, projects and contact pages. Verify the title, description and canonical URL before JavaScript runs. Keep previews out of the index.
3. In [Google Search Console](https://search.google.com/search-console), select the verified property for djturin.dev. Submit https://djturin.dev/sitemap.xml in Sitemaps after the first release.
4. Use URL Inspection on the homepage. Compare the last crawl, indexed HTML and Google-selected canonical with the live test. Request indexing once for updated priority pages. Allow time for a recrawl.
5. In Performance, compare two equal periods after indexing. Separate name and domain searches from searches such as “Tulsa software developer” and “ASP.NET Core developer”. Check impressions, clicks and click-through rate by query and landing page. Compare with actual recruiter inquiries separately. Search Console cannot attribute an individual email to a search.

Google generates [title links](https://developers.google.com/search/docs/appearance/title-link), [snippets](https://developers.google.com/search/docs/appearance/snippet) and [sitelinks](https://developers.google.com/search/docs/appearance/sitelinks) automatically. Results can differ by query and language.

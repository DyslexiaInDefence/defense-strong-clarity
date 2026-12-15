# Project architecture

- Keep lived-story additions in the shared story registry and layout, with optional per-story heading and portrait-position settings so existing stories retain their presentation.

- Scope inner-page canvas, white content-surface overrides and any muted-text contrast correction centrally through Layout's `data-inner-page` marker in global CSS, with light-mode-only selectors; keep homepage, site chrome and dark tokens unchanged.

- Centralise Armed Forces Covenant licence exclusions in `CovenantPledgeBand`; route-aware rendering prevents the licensed mark appearing near funding or sponsorship content.
- Keep homepage evidence counters server-rendered at their final values with client-only, one-shot animation and separate static screen-reader values, so animation never compromises access to the figures.
- Use `src/data/pageDates.ts` as the shared source for Layout dates and SEO dateModified; keep static sitemap lastmod values aligned and tested, and share the evidence reporting period with SourcesSection to prevent conflicting dates.
- Keep the Why We Are Here section and its graphics in `components/whyhere` as one shared component rendered on the homepage, reusing evidence motion primitives, so the argument has one home and the retired standalone page stays untouched until deletion.
- Stage hidden pages with local noindex head metadata and no discovery entries; once public, route head metadata through `pageHead` and `seo.ts` like every live page, so titles, canonicals and dates have one source.
- Give each page that draws its own page trail an entry in `src/data/pageBreadcrumbs.ts` and draw new trails with `PageTrail` from that entry; Layout skips the automatic trail for those pages, `pageHead` adds BreadcrumbList data after the page's Article or WebPage data, and tests pin it to the visible trail, so structured data never drifts from what visitors see.
- Keep Standard Learning Credits figures, form assets, filenames and assessor contact details in `src/pages/support/slcContent.ts`, the single source for the SLC page, and keep them aligned by test with the old SLC page in `src/pages/_old` until it is deleted, so prices and forms have one source to update.
- Keep the menu and footer as single exported link lists (`NAV_LINKS`, `FOOTER_COLUMNS`) with no host, flag or query switching, pinned by test to real non-redirect pages and 44px minimum tap targets, so every visitor sees the same chrome.
- Keep pages replaced at switch-over unrouted and unimported in `src/pages/_old`, each marked for removal, so a rollback is a one-line route change; delete them after Publish 2.
- Map automatic page-trail steps whose own address is a redirect through `CRUMB_TARGETS` in Breadcrumbs, so no internal link depends on a redirect.
- List only real, non-redirect pages in `public/sitemap.xml`, `public/llms.txt`, `src/data/pageDates.ts` and `src/lib/seo.ts`, pinned by test, so redirected addresses are never treated as pages.
- Keep support organisations (logos, links, alt text, short text) and the Support beyond us section lists in `src/data/supportOrganisations.ts`, the single source for the homepage logo grid and the Support beyond us page carousels, so an organisation is updated in one place.

- Set Cache-Control for worker-rendered pages in `src/lib/cacheHeaders.ts` via `src/server.ts`, and for static files in `public/_headers`, pinned by `src/test/cacheHeaders.test.ts`, so pages always revalidate and only hashed assets are immutable.
- Site search indexes `PUBLIC_PAGES` in `src/lib/seo.ts` directly, with synonyms only in `src/data/searchKeywords.ts` (keys pinned to registered pages by test) and MiniSearch lazy-loaded on first open; `/search` stays noindex and out of every discovery list, so search never needs its own page list. Phrase intents live only in `src/data/searchPhrases.ts` and misspellings in `SEARCH_MISSPELLINGS`, both pinned to registered pages by test; spelling correction never touches `PROTECTED` short codes, so ranking rules have one home.
- Pages do not carry a global next steps block; each page links onward in its own content, so Layout renders only the page, then the Last updated line.

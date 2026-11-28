# Site search plan

## What visitors get
A search button in the sticky header. On a phone it opens a full-width search bar under the header; on desktop it opens a search box inline beside the menu. Typing shows up to 6 suggestions (title, one-line description, page type such as "Guide", "Lived experience", "Policy"). Enter opens a full results page at /search?q=... If nothing matches, a plain message offers Get support, Get involved and Partner with us.

## Evaluation of your approach
1. **Index from PUBLIC_PAGES: agreed.** It already holds 48 entries, only real pages (redirects have no entry, pinned by test), and includes /community and /accessibility with `indexable: false`. your-voice.html is not in it. So search reads PUBLIC_PAGES directly, no second page list. Two filters: drop /search itself, and drop any hidden preview pages (they are not in PUBLIC_PAGES today; a test will keep it that way).
2. **Keywords map: agreed, and essential.** Titles and descriptions alone will not separate the Army, Navy and RAF guides. One entry per path, a few words each.
3. **MiniSearch: recommended.** About 7 KB gzipped, built-in fuzzy, prefix and per-field boosts, no dependencies. Fuse.js is the alternative but scores fuzzily on whole strings, so "SLC" style short codes rank less predictably, and it lacks true prefix search. Boosts: title 3, keywords 3, description 1; fuzzy 0.2 (off for terms under 4 letters so "RAF" doesn't match "ref"); prefix on. A normalising step turns "JSP822" into "jsp 822" and lowercases. Titles shown with " | Dyslexia in Defence" removed; the homepage shows as "Home".
4. **UI: agreed**, built in the existing header style and colours, Lexend, 44px tap targets, works with the text-size, dark mode and OpenDyslexic controls. Combobox pattern: arrow keys move through suggestions, Enter opens, Escape closes and returns focus to the search button, results count announced to screen readers. /search is noindex, not in sitemap, llms.txt, pageDates or PUBLIC_PAGES.
5. **No-results logging: see Phase 2 and the questions.**

## Phase 1: core search

Files:
- `package.json`: add `minisearch`.
- `src/data/searchKeywords.ts` (new): `Record<path, string[]>` keywords and synonyms, plus an optional `type` label per page.
- `src/lib/search.ts` (new): builds the index from PUBLIC_PAGES + keywords, strips title suffix, normalises queries, derives page type from the path prefix (/insights → Guide, /lived-experiences → Lived experience, /governance → Policy, /support → Get support, etc.), exports `searchSite(query)`.
- `src/components/SiteSearch.tsx` (new): header button, inline/full-width input, suggestions list, keyboard handling.
- `src/components/Navbar.tsx`: place the search button next to the existing accessibility controls; no change to NAV_LINKS.
- `src/routes/search.tsx` + `src/pages/SearchPage.tsx` (new): results page reading `q` from the URL, local noindex head, no-results block with the three front-door links.
- `src/lib/search.test.ts` (new): every PUBLIC_PAGES path is searchable; every keywords key exists in PUBLIC_PAGES (catches typos and deleted pages); your-voice and /search never appear; fixed expectations: "SLC", "learning credits" → Standard Learning Credits first; "JSP822" and "JSP 822" → policy guides; "army"/"navy"/"raf" → matching Can you join guide first; "civvy street" → Leaving or left service; "dyslexa" (typo) still finds results; nonsense query → empty.
- Existing tests for nav tap targets, sitemap and discovery lists extended to confirm /search stays out of them.
- `AGENTS.md`: rule that search reads PUBLIC_PAGES and keywords live in searchKeywords.ts.

## Keeping it in sync
Search has no page list of its own. A page added to seo.ts appears in search automatically using its title and description. A test fails if a keywords entry points at a page that is not registered, and a second, softer test lists registered pages with no keywords entry so you can see what needs synonyms (I suggest this is a failing test too, so nobody forgets; your call).

## Phase 2: no-results logging
- When a search returns nothing, send `{ query, path }` once (debounced, only on Enter or on the results page, not every keystroke), trimmed to 100 characters. Timestamp is set by the database, not the browser.
- Table `search_misses`: `id`, `query text (≤100)`, `page_path text (≤200)`, `created_at`. Row security on; anonymous insert only, no read for the public.
- **Does it need an edge function?** Not strictly: a direct anonymous insert with tight row rules is safe enough. But a small function is better: it can drop anything that looks like an email or phone number before saving, rate-limit, and guarantee no IP is stored (the database itself never records IP; the function just must not log it). I recommend the function.
- **Privacy notice wording (draft for you to approve):** "If a search on our website finds no results, we keep the words you searched for, the page you searched from and the time. We do not link this to you, and we do not store your IP address. We use it only to improve our pages and remove it after 12 months." 
- **DPIA:** describe the data (free text, potentially personal if someone types their name), purpose (improve content), lawful basis (legitimate interests), minimisation (no IP, no cookies, no identifiers, email/phone stripping), storage location (eu-west-1, Ireland), retention period and deletion method, and who can read it.

## Risks
- **SSR/hydration:** the index is built only in the browser, the first time the search opens, so server and browser HTML match. The /search page renders "Searching…" on the server and fills results after load, avoiding mismatches.
- **Bundle size:** MiniSearch and the index load only when search is first opened (lazy import), so normal page loads gain only the small button. Index of 48 pages is a few KB.
- **SEO/sitemap/redirects:** /search is noindex with no discovery entries; no changes to PUBLIC_PAGES, sitemap, redirects or dates. Search results link only to registered pages, so no result points at a redirect.
- **Cache headers:** /search is a normal page and gets the same no-cache rule.
- **Header space:** at 768px the header is already busy; on tablets the search becomes an icon only.
- **Phase 2:** the survey project is separate from this app's own backend. I can write the table and function code, but I cannot deploy into that project from here unless it is connected to this one (see questions). Free-text queries can contain personal data despite the filter, which is why the DPIA entry matters.

## Credit estimate
Rough estimates only: Phase 1 about 3 to 5 credits, Phase 2 about 1.5 to 2.5 credits. Yes, two phases works well; Phase 1 has no backend changes at all.

## Questions before building
1. Phase 2 storage: the survey uses a separate project that this app cannot manage directly. Options: (a) store search misses in this site's own built-in backend, which I can set up and test fully, also in Ireland region? (I'd confirm the region first); (b) keep it in the survey project, where I supply the SQL and function and you or whoever manages it deploys them. Which do you prefer?
2. Should a page with no keywords entry fail the tests, or just be reported?
3. Retention period for search misses: 12 months OK?
4. Should the header suggestions also appear on the homepage hero, or header only?
5. Page-type labels: happy with Guide, Lived experience, Policy, Get support, Get involved, About, or do you want your own wording?

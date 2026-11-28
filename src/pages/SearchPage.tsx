import { useEffect, useState } from "react";
import { Link, useNavigate, useSearch } from "@tanstack/react-router";
import { Search } from "lucide-react";
import type { SearchResult } from "@/lib/search";
import { loadSearch } from "@/components/SiteSearch";

const FRONT_DOORS = [
  { label: "Get support", to: "/support/start-here", text: "Help if you are serving, joining, leaving or supporting someone." },
  { label: "Get involved", to: "/get-involved", text: "Join the community, share your story or volunteer." },
  { label: "Partner with us", to: "/partner", text: "For employers, defence industry and organisations." },
];

const SearchPage = () => {
  const { q } = useSearch({ from: "/search" });
  const navigate = useNavigate();
  const [text, setText] = useState(q);
  // null until the index has loaded in the browser, so server and first browser render match.
  const [results, setResults] = useState<SearchResult[] | null>(null);

  useEffect(() => setText(q), [q]);
  useEffect(() => {
    let live = true;
    loadSearch().then((m) => live && setResults(m.searchSite(q)));
    return () => { live = false; };
  }, [q]);

  const query = q.trim();

  return (
    <div className="py-12">
      <div className="container mx-auto max-w-3xl px-4">
        <h1 className="mb-6 text-3xl font-bold text-foreground md:text-4xl">Search</h1>
        <form
          role="search"
          onSubmit={(e) => { e.preventDefault(); navigate({ to: "/search", search: { q: text.trim() } }); }}
          className="mb-8 flex gap-2"
        >
          <label htmlFor="search-page-input" className="sr-only">Search Dyslexia in Defence</label>
          <input
            id="search-page-input"
            type="search"
            value={text}
            onChange={(e) => setText(e.target.value)}
            placeholder="Search, for example SLC or leaving"
            className="min-h-12 min-w-0 flex-1 rounded-lg border-2 border-border bg-card px-4 text-base text-foreground placeholder:text-muted-foreground focus-visible:border-primary focus-visible:outline-hidden focus-visible:ring-2 focus-visible:ring-ring"
          />
          <button type="submit" className="inline-flex min-h-12 shrink-0 items-center gap-2 rounded-lg bg-primary px-5 font-semibold text-primary-foreground focus-visible:outline-hidden focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2">
            <Search className="h-5 w-5" aria-hidden="true" />
            Search
          </button>
        </form>

        <div aria-live="polite">
          {!query ? (
            <p className="text-lg text-muted-foreground">Type a word or two to find a page.</p>
          ) : results === null ? (
            <p className="text-lg text-muted-foreground">Searching…</p>
          ) : results.length > 0 ? (
            <>
              <p className="mb-4 text-lg text-foreground">
                {results.length} {results.length === 1 ? "page" : "pages"} found for "{query}"
              </p>
              <ul className="space-y-3">
                {results.map((r) => (
                  <li key={r.path}>
                    <Link to={r.path} className="block rounded-lg border border-border bg-card p-4 transition-colors hover:border-primary focus-visible:outline-hidden focus-visible:ring-2 focus-visible:ring-ring">
                      <span className="block text-xs font-semibold uppercase tracking-wide text-primary">{r.type}</span>
                      <span className="mt-1 block text-lg font-semibold text-foreground">{r.title}</span>
                      <span className="mt-1 block text-muted-foreground">{r.description}</span>
                    </Link>
                  </li>
                ))}
              </ul>
            </>
          ) : (
            <div>
              <p className="text-lg font-semibold text-foreground">No pages match "{query}".</p>
              <p className="mt-2 text-muted-foreground">Try a shorter or different word, or start from one of these:</p>
              <ul className="mt-4 grid gap-3 sm:grid-cols-3">
                {FRONT_DOORS.map((d) => (
                  <li key={d.to}>
                    <Link to={d.to} className="block h-full rounded-lg border border-border bg-card p-4 hover:border-primary focus-visible:outline-hidden focus-visible:ring-2 focus-visible:ring-ring">
                      <span className="block font-semibold text-primary">{d.label}</span>
                      <span className="mt-1 block text-sm text-muted-foreground">{d.text}</span>
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default SearchPage;

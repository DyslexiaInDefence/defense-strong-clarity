import { useEffect, useState } from "react";
import { Link, useNavigate, useSearch } from "@tanstack/react-router";
import { Search } from "lucide-react";
import type { SearchOutcome, SearchResult } from "@/lib/search";
import { loadSearch } from "@/components/SiteSearch";
import SearchRoutes, { GOOD_PLACES } from "@/components/SearchRoutes";

const ResultCard = ({ r, big }: { r: SearchResult; big?: boolean }) => (
  <Link
    to={r.path}
    className={`block rounded-lg border bg-card p-4 transition-colors hover:border-primary focus-visible:outline-hidden focus-visible:ring-2 focus-visible:ring-ring ${big ? "border-2 border-primary" : "border-border"}`}
  >
    <span className="block text-xs font-semibold uppercase tracking-wide text-primary">{r.type}</span>
    <span className={`mt-1 block font-semibold text-foreground ${big ? "text-xl" : "text-lg"}`}>{r.title}</span>
    <span className="mt-1 block text-muted-foreground">{r.description}</span>
  </Link>
);

const SearchPage = () => {
  const { q, exact } = useSearch({ from: "/search" });
  const navigate = useNavigate();
  const [text, setText] = useState(q);
  // null until the index has loaded in the browser, so server and first browser render match.
  const [outcome, setOutcome] = useState<SearchOutcome | null>(null);

  useEffect(() => setText(q), [q]);
  useEffect(() => {
    let live = true;
    loadSearch().then((m) => live && setOutcome(m.runSearch(q, { exact: !!exact })));
    return () => { live = false; };
  }, [q, exact]);

  const query = q.trim();
  const others = outcome?.related.slice(0, 4) ?? [];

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
          ) : outcome === null ? (
            <p className="text-lg text-muted-foreground">Searching…</p>
          ) : (
            <>
              {outcome.correctedTo && (
                <p className="mb-4 text-lg text-foreground">
                  Showing results for "<strong>{outcome.correctedTo}</strong>".{" "}
                  <Link to="/search" search={{ q: query, exact: true }} className="inline-flex min-h-11 items-center font-semibold text-primary underline underline-offset-4">
                    Search instead for "{query}"
                  </Link>
                </p>
              )}
              {outcome.suggestions && (
                <p className="mb-4 text-lg text-foreground">
                  Did you mean:{" "}
                  {outcome.suggestions.map((s, i) => (
                    <span key={s}>
                      <Link to="/search" search={{ q: s }} className="inline-flex min-h-11 items-center font-semibold text-primary underline underline-offset-4">{s}</Link>
                      {i < outcome.suggestions!.length - 1 ? ", " : "?"}
                    </span>
                  ))}
                </p>
              )}
              {outcome.best ? (
                <>
                  <h2 className="mb-3 text-xl font-bold text-foreground">{outcome.clear ? "Best match" : "Top results"}</h2>
                  {outcome.clear ? (
                    <>
                      <ResultCard r={outcome.best} big />
                      {others.length > 0 && (
                        <>
                          <h2 className="mb-3 mt-8 text-xl font-bold text-foreground">Other pages that may help</h2>
                          <ul className="space-y-3">{others.map((r) => <li key={r.path}><ResultCard r={r} /></li>)}</ul>
                        </>
                      )}
                    </>
                  ) : (
                    <ul className="space-y-3">{[outcome.best, ...others].map((r) => <li key={r.path}><ResultCard r={r} /></li>)}</ul>
                  )}
                </>
              ) : (
                <div>
                  <p className="text-lg font-semibold text-foreground">We couldn't find exactly what you were looking for.</p>
                  <h2 className="mb-2 mt-6 text-lg font-bold text-foreground">Good places to start</h2>
                  <ul className="space-y-1">
                    {GOOD_PLACES.map((g) => (
                      <li key={g.to}>
                        <Link to={g.to} className="inline-flex min-h-11 items-center font-semibold text-primary underline underline-offset-4">{g.label}</Link>
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </>
          )}
        </div>

        {query && outcome !== null && (
          <section aria-labelledby="search-routes-heading" className="mt-10 rounded-lg border border-border bg-card p-5">
            <h2 id="search-routes-heading" className="mb-4 text-xl font-bold text-foreground">Can't find what you were looking for?</h2>
            <SearchRoutes />
          </section>
        )}
      </div>
    </div>
  );
};

export default SearchPage;

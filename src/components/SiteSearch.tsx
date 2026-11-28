import { useEffect, useId, useRef, useState } from "react";
import { Search, X } from "lucide-react";
import { useLocation, useNavigate } from "@/lib/router-compat";
import type { SearchResult } from "@/lib/search";

type SearchModule = typeof import("@/lib/search");
let modulePromise: Promise<SearchModule> | null = null;
/** MiniSearch and the index load only the first time search opens. */
export const loadSearch = () => (modulePromise ??= import("@/lib/search"));

const SiteSearch = () => {
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState("");
  const [results, setResults] = useState<SearchResult[]>([]);
  const [active, setActive] = useState(-1);
  const [mod, setMod] = useState<SearchModule | null>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const toggleRef = useRef<HTMLButtonElement>(null);
  const boxRef = useRef<HTMLDivElement>(null);
  const navigate = useNavigate();
  const { pathname } = useLocation();
  const listId = useId();

  useEffect(() => {
    if (!open) return;
    loadSearch().then(setMod);
    inputRef.current?.focus();
  }, [open]);

  useEffect(() => {
    setResults(mod && query.trim() ? mod.searchSite(query, 6) : []);
    setActive(-1);
  }, [query, mod]);

  useEffect(() => {
    setOpen(false);
    setQuery("");
  }, [pathname]);

  useEffect(() => {
    if (!open) return;
    const onDown = (e: MouseEvent) => {
      if (boxRef.current && !boxRef.current.contains(e.target as Node) && !toggleRef.current?.contains(e.target as Node)) setOpen(false);
    };
    document.addEventListener("mousedown", onDown);
    return () => document.removeEventListener("mousedown", onDown);
  }, [open]);

  const close = () => {
    setOpen(false);
    toggleRef.current?.focus();
  };

  const go = (path: string) => {
    setOpen(false);
    navigate(path);
  };

  const onKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "ArrowDown" && results.length) {
      e.preventDefault();
      setActive((i) => (i + 1) % results.length);
    } else if (e.key === "ArrowUp" && results.length) {
      e.preventDefault();
      setActive((i) => (i <= 0 ? results.length - 1 : i - 1));
    } else if (e.key === "Escape") {
      e.preventDefault();
      close();
    } else if (e.key === "Enter") {
      e.preventDefault();
      const picked = results[active];
      if (picked) go(picked.path);
      else if (query.trim()) {
        setOpen(false);
        navigate(`/search?q=${encodeURIComponent(query.trim())}`);
      }
    }
  };

  const showList = open && query.trim().length > 0 && mod;

  return (
    <>
      <button
        ref={toggleRef}
        type="button"
        onClick={() => (open ? close() : setOpen(true))}
        onMouseEnter={() => void loadSearch()}
        aria-expanded={open}
        aria-label={open ? "Close search" : "Search the site"}
        title="Search"
        className={`inline-flex min-h-11 min-w-11 items-center justify-center rounded-lg p-2 transition-colors hover:bg-secondary focus-visible:outline-hidden focus-visible:ring-2 focus-visible:ring-ring ${open ? "bg-secondary text-primary" : "text-foreground/70"}`}
      >
        {open ? <X className="h-5 w-5" aria-hidden="true" /> : <Search className="h-5 w-5" aria-hidden="true" />}
      </button>

      {open && (
        <div
          ref={boxRef}
          role="search"
          className="absolute inset-x-0 top-full z-50 border-b border-border bg-background px-4 py-3 shadow-lg xl:inset-x-auto xl:right-4 xl:mt-2 xl:w-[28rem] xl:rounded-lg xl:border"
        >
          <label htmlFor={`${listId}-input`} className="sr-only">Search Dyslexia in Defence</label>
          <div className="relative">
            <Search className="pointer-events-none absolute left-3 top-1/2 h-5 w-5 -translate-y-1/2 text-muted-foreground" aria-hidden="true" />
            <input
              ref={inputRef}
              id={`${listId}-input`}
              type="search"
              role="combobox"
              aria-expanded={!!showList && results.length > 0}
              aria-controls={`${listId}-list`}
              aria-autocomplete="list"
              aria-activedescendant={active >= 0 ? `${listId}-opt-${active}` : undefined}
              autoComplete="off"
              enterKeyHint="search"
              placeholder="Search, for example SLC or leaving"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              onKeyDown={onKeyDown}
              className="min-h-12 w-full rounded-lg border-2 border-border bg-card py-2 pl-11 pr-3 text-base text-foreground placeholder:text-muted-foreground focus-visible:border-primary focus-visible:outline-hidden focus-visible:ring-2 focus-visible:ring-ring"
            />
          </div>
          <p className="sr-only" aria-live="polite">
            {showList ? (results.length ? `${results.length} results. Use the up and down arrows to choose.` : "No results.") : ""}
          </p>
          {showList && (
            results.length > 0 ? (
              <ul id={`${listId}-list`} role="listbox" aria-label="Search suggestions" className="mt-2 max-h-[60vh] overflow-y-auto">
                {results.map((r, i) => (
                  <li
                    key={r.path}
                    id={`${listId}-opt-${i}`}
                    role="option"
                    aria-selected={i === active}
                    onMouseDown={(e) => e.preventDefault()}
                    onClick={() => go(r.path)}
                    onMouseEnter={() => setActive(i)}
                    className={`cursor-pointer rounded-md px-3 py-2 ${i === active ? "bg-secondary ring-2 ring-ring" : ""}`}
                  >
                    <span className="block text-xs font-semibold uppercase tracking-wide text-primary">{r.type}</span>
                    <span className="block font-semibold text-foreground">{r.title}</span>
                    <span className="block truncate text-sm text-muted-foreground">{r.description}</span>
                  </li>
                ))}
                <li className="mt-1 border-t border-border pt-2">
                  <button
                    type="button"
                    onClick={() => { setOpen(false); navigate(`/search?q=${encodeURIComponent(query.trim())}`); }}
                    className="min-h-11 w-full rounded-md px-3 text-left text-sm font-semibold text-primary hover:bg-secondary focus-visible:outline-hidden focus-visible:ring-2 focus-visible:ring-ring"
                  >
                    See all results
                  </button>
                </li>
              </ul>
            ) : (
              <div id={`${listId}-list`} className="mt-3 px-1 text-sm text-foreground">
                <p className="font-semibold">No pages match "{query.trim()}".</p>
                <p className="mt-1 text-muted-foreground">Try a shorter word, or start from one of these:</p>
                <div className="mt-2 flex flex-wrap gap-2">
                  {([["Get support", "/support/start-here"], ["Get involved", "/get-involved"], ["Partner with us", "/partner"]] as const).map(([label, to]) => (
                    <button key={to} type="button" onClick={() => go(to)} className="min-h-11 rounded-full border border-border px-4 font-semibold text-primary hover:bg-secondary focus-visible:outline-hidden focus-visible:ring-2 focus-visible:ring-ring">
                      {label}
                    </button>
                  ))}
                </div>
              </div>
            )
          )}
        </div>
      )}
    </>
  );
};

export default SiteSearch;

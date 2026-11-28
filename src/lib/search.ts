/**
 * Client-side site search. The index is built from PUBLIC_PAGES (the single page registry)
 * plus SEARCH_KEYWORDS. Load this module with a dynamic import so MiniSearch stays out of the
 * first page load.
 */
import MiniSearch from "minisearch";
import { PUBLIC_PAGES } from "@/lib/seo";
import { SEARCH_KEYWORDS } from "@/data/searchKeywords";

export type SearchResult = { path: string; title: string; description: string; type: string };

/** Lowercase, drop commas inside numbers, and split letters from digits so "JSP822" matches "JSP 822". */
export function normaliseText(text: string): string {
  return text
    .toLowerCase()
    .replace(/(\d),(\d)/g, "$1$2")
    .replace(/([a-z])(\d)/g, "$1 $2")
    .replace(/(\d)([a-z])/g, "$1 $2");
}

const tokenize = (text: string) => normaliseText(text).split(/[^a-z0-9]+/).filter(Boolean);

export function displayTitle(path: string, title: string): string {
  if (path === "/") return "Home";
  return title.replace(/\s*\|\s*(Dyslexia in Defence.*|UK)\s*$/, "").trim();
}

export function pageType(path: string): string {
  if (path === "/") return "Home";
  if (path === "/insights/understanding-dyslexia") return "Guide";
  if (path.startsWith("/insights")) return "Guide";
  if (path.startsWith("/lived-experiences")) return "Lived experience";
  if (path.startsWith("/governance")) return "Governance";
  if (path.startsWith("/support") || path.startsWith("/currently-serving")) return "Get support";
  if (path === "/get-involved") return "Get involved";
  if (path.startsWith("/about")) return "About";
  const fixed: Record<string, string> = {
    "/evidence": "Evidence",
    "/contact": "Contact",
    "/join": "Join",
    "/partner": "Partner",
    "/accessibility": "Accessibility",
    "/community": "Community",
    "/armed-forces-covenant": "Covenant",
  };
  return fixed[path] ?? "Page";
}

/** Addresses search must never show, even if someone registers them. */
const EXCLUDED = new Set(["/search", "/your-voice.html"]);

export const SEARCH_DOCS: SearchResult[] = Object.entries(PUBLIC_PAGES)
  .filter(([path]) => !EXCLUDED.has(path))
  .map(([path, page]) => ({
    path,
    title: displayTitle(path, page.title),
    description: page.description,
    type: pageType(path),
  }));

const index = new MiniSearch<SearchResult & { keywords: string }>({
  idField: "path",
  fields: ["title", "keywords", "description"],
  storeFields: ["path", "title", "description", "type"],
  tokenize,
  searchOptions: {
    boost: { title: 3, keywords: 3, description: 1 },
    prefix: (term) => term.length >= 2,
    fuzzy: (term) => (term.length < 4 ? false : 0.2),
    tokenize,
  },
});
index.addAll(SEARCH_DOCS.map((d) => ({ ...d, keywords: (SEARCH_KEYWORDS[d.path] ?? []).join(" ") })));

export function searchSite(query: string, limit = 20): SearchResult[] {
  if (!query.trim()) return [];
  return index.search(query).slice(0, limit).map((r) => ({
    path: r.id as string,
    title: r["title"] as string,
    description: r["description"] as string,
    type: r["type"] as string,
  }));
}

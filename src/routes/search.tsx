import { createFileRoute } from "@tanstack/react-router";
import SearchPage from "@/pages/SearchPage";

// Unlisted results page: noindex, and deliberately not in PUBLIC_PAGES, the sitemap, llms.txt or pageDates.
export const Route = createFileRoute("/search")({
  validateSearch: (search: Record<string, unknown>) => ({
    q: typeof search["q"] === "string" ? (search["q"] as string).slice(0, 100) : "",
    // "Search instead for ...": skip spelling correction.
    ...(search["exact"] === true || search["exact"] === "1" || search["exact"] === 1 ? { exact: true as const } : {}),
  }),
  head: () => ({
    meta: [{ title: "Search | Dyslexia in Defence" }, { name: "robots", content: "noindex, follow" }],
  }),
  component: SearchPage,
});

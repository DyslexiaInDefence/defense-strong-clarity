import { Link } from "@tanstack/react-router";

/** The four routes in logo ribbon order, used when search cannot help directly. */
export const SEARCH_ROUTES = [
  { label: "Thinking of joining", to: "/support/thinking-of-joining", stripe: "border-l-ribbon-yellow" },
  { label: "Serving now", to: "/support/currently-serving", stripe: "border-l-ribbon-red" },
  { label: "Leaving or left service", to: "/support/leaving-or-left-service", stripe: "border-l-ribbon-blue" },
  { label: "Supporting someone", to: "/support/supporting-someone", stripe: "border-l-ribbon-green" },
] as const;

export const GOOD_PLACES = [
  { label: "Start here", to: "/support/start-here" },
  { label: "Guidance", to: "/support/guidance" },
  { label: "Frequently asked questions", to: "/support/faq" },
  { label: "Contact us", to: "/contact" },
] as const;

const SearchRoutes = ({ onNavigate }: { onNavigate?: () => void }) => (
  <div>
    <ul className="grid grid-cols-2 gap-2 sm:gap-3">
      {SEARCH_ROUTES.map((r) => (
        <li key={r.to}>
          <Link
            to={r.to}
            onClick={onNavigate}
            className={`flex h-full min-h-14 items-center rounded-lg border border-border border-l-8 ${r.stripe} bg-card px-3 py-2 font-semibold text-foreground transition-colors hover:bg-secondary focus-visible:outline-hidden focus-visible:ring-2 focus-visible:ring-ring`}
          >
            {r.label}
          </Link>
        </li>
      ))}
    </ul>
    <Link
      to="/contact"
      onClick={onNavigate}
      className="mt-2 inline-flex min-h-11 items-center px-1 font-semibold text-primary underline underline-offset-4 focus-visible:outline-hidden focus-visible:ring-2 focus-visible:ring-ring"
    >
      Contact us
    </Link>
  </div>
);

export default SearchRoutes;

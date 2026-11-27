export const HTML_CACHE_CONTROL = "no-cache";
export const HASHED_ASSET_CACHE_CONTROL = "public, max-age=31536000, immutable";
export const FIXED_FILE_CACHE_CONTROL = "public, max-age=3600, must-revalidate";

const DISCOVERY_FILES = new Set(["/sitemap.xml", "/robots.txt", "/llms.txt"]);

/** Cache-Control for a response the worker itself produces, or null to leave it alone. */
export function cacheControlFor(pathname: string, contentType: string): string | null {
  if (pathname.startsWith("/assets/")) return HASHED_ASSET_CACHE_CONTROL;
  if (DISCOVERY_FILES.has(pathname)) return HTML_CACHE_CONTROL;
  if (contentType.includes("text/html")) return HTML_CACHE_CONTROL;
  return null;
}

/** Sets Cache-Control on page responses; keeps ETag/Last-Modified and any explicit private/no-store. */
export function withCacheHeaders(request: Request, response: Response): Response {
  if (request.method !== "GET" && request.method !== "HEAD") return response;
  const existing = response.headers.get("cache-control") ?? "";
  if (/private|no-store/i.test(existing)) return response;
  const pathname = new URL(request.url).pathname;
  const value = cacheControlFor(pathname, response.headers.get("content-type") ?? "");
  if (!value) return response;
  const headers = new Headers(response.headers);
  headers.set("cache-control", value);
  return new Response(response.body, { status: response.status, statusText: response.statusText, headers });
}

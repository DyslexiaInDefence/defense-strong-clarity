import { describe, expect, it } from "vitest";
import { readFileSync, readdirSync, statSync, existsSync } from "node:fs";
import { join } from "node:path";
import {
  cacheControlFor,
  withCacheHeaders,
  HTML_CACHE_CONTROL,
  HASHED_ASSET_CACHE_CONTROL,
  FIXED_FILE_CACHE_CONTROL,
} from "@/lib/cacheHeaders";

function parseHeaders(text: string): Map<string, string> {
  const rules = new Map<string, string>();
  let current = "";
  for (const line of text.split("\n")) {
    if (!line.trim() || line.trim().startsWith("#")) continue;
    if (!line.startsWith(" ")) current = line.trim();
    else {
      const m = /^\s+Cache-Control:\s*(.+)$/.exec(line);
      if (m?.[1]) rules.set(current, m[1].trim());
    }
  }
  return rules;
}
const rules = parseHeaders(readFileSync("public/_headers", "utf8"));

describe("server-rendered cache headers", () => {
  it("HTML pages get no-cache", () => {
    expect(cacheControlFor("/evidence", "text/html; charset=utf-8")).toBe("no-cache");
  });
  it("sitemap, robots and llms get no-cache", () => {
    for (const p of ["/sitemap.xml", "/robots.txt", "/llms.txt"]) expect(cacheControlFor(p, "text/plain")).toBe("no-cache");
  });
  it("hashed assets are immutable for a year", () => {
    expect(cacheControlFor("/assets/index-a1b2c3.js", "text/javascript")).toBe(HASHED_ASSET_CACHE_CONTROL);
  });
  it("never uses no-store and keeps ETag", () => {
    const res = withCacheHeaders(
      new Request("https://x.test/about"),
      new Response("<p>", { headers: { "content-type": "text/html", etag: '"abc"', "last-modified": "Fri, 27 Nov 2026 00:00:00 GMT" } }),
    );
    expect(res.headers.get("cache-control")).toBe(HTML_CACHE_CONTROL);
    expect(res.headers.get("etag")).toBe('"abc"');
    expect(res.headers.get("last-modified")).toBeTruthy();
  });
  it("leaves JSON server function responses alone", () => {
    const res = withCacheHeaders(new Request("https://x.test/_serverFn/x"), new Response("{}", { headers: { "content-type": "application/json" } }));
    expect(res.headers.get("cache-control")).toBeNull();
  });
});

describe("public/_headers static file rules", () => {
  it("hashed build assets are immutable", () => {
    expect(rules.get("/assets/*")).toBe(HASHED_ASSET_CACHE_CONTROL);
  });
  it("discovery files and the survey page revalidate", () => {
    for (const p of ["/sitemap.xml", "/robots.txt", "/llms.txt", "/your-voice.html"]) expect(rules.get(p)).toBe(HTML_CACHE_CONTROL);
  });
  it("every fixed-name public file has the short cache", () => {
    for (const p of ["/images/*", "/lovable-uploads/*", "/documents/*"]) expect(rules.get(p)).toBe(FIXED_FILE_CACHE_CONTROL);
    const topFiles = readdirSync("public").filter((f) => statSync(join("public", f)).isFile() && /\.(png|ico|svg|webp|jpg|jpeg)$/.test(f));
    for (const f of topFiles) expect(rules.get(`/${f}`), f).toBe(FIXED_FILE_CACHE_CONTROL);
  });
  it("no rule uses no-store or a catch-all", () => {
    expect([...rules.values()].some((v) => /no-store/.test(v))).toBe(false);
    expect(rules.has("/*")).toBe(false);
  });
});

describe("no service worker", () => {
  function walk(dir: string, out: string[] = []): string[] {
    for (const f of readdirSync(dir)) {
      const p = join(dir, f);
      if (statSync(p).isDirectory()) walk(p, out);
      else if (/\.(tsx?|jsx?|html)$/.test(f) && !p.endsWith("cacheHeaders.test.ts")) out.push(p);
    }
    return out;
  }
  it("nothing registers a service worker", () => {
    for (const f of [...walk("src"), ...walk("public")]) {
      expect(/serviceWorker\s*\.\s*register|workbox|registerSW/.test(readFileSync(f, "utf8")), f).toBe(false);
    }
  });
  it("no worker files or PWA plugin", () => {
    for (const f of ["public/sw.js", "public/service-worker.js", "public/manifest.webmanifest"]) expect(existsSync(f), f).toBe(false);
    expect(readFileSync("package.json", "utf8")).not.toMatch(/vite-plugin-pwa|workbox/);
  });
});

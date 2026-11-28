import { describe, expect, it } from "vitest";
import { PUBLIC_PAGES } from "@/lib/seo";
import { SEARCH_KEYWORDS } from "@/data/searchKeywords";
import { SEARCH_DOCS, searchSite, normaliseText, displayTitle } from "@/lib/search";

const first = (q: string) => searchSite(q)[0]?.path;
const top = (q: string, n = 3) => searchSite(q).slice(0, n).map((r) => r.path);
const JSP = "/insights/jsp822-vs-equality-act-dyslexia-military-vs-civilian-uk";

describe("site search index", () => {
  it("indexes every registered page from PUBLIC_PAGES", () => {
    expect(SEARCH_DOCS.map((d) => d.path).sort()).toEqual(Object.keys(PUBLIC_PAGES).sort());
  });

  it("every keywords entry points at a registered page", () => {
    for (const path of Object.keys(SEARCH_KEYWORDS)) expect(PUBLIC_PAGES[path], path).toBeDefined();
  });

  it("reports registered pages with no keywords entry (report only)", () => {
    const missing = Object.keys(PUBLIC_PAGES).filter((p) => !SEARCH_KEYWORDS[p]);
    if (missing.length) console.info(`Pages without search keywords:\n${missing.join("\n")}`);
    expect(Array.isArray(missing)).toBe(true);
  });

  it("strips the site name from titles and normalises JSP822", () => {
    expect(displayTitle("/about", "About us | Dyslexia in Defence")).toBe("About us");
    expect(SEARCH_DOCS.every((d) => !d.title.includes("| Dyslexia in Defence"))).toBe(true);
    expect(normaliseText("JSP822")).toBe("jsp 822");
  });
});

describe("site search results", () => {
  it("SLC and learning credits give Standard Learning Credits first", () => {
    expect(first("SLC")).toBe("/currently-serving/standard-learning-credits");
    expect(first("learning credits")).toBe("/currently-serving/standard-learning-credits");
  });
  it("JSP822 and JSP 822 find the JSP 822 guide in the top results", () => {
    expect(top("JSP822")).toContain(JSP);
    expect(top("JSP 822")).toContain(JSP);
  });
  it("army, navy and raf give the matching Can you join guide first", () => {
    expect(first("army")).toBe("/insights/can-you-join-army-with-dyslexia-uk");
    expect(first("navy")).toBe("/insights/can-you-join-navy-with-dyslexia-uk");
    expect(first("raf")).toBe("/insights/can-you-join-raf-with-dyslexia-uk");
  });
  it("civvy street gives Leaving or left service", () => {
    expect(first("civvy street")).toBe("/support/leaving-or-left-service");
  });
  it("a typo still returns results", () => {
    expect(searchSite("dyslxia").length).toBeGreaterThan(0);
  });
  it("privacy and contact give their pages first", () => {
    expect(first("privacy")).toBe("/governance/privacy");
    expect(first("contact")).toBe("/contact");
  });
  it("a nonsense query returns nothing", () => {
    expect(searchSite("qzxvbnmq")).toEqual([]);
  });
  it("never shows the survey page or the search page", () => {
    for (const q of ["survey", "your voice", "search", "share", "dyslexia"]) {
      const paths = searchSite(q, 100).map((r) => r.path);
      expect(paths).not.toContain("/your-voice.html");
      expect(paths).not.toContain("/search");
    }
  });
});

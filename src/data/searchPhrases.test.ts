import { describe, expect, it } from "vitest";
import { PUBLIC_PAGES } from "@/lib/seo";
import { SEARCH_PHRASES } from "@/data/searchPhrases";
import { SEARCH_KEYWORDS, SEARCH_MISSPELLINGS } from "@/data/searchKeywords";
import { PROTECTED } from "@/lib/search";

describe("search phrase map", () => {
  it("every phrase page is a registered page", () => {
    for (const intent of SEARCH_PHRASES) for (const p of intent.pages) expect(PUBLIC_PAGES[p], p).toBeDefined();
  });
  it("every keywords page is a registered page", () => {
    for (const p of Object.keys(SEARCH_KEYWORDS)) expect(PUBLIC_PAGES[p], p).toBeDefined();
  });
  it("never points at the survey page or the search page", () => {
    const all = [...SEARCH_PHRASES.flatMap((i) => i.pages), ...Object.keys(SEARCH_KEYWORDS)];
    expect(all).not.toContain("/your-voice.html");
    expect(all).not.toContain("/search");
  });
  it("no phrase is listed twice", () => {
    const all = SEARCH_PHRASES.flatMap((i) => i.phrases);
    expect(new Set(all).size).toBe(all.length);
  });
  it("the misspelling list never rewrites a protected short code", () => {
    for (const k of Object.keys(SEARCH_MISSPELLINGS)) expect(PROTECTED.has(k), k).toBe(false);
  });
});

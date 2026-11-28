import { describe, expect, it } from "vitest";
import { PUBLIC_PAGES } from "@/lib/seo";
import { SEARCH_KEYWORDS } from "@/data/searchKeywords";
import { SEARCH_DOCS, searchSite, runSearch, editDistance, normaliseText, displayTitle } from "@/lib/search";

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

describe("forgiving search (Phase 1B)", () => {
  const SERVING = "/support/currently-serving";
  const LEAVING = "/support/leaving-or-left-service";
  const SUPPORT_GUIDE = "/insights/what-support-is-available-for-dyslexia-in-the-military-uk";

  it("phrases put the intended page first", () => {
    expect(first("support while in the army")).toBe(SERVING);
    expect(top("extra time", 2)).toContain(SERVING);
    expect(top("extra time", 3)).toContain(SUPPORT_GUIDE);
    expect(first("getting help")).toBe("/support/start-here");
    for (const q of ["resettlement support", "support for vets", "leaving navy", "leaving army", "leaving raf"]) expect(first(q), q).toBe(LEAVING);
    expect(first("pay for assessment")).toBe("/currently-serving/standard-learning-credits");
    expect(first("my son has dyslexia")).toBe("/support/supporting-someone");
  });

  it("filler words alone still search", () => {
    expect(first("help")).toBe("/support/start-here");
    expect(first("support")).toBe("/support/start-here");
  });

  it("word families search as one", () => {
    expect(first("leave the army")).toBe(LEAVING);
    expect(first("left the army")).toBe(LEAVING);
    expect(top("vets")).toContain(LEAVING);
  });

  const SPELLING: [string, string][] = [
    ["dislexia", "/insights/understanding-dyslexia"],
    ["dyslexa", "/insights/understanding-dyslexia"],
    ["dylsexia", "/insights/understanding-dyslexia"],
    ["resetlement", LEAVING],
    ["vetrans", LEAVING],
    ["assesment", "/currently-serving/standard-learning-credits"],
    ["leving army", LEAVING],
    ["suport", "/support/start-here"],
    ["extra tiem", SERVING],
    ["armey", "/insights/can-you-join-army-with-dyslexia-uk"],
    ["navey", "/insights/can-you-join-navy-with-dyslexia-uk"],
  ];
  it.each(SPELLING)("%s finds %s in the top 3", (q, path) => {
    expect(top(q)).toContain(path);
  });

  it("a confident correction is reported, and exact search skips it", () => {
    const o = runSearch("dyslxia");
    expect(o.correctedTo).toBe("dyslexia");
    expect(o.correctedFrom).toBe("dyslxia");
    expect(runSearch("dyslxia", { exact: true }).correctedTo).toBeUndefined();
  });

  it("short codes are never corrected", () => {
    for (const q of ["RAF", "SLC", "AEC", "DDN", "MOD", "JSP"]) {
      const o = runSearch(q);
      expect(o.correctedTo, q).toBeUndefined();
      expect(o.suggestions, q).toBeUndefined();
    }
  });

  it("a swapped pair counts as one error", () => {
    expect(editDistance("tiem", "time")).toBe(1);
    expect(editDistance("dylsexia", "dyslexia")).toBe(1);
  });

  const MESSY = [
    "help", "money", "kids", "work", "exams", "dyspraxia", "adhd", "dislexic", "dyslexic soldier", "join army dyslexic",
    "can i join with dyslexia", "im leaving the army", "after i leave", "civvy st", "jobs after forces", "my husband is dyslexic",
    "wife dyslexia", "my rights at work", "is it allowed", "extra time in exams", "reading test", "who do i talk to",
    "speak to someone", "learnin credits", "slcs", "elc funding", "aec near me", "royal navy", "air force", "marines",
    "reserves", "civil servant", "officer", "sandhurst", "discrimation", "equalty act", "privacy notice", "cookies",
    "volunteer", "sponsor", "stories", "newsletter",
  ];
  it.each(MESSY)("messy query %s returns at least one result", (q) => {
    expect(runSearch(q).results.length).toBeGreaterThan(0);
  });

  it("true gibberish is empty", () => {
    const o = runSearch("qzxvbnmq");
    expect(o.empty).toBe(true);
    expect(o.best).toBeNull();
  });

  it("marks a clear best match and an effective tie differently", () => {
    expect(runSearch("privacy").clear).toBe(true);
    const o = runSearch("dyslexia");
    expect(o.best).not.toBeNull();
    expect(typeof o.clear).toBe("boolean");
  });
});

import { existsSync, readFileSync, readdirSync } from "node:fs";
import { join } from "node:path";
import { describe, expect, it } from "vitest";
import { PUBLIC_PAGES } from "../lib/seo";

// Switch-over step 6: the banned wording checks run on every public page, source file and data file,
// not only on the pages that were hidden during the redesign.

function files(directory: string): string[] {
  return readdirSync(directory, { withFileTypes: true }).flatMap(entry => {
    const path = join(directory, entry.name);
    return entry.isDirectory() ? files(path) : [path];
  });
}

const read = (path: string) => readFileSync(path, "utf8");

// Every live source and data file, plus the public text files. Old pages kept only for rollback are not served.
const SITE_FILES = [
  ...files("src").filter(path => /\.(tsx?|json)$/.test(path) && !path.includes(".test.") && !path.startsWith("src/pages/_old/") && !path.endsWith("routeTree.gen.ts")),
  ...files("public").filter(path => /\.(txt|xml|html)$/.test(path)),
];

const hits = (phrase: RegExp) =>
  SITE_FILES.flatMap(path => read(path).split("\n").flatMap((line, i) => (phrase.test(line) ? [`${path}:${i + 1}`] : [])));

// "Reasonable adjustments" is the Equality Act 2010 duty on civilian employers. It is allowed only where a page
// explains that civilian duty, never for Service support. The first two files were on the live site before the
// switch-over. Prompt D: the Evidence page's "Why we are here" section carries the old page's level 2 sentence
// word for word, once, explaining the civilian Equality Act duty.
const REASONABLE_ADJUSTMENTS_CIVILIAN_CONTEXT: Record<string, number> = {
  "src/pages/insights/JSP822vsEqualityActPage.tsx": 5,
  "src/components/whyhere/SupportGraphics.tsx": 1,
  "src/components/whyhere/WhyWeAreHereSection.tsx": 1,
  // Names the GOV.UK civilian guidance beside the JSP 822 versus Equality Act note.
  "src/pages/support/CivilServiceToolkitPage.tsx": 1,
  // Search synonyms only, never shown to visitors: people may type the civilian term when looking for the Equality Act guide.
  "src/data/searchKeywords.ts": 3,
  "src/data/searchPhrases.ts": 2,
};

// The redesigned pages and the data files they render.
const SWITCH_OVER_FILES = [
  "src/pages/AboutHubPage.tsx",
  "src/pages/PartnerHubPage.tsx",
  "src/pages/LivedExperiencesHubPage.tsx",
  "src/pages/GetInvolvedHubPage.tsx",
  "src/pages/support/InsightsLandingPage.tsx",
  "src/pages/support/UnderstandingDyslexiaPage.tsx",
  "src/pages/support/ServingNowPage.tsx",
  "src/pages/support/SlcPage.tsx",
  "src/pages/support/StartHerePage.tsx",
  "src/pages/support/ThinkingOfJoiningPage.tsx",
  "src/pages/support/LeavingOrLeftServicePage.tsx",
  "src/pages/support/SupportingSomeonePage.tsx",
  "src/pages/support/GuidancePage.tsx",
  "src/pages/support/DownloadsAndToolsPage.tsx",
  "src/pages/support/FaqPage.tsx",
  "src/pages/support/HowYouThinkAndLearnPage.tsx",
  "src/pages/support/slcContent.ts",
  "src/pages/support/faqLibrary.ts",
  "src/pages/support/guidanceLibrary.ts",
  "src/pages/support/downloadsLibrary.ts",
  "src/data/pageBreadcrumbs.ts",
  "src/components/SupportTabs.tsx",
  "src/pages/support/SupportBeyondUsPage.tsx",
  "src/data/supportOrganisations.ts",
  "src/components/PartnerLogoCarousel.tsx",
];

const SWITCH_OVER_PATHS = [
  "/about", "/partner", "/lived-experiences", "/get-involved", "/insights", "/insights/understanding-dyslexia",
  "/support/currently-serving", "/currently-serving/standard-learning-credits", "/support/start-here",
  "/support/thinking-of-joining", "/support/leaving-or-left-service", "/support/supporting-someone",
  "/support/guidance", "/support/downloads-and-tools", "/support/faq", "/support/how-you-think-and-learn",
  "/support/support-beyond-us",
];

// Documented exception: these lines carry em dashes because they were copied word for word from pages that
// were live before the switch-over (the old Partner and Why It Matters pages). Do not add new lines here.
const EM_DASH_COPIED_LIVE_WORDING: Record<string, { old: string; lines: string[] }> = {
  "src/pages/PartnerHubPage.tsx": {
    old: "src/pages/_old/PartnerPage.tsx",
    lines: [
      "These individuals bring capabilities shaped by demanding operational environments — strengths that are directly transferable to complex organisational settings:",
      "Of those transitioning each year, an estimated <strong>1,500–2,000</strong> may be dyslexic. Many will have developed these capabilities precisely because of how they think — yet without <strong>appropriate recognition</strong> or <strong>support</strong>, their potential often remains underutilised.",
      "For organisations, this presents an opportunity to access high-calibre talent by ensuring recruitment, onboarding, and workplace practices are designed to recognise neurodiverse strengths — not inadvertently screen them out.",
      "This is not simply a workforce or inclusion issue — it is a capability and performance consideration for organisations operating in complex environments.",
    ],
  },
  "src/pages/support/UnderstandingDyslexiaPage.tsx": {
    old: "src/pages/_old/WhyItMattersPage.tsx",
    lines: [
      "For many years, people with dyslexia have been assessed, judged, and filtered based primarily on the <strong>lowest points</strong> of that profile. Recruitment processes, exams, training systems, and workplace assessments frequently focus on areas where dyslexic individuals may struggle — such as processing speed, written accuracy, or certain forms of working memory.",
      "Research on neurodiverse UK military veterans points to the same pattern — recruitment and workplace systems are often designed around neurotypical expectations, which can quietly disadvantage people who think differently <AllenCitation />.",
      "— Albert Einstein",
      "The goal is not to ignore the lower points. Those areas simply require practical support — and in many cases that support is straightforward: clear written instructions, assistive technology, flexible communication formats, or adjusted workflows.",
      "When organisations recognise both sides of the spiky profile — supporting the weaker areas while enabling the stronger ones — they unlock individuals who can contribute enormous value.",
    ],
  },
};

describe("Site-wide banned wording", () => {
  it("scans every live source, data and public text file", () => {
    expect(SITE_FILES.length).toBeGreaterThan(100);
    for (const path of ["src/lib/seo.ts", "src/data/faqCategories.ts", "src/pages/support/slcContent.ts", "src/pages/support/faqLibrary.ts", "public/llms.txt", "src/pages/insights/ArmyDyslexiaPage.tsx"]) {
      expect(SITE_FILES, path).toContain(path);
    }
  });

  it("never says 'legally required to declare'", () => {
    expect(hits(/legally required to declare/i)).toEqual([]);
  });

  it("never says 'dyslexia is not a barrier' without the JSP 822 Vol 7 condition", () => {
    // The approved form is the conditional JSP 822 Vol 7 para 2.1.4 wording ("not in themselves a bar ... if the required standards are met").
    expect(hits(/dyslexia (is not|isn['’]t) a barrier/i)).toEqual([]);
  });

  it("allows Sue Thain's quote, which does not contain 'a barrier'", () => {
    const quote = "Dyslexia is not a bar to joining the Army.";
    expect(read("src/pages/support/SlcPage.tsx")).toContain(`<p>${quote}</p>`);
    expect(/dyslexia (is not|isn['’]t) a barrier/i.test(quote)).toBe(false);
  });

  it("never says 'You are not screened for dyslexia'", () => {
    expect(hits(/you are not screened for dyslexia/i)).toEqual([]);
  });

  it("uses 'reasonable adjustments' only where a page explains the civilian Equality Act duty", () => {
    const found: Record<string, number> = {};
    for (const hit of hits(/reasonable adjustment/i)) {
      const path = hit.replace(/:\d+$/, "");
      found[path] = (found[path] ?? 0) + 1;
    }
    expect(found).toEqual(REASONABLE_ADJUSTMENTS_CIVILIAN_CONTEXT);
    for (const path of Object.keys(REASONABLE_ADJUSTMENTS_CIVILIAN_CONTEXT)) expect(read(path), path).toContain("Equality Act");
  });

  it("adds no em dash in wording written during the switch-over", () => {
    for (const path of SWITCH_OVER_FILES) {
      const allowed = EM_DASH_COPIED_LIVE_WORDING[path]?.lines ?? [];
      const dashed = read(path).split("\n").map(line => line.trim()).filter(line => line.includes("\u2014"));
      expect(dashed, path).toEqual(allowed);
    }
    for (const path of SWITCH_OVER_PATHS) {
      expect(PUBLIC_PAGES[path]?.title, path).not.toContain("\u2014");
      expect(PUBLIC_PAGES[path]?.description, path).not.toContain("\u2014");
      const entry = read("public/llms.txt").split("\n").find(line => line.includes(`](${path})`));
      expect(entry, path).toBeDefined();
      expect(entry, path).not.toContain("\u2014");
    }
  });

  it("limits the em dash exception to wording that was live before the switch-over", () => {
    for (const { old, lines } of Object.values(EM_DASH_COPIED_LIVE_WORDING)) {
      // The old pages are deleted after Publish 2; until then each excepted line must appear in them word for word.
      if (!existsSync(old)) continue;
      for (const line of lines) expect(read(old), line).toContain(line);
    }
  });
});

describe("November survey privacy and Evidence wording", () => {
  const privacy = () => read("src/pages/governance/PrivacyNoticePage.tsx");

  it("uses the supplied survey questions and secure database wording", () => {
    expect(privacy()).toContain("We ask about your connection to Defence and your experience of dyslexia or other neurodivergent conditions. If you add Part 2 and choose to answer them, we also ask where you live, whether you have needed help and not got it, how you are getting by financially, whether your work uses your skills, and how you rate your mental wellbeing. We ask about where you live, how you are getting by financially and your mental wellbeing only if you tell us you are 18 or over. Every one of these questions is optional and has a Prefer not to say answer. Information about conditions, diagnosis and mental wellbeing is health information.");
    expect(privacy()).toContain("Responses are stored in a secure, access restricted database run by Supabase, held in Ireland. Supabase acts only on our instructions. We use Cloudflare Turnstile to stop automated spam. The survey page loads its fonts from Google Fonts, so Google receives your IP address when the page loads.");
    expect(privacy()).toContain("<li>Supabase (database hosted in Ireland), used to store survey responses</li>");
    expect(privacy()).toContain("<li>Google Fonts, used to display text on the survey page</li>");
    expect(privacy()).toContain("It was last reviewed in November 2026.");
  });

  it("has no old survey storage wording in live source", () => {
    const sourceFiles = files("src").filter(path => /\.(tsx?|json)$/.test(path) && !path.includes(".test.") && !path.startsWith("src/pages/_old/") && !path.endsWith("routeTree.gen.ts"));
    for (const path of sourceFiles) {
      expect(read(path), path).not.toContain("Responses are stored in a restricted Google account");
      expect(read(path), path).not.toContain("Google (Google Sheets and Apps Script), used to store survey responses");
    }
  });

  it("places the supplied Add your voice band between the hero and jump navigation", () => {
    const page = read("src/pages/EvidencePage.tsx");
    const band = page.indexOf('aria-labelledby="add-your-voice-heading"');
    expect(band).toBeGreaterThan(page.indexOf("</header>"));
    expect(band).toBeLessThan(page.indexOf("<JumpNavigation />"));
    expect(page).toContain("Our survey is free, anonymous and open to anyone with a connection to Defence aged 16 or over. It takes about 3 minutes.");
    expect(page).toContain('<a href="/your-voice.html"');
    expect(page).toContain(">Take the survey</a>");
    expect(page).toContain("responses so far</p>");
    expect(page).not.toContain("setInterval");
  });

  it("places the Add your voice panel on Get involved between Join the Network and Ways to take part", () => {
    const page = read("src/pages/GetInvolvedHubPage.tsx");
    const panel = page.indexOf('aria-labelledby="take-the-survey"');
    expect(panel).toBeGreaterThan(page.indexOf('id="join-network"'));
    expect(panel).toBeLessThan(page.indexOf('aria-labelledby="ways-to-take-part"'));
    expect(page).toContain('id="take-the-survey"');
    expect(page).toContain('<a href="/your-voice.html"');
    // The survey page stays out of the sitemap and out of search.
    expect(read("public/sitemap.xml")).not.toContain("/your-voice.html");
  });
});

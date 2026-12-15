/**
 * Client-side site search. The index is built from PUBLIC_PAGES (the single page registry)
 * plus SEARCH_KEYWORDS and SEARCH_PHRASES. Load this module with a dynamic import so MiniSearch
 * stays out of the first page load.
 *
 * Pipeline for each query:
 *   1. Spelling: words that are not in the site vocabulary are corrected when one word is clearly
 *      closest (edit distance plus a sound-alike key); short codes such as SLC are never corrected.
 *   2. Pass 1: the significant words (filler words dropped unless they are all there is).
 *   3. Pass 2, only when pass 1 finds fewer than 4 pages: any word, looser fuzziness and prefixes,
 *      filler words at low weight. These pages rank below pass 1 pages.
 *   4. Phrase intents give a large, ordered boost so the intended page comes first.
 */
import MiniSearch from "minisearch";
import { PUBLIC_PAGES } from "@/lib/seo";
import { SEARCH_KEYWORDS, SEARCH_MISSPELLINGS } from "@/data/searchKeywords";
import { SEARCH_PHRASES } from "@/data/searchPhrases";

export type SearchResult = { path: string; title: string; description: string; type: string };
export type SearchOutcome = {
  /** Top result. Always set when there are results; labelled "Best match" only when `clear`. */
  best: SearchResult | null;
  /** True when the top result is clearly ahead of the next one (see CLEAR_MARGIN). */
  clear: boolean;
  related: SearchResult[];
  /** Every result in rank order (best first). */
  results: SearchResult[];
  correctedFrom?: string;
  correctedTo?: string;
  /** Plausible corrected queries when no single correction was clear. */
  suggestions?: string[];
  empty: boolean;
};

/** Lowercase, drop commas inside numbers, and split letters from digits so "JSP822" matches "JSP 822". */
export function normaliseText(text: string): string {
  return text
    .toLowerCase()
    .replace(/(\d),(\d)/g, "$1$2")
    .replace(/([a-z])(\d)/g, "$1 $2")
    .replace(/(\d)([a-z])/g, "$1 $2");
}

const tokenize = (text: string) => normaliseText(text).split(/[^a-z0-9]+/).filter(Boolean);

/** Filler words: low weight, but still searched when they are the only words. */
export const STOP_WORDS = new Set([
  "support", "help", "the", "in", "for", "a", "to", "of", "my", "me", "can", "i", "and", "about", "with",
  "is", "it", "at", "on", "an", "do", "what", "how", "while", "has", "have", "be", "you", "your", "if", "or",
]);

/** Short codes matched exactly and never corrected into other words. */
export const PROTECTED = new Set(["slc", "slcs", "elc", "elcs", "aec", "aecs", "ddn", "raf", "mod", "jsp", "cic", "acf", "seuk"]);

/** Word families that must search as one word. */
const ALIASES: Record<string, string> = {
  leaving: "leave", left: "leave", leaves: "leave", leaver: "leave", leavers: "leave",
  veterans: "veteran", vet: "veteran", vets: "veteran",
  joining: "join", joined: "join", joins: "join",
  serving: "serve", serves: "serve", served: "serve", service: "serve", services: "serve",
  assessment: "assess", assessments: "assess", assessing: "assess", assessed: "assess", assessor: "assess", assessors: "assess",
  diagnosis: "diagnos", diagnosed: "diagnos", diagnose: "diagnos", diagnoses: "diagnos",
};

/** Alias, then a light plural strip, applied identically to the index and the query. */
export function stem(word: string): string {
  if (ALIASES[word]) return ALIASES[word];
  if (PROTECTED.has(word)) return word.replace(/s$/, "");
  if (word.length > 4 && word.endsWith("s") && !word.endsWith("ss")) return word.slice(0, -1);
  return word;
}

export function displayTitle(path: string, title: string): string {
  if (path === "/") return "Home";
  return title.replace(/\s*\|\s*(Dyslexia in Defence.*|UK)\s*$/, "").trim();
}

export function pageType(path: string): string {
  if (path === "/") return "Home";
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
    "/appg": "About",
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
const DOC_BY_PATH = new Map(SEARCH_DOCS.map((d) => [d.path, d]));

const index = new MiniSearch<SearchResult & { keywords: string }>({
  idField: "path",
  fields: ["title", "keywords", "description"],
  storeFields: ["path", "title", "description", "type"],
  tokenize,
  processTerm: (term) => stem(term),
});
index.addAll(SEARCH_DOCS.map((d) => ({ ...d, keywords: (SEARCH_KEYWORDS[d.path] ?? []).join(" ") })));

// ---------- Spelling ----------

/** Optimal string alignment distance: insert, delete, substitute, and an adjacent swap counts as one. */
export function editDistance(a: string, b: string): number {
  const d: number[][] = Array.from({ length: a.length + 1 }, (_, i) => [i, ...Array(b.length).fill(0)]);
  for (let j = 1; j <= b.length; j++) d[0]![j] = j;
  for (let i = 1; i <= a.length; i++) {
    for (let j = 1; j <= b.length; j++) {
      const cost = a[i - 1] === b[j - 1] ? 0 : 1;
      let v = Math.min(d[i - 1]![j]! + 1, d[i]![j - 1]! + 1, d[i - 1]![j - 1]! + cost);
      if (i > 1 && j > 1 && a[i - 1] === b[j - 2] && a[i - 2] === b[j - 1]) v = Math.min(v, d[i - 2]![j - 2]! + 1);
      d[i]![j] = v;
    }
  }
  return d[a.length]![b.length]!;
}

/** Errors allowed: none under 3 letters, one from 3, two from 6. */
export const allowedErrors = (word: string) => (word.length >= 6 ? 2 : word.length >= 3 ? 1 : 0);

/** Home-made sound-alike key: similar spellings of the same sounds share a key. */
export function soundKey(word: string): string {
  const w = word
    .toLowerCase()
    .replace(/[^a-z]/g, "")
    .replace(/ph/g, "f")
    .replace(/ck/g, "k")
    .replace(/[cq]/g, "k")
    .replace(/x/g, "ks")
    .replace(/z/g, "s")
    .replace(/[yj]/g, "i")
    .replace(/(.)\1+/g, "$1");
  if (!w) return "";
  return (w[0] + w.slice(1).replace(/[aeiou]/g, "")).replace(/(.)\1+/g, "$1");
}

const VOCAB = new Set<string>();
for (const d of SEARCH_DOCS) for (const t of tokenize(`${d.title} ${d.description}`)) VOCAB.add(t);
for (const list of Object.values(SEARCH_KEYWORDS)) for (const t of tokenize(list.join(" "))) VOCAB.add(t);
for (const intent of SEARCH_PHRASES) for (const t of tokenize(intent.phrases.join(" "))) VOCAB.add(t);
for (const t of Object.values(SEARCH_MISSPELLINGS)) VOCAB.add(t);
const STEM_VOCAB = new Set([...VOCAB].map(stem));
const VOCAB_LIST = [...VOCAB].filter((w) => w.length >= 3 && !/^\d+$/.test(w));
const SOUND = new Map(VOCAB_LIST.map((w) => [w, soundKey(w)]));

const needsCorrection = (t: string) =>
  t.length >= 3 && !/\d/.test(t) && !STOP_WORDS.has(t) && !PROTECTED.has(t) && !VOCAB.has(t) && !STEM_VOCAB.has(stem(t)) &&
  !VOCAB_LIST.some((w) => w.startsWith(t)); // still typing a real word

/** Candidate corrections, best first. Score = edit distance, minus 0.75 when the words sound alike. */
function candidates(t: string): { word: string; score: number }[] {
  if (SEARCH_MISSPELLINGS[t]) return [{ word: SEARCH_MISSPELLINGS[t]!, score: -1 }];
  const key = soundKey(t);
  const out: { word: string; score: number }[] = [];
  for (const w of VOCAB_LIST) {
    if (Math.abs(w.length - t.length) > 3) continue;
    const dist = editDistance(t, w);
    const alike = SOUND.get(w) === key && w[0] === t[0];
    if (dist <= allowedErrors(t) || (alike && dist <= 3)) out.push({ word: w, score: dist - (alike ? 0.75 : 0) });
  }
  return out.sort((a, b) => a.score - b.score || a.word.localeCompare(b.word)).slice(0, 3);
}

// ---------- Phrases ----------

const stemSeq = (text: string) => tokenize(text).map(stem);
const PHRASES = SEARCH_PHRASES.flatMap((intent) =>
  intent.phrases.map((p) => {
    const seq = stemSeq(p);
    const sig = tokenize(p).filter((w) => !STOP_WORDS.has(w)).map(stem);
    return { seq: ` ${seq.join(" ")} `, sig, pages: intent.pages, length: seq.length };
  }),
);

/**
 * Phrase boosts per page. The first page of a matched phrase gets 6.5, then 4, 3, 2, 1, each
 * multiplied by 1 + 0.1 per extra word so a longer, more specific phrase beats a shorter one.
 */
function phraseBoosts(tokens: string[]): Map<string, number> {
  const seq = ` ${tokens.map(stem).join(" ")} `;
  const set = new Set(tokens.map(stem));
  const boosts = new Map<string, number>();
  for (const p of PHRASES) {
    // A phrase made only of filler words ("help") must be the whole query, or it would match everything.
    const hit = (p.sig.length === 0 ? seq === p.seq : seq.includes(p.seq)) || (p.sig.length >= 2 && p.sig.every((w) => set.has(w)));
    if (!hit) continue;
    p.pages.forEach((path, i) => {
      const b = (i === 0 ? 6.5 : Math.max(1, 5 - i)) * (1 + 0.1 * (p.length - 1));
      if (DOC_BY_PATH.has(path) && b > (boosts.get(path) ?? 0)) boosts.set(path, b);
    });
  }
  return boosts;
}

// ---------- Ranking ----------

/**
 * "Best match" margin: the top result is clearly best when its score is at least 1.2 times the
 * second. Pass 1 scores are scaled to 0–1 and phrase boosts step by at least 1, so a phrase's first
 * page always clears the margin, while two text matches within 20% of each other count as tied.
 */
export const CLEAR_MARGIN = 1.2;

function rank(tokens: string[]): { path: string; score: number }[] {
  const sig = tokens.filter((t) => !STOP_WORDS.has(t));
  const scores = new Map<string, number>();
  if (sig.length || tokens.length) {
    const terms = sig.length ? sig : tokens;
    const pass1 = index.search(terms.join(" "), {
      boost: { title: 3, keywords: 3, description: 1 },
      prefix: (term) => term.length >= 3 && !PROTECTED.has(term),
      fuzzy: (term) => (term.length < 4 || PROTECTED.has(term) ? false : 0.2),
      combineWith: "OR",
    });
    const max1 = pass1[0]?.score ?? 1;
    for (const r of pass1) scores.set(r.id as string, r.score / max1);

    if (scores.size < 4) {
      const pass2 = index.search(tokens.join(" "), {
        boost: { title: 3, keywords: 3, description: 1 },
        boostTerm: (term) => (sig.length && STOP_WORDS.has(term) ? 0.15 : 1),
        prefix: (term) => term.length >= 3 && !PROTECTED.has(term),
        fuzzy: (term) => (term.length < 3 || PROTECTED.has(term) ? false : term.length >= 6 ? 2 : 1),
        combineWith: "OR",
      });
      const max2 = pass2[0]?.score ?? 1;
      // Related pages sit below every pass 1 page.
      for (const r of pass2) if (!scores.has(r.id as string)) scores.set(r.id as string, (r.score / max2) * 0.4);
    }
  }
  for (const [path, b] of phraseBoosts(tokens)) scores.set(path, (scores.get(path) ?? 0) + b);
  return [...scores].map(([path, score]) => ({ path, score })).sort((a, b) => b.score - a.score);
}

const toResult = (path: string) => DOC_BY_PATH.get(path)!;

/** Full search. `exact` skips spelling correction ("Search instead for ..."). */
export function runSearch(query: string, opts: { exact?: boolean; limit?: number } = {}): SearchOutcome {
  const limit = opts.limit ?? 20;
  const typed = tokenize(query);
  const none: SearchOutcome = { best: null, clear: false, related: [], results: [], empty: true };
  if (!typed.length) return none;

  let tokens = typed;
  let correctedTo: string | undefined;
  let suggestions: string[] | undefined;
  if (!opts.exact) {
    const fixed = [...typed];
    const variants: string[][] = [];
    let changed = false;
    typed.forEach((t, i) => {
      if (!needsCorrection(t)) return;
      const c = candidates(t);
      if (!c.length) return;
      const clearPick = c.length === 1 || c[1]!.score - c[0]!.score >= 0.5;
      if (clearPick) { fixed[i] = c[0]!.word; changed = true; return; }
      // Several plausible words: one that completes a known phrase wins; otherwise offer them all.
      const tied = c.filter((x) => x.score - c[0]!.score < 0.5);
      const withPhrase = tied.filter((x) => { const v = [...fixed]; v[i] = x.word; return phraseBoosts(v).size > 0; });
      if (withPhrase.length === 1) { fixed[i] = withPhrase[0]!.word; changed = true; return; }
      for (const x of tied) { const v = [...fixed]; v[i] = x.word; variants.push(v); }
    });
    if (variants.length) suggestions = [...new Set(variants.map((v) => v.join(" ")))].slice(0, 3);
    else if (changed) { tokens = fixed; correctedTo = fixed.join(" "); }
  }

  const ranked = rank(tokens).filter((r) => !EXCLUDED.has(r.path)).slice(0, limit);
  if (!ranked.length && !suggestions) return none;
  const results = ranked.map((r) => toResult(r.path));
  const clear = ranked.length === 1 || (ranked.length > 1 && ranked[0]!.score >= ranked[1]!.score * CLEAR_MARGIN);
  return {
    best: results[0] ?? null,
    clear,
    related: results.slice(1),
    results,
    ...(correctedTo ? { correctedFrom: query.trim(), correctedTo } : {}),
    ...(suggestions ? { suggestions } : {}),
    empty: results.length === 0,
  };
}

/** Flat list of results in rank order. */
export function searchSite(query: string, limit = 20): SearchResult[] {
  return runSearch(query, { limit }).results;
}

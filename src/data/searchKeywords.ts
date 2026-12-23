/**
 * Extra words and synonyms for site search, one short entry per page.
 * Every key must be a page registered in PUBLIC_PAGES (src/lib/seo.ts); a test fails otherwise.
 * Pages need no entry to be searchable: their title and description are always indexed.
 */
const GOVERNANCE = ["governance", "policies", "transparency", "company number", "Companies House", "CIC"];
const ABOUT = ["who we are", "about us", "mission", "aims", "history", "CIC", "Community Interest Company", "founder", "Symon"];

export const SEARCH_KEYWORDS: Record<string, string[]> = {
  "/": ["home", "homepage", "start"],
  "/currently-serving/standard-learning-credits": ["SLC", "SLCs", "learning credits", "ELC", "ELCs", "enhanced learning credits", "funding", "pay for assessment", "assessment cost", "diagnosis", "dyslexia test", "test", "assessment", "assessor", "forms", "money", "cost", "price", "costs", "fees", "pay"],
  "/currently-serving/army-education-centres": ["AEC", "AECs", "education centre", "education centres", "map", "find my nearest", "learning credits advice"],
  "/support/currently-serving": ["serving", "regular", "reserve", "reservist", "civil servant", "civil service", "DDN", "Defence Dyslexia Network", "in service", "exams", "extra time", "work", "workplace", "courses", "training"],
  "/support/thinking-of-joining": ["joining", "recruitment", "recruit", "recruiter", "apply", "application", "eligibility", "enlist", "enlisting", "entry standards"],
  "/support/leaving-or-left-service": ["leaving", "left", "veteran", "veterans", "ex-forces", "civvy street", "resettlement", "transition", "discharge", "civilian", "employment", "jobs", "career after service", "work after service"],
  "/support/supporting-someone": ["family", "parent", "partner", "friend", "manager", "commander", "instructor", "colleague", "line manager", "support a child", "child", "children", "kids", "son", "daughter", "husband", "wife", "spouse"],
  "/support/start-here": ["help", "where do I start", "get help", "get support", "support", "first step"],
  "/support/guidance": ["guides", "guidance", "library", "how to", "advice"],
  "/support/downloads-and-tools": ["forms", "templates", "downloads", "documents", "SLC forms", "directory", "tools"],
  "/support/support-beyond-us": ["charities", "charity", "mental health", "wellbeing", "other organisations", "signposting", "SSAFA", "Help for Heroes", "transition support"],
  "/support/civil-service-toolkit": ["civil servant", "civil servants", "civil service", "line manager", "manager", "workplace adjustments", "adjustment passport", "toolkit", "dyspraxia", "dyscalculia", "dysgraphia", "reasonable adjustments", "noise", "open plan"],
  "/support/faq": ["FAQ", "FAQs", "questions", "common questions"],
  "/support/how-you-think-and-learn": ["spiky profile", "learning style", "strengths", "how I think", "self-assessment", "tools"],
  "/insights/can-you-join-army-with-dyslexia-uk": ["Army", "British Army", "join the Army", "soldier", "officer", "Sandhurst"],
  "/insights/can-you-join-navy-with-dyslexia-uk": ["Navy", "Royal Navy", "join the Navy", "sailor", "Royal Marines"],
  "/insights/can-you-join-raf-with-dyslexia-uk": ["RAF", "Royal Air Force", "join the RAF", "air force", "pilot"],
  "/insights/do-i-need-to-declare-dyslexia-when-joining-the-military-uk": ["declare", "disclose", "tell recruiter", "screening", "medical", "hide dyslexia"],
  "/insights/is-dyslexia-a-barrier-in-the-military-uk": ["barrier", "career", "promotion", "can I serve", "rank", "allowed"],
  "/insights/neurodiversity-in-the-mod-uk": ["neurodiversity", "MOD", "Ministry of Defence", "ADHD", "dyspraxia", "autism", "policy"],
  "/insights/what-support-is-available-for-dyslexia-in-the-military-uk": ["support", "help", "reasonable adjustments", "adjustments", "ambassadors", "DDN", "education staff"],
  "/insights/what-happens-if-dyslexia-is-identified-during-service-uk": ["diagnosed", "diagnosis in service", "career risk", "identified", "found out", "assessment"],
  "/insights/jsp822-vs-equality-act-dyslexia-military-vs-civilian-uk": ["JSP 822", "JSP822", "Equality Act", "Equality Act 2010", "disability law", "exemption", "reasonable adjustments", "legal rights"],
  "/insights/understanding-dyslexia": ["what is dyslexia", "spiky profile", "strengths", "explain", "neurodivergent"],
  "/insights": ["insights", "guides", "articles", "research"],
  "/evidence": ["research", "data", "statistics", "stats", "18,205", "prevalence", "1 in 10", "evidence", "survey results"],
  "/lived-experiences": ["stories", "story", "personal stories", "share your story", "real stories"],
  "/get-involved": ["volunteer", "community", "share your story", "get involved", "help out"],
  "/join": ["join", "network", "sign up", "membership", "subscribe", "newsletter", "Discord"],
  "/partner": ["partner", "partnership", "sponsor", "sponsorship", "employer", "social value", "defence industry", "prime", "charity"],
  "/about": ABOUT,
  "/about/our-story": [...ABOUT, "our story", "beginning"],
  "/about/what-we-want-to-achieve": [...ABOUT, "goals", "success"],
  "/appg": ["appg", "parliament", "parliamentary", "MPs", "peers", "westminster", "policy", "all party group", "british dyslexia association"],
  "/armed-forces-covenant": ["covenant", "Armed Forces Covenant", "pledge"],
  "/governance": GOVERNANCE,
  "/governance/founder": [...GOVERNANCE, "founder", "Symon Smith", "director"],
  "/governance/sponsorship": [...GOVERNANCE, "sponsorship principles", "sponsor", "funding"],
  "/governance/transparency": GOVERNANCE,
  "/governance/where-the-money-goes": [...GOVERNANCE, "money", "funding", "finances", "fees", "pay", "commission", "sponsorship", "grants", "donations", "where does the money go"],
  "/governance/code-of-conduct": [...GOVERNANCE, "code of conduct", "rules", "behaviour"],
  "/governance/safeguarding": [...GOVERNANCE, "safeguarding", "safety", "concern", "report"],
  "/governance/privacy": ["privacy", "privacy notice", "GDPR", "data protection", "cookies", "personal data"],
  "/contact": ["contact", "email", "get in touch", "LinkedIn", "Discord", "enquiries"],
  "/accessibility": ["accessibility", "accessible", "dyslexia friendly", "text size", "OpenDyslexic", "font", "dark mode"],
  "/community": ["community", "Discord", "peer support"],
  "/lived-experiences/lisa-hodge-civil-servant": ["civil servant story", "diagnosed at 32", "undiagnosed", "Defence Dyslexia Network", "DDN"],
  "/lived-experiences/staff-sergeant-kirk-davis-british-army": ["staff sergeant", "imposter syndrome", "belonging", "soldier story"],
  "/lived-experiences/symon-smith-british-army-veteran": ["veteran story", "founder story", "leaving the Army"],
  "/lived-experiences/major-lena-beardsell": ["major", "officer story", "Operation HERRICK", "Sandhurst", "teaching"],
  "/lived-experiences/liz-oliver-british-army-veteran": ["veteran story", "Royal Army Medical Corps", "undiagnosed", "late diagnosis", "Environmental Health Technician"],
};

/**
 * Safety net of common misspellings, checked before any fuzzy correction. Keys are the typed word
 * (lowercase), values the word to search for instead.
 */
export const SEARCH_MISSPELLINGS: Record<string, string> = {
  dislexia: "dyslexia", dyslexa: "dyslexia", dyslexsia: "dyslexia", dylsexia: "dyslexia", disleksia: "dyslexia",
  dyslexcia: "dyslexia", dislexic: "dyslexic", dyslexic: "dyslexic", dsylexia: "dyslexia", dixlexia: "dyslexia",
  assesment: "assessment", assesement: "assessment", asessment: "assessment", assessmant: "assessment", assesmant: "assessment",
  resetlement: "resettlement", resettlment: "resettlement", resettelment: "resettlement", resetelment: "resettlement",
  vetrans: "veterans", vetrens: "veterans", veterens: "veterans", vetran: "veteran", veteren: "veteran",
  armey: "army", army: "army", arym: "army", navey: "navy", navvy: "navy", rafe: "raf",
  suport: "support", suppot: "support", supprt: "support", sopport: "support", surport: "support",
  diagnoses: "diagnosis", diagnosys: "diagnosis", diagnosed: "diagnosed", diagnoised: "diagnosed", diagnossis: "diagnosis", diognosis: "diagnosis",
  discrimation: "discrimination", descrimination: "discrimination", discrimanation: "discrimination",
  equalty: "equality", equallity: "equality", equility: "equality",
  lerning: "learning", learnin: "learning", credets: "credits", creddits: "credits", credits: "credits",
  recrutment: "recruitment", recruitmant: "recruitment", eligability: "eligibility", eligebility: "eligibility",
};

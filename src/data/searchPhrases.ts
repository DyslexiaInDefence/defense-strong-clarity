/**
 * Everyday phrases mapped to the pages people most likely want, in order.
 * A phrase matches when the query contains it (after word stemming), or contains all of its
 * significant words when it has two or more. Every path must be registered in PUBLIC_PAGES
 * (src/lib/seo.ts); src/data/searchPhrases.test.ts fails otherwise. Visitors never see this text.
 * "Reasonable adjustments" is the civilian Equality Act term; it appears here only because people type it.
 */
export type PhraseIntent = { phrases: string[]; pages: string[] };

const SERVING = "/support/currently-serving";
const SUPPORT_GUIDE = "/insights/what-support-is-available-for-dyslexia-in-the-military-uk";
const START = "/support/start-here";
const FAQ = "/support/faq";
const LEAVING = "/support/leaving-or-left-service";
const BEYOND = "/support/support-beyond-us";
const JSP = "/insights/jsp822-vs-equality-act-dyslexia-military-vs-civilian-uk";
const JOINING = "/support/thinking-of-joining";
const SLC = "/currently-serving/standard-learning-credits";

export const SEARCH_PHRASES: PhraseIntent[] = [
  {
    phrases: [
      "support while in the army", "support in the army", "support while serving", "support in service",
      "serving support", "help while serving", "support in the navy", "support in the raf", "extra time",
      "extra time exams", "exam support", "reasonable adjustments at work", "help in the army", "support at work",
      "currently serving", "still serving", "help at work",
    ],
    pages: [SERVING, SUPPORT_GUIDE, START, FAQ],
  },
  {
    phrases: ["getting help", "get help", "need help", "i need support", "where do i start", "who can help", "need support", "help me", "help", "support", "dyslexia support"],
    pages: [START, "/support/guidance", FAQ, BEYOND],
  },
  {
    phrases: [
      "resettlement", "resettlement support", "support for vets", "veteran support", "support for veterans",
      "support for ex forces", "leaving the army", "leaving army", "leaving the navy", "leaving navy", "leaving the raf",
      "leaving raf", "leaving the forces", "leaving the military", "after service", "getting out", "civvy street",
      "finding a job after the army", "left the army", "ex forces", "ex military", "service leaver", "veteran", "veterans",
    ],
    pages: [LEAVING, BEYOND, JSP],
  },
  { phrases: ["can i join", "want to join", "thinking of joining", "joining up", "join up", "joining the military", "joining the forces"], pages: [JOINING] },
  { phrases: ["joining the army", "join the army", "join army", "joining army"], pages: [JOINING, "/insights/can-you-join-army-with-dyslexia-uk"] },
  { phrases: ["joining the navy", "join the navy", "join navy", "joining navy"], pages: [JOINING, "/insights/can-you-join-navy-with-dyslexia-uk"] },
  { phrases: ["joining the raf", "join the raf", "join raf", "joining raf"], pages: [JOINING, "/insights/can-you-join-raf-with-dyslexia-uk"] },
  {
    phrases: ["pay for assessment", "assessment funding", "dyslexia assessment", "get tested", "get diagnosed", "dyslexia diagnosis", "dyslexia test", "pay for diagnosis", "cost of assessment"],
    pages: [SLC, "/support/downloads-and-tools", "/currently-serving/army-education-centres"],
  },
  {
    phrases: ["help for my child", "my child", "my son", "my daughter", "my husband", "my wife", "my partner", "my soldier", "support someone", "someone i know", "my friend", "my kids", "my colleague"],
    pages: ["/support/supporting-someone"],
  },
  { phrases: ["my rights", "legal rights", "discrimination", "unfair", "disability rights", "treated unfairly"], pages: [JSP, FAQ] },
  { phrases: ["talk to someone", "speak to someone", "message you", "who do i contact", "contact you", "email you"], pages: ["/contact", "/join", "/get-involved"] },
  { phrases: ["slc", "slcs", "elc", "elcs", "learning credits", "standard learning credits", "enhanced learning credits"], pages: [SLC, "/support/downloads-and-tools"] },
  { phrases: ["veteran story", "veterans stories", "real stories", "lived experience"], pages: ["/lived-experiences"] },
  { phrases: ["share my story", "tell my story"], pages: ["/lived-experiences", "/get-involved"] },
];

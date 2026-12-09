import { ArrowRight, ChevronRight, ExternalLink, Info } from "lucide-react";
import { Link } from "@/lib/router-compat";
import { Button } from "@/components/ui/button";
import SupportTabs from "@/components/SupportTabs";
import { TOOLKIT_PDF_URL as TOOLKIT_URL } from "./toolkitLink";
import "./start-here.css";

export const TOOLKIT_PDF_URL = TOOLKIT_URL;

const ADJUSTMENTS_URL = "https://www.gov.uk/reasonable-adjustments-for-disabled-workers";

const audiences = [
  { title: "If you have these conditions", body: "How to explain what you find hard and what helps, and how to ask for workplace adjustments." },
  { title: "If you manage someone", body: "How to understand their strengths and challenges, hold good conversations and agree adjustments." },
];

const steps = [
  "Understand the strengths and the challenges.",
  "Think through how you can help and have good conversations.",
  "Support workplace adjustments.",
];

const situations = [
  { title: "Background noise", happening: "The person is overloaded by overlapping sound and movement and cannot concentrate.", helps: "A quieter desk away from machines and walkways, flexible hours, headphones, and protecting quiet time for focused work." },
  { title: "Too many instructions at once", happening: "A long list given verbally is hard to hold in working memory.", helps: "One or two requests at a time, put them in writing, and ask the person to say back what they will do." },
  { title: "Urgent reading and replying", happening: "Reading, thinking and writing under time pressure takes longer and errors creep in.", helps: "Agree the time they need, give notice, share the question in advance, and do not insist on a spoken answer." },
  { title: "Writing and house style", happening: "Sequencing and spelling difficulties make documents slow to write and to check.", helps: "Clear expectations, templates and past examples, a buddy to check, correct only what matters, and no red pen." },
];

const more = [
  { title: "Start here", description: "Choose the route that sounds most like you.", to: "/support/start-here" },
  { title: "Downloads and tools", description: "Forms, directories and guides.", to: "/support/downloads-and-tools" },
  { title: "FAQ", description: "Quick answers to common questions.", to: "/support/faq" },
  { title: "Insights", description: "The evidence behind this work.", to: "/insights" },
];

const panelClass = "rounded-lg border border-border bg-card p-5 sm:p-8";
const linkFocus = "focus-visible:outline-hidden focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background";
const textLink = `inline-flex min-h-11 items-center gap-1 rounded-sm text-base font-semibold text-foreground underline underline-offset-4 hover:text-primary ${linkFocus}`;

export default function CivilServiceToolkitPage() {
  return (
    <div className="support-staged-page support-route-serving text-foreground">
      <div className="container max-w-6xl px-4 pb-14 pt-4 sm:px-6">
        <nav aria-label="Civil service toolkit breadcrumb" className="mb-5">
          <ol className="flex flex-wrap items-center gap-2 text-base">
            <li><Button asChild variant="link" className="min-h-11 h-auto px-0 text-base"><Link to="/">Home</Link></Button></li>
            <li className="flex items-center gap-2"><ChevronRight aria-hidden="true" className="size-4" /><Button asChild variant="link" className="min-h-11 h-auto px-0 text-base"><Link to="/support/start-here">Get support</Link></Button></li>
            <li className="flex min-h-11 items-center gap-2"><ChevronRight aria-hidden="true" className="size-4" /><span aria-current="page">Civil service toolkit</span></li>
          </ol>
        </nav>
        <SupportTabs activePath="/support/guidance" />

        <div className="support-identity-strip mt-6 flex flex-wrap items-center justify-between gap-x-4 gap-y-1 rounded-lg border border-border bg-card px-4 py-2 sm:px-5">
          <p className="text-base leading-relaxed">You're viewing: <strong>Serving now (including civil service)</strong></p>
          <Link to="/support/start-here" className={textLink}>Not you? Switch</Link>
        </div>

        <header className="pb-10 pt-8">
          <h1 className="mb-4 text-3xl font-bold sm:text-4xl">Line managers toolkit: dyslexia, dyspraxia, dyscalculia and dysgraphia</h1>
          <p className="mb-6 max-w-3xl text-lg leading-relaxed">
            A practical toolkit written by civil servants with these conditions, for them and for their line managers. It is
            useful for anyone who manages, supports or works alongside a dyslexic or dyspraxic colleague, including in Defence.
          </p>
          <Button asChild className="min-h-11 h-auto max-w-full whitespace-normal py-3 text-base">
            <a href={TOOLKIT_URL} target="_blank" rel="noopener noreferrer">
              Open the toolkit (PDF, 46 pages)<ExternalLink aria-hidden="true" className="size-4" />
              <span className="sr-only"> (PDF, opens in a new tab)</span>
            </a>
          </Button>
        </header>

        <section aria-labelledby="who-for" className="mb-12">
          <h2 id="who-for" className="mb-6 text-2xl font-bold">Who it is for</h2>
          <div className="grid gap-5 md:grid-cols-2">
            {audiences.map(a => (
              <article key={a.title} className={`${panelClass} min-w-0`}>
                <h3 className="mb-3 text-xl font-semibold leading-relaxed">{a.title}</h3>
                <p className="text-base leading-relaxed">{a.body}</p>
              </article>
            ))}
          </div>
        </section>

        <section aria-labelledby="three-things" className={`${panelClass} mb-12`}>
          <h2 id="three-things" className="mb-4 text-2xl font-bold">Three things a manager can do</h2>
          <ol className="list-decimal space-y-2 pl-6 text-base leading-relaxed">
            {steps.map(s => <li key={s}>{s}</li>)}
          </ol>
        </section>

        <section aria-labelledby="situations" className="mb-12">
          <h2 id="situations" className="mb-6 text-2xl font-bold">Everyday situations it covers</h2>
          <div className="grid gap-5 md:grid-cols-2">
            {situations.map(s => (
              <article key={s.title} className={`${panelClass} min-w-0`}>
                <h3 className="mb-3 text-xl font-semibold leading-relaxed">{s.title}</h3>
                <h4 className="mb-1 text-base font-bold">What is really happening</h4>
                <p className="mb-4 text-base leading-relaxed">{s.happening}</p>
                <h4 className="mb-1 text-base font-bold">What helps</h4>
                <p className="text-base leading-relaxed">{s.helps}</p>
              </article>
            ))}
          </div>
        </section>

        <section aria-labelledby="passport" className={`${panelClass} mb-12`}>
          <h2 id="passport" className="mb-3 text-2xl font-bold">Adjustments and the Workplace Adjustment Passport</h2>
          <p className="mb-4 max-w-3xl text-base leading-relaxed">
            The Workplace Adjustment Passport records the adjustments you have agreed, so they travel with you between
            managers and departments. It belongs to you and using it is voluntary. Examples include screen reader and
            dictation software, extra reading time and a fixed quiet desk.
          </p>
          <p className="mb-4 max-w-3xl text-base font-semibold leading-relaxed">You do not need a formal diagnosis to ask for adjustments in the Civil Service.</p>
          <a href={ADJUSTMENTS_URL} target="_blank" rel="noopener noreferrer" className={textLink}>
            Reasonable adjustments for disabled workers (GOV.UK)<ExternalLink aria-hidden="true" className="size-4" />
            <span className="sr-only"> (opens in a new tab)</span>
          </a>
        </section>

        <aside role="note" aria-labelledby="rules-differ" className="mb-12 rounded-lg border-2 border-primary bg-card p-5 sm:p-8">
          <h2 id="rules-differ" className="mb-3 flex items-center gap-2 text-2xl font-bold"><Info aria-hidden="true" className="size-6 shrink-0 text-primary" />Military and civil service rules differ</h2>
          <p className="mb-3 max-w-3xl text-base leading-relaxed">
            This toolkit was written for the Civil Service. Serving military personnel are covered by JSP 822 rather than the
            Equality Act work provisions, so what you can expect may differ.
          </p>
          <p className="mb-3 max-w-3xl text-base leading-relaxed">Civil servants employed by the MOD should check their department's own adjustments process.</p>
          <Link to="/insights/jsp822-vs-equality-act-dyslexia-military-vs-civilian-uk" className={textLink}>Read how the two compare<ArrowRight aria-hidden="true" className="size-4" /></Link>
        </aside>

        <p className="mb-12 max-w-3xl text-base leading-relaxed text-muted-foreground">
          Toolkit published by the Civil Service Dyslexia and Dyspraxia Network (CSDDN) with Civil Service HR (around 2020).
          Linked here unaltered. Dyslexia in Defence is independent and not affiliated with the MOD or the Civil Service.
        </p>

        <section aria-labelledby="more-support">
          <h2 id="more-support" className="mb-6 text-2xl font-bold">More in Get support</h2>
          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 sm:gap-5 lg:grid-cols-4">
            {more.map(item => (
              <Link key={item.to} to={item.to} className={`${panelClass} ${linkFocus} flex min-w-0 flex-col p-4 sm:p-5 hover:border-primary`}>
                <h3 className="mb-2 text-lg font-semibold leading-relaxed">{item.title}</h3>
                <p className="text-base leading-relaxed">{item.description}</p>
              </Link>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
}

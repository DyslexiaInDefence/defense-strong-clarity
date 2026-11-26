import { useEffect, useState } from "react";
import { ArrowDown } from "lucide-react";
import { Link } from "@/lib/router-compat";
import DoingWellSection from "@/components/evidence/DoingWellSection";
import CanBeImprovedSection from "@/components/evidence/CanBeImprovedSection";
import YouSaidSection from "@/components/evidence/YouSaidSection";
import SourcesSection from "@/components/evidence/SourcesSection";
import DotField from "@/components/evidence/DotField";
import Reveal from "@/components/evidence/Reveal";
import JumpNavigation, { evidenceSections } from "@/components/evidence/JumpNavigation";
import { useEvidenceMotion } from "@/components/evidence/useEvidenceMotion";
import "@/components/evidence/evidence.css";
import PageTrail from "@/components/PageTrail";
import SupportTabs from "@/components/SupportTabs";
import { trailFor } from "@/data/pageBreadcrumbs";
import "./support/start-here.css";


const SURVEY_COUNT_URL = "https://gbozqvqcriniwfptngzr.supabase.co/functions/v1/submit-survey";

const EvidencePage = () => {
  const motion = useEvidenceMotion();
  const [responseTotal, setResponseTotal] = useState<number | null>(null);

  useEffect(() => {
    const controller = new AbortController();
    const loadResponseTotal = async () => {
      try {
        const response = await fetch(SURVEY_COUNT_URL, { signal: controller.signal });
        if (!response.ok) return;
        const data: unknown = await response.json();
        if (typeof data !== "object" || data === null || !("total" in data)) return;
        const total = (data as { total: unknown }).total;
        if (typeof total === "number" && Number.isFinite(total)) setResponseTotal(total);
      } catch {
        // The counter stays hidden when the total cannot be loaded.
      }
    };
    void loadResponseTotal();
    return () => controller.abort();
  }, []);

  return (
    <div className="evidence-page" onClickCapture={event => {
      const target = event.target;
      if (!(target instanceof Element)) return;
      const anchor = target.closest<HTMLAnchorElement>('a[href*="#"]');
      if (!anchor || event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
      const id = anchor.hash.slice(1);
      const section = document.getElementById(id);
      if (!section) return;
      event.preventDefault();
      window.history.replaceState(window.history.state, "", `#${id}`);
      section.scrollIntoView({ behavior: motion ? "smooth" : "instant", block: "start" });
      section.focus({ preventScroll: true });
    }}>
      <div className="support-staged-page text-foreground">
        <div className="container max-w-6xl px-4 pb-6 pt-4 sm:px-6">
          <PageTrail crumbs={trailFor("/evidence")} label="Get support breadcrumb" />
          <SupportTabs activePath="/insights" onTabPage={false} />
        </div>
      </div>
      <header className="evidence-hero relative overflow-hidden bg-brand-navy py-16 text-brand-navy-foreground md:py-24">
        <DotField />
        <div className="evidence-main relative">
          <div className="container px-4 text-center">
            <Reveal>
              <p className="mb-5 text-base font-medium">Dyslexia in Defence evidence</p>
              <h1 className="mx-auto max-w-3xl text-4xl font-extrabold leading-tight md:text-5xl">The data behind the story</h1>
              <p className="mx-auto mt-6 max-w-2xl text-xl font-light leading-relaxed">What people across Defence are telling us, and what the research says.</p>
            </Reveal>
            <Link to="#what-defence-is-doing-well" className="mx-auto mt-10 flex min-h-11 w-fit flex-col items-center gap-2 rounded-sm px-4 py-2 text-base">Scroll to explore<ArrowDown aria-hidden="true" className="evidence-scroll-arrow h-5 w-5" /></Link>
          </div>
        </div>
      </header>
      <section aria-labelledby="add-your-voice-heading" className="border-b border-border bg-card">
        <div className="evidence-main">
          <div className="container px-4 py-10 sm:px-6 md:py-12">
            <div className="mx-auto max-w-[65ch] text-center">
              <h2 id="add-your-voice-heading" className="text-3xl font-bold leading-tight text-foreground md:text-4xl">Add your voice</h2>
              <p className="mt-4 text-xl leading-relaxed text-muted-foreground">Our survey is free, anonymous and open to anyone with a connection to Defence aged 16 or over. It takes about 3 minutes.</p>
              {responseTotal !== null && <p role="status" aria-live="polite" aria-atomic="true" className="mt-4 text-lg font-semibold text-foreground"><span className="evidence-counter">{responseTotal}</span> responses so far</p>}
              <a href="/your-voice.html" className="mt-6 inline-flex min-h-11 items-center justify-center rounded-md bg-primary px-6 py-3 text-base font-semibold text-primary-foreground transition-colors hover:bg-primary/90">Take the survey</a>
            </div>
          </div>
        </div>
      </section>
      <div className="evidence-content">
      <JumpNavigation />
      <div className="evidence-section-stack">
      {evidenceSections.map((section, index) => (
        <section key={section.id} id={section.id} tabIndex={-1} aria-labelledby={`${section.id}-heading`} className={`evidence-shell evidence-main py-16 md:py-24 ${index % 2 === 0 ? "bg-card" : "bg-muted"}`}>
          <div className="container px-6">
            <div className="mx-auto max-w-[65ch]">
              {section.id === "what-defence-is-doing-well" ? <><Reveal><h2 id={`${section.id}-heading`} className="mb-6 text-3xl font-bold leading-tight text-foreground md:text-4xl">{section.title}</h2></Reveal><DoingWellSection /></> : section.id === "what-can-be-improved" ? <><Reveal><h2 id={`${section.id}-heading`} className="mb-6 text-3xl font-bold leading-tight text-foreground md:text-4xl">{section.title}</h2><p className="text-xl leading-relaxed text-muted-foreground">From training rooms to the transition out of service, and into the wider world of school and work.</p></Reveal><CanBeImprovedSection /></> : section.id === "you-said-we-heard" ? <><Reveal><h2 id={`${section.id}-heading`} className="mb-6 text-3xl font-bold leading-tight text-foreground md:text-4xl">{section.title}</h2></Reveal><YouSaidSection /></> : <><Reveal><h2 id={`${section.id}-heading`} className="mb-6 text-3xl font-bold leading-tight text-foreground md:text-4xl">{section.title}</h2></Reveal><SourcesSection /></>}
              {index === evidenceSections.length - 1 && <Reveal><aside className="mt-12 border-t border-border pt-8"><h3 className="mb-3 text-xl font-bold text-foreground">What the rules say</h3><p className="text-xl leading-relaxed text-foreground">A dedicated page on JSP 822, the Equality Act and your entitlements is coming.</p></aside></Reveal>}
            </div>
          </div>
        </section>
      ))}
      </div>
      </div>
    </div>
  );
};

export default EvidencePage;
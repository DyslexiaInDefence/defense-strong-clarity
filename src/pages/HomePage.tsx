import { Link } from "@/lib/router-compat";
import { ArrowRight } from "lucide-react";
import { Button, buttonVariants } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { livedStories, LIVED_EXPERIENCES_BASE } from "@/data/livedStories";
import HeroPersonnelBand from "@/components/HeroPersonnelBand";
import SupportOrganisationLogo from "@/components/SupportOrganisationLogo";
import { SUPPORT_ORGANISATIONS } from "@/data/supportOrganisations";
import WhyWeAreHereSection from "@/components/whyhere/WhyWeAreHereSection";
import { useEffect, useRef, useState } from "react";
import { useAccessibility } from "@/contexts/AccessibilityContext";

const MEMBERS = 2000;
const TRAINING_RESPONSES = 228;
const LIVED_EXPERIENCES = 92;
const FINAL_COUNTERS = [MEMBERS, TRAINING_RESPONSES, LIVED_EXPERIENCES];
const COUNTER_LABELS = ["Defence Dyslexia Network members", "training responses", "lived experiences shared"];
const numberFormatter = new Intl.NumberFormat("en-GB");

const HomePage = () => {
  const evidenceSection = useRef<HTMLElement>(null);
  const animationStarted = useRef(false);
  const [counters, setCounters] = useState(FINAL_COUNTERS);
  const { reduceMotion } = useAccessibility();

  useEffect(() => {
    const section = evidenceSection.current;
    if (!section) return;
    if (reduceMotion || window.matchMedia("(prefers-reduced-motion: reduce)").matches || document.documentElement.classList.contains("reduce-motion")) {
      setCounters(FINAL_COUNTERS);
      return;
    }
    if (animationStarted.current || !("IntersectionObserver" in window)) return;

    let frame = 0;
    const motionPreference = window.matchMedia("(prefers-reduced-motion: reduce)");
    const stopForReducedMotion = () => {
      if (!motionPreference.matches) return;
      cancelAnimationFrame(frame);
      observer.disconnect();
      setCounters(FINAL_COUNTERS);
    };
    const observer = new IntersectionObserver((entries) => {
      if (!entries.some((entry) => entry.isIntersecting && entry.intersectionRatio >= 0.4)) return;
      if (animationStarted.current) return;
      animationStarted.current = true;
      observer.disconnect();
      if (motionPreference.matches || document.documentElement.classList.contains("reduce-motion")) return;
      setCounters([0, 0, 0]);
      const start = performance.now();
      const animate = (now: number) => {
        const progress = Math.min((now - start) / 1200, 1);
        const eased = 1 - Math.pow(1 - progress, 3);
        setCounters(FINAL_COUNTERS.map((value) => Math.round(value * eased)));
        if (progress < 1) frame = requestAnimationFrame(animate);
      };
      frame = requestAnimationFrame(animate);
    }, { threshold: 0.4 });
    observer.observe(section);
    motionPreference.addEventListener("change", stopForReducedMotion);
    return () => {
      observer.disconnect();
      cancelAnimationFrame(frame);
      motionPreference.removeEventListener("change", stopForReducedMotion);
    };
  }, [reduceMotion]);

  return (
    <>
      {/* Hero */}
      <section className="relative overflow-hidden py-20 md:py-32" aria-label="Hero">
        <div
          className="absolute top-0 left-0 right-0 h-1.5"
          style={{
            background:
            "linear-gradient(90deg, hsl(var(--ribbon-yellow)), hsl(var(--ribbon-blue)), hsl(var(--ribbon-red)), hsl(var(--ribbon-green)), hsl(var(--ribbon-yellow)))",
            backgroundSize: "300% 100%"
          }}
          aria-hidden="true" />
        
        <div
          className="absolute inset-0 -z-10 opacity-30"
          style={{
            background:
            "radial-gradient(ellipse at 30% 20%, hsl(var(--ribbon-blue) / 0.15) 0%, transparent 60%), radial-gradient(ellipse at 70% 80%, hsl(var(--ribbon-green) / 0.1) 0%, transparent 50%)"
          }}
          aria-hidden="true" />
        
        <div className="container mx-auto px-4 text-center">
          <img alt="Shield emblem with a multi-colour ribbon banner reading Dyslexia in Defence" className="mx-auto mb-8 h-40 w-auto sm:h-48 md:h-56 lg:h-64 drop-shadow-lg object-fill" src="/lovable-uploads/4eee789e-61aa-4a04-8ec1-96380d579791.webp" width="620" height="662" fetchPriority="high" />
          <h1 className="mb-4 text-4xl font-extrabold leading-tight tracking-tight text-foreground md:text-5xl lg:text-6xl">
            Dyslexia in Defence — Empowering Dyslexic Talent
          </h1>
          <p className="mx-auto mb-3 max-w-2xl text-sm font-semibold uppercase tracking-wider text-primary">
            For serving personnel, veterans, civil service, and industry
          </p>
          <p className="mx-auto max-w-2xl text-lg leading-relaxed text-muted-foreground md:text-xl">
            Empowering dyslexic talent across Defence, before and after service.
          </p>
          <p className="mx-auto mt-6 inline-flex max-w-full items-center gap-3 rounded-full border border-brand-navy/15 bg-brand-navy/5 px-4 py-1 text-center text-sm font-normal leading-relaxed text-foreground sm:px-5 sm:text-base dark:border-border dark:bg-card">
            <span aria-hidden="true" className="h-2 w-2 shrink-0 rounded-full bg-brand-gold" />
            <span className="min-w-0">
              Permanent invited participant in the{" "}
              <Link to="/appg" className="inline-flex min-h-11 items-center rounded-sm font-semibold text-brand-navy underline underline-offset-4 hover:text-primary focus-visible:outline-hidden focus-visible:ring-2 focus-visible:ring-brand-navy focus-visible:ring-offset-2 focus-visible:ring-offset-background dark:text-brand-gold dark:hover:text-foreground dark:focus-visible:ring-brand-gold">All Party Parliamentary Group</Link>
            </span>
          </p>

          {/* Ribbon wave */}
          <div className="mt-16 flex justify-center" aria-hidden="true">
            <svg width="320" height="40" viewBox="0 0 320 40" fill="none" className="w-full max-w-md opacity-60">
              <path d="M0 20 Q40 0 80 20 T160 20 T240 20 T320 20" stroke="hsl(var(--ribbon-yellow))" strokeWidth="3" fill="none" />
              <path d="M0 24 Q40 4 80 24 T160 24 T240 24 T320 24" stroke="hsl(var(--ribbon-blue))" strokeWidth="3" fill="none" />
              <path d="M0 28 Q40 8 80 28 T160 28 T240 28 T320 28" stroke="hsl(var(--ribbon-red))" strokeWidth="3" fill="none" />
              <path d="M0 32 Q40 12 80 32 T160 32 T240 32 T320 32" stroke="hsl(var(--ribbon-green))" strokeWidth="3" fill="none" />
            </svg>
          </div>
        </div>
      </section>

      <section className="bg-background py-14" aria-labelledby="homepage-start-heading">
        <div className="container mx-auto px-4">
          <h2 id="homepage-start-heading" className="mb-8 text-center text-2xl font-bold text-foreground">
            Where would you like to start?
          </h2>
          <div className="mx-auto grid max-w-5xl gap-6 md:grid-cols-3">
            {[
              { heading: "Get support", text: "Real support for dyslexic people.", to: "/support/start-here", id: "homepage-start-support" },
              { heading: "Get involved", text: "Help change how Defence supports dyslexic talent.", to: "/get-involved", id: "homepage-start-involved" },
              { heading: "Partner with us", text: "Work with us to improve dyslexia support across Defence.", to: "/partner", id: "homepage-start-partner" },
            ].map((item) => (
              <Link
                key={item.to}
                to={item.to}
                aria-labelledby={item.id}
                className="group rounded-lg focus-visible:outline-hidden focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
              >
                <Card className="h-full transition-colors group-hover:border-primary">
                  <CardContent className="flex h-full flex-col p-6">
                    <h3 id={item.id} className="mb-3 text-xl font-bold text-foreground">{item.heading}</h3>
                    <p className="mb-6 text-base leading-relaxed text-muted-foreground">{item.text}</p>
                    <span className={buttonVariants({ size: "lg", className: "mt-auto h-auto min-h-11 whitespace-normal rounded-full px-6 py-3 text-center text-base font-bold" })}>
                      {item.heading}
                    </span>
                  </CardContent>
                </Card>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* One in ten band */}
      <section className="border-t border-border bg-card py-12" aria-label="Dyslexia prevalence across Defence">
        <div className="container mx-auto px-4">
          <div className="mx-auto max-w-3xl text-center">
            <h2 className="mb-3 text-2xl font-bold text-foreground">Supporting the 10% to enable their 100%</h2>
            <p className="text-base leading-relaxed text-muted-foreground md:text-lg">
              We are here for serving personnel, and for those preparing to join or who have already transitioned out.
            </p>
            <p className="mt-6 text-4xl font-extrabold tracking-tight text-primary md:text-5xl">
              18,205
            </p>
            <p className="mx-auto mt-2 max-w-2xl text-base leading-relaxed text-muted-foreground">
              serving UK Armed Forces personnel are likely to be dyslexic — 10 per cent dyslexia prevalence applied to a total strength of 182,050.
            </p>
          </div>

          <div className="mt-8">
            <HeroPersonnelBand />
          </div>

          <p className="mx-auto mt-6 max-w-xl text-center text-xs leading-relaxed text-muted-foreground/70">
            Based on UK dyslexia prevalence estimates of 1 in 10 people, applied to MOD Quarterly Service Personnel Statistics, 1 January 2026.
          </p>
        </div>
      </section>

      {/* Why we are here */}
      <WhyWeAreHereSection />

      {/* Lived Experiences feature */}
      <section className="border-t border-border py-14" aria-label="Real stories from across Defence">
        <div className="container mx-auto px-4">
          <div className="mx-auto max-w-3xl text-center">
            <h2 className="mb-3 text-2xl font-bold text-foreground">Real stories from across Defence</h2>
            <p className="text-base leading-relaxed text-muted-foreground md:text-lg">
              Dyslexia affects people differently. Read lived experiences from people across the defence community.
            </p>
          </div>

          <ul className="mx-auto mt-8 grid max-w-3xl gap-4 sm:grid-cols-3">
            {livedStories.slice(0, 3).map((s) => (
              <li key={s.slug}>
                <Link
                  to={`${LIVED_EXPERIENCES_BASE}/${s.slug}`}
                  className="group flex items-center gap-3 rounded-xl border border-border bg-card p-3 transition-colors hover:border-primary focus-visible:outline-hidden focus-visible:ring-2 focus-visible:ring-ring sm:flex-col sm:items-center sm:gap-2 sm:p-4 sm:text-center"
                >
                  <img
                    src={s.photoUrl}
                    alt={s.photoAlt}
                    loading="lazy"
                    onError={(e) => {
                      (e.currentTarget as HTMLImageElement).style.display = "none";
                    }}
                    className="h-12 w-12 shrink-0 rounded-full border border-border object-cover shadow-xs sm:h-16 sm:w-16"
                  />
                  <div className="min-w-0">
                    <p className="truncate text-sm font-semibold text-foreground">{s.name}</p>
                    <p className="truncate text-xs text-muted-foreground">{s.role}</p>
                  </div>
                </Link>
              </li>
            ))}
          </ul>

          <div className="mt-8 text-center">
            <Link to="/lived-experiences">
              <Button variant="outline" size="lg" className="rounded-full border-2 border-primary px-8 text-sm font-bold text-primary hover:bg-primary hover:text-primary-foreground">
                Read lived experiences
                <ArrowRight className="ml-2 h-4 w-4" />
              </Button>
            </Link>
          </div>

        </div>
      </section>

      <section
        ref={evidenceSection}
        aria-labelledby="homepage-evidence-heading"
        className="relative overflow-hidden border-t border-border bg-brand-navy py-14 text-brand-navy-foreground"
      >
        <svg aria-hidden="true" focusable="false" viewBox="0 0 1200 480" preserveAspectRatio="xMidYMid slice" className="pointer-events-none absolute inset-0 h-full w-full opacity-[0.08]">
          {Array.from({ length: 600 }, (_, index) => {
            const lit = index % 10 === Math.floor(index / 40) % 10;
            const colour = ["fill-ribbon-yellow", "fill-ribbon-blue", "fill-ribbon-red", "fill-ribbon-green"][Math.floor(index / 10) % 4];
            return <circle key={index} cx={15 + (index % 40) * 30} cy={15 + Math.floor(index / 40) * 32} r={lit ? 2.5 : 1.5} className={lit ? colour : "fill-brand-navy-foreground"} />;
          })}
        </svg>
        <div className="container relative mx-auto px-4 text-center">
          <h2 id="homepage-evidence-heading" className="text-3xl font-extrabold leading-tight md:text-4xl">Behind the 18,205</h2>
          <p className="mt-3 text-lg font-light leading-relaxed md:text-xl">What people across Defence are telling us</p>
          <div className="mt-8">
            <Button asChild size="lg" className="min-h-11 h-auto max-w-full whitespace-normal rounded-full bg-brand-gold px-8 py-3 text-base font-bold text-brand-gold-foreground hover:bg-brand-gold/90 focus-visible:ring-brand-gold focus-visible:ring-offset-brand-navy">
              <Link to="/evidence">The data behind the story <ArrowRight className="h-5 w-5" aria-hidden="true" /></Link>
            </Button>
          </div>
          <dl className="mx-auto mt-10 grid max-w-4xl gap-8 md:grid-cols-3">
            {FINAL_COUNTERS.map((value, index) => (
              <div key={COUNTER_LABELS[index]} className="flex flex-col items-center gap-2">
                <dd className="order-first min-h-12 text-4xl font-extrabold leading-tight tabular-nums md:text-5xl">
                  <span className="sr-only">{numberFormatter.format(value)}{index === 0 ? "+" : ""}</span>
                  <span aria-hidden="true">{numberFormatter.format(counters[index] ?? value)}{index === 0 ? "+" : ""}</span>
                </dd>
                <dt className="text-sm leading-relaxed text-brand-navy-foreground/80">{COUNTER_LABELS[index]}</dt>
              </div>
            ))}
          </dl>
        </div>
      </section>

      {/* Support Beyond Us: every organisation's logo once, linking to its site. */}
      <section className="border-t border-border bg-white py-16" aria-labelledby="support-beyond-us-heading">
        <div className="container mx-auto px-4">
          <h2 id="support-beyond-us-heading" className="mb-3 text-center text-2xl font-bold" style={{ color: "#09245B" }}>
            Support Beyond Us
          </h2>
          <p className="mx-auto mb-8 max-w-xl text-center text-sm leading-relaxed text-muted-foreground">
            Independent organisations we work alongside and are happy to recommend.
          </p>
          <ul className="mx-auto flex max-w-5xl flex-wrap justify-center gap-4" aria-label="Support organisations">
            {SUPPORT_ORGANISATIONS.map(organisation => (
              <li key={organisation.name} className="w-[calc((100%-1rem)/2)] sm:w-[calc((100%-2rem)/3)] lg:w-[calc((100%-4rem)/5)]">
                <a
                  href={organisation.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex h-28 items-center justify-center rounded-md border border-border bg-white p-3 transition-transform duration-300 hover:scale-105 focus-visible:outline-hidden focus-visible:ring-2 focus-visible:ring-ring motion-reduce:transition-none motion-reduce:hover:scale-100"
                >
                  <SupportOrganisationLogo organisation={organisation} />
                </a>
              </li>
            ))}
          </ul>
          <div className="mt-8 flex justify-center">
            <Button asChild className="min-h-11 h-auto max-w-full whitespace-normal rounded-full px-8 py-3 text-base font-bold">
              <Link to="/support/support-beyond-us">Find out more<ArrowRight aria-hidden="true" className="size-4 shrink-0" /></Link>
            </Button>
          </div>
        </div>
      </section>

      {/* Mission */}
      <section className="border-t border-border py-16" aria-label="Mission">
        <div className="container mx-auto px-4">
          <div className="mx-auto max-w-2xl text-center">
            <h2 className="mb-4 text-2xl font-bold text-foreground">What We Do</h2>
            <p className="text-lg leading-relaxed text-muted-foreground">
              We connect dyslexic individuals across service, transition, and industry environments — providing peer support, curated resources, and signposting to trusted services.
            </p>
            <p className="mt-4 text-sm text-muted-foreground">
              <Link to="/about" className="text-primary font-semibold hover:underline">Learn more about us</Link>
            </p>
          </div>
        </div>
      </section>
    </>);


};

export default HomePage;
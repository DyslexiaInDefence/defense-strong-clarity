import { ExternalLink } from "lucide-react";
import { Button } from "@/components/ui/button";
import PageTrail from "@/components/PageTrail";
import { trailFor } from "@/data/pageBreadcrumbs";

export const BDA_APPG_URL = "https://www.bdadyslexia.org.uk/support-us/campaigns/all-party-parliamentary-group-for-dyslexia";

const aims = [
  "Increase understanding of dyslexia across Parliament.",
  "Make sure policymakers stay informed about the experiences of dyslexic learners and adults.",
  "Examine how education, employment and public services can better support people with dyslexia.",
  "Engage with experts, practitioners and people with lived experience.",
];

const officers = [
  { role: "Chair", name: "Juliet Campbell MP", party: "Labour" },
  { role: "Vice Chair", name: "Lord Addington", party: "Liberal Democrat" },
  { role: "Vice Chair", name: "Lord Kamall", party: "Conservative" },
  { role: "Officer", name: "David Baines MP", party: "Labour" },
];

const examined = [
  { date: "9 June 2025", title: "Teacher Training: Getting it Right", summary: "Whether all teachers are equipped to support dyslexic learners." },
  { date: "9 September 2025", title: "Early Identification, Screening and Assessment", summary: "How earlier identification improves attainment and confidence." },
  { date: "12 January 2026", title: "The Case for a National Dyslexia Strategy", summary: "A coordinated, cross government approach to outcomes." },
  { date: "4 March 2026", title: "Dyslexia and Youth Employment (NEET)", summary: "Why dyslexic young people are at higher risk of being not in education, employment or training." },
];

const comingUp = [
  { date: "1 February 2027", detail: "4:30 to 6:00pm, Portcullis House: the Milburn and Timms reviews." },
  { date: "22 March 2027", detail: "Topic to be confirmed." },
  { date: "14 June 2027", detail: "Topic to be confirmed." },
];

const panelClass = "rounded-lg border border-border bg-card p-5 sm:p-8";
const sectionHeading = "mb-4 text-2xl font-bold";
const body = "max-w-3xl text-base leading-relaxed";
const ribbon = "linear-gradient(90deg, hsl(var(--ribbon-yellow)), hsl(var(--ribbon-blue)), hsl(var(--ribbon-red)), hsl(var(--ribbon-green)))";

export default function AppgPage() {
  return (
    <div className="text-foreground">
      <div className="container max-w-6xl px-4 pb-14 pt-4 sm:px-6">
        <PageTrail crumbs={trailFor("/appg")} label="About us breadcrumb" />

        <header className="pb-10 pt-4">
          <h1 className="mb-4 text-3xl font-bold sm:text-4xl">All Party Parliamentary Group for Dyslexia</h1>
          <div aria-hidden="true" className="mb-5 h-1 w-24 rounded-full" style={{ backgroundImage: ribbon }} />
          <p className="max-w-3xl text-lg leading-relaxed">
            Dyslexia in Defence is a permanent invited participant in the APPG for Dyslexia, and receives an invitation to every meeting.
          </p>
        </header>

        <section aria-labelledby="what-is-an-appg" className={`${panelClass} mb-12`}>
          <h2 id="what-is-an-appg" className={sectionHeading}>What is an APPG?</h2>
          <p className={`${body} mb-4`}>
            An All Party Parliamentary Group is an informal group of MPs and Peers from different parties who share an interest
            in a subject. It is not a committee of the House of Commons or the House of Lords and has no formal powers. Its
            value is in bringing evidence, experts and lived experience in front of the people who make policy.
          </p>
          <p className={body}>
            The APPG for Dyslexia brings together Members of both Houses who want to improve outcomes for children, young
            people and adults with dyslexia and other specific learning difficulties. It must meet at least twice a reporting year.
          </p>
        </section>

        <section aria-labelledby="appg-aims" className={`${panelClass} mb-12`}>
          <h2 id="appg-aims" className={sectionHeading}>What the APPG sets out to do</h2>
          <ul className="list-disc space-y-2 pl-6 text-base leading-relaxed">
            {aims.map(aim => <li key={aim}>{aim}</li>)}
          </ul>
        </section>

        <section aria-labelledby="who-runs-it" className={`${panelClass} mb-12`}>
          <h2 id="who-runs-it" className={sectionHeading}>Who runs it</h2>
          <p className={`${body} mb-4`}>
            The Secretariat is provided by the British Dyslexia Association, which has held that role since 2017.
          </p>
          <p className={`${body} mb-3`}>Officers, as listed in the APPG Annual Report 2024 to 2025:</p>
          <ul className="mb-4 grid gap-3 sm:grid-cols-2">
            {officers.map(o => (
              <li key={o.name} className="rounded-lg border border-border p-4 text-base leading-relaxed">
                <span className="block font-semibold">{o.role}</span>
                {o.name} ({o.party})
              </li>
            ))}
          </ul>
          <p className={`${body} text-muted-foreground`}>
            Officers and membership can change, so see the British Dyslexia Association page for the current list.
          </p>
        </section>

        <section aria-labelledby="why-defence" className={`${panelClass} mb-12`}>
          <h2 id="why-defence" className={sectionHeading}>Why it matters to Defence</h2>
          <p className={`${body} mb-4`}>
            Dyslexia affects around 10 per cent of the UK population, and many people remain undiagnosed.
          </p>
          <figure className="mb-4 max-w-3xl rounded-lg border-l-4 border-primary bg-muted p-4 sm:p-5">
            <figcaption className="mb-2 text-base font-bold">Figures presented to the APPG, January 2026</figcaption>
            <p className="text-base leading-relaxed">
              Around 40 per cent of pupils with dyslexia achieve a pass in GCSE English and Maths, compared with around 72 per
              cent of their peers.
            </p>
          </figure>
          <p className={`${body} mb-4`}>
            Those same entry requirements and employment practices shape who can join, stay and progress in Defence.
          </p>
          <p className={body}>
            Our role is to attend, listen and bring the perspective of dyslexic people across Defence into those discussions.
          </p>
        </section>

        <section aria-labelledby="meetings-attended" className="mb-12">
          <h2 id="meetings-attended" className={sectionHeading}>Meetings we have attended</h2>
          <article className="rounded-lg bg-brand-navy p-5 text-brand-navy-foreground sm:p-8">
            <p className="mb-2 text-base font-semibold">7 December 2026</p>
            <h3 className="mb-3 text-xl font-bold leading-relaxed">Hidden in Plain Sight: Building More Inclusive Employment Practices</h3>
            <p className="max-w-3xl text-base leading-relaxed">
              Dyslexia in Defence attended as its first APPG meeting as a permanent invited participant.
            </p>
          </article>
        </section>

        <section aria-labelledby="appg-examined" className="mb-12">
          <h2 id="appg-examined" className={sectionHeading}>What the APPG has examined, 2025 to 2026</h2>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {examined.map(m => (
              <article key={m.date} className="min-w-0 rounded-lg border border-border bg-card p-4 sm:p-5">
                <p className="mb-1 text-base font-semibold text-muted-foreground">{m.date}</p>
                <h3 className="mb-2 text-lg font-semibold leading-relaxed">{m.title}</h3>
                <p className="text-base leading-relaxed">{m.summary}</p>
              </article>
            ))}
          </div>
        </section>

        <section aria-labelledby="coming-up" className={`${panelClass} mb-12`}>
          <h2 id="coming-up" className={sectionHeading}>Coming up</h2>
          <p className={`${body} mb-4`}>From the British Dyslexia Association page:</p>
          <ul className="mb-4 space-y-3 text-base leading-relaxed">
            {comingUp.map(m => (
              <li key={m.date}><strong>{m.date}</strong>, {m.detail}</li>
            ))}
          </ul>
          <p className={`${body} text-muted-foreground`}>Dates and topics are set by the APPG Secretariat and may change.</p>
        </section>

        <section aria-labelledby="find-out-more" className="mb-12">
          <h2 id="find-out-more" className={sectionHeading}>Find out more</h2>
          <Button asChild className="min-h-11 h-auto max-w-full whitespace-normal py-3 text-base">
            <a href={BDA_APPG_URL} target="_blank" rel="noopener noreferrer">
              APPG page on the British Dyslexia Association website<ExternalLink aria-hidden="true" className="size-4 shrink-0" />
              <span className="sr-only"> (opens in a new tab)</span>
            </a>
          </Button>
        </section>

        <p role="note" className="max-w-3xl text-base leading-relaxed text-muted-foreground">
          This is not an official website or feed of the House of Commons or the House of Lords, and it has not been approved
          by either House or their committees. The APPG sets its own views. Dyslexia in Defence is an independent, volunteer
          led initiative. Taking part in the APPG does not mean endorsement by or of Parliament, the British Dyslexia
          Association or the Ministry of Defence.
        </p>
      </div>
    </div>
  );
}

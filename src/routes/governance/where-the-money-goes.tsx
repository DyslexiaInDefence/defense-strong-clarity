import { createFileRoute } from "@tanstack/react-router";
import PolicyLayout from "@/components/PolicyLayout";
import { pageHead } from "@/lib/seo";

const sections = [
  { id: "no-cut", title: "Our funding is by sponsorship and grants, not by those who we support." },
  { id: "who-pays", title: "Who pays for the work" },
  { id: "spending-order", title: "Where any money goes, in this order" },
  { id: "open-books", title: "Open books" },
];

export const Route = createFileRoute("/governance/where-the-money-goes")({
  head: () => pageHead("/governance/where-the-money-goes"),
  component: WhereTheMoneyGoes,
});

function WhereTheMoneyGoes() {
  return (
    <PolicyLayout
      title="Where the money goes"
      summary=""
      sections={sections}
      showRibbon={false}
      summaryAccent={false}
      showEnquiries={false}
    >
      <section id="no-cut" className="rounded-xl border border-border border-l-8 border-l-ribbon-red bg-ribbon-red/5 p-6 sm:p-8">
        <h2 className="mb-4 text-2xl font-bold leading-snug text-foreground sm:text-3xl">Our funding is by sponsorship and grants, not by those who we support.</h2>
        <p className="text-lg leading-relaxed text-foreground">We are sustained by sponsorship and grants to keep the network going. We don't take any cut from money provided by those we support.</p>
      </section>

      <section id="who-pays" className="rounded-xl border border-border bg-card p-6">
        <h2 className="mb-3 text-xl font-bold text-foreground sm:text-2xl">Who pays for the work</h2>
        <p className="leading-relaxed text-foreground">Right now the founder funds everything personally. No outside money has come in. If sponsors or grants arrive, we say so here.</p>
      </section>

      <section id="spending-order">
        <h2 className="mb-4 text-xl font-bold text-foreground sm:text-2xl">Where any money goes, in this order</h2>
        <ol className="grid list-none gap-3 p-0">
          {[
            "People are paid for their time on paid work.",
            "Expenses, such as running costs and travel.",
            "Anything left goes back into the network.",
          ].map((text, index) => (
            <li key={text} className="flex items-center gap-4 rounded-xl border border-border bg-card p-5">
              <span aria-hidden="true" className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-secondary text-2xl font-bold text-foreground">{index + 1}</span>
              <p className="min-w-0 leading-relaxed text-foreground">{text}</p>
            </li>
          ))}
        </ol>
      </section>

      <section id="open-books" className="rounded-xl border border-border bg-card p-6">
        <h2 className="mb-4 text-xl font-bold text-foreground sm:text-2xl">Open books</h2>
        <ul className="list-disc space-y-3 pl-5 text-foreground">
          <li>We publish who funds us and how it is used, every year and whenever funding arrives.</li>
          <li>We keep the CIC's money separate from personal money.</li>
          <li>We turn down funding that would compromise our independence.</li>
        </ul>
      </section>

      <p className="text-foreground">
        Questions about our money? Contact us at{" "}
        <a href="mailto:contact@dyslexiaindefence.com" className="inline-flex min-h-11 max-w-full items-center break-all font-semibold text-foreground underline underline-offset-4 focus-visible:outline-hidden focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2">contact@dyslexiaindefence.com</a>
      </p>
    </PolicyLayout>
  );
}
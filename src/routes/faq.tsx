import { faqs, SITE_URL } from "@/lib/site-content";
import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowUpRight } from "lucide-react";
import { PageHero } from "@/components/site/SiteChrome";
import { FaqAnswers } from "@/components/site/FaqAnswers";

export const Route = createFileRoute("/faq")({
  head: () => ({
    meta: [
      { title: "FAQ | Egypt Sourcing & Export Development | STANDARDS" },
      {
        name: "description",
        content:
          "Answers for international buyers sourcing from Egypt and Egyptian manufacturers developing export opportunities.",
      },
      { property: "og:title", content: "Sourcing & Export Development FAQ | STANDARDS" },
      {
        property: "og:description",
        content:
          "Questions about supplier verification, Egyptian manufacturer eligibility, buyer outreach and inquiry handoff.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
      { property: "og:url", content: `${SITE_URL}/faq` },
    ],
    links: [{ rel: "canonical", href: `${SITE_URL}/faq` }],
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "FAQPage",
          url: `${SITE_URL}/faq`,
          mainEntity: faqs.map((faq) => ({
            "@type": "Question",
            name: faq.question,
            acceptedAnswer: { "@type": "Answer", text: faq.answer },
          })),
        }),
      },
    ],
  }),
  component: Faq,
});

const groups = [
  { audience: "buyer", title: "International buyers" },
  { audience: "manufacturer", title: "Egyptian manufacturers" },
  { audience: "shared", title: "Working with STANDARDS" },
] as const;

function Faq() {
  return (
    <>
      <PageHero
        eyebrow="FAQ"
        title="Frequently asked questions"
        intro="Find answers about sourcing from Egypt, developing exports and working with STANDARDS."
      />
      <section className="container-x grid gap-10 py-14 md:py-20 lg:grid-cols-12 lg:gap-16">
        <aside className="h-fit border border-border bg-section p-5 lg:sticky lg:top-24 lg:col-span-3">
          <nav aria-label="FAQ topics">
            <p className="mb-4 font-semibold text-navy">Jump to a topic</p>
            <ul className="space-y-3">
              {groups.map((group) => (
                <li key={group.audience}>
                  <Link
                    to="/faq"
                    hash={group.audience}
                    className="font-semibold text-navy hover:text-primary"
                  >
                    {group.title}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
          <Link
            to="/industries"
            className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-primary hover:underline"
          >
            Explore focus sectors <ArrowUpRight className="size-4" />
          </Link>
        </aside>
        <div className="min-w-0 space-y-10 lg:col-span-9">
          {groups.map((group) => (
            <section key={group.audience} id={group.audience} className="scroll-mt-24">
              <h2 className="mb-4 font-serif text-2xl font-medium text-navy">{group.title}</h2>
              <FaqAnswers audience={group.audience} />
            </section>
          ))}
        </div>
      </section>
    </>
  );
}

import { SITE_URL } from "@/lib/site-content";
import { createFileRoute, Link } from "@tanstack/react-router";
import tradeImage from "@/assets/about-international-trade.jpg";
import { PageHero, CtaBand } from "@/components/site/SiteChrome";

export const Route = createFileRoute("/about")({
  head: () => ({
    meta: [
      { title: "About STANDARDS INTERNATIONAL | Sourcing & Export Development" },
      {
        name: "description",
        content:
          "Learn how STANDARDS supports international buyers sourcing from Egypt and Egyptian manufacturers developing exports.",
      },
      { property: "og:title", content: "About STANDARDS" },
      {
        property: "og:description",
        content: "Commercial support for international buyers and Egyptian manufacturers.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
      { property: "og:url", content: `${SITE_URL}/about` },
    ],
    links: [{ rel: "canonical", href: `${SITE_URL}/about` }],
  }),
  component: About,
});

const values = [
  ["Reliability", "Set milestones and follow up on the commitments within our scope."],
  ["Transparency", "Share findings, open questions and the basis for recommendations."],
  [
    "Commercial intelligence",
    "Assess product fit, supplier evidence and market demand before recommending a next step.",
  ],
  [
    "Professional execution",
    "Define responsibilities and coordinate actions after customer approval.",
  ],
  [
    "Long-term partnerships",
    "Use feedback from each engagement to improve repeat sourcing or sales activity.",
  ],
  [
    "International market expertise",
    "Account for destination requirements and commercial conditions when assessing opportunities.",
  ],
];

function About() {
  return (
    <>
      <PageHero
        eyebrow="About us"
        title="A commercial partner for sourcing and export development"
        intro="STANDARDS helps international buyers work with Egyptian suppliers and helps Egyptian manufacturers develop international sales opportunities. Each division can be engaged independently."
      />
      <section className="container-x grid gap-10 py-16 md:grid-cols-2">
        <div className="border-t-2 border-primary pt-5">
          <h2 className="font-serif text-2xl font-medium text-navy">
            International Buyer Services
          </h2>
          <p className="mt-3 text-muted-foreground">
            Find Egyptian suppliers, evaluate the evidence and coordinate purchasing, production
            follow-up or local representation.
          </p>
          <Link
            to="/international-buyer-services"
            className="mt-4 inline-block font-semibold text-primary hover:underline"
          >
            Explore buyer services
          </Link>
        </div>
        <div className="border-t-2 border-navy pt-5">
          <h2 className="font-serif text-2xl font-medium text-navy">Export Development Services</h2>
          <p className="mt-3 text-muted-foreground">
            Egyptian manufacturers can assess readiness, choose markets, approach qualified buyers
            and develop commercial opportunities.
          </p>
          <Link
            to="/export-development-services"
            className="mt-4 inline-block font-semibold text-primary hover:underline"
          >
            Explore export development services
          </Link>
        </div>
      </section>
      <img
        src={tradeImage}
        alt="AI-created illustration of a modern trade office overlooking a container port"
        width={1536}
        height={768}
        loading="lazy"
        className="h-[280px] w-full object-cover md:h-[420px]"
      />
      <section className="container-x py-24">
        <p className="eyebrow">Values</p>
        <h2 className="mt-4 text-3xl font-serif font-medium tracking-tight md:text-5xl">
          What we stand for
        </h2>
        <div className="mt-12 grid gap-10 md:grid-cols-3">
          {values.map(([t, b]) => (
            <div key={t} className="border-t-2 border-primary pt-5">
              <h3 className="text-xl font-bold">{t}</h3>
              <p className="mt-2 text-muted-foreground">{b}</p>
            </div>
          ))}
        </div>
      </section>
      <section className="border-t border-border bg-card">
        <div className="container-x grid gap-12 py-24 md:grid-cols-2">
          <h2 className="text-3xl font-serif font-medium tracking-tight md:text-4xl">
            Roles, approvals and confidentiality
          </h2>
          <div className="space-y-4 text-lg text-muted-foreground">
            <p>
              We agree the scope and authority for each engagement. Customers approve commercial
              commitments. Independent or authorized providers perform regulated services.
            </p>
            <p>
              If buyer and manufacturer engagements overlap, we identify and disclose our roles and
              relevant incentives. We work with both parties only with informed written consent and
              appropriate confidentiality safeguards. If a conflict remains unresolved, we decline
              or step away from the affected role.
            </p>
          </div>
        </div>
      </section>
      <CtaBand />
    </>
  );
}

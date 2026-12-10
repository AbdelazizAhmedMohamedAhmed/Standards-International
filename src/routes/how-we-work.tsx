import { SITE_URL } from "@/lib/site-content";
import { createFileRoute, Link } from "@tanstack/react-router";
import factory from "@/assets/real-inspection.jpg";
import handshake from "@/assets/real-handshake.jpg";
import { divisionJourneys, tradePreparation } from "@/lib/site-content";
import { PageHero } from "@/components/site/SiteChrome";
import { FaqAnswers } from "@/components/site/FaqAnswers";

export const Route = createFileRoute("/how-we-work")({
  head: () => ({
    meta: [
      { title: "How We Work | Buyer Sourcing & Export Development | STANDARDS" },
      {
        name: "description",
        content:
          "See how STANDARDS works with international buyers sourcing from Egypt and with Egyptian manufacturers developing export opportunities.",
      },
      { property: "og:title", content: "How We Work — STANDARDS" },
      {
        property: "og:description",
        content:
          "Compare the buyer sourcing and manufacturer export development journeys, from initial brief through order coordination.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
      { property: "og:url", content: `${SITE_URL}/how-we-work` },
    ],
    links: [{ rel: "canonical", href: `${SITE_URL}/how-we-work` }],
  }),
  component: HowWeWork,
});

function HowWeWork() {
  return (
    <>
      <PageHero
        eyebrow="How we work"
        title="How sourcing and export projects work"
        intro="Follow the stages for your division to see what we prepare, when you make decisions and how we coordinate orders."
      >
        <nav aria-label="Project journeys" className="mt-6">
          <ul className="flex flex-wrap gap-x-6 gap-y-3">
            {divisionJourneys.map((journey) => (
              <li key={journey.id}>
                <Link
                  to="/how-we-work"
                  hash={journey.id}
                  className="font-semibold text-primary underline-offset-4 hover:underline"
                >
                  {journey.audience}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      </PageHero>
      <div className="container-x space-y-12 py-14 md:py-20">
        {divisionJourneys.map((journey) => (
          <section
            key={journey.id}
            id={journey.id}
            aria-labelledby={`${journey.id}-heading`}
            className="grid scroll-mt-24 gap-8 border-t border-border pt-8 lg:grid-cols-[minmax(0,0.65fr)_minmax(0,1.35fr)] lg:gap-12"
          >
            <div>
              <h2
                id={`${journey.id}-heading`}
                className="font-serif text-3xl font-medium text-navy"
              >
                {journey.audience}
              </h2>
              <Link
                to={
                  journey.id === "buyers"
                    ? "/international-buyer-services"
                    : "/export-development-services"
                }
                className="mt-3 inline-block font-semibold text-primary hover:underline"
              >
                {journey.id === "buyers"
                  ? "Explore buyer services"
                  : "Explore export development services"}
              </Link>
              <img
                src={journey.id === "buyers" ? factory : handshake}
                alt=""
                width={journey.id === "buyers" ? 1280 : 1600}
                height={journey.id === "buyers" ? 1600 : 1008}
                loading="lazy"
                className="mt-6 hidden aspect-[4/3] w-full object-cover lg:block"
              />
            </div>
            <ol className="grid gap-5 sm:grid-cols-2">
              {journey.stages.map((stage, index) => (
                <li key={stage.title} className="border-l-2 border-primary pl-4">
                  <h3 className="text-base font-semibold text-navy">
                    {index + 1}. {stage.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{stage.body}</p>
                </li>
              ))}
            </ol>
          </section>
        ))}
      </div>
      <section className="border-t border-border bg-card">
        <div className="container-x py-14 md:py-20">
          <p className="eyebrow">Before we begin</p>
          <h2 className="mt-4 font-serif text-3xl font-medium text-navy md:text-4xl">
            What to prepare
          </h2>
          <div className="mt-8 grid gap-8 md:grid-cols-3">
            {tradePreparation.map((item) => (
              <div key={item.title} className="border-t border-border pt-5">
                <h3 className="text-lg font-semibold text-navy">{item.title}</h3>
                <p className="mt-3 leading-relaxed text-muted-foreground">{item.body}</p>
              </div>
            ))}
          </div>
          <p className="mt-8 text-sm text-muted-foreground">
            Manufacturers should also prepare their Egyptian factory location, export objective and
            available capacity. Requirements for certification, inspection, payment and delivery
            depend on the product and destination.
          </p>
        </div>
      </section>
      <section className="border-t border-border">
        <div className="container-x grid gap-10 py-14 md:py-20 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-3">
            <p className="eyebrow">FAQ</p>
            <h2 className="mt-4 font-serif text-3xl font-medium text-navy">
              Frequently asked questions
            </h2>
          </div>
          <div className="min-w-0 lg:col-span-9">
            <FaqAnswers />
          </div>
        </div>
      </section>
    </>
  );
}

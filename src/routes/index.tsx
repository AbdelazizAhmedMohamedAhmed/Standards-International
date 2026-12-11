import { SITE_URL } from "@/lib/site-content";
import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";
import { tradePhotos } from "@/lib/trade-photos";
import { TradeImage } from "@/components/site/TradeImage";
import { PhotoCard } from "@/components/site/PhotoCard";
import { industries } from "@/lib/site-content";
import { industryPhotos } from "@/lib/industry-photos";

const title = "International Sourcing & Export Development | STANDARDS INTERNATIONAL";
const description =
  "STANDARDS helps international buyers source, evaluate and manage Egyptian suppliers, and helps Egyptian manufacturers find buyers and develop export opportunities.";

const divisions = [
  {
    title: "International Buyer Services",
    path: "/international-buyer-services",
    eyebrow: "For international buyers",
    photo: tradePhotos.warehouse,
    overview:
      "Find Egyptian suppliers, assess a potential supplier or get local support with an existing order.",
  },
  {
    title: "Export Development Services",
    path: "/export-development-services",
    eyebrow: "For Egyptian manufacturers",
    photo: tradePhotos.handshake,
    overview:
      "For Egyptian manufacturers seeking their first export customers, new markets or additional orders.",
  },
] as const;

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title },
      { name: "description", content: description },
      { property: "og:title", content: title },
      { property: "og:description", content: description },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
      { property: "og:url", content: SITE_URL },
    ],
    links: [
      { rel: "canonical", href: SITE_URL },
      { rel: "alternate", href: `${SITE_URL}/index.md`, type: "text/markdown" },
    ],
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "WebPage",
          "@id": `${SITE_URL}/#webpage`,
          url: SITE_URL,
          name: title,
          description,
          isPartOf: { "@id": `${SITE_URL}/#website` },
          about: { "@id": `${SITE_URL}/#organization` },
          mainEntity: {
            "@type": "ItemList",
            itemListElement: divisions.map((division, index) => ({
              "@type": "ListItem",
              position: index + 1,
              name: division.title,
              url: `${SITE_URL}${division.path}`,
            })),
          },
        }),
      },
    ],
  }),
  component: Index,
});

const reasons = [
  {
    t: "Clear standards",
    b: "We agree on product specifications, commercial priorities and the checks each project needs.",
  },
  {
    t: "Commercial integrity",
    b: "We document findings, identify open questions and confirm who makes each decision.",
  },
  {
    t: "Commercial research",
    b: "We assess the fit between product requirements, manufacturing capabilities and buyer demand.",
  },
  {
    t: "Order follow-through",
    b: "We coordinate agreed milestones and follow up on outstanding actions with the parties involved.",
  },
];

function Index() {
  return (
    <>
      <section className="relative isolate overflow-hidden bg-navy">
        <TradeImage
          photo={tradePhotos.terminal}
          sizes="(min-width: 768px) 62vw, 100vw"
          priority
          decorative
          className="absolute inset-0 -z-20 size-full object-cover object-[63%_50%] md:left-[38%] md:w-[62%] md:object-center"
        />
        <div className="absolute inset-0 -z-10 bg-linear-to-b from-navy/85 via-navy/90 via-75% to-navy/45 md:bg-linear-to-r md:from-navy md:via-navy/85 md:via-50% md:to-navy/15" />
        <div className="container-x pt-12 pb-16 sm:py-16 lg:py-24">
          <p className="eyebrow fade-up !text-gold">
            International Sourcing &amp; Export Development
          </p>
          <h1 className="fade-up mt-4 max-w-3xl text-balance font-serif text-4xl font-medium leading-[1.04] tracking-tight text-navy-foreground sm:text-5xl lg:text-7xl">
            Connecting Egyptian Manufacturing with Global Demand.
          </h1>
          <p className="fade-up mt-5 max-w-2xl text-base sm:text-lg text-navy-foreground/95">
            We help international buyers source, evaluate and manage Egyptian suppliers. We help
            Egyptian manufacturers identify international buyers, develop export opportunities and
            coordinate orders.
          </p>
          <div className="fade-up mt-7 flex flex-wrap gap-3">
            <Link
              to="/international-buyer-services"
              className="inline-flex items-center gap-2 bg-primary px-5 py-3 text-sm font-semibold text-primary-foreground transition hover:bg-background hover:text-navy"
            >
              International Buyer Services <ArrowRight className="size-4" />
            </Link>
            <Link
              to="/export-development-services"
              className="inline-flex items-center gap-2 border border-navy-foreground/60 bg-navy px-5 py-3 text-sm font-semibold text-navy-foreground transition hover:bg-background hover:text-navy"
            >
              Export Development Services <ArrowRight className="size-4" />
            </Link>
          </div>
        </div>
      </section>

      <section
        className="border-b border-border bg-section"
        aria-label="Sourcing and export services"
      >
        <div className="container-x grid gap-5 py-10 sm:gap-6 md:grid-cols-2 md:py-14">
          {divisions.map((division) => (
            <PhotoCard
              key={division.path}
              photo={division.photo}
              eyebrow={division.eyebrow}
              title={division.title}
              description={division.overview}
            >
              <Link
                to={division.path}
                className="inline-flex min-h-11 items-center gap-2 font-semibold text-primary underline-offset-4 hover:underline"
              >
                Explore {division.title}{" "}
                <ArrowRight aria-hidden="true" className="size-4 shrink-0" />
              </Link>
            </PhotoCard>
          ))}
        </div>
      </section>

      <section className="container-x grid items-center gap-8 py-12 md:grid-cols-2 lg:gap-16 lg:py-20">
        <TradeImage
          photo={tradePhotos.meeting}
          className="aspect-[5/4] w-full border-b-2 border-gold object-cover md:aspect-[4/5]"
        />
        <div>
          <p className="eyebrow">Why STANDARDS</p>
          <h2 className="mt-4 text-3xl font-serif font-medium tracking-tight md:text-5xl">
            How we support your decisions
          </h2>
          <div className="mt-10 space-y-8">
            {reasons.map((r) => (
              <div key={r.t} className="border-l-2 border-primary pl-6">
                <h3 className="text-lg font-bold">{r.t}</h3>
                <p className="mt-1 text-muted-foreground">{r.b}</p>
              </div>
            ))}
          </div>
          <Link
            to="/about"
            className="mt-8 inline-flex items-center gap-2 font-semibold text-primary"
          >
            About STANDARDS <ArrowRight className="size-4" />
          </Link>
        </div>
      </section>

      <section className="bg-navy text-navy-foreground">
        <div className="container-x py-12 lg:py-20">
          <p className="eyebrow !text-gold">Industries</p>
          <h2 className="mt-4 max-w-2xl text-3xl font-serif font-medium tracking-tight text-navy-foreground md:text-5xl">
            Sectors we focus on
          </h2>
          <ul className="mt-12 grid gap-px bg-navy-foreground/10 sm:grid-cols-2 lg:grid-cols-5">
            {industries.map((name, i) => (
              <li key={name} className="bg-navy">
                <Link
                  to="/industries"
                  hash={`sector-${i + 1}`}
                  className="group block overflow-hidden"
                >
                  <img
                    src={industryPhotos[name]}
                    alt=""
                    loading="lazy"
                    width={960}
                    height={640}
                    className="aspect-[3/2] w-full object-cover opacity-90 transition duration-700 group-hover:scale-105 group-hover:opacity-100"
                  />
                  <span className="flex min-h-16 items-center justify-between gap-2 px-3 py-3 font-display text-sm font-semibold">
                    {name} <ArrowRight aria-hidden="true" className="size-4 shrink-0 text-gold" />
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="container-x grid gap-6 py-16 md:grid-cols-2">
        <div>
          <h2 className="text-3xl font-serif font-medium tracking-tight md:text-4xl">
            How we work
          </h2>
          <p className="mt-4 max-w-md text-muted-foreground">
            Each engagement starts with a clear brief. We agree when to assess the evidence and when
            you need to approve the next step.
          </p>
        </div>
        <div className="flex flex-col items-start justify-center gap-4">
          <Link
            to="/how-we-work"
            hash="buyers"
            className="font-semibold text-primary hover:underline"
          >
            See the buyer journey
          </Link>
          <Link
            to="/how-we-work"
            hash="manufacturers"
            className="font-semibold text-primary hover:underline"
          >
            See the manufacturer journey
          </Link>
        </div>
      </section>

      <section
        aria-label="Trade coordination examples"
        className="container-x grid gap-4 pb-12 sm:grid-cols-3 lg:pb-20"
      >
        {[
          { photo: tradePhotos.ship, caption: "Shipment coordination" },
          { photo: tradePhotos.inspection, caption: "Independent inspection coordination" },
          { photo: tradePhotos.handshake, caption: "Commercial introductions" },
        ].map(({ photo, caption }) => (
          <figure key={caption} className="border border-border bg-card">
            <TradeImage
              photo={photo}
              sizes="(min-width: 1280px) 390px, (min-width: 640px) 31vw, 100vw"
              className="aspect-[3/2] w-full object-cover"
            />
            <figcaption className="border-t-2 border-gold px-4 py-3 font-display text-sm font-semibold text-navy">
              {caption}
            </figcaption>
          </figure>
        ))}
      </section>
    </>
  );
}

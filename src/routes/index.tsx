import { SITE_URL } from "@/lib/site-content";
import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";
import heroPoster from "@/assets/video-port-day-poster.jpg";
import pPack from "@/assets/photo-packaging.jpg";
import pChem from "@/assets/photo-chemicals.jpg";
import pFood from "@/assets/photo-food.jpg";
import pFurn from "@/assets/photo-furniture.jpg";
import meeting from "@/assets/real-meeting.jpg";
import ship from "@/assets/real-ship.jpg";
import factory from "@/assets/real-inspection.jpg";
import handshake from "@/assets/real-handshake.jpg";
import { industries } from "@/lib/site-content";
import { CtaBand } from "@/components/site/SiteChrome";

const title = "International Sourcing & Export Development | STANDARDS INTERNATIONAL";
const description =
  "STANDARDS helps international buyers source, evaluate and manage Egyptian suppliers, and helps Egyptian manufacturers find buyers and develop export opportunities.";

const divisions = [
  {
    title: "International Buyer Services",
    path: "/international-buyer-services",
    overview:
      "Find Egyptian suppliers, assess a potential supplier or get local support with an existing order.",
  },
  {
    title: "Export Development Services",
    path: "/export-development-services",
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

// Same order as `industries` in site-content.
const sectorPhotos = [pPack, pChem, null, pFood, pFurn];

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
        <img
          src={heroPoster}
          alt=""
          aria-hidden
          fetchPriority="high"
          className="absolute inset-0 -z-10 size-full object-cover opacity-60"
        />
        <div className="absolute inset-0 -z-10 bg-gradient-to-r from-navy via-navy/80 to-transparent" />
        <div className="container-x py-10 sm:py-14 md:py-20">
          <p className="eyebrow fade-up !text-gold">
            International Sourcing &amp; Export Development
          </p>
          <h1 className="fade-up mt-4 max-w-3xl text-4xl sm:text-5xl font-serif font-medium tracking-tight leading-[1.04] text-navy-foreground md:text-7xl">
            Connecting Egyptian Manufacturing with Global Demand.
          </h1>
          <p className="fade-up mt-5 max-w-2xl text-base sm:text-lg text-navy-foreground/80">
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

      <section className="border-b border-border bg-card">
        <div className="container-x grid gap-8 py-12 md:grid-cols-2">
          {divisions.map((division) => (
            <div key={division.path} className="border-t-2 border-primary pt-5 last:border-navy">
              <h2 className="font-serif text-2xl font-medium text-navy">
                <Link to={division.path} className="hover:text-primary">
                  {division.title}
                </Link>
              </h2>
              <p className="mt-2 max-w-lg text-muted-foreground">{division.overview}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="container-x grid items-center gap-16 py-24 md:grid-cols-2">
        <img
          src={meeting}
          alt="Taking notes during a business meeting"
          width={1280}
          height={1600}
          loading="lazy"
          className="aspect-[4/5] w-full object-cover"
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
        <div className="container-x py-24">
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
                  {sectorPhotos[i] ? (
                    <img
                      src={sectorPhotos[i]}
                      alt=""
                      loading="lazy"
                      width={960}
                      height={640}
                      className="aspect-[3/2] w-full object-cover opacity-90 transition duration-700 group-hover:scale-105 group-hover:opacity-100"
                    />
                  ) : (
                    <div
                      aria-hidden="true"
                      className="aspect-[3/2] border-b border-navy-foreground/10 bg-gradient-to-br from-navy to-primary/30"
                    />
                  )}
                  <span className="block p-5 font-display font-semibold">{name}</span>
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

      <section className="container-x grid gap-4 pb-24 md:grid-cols-3">
        {[
          [ship, "Container ship at sea", "Shipment coordination"],
          [factory, "Inspector checking a bottling line", "Independent inspection coordination"],
          [
            handshake,
            "Business partners shaking hands over an agreement",
            "Building lasting partnerships",
          ],
        ].map(([src, alt, cap]) => (
          <figure key={cap} className="group overflow-hidden">
            <img
              src={src}
              alt={alt}
              loading="lazy"
              width={1600}
              height={1008}
              className="aspect-[4/5] w-full object-cover transition duration-700 group-hover:scale-105"
            />
            <figcaption className="mt-3 font-display text-sm font-semibold text-navy">
              {cap}
            </figcaption>
          </figure>
        ))}
      </section>

      <CtaBand />
    </>
  );
}

import { buildingMaterialsImage, SITE_URL } from "@/lib/site-content";
import { createFileRoute, Link } from "@tanstack/react-router";
import { industries, industryDescriptions, industryProducts } from "@/lib/site-content";
import { industryPhotos } from "@/lib/industry-photos";
import { sectorKey } from "@/lib/inquiry-preparation";
import { tradePhotos } from "@/lib/trade-photos";
import { PageHero } from "@/components/site/SiteChrome";

export const Route = createFileRoute("/industries")({
  head: () => ({
    meta: [
      { title: "Industries | Egypt Sourcing & Export Development | STANDARDS" },
      {
        name: "description",
        content:
          "Explore product examples in five sectors for buyer sourcing from Egypt and export development for Egyptian manufacturers.",
      },
      { property: "og:title", content: "Industries — STANDARDS" },
      {
        property: "og:description",
        content:
          "Packaging materials, chemicals, building materials, food and beverages, and furniture.",
      },
      { property: "og:image", content: SITE_URL + buildingMaterialsImage },
      { property: "og:image:alt", content: "Building materials staged for shipment" },
      { property: "og:image:width", content: "960" },
      { property: "og:image:height", content: "640" },
      { name: "twitter:image", content: SITE_URL + buildingMaterialsImage },
      { name: "twitter:image:alt", content: "Building materials staged for shipment" },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
      { property: "og:url", content: `${SITE_URL}/industries` },
    ],
    links: [{ rel: "canonical", href: `${SITE_URL}/industries` }],
  }),
  component: Industries,
});

function Industries() {
  return (
    <>
      <PageHero
        eyebrow="Sourcing & export development"
        title="Industries"
        photo={tradePhotos.warehouse}
        intro="Explore product examples in five focus sectors for sourcing from Egypt and developing exports with Egyptian manufacturers."
      >
        <nav aria-label="Industry sectors" className="mt-6">
          <ul className="flex flex-wrap gap-2">
            {industries.map((name, index) => (
              <li key={name}>
                <Link
                  to="/industries"
                  hash={`sector-${index + 1}`}
                  className="inline-flex min-h-11 items-center border border-border px-3 py-2 text-sm font-semibold text-navy transition-colors hover:border-primary hover:text-primary"
                >
                  {name}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      </PageHero>

      <div className="container-x divide-y divide-border">
        {industries.map((name, i) => (
          <section
            key={name}
            id={`sector-${i + 1}`}
            className="grid scroll-mt-24 items-center gap-6 py-10 md:grid-cols-2 md:gap-10"
          >
            <div
              className={`overflow-hidden border-b-2 border-gold bg-muted ${i % 2 ? "md:order-2" : ""}`}
            >
              <img
                src={industryPhotos[name]}
                alt={
                  name === "Building Materials"
                    ? "Cement sacks, gravel, steel rebar, ceramic tiles and natural stone slabs staged for shipment"
                    : ""
                }
                width={960}
                height={640}
                loading={i < 1 ? "eager" : "lazy"}
                className="aspect-[3/2] w-full object-cover"
              />
            </div>
            <div>
              <h2 className="text-2xl font-serif font-medium tracking-tight md:text-3xl">{name}</h2>
              <p className="mt-2 text-sm text-muted-foreground">{industryDescriptions[i]}</p>
              <ul className="mt-5 grid gap-4 sm:grid-cols-2">
                {industryProducts[i]?.map((p) => (
                  <li key={p.name} className="border-l-2 border-primary bg-card p-3">
                    <h3 className="text-sm font-bold">{p.name}</h3>
                    <p className="mt-1 text-sm leading-5 text-muted-foreground">{p.body}</p>
                  </li>
                ))}
              </ul>
              <div className="mt-6 flex flex-wrap gap-x-6 gap-y-3">
                <Link
                  to="/submit-a-sourcing-request"
                  search={{ sector: sectorKey(name), intent: "sourcing" }}
                  aria-label={`Start a sourcing request for ${name}`}
                  className="text-sm font-semibold text-primary hover:underline"
                >
                  Start a sourcing request
                </Link>
                <Link
                  to="/submit-your-product"
                  search={{ sector: sectorKey(name), intent: "product" }}
                  aria-label={`Submit your product in ${name}`}
                  className="text-sm font-semibold text-navy hover:text-primary hover:underline"
                >
                  Submit your product
                </Link>
              </div>
            </div>
          </section>
        ))}
      </div>
    </>
  );
}

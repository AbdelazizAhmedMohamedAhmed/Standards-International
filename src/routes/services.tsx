import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";
import { ServiceIndex } from "@/components/site/Editorial";
import { PageHero } from "@/components/site/SiteChrome";
import { divisions } from "@/lib/division-content";
import { divisionHead } from "@/lib/division-seo";

const description =
  "Explore sourcing and supplier management for international buyers, and export development for Egyptian manufacturers.";

export const Route = createFileRoute("/services")({
  head: () => divisionHead("Sourcing and Export Services", description, "/services"),
  component: Services,
});

function Services() {
  return (
    <>
      <PageHero
        eyebrow="Our services"
        title="Sourcing and export development"
        intro={description}
      />
      <section
        className="container-x grid gap-6 py-14 md:grid-cols-2"
        aria-label="Service divisions"
      >
        {divisions.map((division) => (
          <article key={division.id} className="border-t-2 border-primary bg-muted p-7">
            <h2 className="font-serif text-3xl text-navy">{division.title}</h2>
            <p className="mt-4 text-muted-foreground">{division.description}</p>
            <Link
              to={
                division.id === "buyer"
                  ? "/international-buyer-services"
                  : "/export-development-services"
              }
              className="mt-5 inline-flex items-center gap-2 font-semibold text-primary underline-offset-4 hover:underline"
            >
              Explore {division.title}
              <ArrowRight aria-hidden="true" className="size-4" />
            </Link>
          </article>
        ))}
      </section>
      <section className="container-x pb-20" aria-labelledby="service-index-title">
        <h2 id="service-index-title" className="mb-6 font-serif text-3xl">
          Core services
        </h2>
        <ServiceIndex />
      </section>
    </>
  );
}

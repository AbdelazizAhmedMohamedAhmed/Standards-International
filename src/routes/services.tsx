import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";
import { PageHero } from "@/components/site/SiteChrome";
import { PhotoCard } from "@/components/site/PhotoCard";
import { tradePhotos } from "@/lib/trade-photos";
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
          <PhotoCard
            key={division.id}
            photo={division.id === "buyer" ? tradePhotos.warehouse : tradePhotos.handshake}
            eyebrow={
              division.id === "buyer" ? "For international buyers" : "For Egyptian manufacturers"
            }
            title={division.title}
            description={division.description}
          >
            <Link
              to={
                division.id === "buyer"
                  ? "/international-buyer-services"
                  : "/export-development-services"
              }
              className="action-link text-sm"
            >
              Explore {division.title}
              <ArrowRight aria-hidden="true" className="size-4" />
            </Link>
          </PhotoCard>
        ))}
      </section>
    </>
  );
}

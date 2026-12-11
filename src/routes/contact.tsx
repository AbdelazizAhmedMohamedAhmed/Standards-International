import { createFileRoute, Link, redirect } from "@tanstack/react-router";
import { PageHero } from "@/components/site/SiteChrome";
import { companyContact, SITE_URL } from "@/lib/site-content";
import { getWhatsAppLink } from "@/lib/whatsapp";
import { ArrowRight, Mail, MapPin, MessageCircle, PackageSearch, Globe } from "lucide-react";

type LegacyJourney = "buyer" | "partner";
const title = "Contact — Standards";
const description =
  "Contact STANDARDS for general inquiries, sourcing from Egypt or export development for Egyptian manufacturers.";

export const Route = createFileRoute("/contact")({
  validateSearch: (search: Record<string, unknown>): { type?: LegacyJourney | undefined } => ({
    type: search["type"] === "buyer" || search["type"] === "partner" ? search["type"] : undefined,
  }),
  beforeLoad: ({ search }) => {
    if (search.type === "buyer") {
      throw redirect({ to: "/submit-a-sourcing-request", statusCode: 301, replace: true });
    }
    if (search.type === "partner") {
      throw redirect({ to: "/submit-your-product", statusCode: 301, replace: true });
    }
  },
  head: () => ({
    meta: [
      { title },
      { name: "description", content: description },
      { property: "og:title", content: title },
      { property: "og:description", content: description },
      { property: "og:type", content: "website" },
      { property: "og:url", content: `${SITE_URL}/contact` },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [{ rel: "canonical", href: `${SITE_URL}/contact` }],
  }),
  component: Contact,
});

function Contact() {
  return (
    <>
      <PageHero
        eyebrow="Contact"
        title="Contact STANDARDS"
        intro="Contact us for general questions or choose the inquiry that matches your business."
      />
      <section className="container-x grid gap-10 py-16 lg:grid-cols-3">
        <div className="grid gap-6 sm:grid-cols-2 lg:col-span-2">
          <div className="flex flex-col items-start border border-t-2 border-t-primary bg-card p-5 md:p-6">
            <PackageSearch aria-hidden="true" className="mb-4 size-7 text-primary" />
            <h2 className="font-display text-2xl text-navy">International buyers</h2>
            <p className="mt-3 text-sm text-muted-foreground">
              Source a product, assess a supplier or discuss support for your suppliers in Egypt.
            </p>
            <Link to="/submit-a-sourcing-request" className="action-link mt-5 text-sm">
              Submit a Sourcing Request{" "}
              <ArrowRight aria-hidden="true" className="size-4 shrink-0" />
            </Link>
          </div>
          <div className="flex flex-col items-start border border-t-2 border-t-navy bg-card p-5 md:p-6">
            <Globe aria-hidden="true" className="mb-4 size-7 text-primary" />
            <h2 className="font-display text-2xl text-navy">Egyptian manufacturers</h2>
            <p className="mt-3 text-sm text-muted-foreground">
              Discuss your product, target markets and international buyer development.
            </p>
            <Link to="/submit-your-product" className="action-link mt-5 text-sm">
              Submit Your Product <ArrowRight aria-hidden="true" className="size-4 shrink-0" />
            </Link>
          </div>
        </div>
        <aside className="border border-border bg-section p-5 md:p-6">
          <h2 className="font-display text-2xl text-navy">General inquiries</h2>
          <p className="mt-3 flex items-center gap-2 text-sm text-muted-foreground">
            <MapPin aria-hidden="true" className="size-4 text-primary" />
            {companyContact.location}
          </p>
          <a
            href={`mailto:${companyContact.generalEmail}`}
            className="mt-3 flex items-start gap-2 break-words font-semibold text-primary underline underline-offset-4"
          >
            <Mail aria-hidden="true" className="mt-1 size-4 shrink-0" />
            {companyContact.generalEmail}
          </a>
          <a
            href={getWhatsAppLink()}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-3 flex items-center gap-2 font-semibold text-primary underline underline-offset-4"
          >
            <MessageCircle aria-hidden="true" className="size-4 shrink-0" />
            Chat on WhatsApp <span className="sr-only">(opens in a new tab)</span>
          </a>
          <p className="mt-2 text-sm text-muted-foreground">{companyContact.whatsappDisplay}</p>
        </aside>
      </section>
    </>
  );
}

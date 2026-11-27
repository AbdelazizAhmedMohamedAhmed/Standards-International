import { createFileRoute, Link, redirect } from "@tanstack/react-router";
import { PageHero } from "@/components/site/SiteChrome";
import { companyContact, SITE_URL } from "@/lib/site-content";
import { getWhatsAppLink } from "@/lib/whatsapp";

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
          <div className="border-t-2 border-primary pt-5">
            <h2 className="font-display text-2xl text-navy">International buyers</h2>
            <p className="mt-3 text-sm text-muted-foreground">
              Source a product, assess a supplier or discuss support for your suppliers in Egypt.
            </p>
            <Link
              to="/submit-a-sourcing-request"
              className="mt-4 inline-block font-semibold text-primary underline underline-offset-4"
            >
              Submit a Sourcing Request
            </Link>
          </div>
          <div className="border-t-2 border-navy pt-5">
            <h2 className="font-display text-2xl text-navy">Egyptian manufacturers</h2>
            <p className="mt-3 text-sm text-muted-foreground">
              Discuss your product, target markets and international buyer development.
            </p>
            <Link
              to="/submit-your-product"
              className="mt-4 inline-block font-semibold text-primary underline underline-offset-4"
            >
              Submit Your Product
            </Link>
          </div>
        </div>
        <aside className="border-t border-border pt-5">
          <h2 className="font-display text-2xl text-navy">General inquiries</h2>
          <p className="mt-3 text-sm text-muted-foreground">{companyContact.location}</p>
          <a
            href={`mailto:${companyContact.generalEmail}`}
            className="mt-3 block break-words font-semibold text-primary underline underline-offset-4"
          >
            {companyContact.generalEmail}
          </a>
          <a
            href={getWhatsAppLink()}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-3 block font-semibold text-primary underline underline-offset-4"
          >
            Chat on WhatsApp <span className="sr-only">(opens in a new tab)</span>
          </a>
          <p className="mt-2 text-sm text-muted-foreground">{companyContact.whatsappDisplay}</p>
        </aside>
      </section>
    </>
  );
}

import { companyContact, industries, SITE_URL } from "./site-content";
import { getWhatsAppLink } from "./whatsapp";

export type IntakeDivision = "buyer" | "manufacturer";

const buyerIntents = {
  sourcing: "Find a product or develop an Egyptian supply alternative",
  verification: "Verify an Egyptian supplier",
  representation: "Arrange local representation in Egypt",
  "existing-suppliers": "Discuss support for existing suppliers",
} as const;

const manufacturerIntents = {
  product: "Introduce a product manufactured in Egypt",
  "find-buyers": "Find international buyers",
  "export-support": "Request export development support",
  "export-opportunities": "Explore export opportunities",
} as const;

export const intake = {
  buyer: {
    path: "/submit-a-sourcing-request",
    title: "Submit a Sourcing Request",
    division: "International Buyer Services",
    description:
      "Prepare a brief to find, assess or manage Egyptian suppliers. Send it to the buyer team by email or WhatsApp.",
    email: companyContact.salesEmail,
    whatsApp: getWhatsAppLink("buyer"),
    intents: buyerIntents,
    defaultIntent: "sourcing",
    emailLabel: "Email your requirements",
  },
  manufacturer: {
    path: "/submit-your-product",
    title: "Submit Your Product",
    division: "Export Development Services",
    description:
      "For manufacturers with production in Egypt, including first-time exporters. Prepare a brief to discuss your product and export goals by email or WhatsApp.",
    email: companyContact.partnerEmail,
    whatsApp: getWhatsAppLink("export"),
    intents: manufacturerIntents,
    defaultIntent: "product",
    emailLabel: "Email your product details",
  },
} as const;

export type IntakeSearch = { intent?: string | undefined; sector?: string | undefined };
export const sectorKey = (name: string) =>
  name.toLowerCase().replace(/ & /g, "-").replace(/ /g, "-");

export function validateIntakeSearch(
  division: IntakeDivision,
  search: Record<string, unknown>,
): IntakeSearch {
  const intent = search["intent"];
  const sector = search["sector"];
  const category =
    typeof sector === "string"
      ? industries.find((name) => name === sector || sectorKey(name) === sector)
      : undefined;
  return {
    intent:
      typeof intent === "string" && Object.hasOwn(intake[division].intents, intent)
        ? intent
        : undefined,
    sector: category ? sectorKey(category) : undefined,
  };
}

export function intakeHead(division: IntakeDivision) {
  const { path, title, description } = intake[division];
  const pageTitle = `${title} — Standards`;
  return {
    meta: [
      { title: pageTitle },
      { name: "description", content: description },
      { property: "og:title", content: pageTitle },
      { property: "og:description", content: description },
      { property: "og:type", content: "website" },
      { property: "og:url", content: `${SITE_URL}${path}` },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [{ rel: "canonical", href: `${SITE_URL}${path}` }],
  };
}

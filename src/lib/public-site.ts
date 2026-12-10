import { coreServices, executionSteps, homeHeadline, tradeIntroduction } from "./home-content";
import {
  companyContact,
  companyProfiles,
  buildingMaterialsImage,
  mediaCredits,
  faqs,
  industries,
  industryDescriptions,
  industryProducts,
  tradePreparation,
  divisionJourneys,
  SITE_URL,
} from "./site-content";
import { privacyPolicy, termsOfUse, type LegalDocument } from "./legal-content";
import { divisions, exportLeadStages } from "./division-content";
import { getWhatsAppLink } from "./whatsapp";
import { intake as intakeOptionsByDivision, sectorKey } from "./inquiry-preparation";

export const publicBrandName = "STANDARDS INTERNATIONAL";
export const publicPositioning =
  "International sourcing and supplier support for global buyers, and export development for Egyptian manufacturers.";

export type PublicPage = { path: string; title: string; description: string; body: string };
const bullets = (items: readonly string[]) => items.map((item) => `- ${item}`).join("\n");
const contact = `General information: [${companyContact.generalEmail}](mailto:${companyContact.generalEmail}).\n\nSales and buyer inquiries: [${companyContact.salesEmail}](mailto:${companyContact.salesEmail}).\n\nEgyptian manufacturer inquiries: [${companyContact.partnerEmail}](mailto:${companyContact.partnerEmail}).\n\nWhatsApp Business: [${companyContact.whatsappDisplay}](${getWhatsAppLink()}). Opening the chat does not send a message automatically.\n\nLocation: ${companyContact.location}.`;
const inquiryStatus =
  "Online inquiry sending is not enabled. The on-page checklist validates details locally; it does not send messages, upload files, or place orders. Use the buyer or manufacturer email listed in the contact information, or WhatsApp, and attach relevant documents in your chosen application.";
const legalBody = (document: LegalDocument) =>
  `Last updated: ${document.updated}.\n\n${document.sections.map((section) => `## ${section.title}\n\n${section.paragraphs.join("\n\n")}`).join("\n\n")}\n\n${contact}`;

const divisionLinks = divisions
  .map((division) => `- [${division.title}](${SITE_URL}/${division.slug}): ${division.description}`)
  .join("\n");
const divisionJourney = (division: (typeof divisions)[number]) =>
  division.journey.map((stage, index) => `${index + 1}. ${stage}`).join("\n");
const intakeLabel = (division: (typeof divisions)[number]) => division.ctas[0]!.label;
const inquiryFields = {
  buyer:
    "Prepare your business contact details, company country, product requirements or supplier scope, and the support you need. For product sourcing, include estimated quantity, delivery country and target timing when known.",
  export:
    "Prepare your business contact details, production site city or governorate in Egypt, product and manufacturing capabilities, export experience and target markets if known.",
};

const divisionPages = divisions.flatMap((division): PublicPage[] => {
  const path = `/${division.slug}`;
  const intakePage = intakeOptionsByDivision[division.id === "buyer" ? "buyer" : "manufacturer"];
  const intake = (intent: string) => {
    const cta = division.ctas.find((item) => item.intent === intent) ?? division.ctas[0]!;
    return `[${cta.label}](${SITE_URL}${division.intakePath}?intent=${cta.intent})`;
  };
  const intakeOptions = bullets(division.ctas.map((cta) => intake(cta.intent)));
  const portfolio = division.services
    .map((service) => {
      const heading = service.detail
        ? `[${service.title}](${SITE_URL}${path}/${service.slug})`
        : `[${service.title}](${SITE_URL}${path}#${service.slug})`;
      return `### ${heading}\n\n${service.description}\n\n${bullets(service.scope)}\n\nDeliverable: ${service.deliverable}\n\nLimitations: ${service.limitation}\n\n**${service.faq.question}** ${service.faq.answer}\n\n${intake(service.intent)}`;
    })
    .join("\n\n");
  const leadReporting =
    division.id === "export"
      ? `\n\n## How we report buyer progress\n\n${bullets(exportLeadStages.map((stage) => `${stage.title}: ${stage.description}`))}`
      : "";
  return [
    {
      path,
      title: division.title,
      description: division.description,
      body: `## Who it is for\n\n${bullets(division.audiences)}\n\n## Services\n\n${portfolio}${leadReporting}\n\n## How it works\n\n${divisionJourney(division)}\n\n${intakeOptions}\n\n${inquiryStatus}`,
    },
    {
      path: division.intakePath,
      title: intakePage.title,
      description: intakePage.description,
      body: `${inquiryFields[division.id]}\n\n## Inquiry options\n\n${bullets(Object.values(intakePage.intents))}\n\n${inquiryStatus}\n\n[Email this team](mailto:${intakePage.email}) or [open WhatsApp](${intakePage.whatsApp}).`,
    },
    ...division.services
      .filter((service) => service.detail)
      .map((service) => ({
        path: `${path}/${service.slug}`,
        title: service.title,
        description: service.description,
        body: `Part of [${division.title}](${SITE_URL}${path}).\n\n## Who it is for\n\n${service.audience}\n\n${service.problem}\n\n## Scope\n\n${bullets(service.scope)}\n\n## Process\n\n${service.process.map((step, index) => `${index + 1}. ${step}`).join("\n")}\n\n## Deliverable\n\n${service.deliverable}\n\n## Limitations\n\n${service.limitation}\n\n## ${service.faq.question}\n\n${service.faq.answer}\n\n${intake(service.intent)}\n\n${inquiryStatus}`,
      })),
  ];
});

export const publicPages: PublicPage[] = [
  {
    path: "/",
    title: homeHeadline,
    description: publicPositioning,
    body: `${tradeIntroduction}\n\n## Divisions\n\n${divisionLinks}\n\n## Core services\n\n${bullets(coreServices.map(({ title, description }) => `**${title}** — ${description}`))}\n\n## Trade execution process\n\n${executionSteps.map(({ title, description }, index) => `${index + 1}. **${title}** — ${description}`).join("\n")}\n\n## Focus sectors\n\n${bullets(industries)}\n\n${inquiryStatus}\n\n## Contact\n\n${contact}`,
  },
  {
    path: "/about",
    title: `About ${publicBrandName}`,
    description: publicPositioning,
    body: `${publicBrandName} is based in ${companyContact.location}. Our work focuses on sourcing, evaluating and managing suppliers in Egypt for international buyers and developing overseas commercial opportunities for Egyptian manufacturers. Each division can be engaged independently.\n\n${divisionLinks}\n\n## Roles, approvals and confidentiality\n\nCustomers approve commercial commitments. Independent or authorized providers perform regulated services. When engagements overlap, we disclose the roles and relevant incentives. We work with both parties only with informed written consent and appropriate confidentiality safeguards, and step away from the affected role if a conflict remains unresolved.\n\n${contact}`,
  },
  {
    path: "/services",
    title: `Services — ${publicBrandName}`,
    description: publicPositioning,
    body: divisionLinks,
  },
  ...divisionPages,
  {
    path: "/industries",
    title: "Industries — Standards",
    description:
      "Packaging Materials, Chemicals, Building Materials, Food & Beverages, and Furniture.",
    body: industries
      .map(
        (industry, i) =>
          `## ${industry}\n\n${industryDescriptions[i]}\n\n${bullets((industryProducts[i] ?? []).map((product) => `${product.name}: ${product.body}`))}\n\n[Start a sourcing request](${SITE_URL}/submit-a-sourcing-request?sector=${sectorKey(industry)}&intent=sourcing) · [Submit your product](${SITE_URL}/submit-your-product?sector=${sectorKey(industry)}&intent=product)`,
      )
      .join("\n\n"),
  },
  {
    path: "/how-we-work",
    title: "How Standards works",
    description:
      "Separate sourcing and export development journeys, with practical inquiry preparation.",
    body: `${divisionJourneys.map((journey) => `## ${journey.audience}\n\n${journey.stages.map((stage, index) => `${index + 1}. **${stage.title}**. ${stage.body}`).join("\n")}`).join("\n\n")}\n\n## What to prepare\n\n${bullets(tradePreparation.map((item) => `${item.title}: ${item.body}`))}`,
  },
  {
    path: "/faq",
    title: "Frequently asked questions — Standards",
    description:
      "Answers about trade services, sourcing, manufacturers, product sectors and inquiry requirements.",
    body: faqs.map((faq) => `## ${faq.question}\n\n${faq.answer}`).join("\n\n"),
  },
  {
    path: "/contact",
    title: "Contact and trade inquiries — Standards",
    description:
      "Contact Standards in Cairo for general information, sourcing and Egyptian manufacturer export development.",
    body: `${contact}\n\n${divisions.map((division) => `## [${intakeLabel(division)}](${SITE_URL}${division.intakePath})\n\n${inquiryFields[division.id]}`).join("\n\n")}\n\n${inquiryStatus}\n\n[Privacy Policy](${SITE_URL}/privacy) · [Website Terms](${SITE_URL}/terms)`,
  },
  {
    path: "/credits",
    title: "Photo and video credits — Standards",
    description: "Sources and attribution information for the media used on the Standards website.",
    body: `${mediaCredits.map((credit) => `## ${credit.item}\n\nAuthor: ${credit.author}.\n\nLicense: ${credit.license}.\n\n[Source](${credit.url.startsWith("/") ? `${SITE_URL}${credit.url}` : credit.url})`).join("\n\n")}\n\nThird-party media retain their respective rights and license conditions. Public agent access does not grant a blanket media license.`,
  },
  {
    path: "/terms",
    title: termsOfUse.title,
    description: termsOfUse.description,
    body: legalBody(termsOfUse),
  },
  {
    path: "/privacy",
    title: privacyPolicy.title,
    description: privacyPolicy.description,
    body: legalBody(privacyPolicy),
  },
];

export const findPublicPage = (path: string) => publicPages.find((page) => page.path === path);
export const markdownPath = (path: string) => (path === "/" ? "/index.md" : `${path}.md`);
export const canonicalPageUrl = (path: string) => `${SITE_URL}${path === "/" ? "" : path}`;
export function renderPageMarkdown(page: PublicPage): string {
  return `# ${page.title}\n\n${page.description}\n\nCanonical: ${canonicalPageUrl(page.path)}\n\n${page.body}\n\n---\n\n[About](${SITE_URL}/about) · [Contact](${SITE_URL}/contact) · [Terms](${SITE_URL}/terms) · [Privacy](${SITE_URL}/privacy)\n`;
}

export function robotsText(): string {
  return `User-agent: *\nAllow: /\nContent-Signal: search=yes, ai-train=no\n\nSitemap: ${SITE_URL}/sitemap.xml\n`;
}

const escapeXml = (value: string) =>
  value
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&apos;");
export function sitemapXml(): string {
  return `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:image="http://www.google.com/schemas/sitemap-image/1.1">\n${publicPages
    .map((page) => {
      const image =
        page.path === "/industries"
          ? `<image:image><image:loc>${escapeXml(SITE_URL + buildingMaterialsImage)}</image:loc></image:image>`
          : "";
      return `  <url><loc>${escapeXml(canonicalPageUrl(page.path))}</loc>${image}</url>`;
    })
    .join("\n")}\n</urlset>\n`;
}

export function llmsText(): string {
  return `# ${publicBrandName}\n\n> ${publicPositioning} Based in ${companyContact.location}.\n\n${inquiryStatus}\n\n## Public pages\n\n${publicPages.map((page) => `- [${page.title}](${canonicalPageUrl(page.path)}): ${page.description} [Markdown](${SITE_URL}${markdownPath(page.path)}).`).join("\n")}\n\n## Machine-readable access\n\n- [Sitemap](${SITE_URL}/sitemap.xml)\n- [Crawl and content-use policy](${SITE_URL}/robots.txt)\n- [Homepage Markdown](${SITE_URL}/index.md)\n- [MCP server card](${SITE_URL}/mcp/server-card)\n\nEvery listed page also supports an explicit .md representation or an Accept: text/markdown request. Public MCP and WebMCP tools return only public business information. They cannot send inquiries, place orders or read private visitor data.\n\n## Contact\n\n${contact}\n\n## Social profiles\n\n${bullets(companyProfiles.map(({ name, url }) => `[${name}](${url})`))}\n\n## Content use\n\nContent-Signal: search=yes, ai-train=no. Third-party media keep their own licenses.\n`;
}

export function organizationSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "Organization",
    "@id": `${SITE_URL}/#organization`,
    name: publicBrandName,
    url: SITE_URL,
    description: publicPositioning,
    logo: `${SITE_URL}/standards-icon.jpg`,
    email: companyContact.generalEmail,
    address: { "@type": "PostalAddress", addressLocality: "Cairo", addressCountry: "EG" },
    contactPoint: [
      {
        "@type": "ContactPoint",
        contactType: "general information",
        email: companyContact.generalEmail,
      },
      {
        "@type": "ContactPoint",
        contactType: "sales and buyer inquiries",
        email: companyContact.salesEmail,
      },
      {
        "@type": "ContactPoint",
        contactType: "Egyptian manufacturer inquiries",
        email: companyContact.partnerEmail,
      },
      {
        "@type": "ContactPoint",
        contactType: "WhatsApp business inquiries",
        telephone: companyContact.whatsappNumber,
        url: getWhatsAppLink(),
      },
    ],
    sameAs: companyProfiles.map(({ url }) => url),
  };
}

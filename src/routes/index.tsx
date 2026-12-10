import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowDown, MapPin } from "lucide-react";
import heroPoster from "@/assets/video-port-day-poster.jpg";
import meeting from "@/assets/real-meeting.jpg";
import inspection from "@/assets/real-inspection.jpg";
import { companyContact, industries, SITE_URL } from "@/lib/site-content";
import { executionSteps, homeHeadline, tradeIntroduction } from "@/lib/home-content";
import { industryPhotos } from "@/lib/industry-photos";
import { EditorialArrow, EditorialHeading, ServiceIndex } from "@/components/site/Editorial";

const title = "International Sourcing & Export Development | STANDARDS INTERNATIONAL";
const description =
  "STANDARDS helps international buyers source, evaluate and manage Egyptian suppliers, and helps Egyptian manufacturers find buyers and develop export opportunities.";

const divisions = [
  {
    title: "International Buyer Services",
    path: "/international-buyer-services",
    audience: "For importers",
    overview:
      "Source from Egypt, evaluate suppliers and get local support as an order moves from quotation to shipment.",
    inquiry: "/submit-a-sourcing-request",
    inquiryLabel: "Start a sourcing inquiry",
    photo: inspection,
  },
  {
    title: "Export Development Services",
    path: "/export-development-services",
    audience: "For exporters",
    overview:
      "Assess new markets, meet qualified buyers and distributors, and develop export opportunities for Egyptian-made products.",
    inquiry: "/submit-your-product",
    inquiryLabel: "Start an export inquiry",
    photo: meeting,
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

function Index() {
  return (
    <div className="trade-home">
      <section aria-labelledby="home-headline">
        <div className="container-x home-masthead">
          <div className="fade-up">
            <p className="editorial-eyebrow">International trade intermediary</p>
            <h1 id="home-headline" aria-label={homeHeadline}>
              Connecting Businesses.
              <br />
              <em>Beyond Borders.</em>
            </h1>
          </div>
          <div className="home-masthead-aside fade-up">
            <p>
              Find the right trade partners. Develop new markets. Move international business
              forward from Egypt.
            </p>
            <Link to="/contact" className="editorial-button">
              Discuss your trade needs <EditorialArrow />
            </Link>
          </div>
        </div>
        <figure className="home-hero-image">
          <img
            src={heroPoster}
            alt="Aerial view of a container terminal at the Port of Cork"
            fetchPriority="high"
          />
          <a
            href="#about-standards"
            className="home-hero-scroll"
            aria-label="Explore Standards International"
          >
            <ArrowDown aria-hidden="true" className="size-5" />
          </a>
        </figure>
      </section>

      <section className="container-x editorial-section editorial-split" id="about-standards">
        <EditorialHeading label="About us">
          Trade starts with the right connection.
        </EditorialHeading>
        <div className="editorial-copy">
          <p>{tradeIntroduction}</p>
          <Link to="/about" className="editorial-text-link">
            About Standards <EditorialArrow />
          </Link>
        </div>
      </section>

      <section className="home-solutions">
        <div className="container-x editorial-section">
          <EditorialHeading label="Who we serve">
            Two paths into international trade.
          </EditorialHeading>
          <div className="home-solutions-grid">
            {divisions.map((division) => (
              <article key={division.path}>
                <Link
                  to={division.path}
                  aria-label={division.title}
                  className="editorial-image-link"
                >
                  <img src={division.photo} alt="" loading="lazy" />
                </Link>
                <div className="home-solution-copy">
                  <p className="editorial-eyebrow">{division.audience}</p>
                  <h3>
                    <Link to={division.path}>{division.title}</Link>
                  </h3>
                  <p>{division.overview}</p>
                  <Link to={division.inquiry} className="editorial-text-link">
                    {division.inquiryLabel} <EditorialArrow />
                  </Link>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="container-x editorial-section editorial-split" id="core-services">
        <EditorialHeading label="Our services">Support at every stage of trade.</EditorialHeading>
        <ServiceIndex />
      </section>

      <section className="home-markets">
        <div className="container-x editorial-section">
          <div className="editorial-split">
            <EditorialHeading label="Market development">
              From Egypt to new markets.
            </EditorialHeading>
            <div className="editorial-copy">
              <p>
                We assess where products can compete, shortlist markets and identify importers or
                distributors that fit the product and your commercial objectives.
              </p>
              <Link to="/export-development-services" className="editorial-text-link">
                Explore export development <EditorialArrow />
              </Link>
            </div>
          </div>
          <figure className="home-map">
            <img
              src="/images/trade-world-map.webp"
              alt="World map centered on Africa and Europe"
              width="1440"
              height="680"
              loading="lazy"
            />
            <figcaption>
              <span aria-hidden="true" /> Cairo, Egypt
            </figcaption>
          </figure>
        </div>
      </section>

      <section className="container-x editorial-section">
        <div className="editorial-split home-section-top">
          <EditorialHeading label="Our process">From brief to execution.</EditorialHeading>
          <Link to="/how-we-work" className="editorial-text-link">
            See how we work <EditorialArrow />
          </Link>
        </div>
        <ol className="home-process">
          {executionSteps.map((step, index) => (
            <li key={step.title}>
              <span aria-hidden="true">{String(index + 1).padStart(2, "0")}</span>
              <h3>{step.title}</h3>
              <p>{step.description}</p>
            </li>
          ))}
        </ol>
      </section>

      <section className="home-industries">
        <div className="container-x editorial-section">
          <div className="editorial-split home-section-top">
            <EditorialHeading label="Industries">Where we focus.</EditorialHeading>
            <Link to="/industries" className="editorial-text-link">
              Explore all industries <EditorialArrow />
            </Link>
          </div>
          <ul className="home-industry-grid">
            {industries.map((name, index) => (
              <li key={name}>
                <Link
                  to="/industries"
                  hash={`sector-${index + 1}`}
                  className="editorial-image-link"
                >
                  <img src={industryPhotos[name]} alt="" loading="lazy" />
                  <span>
                    {name}
                    <EditorialArrow />
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="home-inquiry">
        <div className="container-x editorial-section editorial-split">
          <EditorialHeading label="Inquiries">What’s your next trade opportunity?</EditorialHeading>
          <div className="home-inquiry-links">
            {divisions.map((division) => (
              <Link key={division.inquiry} to={division.inquiry}>
                {division.inquiryLabel} <EditorialArrow />
              </Link>
            ))}
            <div className="home-contact-details">
              <a href={`mailto:${companyContact.generalEmail}`}>{companyContact.generalEmail}</a>
              <span>
                <MapPin aria-hidden="true" className="size-4" /> {companyContact.location}
              </span>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

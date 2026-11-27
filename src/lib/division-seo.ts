import { SITE_URL } from "@/lib/site-content";
import type { Division, DivisionService } from "@/lib/division-content";

export function divisionHead(title: string, description: string, path: string) {
  const url = `${SITE_URL}${path}`;
  const pageTitle = `${title} | STANDARDS INTERNATIONAL`;
  return {
    meta: [
      { title: pageTitle },
      { name: "description", content: description },
      { property: "og:title", content: pageTitle },
      { property: "og:description", content: description },
      { property: "og:type", content: "website" },
      { property: "og:url", content: url },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [{ rel: "canonical", href: url }],
  };
}

export function serviceHead(division: Division, service?: DivisionService) {
  if (!service) {
    return {
      meta: [
        { title: "Service unavailable | STANDARDS INTERNATIONAL" },
        { name: "robots", content: "noindex" },
      ],
    };
  }
  const hub = `/${division.slug}`;
  const path = `${hub}/${service.slug}`;
  return {
    ...divisionHead(service.title, service.description, path),
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "Service",
          name: service.title,
          description: service.description,
          url: SITE_URL + path,
          provider: { "@id": SITE_URL + "/#organization" },
        }),
      },
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "BreadcrumbList",
          itemListElement: [
            { "@type": "ListItem", position: 1, name: "Home", item: SITE_URL + "/" },
            { "@type": "ListItem", position: 2, name: division.title, item: SITE_URL + hub },
            { "@type": "ListItem", position: 3, name: service.title, item: SITE_URL + path },
          ],
        }),
      },
    ],
  };
}

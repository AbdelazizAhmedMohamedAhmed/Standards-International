import { createFileRoute } from "@tanstack/react-router";
import { mediaCredits, SITE_URL } from "@/lib/site-content";
import { PageHero } from "@/components/site/SiteChrome";

export const Route = createFileRoute("/credits")({
  head: () => ({
    meta: [
      { title: "Photo & Video Credits — Standards for International Trade" },
      {
        name: "description",
        content:
          "Sources and licenses for the photographs and videos used on the STANDARDS website.",
      },
      { property: "og:title", content: "Photo & Video Credits — STANDARDS" },
      {
        property: "og:description",
        content: "Sources and licenses for the site's photographs and videos.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
      { property: "og:url", content: `${SITE_URL}/credits` },
    ],
    links: [{ rel: "canonical", href: `${SITE_URL}/credits` }],
  }),
  component: Credits,
});

function Credits() {
  return (
    <>
      <PageHero
        eyebrow="Website information"
        title="Photo & video credits"
        intro="Sources and licenses for the photographs and videos used on the STANDARDS website."
      />
      <div className="container-x py-10 sm:py-14">
        <ul className="divide-y divide-border border border-border bg-card">
          {mediaCredits.map((c) => (
            <li
              key={c.item}
              className="grid gap-2 px-5 py-4 md:grid-cols-[1fr_1.1fr_auto] md:gap-6"
            >
              <span className="font-semibold">{c.item}</span>
              <span className="text-muted-foreground">
                {c.author} · {c.license}
              </span>
              <a
                href={c.url}
                target="_blank"
                rel="noreferrer"
                aria-label={`Source for ${c.item} (opens in a new tab)`}
                className="text-primary underline underline-offset-4 md:text-right"
              >
                Source
              </a>
            </li>
          ))}
        </ul>
      </div>
    </>
  );
}

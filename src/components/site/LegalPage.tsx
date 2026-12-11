import type { LegalDocument } from "@/lib/legal-content";
import { companyContact } from "@/lib/site-content";
import { PageHero } from "./SiteChrome";

export function LegalPage({ document }: { document: LegalDocument }) {
  return (
    <>
      <PageHero eyebrow="Website information" title={document.title} intro={document.description} />
      <div className="container-x grid gap-8 py-10 lg:grid-cols-[minmax(0,1fr)_minmax(0,3fr)] lg:gap-12 lg:py-14">
        <nav
          aria-label="On this page"
          className="h-fit border border-border bg-section p-5 lg:sticky lg:top-24"
        >
          <h2 className="font-semibold">On this page</h2>
          <ol className="mt-3 space-y-2 text-sm">
            {document.sections.map((section, index) => (
              <li key={section.title}>
                <a
                  href={`#section-${index + 1}`}
                  className="text-navy underline-offset-4 hover:text-primary hover:underline"
                >
                  {section.title}
                </a>
              </li>
            ))}
          </ol>
        </nav>
        <article className="min-w-0 space-y-8">
          <p className="text-sm text-muted-foreground">Last updated: {document.updated}</p>
          {document.sections.map((section, index) => (
            <section
              key={section.title}
              id={`section-${index + 1}`}
              className="scroll-mt-24 border-t border-border pt-5"
            >
              <h2 className="font-serif text-2xl font-medium">{section.title}</h2>
              {section.paragraphs.map((paragraph) => (
                <p key={paragraph} className="mt-4 max-w-[72ch] leading-relaxed text-foreground/85">
                  {paragraph}
                </p>
              ))}
            </section>
          ))}
          <p>
            Questions:{" "}
            <a
              href={`mailto:${companyContact.generalEmail}`}
              className="text-primary underline underline-offset-4"
            >
              {companyContact.generalEmail}
            </a>
          </p>
        </article>
      </div>
    </>
  );
}

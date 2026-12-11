import type { ReactNode } from "react";
import { ArrowRight } from "lucide-react";
import { Link } from "@tanstack/react-router";
import { tradePhotos, type TradePhoto } from "@/lib/trade-photos";
import { PageHero } from "@/components/site/SiteChrome";
import { exportLeadStages, type Division, type DivisionService } from "@/lib/division-content";

const textLink =
  "inline-flex items-center gap-2 font-semibold text-primary underline-offset-4 hover:underline";

function IntakeLink({
  division,
  intent,
  children,
  primary = false,
}: {
  division: Division;
  intent: string;
  children: ReactNode;
  primary?: boolean;
}) {
  return (
    <Link
      to={division.intakePath}
      search={{ intent }}
      className={primary ? "action-link text-sm" : textLink}
    >
      {children}
      <ArrowRight className="size-4" aria-hidden="true" />
    </Link>
  );
}

function ServiceFacts({ service }: { service: DivisionService }) {
  return (
    <dl className="mt-4 space-y-3 text-sm text-muted-foreground">
      <div>
        <dt className="font-semibold text-navy">What you receive</dt>
        <dd>{service.deliverable}</dd>
      </div>
      <div>
        <dt className="font-semibold text-navy">Service boundaries</dt>
        <dd>{service.limitation}</dd>
      </div>
      <div>
        <dt className="font-semibold text-navy">{service.faq.question}</dt>
        <dd>{service.faq.answer}</dd>
      </div>
    </dl>
  );
}

export function DivisionHub({ division }: { division: Division }) {
  return (
    <>
      <PageHero
        eyebrow={
          division.id === "buyer" ? "For international buyers" : "For Egyptian manufacturers"
        }
        title={division.title}
        intro={division.description}
        photo={division.id === "buyer" ? tradePhotos.warehouse : tradePhotos.handshake}
      >
        <a href="#division-services" className="action-link mt-6 text-sm">
          Explore services <ArrowRight aria-hidden="true" className="size-4 shrink-0" />
        </a>
      </PageHero>
      <section className="container-x grid gap-10 py-12 md:grid-cols-2">
        <div>
          <h2 className="font-serif text-3xl text-navy">Who we work with</h2>
          <ul className="mt-4 list-disc space-y-2 pl-5 text-muted-foreground">
            {division.audiences.map((audience) => (
              <li key={audience}>{audience}</li>
            ))}
          </ul>
        </div>
        <div className="border-t-2 border-primary pt-5">
          <h2 className="font-serif text-3xl text-navy">Discuss your requirements</h2>
          <ul className="mt-4 space-y-3">
            {division.ctas.map((cta) => (
              <li key={cta.intent}>
                <IntakeLink division={division} intent={cta.intent}>
                  {cta.label}
                </IntakeLink>
              </li>
            ))}
          </ul>
        </div>
      </section>
      <section id="division-services" className="container-x scroll-mt-24 pb-12 sm:pb-16">
        <h2 className="font-serif text-3xl text-navy">Services</h2>
        <ul className="my-6 flex flex-wrap gap-3">
          {division.services.map((service) => (
            <li key={service.slug}>
              <a
                href={`#${service.slug}`}
                className="inline-block rounded border border-border px-3 py-2 text-sm font-semibold text-navy hover:border-primary"
              >
                {service.title}
              </a>
            </li>
          ))}
        </ul>
        <div className="grid gap-5 lg:grid-cols-2">
          {division.services.map((service) => (
            <article
              key={service.slug}
              id={service.slug}
              className="scroll-mt-28 border border-border bg-card p-5 sm:p-6"
            >
              <h3 className="font-serif text-2xl text-navy">{service.title}</h3>
              <p className="mt-3 text-muted-foreground">{service.description}</p>
              {!service.detail && (
                <details className="mt-4">
                  <summary className="cursor-pointer font-semibold text-navy">
                    Scope, process and deliverables
                  </summary>
                  <p className="mt-3 text-sm text-muted-foreground">
                    {service.audience} {service.problem}
                  </p>
                  <ul className="mt-3 list-disc space-y-1 pl-5 text-sm text-muted-foreground">
                    {service.scope.map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>
                  <ol className="mt-3 list-decimal space-y-1 pl-5 text-sm text-muted-foreground">
                    {service.process.map((step) => (
                      <li key={step}>{step}</li>
                    ))}
                  </ol>
                  <ServiceFacts service={service} />
                </details>
              )}
              <div className="mt-5">
                {service.detail ? (
                  <Link
                    to={
                      division.id === "buyer"
                        ? "/international-buyer-services/$serviceId"
                        : "/export-development-services/$serviceId"
                    }
                    params={{ serviceId: service.slug }}
                    className={textLink}
                  >
                    Explore {service.title}
                    <ArrowRight className="size-4" aria-hidden="true" />
                  </Link>
                ) : (
                  <IntakeLink division={division} intent={service.intent}>
                    {division.ctas.find((cta) => cta.intent === service.intent)?.label ??
                      "Discuss this service"}
                  </IntakeLink>
                )}
              </div>
            </article>
          ))}
        </div>
      </section>
      {division.id === "export" && (
        <section className="container-x pb-16">
          <h2 className="font-serif text-3xl text-navy">How we report buyer progress</h2>
          <dl className="mt-5 grid gap-5 md:grid-cols-2">
            {exportLeadStages.map((stage) => (
              <div key={stage.title}>
                <dt className="font-semibold text-navy">{stage.title}</dt>
                <dd className="text-muted-foreground">{stage.description}</dd>
              </div>
            ))}
          </dl>
        </section>
      )}
      <section className="bg-navy py-12 text-navy-foreground">
        <div className="container-x">
          <h2 className="font-serif text-3xl text-navy-foreground">How engagements progress</h2>
          <ol className="mt-4 grid list-decimal gap-2 pl-5 md:grid-cols-2">
            {division.journey.map((stage) => (
              <li key={stage}>{stage}</li>
            ))}
          </ol>
          <Link
            to="/how-we-work"
            hash={division.id === "buyer" ? "buyers" : "manufacturers"}
            className="mt-5 inline-block font-semibold underline"
          >
            See how we work
          </Link>
        </div>
      </section>
    </>
  );
}

const servicePhotos: Partial<Record<string, TradePhoto>> = {
  "product-supplier-sourcing": tradePhotos.warehouse,
  "supplier-verification": tradePhotos.inspection,
  "procurement-support": tradePhotos.warehouse,
  "local-representation": tradePhotos.meeting,
  "export-readiness": tradePhotos.inspection,
  "export-market-intelligence": tradePhotos.office,
  "international-buyer-discovery": tradePhotos.handshake,
  "export-lead-generation": tradePhotos.meeting,
};

export function DivisionServicePage({
  division,
  service,
}: {
  division: Division;
  service: DivisionService;
}) {
  const photo =
    servicePhotos[service.slug] ??
    (division.id === "buyer" ? tradePhotos.warehouse : tradePhotos.handshake);
  const inquiryLabel =
    division.ctas.find((cta) => cta.intent === service.intent)?.label ?? "Discuss this service";
  return (
    <>
      <nav aria-label="Breadcrumb" className="container-x py-5 text-sm text-muted-foreground">
        <Link to="/" className="underline">
          Home
        </Link>
        {" / "}
        <Link
          to={
            division.id === "buyer"
              ? "/international-buyer-services"
              : "/export-development-services"
          }
          className="underline"
        >
          {division.title}
        </Link>
        {" / "}
        <span aria-current="page">{service.title}</span>
      </nav>
      <PageHero
        eyebrow={division.title}
        title={service.title}
        intro={service.description}
        photo={photo}
      >
        <div className="mt-6">
          <IntakeLink division={division} intent={service.intent} primary>
            {inquiryLabel}
          </IntakeLink>
        </div>
      </PageHero>
      <section className="container-x grid gap-5 py-10 md:grid-cols-2 md:py-14">
        <div className="border border-border bg-card p-5 md:p-6">
          <h2 className="font-serif text-2xl text-navy">Who it’s for</h2>
          <p className="mt-3 text-muted-foreground">{service.audience}</p>
          <h2 className="mt-6 font-serif text-2xl text-navy">When to use this service</h2>
          <p className="mt-3 text-muted-foreground">{service.problem}</p>
        </div>
        <div className="border border-border bg-card p-5 md:p-6">
          <h2 className="font-serif text-2xl text-navy">What we provide</h2>
          <ul className="mt-3 list-disc space-y-2 pl-5 text-muted-foreground">
            {service.scope.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </div>
        <div className="border border-border bg-card p-5 md:p-6">
          <h2 className="font-serif text-2xl text-navy">How it works</h2>
          <ol className="mt-3 list-decimal space-y-2 pl-5 text-muted-foreground">
            {service.process.map((step) => (
              <li key={step}>{step}</li>
            ))}
          </ol>
        </div>
        <div className="border border-border bg-card p-5 md:p-6">
          <h2 className="font-serif text-2xl text-navy">Deliverables and scope</h2>
          <ServiceFacts service={service} />
        </div>
        <IntakeLink division={division} intent={service.intent}>
          {inquiryLabel}
        </IntakeLink>
      </section>
    </>
  );
}

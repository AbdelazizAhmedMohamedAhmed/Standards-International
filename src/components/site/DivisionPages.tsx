import type { ReactNode } from "react";
import { ArrowRight } from "lucide-react";
import { Link } from "@tanstack/react-router";
import { PageHero } from "@/components/site/SiteChrome";
import type { Division, DivisionService } from "@/lib/division-content";

const textLink =
  "inline-flex items-center gap-2 font-semibold text-primary underline-offset-4 hover:underline";

function IntakeLink({
  division,
  intent,
  children,
}: {
  division: Division;
  intent: string;
  children: ReactNode;
}) {
  return (
    <Link to={division.intakePath} search={{ intent }} className={textLink}>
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
      />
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
      <section className="container-x pb-16">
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
              className="scroll-mt-28 border border-border p-6"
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
            <div>
              <dt className="font-semibold text-navy">Identified prospect</dt>
              <dd className="text-muted-foreground">
                Research suggests a product and purchasing fit.
              </dd>
            </div>
            <div>
              <dt className="font-semibold text-navy">Qualified lead</dt>
              <dd className="text-muted-foreground">
                Documented fit and buying interest meet the agreed criteria.
              </dd>
            </div>
            <div>
              <dt className="font-semibold text-navy">Active inquiry</dt>
              <dd className="text-muted-foreground">
                The buyer requests a specific response, such as a quotation or sample.
              </dd>
            </div>
            <div>
              <dt className="font-semibold text-navy">Confirmed commercial opportunity</dt>
              <dd className="text-muted-foreground">
                Both parties validate a requirement and agree on a next step. Accepted purchase
                orders are tracked separately.
              </dd>
            </div>
          </dl>
        </section>
      )}
      <section className="bg-navy py-12 text-white">
        <div className="container-x">
          <h2 className="font-serif text-3xl">How engagements progress</h2>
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

export function DivisionServicePage({
  division,
  service,
}: {
  division: Division;
  service: DivisionService;
}) {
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
      <PageHero eyebrow={division.title} title={service.title} intro={service.description} />
      <section className="container-x grid gap-10 py-14 md:grid-cols-2">
        <div>
          <h2 className="font-serif text-2xl text-navy">Who it’s for</h2>
          <p className="mt-3 text-muted-foreground">{service.audience}</p>
          <h2 className="mt-6 font-serif text-2xl text-navy">When to use this service</h2>
          <p className="mt-3 text-muted-foreground">{service.problem}</p>
        </div>
        <div>
          <h2 className="font-serif text-2xl text-navy">What we provide</h2>
          <ul className="mt-3 list-disc space-y-2 pl-5 text-muted-foreground">
            {service.scope.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </div>
        <div>
          <h2 className="font-serif text-2xl text-navy">How it works</h2>
          <ol className="mt-3 list-decimal space-y-2 pl-5 text-muted-foreground">
            {service.process.map((step) => (
              <li key={step}>{step}</li>
            ))}
          </ol>
        </div>
        <div>
          <h2 className="font-serif text-2xl text-navy">Deliverables and scope</h2>
          <ServiceFacts service={service} />
        </div>
        <IntakeLink division={division} intent={service.intent}>
          {division.ctas.find((cta) => cta.intent === service.intent)?.label ??
            "Discuss this service"}
        </IntakeLink>
      </section>
    </>
  );
}

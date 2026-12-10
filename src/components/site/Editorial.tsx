import { Link } from "@tanstack/react-router";
import { ArrowUpRight } from "lucide-react";
import type { ReactNode } from "react";
import { coreServices } from "@/lib/home-content";

export function EditorialHeading({
  label,
  children,
  id,
}: {
  label: string;
  children: ReactNode;
  id?: string;
}) {
  return (
    <div>
      <p className="editorial-eyebrow">{label}</p>
      <h2 className="editorial-heading" id={id}>
        {children}
      </h2>
    </div>
  );
}

export function EditorialArrow() {
  return <ArrowUpRight aria-hidden="true" className="size-4 shrink-0" />;
}

export function ServiceIndex() {
  return (
    <div className="service-index">
      {coreServices.map((service, index) => (
        <details key={service.title} name="trade-service" open={index === 0}>
          <summary>
            <span className="service-index-number" aria-hidden="true">
              {String(index + 1).padStart(2, "0")}
            </span>
            <span>{service.title}</span>
            <span className="service-index-toggle" aria-hidden="true" />
          </summary>
          <div className="service-index-content">
            <p>{service.description}</p>
            <Link {...service.link} className="editorial-text-link">
              Explore service <EditorialArrow />
            </Link>
          </div>
        </details>
      ))}
    </div>
  );
}

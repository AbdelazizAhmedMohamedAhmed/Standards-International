import { createFileRoute, notFound } from "@tanstack/react-router";
import { DivisionServicePage } from "@/components/site/DivisionPages";
import { divisions } from "@/lib/division-content";
import { serviceHead } from "@/lib/division-seo";

const division = divisions.find(({ id }) => id === "buyer")!;
export const Route = createFileRoute("/international-buyer-services_/$serviceId")({
  loader: ({ params }) => {
    const service = division.services.find(
      ({ slug, detail }) => detail && slug === params.serviceId,
    );
    if (!service) throw notFound();
    return service;
  },
  head: ({ loaderData }) => serviceHead(division, loaderData),
  component: ServiceDetail,
});

function ServiceDetail() {
  const service = Route.useLoaderData();
  return <DivisionServicePage division={division} service={service} />;
}

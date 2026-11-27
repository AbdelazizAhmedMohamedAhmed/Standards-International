import { createFileRoute, notFound, redirect } from "@tanstack/react-router";
import { legacyServiceDestinations } from "@/lib/service-paths";

export const Route = createFileRoute("/services_/$serviceId")({
  beforeLoad: ({ params }) => {
    const destination = Object.hasOwn(legacyServiceDestinations, params.serviceId)
      ? legacyServiceDestinations[params.serviceId]
      : undefined;

    if (!destination) throw notFound();
    throw redirect({ href: destination, statusCode: 301 });
  },
});

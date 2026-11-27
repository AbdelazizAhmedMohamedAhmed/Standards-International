import { createFileRoute } from "@tanstack/react-router";
import { DivisionHub } from "@/components/site/DivisionPages";
import { divisions } from "@/lib/division-content";
import { divisionHubHead } from "@/lib/division-seo";

const division = divisions.find(({ id }) => id === "buyer")!;
export const Route = createFileRoute("/international-buyer-services")({
  head: () => divisionHubHead(division),
  component: () => <DivisionHub division={division} />,
});

import { createFileRoute } from "@tanstack/react-router";
import { DivisionHub } from "@/components/site/DivisionPages";
import { divisions } from "@/lib/division-content";
import { divisionHead } from "@/lib/division-seo";

const division = divisions.find(({ id }) => id === "buyer")!;
export const Route = createFileRoute("/international-buyer-services")({
  head: () => divisionHead(division.title, division.description, "/international-buyer-services"),
  component: () => <DivisionHub division={division} />,
});

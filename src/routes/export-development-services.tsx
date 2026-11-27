import { createFileRoute } from "@tanstack/react-router";
import { DivisionHub } from "@/components/site/DivisionPages";
import { divisions } from "@/lib/division-content";
import { divisionHubHead } from "@/lib/division-seo";

const division = divisions.find(({ id }) => id === "export")!;
export const Route = createFileRoute("/export-development-services")({
  head: () => divisionHubHead(division),
  component: () => <DivisionHub division={division} />,
});

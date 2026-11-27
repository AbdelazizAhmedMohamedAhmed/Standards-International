import { createFileRoute } from "@tanstack/react-router";
import { DivisionHub } from "@/components/site/DivisionPages";
import { divisions } from "@/lib/division-content";
import { divisionHead } from "@/lib/division-seo";

const division = divisions.find(({ id }) => id === "export")!;
export const Route = createFileRoute("/export-development-services")({
  head: () => divisionHead(division.title, division.description, "/export-development-services"),
  component: () => <DivisionHub division={division} />,
});

import { createFileRoute } from "@tanstack/react-router";
import { InquiryPreparation } from "@/components/site/InquiryPreparation";
import { intakeHead, validateIntakeSearch } from "@/lib/inquiry-preparation";

export const Route = createFileRoute("/submit-your-product")({
  validateSearch: (search) => validateIntakeSearch("manufacturer", search),
  head: () => intakeHead("manufacturer"),
  component: ManufacturerInquiry,
});

function ManufacturerInquiry() {
  const search = Route.useSearch();
  return (
    <InquiryPreparation
      key={`${search.intent}:${search.sector}`}
      division="manufacturer"
      search={search}
    />
  );
}

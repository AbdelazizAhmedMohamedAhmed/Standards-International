import { createFileRoute } from "@tanstack/react-router";
import { InquiryPreparation } from "@/components/site/InquiryPreparation";
import { intakeHead, validateIntakeSearch } from "@/lib/inquiry-preparation";

export const Route = createFileRoute("/submit-a-sourcing-request")({
  validateSearch: (search) => validateIntakeSearch("buyer", search),
  head: () => intakeHead("buyer"),
  component: BuyerInquiry,
});

function BuyerInquiry() {
  const search = Route.useSearch();
  return (
    <InquiryPreparation
      key={`${search.intent}:${search.sector}`}
      division="buyer"
      search={search}
    />
  );
}

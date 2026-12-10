export const homeHeadline = "Connecting Businesses. Beyond Borders.";

export const tradeIntroduction =
  "STANDARDS INTERNATIONAL is a B2B trade intermediary based in Cairo. We help importers, exporters, manufacturers and distributors identify trade partners, develop international markets and coordinate trade operations.";

export const coreServices = [
  {
    title: "International Sourcing",
    description:
      "Identify Egyptian manufacturers against your specifications and compare product fit, capacity, lead times and commercial terms.",
    link: {
      to: "/international-buyer-services/$serviceId",
      params: { serviceId: "product-supplier-sourcing" },
    },
  },
  {
    title: "Export Development",
    description:
      "Assess market fit, prioritize opportunities and develop an outreach plan for Egyptian-made products.",
    link: { to: "/export-development-services" },
  },
  {
    title: "Buyer & Supplier Matchmaking",
    description:
      "Identify and qualify potential importers, distributors or suppliers, then coordinate introductions around a clear commercial brief.",
    link: {
      to: "/export-development-services/$serviceId",
      params: { serviceId: "international-buyer-discovery" },
    },
  },
  {
    title: "Supplier Verification",
    description:
      "Review supplier documentation and manufacturing capability. Arrange independent checks where needed and report what remains open.",
    link: {
      to: "/international-buyer-services/$serviceId",
      params: { serviceId: "supplier-verification" },
    },
  },
  {
    title: "International Logistics Coordination",
    description:
      "Coordinate shipment readiness, quotations and milestones with the freight, customs and logistics providers handling the shipment.",
    link: { to: "/international-buyer-services", hash: "trade-logistics-coordination" },
  },
  {
    title: "International Trade Documentation",
    description:
      "Help parties prepare and review the commercial and shipping paperwork for the transaction, with specialist requirements referred to the appropriate providers.",
    link: { to: "/international-buyer-services", hash: "quality-documentation" },
  },
  {
    title: "Cargo Insurance Arrangement",
    description:
      "Coordinate requests for cargo insurance through authorized providers. Coverage and policy terms are agreed with the provider.",
    link: { to: "/international-buyer-services", hash: "trade-logistics-coordination" },
  },
] as const;

export const executionSteps = [
  {
    title: "Define the brief",
    description: "Agree on the product, target market and commercial priorities.",
  },
  {
    title: "Find the right fit",
    description: "Research and qualify potential suppliers, buyers or distributors.",
  },
  {
    title: "Review the terms",
    description: "Coordinate samples, quotations and checks so you can approve the terms.",
  },
  {
    title: "Coordinate execution",
    description: "Follow agreed production, documentation and shipment milestones.",
  },
] as const;

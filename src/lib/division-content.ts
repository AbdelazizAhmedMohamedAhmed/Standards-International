export type DivisionService = {
  slug: string;
  title: string;
  description: string;
  audience: string;
  problem: string;
  scope: string[];
  process: string[];
  deliverable: string;
  limitation: string;
  faq: { question: string; answer: string };
  intent: string;
  detail: boolean;
};

export type Division = {
  id: "buyer" | "export";
  title: string;
  slug: "international-buyer-services" | "export-development-services";
  intakePath: "/submit-a-sourcing-request" | "/submit-your-product";
  description: string;
  audiences: string[];
  journey: string[];
  services: DivisionService[];
  ctas: { label: string; intent: string }[];
};

export const exportLeadStages = [
  { title: "Identified prospect", description: "Research suggests a product and purchasing fit." },
  {
    title: "Qualified lead",
    description: "Documented fit and buying interest meet the agreed criteria.",
  },
  {
    title: "Active inquiry",
    description: "The buyer requests a specific response, such as a quotation or sample.",
  },
  {
    title: "Confirmed commercial opportunity",
    description:
      "Both parties validate a requirement and agree on a next step. Accepted purchase orders are tracked separately.",
  },
];

export const divisions: Division[] = [
  {
    id: "buyer",
    title: "International Buyer Services",
    slug: "international-buyer-services",
    intakePath: "/submit-a-sourcing-request",
    description:
      "Source products from Egypt, evaluate local manufacturers and manage existing supplier relationships with commercial support in Egypt. We work with international importers, distributors, wholesalers, trading companies, manufacturers, retailers and private-label brands.",
    audiences: [
      "Buyers already purchasing from Egypt who need local supplier management or operational support.",
      "Buyers looking for specific products from Egyptian manufacturers.",
      "Buyers developing Egyptian supply alternatives alongside suppliers in other countries.",
    ],
    journey: [
      "Requirement submission",
      "Requirement assessment",
      "Supplier discovery",
      "Supplier qualification",
      "Commercial proposal",
      "Buyer approval",
      "Order coordination",
      "Ongoing support",
    ],
    ctas: [
      { label: "Submit a Sourcing Request", intent: "sourcing" },
      { label: "Request Supplier Verification", intent: "verification" },
      { label: "Request Local Representation", intent: "representation" },
      { label: "Discuss Your Existing Suppliers", intent: "existing-suppliers" },
    ],
    services: [
      {
        slug: "product-supplier-sourcing",
        title: "Product & Supplier Sourcing",
        description: "Find Egyptian manufacturers that fit your product requirements.",
        audience:
          "International procurement teams seeking a specific product or an Egyptian supply alternative.",
        problem:
          "Supplier lists alone give buyers little evidence of specification, capacity or order fit.",
        scope: [
          "Assess product specifications, quantities, commercial requirements and timing.",
          "Research the Egyptian market and identify manufacturers and alternatives.",
          "Match available specifications and shortlist suppliers against the brief.",
        ],
        process: [
          "Confirm the product brief",
          "Identify and screen manufacturers",
          "Review the shortlist with the buyer",
        ],
        deliverable: "A comparable supplier shortlist with initial product fit and open questions.",
        limitation:
          "Initial supplier information and availability can change. Confirm commercial terms and technical fit before making an order decision.",
        faq: {
          question: "Can you research an Egyptian alternative to a product I already buy?",
          answer:
            "Yes. Share the specifications, volumes and requirements you can disclose, and we can research Egyptian manufacturers against them.",
        },
        intent: "sourcing",
        detail: true,
      },
      {
        slug: "supplier-verification",
        title: "Supplier Verification & Assessment",
        description: "Review evidence about a prospective or existing supplier in Egypt.",
        audience:
          "International buyers qualifying a shortlisted manufacturer or reassessing an existing supplier.",
        problem:
          "Commercial decisions can stall when supplier identity, capacity or certification evidence is incomplete.",
        scope: [
          "Check evidence of company existence and manufacturing capability.",
          "Review available certificates and coordinate factory visits when appropriate.",
          "Document qualification findings, open questions and commercial risks.",
        ],
        process: [
          "Agree the checks and evidence standard",
          "Collect and review available evidence",
          "Report findings and unresolved gaps",
        ],
        deliverable: "A supplier qualification report summarizing evidence, limitations and risks.",
        limitation:
          "Assessment reflects available records and site access. Formal compliance verification and certification require appropriately qualified providers.",
        faq: {
          question: "Can you assess a supplier I found independently?",
          answer:
            "Yes. Share the supplier’s information and the checks you need so we can agree on the scope and evidence.",
        },
        intent: "verification",
        detail: true,
      },
      {
        slug: "procurement-support",
        title: "Procurement & Commercial Support",
        description: "Organize RFQs, quotations, samples and purchase order handoffs.",
        audience:
          "International buying teams evaluating offers or preparing to place orders with Egyptian suppliers.",
        problem:
          "Different quote formats, sample requirements and commercial terms can make supplier offers hard to compare.",
        scope: [
          "Manage RFQs, collect quotations and compare supplier offers.",
          "Support commercial negotiations and coordinate samples.",
          "Coordinate purchase order details and handoffs after buyer approval.",
        ],
        process: [
          "Agree RFQ requirements",
          "Collect and compare supplier responses",
          "Record the buyer’s decisions and coordinate the handoff",
        ],
        deliverable:
          "An offer comparison and a record of sample, negotiation and purchase order actions.",
        limitation:
          "The buyer approves specifications, supplier selection, commercial terms and commitments.",
        faq: {
          question: "Can you help compare several supplier quotations?",
          answer:
            "Yes. We can organize offers around agreed criteria such as specifications, minimum quantities, lead times and commercial terms.",
        },
        intent: "sourcing",
        detail: true,
      },
      {
        slug: "supplier-order-management",
        title: "Supplier & Order Management",
        description:
          "Follow up with suppliers and track production, order progress and delivery schedules.",
        audience: "International buyers with active orders or recurring relationships in Egypt.",
        problem:
          "Distributed teams need timely updates when a production milestone or delivery schedule changes.",
        scope: [
          "Maintain supplier communication and follow up on production.",
          "Monitor order progress and delivery schedules.",
          "Report supplier performance and coordinate commercial issues.",
        ],
        process: [
          "Agree reporting and milestones",
          "Follow up with suppliers",
          "Record changes and escalate issues for decision",
        ],
        deliverable:
          "An order status report with milestones, supplier updates and outstanding actions.",
        limitation: "Suppliers remain responsible for production and delivery commitments.",
        faq: {
          question: "Can I start with an open order?",
          answer:
            "Yes. Share your current order status, supplier contacts and the follow-up you need so we can agree a starting point.",
        },
        intent: "existing-suppliers",
        detail: false,
      },
      {
        slug: "quality-documentation",
        title: "Quality & Documentation Support",
        description: "Coordinate quality checks, document review and corrective action follow-up.",
        audience:
          "International buyers who need local coordination around product specifications or paperwork.",
        problem:
          "Inspection arrangements, specification questions and unresolved paperwork can delay an order.",
        scope: [
          "Coordinate independent quality inspections and support product specification verification.",
          "Review commercial documents against the agreed checklist.",
          "Coordinate quality complaints and follow up on corrective actions.",
        ],
        process: [
          "Agree required checks and documents",
          "Coordinate evidence and third-party checks",
          "Track issues and follow-up actions",
        ],
        deliverable:
          "A quality and documentation checklist with findings, provider outputs and corrective actions where applicable.",
        limitation:
          "Independent providers perform regulated inspections. The parties agree the criteria for acceptance and release.",
        faq: {
          question: "Who performs a formal inspection?",
          answer:
            "An appropriately qualified independent provider performs the formal inspection. STANDARDS can coordinate the scope, schedule and follow-up.",
        },
        intent: "existing-suppliers",
        detail: false,
      },
      {
        slug: "local-representation",
        title: "Local Representation in Egypt",
        description:
          "Maintain an agreed local commercial presence for supplier relationships in Egypt.",
        audience:
          "International buyers who need ongoing local support across one or more Egyptian suppliers.",
        problem:
          "Remote procurement teams may need recurring supplier contact and visits across multiple orders.",
        scope: [
          "Provide dedicated local commercial representation under an agreed mandate.",
          "Manage supplier relationships and coordinate factory visits and meetings.",
          "Provide continuous sourcing support, regular reporting and long-term supplier development.",
        ],
        process: [
          "Agree the mandate and reporting schedule",
          "Coordinate supplier activity in Egypt",
          "Report progress, decisions and open issues",
        ],
        deliverable:
          "A reporting schedule and regular updates on supplier activity, decisions and risks.",
        limitation:
          "The engagement defines authority, confidentiality, reporting and any exclusivity. The buyer approves commercial commitments.",
        faq: {
          question: "Can representation cover suppliers we already work with?",
          answer:
            "Yes. Agree the supplier list, reporting needs and permitted activities before the engagement begins.",
        },
        intent: "representation",
        detail: true,
      },
      {
        slug: "trade-logistics-coordination",
        title: "Trade & Logistics Coordination",
        description: "Coordinate shipment readiness, documentation and third-party logistics.",
        audience: "International buyers preparing shipments with Egyptian suppliers.",
        problem:
          "Suppliers, carriers and other providers may need coordinated information before goods can be handed over.",
        scope: [
          "Coordinate shipment readiness, freight quotations and logistics providers.",
          "Support shipping documentation and follow shipment progress.",
          "Coordinate cargo insurance arrangements through authorized providers when in scope.",
        ],
        process: [
          "Confirm responsibilities and shipment information",
          "Coordinate documents and provider handoffs",
          "Follow milestones and record issues",
        ],
        deliverable: "A shipment readiness checklist and progress update.",
        limitation:
          "The appropriate providers perform freight, customs and insurance activities. Carrier schedules and third-party commitments remain with those providers.",
        faq: {
          question: "Who handles freight, customs and cargo insurance?",
          answer:
            "Applicable authorized providers handle these activities. STANDARDS can coordinate quotations, documents and communication.",
        },
        intent: "existing-suppliers",
        detail: false,
      },
    ],
  },
  {
    id: "export",
    title: "Export Development Services",
    slug: "export-development-services",
    intakePath: "/submit-your-product",
    description:
      "For Egyptian manufacturers seeking international buyers, new export markets or additional orders. Services cover research, outreach, commercial development and order coordination.",
    audiences: [
      "Egyptian manufacturers seeking their first international customers.",
      "Existing Egyptian exporters entering new markets.",
      "Egyptian manufacturers seeking additional export orders.",
      "Egyptian manufacturers with available production capacity.",
      "Egyptian private-label manufacturers.",
      "Egyptian manufacturers seeking international distributors.",
    ],
    journey: [
      "Product submission",
      "Manufacturer qualification",
      "Export opportunity assessment",
      "Market selection",
      "Buyer discovery",
      "Commercial outreach",
      "Lead qualification",
      "Deal development",
      "Order coordination",
    ],
    ctas: [
      { label: "Submit Your Product", intent: "product" },
      { label: "Find International Buyers", intent: "find-buyers" },
      { label: "Request Export Development Support", intent: "export-support" },
      { label: "Discuss Your Export Opportunities", intent: "export-opportunities" },
    ],
    services: [
      {
        slug: "export-readiness",
        title: "Export Readiness Assessment",
        description:
          "Review which products and commercial capabilities are ready for export development.",
        audience:
          "Egyptian manufacturers preparing for a first export or assessing a new product or market.",
        problem:
          "Gaps in product information, commercial terms or available evidence can slow buyer discussions.",
        scope: [
          "Assess manufacturing capability and evaluate the product portfolio.",
          "Review export readiness, available certifications and commercial competitiveness.",
          "Identify readiness gaps and priorities for preparation.",
        ],
        process: [
          "Gather product and capability details",
          "Review current evidence and gaps",
          "Agree preparation priorities",
        ],
        deliverable: "An evidence-based readiness summary with prioritized preparation steps.",
        limitation:
          "The assessment reflects the information available. Certification and regulatory determinations require competent authorities or qualified providers.",
        faq: {
          question: "Can I request an assessment if I have never exported?",
          answer:
            "Yes. You can start with your product range, manufacturing capability and current documentation.",
        },
        intent: "export-support",
        detail: true,
      },
      {
        slug: "export-market-intelligence",
        title: "Export Market Intelligence",
        description: "Compare potential markets for a specific Egyptian-made product.",
        audience:
          "Egyptian manufacturers choosing a first market or evaluating new export destinations.",
        problem:
          "Trade volume alone can hide barriers, competition or a poor fit with the manufacturer’s capabilities.",
        scope: [
          "Research product-level trade and identify potential destination markets.",
          "Analyze international demand and competition.",
          "Research market entry requirements and assess export opportunities.",
        ],
        process: [
          "Agree products and research criteria",
          "Compare market data and entry considerations",
          "Review shortlisted markets and validate open questions",
        ],
        deliverable: "A ranked market shortlist with sources, rationale and questions to verify.",
        limitation:
          "Research is directional and reflects the sources and period reviewed. Confirm applicable requirements with qualified sources.",
        faq: {
          question: "Can I start without a target country?",
          answer:
            "Yes. Product characteristics, available capacity and commercial goals can guide the initial market comparison.",
        },
        intent: "export-opportunities",
        detail: true,
      },
      {
        slug: "international-buyer-discovery",
        title: "International Buyer Discovery",
        description:
          "Identify importers, distributors and other companies that may purchase the product.",
        audience:
          "Egyptian manufacturers that have defined a product and want to identify purchasing organizations.",
        problem:
          "Broad contact lists make it difficult to prioritize companies with purchasing relevance.",
        scope: [
          "Identify importers, distributors, wholesalers and other relevant companies.",
          "Research business activity and product fit.",
          "Qualify prospective buyers against agreed purchasing relevance criteria.",
        ],
        process: [
          "Define buyer profiles and target markets",
          "Research relevant companies",
          "Prioritize prospects with documented selection criteria",
        ],
        deliverable: "A prioritized prospect list with available evidence, fit criteria and gaps.",
        limitation:
          "Research can establish purchasing relevance. Buyer interest requires confirmation through outreach or an inbound request.",
        faq: {
          question: "Does the prospect list show who is interested in buying?",
          answer:
            "The list shows documented purchasing relevance. Lead generation tracks responses and distinguishes qualified interest from a researched prospect.",
        },
        intent: "find-buyers",
        detail: true,
      },
      {
        slug: "export-lead-generation",
        title: "International Lead Generation",
        description: "Introduce products to selected companies and qualify the responses.",
        audience:
          "Egyptian manufacturers with an agreed offer and product materials ready for commercial outreach.",
        problem:
          "An outreach list gives little visibility into whether a buyer has a specific requirement or next step.",
        scope: [
          "Conduct targeted B2B prospecting and personalized commercial outreach.",
          "Introduce agreed products and qualify buyer interest.",
          "Record commercial inquiries and coordinate appointments.",
        ],
        process: [
          "Agree the prospect audience and product material",
          "Conduct outreach and record responses",
          "Qualify interest and coordinate actionable next steps",
        ],
        deliverable:
          "An outreach report covering prospects, qualified leads, active inquiries, confirmed opportunities and next actions.",
        limitation:
          "Responses, appointments, opportunities and orders depend on buyer interest and fit.",
        faq: {
          question: "How do you distinguish a lead from a commercial opportunity?",
          answer:
            "An identified prospect shows a researched fit. A qualified lead meets agreed fit and interest criteria. An active inquiry asks for an actionable item such as a quote or sample. A confirmed commercial opportunity has a specific requirement and a next step validated by both parties. Accepted purchase orders are tracked separately.",
        },
        intent: "find-buyers",
        detail: true,
      },
      {
        slug: "export-deal-development",
        title: "Export Deal Development",
        description:
          "Develop specific buying inquiries through quotations, samples and commercial follow-up.",
        audience: "Egyptian manufacturers with an active buyer inquiry or confirmed opportunity.",
        problem:
          "A buyer’s request can stall while specifications, samples or commercial responsibilities are unresolved.",
        scope: [
          "Introduce buyers and manufacturers and coordinate RFQs and quotations.",
          "Coordinate samples and support commercial negotiations.",
          "Follow up on opportunities and coordinate purchase order handoffs.",
        ],
        process: [
          "Confirm buyer requirements and the next step",
          "Coordinate approvals, offers and samples",
          "Track actions through a decision or order handoff",
        ],
        deliverable:
          "An opportunity record with current status, buyer requirements and agreed actions.",
        limitation:
          "The manufacturer and buyer approve specifications, quotations and contractual commitments.",
        faq: {
          question: "Can you support an inquiry I already received?",
          answer:
            "Yes. Share the buyer’s request and current status so we can agree which commercial or coordination steps need support.",
        },
        intent: "export-opportunities",
        detail: false,
      },
      {
        slug: "international-sales-representation",
        title: "International Sales Representation",
        description:
          "Maintain ongoing business development and buyer communication within an agreed mandate.",
        audience:
          "Egyptian manufacturers seeking recurring international sales support and pipeline management.",
        problem:
          "Maintaining outreach, customer follow-up and market development takes sustained attention.",
        scope: [
          "Provide ongoing international business development and buyer communication.",
          "Manage the sales pipeline, develop new markets and support customer relationships.",
          "Provide regular commercial performance reports.",
        ],
        process: [
          "Agree the mandate, markets and reporting schedule",
          "Maintain buyer activity and pipeline follow-up",
          "Review progress and seek approval for commercial decisions",
        ],
        deliverable:
          "Regular commercial reports with buyer activity, pipeline status and next actions.",
        limitation:
          "Territory, authority, confidentiality and any exclusivity require agreement. The manufacturer approves commitments.",
        faq: {
          question: "Can representation focus on one product or market?",
          answer:
            "Yes. The mandate can define the products, territories, activities and reporting agreed for the engagement.",
        },
        intent: "export-support",
        detail: false,
      },
      {
        slug: "export-order-trade-coordination",
        title: "Export Order & Trade Coordination",
        description:
          "Coordinate production readiness, order handoffs and communication with international buyers.",
        audience: "Egyptian manufacturers preparing export orders or developing repeat orders.",
        problem:
          "Export orders often require coordinated updates across production, buyer contacts and third-party providers.",
        scope: [
          "Follow up on order execution and production readiness.",
          "Support commercial documentation and coordinate logistics providers.",
          "Maintain manufacturer and buyer communication and support repeat-order development.",
        ],
        process: [
          "Check the order and agreed milestones",
          "Follow readiness, documents and provider handoffs",
          "Record delivery updates and follow up on repeat-order opportunities",
        ],
        deliverable: "An order milestone and readiness checklist with open actions and owners.",
        limitation:
          "Authorized providers handle regulated services. The manufacturer and buyer approve contractual terms and changes.",
        faq: {
          question: "Who handles commercial or shipment changes?",
          answer:
            "STANDARDS can record the proposed changes and coordinate communication. The contracting parties approve commercial changes, and the relevant providers confirm shipment changes.",
        },
        intent: "export-support",
        detail: false,
      },
    ],
  },
];

export const companyProfiles = [
  { name: "LinkedIn", url: "https://www.linkedin.com/company/standards-international/" },
  { name: "Facebook", url: "https://www.facebook.com/share/1FHExaj67V/?mibextid=wwXIfr" },
] as const;

export const companyContact = {
  generalEmail: "info@standards-intl.com",
  salesEmail: "sales@standards-intl.com",
  partnerEmail: "partner@standards-intl.com",
  location: "Cairo, Egypt",
  whatsappNumber: "+201111014264",
  whatsappDisplay: "+20 111 101 4264",
} as const;

export const divisionJourneys = [
  {
    id: "buyers",
    audience: "International buyers",
    stages: [
      {
        title: "Requirement submission",
        body: "Share what you want to source, verify or manage. Include the specification, quantity and destination where known, or describe the existing supplier and support needed.",
      },
      {
        title: "Requirement assessment",
        body: "Agree on the sourcing brief, evaluation criteria and checks before research starts. For an existing supplier, agree where verification, representation or order support should begin.",
      },
      {
        title: "Supplier discovery",
        body: "Identify Egyptian manufacturers against the brief and prepare a shortlist of relevant options.",
      },
      {
        title: "Supplier qualification",
        body: "Assess available evidence on capacity, product fit and documentation. Report findings and list any checks that remain open.",
      },
      {
        title: "Commercial proposal",
        body: "Compare offers, samples, lead times and terms. Identify issues that need resolution before a decision.",
      },
      {
        title: "Buyer approval",
        body: "The buyer selects the supplier and approves the commercial terms and any checks required before order activity.",
      },
      {
        title: "Order coordination",
        body: "Follow the agreed production, documentation and shipment milestones. Escalate deviations to the buyer.",
      },
      {
        title: "Ongoing support",
        body: "Review supplier performance and agree on any continuing reporting, order management or local representation.",
      },
    ],
  },
  {
    id: "manufacturers",
    audience: "Egyptian manufacturers",
    stages: [
      {
        title: "Product submission",
        body: "Share product details, the Egyptian factory location, production capability and your export objective.",
      },
      {
        title: "Manufacturer qualification",
        body: "Confirm the manufacturing operation and your authority to share product information with prospective buyers.",
      },
      {
        title: "Export opportunity assessment",
        body: "Review competitiveness, available documentation and gaps that could affect export readiness.",
      },
      {
        title: "Market selection",
        body: "Agree on priority markets, buyer profiles and approved product material before outreach.",
      },
      {
        title: "Buyer discovery",
        body: "Research importers, distributors and other relevant buyers that fit the agreed product and market profile.",
      },
      {
        title: "Commercial outreach",
        body: "Introduce the approved offer to selected prospects and record buyer responses.",
      },
      {
        title: "Lead qualification",
        body: "Assess purchasing relevance and separate prospects, qualified leads, active inquiries and confirmed commercial opportunities in reporting.",
      },
      {
        title: "Deal development",
        body: "Coordinate requests for quotation, samples and follow-up. The manufacturer approves its quotations and commercial commitments.",
      },
      {
        title: "Order coordination",
        body: "Follow agreed production, documentation and logistics milestones and review opportunities for repeat orders.",
      },
    ],
  },
] as const;

export const tradePreparation = [
  {
    title: "Product brief",
    body: "Product name, grade, dimensions, composition or drawings, plus intended use and packaging requirements.",
  },
  {
    title: "Commercial requirements",
    body: "Requested quantity, delivery country, preferred timing and any target budget or delivery terms.",
  },
  {
    title: "Supporting documents",
    body: "Available specifications, sample details and required certificates. Chemical requests may need a safety data sheet; food requests may need shelf-life and storage details.",
  },
] as const;

// Focus sectors, not claims of past experience.
export const industries = [
  "Packaging Materials",
  "Chemicals",
  "Building Materials",
  "Food & Beverages",
  "Furniture",
] as const;

export const faqs = [
  {
    id: "services",
    audience: "shared",
    question: "What does STANDARDS do?",
    answer:
      "STANDARDS helps international buyers source, evaluate and manage Egyptian suppliers. Its export development division helps Egyptian manufacturers identify buyers, develop commercial opportunities and coordinate export orders.",
  },
  {
    id: "products",
    audience: "shared",
    question: "Which products and sectors do you focus on?",
    answer:
      "Our focus sectors are Packaging Materials, Chemicals, Building Materials, Food & Beverages, and Furniture. The Industries page lists product examples. We assess each inquiry based on its product, requirements and destination.",
  },
  {
    id: "sourcing",
    audience: "buyer",
    question: "Can you help me find an Egyptian supplier or assess one I already work with?",
    answer:
      "Yes. For a new search, share the product specification, quantity and destination. For an existing supplier, tell us what you want assessed or managed. The agreed scope can cover verification, order follow-up or local representation.",
  },
  {
    id: "supplier-evidence",
    audience: "buyer",
    question: "What does a supplier assessment include?",
    answer:
      "Depending on the agreed scope, an assessment can cover company existence, manufacturing capability, available certificates and factory visit findings. The report distinguishes documented findings, supplier statements and outstanding checks.",
  },
  {
    id: "export",
    audience: "manufacturer",
    question: "Who can use Export Development Services?",
    answer:
      "This division is for Egyptian manufacturers, including first-time exporters, existing exporters seeking additional orders or new markets, private-label manufacturers and companies looking for international distributors. You can start with a product brief even if you have yet to choose a target market.",
  },
  {
    id: "lead-stages",
    audience: "manufacturer",
    question: "How do you report the progress of international buyer outreach?",
    answer:
      "An identified prospect shows a researched fit. A qualified lead meets agreed fit and interest criteria. An active inquiry asks for an actionable item such as a quote or sample. A confirmed commercial opportunity has a specific requirement and a next step validated by both parties. Accepted purchase orders are tracked separately.",
  },
  {
    id: "requirements",
    audience: "buyer",
    question: "What should I prepare for a sourcing request?",
    answer:
      "Share your company details, product description, desired specifications, quantity and destination. If known, include your timeline, packaging requirements and any documents or certifications that suppliers need to provide.",
  },
  {
    id: "manufacturer-brief",
    audience: "manufacturer",
    question: "What should I include when submitting my product?",
    answer:
      "Share your company and factory location in Egypt, products, production capability and export objective. Add target markets, available certificates, product literature and capacity information when relevant. Confirm that you can share any material intended for prospective buyers.",
  },
  {
    id: "terms",
    audience: "shared",
    question: "Who approves quotations, orders and commercial commitments?",
    answer:
      "The relevant buyer and manufacturer approve their own commercial commitments. STANDARDS can compare quotations and coordinate communications within the agreed scope. Prices, quantities, delivery terms and timelines depend on the specific offer.",
  },
  {
    id: "logistics",
    audience: "shared",
    question: "How do you handle inspection, freight, customs and cargo insurance?",
    answer:
      "We can coordinate with independent inspectors and relevant logistics, customs and insurance providers as needed. The appropriate independent or authorized provider performs the service. Responsibilities and documentation are agreed for each engagement.",
  },
  {
    id: "conflicts",
    audience: "shared",
    question: "What happens if both parties ask STANDARDS to represent them?",
    answer:
      "We identify overlapping roles, disclose relevant incentives and seek informed written consent before proceeding with both parties. Confidential information remains protected under the agreed arrangements. If a conflict remains unresolved, we decline or step away from the affected role.",
  },
  {
    id: "online-inquiry",
    audience: "shared",
    question: "How do I send an inquiry?",
    answer:
      "Prepare a sourcing or manufacturer brief on the relevant inquiry page, then send it using your email application or contact us through WhatsApp. The website neither transmits the inquiry nor uploads documents. Add relevant attachments in your chosen application.",
  },
] as const;

export const industryDescriptions = [
  "Cartons, films, bags and protective packaging.",
  "Industrial chemicals, polymers and raw inputs.",
  "Cement, steel, tiles, marble and finishing materials.",
  "Grains, fresh produce, packaged foods and beverages.",
  "Indoor and outdoor furniture.",
] as const;

// Product lines per sector (same order as `industries`).
export const industryProducts = [
  [
    {
      name: "Corrugated cartons",
      body: "Single, double and triple-wall boxes for shipping and retail.",
    },
    {
      name: "Stretch & shrink film",
      body: "Pallet wrap and shrink film to secure and protect loads.",
    },
    {
      name: "Woven PP bags",
      body: "Durable sacks for grains, sugar, feed and building materials.",
    },
    {
      name: "Flexible packaging",
      body: "Printed laminated pouches and roll stock for food and goods.",
    },
  ],
  [
    {
      name: "Industrial chemicals",
      body: "Acids, alkalis and solvents for manufacturing and treatment.",
    },
    { name: "Polymers & resins", body: "PE, PP, PVC and PET granules for plastics processing." },
    { name: "Detergent raw materials", body: "Surfactants and additives for cleaning products." },
    {
      name: "Construction chemicals",
      body: "Admixtures, sealants and coatings for building projects.",
    },
  ],
  [
    {
      name: "Cement & aggregates",
      body: "Portland cement, gypsum and aggregates for construction.",
    },
    { name: "Steel & rebar", body: "Reinforcement bars, mesh and structural steel." },
    { name: "Tiles & ceramics", body: "Porcelain and ceramic floor and wall tiles." },
    {
      name: "Marble & natural stone",
      body: "Slabs, cut-to-size tiles and finished stone products.",
    },
  ],
  [
    { name: "Grains & pulses", body: "Rice, wheat, lentils, beans and other dry commodities." },
    { name: "Fresh produce", body: "Citrus, vegetables and seasonal fruits." },
    { name: "Packaged foods", body: "Canned, dried and shelf-stable food products." },
    { name: "Beverages", body: "Bottled water, juices and soft drinks." },
  ],
  [
    { name: "Home furniture", body: "Dining, living and bedroom sets in wood and upholstery." },
    { name: "Office furniture", body: "Desks, seating and storage for workspaces." },
    { name: "Hospitality furniture", body: "Furniture for hotels, restaurants and cafés." },
    { name: "Outdoor furniture", body: "Weather-resistant pieces for gardens and terraces." },
  ],
] as const;

// Real photo and video sources. Keep in sync when media changes.
export const buildingMaterialsImage = "/images/building-materials-range.webp";

export const mediaCredits = [
  {
    item: "Global market development map",
    author: "Natural Earth",
    license: "Public domain; map rendered from Natural Earth land data",
    url: "https://www.naturalearthdata.com/about/terms-of-use/",
  },
  {
    item: "Home banner still — frame from the Port of Cork container-terminal video",
    author: "Filming Cork",
    license: "CC BY 3.0; still frame extracted from the source video",
    url: "https://commons.wikimedia.org/wiki/File:Aerial_views_of_a_container_terminal_at_the_Port_of_Cork,_Cork,_Ireland.webm",
  },
  {
    item: "Services overview video",
    author: "Provided by STANDARDS",
    license: "Supplied for the STANDARDS website; underlying media retain their original rights",
    url: "/videos/standards-services-overview.mp4",
  },
  {
    item: "Business meeting",
    author: "Shixart1985",
    license: "CC BY 2.0",
    url: "https://commons.wikimedia.org/wiki/File:Business_professional_engages_in_note-taking_during_a_meeting_at_a_modern_office_desk.jpg",
  },
  {
    item: "Handshake",
    author: "rawpixel.com",
    license: "CC0",
    url: "https://commons.wikimedia.org/wiki/File:Business_agreement_handshake_at_coffee_shop.jpg",
  },
  {
    item: "Container ship",
    author: "W. Bulach",
    license: "CC BY-SA 4.0",
    url: "https://commons.wikimedia.org/wiki/File:00_0883_Container_Ship_MARUS.jpg",
  },
  {
    item: "Warehouse — How We Work",
    author: "Axisadman",
    license: "CC BY-SA 3.0",
    url: "https://commons.wikimedia.org/wiki/File:Modern_warehouse_with_pallet_rack_storage_system.jpg",
  },
  {
    item: "About — illustrative modern trade office and container port",
    author: "AI-generated for STANDARDS",
    license: "Generated illustration; not a photograph of company premises",
    url: "/about",
  },
  {
    item: "Bottling line inspection",
    author: "Gobierno de Castilla-La Mancha",
    license: "CC BY-SA 2.0",
    url: "https://commons.wikimedia.org/wiki/File:2021-12-10_-_Visita_a_las_instalaciones_de_la_bodega_%E2%80%98Jes%C3%BAs_del_Perd%C3%B3n%E2%80%99_-_51737878759.jpg",
  },
  {
    item: "Building Materials — cement and aggregates, steel and rebar, tiles and ceramics, marble and natural stone",
    author: "AI-generated for STANDARDS",
    license: "Illustrative image",
    url: buildingMaterialsImage,
  },
  {
    item: "Packaging, chemicals, food and furniture photos",
    author: "Openverse (StockSnap / rawpixel)",
    license: "CC0",
    url: "https://openverse.org",
  },
];

/** Public site origin used for canonical URLs, sitemap and structured data. */
export const SITE_URL = (import.meta.env["VITE_SITE_URL"] || "https://standards-intl.com").replace(
  /\/+$/,
  "",
);

# STANDARDS INTERNATIONAL business positioning and service portfolio

**26 November 2026 · Audit and implementation proposal for approval**

## 1. Existing website audit

The audit uses the public website and the clean `work` branch at commit `127ad2c`. Public GET requests returned 200 for Home, About, Services, Industries, How We Work, FAQ, Contact, Privacy, Terms, Credits, robots and sitemap. An unknown route returned 404. The public sitemap listed 17 URLs, including seven existing service details, each returning 200. Public Markdown, llms.txt and the MCP server card also returned 200. HTTP apex redirected to HTTPS apex, while HTTPS www served a 200 with an apex canonical. The public services MP4 returned 206 to a byte-range request. HTTP checks establish the public content and response status observed on the audit date. They do not establish the deployed commit, hosting configuration, inbox receipt or form delivery.

| Surface | Finding and consequence | Proposed action |
| --- | --- | --- |
| Home, About and navigation | Public Home leads with “Connecting Markets. Building Opportunities.” About leads with “An Egyptian trading house with international ambition.” Home already links to buyer and partner inquiries, but the top navigation and first screen read as a general trade business. | Put both divisions and their entry points in the first screen. Carry the new identity into About, shared navigation, footer, metadata and public data. |
| Services and seven details | Services mix trading, buyer sourcing, supplier discovery, matchmaking, procurement, export and logistics under one umbrella. The individual pages provide content and existing URLs worth migrating. | Group by audience and preserve the relevant scope through the service crosswalk below. |
| Industries and Credits | Five sector entries exist: Packaging Materials, Chemicals, Building Materials, Food & Beverages, and Furniture. The existing backlog identifies a mismatch between the Building Materials image and its credit, and flags video rights and captions for review. The current video markup has no caption track. | Preserve useful examples and verify scope, media provenance and credits. Confirm how marble should be described within Building Materials. Review the services video and poster for outdated positioning before including them in the release. |
| How We Work and FAQ | The site has one shared process, practical trade preparation guidance and a reusable FAQ accordion. The process does not show either audience's decision gates or lead stages. | Write two journeys, retain practical preparation guidance, and reuse the accordion across relevant pages. |
| Contact | Existing buyer/partner views use browser validation, consent, an anti-spam field, error focus and a 10 MB client-side attachment check. The checklist does not send or upload. Buyer and partner routes expose sales and partner inboxes and WhatsApp. Manufacturer eligibility currently includes broader trading capabilities. | Offer two dedicated entries, distinguish intent and eligibility, and make the handoff explicit before entry. Preserve direct contact options subject to address verification. |
| Privacy and Terms | Published locally and publicly. The existing wording reflects the informational site and email handoff. | Align role and data-flow descriptions with the approved launch scope and verified operator details. |
| Brand and components | The source uses red and navy with ivory and gold accents, Archivo display type, Fraunces editorial type and Hanken Grotesk body type. The English logo includes the descriptor “FOR INTERNATIONAL TRADE.” Shared chrome, page heroes, CTA bands, FAQ, WhatsApp and keyboard-aware mobile navigation are reusable. | Keep the logo and visual system. Distinguish divisions with headings, layout and labels using existing components. Confirm how to handle the legacy descriptor. |
| Technical and discovery | TanStack Start/React SSR, TypeScript, Tailwind, Vite and Bun. Existing logic serves sitemap, robots, negotiated Markdown, discovery and read-only MCP/WebMCP. Several surfaces share service, contact and FAQ content. | Update content and routes through their shared sources and validate browser and machine-readable versions together. |

Primary evidence in the repository: [routes](src/routes), [shared content](src/lib/site-content.ts), [site components](src/components/site), [styles](src/styles.css), [public agent behavior](AGENT-READINESS.md), [prior website findings](WEBSITE-IMPROVEMENTS.md), [deployment requirements](DEPLOYMENT.md).

## 2. Current and proposed positioning

| | Current | Proposed |
| --- | --- | --- |
| Identity | Egyptian trading house offering international trading and coordination | **International Sourcing & Export Development** |
| Homepage headline | Connecting Markets. Building Opportunities. | **Connecting Egyptian Manufacturing with Global Demand.** |
| Customers | Buyers and a broad group of trade partners | International buyers worldwide, and Egyptian manufacturers seeking export development |
| Role | General trading, introductions and coordination | An execution-oriented commercial partner with two separately scoped engagements, documented outputs and customer decision points |
| Value proposition | Broad connections across markets | We help international buyers source, evaluate and manage Egyptian suppliers. We help Egyptian manufacturers identify international buyers, develop export opportunities and coordinate commercial execution. |

Express reliability through agreed milestones and reporting, transparency through evidence and clearly marked unknowns, commercial intelligence through supplier and market assessments, and professional execution through documented approvals and follow-up. Describe long-term partnerships and international market expertise through the work customers can engage STANDARDS to perform. Publish factual claims only when verified or explicitly approved.

Each division can be engaged independently. At onboarding and before introductions, identify overlapping mandates, record which party engaged STANDARDS and disclose roles and relevant fee incentives. Subject to policy approval, obtain informed written consent, maintain confidentiality and separate access to information and decision authority. Decline or step away from a role if an unresolved conflict remains. Customers approve commercial decisions and commitments. Confirm authority, exclusivity and scope in the engagement terms.

## 3. Division 01 · International Buyer Services

For importers, distributors, wholesalers, trading companies, manufacturers, retailers and private-label brands. Offer entry points for buyers already purchasing from Egypt, buyers looking for a specific product in Egypt, and buyers developing Egyptian alternatives to other supply markets.

| Service | Scope and deliverables | Boundaries |
| --- | --- | --- |
| Product & Supplier Sourcing | Assess requirements, research the Egyptian market, identify and shortlist manufacturers, match specifications and discover alternatives. Supply a requirements brief and comparison shortlist. | Confirm availability, specifications and willingness to quote with suppliers. |
| Supplier Verification & Assessment | Check company existence and available certificates, assess manufacturing capability, coordinate factory visits, document risks and unknowns. Supply an evidence-dated supplier qualification report. | Assessment depends on evidence and access. Any audit, certification or inspection authority requires separate confirmation. |
| Procurement & Commercial Support | Manage RFQs, collect and compare quotations, support negotiation, coordinate samples and purchase orders. Supply a quotation matrix and decision log. | Buyer approves commercial terms and orders. Contracting and payment responsibilities are agreed separately. |
| Supplier & Order Management | Manage supplier communication, production and delivery follow-up, progress and performance reporting, and commercial issue coordination. Supply a milestone tracker and issue log. | Suppliers own production commitments. Escalate exceptions to the buyer. |
| Quality & Documentation Support | Coordinate independent inspections, support specification checks and commercial document review, and track complaints and corrective actions. Supply an inspection brief, document checklist and follow-up record. | Independent providers perform inspections. Contractual acceptance remains with the responsible parties. |
| Local Representation in Egypt | Provide agreed local commercial representation, factory meetings, supplier relationship management, ongoing sourcing and supplier development. Supply meeting updates and regular reports. | Agree authority, reporting and confidentiality in writing. Binding decisions require explicit authority. |
| Trade & Logistics Coordination | Coordinate readiness, freight quotations, shipping documents and providers. Arrange cargo insurance through authorized providers within approved scope and follow shipment progress. Supply a readiness checklist, quote summary and tracking updates. | Authorized providers perform regulated activities. Coverage, timing and costs are subject to provider terms. |

Calls to action **Submit a Sourcing Request**, **Request Supplier Verification**, **Request Local Representation**, and **Discuss Your Existing Suppliers** lead to the buyer intake with the relevant intent.

## 4. Division 02 · Export Development Services

For Egyptian manufacturers seeking first international customers, additional orders, new markets, distributor relationships or buyers for available production capacity. Private-label manufacturers are eligible. General traders, resellers and commercial intermediaries fall outside this division's eligibility.

| Service | Scope and deliverables | Boundaries |
| --- | --- | --- |
| Export Readiness Assessment | Review manufacturing capability, products, available certifications, export readiness and commercial competitiveness. Supply an evidence-based gap summary with recommended preparation steps. | Assessment depends on current information and does not confer accreditation. |
| Export Market Intelligence | Research product-level trade, demand, destination markets, competition, entry requirements and opportunities. Supply a ranked market shortlist with rationale and open questions. | Research is dated and directional. Confirm applicable requirements with qualified sources. |
| International Buyer Discovery | Research importers, distributors, wholesalers and other relevant companies. Assess purchasing relevance and qualify buyer fit. Supply a target list with evidence and fit criteria. | Purchasing relevance can be assessed before buyer interest is established. |
| International Lead Generation | Conduct targeted B2B prospecting, personalized outreach and product introductions. Qualify interest, record inquiries and coordinate appointments. Supply outreach and pipeline reporting. | Reach, replies, appointments and orders depend on buyer response and fit. |
| Export Deal Development | Introduce parties, coordinate RFQs, quotations and samples, support negotiation, follow up on opportunities and coordinate the PO handoff. Supply an opportunity and action log. | Parties approve specifications, pricing and commitments. |
| International Sales Representation | Provide ongoing buyer communication, pipeline management, new market development, customer relationship management and commercial reporting. | Agree mandate, territory, authority, confidentiality and any exclusivity in writing. |
| Export Order & Trade Coordination | Follow up production and order execution, coordinate documents and logistics providers, communicate milestones, and support repeat-order development. Supply a milestone and readiness checklist. | Regulated work is handled by authorized providers. Parties approve contractual terms and changes. |

Record **identified prospect** when research suggests a fit, **qualified lead** when documented fit and relevant interest meet agreed criteria, **active inquiry** when the buyer requests actionable information such as a sample or quotation, and **confirmed commercial opportunity** when both sides validate a specific requirement and next step. Track accepted purchase orders separately. Confirm the criteria for each stage before publishing examples or reporting performance.

Calls to action **Submit Your Product**, **Find International Buyers**, **Request Export Development Support**, and **Discuss Your Export Opportunities** lead to the manufacturer intake with the relevant intent.

## 5. Proposed sitemap and page content

| Canonical route | Page and conversion plan |
| --- | --- |
| `/` | Proposed headline and value proposition, visible links to both divisions, selected use cases, sector links, concise process and two dedicated intake links. Preserve approved hero media. |
| `/about` | Purpose, Egyptian manufacturing focus, commercial role and values, confidentiality and representation boundaries. Include verified operator or capability information only. |
| `/services` | Compact division chooser and legacy entry point. Link to the hubs for complete scope and audience information. |
| `/international-buyer-services` | Three buyer use cases, all seven service summaries, expected outputs, buyer decision gates and four contextual CTAs. |
| `/export-development-services` | Egyptian manufacturer eligibility, six use cases, all seven summaries, lead stages, customer decisions and four contextual CTAs. |
| `/international-buyer-services/<service>` | First candidates: `product-supplier-sourcing`, `supplier-verification`, `procurement-support`, `local-representation`. Other services start as linkable hub sections. Promote to detail pages when their distinct content warrants it. |
| `/export-development-services/<service>` | First candidates: `export-readiness`, `export-market-intelligence`, `international-buyer-discovery`, `export-lead-generation`. Develop deal, representation and trade-coordination details when approved scope supports distinct pages. |
| `/industries` | Keep the five sector entries and useful product examples, review imagery, and link into appropriate division or intake. Treat sectors as service scope pending confirmation. |
| `/how-we-work` | Two anchored journeys with inputs, outputs and approval points. Keep practical commercial preparation guidance and link shared FAQs. |
| `/faq` | Group existing and new answers by buyer, manufacturer and shared. Cover eligibility, evidence/reporting, lead stages, cooperation and conflicts, regulated providers and the inquiry handoff. |
| `/contact` | General contact, inbox and WhatsApp choices, and visible division links. Preserve old buyer/partner deep links through a compatibility route. |
| `/submit-a-sourcing-request` | Explain buyer intents, eligibility, minimum inputs and handoff. Offer sales email and WhatsApp. |
| `/submit-your-product` | Explain manufacturer eligibility and useful product details, accommodate first-time exporters, and show partner email and WhatsApp handoff. |
| `/privacy`, `/terms`, `/credits` | Verify operator, role and actual data flows. Preserve attributable media credits and fix any verified mismatches. |
| `/robots.txt`, `/sitemap.xml`, public discovery routes | Maintain crawl controls, canonical inventory and aligned browser/agent representations. |

Each service detail should state audience, problem, scope, process, deliverables, limitations, relevant FAQ and one primary CTA. Use the same minimum scope and boundary information for hub sections. The proposed launch detail list is subject to content and business approval.

## 6. Customer journeys and intake

**Buyer.** Requirement submission → requirement assessment → supplier discovery → supplier qualification → commercial proposal → buyer approval → order coordination → ongoing support. Confirm the brief before research, share evidence and gaps at qualification, and record approval before order activity. Existing-supplier engagements can enter at verification, order support or representation after a scope check.

**Manufacturer.** Product submission → manufacturer qualification → export opportunity assessment → market selection → buyer discovery → commercial outreach → lead qualification → deal development → order coordination. Confirm the Egyptian manufacturing site and authority to share product material, agree markets and collateral before outreach, and secure manufacturer approval for quotations and commercial commitments.

Buyer intake should capture business contact, intent and a short brief. Product sourcing asks for specs, quantity, destination and timing where known. Verification or representation asks for supplier scope, expected checks or reporting needs. Manufacturer intake should capture business contact, Egyptian production location, eligibility, product, capability, export objective and optional target markets and readiness information. Offer “undecided” for exploratory engagements. Allow-listed intent or sector parameters may prefill a selection. Keep personal details out of navigation and WhatsApp link parameters.

For the proposed first release, make the checklist and external handoff clear beside the CTA. Actual controls can say “Email your requirements” or “Email your product details.” Attach documents in the chosen email app if appropriate. Reuse accessible field and feedback behavior and retire the site file picker for this flow. Where approved, keep sales and partner inbox routing and a WhatsApp alternative. A future submission endpoint needs approval for the data flow, provider, retention and attachment handling, with validation, request limits, abuse controls, failure recovery and verification of receipt.

## 7. Legacy service decisions

| Current service and URL | Decision and proposed migration |
| --- | --- |
| International Trading · `/services/trading` | Retire standalone positioning. Reuse negotiation and follow-up in procurement, deal development and order coordination. Use the division chooser for mixed legacy intent, subject to any direct-trading commitments. |
| Global Product Sourcing · `/services/sourcing` | Amend to Egypt-focused buyer sourcing. Redirect to Product & Supplier Sourcing. |
| Supplier Discovery · `/services/suppliers` | Consolidate discovery into buyer sourcing and expand assessment into Supplier Verification & Assessment. Redirect to verification with a link to sourcing. |
| Buyer–Supplier Matchmaking · `/services/matchmaking` | Remove as a standalone offer. Reuse introductions within sourcing, buyer discovery and deal development. Use the division chooser for mixed intent. |
| Procurement Coordination · `/services/procurement` | Amend to Procurement & Commercial Support and move ongoing production follow-up into Supplier & Order Management. Redirect to procurement. |
| Export Market Development · `/services/export` | Expand manufacturer research, discovery, outreach and deal execution into the export portfolio. Redirect to the manufacturer hub. |
| Trade & Logistics Coordination · `/services/logistics` | Retain buyer coordination and tailor manufacturer order coordination. Choose an anchored successor or the chooser based on approved legacy intent. |

Add explicitly scoped buyer order management, quality and documentation support and local representation. Introduce manufacturer readiness, intelligence, buyer discovery, lead generation, deal development, sales representation and order coordination using the applicable existing material.

## 8. Decisions for approval

1. Approve the headline, value proposition, division names, Egypt eligibility and public English brand. Confirm the verified legal operator, public contact details and treatment of the brand lockup descriptor.
2. Approve what happens to direct trading and broad commercial partnerships. Confirm priority sectors, marble placement, any media replacement and which services warrant launch detail pages.
3. Confirm buyer and manufacturer deliverables, supplier evidence thresholds, pipeline stage definitions, permitted representation scope, any exclusivity and the overlapping-mandates policy.
4. Confirm which activities STANDARDS may coordinate and any verified authorizations. Identify who may perform inspections, customs, freight and insurance work and who approves each commitment.
5. Approve first-release email/WhatsApp handoff, inbox ownership, attachments and privacy/terms treatment. If on-site delivery is desired, approve its provider, data lifecycle and verification scope separately.
6. Approve the legacy URL destinations, partner-link behavior and whether public agent identifiers should keep compatibility aliases. Confirm legal and commercial sign-off before release.
7. Confirm that project fees, monthly retainers, per-order management fees, agreed success fees and dedicated representation agreements may be accommodated as future engagement models. Keep figures and contractual language pending explicit approval.

## 9. Technical implementation and search plan

1. Inventory old copy and URLs across HTML, shared content, embedded media, navigation, styles, schema, policies, Markdown and agent tools. Approve a content and redirect matrix before route changes.
2. Model divisions, services, intent IDs and reusable FAQs in the existing shared content layer. Reuse current site components and TanStack routing, preserve SSR and existing visual identity, and keep motion, accessibility and link behavior consistent. Avoid adding dependencies for ordinary content and routing.
3. Build hubs, selective details and conversion routes. Route valid legacy `/contact?type=buyer|partner` intents to the correct experience, handle unknown parameters safely, and use permanent server redirects for approved successor routes. Keep legacy destinations out of the sitemap once redirected.
4. Give each indexable page a distinct title, description, H1, canonical and social metadata. Use the configured public origin, canonical paths without intake parameters, breadcrumbs for detail pages, and links from audience hubs to supporting services, FAQ and intake. Keep Organization and Service structured data aligned with verified business details and visible copy. Use visible, concise answers and structured FAQ markup only where appropriate. Preserve existing robots policies until approved changes.
5. Align headings, links and FAQ answers with visitor intent. Buyer pages cover sourcing from Egypt, Egyptian manufacturers, Egypt sourcing agent, supplier verification in Egypt and Egypt procurement services. Manufacturer pages cover Egyptian export development, international buyer discovery and export lead generation for Egyptian manufacturers. Review overlap between sourcing and verification, discovery and lead generation, and buyer and manufacturer order coordination.
   Proposed home title is “International Sourcing & Export Development | STANDARDS INTERNATIONAL.” Use “Sourcing from Egypt & Supplier Management” and “Export Development for Egyptian Manufacturers” as the respective hub title subjects. Keep Search Console ownership and www normalization for separate review.
6. Synchronize sitemap, Markdown, crawler and AI discovery documents, and read-only MCP/WebMCP tools. Keep machine outputs limited to approved public information and preserve stable identifiers when feasible.
7. Validate a local production build and prepare the completion report. Production deployment requires a separate approval. Hosting, DNS and production databases are outside this implementation plan.

## 10. Acceptance and testing

| Requirement | Acceptance evidence |
| --- | --- |
| Positioning and integrity | Both divisions appear on the first screen, and only Egyptian manufacturers enter the export journey. All 14 scoped services and eight CTAs are represented. Review visible, embedded and machine-readable copy against the approved claims and scope matrix. |
| Navigation and legacy routes | Check desktop and mobile menus, keyboard Escape/focus handling, direct visits, footer, service anchors, deep links, approved redirects without chains and unknown route 404s. |
| Conversion | Exercise all CTA intents and both entry routes, empty and malformed values, manufacturer eligibility, optional/undecided values and keyboard error announcements. Confirm the correct recipient, truthful handoff and no request transmission by the site in checklist mode. Use owner-approved synthetic data for any later delivery verification. |
| Responsive and accessible behavior | Test representative widths 360, 390, 768 and 1440 px, keyboard and screen-reader navigation, zoom, reduced motion, focus, contrast and no horizontal overflow. Validate media and controls on representative templates. |
| SEO and public interfaces | Inspect SSR HTML, unique titles/descriptions, one H1, canonical URLs, schema, sitemap, robots, headers, link targets and content parity for Markdown and agent outputs. Confirm established read-only tool contracts and input boundaries. |
| Engineering | Run repository tests, typecheck, lint and production build in the supported Node/Bun environment. Start the production output and smoke-test changed routes and public interfaces. Review the generated route tree and final diff. Record results and any residual gaps. |

Existing tests cover app routing, mobile navigation, contact feedback and pathways, industry focus, WhatsApp, public discovery, MCP and WebMCP. The present audit used source inspection, public HTTP and Chromium smoke checks. At 360, 768 and 1440 CSS pixels, 11 representative public pages returned 200, had one H1, showed no horizontal overflow and reported no page errors through initial load. The legacy partner query selected its intended control. Node 24.22.1 and Bun 1.4.4 are available. The primary checkout has no installed dependencies, and the older checkout is a different baseline, so local automated tests are unverified for this audit. The browser sample does not establish full accessibility or end-to-end delivery. See [test suite](src/test) and [CI workflow](.github/workflows/ci.yml).

**Approval requested.** Approve this plan or specify changes before website implementation.

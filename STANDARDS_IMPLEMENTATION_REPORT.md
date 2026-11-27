# STANDARDS INTERNATIONAL implementation report

The site now leads with International Sourcing & Export Development. The home page, navigation, About, industry pages, process and FAQs guide visitors into International Buyer Services or Export Development Services for Egyptian manufacturers.

- Both hubs present their seven services and four inquiry actions. Eight services have dedicated detail pages. The other six have expandable scope, process, deliverables, limits and FAQs on their hubs.
- The buyer and manufacturer inquiry pages support distinct intents and sector prefills. The manufacturer checklist requires confirmation of manufacturing in Egypt. It accommodates first-time exporters without a target market.
- The checklist builds a local draft that visitors can copy into email or WhatsApp. Links use the published sales and partner channels. The site does not send a message or upload a file. Inbox ownership and receipt remain unverified.
- Seven legacy service URLs and both legacy contact entry links redirect to their proposed destinations. Mixed trading and matchmaking routes go to the division chooser. Logistics goes to the buyer hub's logistics section. Existing MCP service IDs and the partner inquiry alias remain usable.
- The sitemap, metadata, structured data, public Markdown and agent discovery reflect the new page structure. The public tools remain read-only.
- The existing logo and colour direction are preserved. The former services video uses the old portfolio, so the new Services page omits it. Its file and credit remain in the project. The Building Materials sector remains visible, with the photograph withheld because its credit described a different image. Commercial claims, representation scope and applicable provider responsibilities still require business confirmation for production.

## Verification

| Check | Result |
| --- | --- |
| Frozen Bun 1.4.4 install | Passed with the existing lockfile |
| `npm test` | 40 passed across 7 suites, including inquiry validation, navigation, discovery and agent tools |
| `npm run typecheck` | Passed |
| `npm run lint` | Passed with six existing Fast Refresh warnings in shared UI components |
| `npm run build` | Passed. The Node production output served the local preview. |
| Chromium production preview | 22 pages at 360, 390, 768 and 1440 CSS pixels. Checked successful responses, a single H1, canonical URLs, horizontal overflow, runtime errors, mobile menu focus and all eight intake intents. |
| HTTP migration | Nine 301 destinations and three 404 cases matched expectations. Automated discovery tests also checked legacy Markdown redirects and canonical sitemap entries. |

Cross-browser and assistive-technology testing, real inbox receipt and live deployment verification remain open.

## Release boundary

The changes are intended for the `business-positioning` review branch. Production deployment requires separate approval. Owner review should confirm operator details, contact-channel receipt, representation terms, media permissions and the published commercial scope before release.

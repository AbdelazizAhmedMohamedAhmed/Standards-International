import { companyContact, industries } from "./site-content";
import { divisions } from "./division-content";
import { legacyServiceDestinations } from "./service-paths";
import { getWhatsAppLink } from "./whatsapp";
import {
  canonicalPageUrl,
  findPublicPage,
  publicBrandName,
  publicPages,
  publicPositioning,
  renderPageMarkdown,
} from "./public-site";

const publishedServices = divisions.flatMap((division) =>
  division.services.map((service) => ({
    ...service,
    id: `${division.id}:${service.slug}`,
    division: division.title,
    short: service.description,
    url: canonicalPageUrl(
      service.detail ? `/${division.slug}/${service.slug}` : `/${division.slug}#${service.slug}`,
    ),
  })),
);

export const publicAgentTools = [
  {
    name: "get_company_information",
    title: "Standards company information",
    description:
      "Return public business contacts, location, focus sectors and inquiry status. No private visitor data is read.",
    inputSchema: { type: "object" as const, properties: {}, additionalProperties: false },
    annotations: {
      readOnlyHint: true,
      destructiveHint: false,
      idempotentHint: true,
      openWorldHint: false,
    },
  },
  {
    name: "get_trade_services",
    title: "Standards sourcing and export development services",
    description:
      "List services for both divisions or read one service’s scope, deliverable and limitations by ID.",
    inputSchema: {
      type: "object" as const,
      properties: {
        serviceId: {
          type: "string",
          enum: [
            ...publishedServices.map((service) => service.id),
            ...Object.keys(legacyServiceDestinations),
          ],
          description: "Optional published service ID; omit to list all services.",
        },
      },
      additionalProperties: false,
    },
    annotations: {
      readOnlyHint: true,
      destructiveHint: false,
      idempotentHint: true,
      openWorldHint: false,
    },
  },
  {
    name: "get_inquiry_guidance",
    title: "Prepare a buyer or Egyptian manufacturer inquiry",
    description:
      "Explain what to prepare and which public email to contact. Does not send messages, upload files or create orders.",
    inputSchema: {
      type: "object" as const,
      properties: {
        journey: {
          type: "string",
          enum: ["buyer", "export", "partner"],
          description:
            "Buyer sourcing request or Egyptian manufacturer export inquiry. Partner is an alias for export.",
        },
      },
      required: ["journey"],
      additionalProperties: false,
    },
    annotations: {
      readOnlyHint: true,
      destructiveHint: false,
      idempotentHint: true,
      openWorldHint: false,
    },
  },
  {
    name: "read_public_page",
    title: "Read a Standards public page",
    description:
      "Read a published page as Markdown from the fixed site catalog. Arbitrary URLs, private files and visitor-entered information are not accessible.",
    inputSchema: {
      type: "object" as const,
      properties: {
        path: {
          type: "string",
          enum: publicPages.map((page) => page.path),
          description: "Canonical public page path, such as /, /services or /contact.",
        },
      },
      required: ["path"],
      additionalProperties: false,
    },
    annotations: {
      readOnlyHint: true,
      destructiveHint: false,
      idempotentHint: true,
      openWorldHint: false,
    },
  },
];

function checkedArguments(value: unknown, allowedKeys: string[]): Record<string, unknown> {
  if (typeof value !== "object" || value === null || Array.isArray(value))
    throw new Error("Arguments must be an object.");
  if (Object.keys(value).some((key) => !allowedKeys.includes(key)))
    throw new Error("Unexpected argument. Only the documented public inputs are accepted.");
  return value as Record<string, unknown>;
}

export function executePublicAgentTool(name: string, value: unknown = {}): object {
  switch (name) {
    case "get_company_information": {
      checkedArguments(value, []);
      return {
        name: publicBrandName,
        positioning: publicPositioning,
        ...companyContact,
        whatsappUrl: getWhatsAppLink(),
        industries,
        inquirySendingEnabled: false,
      };
    }
    case "get_trade_services": {
      const args = checkedArguments(value, ["serviceId"]);
      const serviceId = args["serviceId"];
      if (serviceId === undefined) return { services: publishedServices };
      const service = publishedServices.find((item) => item.id === serviceId);
      if (service) return service;
      const destination =
        typeof serviceId === "string" && Object.hasOwn(legacyServiceDestinations, serviceId)
          ? legacyServiceDestinations[serviceId]
          : undefined;
      if (!destination) throw new Error("Choose a published service ID.");
      const url = canonicalPageUrl(destination);
      const successor = publishedServices.find((item) => item.url === url);
      return successor
        ? { ...successor, id: serviceId, publishedId: successor.id }
        : {
            id: serviceId,
            url,
            status: "legacy",
            instructions: "Review the current service portfolio at this destination.",
          };
    }
    case "get_inquiry_guidance": {
      const args = checkedArguments(value, ["journey"]);
      const journey = args["journey"];
      if (journey !== "buyer" && journey !== "export" && journey !== "partner")
        throw new Error("journey must be buyer, export, or partner.");
      const buyer = journey === "buyer";
      const division = divisions.find(({ id }) => id === (buyer ? "buyer" : "export"))!;
      return {
        journey,
        url: canonicalPageUrl(division.intakePath),
        audience: buyer ? "International buyers" : "Egyptian manufacturers",
        email: buyer ? companyContact.salesEmail : companyContact.partnerEmail,
        whatsappNumber: companyContact.whatsappNumber,
        whatsappUrl: getWhatsAppLink(journey),
        fields: buyer
          ? [
              "Name",
              "Company name",
              "Business email",
              "Company country",
              "Product category",
              "Product requirements or supplier scope",
              "Checks, reporting or support needed",
              "Quantity",
              "Destination",
              "Timeline",
            ]
          : [
              "Name",
              "Company name",
              "Business email",
              "Production site city or governorate in Egypt",
              "Product categories",
              "Product and manufacturing capabilities",
              "Export experience",
              "Target markets",
            ],
        sendingEnabled: false,
        instructions:
          "Use the email address or WhatsApp link returned for this inquiry in your own application. Attach specifications or company profiles there. This tool does not send or upload anything.",
      };
    }
    case "read_public_page": {
      const args = checkedArguments(value, ["path"]);
      if (typeof args["path"] !== "string") throw new Error("A published page path is required.");
      const page = findPublicPage(args["path"]);
      if (!page) throw new Error("Only paths in the public site catalog can be read.");
      return {
        url: canonicalPageUrl(page.path),
        mimeType: "text/markdown",
        markdown: renderPageMarkdown(page),
      };
    }
    default:
      throw new Error("Unknown public tool.");
  }
}

import { McpServer } from "@modelcontextprotocol/server";
import * as z from "zod";
import { locales } from "@/i18n/config";
import { companyInfo, contactDetails, pageMarkdown, projectsList, servicesList } from "./content";
import { LEGAL_NAME } from "./company";
import { MCP_SERVER_NAME, MCP_SERVER_VERSION, PAGES, SITE_URL } from "./site";

/**
 * Public, read-only MCP server describing Vhonani Tech: the same content as the website,
 * as tools an agent can call. Served at /api/mcp (app/api/mcp/route.ts). It never writes
 * anything and needs no authentication.
 */

const lang = z.enum(locales).default("en").describe("Language of the answer: en (English) or pt (Portuguese).");

const READ_ONLY = { readOnlyHint: true, destructiveHint: false, idempotentHint: true, openWorldHint: false } as const;

/** Tool result as both readable text and structured data. */
const result = <T extends Record<string, unknown>>(data: T) => ({
  content: [{ type: "text" as const, text: JSON.stringify(data, null, 2) }],
  structuredContent: data,
});

export function createVhonaniMcpServer() {
  const server = new McpServer(
    { name: MCP_SERVER_NAME, title: LEGAL_NAME, version: MCP_SERVER_VERSION, websiteUrl: SITE_URL },
    {
      instructions: `Read-only information about ${LEGAL_NAME}, a technology company in Mozambique (${SITE_URL}). Use these tools to learn what the company does, its services and projects, and how to contact it. Every tool takes an optional lang (en or pt).`,
    },
  );

  server.registerTool(
    "get_company_info",
    {
      title: "Company information",
      description: `Who ${LEGAL_NAME} is: description, location, languages, founders and website.`,
      inputSchema: z.object({ lang }),
      annotations: READ_ONLY,
    },
    async ({ lang }) => result(companyInfo(lang)),
  );

  server.registerTool(
    "list_services",
    {
      title: "Services",
      description: `The services ${LEGAL_NAME} offers (software, automation, integration, SaaS, AI, web, mobile, cloud, IT consulting), each with a description and a link.`,
      inputSchema: z.object({ lang }),
      annotations: READ_ONLY,
    },
    async ({ lang }) => result({ services: servicesList(lang) }),
  );

  server.registerTool(
    "list_projects",
    {
      title: "Projects",
      description: `Products ${LEGAL_NAME} has designed and built, with the problem each one solves.`,
      inputSchema: z.object({ lang }),
      annotations: READ_ONLY,
    },
    async ({ lang }) => result({ projects: projectsList(lang) }),
  );

  server.registerTool(
    "get_contact_details",
    {
      title: "Contact details",
      description: `How to reach ${LEGAL_NAME}: email, phone, location, social profiles and a link to book a call.`,
      inputSchema: z.object({ lang }),
      annotations: READ_ONLY,
    },
    async ({ lang }) => result(contactDetails(lang)),
  );

  server.registerTool(
    "get_page",
    {
      title: "Page content",
      description: "The full text of a page of the website, as Markdown.",
      inputSchema: z.object({
        page: z.enum(PAGES).default("/").describe("Page path: / (home), /services or /contact."),
        lang,
      }),
      annotations: READ_ONLY,
    },
    async ({ page, lang }) => ({ content: [{ type: "text" as const, text: pageMarkdown(lang, page) }] }),
  );

  return server;
}

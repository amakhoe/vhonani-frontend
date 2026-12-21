"use client";

import { useRouter } from "next/navigation";
import { useEffect } from "react";
import { localize, type Locale } from "@/i18n/config";
import type { AgentData } from "@/lib/content";

/**
 * WebMCP: tools that AI agents running in the visitor's browser can call on this page.
 * Registered on load through the current API (`window.toolManager.registerTool`) or, in
 * browsers that ship the earlier draft, `navigator.modelContext.registerTool`. Renders nothing.
 */

type Input = Record<string, unknown>;

type SiteTool = {
  name: string;
  title: string;
  description: string;
  inputSchema: object;
  readOnly: boolean;
  execute: (input: Input) => Promise<unknown>;
};

type ToolRegistry = { registerTool: (tool: object, options?: { signal?: AbortSignal }) => unknown; unregisterTool?: (name: string) => void };

const NO_INPUT = { type: "object", properties: {}, additionalProperties: false };
const ANY_OUTPUT = { type: "object" };
const PAGES = { "/": "home", "/services": "services", "/contact": "contact" } as const;
const SECTIONS = ["about", "services", "process", "projects", "contact"] as const;

function siteTools(data: AgentData, lang: Locale, go: (href: string) => void): SiteTool[] {
  const read = (name: string, title: string, description: string, answer: () => unknown): SiteTool => ({
    name,
    title,
    description,
    inputSchema: NO_INPUT,
    readOnly: true,
    execute: async () => answer(),
  });

  return [
    read("get_company_info", "Company information", "Who Vhonani Tech is: description, location, languages, founders and website.", () => data.company),
    read("list_services", "Services", "The services Vhonani Tech offers, each with a description and a link.", () => ({ services: data.services })),
    read("list_projects", "Projects", "Products Vhonani Tech has designed and built, with the problem each one solves.", () => ({ projects: data.projects })),
    read("get_contact_details", "Contact details", "How to reach Vhonani Tech: email, phone, location, social profiles and a link to book a call.", () => data.contact),
    {
      name: "open_page",
      title: "Open a page",
      description: "Show the visitor a page of this site, optionally scrolled to a section of the home page.",
      inputSchema: {
        type: "object",
        properties: {
          page: { type: "string", enum: Object.keys(PAGES), description: "/ (home), /services or /contact" },
          section: { type: "string", enum: SECTIONS, description: "Home page section to scroll to (only with page /)" },
        },
        additionalProperties: false,
      },
      readOnly: false,
      execute: async ({ page = "/", section }) => {
        const path = typeof page === "string" && page in PAGES ? page : "/";
        const hash = path === "/" && typeof section === "string" && (SECTIONS as readonly string[]).includes(section) ? `#${section}` : "";
        const href = localize(lang, path) + hash;
        go(href);
        return { opened: href };
      },
    },
  ];
}

function register(tools: SiteTool[], signal: AbortSignal) {
  const toolManager = (window as unknown as { toolManager?: ToolRegistry }).toolManager;
  const modelContext = (navigator as unknown as { modelContext?: ToolRegistry }).modelContext;

  for (const tool of tools) {
    const annotations = { readOnlyHint: tool.readOnly };
    try {
      if (toolManager?.registerTool) {
        // Current spec: description and schemas under naturalLanguageProperties; removed when `signal` aborts.
        const registered = toolManager.registerTool(
          {
            name: tool.name,
            execute: (input?: Input) => tool.execute(input ?? {}),
            naturalLanguageProperties: { title: tool.title, description: tool.description, inputSchema: tool.inputSchema, outputSchema: ANY_OUTPUT, annotations },
          },
          { signal },
        );
        Promise.resolve(registered).catch(() => {});
      } else if (modelContext?.registerTool) {
        // Earlier draft: flat tool object, results in the MCP CallToolResult shape.
        const registered = modelContext.registerTool(
          {
            name: tool.name,
            title: tool.title,
            description: tool.description,
            inputSchema: tool.inputSchema,
            annotations,
            execute: async (input?: Input) => {
              const result = await tool.execute(input ?? {});
              return { content: [{ type: "text", text: JSON.stringify(result) }], structuredContent: result };
            },
          },
          { signal },
        );
        Promise.resolve(registered).catch(() => {});
        signal.addEventListener("abort", () => {
          try {
            (registered as { unregister?: () => void } | undefined)?.unregister?.();
            modelContext.unregisterTool?.(tool.name);
          } catch {
            // already gone
          }
        });
      }
    } catch {
      // A browser that rejects one tool shouldn't stop the others or the page.
    }
  }
}

export default function WebMcpTools({ data, lang }: { data: AgentData; lang: Locale }) {
  const router = useRouter();

  useEffect(() => {
    const controller = new AbortController();
    register(siteTools(data, lang, (href) => router.push(href)), controller.signal);
    return () => controller.abort();
  }, [data, lang, router]);

  return null;
}

import { createHash } from "node:crypto";
import { LEGAL_NAME } from "./company";
import { absoluteUrl, MCP_ENDPOINT, MCP_SERVER_NAME, MCP_SERVER_VERSION, SITE_URL } from "./site";

/**
 * MCP Server Card (SEP-2127, formerly SEP-1649): what an agent needs to find and connect to the
 * MCP server before opening a connection. Served at /.well-known/mcp/server-card.json and at
 * /api/mcp/server-card, the location the current spec recommends, and listed in /.well-known/ai-catalog.json.
 */
export const SERVER_CARD = {
  $schema: "https://static.modelcontextprotocol.io/schemas/v1/server-card.schema.json",
  name: MCP_SERVER_NAME,
  version: MCP_SERVER_VERSION,
  title: LEGAL_NAME,
  description: "Read-only facts about Vhonani Tech: company, services, projects, contact and pages.",
  websiteUrl: SITE_URL,
  remotes: [
    {
      type: "streamable-http",
      url: MCP_ENDPOINT,
      supportedProtocolVersions: ["2026-07-28", "2025-11-25", "2025-06-18", "2025-03-26"],
    },
  ],
  // Not part of the current card schema (capabilities are negotiated on connect), but earlier drafts
  // and some discovery tools read it. Keep it in step with lib/mcp-server.ts.
  capabilities: { tools: { listChanged: true } },
};

export const AI_CATALOG = {
  specVersion: "1.0",
  entries: [
    {
      identifier: "urn:air:vhonanitech.com:mcp:site",
      type: "application/mcp-server-card+json",
      url: absoluteUrl("/api/mcp/server-card"),
    },
  ],
};

/** A public JSON document with the CORS, caching and ETag headers the Server Card spec asks for. */
export function publicJson(request: Request, data: unknown, contentType: string) {
  const body = JSON.stringify(data, null, 2);
  const etag = `"${createHash("sha256").update(body).digest("base64url").slice(0, 27)}"`;
  const headers = {
    "Content-Type": `${contentType}; charset=utf-8`,
    "Cache-Control": "public, max-age=3600",
    ETag: etag,
    "Access-Control-Allow-Origin": "*",
    "Access-Control-Allow-Methods": "GET",
    "Access-Control-Allow-Headers": "Content-Type, If-None-Match",
    "Access-Control-Expose-Headers": "ETag",
  };
  if (request.headers.get("if-none-match") === etag) return new Response(null, { status: 304, headers });
  return new Response(body, { headers });
}

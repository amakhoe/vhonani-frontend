import { createMcpHandler } from "@modelcontextprotocol/server";
import { createVhonaniMcpServer } from "@/lib/mcp-server";

// Streamable HTTP endpoint of the read-only MCP server. Speaks the stateless 2026-07-28 protocol
// and, for older clients, the 2025 revisions (each request answered by a fresh server instance).
const handler = createMcpHandler(() => createVhonaniMcpServer());

// Public, read-only and cookie-free, so any origin may call it (browser-based MCP clients included).
const CORS = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Methods": "GET, POST, DELETE, OPTIONS",
  "Access-Control-Allow-Headers":
    "Content-Type, Accept, Mcp-Protocol-Version, Mcp-Session-Id, Mcp-Method, Mcp-Name, Last-Event-ID",
  "Access-Control-Expose-Headers": "Mcp-Session-Id, Mcp-Protocol-Version",
};

async function serve(request: Request) {
  const response = await handler.fetch(request);
  for (const [key, value] of Object.entries(CORS)) response.headers.set(key, value);
  return response;
}

export { serve as GET, serve as POST, serve as DELETE };

export function OPTIONS() {
  return new Response(null, { status: 204, headers: CORS });
}

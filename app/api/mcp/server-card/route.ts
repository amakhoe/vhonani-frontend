import { publicJson, SERVER_CARD } from "@/lib/server-card";

export function GET(request: Request) {
  return publicJson(request, SERVER_CARD, "application/mcp-server-card+json");
}

import { AI_CATALOG, publicJson } from "@/lib/server-card";

export function GET(request: Request) {
  return publicJson(request, AI_CATALOG, "application/ai-catalog+json");
}

import { publicJson, SERVER_CARD } from "@/lib/server-card";

// Plain application/json here: this is the address generic discovery tools probe.
export function GET(request: Request) {
  return publicJson(request, SERVER_CARD, "application/json");
}

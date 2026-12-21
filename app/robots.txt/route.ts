import { absoluteUrl } from "@/lib/site";

// Written by hand rather than with robots.ts, which can't output the Content-Signal line.
// Content signals (https://contentsignals.org): search = search indexes and results;
// ai-input = using pages to answer a question in real time (RAG, agents); ai-train = training models.
const ROBOTS = `# Vhonani Tech, Lda
# Content signals: yes = allowed, no = not allowed (https://contentsignals.org)
#   search:   building a search index and showing search results
#   ai-input: feeding pages to AI models to answer questions in real time
#   ai-train: training or fine-tuning AI models

User-agent: *
Content-Signal: search=yes, ai-input=yes, ai-train=no
Allow: /

Sitemap: ${absoluteUrl("/sitemap.xml")}
`;

export function GET() {
  return new Response(ROBOTS, { headers: { "Content-Type": "text/plain; charset=utf-8" } });
}

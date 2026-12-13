import { BASE_PATH, SITE_ORIGIN } from "@/config/site";

export const dynamic = "force-static";

/**
 * AI search and assistant crawlers, allowed explicitly so the site can be cited
 * in ChatGPT, Perplexity, Claude, Gemini and Copilot answers. Training crawlers
 * (GPTBot, ClaudeBot, Google-Extended, CCBot…) fall under "*": add a
 * "User-agent: <bot>\nDisallow: /" group here to opt out of model training.
 */
const AI_SEARCH_BOTS = [
  "OAI-SearchBot",
  "ChatGPT-User",
  "PerplexityBot",
  "Perplexity-User",
  "Claude-SearchBot",
  "Claude-User",
  "Googlebot",
  "Bingbot",
  "Applebot",
  "DuckAssistBot",
];

export function GET() {
  const base = `${SITE_ORIGIN}${BASE_PATH}`;
  const body = [
    "User-agent: *",
    "Allow: /",
    "",
    ...AI_SEARCH_BOTS.map((bot) => `User-agent: ${bot}`),
    "Allow: /",
    "",
    `# Site guide for AI assistants (llmstxt.org): ${base}/llms.txt`,
    `# Full version: ${base}/llms-full.txt`,
    "",
    `Sitemap: ${base}/sitemap.xml`,
    "",
  ].join("\n");
  return new Response(body, { headers: { "Content-Type": "text/plain; charset=utf-8" } });
}

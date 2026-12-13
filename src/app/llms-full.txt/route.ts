import { buildLlmsTxt } from "@/llms/build";

export const dynamic = "force-static";

export function GET() {
  return new Response(buildLlmsTxt(true), { headers: { "Content-Type": "text/plain; charset=utf-8" } });
}

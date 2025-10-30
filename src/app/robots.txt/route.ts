import type { NextRequest } from "next/server";

export const runtime = "edge";

export function GET(_req: NextRequest) {
  const body = `User-agent: *
Allow: /
Sitemap: https://example.com/sitemap.xml
`;
  return new Response(body, { headers: { "Content-Type": "text/plain" } });
}

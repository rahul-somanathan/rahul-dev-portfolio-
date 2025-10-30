import { getProjects } from "@/lib/projects";

export const runtime = "edge";

export async function GET() {
  const base = "https://example.com"; // replace on deploy
  const urls = [
    "/", "/work", "/about", "/contact", "/uses", "/colophon",
    ...getProjects().map(p => `/work/${p.slug}`),
  ];

  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls.map(u => `<url><loc>${base}${u}</loc></url>`).join("\n")}
</urlset>`;

  return new Response(xml, { headers: { "Content-Type": "application/xml" } });
}

import { getProjects } from "@/lib/projects";
import { site } from "@/lib/site";

export const runtime = "edge";

export async function GET() {
  const urls = [
    "/", "/work", "/about", "/contact", "/uses", "/colophon",
    ...getProjects().map(p => `/work/${p.slug}`),
  ];

  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls.map(u => `<url><loc>${site.url}${u}</loc></url>`).join("\n")}
</urlset>`;

  return new Response(xml, { headers: { "Content-Type": "application/xml" } });
}

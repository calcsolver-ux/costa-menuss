import { SITE } from "@/data/site";
import { fetchPosts } from "@/lib/cms";

export const dynamic = "force-static";

// Generated at build time from the CMS. Publish a post, rebuild, re-upload —
// the new post appears here automatically.
export async function GET() {
  const posts = await fetchPosts();
  const entries = [
    { loc: `${SITE.baseUrl}/blog/`, lastmod: "2026-12-16" },
    ...posts.map((p) => ({
      loc: `${SITE.baseUrl}/blog/${p.slug}/`,
      lastmod: (p.modified || p.date || "2026-12-16").slice(0, 10),
    })),
  ];
  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${entries.map((e) => `  <url><loc>${e.loc}</loc><lastmod>${e.lastmod}</lastmod></url>`).join("\n")}
</urlset>`;
  return new Response(xml, { headers: { "Content-Type": "application/xml" } });
}

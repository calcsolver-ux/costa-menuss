import { SITE } from "@/data/site";

// Blog posts come from a WordPress CMS on a subdomain (placeholder until the
// domain is bought). Fetched at BUILD time (static export): publish a post,
// rebuild, re-upload. Any failure returns an empty list so the build and the
// blog empty-state always work.
export type BlogPost = {
  slug: string;
  title: string;
  excerpt: string;
  contentHtml: string;
  date: string;
  modified: string;
  featuredImage: string | null;
};

const CMS_BASE = process.env.CMS_BASE_URL || SITE.cmsBaseUrl;

function stripTags(html: string): string {
  return html.replace(/<[^>]*>/g, "").replace(/\s+/g, " ").trim();
}

function sanitize(html: string): string {
  return html
    .replace(/<script[\s\S]*?<\/script>/gi, "")
    .replace(/<iframe[\s\S]*?<\/iframe>/gi, "")
    .replace(/\son\w+="[^"]*"/gi, "");
}

export async function fetchPosts(): Promise<BlogPost[]> {
  try {
    const res = await fetch(
      `${CMS_BASE}/wp-json/wp/v2/posts?per_page=100&_embed=1`,
      { signal: AbortSignal.timeout(8000) },
    );
    if (!res.ok) return [];
    const data = (await res.json()) as Record<string, unknown>[];
    if (!Array.isArray(data)) return [];
    return data.map((p) => {
      const embedded = p._embedded as Record<string, unknown> | undefined;
      const media = embedded?.["wp:featuredmedia"] as Record<string, unknown>[] | undefined;
      return {
        slug: String(p.slug ?? ""),
        title: stripTags(String((p.title as Record<string, unknown>)?.rendered ?? "")),
        excerpt: stripTags(String((p.excerpt as Record<string, unknown>)?.rendered ?? "")),
        contentHtml: sanitize(String((p.content as Record<string, unknown>)?.rendered ?? "")),
        date: String(p.date ?? ""),
        modified: String(p.modified ?? p.date ?? ""),
        featuredImage: media?.[0]?.source_url ? String(media[0].source_url) : null,
      };
    }).filter((p) => p.slug);
  } catch {
    return [];
  }
}

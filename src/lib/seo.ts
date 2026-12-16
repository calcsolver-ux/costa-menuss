import type { Metadata } from "next";
import { SITE } from "@/data/site";

export function pageMeta(opts: {
  title: string;
  description: string;
  path: string;
}): Metadata {
  const url = `${SITE.baseUrl}${opts.path}`;
  return {
    title: opts.title,
    description: opts.description,
    alternates: { canonical: url },
    openGraph: {
      type: "website",
      siteName: SITE.brand,
      title: opts.title,
      description: opts.description,
      url,
      images: [{ url: `${SITE.baseUrl}/images/og-default.webp`, width: 1200, height: 630, alt: "Costa menus UK — croissant and toastie with menu prices" }],
    },
    twitter: { card: "summary_large_image", title: opts.title, description: opts.description },
  };
}

export const faqSchema = (faqs: { q: string; a: string }[]) => ({
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: faqs.map((f) => ({
    "@type": "Question",
    name: f.q,
    acceptedAnswer: { "@type": "Answer", text: f.a },
  })),
});

export const breadcrumbSchema = (crumbs: { name: string; path: string }[]) => ({
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: crumbs.map((c, i) => ({
    "@type": "ListItem",
    position: i + 1,
    name: c.name,
    item: `${SITE.baseUrl}${c.path}`,
  })),
});

export const itemListSchema = (name: string, items: { name: string; path: string }[]) => ({
  "@context": "https://schema.org",
  "@type": "ItemList",
  name,
  itemListElement: items.map((it, i) => ({
    "@type": "ListItem",
    position: i + 1,
    name: it.name,
    url: `${SITE.baseUrl}${it.path}`,
  })),
});

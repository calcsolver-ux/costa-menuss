import { notFound } from "next/navigation";
import { CATEGORIES, categoryAlt, categoryBySlug, itemsByCategory } from "@/data/menu";
import { Breadcrumbs, ItemCard, JsonLd } from "@/components/ui";
import { pageMeta, breadcrumbSchema, itemListSchema } from "@/lib/seo";

export const dynamicParams = false;
export function generateStaticParams() {
  return CATEGORIES.map((c) => ({ category: c.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ category: string }> }) {
  const { category } = await params;
  const cat = categoryBySlug(category);
  if (!cat) return {};
  return pageMeta({
    title: `Costa ${cat.name} Menu UK 2026 | Prices & Calories`,
    description: `${cat.intro} Prices checked December 2026, labelled in store vs delivery.`,
    path: `/menu/${cat.slug}/`,
  });
}

export default async function CategoryPage({ params }: { params: Promise<{ category: string }> }) {
  const { category } = await params;
  const cat = categoryBySlug(category);
  if (!cat) notFound();
  const items = itemsByCategory(cat.slug);
  return (
    <div className="mx-auto max-w-6xl px-4 py-8">
      <JsonLd data={breadcrumbSchema([
        { name: "Home", path: "/" },
        { name: "Menu", path: "/costa-drinks-menu/" },
        { name: cat.name, path: `/menu/${cat.slug}/` },
      ])} />
      <JsonLd data={itemListSchema(`Costa ${cat.name}`, items.map((i) => ({ name: i.name, path: `/menu/${cat.slug}/${i.slug}/` })))} />
      <Breadcrumbs crumbs={[{ name: "Home", href: "/" }, { name: cat.name, href: `/menu/${cat.slug}/` }]} />
      <h1 className="mt-3 font-serif text-3xl font-bold text-brand-dark sm:text-4xl">
        Costa {cat.name} Menu
      </h1>
      <p className="mt-3 max-w-3xl text-lg leading-8">{cat.intro}</p>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src={cat.image} alt={categoryAlt(cat)} width={1200} height={630} className="mt-6 aspect-[21/9] w-full rounded-3xl object-cover" />
      <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {items.map((item) => (
          <ItemCard key={item.slug} item={item} altContext={cat.slug} />
        ))}
      </div>
      <p className="mt-8 text-sm text-muted">
        Prices are examples checked 15 December 2026 and vary by store and
        channel. In-store prices are typical high-street prices; delivery
        prices come from app listings before fees.
      </p>
    </div>
  );
}

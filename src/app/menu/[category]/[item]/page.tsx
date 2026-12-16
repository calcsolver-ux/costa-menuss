import Link from "next/link";
import { notFound } from "next/navigation";
import { ITEMS, categoryBySlug, itemAlt, itemBySlug, itemImage, itemsByCategory } from "@/data/menu";
import { Breadcrumbs, ItemCard, JsonLd } from "@/components/ui";
import { pageMeta, breadcrumbSchema } from "@/lib/seo";

export const dynamicParams = false;
export function generateStaticParams() {
  return ITEMS.map((i) => ({ category: i.category, item: i.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ category: string; item: string }> }) {
  const { category, item } = await params;
  const it = itemBySlug(category, item);
  if (!it) return {};
  const price = it.inStore ?? it.delivery;
  return pageMeta({
    title: `Costa ${it.name} Price UK 2026${price ? ` | ${price}` : ""}`,
    description: `Costa ${it.name} price in the UK, checked December 2026${price ? `: ${price}` : ""}. ${it.calories ? `Calories: ${it.calories}. ` : ""}In-store vs delivery prices explained.`,
    path: `/menu/${it.category}/${it.slug}/`,
  });
}

export default async function ItemPage({ params }: { params: Promise<{ category: string; item: string }> }) {
  const { category, item } = await params;
  const it = itemBySlug(category, item);
  const cat = categoryBySlug(category);
  if (!it || !cat) notFound();
  const related = itemsByCategory(cat.slug).filter((i) => i.slug !== it.slug).slice(0, 3);
  return (
    <div className="mx-auto max-w-4xl px-4 py-8">
      <JsonLd data={breadcrumbSchema([
        { name: "Home", path: "/" },
        { name: cat.name, path: `/menu/${cat.slug}/` },
        { name: it.name, path: `/menu/${cat.slug}/${it.slug}/` },
      ])} />
      <Breadcrumbs crumbs={[
        { name: "Home", href: "/" },
        { name: cat.name, href: `/menu/${cat.slug}/` },
        { name: it.name, href: `/menu/${cat.slug}/${it.slug}/` },
      ]} />
      <h1 className="mt-3 font-serif text-3xl font-bold text-brand-dark sm:text-4xl">
        Costa {it.name} Price in the UK
      </h1>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src={itemImage(it.slug)} alt={itemAlt(it, "item-page")} width={1200} height={900} className="mt-6 aspect-[4/3] w-full rounded-3xl object-cover" />
      <p className="mt-6 text-lg leading-8">{it.blurb}</p>
      <div className="prose-guide">
        <h2>{it.name} price and calories</h2>
        <table>
          <thead>
            <tr><th>Where you buy</th><th>Price (checked 15 Dec 2026)</th></tr>
          </thead>
          <tbody>
            <tr><td>In store (typical)</td><td>{it.inStore ?? "Check your store board"}</td></tr>
            <tr><td>Delivery apps</td><td>{it.delivery ?? "Check the app listing"}</td></tr>
            <tr><td>Calories</td><td>{it.calories ?? "See the official nutrition guide"}</td></tr>
          </tbody>
        </table>
        <p>
          Costa does not publish one national price list, so the same item
          costs different amounts in different stores. Delivery apps usually
          add a markup before fees. See our{" "}
          <Link href="/">Costa menu with prices in the UK</Link> for how the three
          channels compare, and the{" "}
          <Link href="/costa-calories/">Costa calories page</Link> for how
          size and milk choice change the numbers.
        </p>
        <p>
          More in this section:{" "}
          <Link href={`/menu/${cat.slug}/`}>Costa {cat.name} menu</Link>.
        </p>
      </div>
      {related.length > 0 && (
        <section className="mt-10">
          <h2 className="font-serif text-2xl font-bold text-brand-dark">You may also like</h2>
          <div className="mt-4 grid gap-5 sm:grid-cols-3">
            {related.map((r) => (
              <ItemCard key={r.slug} item={r} altContext="related" />
            ))}
          </div>
        </section>
      )}
    </div>
  );
}

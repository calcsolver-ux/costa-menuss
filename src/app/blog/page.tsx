import Link from "next/link";
import { fetchPosts } from "@/lib/cms";
import { Breadcrumbs } from "@/components/ui";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta({
  title: "Costa Menu Blog | Prices, Deals & Updates",
  description: "Costa menu news, price changes, seasonal launches and money-saving guides, checked and dated.",
  path: "/blog/",
});

export default async function BlogIndex() {
  const posts = await fetchPosts();
  return (
    <div className="mx-auto max-w-4xl px-4 py-8">
      <Breadcrumbs crumbs={[{ name: "Home", href: "/" }, { name: "Blog", href: "/blog/" }]} />
      <h1 className="mt-3 font-serif text-3xl font-bold text-brand-dark sm:text-4xl">Costa Menu Blog</h1>
      <p className="mt-3 text-lg leading-8">
        Price changes, seasonal launches and honest guides to paying less at Costa.
      </p>
      {posts.length === 0 ? (
        <p className="mt-8 rounded-2xl border border-border bg-white p-6">
          Our first posts are on the way. Meanwhile, start with the{" "}
          <Link href="/" className="font-semibold text-accent-dark underline">Costa menu with prices in the UK</Link>.
        </p>
      ) : (
        <div className="mt-8 space-y-5">
          {posts.map((p) => (
            <article key={p.slug} className="rounded-2xl border border-border bg-white p-5">
              <h2 className="font-serif text-xl font-bold text-brand-dark">
                <Link href={`/blog/${p.slug}/`} className="hover:text-accent-dark">{p.title}</Link>
              </h2>
              <p className="mt-1 text-sm text-muted">{p.date.slice(0, 10)}</p>
              <p className="mt-2 leading-7">{p.excerpt}</p>
            </article>
          ))}
        </div>
      )}
    </div>
  );
}

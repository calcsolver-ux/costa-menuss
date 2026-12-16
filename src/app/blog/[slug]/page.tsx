import { fetchPosts } from "@/lib/cms";
import { Breadcrumbs } from "@/components/ui";
import { pageMeta } from "@/lib/seo";

export const dynamicParams = false;

export async function generateStaticParams() {
  const posts = await fetchPosts();
  // Static export needs at least one route; placeholder disappears once the
  // CMS returns real posts at build time.
  if (posts.length === 0) return [{ slug: "coming-soon" }];
  return posts.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const posts = await fetchPosts();
  const post = posts.find((p) => p.slug === slug);
  if (!post) return { title: "Blog | Costa Menu Guide", robots: { index: false } };
  return pageMeta({ title: post.title, description: post.excerpt.slice(0, 155), path: `/blog/${post.slug}/` });
}

export default async function BlogPost({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const posts = await fetchPosts();
  const post = posts.find((p) => p.slug === slug);
  if (!post) {
    return (
      <div className="mx-auto max-w-4xl px-4 py-8">
        <h1 className="font-serif text-3xl font-bold text-brand-dark">Coming soon</h1>
        <p className="mt-3 leading-8">Our first blog posts are on the way.</p>
      </div>
    );
  }
  return (
    <div className="mx-auto max-w-4xl px-4 py-8">
      <Breadcrumbs crumbs={[{ name: "Home", href: "/" }, { name: "Blog", href: "/blog/" }, { name: post.title, href: `/blog/${post.slug}/` }]} />
      <h1 className="mt-3 font-serif text-3xl font-bold text-brand-dark sm:text-4xl">{post.title}</h1>
      <p className="mt-2 text-sm text-muted">{post.date.slice(0, 10)}</p>
      {post.featuredImage && (
        // eslint-disable-next-line @next/next/no-img-element
        <img src={post.featuredImage} alt={`Costa menu — ${post.title}`} width={1200} height={675} className="mt-6 aspect-video w-full rounded-3xl object-cover" />
      )}
      <div className="prose-guide" dangerouslySetInnerHTML={{ __html: post.contentHtml }} />
    </div>
  );
}

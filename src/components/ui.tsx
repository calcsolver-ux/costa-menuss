import Link from "next/link";
import { SITE, NAV } from "@/data/site";
import { CATEGORIES, itemImage, type Item } from "@/data/menu";

export function JsonLd({ data }: { data: object }) {
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }}
    />
  );
}

export function Logo() {
  return (
    <span className="flex items-center gap-2">
      <span className="flex h-10 w-10 items-center justify-center rounded-full bg-brand font-serif text-xl font-bold text-white">
        C
      </span>
      <span className="font-serif text-xl font-bold text-brand-dark">
        Costa Menu <span className="text-accent-dark">Guide</span>
      </span>
    </span>
  );
}

export function Header() {
  return (
    <header className="sticky top-0 z-40 border-b border-border bg-paper/95 backdrop-blur">
      <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-3 px-4 py-3">
        <Link href="/" aria-label="Costa Menu Guide home">
          <Logo />
        </Link>
        <nav className="flex flex-wrap gap-x-4 gap-y-1 text-sm font-semibold text-brand-dark">
          {NAV.map((n) => (
            <Link key={n.href} href={n.href} className="hover:text-accent-dark">
              {n.label}
            </Link>
          ))}
        </nav>
      </div>
    </header>
  );
}

export function Footer() {
  return (
    <footer className="mt-16 bg-brand-dark text-brand-soft">
      <div className="mx-auto grid max-w-6xl gap-8 px-4 py-10 sm:grid-cols-2 lg:grid-cols-4">
        <div>
          <p className="font-serif text-lg font-bold text-white">Costa Menu Guide</p>
          <p className="mt-2 text-sm leading-6">
            Costa menu prices in the UK, labelled by where you buy: in store,
            on delivery apps, or from a Costa Express machine.
          </p>
        </div>
        <div>
          <p className="font-bold text-white">Menu</p>
          <ul className="mt-2 space-y-1 text-sm">
            {CATEGORIES.map((c) => (
              <li key={c.slug}>
                <Link href={`/menu/${c.slug}/`} className="hover:text-white">
                  Costa {c.name}
                </Link>
              </li>
            ))}
          </ul>
        </div>
        <div>
          <p className="font-bold text-white">Guides</p>
          <ul className="mt-2 space-y-1 text-sm">
            <li><Link href="/costa-drinks-menu/" className="hover:text-white">Costa Drinks Menu</Link></li>
            <li><Link href="/costa-breakfast-menu/" className="hover:text-white">Costa Breakfast Menu</Link></li>
            <li><Link href="/costa-christmas-menu/" className="hover:text-white">Costa Christmas Menu</Link></li>
            <li><Link href="/costa-calories/" className="hover:text-white">Costa Calories</Link></li>
            <li><Link href="/costa-club/" className="hover:text-white">Costa Club &amp; Beans</Link></li>
            <li><Link href="/costa-deals/" className="hover:text-white">Costa Deals</Link></li>
            <li><Link href="/blog/" className="hover:text-white">Blog</Link></li>
          </ul>
        </div>
        <div>
          <p className="font-bold text-white">About</p>
          <ul className="mt-2 space-y-1 text-sm">
            <li><Link href="/about-us/" className="hover:text-white">About Us</Link></li>
            <li><Link href="/contact-us/" className="hover:text-white">Contact Us</Link></li>
            <li><Link href="/privacy-policy/" className="hover:text-white">Privacy Policy</Link></li>
            <li><Link href="/disclaimer/" className="hover:text-white">Disclaimer</Link></li>
            <li><Link href="/terms/" className="hover:text-white">Terms</Link></li>
            <li><Link href="/faq/" className="hover:text-white">FAQs</Link></li>
          </ul>
        </div>
      </div>
      <div className="border-t border-white/15">
        <p className="mx-auto max-w-6xl px-4 py-4 text-xs leading-5">
          {SITE.disclaimer}
        </p>
      </div>
    </footer>
  );
}

export function DisclaimerBanner() {
  return (
    <div className="border-t border-border bg-surface">
      <p className="mx-auto max-w-6xl px-4 py-3 text-xs leading-5 text-muted">
        {SITE.disclaimer}
      </p>
    </div>
  );
}

export function Breadcrumbs({ crumbs }: { crumbs: { name: string; href: string }[] }) {
  return (
    <nav aria-label="Breadcrumb" className="text-sm text-muted">
      {crumbs.map((c, i) => (
        <span key={c.href}>
          {i > 0 && <span className="mx-1">/</span>}
          {i === crumbs.length - 1 ? (
            <span className="font-semibold text-brand-dark">{c.name}</span>
          ) : (
            <Link href={c.href} className="hover:text-accent-dark">{c.name}</Link>
          )}
        </span>
      ))}
    </nav>
  );
}

export function ItemCard({ item }: { item: Item }) {
  const href = `/menu/${item.category}/${item.slug}/`;
  return (
    <article className="overflow-hidden rounded-2xl border border-border bg-white shadow-sm transition hover:shadow-md">
      <Link href={href}>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={itemImage(item.slug)}
          alt={`Costa menu — ${item.name}`}
          width={640}
          height={480}
          loading="lazy"
          className="aspect-[4/3] w-full object-cover"
        />
      </Link>
      <div className="p-4">
        <h3 className="font-bold text-brand-dark">{item.name}</h3>
        <p className="mt-1 line-clamp-2 text-sm leading-6">{item.blurb}</p>
        <div className="mt-3 flex items-center justify-between text-sm">
          <span className="font-bold text-brand">
            {item.inStore ?? item.delivery ?? "See guide"}
          </span>
          {item.calories && <span className="text-muted">{item.calories}</span>}
        </div>
        <Link
          href={href}
          className="mt-3 inline-block rounded-full bg-brand px-4 py-1.5 text-sm font-semibold text-white hover:bg-brand-dark"
        >
          View Details
        </Link>
      </div>
    </article>
  );
}

export function Faq({ faqs }: { faqs: { q: string; a: string }[] }) {
  return (
    <section className="mt-10">
      <h2 className="font-serif text-2xl font-bold text-brand-dark">FAQs</h2>
      <div className="mt-4 space-y-3">
        {faqs.map((f) => (
          <details key={f.q} className="rounded-xl border border-border bg-white p-4">
            <summary className="cursor-pointer font-bold text-brand-dark">{f.q}</summary>
            <p className="mt-2 leading-7">{f.a}</p>
          </details>
        ))}
      </div>
    </section>
  );
}

export function GuideShell({
  title,
  intro,
  crumbs,
  children,
}: {
  title: string;
  intro?: string;
  crumbs: { name: string; href: string }[];
  children: React.ReactNode;
}) {
  return (
    <div className="mx-auto max-w-4xl px-4 py-8">
      <Breadcrumbs crumbs={crumbs} />
      <h1 className="mt-3 font-serif text-3xl font-bold leading-tight text-brand-dark sm:text-4xl">
        {title}
      </h1>
      {intro && <p className="mt-3 text-lg leading-8">{intro}</p>}
      <div className="prose-guide">{children}</div>
    </div>
  );
}

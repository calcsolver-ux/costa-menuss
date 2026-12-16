import Link from "next/link";
import { GuideShell, Faq, ItemCard, JsonLd } from "@/components/ui";
import { pageMeta, faqSchema, breadcrumbSchema } from "@/lib/seo";
import { ITEMS } from "@/data/menu";

export const metadata = pageMeta({
  title: "Costa Deals 2026: Breakfast, Lunch & Meal Deal Prices",
  description:
    "Costa deals checked 15 Dec 2026: breakfast, lunch and afternoon bundles versus delivery meal deals, with worth-it maths and participating-store caveats.",
  path: "/costa-deals/",
});

const faqs = [
  { q: "What Costa deals are running in store?", a: "Promoted in-store bundles checked in December 2026 included breakfast from £4.99, a lunch toastie-and-coffee deal at £6.49 and an afternoon cake-and-coffee deal from £5.49, all at participating stores only." },
  { q: "What time does the Costa breakfast deal end?", a: "Breakfast deals and baps are a morning offer, usually until 11am. Pastries, toasties and cakes generally run all day while stocks last, but the bundle price may not." },
  { q: "Is the Costa lunch deal cheaper than buying separately?", a: "Usually yes in store. A ham and cheese toastie around £4.50 plus a medium latte at £4.40 to £4.45 totals about £8.90, against a promoted £6.49 deal price — a saving of roughly £2.40 before any extras." },
  { q: "Why is a Costa meal deal £10 on delivery apps?", a: "Delivery bundles are a different product. A lunch meal for one has been listed at £10 on delivery apps, and that is before delivery and service fees. Collecting the in-store deal is far cheaper." },
  { q: "Do all Costa stores run the deals?", a: "No. Deals run at participating stores, and franchise, station, airport and motorway stores often price differently or sit out promotions. Check the board or ask before you order." },
  { q: "Can I use Costa Club Beans with a deal?", a: "Handcrafted drinks in a deal should still earn Beans in store, and a reusable cup earns an extra Bean. Free-drink rewards and deal terms can change, so check the app for exclusions." },
  { q: "Does Costa do a student or NHS deal?", a: "There is no standard student discount and no standing NHS percentage off at the till. App offers appear from time to time; our student discount guide explains what actually saves money." },
];

const crumbs = [
  { name: "Home", href: "/" },
  { name: "Costa Deals", href: "/costa-deals/" },
];

export default function Page() {
  const picks = ITEMS.filter((i) =>
    ["croissant", "ham-cheese-toastie", "blueberry-muffin", "latte"].includes(i.slug),
  );
  return (
    <>
      <JsonLd data={faqSchema(faqs)} />
      <JsonLd data={breadcrumbSchema(crumbs.map((c) => ({ name: c.name, path: c.href })))} />
      <GuideShell
        title="Costa Deals 2026: Meal Deals, Times and Worth-It Maths"
        intro="Costa deals only make sense when you separate the channel. In store, breakfast, lunch and afternoon bundles can save £2 or more. On delivery apps, a so-called meal deal can cost £10 before fees. Here is both, checked 15 December 2026."
        crumbs={crumbs}
      >
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src="/images/cat-toasties-lunch.webp" alt="Costa deals — toastie and coffee lunch deal" width={1200} height={675} className="w-full rounded-2xl object-cover" />
        <h2>Costa deals at a glance, by channel</h2>
        <p>
          Most confusion online comes from pages that mix in-store promotions with delivery-app
          bundles as if they were the same offer. They are not. The table below keeps them apart,
          using prices checked on 15 December 2026. Every in-store deal is at participating
          stores only, and Costa can change or withdraw a promotion without much warning — the
          board in your store is the final word. For the full price picture behind the bundles,
          start with our <Link href="/">Costa menu with prices</Link>.
        </p>
        <table>
          <thead>
            <tr><th>Deal</th><th>Channel</th><th>Promoted price</th><th>Usual window</th></tr>
          </thead>
          <tbody>
            <tr><td>Croissant or toast with coffee</td><td>In store</td><td>From £4.99</td><td>Morning, usually until 11am</td></tr>
            <tr><td>Breakfast bap upgrade bundle</td><td>In store</td><td>From £6.49</td><td>Morning, usually until 11am</td></tr>
            <tr><td>Toastie with coffee (crisps £1 more)</td><td>In store</td><td>£6.49</td><td>Lunchtime — check store</td></tr>
            <tr><td>Cake with coffee</td><td>In store</td><td>From £5.49</td><td>Afternoon, 2pm–5pm reported</td></tr>
            <tr><td>Kids meal deal (with adult purchase reported)</td><td>In store</td><td>£3.99 reported</td><td>Check store</td></tr>
            <tr><td>Lunch meal for one</td><td>Delivery apps</td><td>£10 listed</td><td>App hours, fees extra</td></tr>
            <tr><td>Breakfast bundles</td><td>Delivery apps</td><td>Higher than in store</td><td>App hours, fees extra</td></tr>
          </tbody>
        </table>

        <h2>Items that anchor the deals</h2>
        <div className="mt-4 grid gap-4 sm:grid-cols-2">
          {picks.map((item) => (
            <ItemCard key={item.slug} item={item} altContext="costa-deals" />
          ))}
        </div>


        <h2>Breakfast deal: the morning bundle</h2>
        <p>
          The breakfast promotion pairs a croissant or toast with a coffee from £4.99, with a bap
          upgrade from £6.49, at participating stores. It is tied to the morning — breakfast
          deals and baps usually run until 11am, even though pastries and toasties stay on sale
          all day. Our <Link href="/costa-breakfast-menu/">Costa breakfast menu</Link> lists the
          baps, wraps and porridge behind the offer.
        </p>
        <p>Worth it? A croissant at £2.90 to £3.40 plus a medium <Link href="/costa-latte-price/">latte at £4.40 to £4.45</Link> totals roughly £7.30 to £7.85 separately, so £4.99 saves about £2.30 — check the included drink size. A bap around £4.70 plus a latte is about £9.10, so the £6.49 upgrade also saves. Coffee-only drinkers should use an espresso or <Link href="/costa-express-menu/">Express machine</Link> instead.</p>

        <h2>Lunch deal: toastie and coffee</h2>
        <p>
          The lunch bundle pairs a toastie with a coffee at a promoted £6.49, with crisps for £1
          more, at participating stores. This is the deal most people mean by a Costa meal deal,
          and the maths is genuinely good. A ham and cheese toastie around £4.50 in store plus a
          medium latte at £4.40 to £4.45 comes to about £8.90; the bundle saves roughly £2.40.
          Even adding crisps for £1 keeps you ahead of buying separately. The saving shrinks if
          you would otherwise have ordered water or a small drink, and premium toasties may be
          excluded or carry a supplement — check which toasties qualify in your store. Browse
          the <Link href="/menu/toasties-lunch/">toasties and lunch category</Link> and the{" "}
          <Link href="/costa-food-menu/">Costa food menu</Link> to see what you are choosing
          between, including the <Link href="/costa-vegan-menu/">vegan toastie</Link>.
        </p>

        <h2>Afternoon deal: cake and coffee</h2>
        <p>
          An afternoon bundle has paired cake with coffee from £5.49 between 2pm and 5pm at
          participating stores. A muffin around £3.60 plus a medium latte at £4.40 totals about
          £8.00, so the bundle saves around £2.50 if you wanted both. It pairs well with the{" "}
          <Link href="/costa-christmas-menu/">Christmas menu</Link> in December; if you only
          want something sweet, tea at around £3.50 plus a cookie can undercut it.
        </p>

        <h2>Delivery bundles: same words, different price</h2>
        <p>On the apps, a lunch meal for one has been listed at £10 — about £3.50 above the in-store lunch deal, before fees. Breakfast bundles likewise cost more than the £4.99 promotion. Our <Link href="/costa-delivery/">delivery guide</Link> breaks down the markup. Delivery suits a group order, but never assume a delivery &ldquo;deal&rdquo; beats the shop.</p>

        <h2>How to actually get the deal price</h2>
        <ul>
          <li>Order in store or by Click and Collect at a participating store; app delivery prices are a separate, higher menu.</li>
          <li>Mind the clock: breakfast usually ends at 11am and the afternoon bundle is a 2pm to 5pm window.</li>
          <li>Check the included drink size and which food items qualify — premium items may cost extra.</li>
          <li>Scan Costa Club: deal drinks should still earn Beans, and a reusable cup earns an extra Bean towards a free drink.</li>
          <li>Expect stations, airports, motorway services and some franchises to charge more or skip promotions entirely.</li>
        </ul>
        <p>
          There is no standard <Link href="/costa-student-discount/">student discount</Link> to
          stack on a deal, and deal food carries the usual caveats in our{" "}
          <Link href="/costa-allergen-menu/">allergen</Link>,{" "}
          <Link href="/is-costa-halal/">halal</Link> and{" "}
          <Link href="/costa-calories/">calories</Link> guides. Find a branch via{" "}
          <Link href="/costa-coffee-near-me/">Costa near me</Link>.
        </p>


        <Faq faqs={faqs} />
        <p>
          Deal prices checked 15 December 2026; promotions change often and vary by store.
          Confirm in store or in the Costa app, and see our <Link href="/faq/">FAQs</Link> and{" "}
          <Link href="/blog/">blog</Link> for updates.
        </p>
      </GuideShell>
    </>
  );
}

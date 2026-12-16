import Link from "next/link";
import { GuideShell, Faq, ItemCard, JsonLd } from "@/components/ui";
import { pageMeta, faqSchema, breadcrumbSchema } from "@/lib/seo";
import { ITEMS } from "@/data/menu";

export const metadata = pageMeta({
  title: "Costa Delivery 2026: App Prices vs In Store & Express",
  description:
    "Costa delivery checked 15 Dec 2026: Uber Eats, Deliveroo and Just Eat markups versus counter and Express prices, fees maths and Click & Collect.",
  path: "/costa-delivery/",
});

const faqs = [
  { q: "Does Costa deliver in the UK?", a: "Yes, through Uber Eats, Deliveroo and Just Eat at participating stores. The delivery menu is smaller than the in-store menu and prices are higher before fees." },
  { q: "Why is Costa more expensive on delivery apps?", a: "Two layers stack up: the item itself usually costs 10p to 45p more than at the counter, then the app adds delivery and service fees. A £4.45 latte can pass £6 by the time it reaches your door." },
  { q: "Which app is cheapest for Costa delivery?", a: "It varies by branch, distance and promotions, so there is no permanent winner. Compare the same basket in each app before ordering, including fees, not just item prices." },
  { q: "Can I earn Costa Club Beans on delivery?", a: "Delivery-platform orders sit outside the usual in-store Beans routine. Ordering ahead with Click and Collect in the Costa app keeps you earning Beans at counter prices." },
  { q: "Is Click and Collect cheaper than delivery?", a: "Yes. Click and Collect at participating stores charges counter prices, skips the queue and avoids delivery markups and fees. You still have to travel to the store." },
  { q: "What is the cheapest way to get a Costa coffee?", a: "A Costa Express machine drink at £2.20 to £2.95 for a regular size, in petrol stations, supermarkets, hospitals and universities. That is roughly half the shop price for the same blend." },
  { q: "Will a delivered Costa drink arrive hot?", a: "Hot drinks can arrive lukewarm, which is the most common delivery complaint. Food and iced drinks travel better than a latte ordered from a distant branch." },
];

const crumbs = [
  { name: "Home", href: "/" },
  { name: "Costa Delivery", href: "/costa-delivery/" },
];

export default function Page() {
  const picks = ITEMS.filter((i) =>
    ["latte", "matcha-latte", "gingerbread-latte", "ham-cheese-toastie"].includes(i.slug),
  );
  return (
    <>
      <JsonLd data={faqSchema(faqs)} />
      <JsonLd data={breadcrumbSchema(crumbs.map((c) => ({ name: c.name, path: c.href })))} />
      <GuideShell
        title="Costa Delivery 2026: What the Apps Really Charge"
        intro="Costa delivery runs through Uber Eats, Deliveroo and Just Eat — and the same drink can cost three different prices depending on where you tap. Here is the markup, the fees maths and the cheaper middle path, checked 15 December 2026."
        crumbs={crumbs}
      >
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src="/images/items/iced-latte.webp" alt="Costa delivery menu — iced latte" width={1200} height={675} className="w-full rounded-2xl object-cover" />
        <h2>Popular delivery items we track</h2>
        <div className="mt-4 grid gap-4 sm:grid-cols-2">
          {picks.map((item) => (
            <ItemCard key={item.slug} item={item} altContext="costa-delivery" />
          ))}
        </div>

        <h2>Same drink, three prices</h2>
        <p>
          This is the comparison most menu pages never make. Costa has no single national price,
          and delivery adds its own layer on top of store variation. The table below uses prices
          checked on 15 December 2026: typical high-street in-store prices, December app
          listings, and <Link href="/costa-express-menu/">Costa Express machine</Link> prices.
          Delivery figures exclude delivery and service fees, so the checkout total is higher
          again. Start from our <Link href="/">Costa menu with prices</Link> for the full range.
        </p>
        <table>
          <thead>
            <tr><th>Item</th><th>In store</th><th>Delivery apps (before fees)</th><th>Express machine</th></tr>
          </thead>
          <tbody>
            <tr><td>Medium latte</td><td>£4.40–£4.45</td><td>£4.55–£4.75</td><td>Regular drink £2.20–£2.95</td></tr>
            <tr><td>Matcha latte</td><td>£4.95</td><td>£5.15–£5.35</td><td>Check machine menu</td></tr>
            <tr><td>Gingerbread Latte (Christmas)</td><td>From £4.55 (small)</td><td>£5.25–£5.60</td><td>Not a machine drink</td></tr>
            <tr><td>Ham &amp; cheese toastie</td><td>Around £4.50</td><td>£4.49–£4.60</td><td>Food not sold at machines</td></tr>
            <tr><td>Lunch deal (toastie + coffee)</td><td>£6.49 promoted</td><td>Lunch meal listed at £10</td><td>—</td></tr>
          </tbody>
        </table>


        <p>Location moves prices too: in December 2026 the same latte was £4.55 in Rustington and £4.75 in London Forest Hill and Staines.</p>

        <h2>The fees maths on a single coffee</h2>
        <p>
          Work through one order. A medium latte at the counter is £4.40 to £4.45. On an app the
          drink itself is typically £4.55 to £4.75 — a markup of roughly 10p to 45p. Then the
          platform adds a service fee and a delivery fee, which vary by app, distance, order
          value and any subscription you hold. Add those and a £4.45 counter drink can pass £6
          delivered, for a coffee that may arrive lukewarm. Seasonal drinks widen the gap
          further: <Link href="/costa-christmas-menu/">Christmas drinks</Link> on delivery ran
          about 70p to £1.10 above the small in-store from-price before fees, with the
          Gingerbread Iced Matcha at £6.25 to £6.45.
        </p>
        <p>
          Delivery maths improves as the basket grows, because fixed fees spread across more
          items. A group order of toasties and drinks for an office can justify the fees in a
          way one latte never will. The trap is the bundle naming: a delivery lunch meal for one
          listed at £10 is not the £6.49 in-store lunch deal from our{" "}
          <Link href="/costa-deals/">Costa deals guide</Link>, even though both call themselves
          a meal deal. Compare like with like, at checkout, fees included.
        </p>

        <h2>Uber Eats, Deliveroo or Just Eat?</h2>
        <p>
          Costa delivers through all three major apps at participating stores, and no single app
          is permanently cheapest. Item prices are set branch by branch, fees change with
          distance and demand, and each platform runs its own promotions. The reliable method
          takes one minute: build the identical basket in each app that serves your address and
          compare the final total, not the headline item price. Also check the menu itself —
          the delivery range is smaller than the in-store menu on the{" "}
          <Link href="/costa-drinks-menu/">drinks menu</Link> and{" "}
          <Link href="/costa-food-menu/">food menu</Link>, so a favourite cake or seasonal item
          may simply be missing. If an item matters for allergy or dietary reasons, our{" "}
          <Link href="/costa-allergen-menu/">allergen guide</Link>,{" "}
          <Link href="/costa-vegan-menu/">vegan menu</Link> and{" "}
          <Link href="/is-costa-halal/">halal guide</Link> apply to delivered food exactly as
          they do in store, because it is made in the same kitchen.
        </p>

        <h2>Click and Collect: the middle path</h2>
        <p>
          If you live or work near a store, ordering ahead in the Costa app with Click and
          Collect is the sensible compromise. You pay counter prices, skip the queue, avoid
          delivery markups and fees, and still earn{" "}
          <Link href="/costa-club/">Costa Club Beans</Link> on every handcrafted drink — with an
          extra Bean if you bring a reusable cup. Ten Beans earn a free drink, which delivery
          orders do not build towards in the same way. Click and Collect runs at participating
          stores, so check your branch in the app; our{" "}
          <Link href="/costa-coffee-near-me/">Costa near me guide</Link> helps you find the
          closest option.
        </p>

        <h2>When delivery is worth it — and when it is not</h2>
        <ul>
          <li>Worth it: a group order, bad weather, no store nearby, or food that travels well such as toasties and cakes.</li>
          <li>Not worth it: one hot coffee, a tight budget, or chasing a deal — in-store bundles beat delivery bundles.</li>
          <li>Cheaper still: an Express machine drink at £2.20 to £2.95, or a small in-store drink that still earns a full Bean.</li>
          <li>Check the clock: breakfast items and deals are morning-led, usually until 11am, whatever the app shows.</li>
        </ul>
        <p>
          Students get no rescue from delivery either: there is no standard{" "}
          <Link href="/costa-student-discount/">Costa student discount</Link>, and app fees eat
          a student budget fastest of all. Order small, collect in person, and save delivery for
          the days convenience is genuinely worth a few extra pounds. Calories do not change
          with the channel, so our <Link href="/costa-calories/">calories guide</Link> and the{" "}
          <Link href="/costa-breakfast-menu/">breakfast menu</Link> figures apply however your
          order reaches you.
        </p>


        <Faq faqs={faqs} />
        <p>
          Prices checked 15 December 2026 and labelled by channel; app prices and fees vary by
          branch and change often. Compare checkout totals before ordering, and see our{" "}
          <Link href="/faq/">FAQs</Link> and <Link href="/blog/">blog</Link>.
        </p>
      </GuideShell>
    </>
  );
}

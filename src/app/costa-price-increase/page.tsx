import Link from "next/link";
import { GuideShell, Faq, ItemCard, JsonLd } from "@/components/ui";
import { pageMeta, faqSchema, breadcrumbSchema, itemListSchema } from "@/lib/seo";
import { ITEMS, type Item } from "@/data/menu";

export const metadata = pageMeta({
  title: "Costa Price Increase Tracker: October 2026 Rises",
  description:
    "Costa price increase tracker checked 16 Dec 2026: matcha up 20p to £4.95, flat white up 15p, latte and cappuccino up 5p in October 2026, with a dated log.",
  path: "/costa-price-increase/",
});

const faqs = [
  { q: "Has Costa put its prices up?", a: "Yes. October 2026 rises were reported by The Sun and the Telegraph: matcha up 20p to £4.95, flat white up 15p to £4.35 in a Sevenoaks example, americano up 10p, and latte and cappuccino up 5p. Prices still vary by store and channel." },
  { q: "How much did a Costa matcha latte go up?", a: "The matcha latte rose by 20p in October 2026, from £4.75 to £4.95 in store. Delivery listings checked on 15 December 2026 put it higher, at £5.15 to £5.35 before fees." },
  { q: "How much is a Costa latte now?", a: "Our tracked in-store price for a medium latte was £4.40 to £4.45 when checked on 15 December 2026, with delivery at £4.55 to £4.75. Reporting around the October rise put a regular latte at £4.40, compared with about £2.90 five years earlier." },
  { q: "Why do Costa prices vary by store?", a: "Costa does not publish one national price list on its UK menu, and the price you see depends on the store and the channel. Counter, delivery-app and Costa Express machine prices for the same style of drink can all differ, so always check the date, size and channel on any price you read." },
  { q: "Did every Costa drink rise by the same amount?", a: "No. In the reported October 2026 rises, matcha rose 20p, flat white 15p, americano 10p, and latte and cappuccino 5p each. Our research does not establish that every item, size or store changed by the same amount." },
  { q: "What is the cheapest way to order after the rises?", a: "Order in store rather than on a delivery app, consider a smaller size, and use Costa Club Beans towards a free drink. An espresso at £1.95 to £2.45 in store and Costa Express machine drinks at £2.20 to £2.95 were among the lowest tracked prices in December 2026." },
  { q: "When will Costa prices go up again?", a: "We do not know, and this tracker will not guess. No next rise date was established in our research checked on 16 December 2026. We will add a dated entry here only when a rise is reported or verified in store." },
];

const crumbs = [
  { name: "Home", href: "/" },
  { name: "Costa Price Increase Tracker", href: "/costa-price-increase/" },
];

const affectedSlugs = ["matcha-latte", "latte", "flat-white", "cappuccino", "americano"];

export default function Page() {
  const picks = affectedSlugs
    .map((slug) => ITEMS.find((i) => i.slug === slug))
    .filter((i): i is Item => i !== undefined);
  return (
    <>
      <JsonLd data={faqSchema(faqs)} />
      <JsonLd data={breadcrumbSchema(crumbs.map((c) => ({ name: c.name, path: c.href })))} />
      <JsonLd
        data={itemListSchema(
          "Costa drinks affected by the October 2026 price increase",
          picks.map((i) => ({ name: i.name, path: `/menu/${i.category}/${i.slug}/` })),
        )}
      />
      <GuideShell
        title="Costa Price Increase Tracker: What Went Up and When"
        intro="The latest Costa price increase we can source landed in October 2026: matcha up 20p to £4.95, flat white up 15p, americano up 10p, and latte and cappuccino up 5p. This page keeps a dated log of reported rises, separates counter prices from delivery prices, and says plainly where the evidence stops. Checked 16 December 2026."
        crumbs={crumbs}
      >
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src="/images/items/matcha-latte.webp" alt="Costa menus UK — matcha latte after the October 2026 Costa price increase" width={1200} height={675} className="w-full rounded-2xl object-cover" />
        <h2>Drinks affected by the rise</h2>
        <div className="mt-4 grid gap-4 sm:grid-cols-2">
          {picks.map((item) => (
            <ItemCard key={item.slug} item={item} altContext="costa-price-increase" />
          ))}
        </div>

        <h2>October 2026 Costa price increase at a glance</h2>
        <p>
          Start with the channel warning, because it explains most arguments about Costa prices.
          Costa does not publish one national price list on its UK menu, so a single figure
          copied from a delivery app is not &ldquo;the&rdquo; price of a drink. The rises below
          come from October 2026 reporting by The Sun and the Telegraph, including a Sevenoaks
          example for the flat white. The right-hand column is what we tracked on 15 December
          2026, labelled by channel. For the full current range, see our{" "}
          <Link href="/">Costa menu with prices</Link> and the{" "}
          <Link href="/costa-drinks-menu/">Costa drinks menu</Link>.
        </p>
        <table>
          <thead>
            <tr><th>Drink</th><th>Reported rise (in store, Oct 2026)</th><th>Reported price after the rise</th><th>Tracked price by channel (checked 15 Dec 2026)</th></tr>
          </thead>
          <tbody>
            <tr><td>Matcha Latte</td><td>+20p</td><td>£4.95 (from £4.75)</td><td>£4.95 in store; £5.15–£5.35 on delivery</td></tr>
            <tr><td>Flat White</td><td>+15p</td><td>£4.35 in a Sevenoaks example</td><td>£4.35 in store; £4.55–£4.75 on delivery</td></tr>
            <tr><td>Americano</td><td>+10p</td><td>Not stated in the example we sourced</td><td>£3.80–£4.20 in store; £4.05–£4.25 on delivery</td></tr>
            <tr><td>Latte</td><td>+5p</td><td>£4.40 for a regular latte</td><td>£4.40–£4.45 in store (medium); £4.55–£4.75 on delivery</td></tr>
            <tr><td>Cappuccino</td><td>+5p</td><td>Not stated in the example we sourced</td><td>£4.40–£4.45 in store; £4.55–£4.75 on delivery</td></tr>
          </tbody>
        </table>
        <p>
          Two things stand out. First, the rises were uneven: the newest hero drink, matcha,
          took the biggest jump, while the two classic milky coffees rose by only 5p. Second,
          the delivery column sits above the counter column for every drink we track, before
          delivery and service fees are added. If a page shows you a latte well above £4.45
          without naming a channel, it is probably quoting an app, a travel location, or an old
          price. Our <Link href="/costa-latte-price/">Costa latte price guide</Link> and{" "}
          <Link href="/costa-matcha-latte/">matcha latte guide</Link> break those two drinks
          down size by size.
        </p>


        <h2>Dated log: every rise we can source</h2>
        <p>
          A tracker is only useful if it refuses to fill gaps with guesses. Our research checked
          on 16 December 2026 establishes one well-reported round of rises, one five-year
          comparison, and our own December price check. It does not establish a complete
          year-by-year history for every drink, so we do not print one. Entries will be added
          here, with a date and a source type, as new rises are reported or verified.
        </p>
        <table>
          <thead>
            <tr><th>Date</th><th>What changed</th><th>Source and channel</th></tr>
          </thead>
          <tbody>
            <tr><td>About five years before Oct 2026</td><td>A regular latte cost about £2.90</td><td>Comparison reported alongside the Oct 2026 rises; in store</td></tr>
            <tr><td>January 2026</td><td>Matcha Latte reached every UK store; this was a range launch, not a recorded price rise</td><td>Menu history in our research; the later Oct 2026 rise took it from £4.75 to £4.95</td></tr>
            <tr><td>October 2026</td><td>Matcha +20p to £4.95; flat white +15p to £4.35 in a Sevenoaks example; americano +10p; latte and cappuccino +5p; regular latte £4.40</td><td>The Sun and Telegraph reporting; in-store examples</td></tr>
            <tr><td>22 October 2026</td><td>Christmas range launched with small festive lattes from £4.55 in store — a seasonal premium, not a rise in core drink prices</td><td>Launch reporting; in-store from-prices, delivery higher</td></tr>
            <tr><td>15 December 2026</td><td>Our check: latte and cappuccino £4.40–£4.45 in store, flat white £4.35, matcha £4.95, americano £3.80–£4.20; delivery higher on every tracked drink</td><td>Our tracked prices, labelled by channel</td></tr>
          </tbody>
        </table>
        <p>
          The five-year latte comparison is the number regulars feel: about £2.90 then, £4.40
          now, roughly £1.50 more for the same style of drink. What we cannot honestly do is
          split that £1.50 into neat annual steps, because our research does not source each
          intermediate rise. Anyone showing a precise year-by-year Costa price history should be
          asked where each figure came from, which store, and which channel.
        </p>

        <h2>Why does Costa feel so expensive now?</h2>
        <p>
          Our research does not establish a single official reason for the October 2026 rises,
          so this page will not blame beans, milk, wages or rent without a source. What we can
          show is how the bill grows beyond the headline price. Size is the first lever: a small
          festive latte from £4.55 on the{" "}
          <Link href="/costa-christmas-menu/">Costa Christmas menu</Link> already costs more
          than a medium everyday latte at £4.40 to £4.45, which is why our planned{" "}
          <Link href="/costa-cup-sizes/">Costa cup sizes guide</Link> matters when comparing
          like with like. Extras are the second lever: oat and coconut milk usually add about
          45p, while soya milk is free, as our{" "}
          <Link href="/costa-vegan-menu/">vegan menu guide</Link> explains. Syrups and extra
          shots add to the bill too, unless you spend Costa Club Beans on a Swap.
        </p>
        <p>
          Channel is the third and biggest lever. Delivery listings checked in December 2026
          priced a latte at £4.55 to £4.75 and a matcha at £5.15 to £5.35, before fees — see
          our <Link href="/costa-delivery/">Costa delivery guide</Link> for why apps cost more.
          At the other end, <Link href="/costa-express-menu/">Costa Express machine</Link>{" "}
          drinks were tracked at £2.20 to £2.95, with prices set by the host retailer rather
          than one national list. Seasonal specials sit above core prices in every channel:
          compare the festive range with the everyday{" "}
          <Link href="/costa-hot-chocolate-menu/">hot chocolate menu</Link> and{" "}
          <Link href="/costa-iced-drinks-menu/">iced drinks menu</Link> before assuming a
          special is good value. Our planned{" "}
          <Link href="/costa-vs-starbucks-prices/">Costa vs Starbucks prices</Link> comparison
          will use the same rule — same size, same channel, dated — rather than comparing one
          chain&apos;s counter price with the other&apos;s delivery price.
        </p>

        <h2>How to pay less after a price rise</h2>
        <p>
          The honest savings are boring but real. Order in store or collect instead of paying
          delivery markups and fees. Drop a size on flavoured and seasonal drinks, where a small
          still carries the flavour. Choose soya milk if you drink plant milk, since it is free
          while oat and coconut usually add about 45p. Use{" "}
          <Link href="/costa-club/">Costa Club</Link>: handcrafted drinks earn Beans, a reusable
          cup earns an extra Bean, and 10 Beans become a free drink, while two Beans can buy a
          customisation Swap. Check <Link href="/costa-deals/">Costa deals</Link> for timed
          bundles at participating stores, and read our{" "}
          <Link href="/costa-student-discount/">student discount guide</Link> before assuming a
          standing student percentage exists — our research found no such standing discount.
        </p>
        <p>
          For the lowest tracked prices, our planned{" "}
          <Link href="/cheapest-costa-drinks/">cheapest Costa drinks guide</Link> will rank the
          espresso at £1.95 to £2.45 in store, Express machine drinks at £2.20 to £2.95, and
          tea at around £3.50 against the £4.40-plus milky coffees. A{" "}
          <Link href="/costa-gift-card/">Costa gift card</Link> does not make drinks cheaper,
          but it can ring-fence a coffee budget; check the current official terms before buying
          one. However you pay, check the till or app price for your store, because the October
          examples prove prices move — and they do not move everywhere by the same amount.
        </p>

        <h2>How this tracker is maintained</h2>
        <p>
          Each entry needs three things before it appears here: a date, a channel, and a source
          we can name, whether that is press reporting of a rise, an official from-price, or our
          own dated check. Delivery prices are never presented as counter prices, seasonal
          launch prices are never presented as rises in the core menu, and a single-store
          example — like the Sevenoaks flat white at £4.35 — is labelled as an example, not a
          national guarantee. When the next rise is reported, the table at the top will be
          updated first, then the <Link href="/costa-drinks-menu/">drinks menu</Link>,{" "}
          <Link href="/costa-latte-price/">latte</Link> and{" "}
          <Link href="/costa-matcha-latte/">matcha</Link> pages, so the site never shows two
          different &ldquo;current&rdquo; prices for the same drink.
        </p>

        <Faq faqs={faqs} />
        <p>
          Checked 16 December 2026. Reported rises are sourced as labelled; tracked prices vary
          by store and channel and can change without notice. Confirm at the till or in the app,
          and see our <Link href="/faq/">FAQs</Link> and <Link href="/blog/">blog</Link> for
          updates.
        </p>
      </GuideShell>
    </>
  );
}

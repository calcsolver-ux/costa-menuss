import Link from "next/link";
import { GuideShell, Faq, ItemCard, JsonLd } from "@/components/ui";
import { pageMeta, faqSchema, breadcrumbSchema } from "@/lib/seo";
import { ITEMS } from "@/data/menu";

export const metadata = pageMeta({
  title: "Cheapest Drink at Costa & Cheapest Food UK 2026",
  description:
    "Cheapest drink at Costa checked 15 Dec 2026: espresso £1.95–£2.45 in store, Express machines £2.20–£2.95, Primo latte £3.00–£3.30, deals and Beans maths.",
  path: "/cheapest-costa-drinks/",
});

const faqs = [
  { q: "What is the cheapest drink at Costa?", a: "In a Costa shop, an espresso at £1.95 to £2.45 in store, checked 15 December 2026. For a full-size milky coffee, a Costa Express machine drink at £2.20 to £2.95 for a regular is cheaper than any shop latte, and a small Primo latte at £3.00 to £3.30 is the cheapest milky coffee in store." },
  { q: "What is the cheapest full-size coffee at Costa?", a: "An Americano at £3.80 to £4.20 in store is the cheapest full-size coffee after an espresso. Tea at around £3.50 in store undercuts it if you are happy without coffee, and an Express machine regular at £2.20 to £2.95 undercuts both." },
  { q: "Is Costa Express really cheaper than a Costa shop?", a: "Yes. Regular machine drinks were £2.20 to £2.95 at most machines checked, against £4.40 to £4.45 for a medium latte in store, using the same Mocha Italia blend. The host site sets machine prices, so check the screen, and remember free-drink rewards cannot be redeemed at machines." },
  { q: "Does a reusable cup give a discount at Costa?", a: "The saving we can verify is Beans, not money off: a reusable cup earns an extra Costa Club Bean per drink in store, so five drinks earn the 10 Beans needed for a free drink instead of ten. Do not assume a till discount on top; check your store." },
  { q: "What is the cheapest food at Costa?", a: "Among the items we track, a croissant at £2.90 to £3.40 in store is the cheapest pastry route in, with an All Butter Mince Pie from £3.00 in the Christmas range and cookies and an oaty flapjack at £3.15 to £3.35 on delivery. Cabinet snacks vary, so check your store before calling anything the absolute cheapest." },
  { q: "Is the Costa lunch deal good value?", a: "Usually yes in store. A toastie with coffee was promoted at £6.49 at participating stores, against about £8.90 bought separately — a ham and cheese toastie around £4.50 plus a medium latte at £4.40 — a saving of roughly £2.40 before extras. The delivery version at £10 before fees is a different, worse deal." },
  { q: "Does Costa do a student or NHS discount?", a: "There is no standard student discount and no standing NHS percentage off at the till. The savings that actually work are Express machines, ordering small, free soya milk, in-store deals and Costa Club Beans." },
];

const crumbs = [
  { name: "Home", href: "/" },
  { name: "Cheapest Costa Drinks & Food", href: "/cheapest-costa-drinks/" },
];

export default function Page() {
  const picks = ITEMS.filter((i) =>
    ["espresso", "americano", "english-breakfast-tea", "croissant"].includes(i.slug),
  );
  return (
    <>
      <JsonLd data={faqSchema(faqs)} />
      <JsonLd data={breadcrumbSchema(crumbs.map((c) => ({ name: c.name, path: c.href })))} />
      <GuideShell
        title="Cheapest Drink at Costa and Cheapest Food UK 2026"
        intro="The cheapest drink at Costa is an espresso at £1.95 to £2.45 in store. The cheapest full-size milky coffee is a Costa Express machine drink at £2.20 to £2.95, and the cheapest milky coffee in a shop is a small Primo latte at £3.00 to £3.30. Here is the full value ladder, checked 15 December 2026."
        crumbs={crumbs}
      >
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src="/images/items/espresso.webp" alt="Costa menus UK — cheapest Costa drinks including espresso and tea" width={1200} height={675} className="w-full rounded-2xl object-cover" />
        <h2>Cheap picks we track</h2>
        <div className="mt-4 grid gap-4 sm:grid-cols-2">
          {picks.map((item) => (
            <ItemCard key={item.slug} item={item} altContext="cheapest-costa-drinks" />
          ))}
        </div>

        <h2>The cheapest Costa drinks, ranked by channel</h2>
        <p>
          &ldquo;Cheapest&rdquo; only means something once you name the channel, because the same
          Costa blend costs about £2.60 from a machine, £4.40 at a counter and more again on a
          delivery app before fees. Costa does not publish one national price list, so the table
          below labels every price by where you buy it, checked 15 December 2026. For the full
          board behind the bargains, see our <Link href="/">Costa menu with prices</Link> and the{" "}
          <Link href="/costa-drinks-menu/">Costa drinks menu</Link>.
        </p>
        <table>
          <thead>
            <tr><th>Drink</th><th>Channel</th><th>Price (checked 15 Dec 2026)</th><th>Why it is cheap</th></tr>
          </thead>
          <tbody>
            <tr><td>Espresso</td><td>In store</td><td>£1.95–£2.45</td><td>Cheapest drink in the shop; still earns a full Bean</td></tr>
            <tr><td>Regular latte, cappuccino or Americano</td><td>Costa Express machine</td><td>£2.20–£2.95 at most machines</td><td>Same blend, no shop costs; host sets the price</td></tr>
            <tr><td>Small (Primo) latte</td><td>In store</td><td>£3.00–£3.30</td><td>Cheapest milky coffee in store; same Bean as a large</td></tr>
            <tr><td>Tea and infusions</td><td>In store / delivery</td><td>Around £3.50 / £3.49–£3.70</td><td>The quiet bargain for lingering</td></tr>
            <tr><td>Americano (medium)</td><td>In store</td><td>£3.80–£4.20</td><td>Cheapest full-size coffee after espresso</td></tr>
            <tr><td>Flat white</td><td>In store</td><td>£4.35</td><td>One smaller size, stronger taste, below latte price</td></tr>
            <tr><td>Medium (Medio) latte</td><td>In store / delivery</td><td>£4.40–£4.45 / £4.55–£4.75</td><td>The standard order delivery marks up</td></tr>
            <tr><td>Peach iced tea</td><td>In store</td><td>Check in store</td><td>Usually the cheapest cold drink after bottled water</td></tr>
            <tr><td>Babyccino</td><td>In store</td><td>Check in store — reports conflict</td><td>Warm frothed milk for children; ask at the till</td></tr>
          </tbody>
        </table>
        <p>
          Notice what is not in the table: a single &ldquo;Costa price&rdquo;. An airport latte
          has been put at about £5.10, delivery listings put the same medium latte at £4.55 in
          one town and £4.75 in London, and Co-op Express machines have been listed wider, at
          £2.40 to £4.15 depending on drink and size. Captive locations charge the most, so the
          cheapest Costa is usually the one that is not in a station, airport or motorway
          services. Our planned <Link href="/costa-vs-starbucks-prices/">Costa vs Starbucks
          prices guide</Link> will compare like-for-like baskets; this page compares Costa with
          itself, which is where the easy savings hide.
        </p>


        <h2>Express machines: half the shop price</h2>
        <p>
          The single biggest saving is the <Link href="/costa-express-menu/">Costa Express
          machine</Link>. Regular drinks cost £2.20 to £2.95 at most of the more than 10,000
          machines in petrol stations, supermarkets, hospitals, universities and workplaces,
          using the same Mocha Italia blend as the shops. One September 2026 check found a machine
          latte at about £2.60. Against a £4.40 medium shop latte, one machine coffee a day
          instead of a shop latte saves roughly £36 over a working month; against delivery prices
          the saving passes £60. The host site sets the price and there is no national machine
          price list, so check the screen — and host promotions such as Co-op&apos;s £1 Friday
          drinks in October 2026 come and go without much warning, so do not budget around them.
        </p>
        <p>
          Know the limits. Machines sell drinks only, with no iced drinks, frappés, matcha
          specials or <Link href="/costa-christmas-menu/">Christmas drinks</Link>, and quality
          depends on cleaning and fresh milk. Tea joined machines in spring 2026, which closed a
          long-standing gap. Express drinks earn <Link href="/costa-club/">Costa Club Beans</Link>,
          but free-drink rewards can only be redeemed in shops — earn cheap at the machine all
          month, then enjoy the free drink at a counter. Ten machine drinks at £2.20 to £2.95
          cost £22.00 to £29.50 and earn the 10 Beans for that free shop drink.
        </p>

        <h2>Order Primo: the size saving nobody notices</h2>
        <p>
          In store, size is the quiet lever. Costa&apos;s older size names are Primo, Medio and
          Massimo for small, medium and large. A small Primo latte is £3.00 to £3.30 in store, a
          medium Medio £4.40 to £4.45, and a large Massimo about £4.75 to £4.80 — medium plus
          about 35p. So the small-to-medium jump adds over £1, while medium-to-large adds only
          about 35p and is better value per sip if you will finish it. Ordering small instead of
          medium saves over £1 a drink, and the small still earns a full Bean, the same as a
          large. A medium latte holds about 352ml, so a Primo is a genuinely smaller drink, not a
          trick — but for a daily habit the saving compounds faster than any voucher. Our planned{" "}
          <Link href="/costa-cup-sizes/">Costa cup sizes guide</Link> will set out the naming and
          volumes properly, and our <Link href="/costa-latte-price/">latte price guide</Link> has
          the full size table.
        </p>
        <p>
          Milk choice is the other daily lever. Soya milk is free at Costa; oat and coconut
          usually add about 45p. Choosing soya over oat on five weekday coffees saves roughly
          £2.25 a week, and two Beans can buy a Swap covering one customisation such as a dairy
          alternative on the days you want oat. Never waste a Swap on soya, which is free, and
          remember a <Link href="/costa-hot-chocolate-menu/">hot chocolate</Link> can never be
          made dairy-free however you order it, because the sauce contains milk. Our{" "}
          <Link href="/costa-vegan-menu/">vegan menu guide</Link> and{" "}
          <Link href="/costa-calories/">calories guide</Link> cover the milk maths in full. For
          cold days, an iced latte costs the same as the hot version at most stores, £4.40 to
          £4.45 in store, and peach iced tea is usually the cheapest cold drink after bottled
          water — check the price in store, and see our{" "}
          <Link href="/costa-iced-drinks-menu/">iced drinks menu</Link>.
        </p>

        <h2>Reusable cups and Beans: the free-drink maths</h2>
        <p>
          Costa Club is where cheap becomes free. Every handcrafted drink earns 1 Bean whatever
          its size or price — a £1.95 espresso earns the same Bean as a large frappé — a reusable
          cup earns 1 extra Bean in store, and 10 Beans earn a free handcrafted drink of any size
          with up to five customisations. So five medium lattes in a reusable cup at £4.40 cost
          £22.00 and earn a free drink, where ten paper-cup lattes cost £44.00 for the same
          reward. Five espressos in a reusable cup at the £1.95 end of the range cost £9.75 and
          earn it too, though at £2.45 the same five cost £12.25, so your store&apos;s espresso
          price matters. Save the reward for your most expensive usual order, not a plain small
          coffee, because it covers any size.
        </p>
        <p>
          Two cautions keep the maths honest. First, the reusable-cup saving we can verify is the
          extra Bean; do not assume a money-off discount at the till on top, and do not assume the
          extra Bean applies at Express machines, where drinks earn one Bean each. Second, Beans
          expire after 12 months of inactivity and a free-drink reward expires 3 months after it
          is issued, so a reward forgotten is a saving lost. Swaps — 2 Beans for one customisation
          such as a syrup, extra shot, cream or dairy alternative — suit people who always
          customise, but a free large drink is usually worth more than five small extras. Gift
          card bonus offers on £25 or £40 cards have run a few times a year and can stack with
          Beans; our <Link href="/costa-gift-card/">Costa gift card guide</Link> explains what is
          verified and what to check officially before loading money.
        </p>

        <h2>Cheapest food and the deals worth timing</h2>
        <p>
          Food follows the same pattern: the cabinet&apos;s cheapest tracked items are pastries
          and bakes, not toasties. A croissant at £2.90 to £3.40 in store is the cheapest pastry
          route in and the natural partner for a breakfast deal; an All Butter Mince Pie starts
          from £3.00 in the Christmas range; cookies and an oaty flapjack were £3.15 to £3.35 on
          delivery; a brownie is around £3.45 in store and muffins around £3.60. A ham and cheese
          toastie around £4.50 in store is the lunch anchor. Cabinet snacks such as crisps vary
          and are not fully tracked here, so check your store before declaring an absolute
          cheapest item. Browse the <Link href="/costa-cakes-menu/">cakes menu</Link>,{" "}
          <Link href="/costa-toasties-menu/">toasties menu</Link>,{" "}
          <Link href="/costa-breakfast-menu/">breakfast menu</Link> and{" "}
          <Link href="/costa-food-menu/">food menu</Link> for the full ladder.
        </p>
        <p>
          Timing beats item-hunting. In-store bundles checked in December 2026 included a
          croissant or toast with coffee from £4.99 in the morning, usually until 11am, a bap
          upgrade from £6.49, a toastie with coffee at £6.49 at lunch with crisps for £1 more,
          and cake with coffee from £5.49 in the afternoon, 2pm to 5pm reported — all at
          participating stores. The lunch maths saves roughly £2.40 against buying a toastie and
          medium latte separately at about £8.90, and the afternoon bundle saves around £2.50
          against a muffin and latte at about £8.00. Delivery reverses the logic: a lunch meal
          for one has been listed at £10 on apps before fees, so collect instead, as our{" "}
          <Link href="/costa-deals/">deals guide</Link> and{" "}
          <Link href="/costa-delivery/">delivery guide</Link> explain. Click and Collect at
          participating stores charges counter prices and still earns Beans. Seasonal drinks sit
          above everyday prices — a small festive latte from £4.55 is close to a medium everyday
          latte — so order small in December and see our{" "}
          <Link href="/costa-seasonal-drinks/">seasonal drinks guide</Link> and planned{" "}
          <Link href="/costa-price-increase/">price increase tracker</Link> for context. There is
          no standard <Link href="/costa-student-discount/">student discount</Link> to stack, so
          the machine, the Primo, the reusable cup and the deal clock are the whole game. Find a
          store via <Link href="/costa-coffee-near-me/">Costa near me</Link>.
        </p>

        <Faq faqs={faqs} />
        <p>
          Prices checked 15 December 2026 and labelled by channel; they vary by store, host site
          and town, and can change without notice. Confirm at the till, on the machine screen or
          in the app, and see our <Link href="/faq/">FAQs</Link> and{" "}
          <Link href="/blog/">blog</Link> for updates. This is an independent guide and is not
          affiliated with Costa Coffee.
        </p>
      </GuideShell>
    </>
  );
}

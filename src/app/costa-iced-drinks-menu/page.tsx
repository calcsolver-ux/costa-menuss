import Link from "next/link";
import { GuideShell, Faq, ItemCard, JsonLd } from "@/components/ui";
import { pageMeta, faqSchema, breadcrumbSchema } from "@/lib/seo";
import { ITEMS } from "@/data/menu";

export const metadata = pageMeta({
  title: "Costa Iced Drinks & Frappé Menu 2026: UK Prices",
  description:
    "Costa iced drinks and frappé menu checked 15 Dec 2026: iced latte £4.40–£4.45 in store, frappés £5.40–£5.60 on delivery, refreshers, calories and cheapest picks.",
  path: "/costa-iced-drinks-menu/",
});

const faqs = [
  { q: "How much is a Costa iced latte?", a: "A Costa iced latte was £4.40 to £4.45 in store and £4.55 to £4.75 on delivery listings checked 15 December 2026, the same band as the hot latte. It has about 120 kcal." },
  { q: "How much is a Costa frappé?", a: "Frappés were £5.40 to £5.60 on delivery listings checked 15 December 2026, with the coffee frappé around £5.40 in store. Flavours include coffee, chocolate fudge, salted caramel, strawberry and tropical mango." },
  { q: "What is the cheapest Costa iced drink?", a: "Peach iced tea is usually the cheapest cold drink after bottled water. Among coffees, an iced latte at £4.40 to £4.45 in store undercuts every frappé and refresher; check the board, as iced tea pricing varies by store." },
  { q: "What were Costa frappés called before?", a: "Frostinos. Costa renamed its blended iced drinks to frappés, but long-time customers still ask for Frostinos and staff will know what you mean." },
  { q: "How many calories are in a Costa coffee frappé?", a: "A coffee frappé has about 269 kcal with its whipped topping, close to a slice of cake. An iced flat white is far lighter at about 65 kcal and an iced cappuccino about 79 kcal." },
  { q: "Can Costa iced drinks be made dairy-free?", a: "Iced lattes, iced cappuccinos and iced matcha can be made with soya milk free, or oat and coconut for about 45p extra. Chocolate-based drinks may contain milk in the sauce, so check the recipe in store." },
  { q: "Is an iced latte cheaper than a hot latte at Costa?", a: "No. Iced coffee costs the same as the hot version at most stores: £4.40 to £4.45 in store for both the hot and iced latte in December 2026. The iced one simply has fewer calories because ice takes up cup space." },
];

const crumbs = [
  { name: "Home", href: "/" },
  { name: "Costa Iced Drinks Menu", href: "/costa-iced-drinks-menu/" },
];

export default function Page() {
  const picks = ITEMS.filter((i) =>
    ["iced-latte", "iced-flat-white", "coffee-frappe", "strawberry-watermelon-mint-refresher", "iced-matcha-latte", "salted-caramel-frappe"].includes(i.slug),
  );
  return (
    <>
      <JsonLd data={faqSchema(faqs)} />
      <JsonLd data={breadcrumbSchema(crumbs.map((c) => ({ name: c.name, path: c.href })))} />
      <GuideShell
        title="Costa Iced Drinks & Frappé Menu: Prices, Calories & Best Picks"
        intro="The Costa iced drinks menu runs from a £4.40 iced latte to a strawberry coconut matcha at over £6 on delivery, with blended frappés sitting in between as the dessert end of the cold cabinet. Every price below is labelled by channel and was checked on 15 December 2026, so you can see what the counter charges versus what an app adds."
        crumbs={crumbs}
      >
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src="/images/items/iced-latte.webp" alt="Costa menus UK — iced latte from the Costa iced drinks and frappé menu with prices" width={1200} height={675} className="w-full rounded-2xl object-cover" />
        <h2>Popular iced picks we track</h2>
        <div className="mt-4 grid gap-4 sm:grid-cols-2">
          {picks.map((item) => (
            <ItemCard key={item.slug} item={item} altContext="costa-iced-drinks-menu" />
          ))}
        </div>

        <h2>Costa iced drinks at a glance</h2>
        <p>
          Cold drinks at Costa split into three families, and knowing which family you are
          ordering from tells you most of what the bill will look like. Iced coffees and iced
          matcha are poured over ice and cost the same as their hot versions at most stores.
          Refreshers, coolers and iced teas skip coffee altogether and sit slightly higher.
          Frappés are blended with ice and finished with a whipped topping, and they are priced
          like the treats they are. Costa does not publish one national price list, so franchise
          stores and travel locations can charge more; the ranges here come from in-store checks
          and delivery listings, each labelled. For hot drinks alongside these, see our{" "}
          <Link href="/costa-drinks-menu/">Costa drinks menu</Link>, and for the full range start
          at the <Link href="/">Costa menu with prices</Link>.
        </p>
        <table>
          <thead>
            <tr><th>Iced drink</th><th>Price (checked 15 Dec 2026)</th><th>Calories / notes</th></tr>
          </thead>
          <tbody>
            <tr><td>Iced Latte</td><td>£4.40–£4.45 in store; £4.55–£4.75 on delivery</td><td>120 kcal; same price as hot</td></tr>
            <tr><td>Iced Cappuccino</td><td>£4.55–£4.75 on delivery</td><td>79 kcal; cold foam top</td></tr>
            <tr><td>Iced Flat White</td><td>£4.55–£4.75 on delivery</td><td>65 kcal; lightest milky pick</td></tr>
            <tr><td>Iced Americano</td><td>Check in store</td><td>Black or white, over ice</td></tr>
            <tr><td>Iced Mocha</td><td>Check in store</td><td>Chocolate, espresso, cold milk</td></tr>
            <tr><td>Iced Chai Latte</td><td>Check in store</td><td>Same band as hot chai</td></tr>
            <tr><td>Iced Matcha Latte</td><td>Around £4.95 in store; £5.15–£5.35 on delivery</td><td>Same band as hot matcha</td></tr>
            <tr><td>Strawberry Coconut Matcha Iced Latte</td><td>£6.15–£6.35 on delivery</td><td>Premium layered matcha</td></tr>
            <tr><td>Strawberry Watermelon &amp; Mint Refresher</td><td>£4.80–£5.10 on delivery</td><td>Fruity, coffee-free cooler</td></tr>
            <tr><td>Peach Iced Tea</td><td>Check in store</td><td>Usually cheapest cold drink</td></tr>
            <tr><td>Coffee Frappé</td><td>Around £5.40 in store; £5.40–£5.60 on delivery</td><td>269 kcal with topping</td></tr>
            <tr><td>Chocolate Fudge, Salted Caramel, Strawberry, Tropical Mango Frappé</td><td>£5.40–£5.60 on delivery</td><td>Blended, whipped topping</td></tr>
          </tbody>
        </table>


        <h2>Iced coffee: the same price as hot, fewer calories</h2>
        <p>
          The single most useful fact on this page is that iced coffee costs the same as the hot
          version at most stores. An iced latte at £4.40 to £4.45 in store matches the hot latte
          penny for penny — our <Link href="/costa-latte-price/">Costa latte price guide</Link>{" "}
          shows the full size ladder — and the iced cappuccino and iced flat white sit in the
          same £4.55 to £4.75 delivery band. What changes is the nutrition. Ice takes up space
          in the cup, so an iced latte carries about 120 kcal against roughly 146 kcal for the
          hot medium, an iced cappuccino about 79 kcal, and an iced flat white just 65 kcal,
          making it one of the lightest milky drinks Costa sells. If you want the coffee hit
          with almost nothing else, an iced Americano, black or white, is the order; we do not
          have a verified price for it, so check the board rather than trusting a number copied
          from another website. Browse the full set in our{" "}
          <Link href="/menu/iced-drinks/">iced drinks category</Link>, and compare the hot
          equivalents before a winter switch on the{" "}
          <Link href="/costa-hot-chocolate-menu/">Costa hot chocolate menu</Link>.
        </p>
        <p>
          Milk swaps work exactly as they do on hot drinks. Soya milk is free, while oat and
          coconut usually add about 45p per drink, a charge that quietly turns a £4.45 iced
          latte into a near-£4.90 one. Our <Link href="/costa-vegan-menu/">Costa vegan menu</Link>{" "}
          explains which cold drinks can genuinely be made dairy-free and which chocolate sauces
          rule that out. Cup sizes matter more with ice than without, because a bigger cup can
          simply mean more ice; our <Link href="/costa-cup-sizes/">Costa cup sizes guide</Link>{" "}
          breaks down what each size actually holds before you pay to size up.
        </p>

        <h2>Frappés: blended drinks that eat like dessert</h2>
        <p>
          Frappés are Costa&apos;s blended iced drinks, finished with a whipped topping, and
          older menus called them Frostinos — a name plenty of regulars still use at the till.
          The core flavours we track are coffee, chocolate fudge, salted caramel, strawberry and
          tropical mango, all at £5.40 to £5.60 on delivery listings checked in December 2026,
          with the coffee frappé around £5.40 in store. Seasonal versions rotate through the
          year, so the board may show a flavour this page does not; our{" "}
          <Link href="/costa-seasonal-drinks/">Costa seasonal drinks guide</Link> tracks those
          rotations, and the <Link href="/menu/frappes/">frappés category</Link> lists the
          current core range with photos.
        </p>
        <p>
          Treat a frappé as a dessert, not a coffee. A coffee frappé carries about 269 kcal,
          which is close to a cookie and not far off a slice of cake from the{" "}
          <Link href="/costa-cakes-menu/">Costa cakes menu</Link>. That is fine when it is the
          treat you came for; it is a surprise when you ordered it thinking it was just a cold
          latte. If the blended texture is what you want with a smaller bill, watch the{" "}
          <Link href="/costa-deals/">Costa deals guide</Link> for frappé promotions, and remember
          every handcrafted drink earns the same single{" "}
          <Link href="/costa-club/">Costa Club</Link> Bean whether it costs £1.95 or £5.60 — a
          point our <Link href="/cheapest-costa-drinks/">cheapest Costa drinks guide</Link>{" "}
          uses to rank the whole menu by value. For the full calorie picture across hot and
          cold drinks, see <Link href="/costa-calories/">Costa calories</Link>.
        </p>

        <h2>Refreshers, coolers and iced teas</h2>
        <p>
          The coffee-free corner of the cold menu is where summer queues form. The Strawberry
          Watermelon &amp; Mint Refresher, alongside mango and passion fruit and red summer
          berries style coolers, sat at £4.80 to £5.10 on delivery in December 2026 — a little
          above an iced latte, well below a frappé. Peach iced tea is usually the cheapest cold
          drink on the menu after bottled water, which makes it the smart order on a hot day
          when you want something cold rather than something caffeinated; its price varies
          enough by store that we would rather you check the board than quote a figure we have
          not verified. Iced chai and iced matcha sit in the same price bands as their hot
          versions, and the iced matcha in particular has become a year-round drink since the{" "}
          <Link href="/costa-matcha-latte/">Costa matcha latte</Link> reached every UK store in
          January 2026 at £4.95 in store.
        </p>
        <p>
          At the very top of the cold menu sits the Strawberry Coconut Matcha Iced Latte at
          £6.15 to £6.35 on delivery. It layers strawberry and coconut flavours under matcha and
          photographs beautifully, but it costs about £1.70 more than a plain iced latte and
          roughly £1.20 more than a plain iced matcha, so know what you are paying for: the
          layers, not extra caffeine. Seasonal cold drinks can cost more still — the Gingerbread
          Iced Matcha on the <Link href="/costa-christmas-menu/">Costa Christmas menu</Link>{" "}
          started from £5.35 in store and reached £6.25 to £6.45 on delivery. If you are
          weighing Costa against the other big chain before committing to a £6 cold drink, our{" "}
          <Link href="/costa-vs-starbucks-prices/">Costa vs Starbucks prices</Link> comparison
          puts the two menus side by side.
        </p>

        <h2>Which iced drink should you actually order?</h2>
        <p>
          Match the drink to the job. For a working morning when you want caffeine without a
          sugar crash, the iced flat white at about 65 kcal or a black iced Americano is the
          disciplined choice, and the iced latte at 120 kcal is the comfortable middle ground
          most people land on. For a hot afternoon when coffee is the last thing you want, a
          refresher at £4.80 to £5.10 on delivery or a peach iced tea gives you cold and fruity
          without the caffeine, and both pair well with a sandwich from the lunch cabinet. For a
          treat that replaces dessert, that is the frappé&apos;s whole purpose: order the coffee
          or salted caramel version, enjoy the whipped topping, and skip the cake you would
          otherwise have added. And for the drink you buy partly to look at, the strawberry
          coconut matcha is the one — just order it knowing it costs about £1.70 more than a
          plain iced latte on delivery, so it stays an occasional pleasure rather than a daily
          habit. Whichever you choose, asking for less ice is a reasonable request that many
          stores will honour, and it quietly gets you more drink for the same money; asking for
          an extra shot, by contrast, adds cost, so check the till before you commit to it as a
          routine.
        </p>

        <h2>Ordering smart: delivery markups and price rises</h2>
        <p>
          The gap between channels is consistent enough to plan around. An iced latte that costs
          £4.40 to £4.45 at the counter is £4.55 to £4.75 on a delivery app before fees, and
          frappés and premium matcha drinks stretch further. Our{" "}
          <Link href="/costa-delivery/">Costa delivery guide</Link> explains how app pricing and
          fees stack, and why ordering ahead for collection is usually the cheaper habit. Cold
          drinks also travel better than hot food, but a frappé still melts on a long rider
          journey, so the blended drinks are the ones most worth collecting yourself.
        </p>
        <p>
          Prices on this page were checked on 15 December 2026 and they will move. Matcha rose
          20p in October 2026, which is why pages still showing £4.75 are out of date, and our{" "}
          <Link href="/costa-price-increase/">Costa price increase tracker</Link> records each
          rise as it lands so you can tell a current price from a stale one. There is no standard{" "}
          <Link href="/costa-student-discount/">Costa student discount</Link> to soften a daily
          iced latte habit, and a <Link href="/costa-express-menu/">Costa Express machine</Link>{" "}
          cannot make these drinks at all, so the savings levers here are free soya milk, Club
          Beans, and collecting instead of delivery. Paying for a friend&apos;s round? A{" "}
          <Link href="/costa-gift-card/">Costa gift card</Link> covers iced drinks just as it
          covers hot ones. Find your nearest store with our{" "}
          <Link href="/costa-coffee-near-me/">Costa near me guide</Link>, pair your drink with
          lunch from the <Link href="/costa-toasties-menu/">Costa toasties menu</Link>, and check
          allergen details in the <Link href="/costa-allergen-menu/">allergen guide</Link>{" "}
          before ordering if milk is a medical issue rather than a preference.
        </p>

        <Faq faqs={faqs} />
        <p>
          Checked 15 December 2026. Prices vary by store and channel, seasonal flavours rotate,
          and your store board is always the final word. See our{" "}
          <Link href="/faq/">FAQs</Link> and <Link href="/blog/">blog</Link> for updates, and the{" "}
          <Link href="/costa-food-menu/">Costa food menu</Link> for something to eat alongside
          your drink.
        </p>
      </GuideShell>
    </>
  );
}

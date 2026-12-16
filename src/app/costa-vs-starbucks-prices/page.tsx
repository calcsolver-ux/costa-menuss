import Link from "next/link";
import { GuideShell, Faq, ItemCard, JsonLd } from "@/components/ui";
import { pageMeta, faqSchema, breadcrumbSchema } from "@/lib/seo";
import { ITEMS } from "@/data/menu";

export const metadata = pageMeta({
  title: "Costa vs Starbucks Prices UK 2026: Fair Basket Compared",
  description:
    "Costa vs Starbucks prices compared fairly: a dated Costa basket checked 15 Dec 2026, dated Starbucks UK guide and delivery prices. The channel decides the winner.",
  path: "/costa-vs-starbucks-prices/",
});

const faqs = [
  { q: "Is Costa cheaper than Starbucks in the UK?", a: "It depends on the channel. On November 2026 UK in-store guide prices a Starbucks Tall latte (355ml) was about £3.95 against a Costa medium latte (352ml) at £4.40-£4.45 in store, so Starbucks was cheaper at the counter. On delivery it flips: Costa medium latte £4.55-£4.75 against Starbucks latte £4.85-£5.00 at named Coventry and Birmingham stores on Deliveroo. Starbucks publishes no national price list, so your branch may differ." },
  { q: "How much is a medium latte at Costa?", a: "A medium Costa latte was £4.40 to £4.45 in store and £4.55 to £4.75 on delivery apps in checks dated 15 December 2026. The medium serving is listed at 352ml. Compare it only with a Starbucks drink of a stated similar size, bought through the same channel." },
  { q: "What is the cheapest coffee at Costa?", a: "An espresso at £1.95 to £2.45 in store is the cheapest coffee on our Costa list, followed by an Americano at £3.80 to £4.20 in store. A Costa Express machine drink at £2.20 to £2.95 is cheaper than a cafe latte, but it is a machine price, not a like-for-like cafe price." },
  { q: "Does Costa charge extra for plant milk?", a: "Soya milk is free at Costa. Oat and coconut milk usually add about 45p per drink, checked December 2026. Any fair Costa vs Starbucks basket must add the same milk choice on both sides, and the Starbucks charge needs checking in store because we hold no verified figure." },
  { q: "Why do Costa prices vary between stores?", a: "Costa has no single national price list in the material we checked. London, stations, airports, franchise stores and delivery apps can all charge more than a typical high-street store, which is why every price on this page is labelled by channel and date." },
  { q: "How do I compare Costa and Starbucks fairly myself?", a: "Pick the same drink, the closest stated size, the same milk and extras, the same channel (counter or delivery), and two branches in the same area on the same day. Write down both board prices and the date. Comparing a Costa delivery price with a Starbucks counter price, or a small with a large, proves nothing." },
  { q: "Are seasonal drinks included in the basket?", a: "No. Seasonal drinks carry a premium and change through the year, so they would distort a core basket. Costa Christmas lattes started from £4.55 for a small in store in December 2026; treat festive drinks as a separate, dated comparison." },
];

const crumbs = [
  { name: "Home", href: "/" },
  { name: "Costa vs Starbucks Prices", href: "/costa-vs-starbucks-prices/" },
];

export default function Page() {
  const picks = ITEMS.filter((i) =>
    ["latte", "cappuccino", "flat-white", "americano", "iced-latte", "matcha-latte"].includes(i.slug),
  );
  return (
    <>
      <JsonLd data={faqSchema(faqs)} />
      <JsonLd data={breadcrumbSchema(crumbs.map((c) => ({ name: c.name, path: c.href })))} />
      <GuideShell
        title="Costa vs Starbucks Prices in the UK (December 2026)"
        intro="Costa vs Starbucks is the comparison everyone asks for and most pages fake. Our research holds dated Costa prices checked 15 December 2026, against dated Starbucks UK guide and delivery prices — and the honest result: Starbucks is cheaper at the counter, Costa is cheaper on delivery."
        crumbs={crumbs}
      >
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src="/images/items/latte.webp" alt="Costa menus UK — medium latte for a Costa vs Starbucks price comparison" width={1200} height={675} className="w-full rounded-2xl object-cover" />
        <h2>The short answer: the channel decides the winner</h2>
        <p>
          Is Costa cheaper than Starbucks? Split by channel, there is now a dated answer. At
          the counter, November 2026 UK menu-guide prices put a Starbucks Tall latte (355ml) at
          about £3.95, against a Costa medium latte (352ml) at £4.40 to £4.45 in store in our
          15 December 2026 checks — near-identical sizes, and Starbucks about 45p cheaper. On
          delivery apps the result flips: the Costa medium latte was £4.55 to £4.75 delivered,
          while a Starbucks latte on Deliveroo was £4.85 at Coventry Broadgate and £5.00 at
          Birmingham Colmore Row in December 2026 listings. Two cautions keep this honest.
          Starbucks publishes no national price list — every store sets its own prices, and
          London, station and airport branches charge more — so the counter figures are typical
          high-street guide prices, not a promise at your branch. And comparing one chain counter
          price with the other delivery price, as most pages do, rigs the result either way.
          Start from our <Link href="/">Costa menu with prices</Link> if you want the wider
          range behind the basket.
        </p>
        <h2>Costa basket items we track</h2>
        <div className="mt-4 grid gap-4 sm:grid-cols-2">
          {picks.map((item) => (
            <ItemCard key={item.slug} item={item} altContext="costa-vs-starbucks-prices" />
          ))}
        </div>

        <h2>The fair basket: both sides priced, by channel</h2>
        <p>
          The basket uses plain, year-round items that both chains sell in some form: core
          coffees, one iced drink, one tea, one toastie-style lunch item and two bakery items.
          Costa prices below were checked on 15 December 2026 and are labelled by channel.
          Starbucks counter prices are November 2026 UK menu-guide prices (Tall 355ml unless
          stated; Starbucks publishes no national list, so branches vary), and Starbucks
          delivery prices are December 2026 Deliveroo listings at named stores. Items we could
          not date on the Starbucks side stay marked check in store.
        </p>
        <table>
          <thead>
            <tr><th>Basket item</th><th>Costa (checked 15 Dec 2026)</th><th>Starbucks</th><th>Fair-comparison note</th></tr>
          </thead>
          <tbody>
            <tr><td>Medium latte</td><td>£4.40–£4.45 in store; £4.55–£4.75 delivery</td><td>Tall (355ml) about £3.95 in store guide; £4.85–£5.00 delivery</td><td>Near-identical sizes: Costa medium 352ml vs Starbucks Tall 355ml</td></tr>
            <tr><td>Medium cappuccino</td><td>£4.40–£4.45 in store; £4.55–£4.75 delivery</td><td>Tall about £3.95 in store guide; £4.85–£5.00 delivery</td><td>Costa medium serving listed at 332ml</td></tr>
            <tr><td>Flat white</td><td>£4.35 in store; £4.55–£4.75 delivery</td><td>Check in store — unverified</td><td>Costa serves one smaller size, about 241ml</td></tr>
            <tr><td>Americano</td><td>£3.80–£4.20 in store; £4.05–£4.25 delivery</td><td>Tall about £3.35 in store guide; £4.45–£4.55 delivery</td><td>State black or with milk on both sides</td></tr>
            <tr><td>Iced latte</td><td>£4.40–£4.45 in store; £4.55–£4.75 delivery</td><td>Tall about £4.05 in store guide; £4.90–£5.05 delivery</td><td>Costa serving listed at 380ml including ice space</td></tr>
            <tr><td>Matcha latte</td><td>£4.95 in store; £5.15–£5.35 delivery</td><td>Check in store — unverified</td><td>Same milk on both sides; see plant-milk charges below</td></tr>
            <tr><td>English breakfast tea</td><td>Around £3.50 in store; £3.49–£3.70 delivery</td><td>Check in store — unverified</td><td>Compare like with like: plain tea, no extras</td></tr>
            <tr><td>Ham &amp; cheese toastie</td><td>Around £4.50 in store; £4.49–£4.60 delivery</td><td>Check in store — unverified</td><td>Closest hot sandwich equivalent; recipes differ</td></tr>
            <tr><td>Blueberry muffin</td><td>Around £3.60 in store; £3.55–£3.75 delivery</td><td>Check in store — unverified</td><td>Bakery items vary most by branch</td></tr>
            <tr><td>Croissant</td><td>£2.90–£3.40 in store; delivery check in store</td><td>Check in store — unverified</td><td>Plain croissant only, not a filled version</td></tr>
          </tbody>
        </table>
        <p>
          Adding the in-store Costa figures gives a basket of roughly £40.80 to £41.85. Treat
          that as a benchmark, not a checkout total: three items are around-prices, the range
          mixes typical stores, and no single branch is guaranteed to charge every figure in it.
          On the four drinks now priced on both sides, Starbucks guide counter prices run about
          35p to 85p below Costa in store, while Costa delivery prices run about 10p to 45p
          below the named Starbucks delivery listings — the channel, not the chain, is doing
          most of the work. The hot chocolate is deliberately left out of the total
          because our Costa data holds a delivery price (£4.70 to £4.90) but no verified in-store
          price; it belongs in our <Link href="/costa-hot-chocolate-menu/">Costa hot chocolate
          menu</Link> guide, and in your own basket only if you price both sides at the counter.
        </p>


        <h2>How a fair Costa vs Starbucks comparison works</h2>
        <p>
          Five rules separate a fair basket from a rigged one. First, same drink: a plain latte
          against a plain latte, not against a flavoured or seasonal special. Second, closest
          stated size: Costa lists a medium latte serving at 352ml, a cappuccino at 332ml and an
          Americano at 340ml, so write down the size each board actually states rather than
          assuming medium means the same volume everywhere — our{" "}
          <Link href="/costa-cup-sizes/">Costa cup sizes guide</Link> explains why serving
          volumes differ by recipe. Third, same channel: counter against counter, or delivery
          app against delivery app with fees included, never one of each. Fourth, same place and
          day: two branches in the same area, priced on the same date, because both chains vary
          prices by location and travel sites charge a premium. Fifth, same customisation: the
          same milk, the same syrups and the same extra shots on both sides, priced in. A basket
          that follows those rules can be re-checked by anyone; a basket that breaks them is
          advertising. Keep the dated note — prices move, and an old comparison quietly becomes
          a false one. Our <Link href="/costa-price-increase/">Costa price increase</Link> guide
          tracks the Costa side of that movement, including the October 2026 rises.
        </p>
        <p>
          Location deserves its own warning. In December 2026 delivery listings, the same medium
          Costa latte appeared at £4.55 in one town and £4.75 in London-area listings, and an
          airport latte was reported at about £5.10. Neither figure was a mistake; they were
          different stores in different channels. The same caution will apply to any Starbucks
          branch you price, especially inside stations, airports and motorway services. If your
          two local branches sit in different kinds of site — one high street, one station
          concourse — say so in your notes, because that difference alone can decide the result.
          Our <Link href="/costa-latte-price/">Costa latte price</Link> page breaks the Costa
          range down by size and channel so you can see how wide it runs before blaming a chain.
        </p>

        <h2>The extras that quietly decide the winner</h2>
        <p>
          Headline drink prices are only the start. At Costa, soya milk is free while oat and
          coconut milk usually add about 45p per drink, checked December 2026. For a daily
          oat-milk drinker that is real money across a month, and it can overturn a small gap in
          base prices — which is why the basket must be priced with your actual milk, and why we
          refuse to guess the Starbucks plant-milk charge. Syrups and extra shots work the same
          way: Costa Club members can spend two Beans on a Swap covering one customisation such
          as a syrup, an extra shot or a dairy alternative, so a loyal Costa customer may pay
          nothing for an extra that a walk-in customer pays for in full. Loyalty cuts both ways
          in any honest comparison. At Costa, ten Beans earn a free drink of any size and a
          reusable cup earns an extra Bean per drink, so a regular with a reusable cup reaches a
          free drink after five drinks. We hold no verified detail of the rival scheme in our
          research, so check its current terms before crediting either side with loyalty savings
          — and only count rewards you would genuinely earn and spend. The{" "}
          <Link href="/costa-club/">Costa Club guide</Link> and{" "}
          <Link href="/costa-deals/">Costa deals guide</Link> set out the Costa mechanics in
          full.
        </p>
        <p>
          Two Costa prices should never enter a cafe-versus-cafe basket. A{" "}
          <Link href="/costa-express-menu/">Costa Express machine</Link> drink at £2.20 to £2.95
          is far cheaper than a cafe latte, but it is a self-service machine in a petrol station
          or supermarket, not a staffed cafe with seats; including it would flatter Costa
          unfairly, just as excluding it from a cheapest-coffee hunt would be silly — see our{" "}
          <Link href="/cheapest-costa-drinks/">cheapest Costa drinks</Link> guide for that
          separate question. Delivery is the mirror image: Costa app prices run above counter
          prices before service and delivery fees, so a delivered Costa latte compared with a
          Starbucks counter latte rigs the result against Costa. Our{" "}
          <Link href="/costa-delivery/">Costa delivery guide</Link> shows the markup; if you
          compare delivery, compare both apps to the same address with fees included.
        </p>

        <h2>Food, iced drinks and seasonal specials</h2>
        <p>
          Food is where baskets get slippery, because a toastie is not a standard unit. The
          Costa ham and cheese toastie at around £4.50 in store and £4.49 to £4.60 on delivery
          is a fair lunch anchor, but the nearest rival sandwich may be bigger, smaller or built
          differently, so note what you actually get. Bakery items such as the blueberry muffin
          and croissant are closer to like-for-like, yet even there sizes vary. Meal deals
          complicate things further: a bundle price only counts if you would buy every item in
          it, at that time of day, at a participating store. Iced drinks belong in the basket
          because they are year-round orders now — the Costa iced latte matches the hot latte at
          £4.40 to £4.45 in store — and our <Link href="/costa-iced-drinks-menu/">Costa iced
          drinks menu</Link> guide covers the colder end of the range. Seasonal drinks stay out
          of the core basket for the opposite reason: they are temporary, premium-priced and
          recipe-led, so a festive latte tells you little about everyday value. Costa Christmas
          lattes started from £4.55 for a small in store in December 2026, with delivery prices
          higher again; compare those separately, in season, using our{" "}
          <Link href="/costa-seasonal-drinks/">Costa seasonal drinks</Link> guide and the{" "}
          <Link href="/costa-christmas-menu/">Costa Christmas menu</Link>.
        </p>

        <h2>Your five-minute worksheet</h2>
        <p>
          To finish this comparison for your own high street, take the ten basket items above,
          visit or check both branches on the same day, and record: the date, each branch
          location, the channel, the stated size, the milk and extras included, and the board
          price. Add each column separately. Then run two sensitivity checks before declaring a
          winner. First, re-price the basket with your real milk choice, because a 45p
          plant-milk charge repeated across several drinks moves the total more than most base
          price gaps. Second, re-price it the way you actually buy — counter, app collection or
          delivery with fees — because channel differences at Costa alone can add pounds to a
          single order. If the totals land within a pound or so, the honest verdict is that
          price does not separate the two for your order, and taste, seating, queue length and
          loyalty should decide. If one side wins clearly on your dated, same-day figures, that
          is a result worth trusting, because you can show your working. Our Starbucks figures
          above are dated guide and named-store delivery prices, not your branch board — the
          five minutes with both boards still beats any website, including this one. For the full Costa range behind every figure here, see
          the <Link href="/costa-drinks-menu/">Costa drinks menu</Link> and{" "}
          <Link href="/costa-food-menu/">Costa food menu</Link>.
        </p>

        <Faq faqs={faqs} />
        <p>
          Costa prices checked 15 December 2026 and labelled by channel; Starbucks counter
          prices are November 2026 UK menu-guide prices and delivery prices are December 2026
          Deliveroo listings at named Coventry and Birmingham stores, checked 16 December 2026.
          Starbucks publishes no national price list, so branch prices vary. Prices change and
          vary by branch, so the board in front of you is the final word. This is an independent
          guide and is not affiliated with Costa Coffee or Starbucks. See our{" "}
          <Link href="/faq/">FAQs</Link> and <Link href="/blog/">blog</Link> for updates.
        </p>
      </GuideShell>
    </>
  );
}

import Link from "next/link";
import { GuideShell, Faq, ItemCard, JsonLd } from "@/components/ui";
import { pageMeta, faqSchema, breadcrumbSchema } from "@/lib/seo";
import { ITEMS } from "@/data/menu";

export const metadata = pageMeta({
  title: "Costa Hot Chocolate Price & Chai Menu UK 2026",
  description:
    "Costa hot chocolate price checked 15 Dec 2026: £4.70–£4.90 on delivery, chai latte £4.55–£4.75, festive variants, calories and why it cannot be dairy-free.",
  path: "/costa-hot-chocolate-menu/",
});

const faqs = [
  { q: "How much is a Costa hot chocolate?", a: "On delivery listings checked 15 December 2026, a Costa hot chocolate was £4.70 to £4.90 before delivery and service fees. We have not verified one national in-store price, because Costa does not publish a national price list and stores vary, so check the board in your store." },
  { q: "How much is a Costa chai latte?", a: "A chai latte was £4.55 to £4.75 on delivery listings checked 15 December 2026, with 208 kcal in a medium. In-store prices vary by branch, so check the board or the app for your store before ordering." },
  { q: "Can Costa hot chocolate be made dairy-free or vegan?", a: "No. The chocolate sauce itself contains milk, so swapping the steamed milk for soya, oat or coconut does not make a hot chocolate dairy-free. The same applies to the white hot chocolate and the mocha. Choose a latte-style drink with soya milk instead, and check our vegan menu guide." },
  { q: "Does Costa sell a white hot chocolate?", a: "Yes, White Hot Chocolate is on the official UK menu list we checked. We have not verified a current price or calorie figure for it, so check in store rather than trusting a single figure copied between websites." },
  { q: "What festive hot chocolates does Costa sell in 2026?", a: "The Christmas 2026 range, launched 22 October 2026 while stocks last, includes Terry's Chocolate Orange Hot Chocolate from £4.95 for a small in store, Black Forest Hot Chocolate from £4.70 for a small, and the new Ultimate Yule Brownie Hot Chocolate from £4.70 for a small." },
  { q: "Can I get hot chocolate from a Costa Express machine?", a: "Yes, hot chocolate is part of the standard Express machine range. Regular machine drinks were £2.20 to £2.95 at most machines checked, but the host site sets the price, so check the screen. Chai is not something to assume at a machine; check the menu on screen." },
  { q: "Is Costa whipped cream vegan?", a: "Normal whipped cream is not vegan. Light Whip is vegan, so ask for that by name where a whipped topping is offered. It does not rescue a hot chocolate, though, because the chocolate sauce already contains milk." },
];

const crumbs = [
  { name: "Home", href: "/" },
  { name: "Costa Hot Chocolate & Chai Menu", href: "/costa-hot-chocolate-menu/" },
];

export default function Page() {
  const picks = ITEMS.filter((i) =>
    ["hot-chocolate", "chai-latte", "mocha", "terrys-chocolate-orange-hot-chocolate", "black-forest-hot-chocolate"].includes(i.slug),
  );
  return (
    <>
      <JsonLd data={faqSchema(faqs)} />
      <JsonLd data={breadcrumbSchema(crumbs.map((c) => ({ name: c.name, path: c.href })))} />
      <GuideShell
        title="Costa Hot Chocolate Price and Chai Menu UK 2026"
        intro="The Costa hot chocolate price was £4.70 to £4.90 on delivery listings checked 15 December 2026, and a chai latte was £4.55 to £4.75 on delivery. In-store prices vary by branch, and one warning matters more than the price: Costa hot chocolate cannot be made dairy-free, however you order it."
        crumbs={crumbs}
      >
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src="/images/items/hot-chocolate.webp" alt="Costa menus UK — hot chocolate and chai latte with UK prices" width={1200} height={675} className="w-full rounded-2xl object-cover" />
        <h2>Hot chocolate and chai picks we track</h2>
        <div className="mt-4 grid gap-4 sm:grid-cols-2">
          {picks.map((item) => (
            <ItemCard key={item.slug} item={item} altContext="costa-hot-chocolate-menu" />
          ))}
        </div>

        <h2>Costa hot chocolate and chai prices at a glance</h2>
        <p>
          Costa does not publish one national price list, which is why websites disagree about
          what a hot chocolate costs. The honest answer labels the channel. The table below uses
          prices checked on 15 December 2026: delivery figures come from December 2026 app
          listings and exclude delivery and service fees, festive in-store figures are
          &ldquo;from&rdquo; prices for a small drink, and anything we have not verified says
          check in store rather than guessing. A medium hot chocolate has 252 kcal and a medium
          chai latte 208 kcal. For the full range behind these two drinks, see our{" "}
          <Link href="/">Costa menu with prices</Link> and the{" "}
          <Link href="/costa-drinks-menu/">Costa drinks menu</Link>.
        </p>
        <table>
          <thead>
            <tr><th>Drink</th><th>Channel</th><th>Price (checked 15 Dec 2026)</th><th>Calories</th></tr>
          </thead>
          <tbody>
            <tr><td>Hot Chocolate</td><td>Delivery apps</td><td>£4.70–£4.90</td><td>252 kcal (medium)</td></tr>
            <tr><td>Hot Chocolate</td><td>In store</td><td>Check in store — varies by branch</td><td>252 kcal (medium)</td></tr>
            <tr><td>White Hot Chocolate</td><td>In store / delivery</td><td>Check in store — not verified</td><td>Check in store</td></tr>
            <tr><td>Chai Latte</td><td>Delivery apps</td><td>£4.55–£4.75</td><td>208 kcal (medium)</td></tr>
            <tr><td>Chai Latte</td><td>In store</td><td>Check in store — varies by branch</td><td>208 kcal (medium)</td></tr>
            <tr><td>Mocha (coffee and chocolate)</td><td>In store</td><td>Around £4.90</td><td>279 kcal (medium)</td></tr>
            <tr><td>Mocha</td><td>Delivery apps</td><td>£4.90–£5.20</td><td>279 kcal (medium)</td></tr>
            <tr><td>Terry&apos;s Chocolate Orange Hot Chocolate</td><td>In store, small / delivery</td><td>From £4.95 / £5.45–£6.00</td><td>343 kcal</td></tr>
            <tr><td>Black Forest Hot Chocolate</td><td>In store, small / delivery</td><td>From £4.70 / £5.65–£5.75</td><td>Check in store</td></tr>
            <tr><td>Ultimate Yule Brownie Hot Chocolate</td><td>In store, small</td><td>From £4.70</td><td>Check in store</td></tr>
            <tr><td>Hot chocolate at Costa Express</td><td>Express machine, regular</td><td>£2.20–£2.95 at most machines</td><td>Check machine screen</td></tr>
          </tbody>
        </table>
        <p>
          Two patterns stand out. First, chai sits in the same delivery band as a latte, while hot
          chocolate sits a little above it. Second, delivery is never the cheap route: festive
          hot chocolates on apps ran well above their small in-store from-prices before fees, so
          collecting in store or using Click and Collect at a participating store usually wins.
          Our <Link href="/costa-delivery/">Costa delivery guide</Link> explains the markup, and
          our <Link href="/cheapest-costa-drinks/">cheapest Costa drinks guide</Link> shows where
          these drinks sit against an espresso, a tea and an Express machine.
        </p>


        <h2>The classic hot chocolate, and the white version</h2>
        <p>
          The standard hot chocolate is the warm, sweet, coffee-free option most people mean when
          they search for the Costa hot chocolate price. At £4.70 to £4.90 on delivery and 252 kcal
          in a medium, it costs a little more than a chai latte and carries more calories than a
          medium latte. There is also a White Hot Chocolate on the official UK menu list. We have
          not verified a current white hot chocolate price or calorie count, and older guides
          disagree, so treat any single figure you see elsewhere with suspicion and check the
          board in your store. The same caution applies to size steps: Costa&apos;s older size
          names are Primo, Medio and Massimo for small, medium and large, and going large usually
          adds about 35p on eligible drinks, but the exact hot chocolate step is a board check,
          not something to assume. Our planned <Link href="/costa-cup-sizes/">Costa cup sizes
          guide</Link> will unpick the naming properly; until then, order the size by the name on
          your store&apos;s board.
        </p>
        <p>
          Children are not forgotten: the Milk Babyccino — warm frothed milk with a chocolate
          dusting and no coffee — is on the menu, but published price reports conflict, so ask at
          the till rather than budgeting from a website figure. If chocolate with coffee sounds
          better, the mocha at around £4.90 in store is the bridge drink, and our{" "}
          <Link href="/costa-latte-price/">latte price guide</Link> shows how the coffee side of
          the board is priced. Pair either with something from the{" "}
          <Link href="/costa-cakes-menu/">Costa cakes menu</Link> and check the afternoon bundle
          in our <Link href="/costa-deals/">Costa deals guide</Link>, which has paired cake with
          coffee from £5.49 at participating stores.
        </p>

        <h2>Chai latte: warmth without coffee</h2>
        <p>
          A chai latte blends black tea, warm spices and steamed milk. It is the order for anyone
          who wants spice and warmth without coffee, and at £4.55 to £4.75 on delivery with 208
          kcal in a medium it undercuts the hot chocolate on both price and calories. An Iced Chai
          Latte is also on the official menu list for warmer days; our{" "}
          <Link href="/costa-iced-drinks-menu/">Costa iced drinks menu</Link> covers the cold
          side, and the sensible advice is to check the app for your store&apos;s iced chai price
          rather than assuming it matches the hot version to the penny. Tea drinkers who want to
          spend less should look at the plain teas instead: English Breakfast, Earl Grey, green,
          mint and fruit infusions cost about £3.50 in store, which is why tea features in our{" "}
          <Link href="/cheapest-costa-drinks/">cheapest drinks guide</Link> as the quiet bargain
          of the hot menu.
        </p>
        <p>
          One honest limit on chai: we have not verified whether every part of the chai recipe is
          dairy-free once the steamed milk is swapped, so do not assume a soya or oat chai is
          automatically vegan. Ask the team and check the official allergen information before
          ordering if dairy is the issue. That is different from the hot chocolate, where the
          answer is known and final, as the next section explains.
        </p>

        <h2>Why Costa hot chocolate can never be dairy-free</h2>
        <p>
          This is the most important sentence on the page. Costa hot chocolate cannot be made
          dairy-free or vegan, because the chocolate sauce itself contains milk. Swapping the
          steamed milk for soya, oat or coconut removes only the milk added at the end; the dairy
          already in the sauce stays in the cup. The same impossibility applies to the white hot
          chocolate, the mocha and the Spanish Latte, whose sauces contain milk or condensed milk
          before any milk is steamed. Festive chocolate drinks deserve the same caution: check
          the recipe before assuming a plant-milk swap makes a Terry&apos;s Chocolate Orange,
          Black Forest or Ultimate Yule Brownie hot chocolate vegan. It almost certainly does not.
        </p>
        <p>
          Toppings need the same care. Normal whipped cream is dairy; Light Whip is vegan, so ask
          for it by name where a whipped topping is offered — but remember it cannot rescue a hot
          chocolate whose sauce already contains milk. If you want a genuinely dairy-free warm
          drink, choose a latte-style drink with soya milk, which is free at Costa, while oat and
          coconut usually add about 45p. Our <Link href="/costa-vegan-menu/">Costa vegan menu
          guide</Link> lists what can and cannot be made vegan, and our{" "}
          <Link href="/costa-allergen-menu/">allergen guide</Link> covers shared equipment,
          because no drink made on shared kit is promised allergen-free. Readers asking{" "}
          <Link href="/is-costa-halal/">is Costa halal</Link> should likewise check ingredients
          in store rather than relying on a menu-site summary.
        </p>

        <h2>Festive and seasonal hot chocolates</h2>
        <p>
          Winter is when this menu grows. The Christmas 2026 range launched on 22 October 2026 and
          runs while stocks last, with three hot chocolates: the returning Terry&apos;s Chocolate
          Orange from £4.95 for a small in store (£5.45 to £6.00 on delivery, 343 kcal), the
          returning Black Forest from £4.70 for a small (£5.65 to £5.75 on delivery), and the new
          Ultimate Yule Brownie Hot Chocolate from £4.70 for a small. Notice the size trap: those
          are small from-prices, so a medium in a London or station store will cost more, and
          delivery adds more again before fees. Our{" "}
          <Link href="/costa-christmas-menu/">Costa Christmas menu guide</Link> has the full
          festive table, and our planned <Link href="/costa-seasonal-drinks/">Costa seasonal
          drinks guide</Link> will track rotations such as the Sweet Ube Hot Chocolate that
          appeared in spring 2026 but is not part of the December menu. Seasonal drinks also sit
          above everyday prices generally, which our planned{" "}
          <Link href="/costa-price-increase/">Costa price increase tracker</Link> will put in
          context against the October 2026 rises.
        </p>

        <h2>Paying less: Express machines, Beans and size</h2>
        <p>
          The cheapest Costa hot chocolate is usually not in a shop at all. Hot chocolate is part
          of the standard <Link href="/costa-express-menu/">Costa Express machine</Link> range,
          and regular machine drinks were £2.20 to £2.95 at most machines — roughly half the shop
          world — because the host petrol station, supermarket, hospital or university sets the
          price. Check the screen before you tap, because captive locations charge more, and do
          not assume chai is on the machine menu. Express drinks earn{" "}
          <Link href="/costa-club/">Costa Club Beans</Link>, but free-drink rewards can only be
          redeemed in shops, so earn at the machine and spend at the counter.
        </p>
        <p>
          In store, every handcrafted drink earns 1 Bean whatever its size or price, a reusable
          cup earns an extra Bean, and 10 Beans earn a free drink of any size — so five reusable-cup
          drinks can earn the reward. Two Beans can instead buy a Swap, one customisation such as
          a dairy alternative, but never waste a Swap on soya milk, which is free, and no Swap can
          make a hot chocolate dairy-free. Ordering a smaller size is the other quiet saving: on
          a latte the small-to-medium jump can pass £1, so check the hot chocolate and chai size
          steps on your board before defaulting to medium. Students should not budget for a
          percentage off, as our <Link href="/costa-student-discount/">student discount
          guide</Link> explains there is no standard student discount. Find a branch via our{" "}
          <Link href="/costa-coffee-near-me/">Costa near me guide</Link>, and compare the wider
          board on the <Link href="/menu/hot-drinks/">hot drinks category</Link> and{" "}
          <Link href="/costa-food-menu/">food menu</Link>, including a toastie from the{" "}
          <Link href="/costa-toasties-menu/">Costa toasties menu</Link> if lunch is the plan.
        </p>

        <Faq faqs={faqs} />
        <p>
          Prices checked 15 December 2026 and labelled by channel; they vary by store and can
          change without notice. Confirm at the till or in the app, check the official allergen
          information if you have an allergy, and see our <Link href="/faq/">FAQs</Link> and{" "}
          <Link href="/blog/">blog</Link> for updates. This is an independent guide and is not
          affiliated with Costa Coffee.
        </p>
      </GuideShell>
    </>
  );
}

import Link from "next/link";
import { GuideShell, Faq, JsonLd, ItemCard } from "@/components/ui";
import { pageMeta, faqSchema, breadcrumbSchema } from "@/lib/seo";
import { ITEMS } from "@/data/menu";

export const metadata = pageMeta({
  title: "Costa Express Menu Prices UK December 2026 | From £2.20",
  description:
    "Costa Express menu prices checked 15 December 2026: regular machine drinks £2.20–£2.95, half the shop price. Beans rules, locations and honest ranges.",
  path: "/costa-express-menu/",
});

const FAQS = [
  { q: "How much is a Costa Express latte?", a: "Most machines charge £2.20 to £2.95 for a regular drink, with one September 2026 check finding a machine latte at about £2.60. The host site sets the price, so your machine may differ." },
  { q: "Is Costa Express the same coffee as the shop?", a: "Yes. Machines use the same Mocha Italia blend as Costa shops. The difference is the format: no barista, no seating, and a much smaller menu." },
  { q: "Can I use my free Costa drink at an Express machine?", a: "No. Express drinks earn Costa Club Beans, but free-drink rewards can only be redeemed in Costa shops." },
  { q: "Does Costa Express sell tea?", a: "Yes. Tea was added to Costa Express machines in spring 2026. A machine that has not been updated yet may still show coffee and hot chocolate only." },
  { q: "Where are Costa Express machines?", a: "In petrol stations, supermarkets, hospitals, universities and workplaces — more than 10,000 across the UK. Many are available 24 hours, even when the nearest Costa shop is closed." },
  { q: "Why does one website say a Costa Express latte costs £4.80?", a: "That figure is a shop reference price placed on a machine page. Real machine prices checked for this guide were £2.20 to £2.95 for regular drinks." },
];

const CRUMBS = [
  { name: "Home", href: "/" },
  { name: "Costa Express Menu", href: "/costa-express-menu/" },
];

export default function Page() {
  const cards = ITEMS.filter((i) =>
    ["latte", "cappuccino", "americano", "hot-chocolate"].includes(i.slug),
  );
  return (
    <GuideShell title="Costa Express Menu Prices in the UK (December 2026)" crumbs={CRUMBS}>
      <JsonLd data={faqSchema(FAQS)} />
      <JsonLd
        data={breadcrumbSchema(CRUMBS.map((c) => ({ name: c.name, path: c.href })))}
      />
      <p>
        A regular drink on the Costa Express menu costs £2.20 to £2.95 at most machines. The same{" "}
        <Link href="/menu/hot-drinks/latte/">latte</Link> in a Costa shop costs about £4.40. That makes the self-serve machine the cheapest Costa coffee in the UK, at roughly half the shop price.
      </p>
      <p>
        Some websites show £4.80 as a Costa Express latte price. That is a shop reference price copied onto a machine page. It is not what machines charge, and this guide will not repeat that mistake.
      </p>
      <p>
        Prices were checked on 15 December 2026. There is no national machine price list, because each host site sets its own prices. So every figure below is an honest range, with the place it came from.
      </p>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src="/images/cat-hot-drinks.webp" alt="Costa coffee menu — hot drinks including latte and cappuccino" width={1200} height={800} loading="lazy" className="mt-4 w-full rounded-2xl object-cover" />

      <div className="mt-6 grid gap-4 sm:grid-cols-2">
        {cards.map((item) => (
          <ItemCard key={item.slug} item={item} altContext="costa-express-menu" />
        ))}
      </div>

      <h2>Costa Express Prices at a Glance</h2>
      <table>
        <thead>
          <tr><th>Where you buy</th><th>Regular latte price</th></tr>
        </thead>
        <tbody>
          <tr><td>Costa Express machine</td><td>£2.20–£2.95</td></tr>
          <tr><td>Costa Express machine (one September 2026 check)</td><td>about £2.60</td></tr>
          <tr><td>Co-op Costa Express machines</td><td>£2.40–£4.15</td></tr>
          <tr><td>Costa shop, high street</td><td>£4.40–£4.45</td></tr>
          <tr><td>Costa at an airport</td><td>about £5.10</td></tr>
          <tr><td>Costa on delivery apps</td><td>£5.30–£5.70 before fees</td></tr>
        </tbody>
      </table>
      <p>
        Read that table again. The machine latte and the <Link href="/costa-delivery/">delivery</Link> latte use the same Mocha Italia blend. One costs about £2.60. The other can pass £5.70 before fees are even added.
      </p>
      <p>
        Over a working month, one machine coffee a day instead of a shop latte saves roughly £36. Against delivery prices, the saving passes £60. Few money tips in coffee are this simple.
      </p>

      <h2>What Is Costa Express?</h2>
      <p>
        Costa Express is Costa&apos;s self-serve coffee bar. You pick your drink on a touchscreen, the machine grinds fresh beans, steams real milk, and fills your cup in under a minute. No barista, no queue, no name called out wrong.
      </p>
      <p>
        There are more than 10,000 Costa Express machines across the UK. You will find them in petrol stations, supermarkets, hospitals, universities and workplaces. Many run around the clock, long after the nearest Costa shop has closed.
      </p>
      <p>
        The beans are the same Mocha Italia blend used in Costa shops. That is the whole point of the format: shop coffee, without the shop rent, staffing and seating costs built into the price.
      </p>

      <h2>What Drinks Does the Costa Express Menu Have?</h2>
      <p>
        The core machine menu covers the drinks most people order. Expect <Link href="/menu/hot-drinks/latte/">latte</Link>, <Link href="/menu/hot-drinks/cappuccino/">cappuccino</Link>, <Link href="/menu/hot-drinks/americano/">Americano</Link>, <Link href="/menu/hot-drinks/flat-white/">flat white</Link>, <Link href="/menu/hot-drinks/mocha/">mocha</Link>, <Link href="/menu/hot-drinks/espresso/">espresso</Link> and <Link href="/menu/hot-drinks/hot-chocolate/">hot chocolate</Link> as standard. Syrups and extra shots are offered on many machines.
      </p>
      <p>
        Tea joined Costa Express machines in spring 2026. That closed a long-standing gap, because tea drinkers previously had no machine option at all. If your local machine still shows no tea, it may not have been updated yet.
      </p>
      <p>
        Do not expect the full shop range. <Link href="/menu/iced-drinks/">Iced drinks</Link>, <Link href="/menu/frappes/">Frappés</Link>, refreshers, <Link href="/costa-matcha-latte/">matcha</Link> specials and <Link href="/costa-christmas-menu/">Christmas drinks</Link> are shop products. A machine cannot blend ice or whip a topping, so those drinks stay behind the counter.
      </p>
      <p>
        Food is not part of Costa Express either. The machine sells drinks only. Any <Link href="/menu/breakfast/croissant/">croissant</Link> or sandwich beside it belongs to the petrol station or supermarket hosting the machine, at that shop&apos;s prices.
      </p>

      <h2>Why Machine Prices Change From Place to Place</h2>
      <p>
        Costa does not set one price for every machine. The host site — the petrol station, supermarket, hospital or university — sets the prices on its own machine. That is why no honest guide can give you one exact figure.
      </p>
      <p>
        Most regular drinks land between £2.20 and £2.95. Co-op machines have been listed wider, at £2.40 to £4.15, depending on drink and size. Captive places with no rival coffee nearby tend to charge the most.
      </p>
      <p>
        <Link href="/costa-deals/">Promotions</Link> appear too. Co-op machines ran £1 Friday drinks in October 2026. Offers like that come from the host retailer, not from Costa, so they start and end without much warning.
      </p>
      <p>
        The screen price is always the final word. Check it before you tap your card, especially at motorway services and hospitals, where a tired traveller is a captive customer.
      </p>

      <h2>Costa Express and Costa Club Beans</h2>
      <p>
        Here is the rule most people get wrong. Costa Express drinks earn <Link href="/costa-club/">Costa Club Beans</Link>. Scan the app at the machine and your drink counts, just like a shop drink.
      </p>
      <p>
        But you cannot spend a free-drink reward at a machine. Rewards are redeemed in Costa shops only. Earn at the machine all month, then enjoy the free drink at a counter.
      </p>
      <p>
        The maths is strong. Ten Beans earn a free handcrafted drink in store. A reusable cup earns an extra Bean per drink in shops, so five shop drinks can earn the reward. Machine drinks still earn one Bean each.
      </p>
      <p>
        Beans expire after 12 months without activity, and free-drink rewards expire three months after they are issued. Check the app before a reward quietly disappears.
      </p>

      <h2>Machine or Shop: Which Should You Choose?</h2>
      <p>
        Choose the machine for your daily coffee. A latte, cappuccino or Americano at £2.20 to £2.95 beats every shop and delivery price in this guide. It is fast, it is everywhere, and it earns Beans.
      </p>
      <p>
        Choose the shop for everything a machine cannot do. Iced drinks, Frappés, matcha, seasonal specials, <Link href="/costa-food-menu/">food</Link>, a seat, wifi, and spending your free-drink reward all need a real Costa store. Find one with our <Link href="/costa-coffee-near-me/">Costa Coffee near me</Link> guide.
      </p>
      <p>
        Choose delivery last. At £5.30 to £5.70 before fees for a latte that costs about £2.60 from a machine, delivery is paying double for the same blend, plus a wait.
      </p>
      <p>
        One honest limit: machine quality depends on cleaning and fresh milk. A well-kept machine makes a genuinely good latte. A neglected one does not. If a machine looks dirty, walk to the next one.
      </p>

      <h2>Calories at Costa Express</h2>
      <p>
        Machine drinks use the same recipes as shop drinks, so shop calorie figures are your best guide. A medium latte with semi-skimmed milk has 146 calories. A cappuccino has 140, an Americano 18, and a mocha 279.
      </p>
      <p>
        Size and milk move those numbers a lot. A latte made with skimmed milk drops to 105 calories, while whole milk pushes it to 204. Syrups and hot chocolate add more again.
      </p>
      <p>
        For full tables by size and milk, see our <Link href="/costa-calories/">Costa calories guide</Link>. If you have an <Link href="/costa-allergen-menu/">allergy</Link>, check Costa&apos;s official nutrition information and treat shared machine parts with the same care as a shop counter.
      </p>

      <Faq faqs={FAQS} />

      <h2>Final Words</h2>
      <p>
        The Costa Express menu is the cheapest way to drink Costa coffee in the UK. Regular drinks cost £2.20 to £2.95, about half the shop price, from more than 10,000 machines that never really close.
      </p>
      <p>
        Use machines for daily coffee and Beans. Use shops for iced drinks, food, seasonal specials and your free reward. Skip delivery prices unless convenience is worth paying double.
      </p>
      <p>
        Prices were checked on 15 December 2026. Host sites set machine prices and can change them at any time, so the screen in front of you is the final word. This is an independent guide and is not affiliated with Costa Coffee.
      </p>
      <p>
        See the full <Link href="/">Costa menu with prices</Link> for shop and delivery prices, the <Link href="/costa-drinks-menu/">Costa drinks menu</Link> for the full range, and Costa&apos;s official site for live menu and allergen information.
      </p>
    </GuideShell>
  );
}

import Link from "next/link";
import { GuideShell, Faq, JsonLd, ItemCard } from "@/components/ui";
import { pageMeta, faqSchema, breadcrumbSchema } from "@/lib/seo";
import { CATEGORIES, ITEMS } from "@/data/menu";

export const metadata = pageMeta({
  title: "Costa Coffee Near Me UK | Locations & Opening Hours",
  description:
    "Find Costa Coffee near you in the UK: around 2,700 stores, drive-thrus, Express machines, opening hours, why prices differ and what to check first.",
  path: "/costa-coffee-near-me/",
});

const FAQS = [
  { q: "What time does Costa open?", a: "It depends on the store. High-street shops follow shopping hours, drive-thrus often open earlier, and in-store cafés follow the host shop. Check your store on the official locator for today's Costa opening hours." },
  { q: "How many Costa stores are in the UK?", a: "Around 2,700, making Costa the UK's largest coffee-shop chain. There are also more than 10,000 Costa Express machines in petrol stations, supermarkets, hospitals and universities." },
  { q: "Why is my local Costa more expensive?", a: "Location and store type. Central London, stations, airports, motorway services and hospitals charge more, and franchise stores set their own prices. The same latte ranged from £4.55 to £4.75 across towns in December 2026." },
  { q: "Can I use Costa Club rewards everywhere?", a: "Rewards work in participating Great Britain stores. Express machines earn Beans but cannot redeem them, and Northern Ireland arrangements differ, so check before you travel." },
  { q: "Does every Costa have a drive-thru?", a: "No. Drive-thrus sit mainly on retail parks and main roads. The official locator shows which stores have one." },
];

const CRUMBS = [
  { name: "Home", href: "/" },
  { name: "Costa Coffee Near Me", href: "/costa-coffee-near-me/" },
];

export default function Page() {
  const cards = ITEMS.filter((i) =>
    ["latte", "cappuccino", "pork-sausage-bap", "ham-cheese-toastie"].includes(i.slug),
  );
  return (
    <GuideShell title="Costa Coffee Near Me: UK Locations and Opening Hours (December 2026)" crumbs={CRUMBS}>
      <JsonLd data={faqSchema(FAQS)} />
      <JsonLd
        data={breadcrumbSchema(CRUMBS.map((c) => ({ name: c.name, path: c.href })))}
      />
      <p>
        Looking for a Costa Coffee near you? There are around 2,700 Costa stores in the UK, plus more than 10,000 <Link href="/costa-express-menu/">Costa Express machines</Link> in petrol stations, supermarkets, hospitals and universities. Most towns have one. Many have several.
      </p>
      <p>
        But here is the catch most pages never mention: not every Costa is the same. A high-street shop, a motorway services counter and a machine in a petrol station charge different prices and keep different hours. Your <Link href="/menu/hot-drinks/latte/">latte</Link> can cost £4.40 in one place and £5.10 in another.
      </p>
      <p>
        This guide explains the store types, why hours and prices change, and how to check your nearest Costa before you travel. Details were checked on 15 December 2026.
      </p>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src="/images/hero.webp" alt="Costa menus UK — Costa Coffee store counter" width={1200} height={800} loading="lazy" className="mt-4 w-full rounded-2xl object-cover" />

      <h2>How Many Costa Stores Are There in the UK?</h2>
      <p>
        Costa is the UK&apos;s largest coffee-shop chain by store count, with around 2,700 outlets. Counts vary a little by source, because stores open and close through the year. London alone has around 200.
      </p>
      <p>
        On top of the shops, more than 10,000 Costa Express self-serve machines pour the same Mocha Italia blend. You will find them in petrol stations, supermarkets, hospitals and universities, often where a full shop would never fit.
      </p>
      <p>
        Costa started in London in 1971 and is now owned by The Coca-Cola Company. That scale is why a Costa turns up in places other chains skip.
      </p>

      <div className="mt-6 grid gap-4 sm:grid-cols-2">
        {cards.map((item) => (
          <ItemCard key={item.slug} item={item} altContext="costa-coffee-near-me" />
        ))}
      </div>

      <h2>The Different Types of Costa Store</h2>
      <table>
        <thead>
          <tr><th>Store type</th><th>Where you find it</th><th>What to expect</th></tr>
        </thead>
        <tbody>
          <tr><td>High-street store</td><td>Town and city centres</td><td>Full menu, seating, typical prices</td></tr>
          <tr><td>Drive-thru</td><td>Retail parks and main roads</td><td>Order from your car, often longer hours</td></tr>
          <tr><td>Retail park store</td><td>Shopping parks</td><td>Full menu, parking outside</td></tr>
          <tr><td>Station, airport, motorway</td><td>Travel hubs and services</td><td>Higher prices, hours follow the hub</td></tr>
          <tr><td>In-store café</td><td>Inside Sainsbury&apos;s and Next</td><td>Café inside the shop, hours follow the shop</td></tr>
          <tr><td>Costa Express machine</td><td>Petrol stations, hospitals, universities</td><td>Self-serve drinks, cheapest prices</td></tr>
        </tbody>
      </table>
      <p>
        In-store cafés are growing fast. Costa opened its 50th café inside Sainsbury&apos;s in 2026, with more planned, and Next stores host Costa cafés too. These are handy, but they close when the host shop closes.
      </p>
      <p>
        Travel locations work differently. A station or airport Costa is usually run by a franchise partner or the travel operator. The <Link href="/costa-drinks-menu/">menu</Link> can be smaller, and prices are higher.
      </p>

      <h2>Costa Opening Hours: Why They Differ</h2>
      <p>
        There is no single Costa opening time. Each store sets hours around its location. A high-street shop follows shopping hours. A drive-thru often opens earlier and closes later. A hospital or station counter follows the building it sits in.
      </p>
      <p>
        Sunday hours are usually shorter than weekday hours. Bank holidays can change things again. In-store cafés inside Sainsbury&apos;s or Next cannot open before the host shop does.
      </p>
      <p>
        That is why copying hours from a random website is risky. Old pages keep showing hours for stores that moved or closed. The only safe answer for Costa opening hours today is the official store locator, checked on the day you travel.
      </p>

      <h2>Why Prices Change From One Costa to Another</h2>
      <p>
        A medium <Link href="/costa-latte-price/">latte</Link> costs about £4.40 to £4.45 in a typical high-street store. On <Link href="/costa-delivery/">delivery apps</Link> the same drink is £4.55 to £4.75. In London, the same latte reached £4.75 in December 2026 listings, while a smaller town charged £4.55.
      </p>
      <p>
        Travel hubs charge the most. One comparison put an airport Costa latte at £5.10. Franchise and concession stores set their own prices, so a station counter rarely matches the high street.
      </p>
      <p>
        The cheapest Costa coffee comes from an <Link href="/costa-express-menu/">Express machine</Link>. Regular drinks cost £2.20 to £2.95, roughly half the shop price. If you only want the coffee, not the seat, the machine wins.
      </p>
      <p>
        <Link href="/costa-deals/">Deals</Link> also depend on the store. <Link href="/costa-breakfast-menu/">Breakfast</Link> offers before 11am, lunch bundles and afternoon cake deals run at participating stores only. A travel-hub Costa may not run them at all.
      </p>

      <h2>How to Find Your Nearest Costa</h2>
      <p>
        Use Costa&apos;s official store locator on costa.co.uk. Search by town or postcode, then open the store page. It shows the address, opening hours and facilities for that exact shop.
      </p>
      <p>
        Check three things before you set off. First, today&apos;s hours, not the usual hours. Second, whether it is a drive-thru, if that is what you need. Third, facilities like seating, Wi-Fi or step-free access, if they matter for your visit.
      </p>
      <p>
        The <Link href="/costa-club/">Costa Club app</Link> helps too. Around 2,351 shops accept Click &amp; Collect pre-orders, so you can order ahead and skip the queue. The app also tracks your Beans toward a free drink.
      </p>
      <p>
        One warning about the app and rewards: Costa Club terms cover Great Britain. Arrangements in Northern Ireland differ, and gift cards and rewards may not work there. Check before you rely on a free-drink reward on a trip.
      </p>

      <h2>What to Check Before You Travel</h2>
      <ul>
        <li>Hours today: Sunday and bank holiday hours differ. Check the locator on the day.</li>
        <li>Store type: a machine is not a café. Express machines sell drinks only, with no seating and no <Link href="/costa-food-menu/">food</Link> cabinet.</li>
        <li>Drive-thru: not every retail park Costa has one. Confirm on the store page.</li>
        <li>Deals: breakfast and lunch offers are participating stores only, and breakfast deals end at 11am.</li>
        <li>Rewards: Express machines earn Beans but cannot redeem rewards. Spend free drinks in a real store.</li>
        <li>Menu: smaller and travel stores carry a shorter menu. <Link href="/costa-christmas-menu/">Seasonal drinks</Link> sell out store by store.</li>
      </ul>

      <h2>Browse the Costa Menu by Category</h2>
      <ul>
        {CATEGORIES.map((c) => (
          <li key={c.slug}>
            <Link href={`/menu/${c.slug}/`}>Costa {c.name}</Link>
          </li>
        ))}
        <li><Link href="/costa-calories/">Costa Calories</Link></li>
        <li><Link href="/costa-vegan-menu/">Costa Vegan Menu</Link></li>
        <li><Link href="/faq/">Costa FAQs</Link></li>
      </ul>

      <Faq faqs={FAQS} />

      <h2>Final Words</h2>
      <p>
        With around 2,700 stores and more than 10,000 Express machines, a Costa Coffee near you is rarely far away. The smart move is checking the store type before you go: café for the full menu and a seat, machine for the cheapest coffee, drive-thru when you are on the road.
      </p>
    </GuideShell>
  );
}

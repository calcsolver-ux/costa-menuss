import Link from "next/link";
import { GuideShell, Faq, JsonLd, ItemCard } from "@/components/ui";
import { pageMeta, faqSchema, breadcrumbSchema } from "@/lib/seo";
import { ITEMS } from "@/data/menu";

export const metadata = pageMeta({
  title: "Costa Latte Price UK December 2026 | Small, Medium, Large",
  description:
    "How much is a latte at Costa? Medium £4.40–£4.45 in store, £4.55–£4.75 on delivery, from £2.20 at Express. Sizes, calories and cheapest ways to order.",
  path: "/costa-latte-price/",
});

const FAQS = [
  {
    q: "How much is a large latte at Costa?",
    a: "About £4.75 to £4.80 in most stores. Going large adds roughly 35p to the medium price, which makes it better value per sip than upgrading from small to medium.",
  },
  {
    q: "Is a Costa latte cheaper at an Express machine?",
    a: "Yes, by a lot. Regular Express drinks cost £2.20 to £2.95, against £4.40 to £4.45 for a medium latte in store. Machine drinks earn Costa Club Beans, but you cannot spend rewards at a machine.",
  },
  {
    q: "Does oat milk cost extra in a Costa latte?",
    a: "Usually yes, about 45p for oat or coconut milk. Soya milk is free. Some websites claim every plant milk is free; that is not true in December 2026.",
  },
  {
    q: "How many calories are in a small Costa latte?",
    a: "92 calories if you drink in, and 115 calories as a takeaway, both with semi-skimmed milk. The takeaway cup is bigger, so it holds more milk.",
  },
  {
    q: "Why is my Costa latte £4.75 and not £4.40?",
    a: "Location and channel. London, stations, airports and delivery apps charge more than a typical high-street store. Costa has no single national price, so both prices can be correct.",
  },
];

const CRUMBS = [
  { name: "Home", href: "/" },
  { name: "Costa Latte Price", href: "/costa-latte-price/" },
];

const HIGHLIGHTS = [
  "latte",
  "cappuccino",
  "flat-white",
  "americano",
  "spanish-latte",
  "iced-latte",
]
  .map((slug) => ITEMS.find((i) => i.slug === slug))
  .filter((i) => i !== undefined);

export default function Page() {
  return (
    <GuideShell
      title="Costa Latte Price in the UK (December 2026)"
      crumbs={CRUMBS}
    >
      <JsonLd
        data={breadcrumbSchema(
          CRUMBS.map((c) => ({ name: c.name, path: c.href })),
        )}
      />
      <JsonLd data={faqSchema(FAQS)} />
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src="/images/items/latte.webp"
        alt="Costa menus UK — medium latte"
        width={1200}
        height={675}
        className="mt-4 aspect-[16/9] w-full rounded-2xl object-cover"
      />
      <p>
        A medium <Link href="/menu/hot-drinks/latte/">latte</Link> at Costa
        costs £4.40 to £4.45 in store in most UK towns. On delivery apps the
        same drink is £4.55 to £4.75 before fees, and at a{" "}
        <Link href="/costa-express-menu/">Costa Express machine</Link> a regular
        drink costs about £2.20 to £2.95.
      </p>
      <p>
        So the honest answer to &quot;how much is a latte at Costa&quot;
        depends on three things: the size, the town, and where you buy it. This
        page shows every version side by side, so you never overpay by
        accident.
      </p>
      <p>
        Prices were checked on 15 December 2026. Costa does not publish one
        national price list, which is why most websites give you one number and
        hope. We label each price by channel instead.
      </p>

      <h2>Latte and Related Coffees</h2>
      <div className="mt-4 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {HIGHLIGHTS.map((item) => (
          <ItemCard key={item.slug} item={item} altContext="costa-latte-price" />
        ))}
      </div>

      <h2>Costa Latte Price by Size and Where You Buy</h2>
      <table>
        <thead>
          <tr>
            <th>Size</th>
            <th>In store (typical)</th>
            <th>Delivery apps</th>
            <th>Notes</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td>Small (Primo)</td>
            <td>£3.00–£3.30</td>
            <td>varies by store</td>
            <td>Cheapest milky coffee</td>
          </tr>
          <tr>
            <td>Medium (Medio)</td>
            <td>£4.40–£4.45</td>
            <td>£4.55–£4.75</td>
            <td>The standard order</td>
          </tr>
          <tr>
            <td>Large (Massimo)</td>
            <td>about £4.75–£4.80</td>
            <td>higher</td>
            <td>Medium + about 35p</td>
          </tr>
          <tr>
            <td>
              <Link href="/costa-express-menu/">Costa Express machine</Link>
            </td>
            <td>£2.20–£2.95 regular</td>
            <td>—</td>
            <td>Same Mocha Italia blend</td>
          </tr>
          <tr>
            <td>Airport / travel store</td>
            <td>about £5.10</td>
            <td>—</td>
            <td>Highest prices</td>
          </tr>
        </tbody>
      </table>


      <p>
        The jump from small to medium is the sneaky one. It adds over £1 to the
        bill. The jump from medium to large is only about 35p, so large is
        better value per sip if you will finish it.
      </p>
      <p>
        Older Costa menus call the sizes Primo, Medio and Massimo. Newer boards
        say small, medium and large. They mean the same three cups.
      </p>

      <h2>Why Your Latte Costs More in London</h2>
      <p>
        In December 2026 delivery listings, the same medium latte was £4.55 in
        Rustington and £4.75 in London Forest Hill and Staines. Neither shop
        made a mistake. Costa stores simply do not all charge the same.
      </p>
      <p>
        Franchise stores and concessions inside stations, airports, hospitals
        and motorway services set their own prices. One comparison put an
        airport Costa latte at about £5.10. Central London sits at the top of
        the range too.
      </p>
      <p>
        <Link href="/costa-delivery/">Delivery</Link> adds another layer. App
        prices run 10p to 45p above the counter price, then service and
        delivery fees land on top. A £4.45 latte can pass £6 by the time it
        reaches your door.
      </p>

      <h2>The Costa Latte Price Keeps Rising</h2>
      <p>
        Five years ago a regular Costa latte cost about £2.90. Today it is
        £4.40. That is roughly £1.50 more for the same drink, and regulars feel
        every rise.
      </p>
      <p>
        The latest increase came in October 2026, when a latte and{" "}
        <Link href="/menu/hot-drinks/cappuccino/">cappuccino</Link> rose by 5p.
        Other drinks rose more: the{" "}
        <Link href="/menu/hot-drinks/flat-white/">flat white</Link> went up 15p
        and the <Link href="/costa-matcha-latte/">matcha latte</Link> 20p.
      </p>
      <p>
        Costa has warned that high coffee bean prices may keep pressure on
        prices. Expect small rises a few times a year rather than one big jump,
        and check the board before you assume last month&apos;s price.
      </p>

      <h2>Costa Latte Calories by Size and Milk</h2>
      <p>
        A medium latte with semi-skimmed milk has 146{" "}
        <Link href="/costa-calories/">calories</Link> in a 352ml cup. Some
        websites say 96 calories. That figure belongs to a smaller or
        skimmed-milk drink, not the standard medium.
      </p>
      <p>
        Milk choice changes the number a lot. The same medium latte has 105
        calories with skimmed milk, 146 with semi-skimmed, and 204 with whole
        milk. It also carries 14g of sugars and 11g of protein.
      </p>
      <p>
        Size matters in a way few pages explain. A small latte is 92 calories
        when you drink in, but 115 calories as a takeaway, because the takeaway
        cup holds more. Same order, different cup, different calories.
      </p>
      <p>
        Plant milks change both price and calories. Soya milk is free at Costa.
        Oat and coconut milk usually add about 45p. If calories matter more
        than taste, skimmed milk is the cheapest swap of all: it costs nothing
        extra.
      </p>

      <h2>How to Pay Less for a Costa Latte</h2>
      <p>
        The cheapest Costa latte comes from a{" "}
        <Link href="/costa-express-menu/">Costa Express machine</Link>. Regular
        drinks cost £2.20 to £2.95 in petrol stations, supermarkets, hospitals
        and universities. It is the same Mocha Italia blend for roughly half
        the shop price.
      </p>
      <p>
        In store, order small instead of medium and save over £1. The small
        latte still earns a full <Link href="/costa-club/">Costa Club</Link>{" "}
        Bean, the same as a large. Ten Beans earns a free drink, any size.
      </p>
      <p>
        Bring a reusable cup and you earn an extra Bean per drink. That means a
        free latte after five drinks instead of ten. Two Beans can also buy a
        Swap, such as a syrup or a dairy alternative.
      </p>
      <p>
        Skip <Link href="/costa-delivery/">delivery</Link> for a single coffee.
        Collect in store, or use Click and Collect in the app at participating
        stores. You pay counter prices, skip the queue, and still earn Beans.
      </p>

      <h2>Iced Latte, Signature Latte and Flavoured Lattes</h2>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src="/images/items/iced-latte.webp"
        alt="Costa menu prices — iced latte"
        width={1200}
        height={675}
        loading="lazy"
        className="mt-4 aspect-[16/9] w-full rounded-2xl object-cover"
      />
      <p>
        An <Link href="/menu/iced-drinks/iced-latte/">iced latte</Link> costs
        the same as the hot version at most stores: £4.40 to £4.45 in store and
        £4.55 to £4.75 on delivery. It has 120 calories in a 380ml cup, less
        than the hot latte because ice takes up space.
      </p>
      <p>
        The <Link href="/menu/hot-drinks/signature-latte/">Signature Latte</Link>{" "}
        is Costa&apos;s premium version, made with a different roast. It has
        150 calories in a medium and sits a little above the standard latte
        price. Check your store board for the exact figure.
      </p>
      <p>
        Flavoured and seasonal lattes cost more again.{" "}
        <Link href="/costa-christmas-menu/">Christmas lattes</Link> started from
        £4.55 for a small in store in December 2026, with delivery prices 70p
        to £1.10 higher. Syrups and extra shots add to the bill unless you
        spend Beans on a Swap.
      </p>


      <Faq faqs={FAQS} />

      <h2>Final Words</h2>
      <p>
        A Costa latte costs £3.00 to £3.30 small, £4.40 to £4.45 medium in
        store, and £4.55 to £4.75 on delivery. From an Express machine, the
        same blend starts near £2.20.
      </p>
      <p>
        Pick your channel with open eyes: machine for cheap and fast, store for
        the full menu and Beans, delivery only when convenience is worth the
        extra pounds.
      </p>
      <p>
        Prices were checked on 15 December 2026. Costa can change prices at any
        time, and your store board is the final word. This is an independent
        guide and is not affiliated with Costa Coffee.
      </p>
      <p>
        See the full <Link href="/">Costa menu with prices</Link> and the{" "}
        <Link href="/costa-drinks-menu/">Costa drinks menu</Link> for every
        drink, and check Costa&apos;s official menu for live nutrition and
        allergen information.
      </p>
    </GuideShell>
  );
}

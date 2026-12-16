import Link from "next/link";
import { GuideShell, Faq, JsonLd, ItemCard } from "@/components/ui";
import { pageMeta, faqSchema, breadcrumbSchema } from "@/lib/seo";
import { ITEMS } from "@/data/menu";

export const metadata = pageMeta({
  title: "Costa Drinks Menu UK 2026 | Hot, Iced & Frappé Prices",
  description:
    "Costa drinks menu UK prices checked Dec 2026: latte £4.40 in store, iced drinks, frappés, matcha, plant-milk charges and the £2.20 Express trick.",
  path: "/costa-drinks-menu/",
});

const FAQS = [
  {
    q: "Does an espresso earn a Costa Club Bean?",
    a: "Yes. Every handcrafted drink earns 1 Bean, whatever the size or price. A £1.95 espresso earns the same Bean as a large frappé, and 10 Beans earn a free drink.",
  },
  {
    q: "Why does my latte cost more in London?",
    a: "Many Costa stores are franchises or concessions, and they set their own prices. In delivery listings, the same latte was £4.55 in Rustington and £4.75 in London Forest Hill. Stations, airports and motorway services charge the most.",
  },
  {
    q: "Can I get tea from a Costa Express machine?",
    a: "Yes. Costa added tea to Express machines in spring. Machine drinks cost £2.20 to £2.95 for regular sizes, and they earn Costa Club Beans.",
  },
  {
    q: "What were Costa frappés called before?",
    a: "Frostinos. Costa renamed its blended iced drinks to frappés, but long-time customers still ask for Frostinos. Staff will know what you mean.",
  },
  {
    q: "Is there a drink for children at Costa?",
    a: "Yes, the Babyccino. It is warm frothed milk with a chocolate dusting and no coffee. Prices vary by store, so ask at the till.",
  },
  {
    q: "Do Costa drink prices rise often?",
    a: "Yes. Costa raised prices in October, with matcha up 20p and flat white up 15p in reported stores. A regular latte cost about £2.90 five years ago and £4.40 now, so always check the date on any price guide.",
  },
];

const CRUMBS = [
  { name: "Home", href: "/" },
  { name: "Costa Drinks Menu", href: "/costa-drinks-menu/" },
];

const HIGHLIGHTS = [
  "latte",
  "cappuccino",
  "matcha-latte",
  "iced-latte",
  "strawberry-coconut-matcha-iced-latte",
  "coffee-frappe",
]
  .map((slug) => ITEMS.find((i) => i.slug === slug))
  .filter((i) => i !== undefined);

export default function Page() {
  return (
    <GuideShell
      title="Costa Drinks Menu UK: Hot, Iced and Frappé Prices (December 2026)"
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
        src="/images/cat-hot-drinks.webp"
        alt="Costa coffee menu — hot drinks including latte and cappuccino"
        width={1200}
        height={675}
        className="mt-4 aspect-[16/9] w-full rounded-2xl object-cover"
      />
      <p>
        A medium <Link href="/costa-latte-price/">latte</Link> on the Costa
        drinks menu costs £4.40 to £4.45 in store in most UK towns. The same
        drink costs £4.55 to £4.75 on delivery apps, before fees. From a{" "}
        <Link href="/costa-express-menu/">Costa Express machine</Link>, a
        regular drink costs just £2.20 to £2.95.
      </p>
      <p>
        Prices were checked on 15 December 2026. Costa has no national price
        list, so every price below is labelled in store, delivery, or Express.
      </p>

      <h2>Popular Costa Drinks</h2>
      <div className="mt-4 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {HIGHLIGHTS.map((item) => (
          <ItemCard key={item.slug} item={item} altContext="costa-drinks-menu" />
        ))}
      </div>

      <h2>Costa Drinks Prices at a Glance</h2>
      <p>
        In-store prices are typical high-street prices for a medium drink.
        Delivery prices come from app listings.
      </p>
      <table>
        <thead>
          <tr>
            <th>Drink</th>
            <th>In store (typical)</th>
            <th>Delivery apps</th>
            <th>Calories</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td>
              <Link href="/menu/hot-drinks/latte/">Latte (medium)</Link>
            </td>
            <td>£4.40–£4.45</td>
            <td>£4.55–£4.75</td>
            <td>146 kcal</td>
          </tr>
          <tr>
            <td>
              <Link href="/menu/hot-drinks/cappuccino/">Cappuccino (medium)</Link>
            </td>
            <td>£4.40–£4.45</td>
            <td>£4.55–£4.75</td>
            <td>140 kcal</td>
          </tr>
          <tr>
            <td>
              <Link href="/menu/hot-drinks/flat-white/">Flat White</Link>
            </td>
            <td>£4.35</td>
            <td>£4.55–£4.75</td>
            <td>108–151 kcal</td>
          </tr>
          <tr>
            <td>
              <Link href="/menu/hot-drinks/americano/">Americano (medium)</Link>
            </td>
            <td>£3.80–£4.20</td>
            <td>£4.05–£4.25</td>
            <td>18 kcal</td>
          </tr>
          <tr>
            <td>
              <Link href="/menu/hot-drinks/espresso/">Espresso</Link>
            </td>
            <td>£1.95–£2.45</td>
            <td>varies</td>
            <td>6 kcal</td>
          </tr>
          <tr>
            <td>
              <Link href="/menu/hot-drinks/mocha/">Mocha (medium)</Link>
            </td>
            <td>around £4.90</td>
            <td>£4.90–£5.20</td>
            <td>279 kcal</td>
          </tr>
          <tr>
            <td>
              <Link href="/menu/hot-drinks/spanish-latte/">Spanish Latte</Link>
            </td>
            <td>check in store</td>
            <td>£5.35–£5.55</td>
            <td>262 kcal</td>
          </tr>
          <tr>
            <td>
              <Link href="/costa-matcha-latte/">Matcha Latte</Link>
            </td>
            <td>£4.95</td>
            <td>£5.15–£5.35</td>
            <td>138 kcal</td>
          </tr>
          <tr>
            <td>
              <Link href="/menu/hot-drinks/chai-latte/">Chai Latte</Link>
            </td>
            <td>check in store</td>
            <td>£4.55–£4.75</td>
            <td>208 kcal</td>
          </tr>
          <tr>
            <td>
              <Link href="/menu/hot-drinks/hot-chocolate/">Hot Chocolate</Link>
            </td>
            <td>check in store</td>
            <td>£4.70–£4.90</td>
            <td>252 kcal</td>
          </tr>
          <tr>
            <td>
              <Link href="/menu/hot-drinks/english-breakfast-tea/">Tea</Link>
            </td>
            <td>around £3.50</td>
            <td>£3.49–£3.70</td>
            <td>low</td>
          </tr>
          <tr>
            <td>
              <Link href="/menu/iced-drinks/iced-latte/">Iced Latte</Link>
            </td>
            <td>£4.40–£4.45</td>
            <td>£4.55–£4.75</td>
            <td>120 kcal</td>
          </tr>
          <tr>
            <td>
              <Link href="/menu/frappes/coffee-frappe/">Coffee Frappé</Link>
            </td>
            <td>around £5.40</td>
            <td>£5.40–£5.60</td>
            <td>269 kcal</td>
          </tr>
          <tr>
            <td>
              <Link href="/menu/iced-drinks/strawberry-watermelon-mint-refresher/">
                Refresher / Cooler
              </Link>
            </td>
            <td>check in store</td>
            <td>£4.80–£5.10</td>
            <td>varies</td>
          </tr>
        </tbody>
      </table>


      <p>
        Calories are for a medium drink with semi-skimmed milk, from
        Costa&apos;s official nutrition guide. Change the size or milk and the
        number moves. Our <Link href="/costa-calories/">Costa calories page</Link>{" "}
        breaks that down drink by drink.
      </p>

      <h2>Sizes and Price Steps: Small, Medium or Large?</h2>
      <p>
        Most hot drinks come in small, medium and large. Older Costa menus call
        these Primo, Medio and Massimo. A medium latte holds about 352ml, a
        cappuccino 332ml and an Americano 340ml. A{" "}
        <Link href="/menu/hot-drinks/flat-white/">flat white</Link> comes in
        one smaller size, about 241ml.
      </p>
      <p>
        Going large usually adds about 35p on eligible drinks. That sounds
        small, but the jump from small to medium on a latte can pass £1. If you
        drink coffee every day, ordering small is the quietest saving on the
        menu.
      </p>

      <h2>Costa Hot Drinks Menu: Coffee Classics</h2>
      <p>
        Costa builds its coffee on the Mocha Italia blend, a slow-roasted mix
        of Arabica and Robusta beans. The latte leads the{" "}
        <Link href="/menu/hot-drinks/">costa hot drinks menu</Link>. A medium
        costs £4.40 to £4.45 in store, with smooth steamed milk over espresso.
      </p>
      <p>
        A <Link href="/menu/hot-drinks/cappuccino/">cappuccino</Link> costs the
        same in store, £4.40 to £4.45, but gives you more foam and a dusting of
        chocolate. Pick it when you want a lighter cup. Pick the latte when you
        want more milk.
      </p>
      <p>
        A flat white costs about £4.35 in store and £4.55 to £4.75 on delivery.
        It is smaller and stronger than a latte, so the coffee taste cuts
        through the milk. Many regulars rate it the best-value milky coffee.
      </p>
      <p>
        An <Link href="/menu/hot-drinks/americano/">Americano</Link> costs
        £3.80 to £4.20 in store for a medium, with only 18 calories and no
        milk. Add milk yourself and the price does not change. It is the
        cheapest full-size coffee after espresso.
      </p>
      <p>
        An <Link href="/menu/hot-drinks/espresso/">espresso</Link> costs £1.95
        to £2.45 in store. It is the cheapest drink Costa sells, with just 6
        calories. A cortado, espresso cut with a little warm milk, sits between
        espresso and flat white at 60 calories.
      </p>

      <h2>Mocha, Spanish Latte and Signature Latte</h2>
      <p>
        A <Link href="/menu/hot-drinks/mocha/">mocha</Link> mixes espresso,
        chocolate and steamed milk. Expect about £4.90 in store and £4.90 to
        £5.20 on delivery, with 279 calories in a medium. It drinks like a
        dessert and fills you up like one.
      </p>
      <p>
        The <Link href="/menu/hot-drinks/spanish-latte/">Spanish Latte</Link> is
        sweeter still, made with condensed milk. Delivery listings put it at
        £5.35 to £5.55, with 262 calories. A Spanish Caramelo version joined
        the menu in January.
      </p>
      <p>
        The <Link href="/menu/hot-drinks/signature-latte/">Signature Latte</Link>{" "}
        is Costa&apos;s premium latte, made with a different roast and textured
        milk. A medium has 150 calories. Prices sit a little above a standard
        latte, so check the board in your store.
      </p>
      <p>
        One warning for dairy-free drinkers: the mocha and Spanish Latte can
        never be made dairy-free. Their sauces contain milk before any milk is
        added. The same rule applies to hot chocolate.
      </p>

      <h2>Hot Chocolate, Chai, Matcha and Tea</h2>
      <p>
        <Link href="/menu/hot-drinks/hot-chocolate/">Hot chocolate</Link> costs
        £4.70 to £4.90 on delivery, with 252 calories in a medium cup. There is
        a white hot chocolate too. Both suit anyone who wants a warm, sweet
        drink with no coffee at all.
      </p>
      <p>
        A <Link href="/menu/hot-drinks/chai-latte/">chai latte</Link> blends
        black tea, warm spices and steamed milk. It costs £4.55 to £4.75 on
        delivery and carries 208 calories. Order it when you want spice and
        warmth without caffeine from coffee.
      </p>
      <p>
        The <Link href="/costa-matcha-latte/">Matcha Latte</Link> reached every
        UK store in January, hot and iced. It costs £4.95 in store and £5.15 to
        £5.35 on delivery, with 138 calories. Prices rose 20p in October, so
        pages showing £4.75 are out of date.
      </p>
      <p>
        Tea is the quiet bargain on the costa drinks menu uk list.{" "}
        <Link href="/menu/hot-drinks/english-breakfast-tea/">English Breakfast</Link>,
        Earl Grey, green, mint and fruit infusions cost about £3.50 in store
        and £3.49 to £3.70 on delivery. Decaf tea and pure chamomile are on the
        menu too.
      </p>

      <h2>Costa Iced Drinks Menu</h2>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src="/images/cat-iced-drinks.webp"
        alt="Costa menus UK — iced drinks with UK prices"
        width={1200}
        height={675}
        loading="lazy"
        className="mt-4 aspect-[16/9] w-full rounded-2xl object-cover"
      />
      <p>
        Iced coffee costs the same as the hot version at most stores. An{" "}
        <Link href="/menu/iced-drinks/iced-latte/">iced latte</Link>,{" "}
        <Link href="/menu/iced-drinks/iced-cappuccino/">iced cappuccino</Link>{" "}
        or <Link href="/menu/iced-drinks/iced-flat-white/">iced flat white</Link>{" "}
        costs £4.55 to £4.75 on delivery. The iced latte has 120 calories, less
        than the hot one, because ice takes up cup space.
      </p>
      <p>
        The <Link href="/menu/iced-drinks/">costa iced drinks menu</Link> also
        holds an <Link href="/menu/iced-drinks/iced-americano/">iced Americano</Link>,
        black or white, an <Link href="/menu/iced-drinks/iced-mocha/">iced mocha</Link>,
        an iced caramel macchiato and a Spanish iced latte. Whipped iced lattes
        come in caramel and white chocolate.{" "}
        <Link href="/menu/iced-drinks/iced-chai-latte/">Iced chai</Link> and{" "}
        <Link href="/menu/iced-drinks/iced-matcha-latte/">iced matcha</Link>{" "}
        match their hot prices.
      </p>
      <p>
        The{" "}
        <Link href="/menu/iced-drinks/strawberry-coconut-matcha-iced-latte/">
          Strawberry Coconut Matcha Iced Latte
        </Link>{" "}
        is the premium end of the cold menu, at £6.15 to £6.35 on delivery. It
        looks great in photos. It also costs about £1.70 more than a plain iced
        latte, so know what you are paying for.
      </p>
      <p>
        Refreshers and coolers skip coffee completely.{" "}
        <Link href="/menu/iced-drinks/strawberry-watermelon-mint-refresher/">
          Strawberry Watermelon and Mint
        </Link>
        , Mango and Passion Fruit, and Red Summer Berries cost £4.80 to £5.10
        on delivery. <Link href="/menu/iced-drinks/peach-iced-tea/">Peach iced tea</Link>{" "}
        is usually the cheapest cold drink after bottled water.
      </p>

      <h2>Frappés: Blended Drinks That Eat Like Dessert</h2>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src="/images/cat-frappes.webp"
        alt="Costa menu prices — blended frappé drinks"
        width={1200}
        height={675}
        loading="lazy"
        className="mt-4 aspect-[16/9] w-full rounded-2xl object-cover"
      />
      <p>
        <Link href="/menu/frappes/">Frappés</Link> are blended iced drinks with
        a whipped topping. Older Costa menus called them Frostinos. Flavours
        include coffee, chocolate fudge, salted caramel, strawberry drizzle and
        tropical mango bubble, some with coffee and some without.
      </p>
      <p>
        A <Link href="/menu/frappes/coffee-frappe/">coffee frappé</Link> costs
        about £5.40 in store and £5.40 to £5.60 on delivery, with 269 calories.
        That is close to a slice of cake. Treat a frappé as a treat, not as
        your morning coffee.
      </p>

      <h2>Plant Milks, Decaf and Making a Drink Your Way</h2>
      <p>
        Soya milk is free at Costa. Oat and coconut milk usually add about 45p.
        Some websites claim every plant milk is free. That is not true , so
        check the till screen before you pay.
      </p>
      <p>
        Milk choice also changes calories a lot. A medium latte has 105
        calories with skimmed milk, 146 with semi-skimmed and 204 with whole
        milk. Soya keeps the drink dairy-free at no extra cost.
      </p>
      <p>
        Decaf tea sits on the standard menu. For coffee, ask your store team
        what decaf options they can make that day. Menus and machines differ
        between high-street stores and concessions, so a quick question saves a
        wasted order.
      </p>
      <p>
        <Link href="/costa-club/">Costa Club</Link> Swaps help here too. Two
        Beans buy one customisation, such as a syrup, an extra shot, cream or a
        dairy alternative. Regulars who collect Beans can skip the 45p
        plant-milk charge some days.
      </p>

      <h2>The Cheapest Drinks and the Express Trick</h2>
      <p>
        The cheapest drink in a Costa shop is an espresso at £1.95 to £2.45 in
        store. The cheapest milky drink is a small latte. The cheapest
        full-size coffee is an Americano at £3.80 to £4.20 in store.
      </p>
      <p>
        But the cheapest Costa coffee of all comes from a{" "}
        <Link href="/costa-express-menu/">Costa Express machine</Link>. Regular
        drinks cost £2.20 to £2.95 in petrol stations, supermarkets, hospitals
        and universities. More than 10,000 machines serve the same Mocha Italia
        blend.
      </p>
      <p>
        That is roughly half the shop price. Express drinks earn Beans, but
        free-drink rewards can only be spent in shops.
      </p>
      <p>
        Seasonal drinks sit above all these prices. For festive prices, dates
        and calories, see our{" "}
        <Link href="/costa-christmas-menu/">Costa Christmas menu page</Link>{" "}
        rather than guessing from the standard menu.
      </p>
      <p>
        Pair your drink well and the bill stays sane. Our{" "}
        <Link href="/costa-breakfast-menu/">Costa breakfast menu</Link> and{" "}
        <Link href="/costa-food-menu/">Costa food menu</Link> pages list the
        baps, toasties and cakes that go with each drink. For the full picture,
        start from the <Link href="/">Costa menu with prices homepage</Link>.
      </p>
      <p>
        Going cold? See the <Link href="/costa-iced-drinks-menu/">Costa iced drinks and frappé menu</Link>.
        Prefer something sweet and hot? Our <Link href="/costa-hot-chocolate-menu/">hot chocolate and chai menu</Link> covers prices,
        and the <Link href="/costa-cup-sizes/">cup sizes and caffeine guide</Link> explains Primo, Medio and Massimo.
      </p>


      <Faq faqs={FAQS} />

      <h2>Final Words</h2>
      <p>
        The Costa drinks menu is simple once you know which price you are
        looking at. In store, a medium latte is about £4.40. On delivery it is
        £4.55 to £4.75 before fees. From an Express machine, a regular coffee
        can cost under £3.
      </p>
      <p>
        Prices were checked on 15 December 2026 against Costa&apos;s official menu and nutrition
        information and delivery listings. Costa can change prices at any time,
        and your store board is always the final word. This is an independent
        guide and is not affiliated with Costa Coffee.
      </p>
      <p>Sources: Costa official menu and Costa delivery partners.</p>
    </GuideShell>
  );
}

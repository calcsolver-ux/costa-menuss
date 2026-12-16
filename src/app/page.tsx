import Link from "next/link";
import { CATEGORIES, ITEMS, categoryAlt, itemsByCategory } from "@/data/menu";
import { SITE } from "@/data/site";
import { Faq, ItemCard, JsonLd } from "@/components/ui";
import { faqSchema, itemListSchema, pageMeta } from "@/lib/seo";

export const metadata = pageMeta({
  title: "Costa Menu With Prices in the UK (2026) | Costa Menu",
  description:
    "A medium latte on the Costa menu costs about £4.40 to £4.45 in store in most UK towns. Prices checked 15 December 2026, labelled in store, on delivery, or from a Costa Express machine.",
  path: "/",
});

const TOP_SLUGS = [
  "latte",
  "cappuccino",
  "matcha-latte",
  "coffee-frappe",
  "ham-cheese-toastie",
  "gingerbread-latte",
];
const topItems = TOP_SLUGS.map((slug) => ITEMS.find((i) => i.slug === slug)).filter(
  (i): i is NonNullable<typeof i> => Boolean(i),
);

const FAQS = [
  {
    q: "What is the cheapest drink at Costa?",
    a: "An espresso, at £1.95 to £2.45. The cheapest milky drink is a small latte, and the cheapest Costa coffee overall is a Costa Express machine drink from about £2.20.",
  },
  {
    q: "How much is a latte at Costa in the UK?",
    a: "A medium latte costs £4.40 to £4.45 in most stores, £4.55 to £4.75 on delivery apps, and more in central London, stations, airports and motorway services.",
  },
  {
    q: "How many Beans do I need for a free Costa drink?",
    a: "Ten Beans. You earn one Bean per handcrafted drink, and an extra Bean if you bring a reusable cup. Pages that say eight Beans are using the old rule from before August 2023.",
  },
  {
    q: "Is oat milk free at Costa?",
    a: "No. Soya milk is free, but oat and coconut milk usually add about 45p. Check your store, because charges can vary.",
  },
  {
    q: "What time does Costa breakfast end?",
    a: "Breakfast deals and baps are a morning offer, usually until 11am. Pastries, toasties and cakes run all day while stocks last.",
  },
  {
    q: "When does the Costa Christmas menu end?",
    a: 'Costa says "while stocks last". The 2026 menu launched on 22 October 2026 and usually runs into early January, but popular items sell out earlier in some stores.',
  },
  {
    q: "Is Costa halal in the UK?",
    a: "No. Costa is not halal-certified in the UK, and the menu includes pork items such as sausage and bacon baps.",
  },
  {
    q: "Does Costa do a student discount?",
    a: "There is no standard student discount. Costa Club app offers and occasional student promotions appear from time to time, so check the app rather than counting on one.",
  },
];

const JUMP_LINKS = [
  { label: "Menu Items & Cards", href: "#menu-cards" },
  { label: "Prices at a Glance", href: "#prices-at-a-glance" },
  { label: "Hot Drinks", href: "#hot-drinks" },
  { label: "Iced Drinks & Frappés", href: "#iced-drinks" },
  { label: "Christmas Menu", href: "#christmas" },
  { label: "Breakfast", href: "#breakfast" },
  { label: "Calories", href: "#calories" },
  { label: "Costa Club", href: "#costa-club" },
  { label: "FAQs", href: "#faqs" },
];

export default function HomePage() {
  return (
    <>
      <JsonLd data={faqSchema(FAQS)} />
      <JsonLd
        data={itemListSchema(
          "Top Hot Items on the Costa Menu",
          topItems.map((i) => ({
            name: i.name,
            path: `/menu/${i.category}/${i.slug}/`,
          })),
        )}
      />

      {/* Hero */}
      <section className="mx-auto max-w-6xl px-4 pt-10">
        <div className="grid items-center gap-8 lg:grid-cols-2">
          <div>
            <h1 className="font-serif text-4xl font-bold leading-tight text-brand-dark sm:text-5xl">
              Costa Menu With Prices in the UK
            </h1>
            <p className="mt-4 text-lg leading-8">
              A medium latte on the Costa menu costs about £4.40 to £4.45 in
              store in most UK towns. Order the same drink on a delivery app
              and you will usually pay £4.55 to £4.75, before delivery fees.
              Use a{" "}
              <Link
                href="/costa-express-menu/"
                className="font-semibold text-accent-dark underline underline-offset-2"
              >
                Costa Express machine
              </Link>{" "}
              and a regular drink can cost £2.20 to £2.95.
            </p>
            <p className="mt-3 leading-7">
              That gap is the one thing most Costa menu UK pages never explain.
              Costa does not publish one national price list, and its own
              website shows the menu with no prices at all. So this guide
              labels every price by where you buy it: in store, on delivery,
              or from a machine.
            </p>
            <p className="mt-4 inline-block rounded-full bg-brand-soft px-4 py-1.5 text-sm font-semibold text-brand-dark">
              Prices checked on {SITE.priceChecked}
            </p>
            <p className="mt-3 leading-7">
              Prices below were checked on 15 December 2026. They cover hot
              and iced drinks, the{" "}
              <Link
                href="/costa-christmas-menu/"
                className="font-semibold text-accent-dark underline underline-offset-2"
              >
                Costa Christmas menu 2026
              </Link>
              ,{" "}
              <Link
                href="/costa-breakfast-menu/"
                className="font-semibold text-accent-dark underline underline-offset-2"
              >
                breakfast
              </Link>
              , toasties, cakes,{" "}
              <Link
                href="/costa-calories/"
                className="font-semibold text-accent-dark underline underline-offset-2"
              >
                calories
              </Link>
              , and the{" "}
              <Link
                href="/costa-club/"
                className="font-semibold text-accent-dark underline underline-offset-2"
              >
                Costa Club
              </Link>{" "}
              tricks that bring the bill down.
            </p>
          </div>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="/images/hero.webp"
            alt="Costa menus UK — latte, cappuccino, croissant and toastie on a cafe table"
            width={1200}
            height={900}
            className="aspect-[4/3] w-full rounded-3xl border border-border object-cover shadow-sm"
          />
        </div>
        <nav aria-label="On this page" className="mt-8">
          <ul className="flex flex-wrap gap-2">
            {JUMP_LINKS.map((j) => (
              <li key={j.href}>
                <a
                  href={j.href}
                  className="inline-block rounded-full border border-border bg-white px-4 py-1.5 text-sm font-semibold text-brand-dark hover:bg-brand-soft"
                >
                  {j.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
      </section>

      {/* Menu cards up top, right after the hero */}
      <section id="menu-cards" className="mx-auto max-w-6xl px-4 pt-12">
        <h2 className="font-serif text-3xl font-bold text-brand-dark">
          Costa Menu Items &amp; Cards
        </h2>
        <p className="mt-3 max-w-3xl leading-7">
          Browse the full Costa menu by category, or jump straight to the
          drinks and food people order most. Every card links to its own page
          with in-store and delivery prices and calories.
        </p>

        <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {CATEGORIES.map((c) => (
            <article
              key={c.slug}
              className="overflow-hidden rounded-2xl border border-border bg-white shadow-sm transition hover:shadow-md"
            >
              <Link href={`/menu/${c.slug}/`}>
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={`/images/cat-${c.slug}.webp`}
                  alt={categoryAlt(c)}
                  width={640}
                  height={480}
                  loading="lazy"
                  className="aspect-[4/3] w-full object-cover"
                />
              </Link>
              <div className="p-4">
                <h3 className="font-bold text-brand-dark">
                  <Link href={`/menu/${c.slug}/`} className="hover:text-accent-dark">
                    Costa {c.name}
                  </Link>
                </h3>
                <p className="mt-1 text-sm leading-6">{c.intro}</p>
                <Link
                  href={`/menu/${c.slug}/`}
                  className="mt-3 inline-block rounded-full bg-brand px-4 py-1.5 text-sm font-semibold text-white hover:bg-brand-dark"
                >
                  View {c.name}
                </Link>
              </div>
            </article>
          ))}
        </div>

        <h3 className="mt-12 font-serif text-2xl font-bold text-brand-dark">
          Top Hot Items
        </h3>
        <div className="mt-5 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {topItems.map((item) => (
            <ItemCard key={item.slug} item={item} />
          ))}
        </div>

        {CATEGORIES.map((c) => (
          <div key={c.slug} className="mt-12">
            <div className="flex flex-wrap items-baseline justify-between gap-2">
              <h3 className="font-serif text-2xl font-bold text-brand-dark">
                Costa {c.name}
              </h3>
              <Link
                href={`/menu/${c.slug}/`}
                className="text-sm font-semibold text-accent-dark underline underline-offset-2"
              >
                View all {c.name}
              </Link>
            </div>
            <p className="mt-2 max-w-3xl leading-7">{c.intro}</p>
            <div className="mt-5 grid gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
              {itemsByCategory(c.slug).map((item) => (
                <ItemCard key={item.slug} item={item} />
              ))}
            </div>
          </div>
        ))}
      </section>

      {/* Doc sections, part 1 */}
      <div className="prose-guide mx-auto max-w-4xl px-4">
        <h2 id="prices-at-a-glance">Costa Menu Prices at a Glance</h2>
        <p>
          These are the drinks and food people order most. In-store figures are
          typical high-street prices for a medium drink. Delivery figures come
          from December 2026 app listings, which change by store.
        </p>
        <div className="overflow-x-auto">
          <table>
            <thead>
              <tr>
                <th>Item</th>
                <th>In store (typical)</th>
                <th>Delivery apps</th>
                <th>Calories</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td><Link href="/menu/hot-drinks/latte/">Latte (medium)</Link></td>
                <td>£4.40–£4.45</td>
                <td>£4.55–£4.75</td>
                <td>146 kcal</td>
              </tr>
              <tr>
                <td><Link href="/menu/hot-drinks/cappuccino/">Cappuccino (medium)</Link></td>
                <td>£4.40–£4.45</td>
                <td>£4.55–£4.75</td>
                <td>140 kcal</td>
              </tr>
              <tr>
                <td><Link href="/menu/hot-drinks/flat-white/">Flat White</Link></td>
                <td>£4.35</td>
                <td>£4.55–£4.75</td>
                <td>108–151 kcal</td>
              </tr>
              <tr>
                <td><Link href="/menu/hot-drinks/americano/">Americano (medium)</Link></td>
                <td>£3.80–£4.20</td>
                <td>£4.05–£4.25</td>
                <td>18 kcal</td>
              </tr>
              <tr>
                <td><Link href="/menu/hot-drinks/espresso/">Espresso</Link></td>
                <td>£1.95–£2.45</td>
                <td>varies</td>
                <td>6 kcal</td>
              </tr>
              <tr>
                <td><Link href="/menu/hot-drinks/mocha/">Mocha (medium)</Link></td>
                <td>around £4.90</td>
                <td>£4.90–£5.20</td>
                <td>279 kcal</td>
              </tr>
              <tr>
                <td><Link href="/menu/hot-drinks/matcha-latte/">Matcha Latte</Link></td>
                <td>£4.95</td>
                <td>£5.15–£5.35</td>
                <td>138 kcal</td>
              </tr>
              <tr>
                <td><Link href="/menu/iced-drinks/iced-latte/">Iced Latte</Link></td>
                <td>£4.40–£4.45</td>
                <td>£4.55–£4.75</td>
                <td>120 kcal</td>
              </tr>
              <tr>
                <td><Link href="/menu/frappes/coffee-frappe/">Coffee Frappé</Link></td>
                <td>around £5.40</td>
                <td>£5.40–£5.60</td>
                <td>269 kcal</td>
              </tr>
              <tr>
                <td><Link href="/menu/hot-drinks/english-breakfast-tea/">Tea</Link></td>
                <td>around £3.50</td>
                <td>£3.49–£3.70</td>
                <td>low</td>
              </tr>
              <tr>
                <td>
                  <Link href="/menu/breakfast/pork-sausage-bap/">Sausage</Link> or{" "}
                  <Link href="/menu/breakfast/smoked-bacon-bap/">Bacon Bap</Link>
                </td>
                <td>around £4.70</td>
                <td>£4.70–£5.00</td>
                <td>343–515 kcal</td>
              </tr>
              <tr>
                <td><Link href="/menu/toasties-lunch/ham-cheese-toastie/">Ham &amp; Cheese Toastie</Link></td>
                <td>around £4.50</td>
                <td>£4.49–£4.60</td>
                <td>358 kcal</td>
              </tr>
              <tr>
                <td><Link href="/menu/cakes-snacks/blueberry-muffin/">Muffin</Link></td>
                <td>around £3.60</td>
                <td>£3.55–£3.75</td>
                <td>390–403 kcal</td>
              </tr>
            </tbody>
          </table>
        </div>
        <p>
          Calories are for a medium drink made with semi-skimmed milk, from
          Costa&apos;s official nutrition guide. Change the size or the milk
          and the number moves a lot. We explain that properly in the{" "}
          <Link href="/costa-calories/">calories</Link> section below.
        </p>

        <h2>Why Costa Prices Change From Store to Store</h2>
        <p>
          If your latte cost £4.75 in London and £4.55 in a smaller town,
          neither shop made a mistake. Costa stores do not all charge the same
          price, and there are four clear reasons.
        </p>
        <p>
          First, many Costa shops are run by franchise partners or sit inside
          another business. Stores in stations, airports, motorway services,
          hospitals and supermarkets often set higher prices than a normal
          high-street shop.
        </p>
        <p>
          Second, location matters even on{" "}
          <Link href="/costa-delivery/">delivery apps</Link>. In December 2026
          listings, the same latte was £4.55 in Rustington and £4.75 in London
          Forest Hill and Staines. Central London, travel hubs and service
          stations are nearly always at the top end.
        </p>
        <p>
          Third, delivery apps add their own markup. The drink itself usually
          costs 10p to 45p more than at the counter, and then delivery and
          service fees go on top. A £4.45 latte can easily become a £6 order
          by the time it reaches your door.
        </p>
        <p>
          Fourth, prices rise during the year. Costa put prices up again in
          October 2026. The{" "}
          <Link href="/menu/hot-drinks/matcha-latte/">Matcha Latte</Link> rose
          20p to £4.95 in one reported store, the{" "}
          <Link href="/menu/hot-drinks/flat-white/">Flat White</Link> rose 15p
          to £4.35, and a latte rose 5p. Five years ago a regular latte was
          about £2.90. It is £4.40 now.
        </p>
        <p>
          So treat any single &quot;Costa price&quot; you see online with care.
          The honest answer is always a range, plus where the price was
          checked.
        </p>

        <h2 id="hot-drinks">Costa Coffee Menu: Hot Drinks With Prices</h2>
        <p>
          The{" "}
          <Link href="/costa-drinks-menu/">Costa drinks menu</Link> starts
          with the Mocha Italia blend, a slow-roasted mix of Arabica and
          Robusta beans. Most hot coffees come in small, medium and large.
          Older menus call these Primo, Medio and Massimo. Going large usually
          adds about 35p.
        </p>
        <h3>Latte, Cappuccino, Flat White and Americano</h3>
        <p>
          The <Link href="/menu/hot-drinks/latte/">latte</Link> is the drink
          most people mean when they search the costa coffee menu. A medium
          costs £4.40 to £4.45 in store and £4.55 to £4.75 on delivery. A{" "}
          <Link href="/menu/hot-drinks/cappuccino/">cappuccino</Link> sits at
          the same price, with more foam and a dusting of chocolate.
        </p>
        <p>
          A <Link href="/menu/hot-drinks/flat-white/">flat white</Link> costs
          about £4.35 in store. It comes in one smaller size, so the coffee
          taste is stronger than a latte. If you like milk but still want to
          taste the espresso, this is the better buy.
        </p>
        <p>
          An <Link href="/menu/hot-drinks/americano/">Americano</Link> is the
          cheapest milky-free option after espresso. A medium costs £3.80 to
          £4.20 in store, and it has only 18 calories with no milk. Add milk
          yourself and the price stays the same.
        </p>
        <p>
          An <Link href="/menu/hot-drinks/espresso/">espresso</Link>, at £1.95
          to £2.45, is the cheapest drink on the whole menu. It also earns a
          full <Link href="/costa-club/">Costa Club</Link> Bean, the same as a
          large Frappé. That detail matters if you collect Beans.
        </p>
        <h3>Mocha, Spanish Latte and Signature Latte</h3>
        <p>
          A <Link href="/menu/hot-drinks/mocha/">mocha</Link> mixes espresso,
          chocolate and steamed milk. Expect about £4.90 in store and £4.90 to
          £5.20 on delivery. It is sweet, filling, and carries 279 calories in
          a medium cup.
        </p>
        <p>
          The{" "}
          <Link href="/menu/hot-drinks/spanish-latte/">Spanish Latte</Link> is
          sweeter still, made with condensed milk. Delivery listings put it at
          £5.35 to £5.55, with 262 calories. A Spanish Caramelo version joined
          the menu in January 2026.
        </p>
        <p>
          The{" "}
          <Link href="/menu/hot-drinks/signature-latte/">Signature Latte</Link>{" "}
          is Costa&apos;s premium latte, made with a different roast and
          textured milk. It has 150 calories in a medium. Prices sit a little
          above a standard latte, so check your store board.
        </p>
        <h3>Hot Chocolate, Chai Latte, Matcha Latte and Tea</h3>
        <p>
          <Link href="/menu/hot-drinks/hot-chocolate/">Hot chocolate</Link>{" "}
          costs £4.70 to £4.90 on delivery, with 252 calories in a medium.
          There is a white hot chocolate too. Neither drink can be made
          dairy-free, because the chocolate sauce itself contains milk.
        </p>
        <p>
          A <Link href="/menu/hot-drinks/chai-latte/">chai latte</Link> blends
          black tea, warm spices and steamed milk. It costs £4.55 to £4.75 on
          delivery and has 208 calories. It is a good pick if you want warmth
          without coffee.
        </p>
        <p>
          The{" "}
          <Link href="/menu/hot-drinks/matcha-latte/">Matcha Latte</Link> only
          reached every UK store in January 2026. It costs £4.95 in store and
          £5.15 to £5.35 on delivery, with 138 calories. Prices rose 20p in
          October 2026, so older pages showing £4.75 are out of date.
        </p>
        <p>
          <Link href="/menu/hot-drinks/english-breakfast-tea/">Tea</Link> is
          the quiet bargain. English Breakfast, Earl Grey, green, mint and
          fruit infusions cost about £3.50 in store and £3.49 to £3.70 on
          delivery. A Babyccino, warm frothed milk for children, is also on
          the menu.
        </p>

        <h2 id="iced-drinks">Iced Drinks, Refreshers and Frappés</h2>
        <p>
          Iced coffee costs the same as the hot version at most stores. An{" "}
          <Link href="/menu/iced-drinks/iced-latte/">iced latte</Link>,{" "}
          <Link href="/menu/iced-drinks/iced-cappuccino/">iced cappuccino</Link>{" "}
          or{" "}
          <Link href="/menu/iced-drinks/iced-flat-white/">iced flat white</Link>{" "}
          is £4.55 to £4.75 on delivery. The iced latte has 120 calories, less
          than the hot one, because ice takes up space in the cup.
        </p>
        <p>
          There is also an{" "}
          <Link href="/menu/iced-drinks/iced-americano/">iced Americano</Link>,
          an <Link href="/menu/iced-drinks/iced-mocha/">iced mocha</Link>, an
          iced caramel macchiato and whipped iced lattes in caramel and white
          chocolate. The{" "}
          <Link href="/menu/iced-drinks/iced-chai-latte/">iced chai</Link> and{" "}
          <Link href="/menu/iced-drinks/iced-matcha-latte/">iced matcha</Link>{" "}
          sit in the same price band as their hot versions.
        </p>
        <p>
          The{" "}
          <Link href="/menu/iced-drinks/strawberry-coconut-matcha-iced-latte/">
            Strawberry Coconut Matcha Iced Latte
          </Link>{" "}
          is the premium end of the cold menu at £6.15 to £6.35 on delivery.
          It looks great in photos, but it costs about £1.70 more than a plain
          iced latte.
        </p>
        <p>
          <Link href="/menu/iced-drinks/">Refreshers and coolers</Link>, like{" "}
          <Link href="/menu/iced-drinks/strawberry-watermelon-mint-refresher/">
            Strawberry Watermelon and Mint
          </Link>{" "}
          or Mango and Passion Fruit, cost £4.80 to £5.10 on delivery.{" "}
          <Link href="/menu/iced-drinks/peach-iced-tea/">Peach iced tea</Link>{" "}
          is usually the cheapest cold drink after bottled water.
        </p>
        <p>
          <Link href="/menu/frappes/">Frappés</Link> are blended iced drinks
          with a whipped topping. Coffee, chocolate fudge, salted caramel,
          strawberry and tropical mango versions cost £5.40 to £5.60 on
          delivery. A{" "}
          <Link href="/menu/frappes/coffee-frappe/">coffee Frappé</Link> has
          269 calories, so treat it as a dessert, not a coffee.
        </p>

        <h2 id="christmas">Costa Christmas Menu 2026</h2>
        <p>
          The{" "}
          <Link href="/costa-christmas-menu/">Costa Christmas menu 2026</Link>{" "}
          launched on 22 October 2026. It runs while stocks last, which
          usually means into early January. Costa gives official &quot;from&quot;
          prices for a small drink in store. Delivery prices run 70p to £1.10
          higher.
        </p>
        <div className="overflow-x-auto">
          <table>
            <thead>
              <tr>
                <th>Christmas drink</th>
                <th>In store (from, small)</th>
                <th>Delivery</th>
                <th>Calories</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td><Link href="/menu/christmas/golden-hazel-latte/">Golden Hazel Latte with Ferrero Rocher</Link></td>
                <td>£4.95</td>
                <td>higher</td>
                <td>check in store</td>
              </tr>
              <tr>
                <td><Link href="/menu/christmas/gingerbread-iced-matcha/">Gingerbread Iced Matcha Latte</Link></td>
                <td>£5.35</td>
                <td>£6.25–£6.45</td>
                <td>check in store</td>
              </tr>
              <tr>
                <td>Ultimate Yule Brownie Latte</td>
                <td>£4.55</td>
                <td>higher</td>
                <td>check in store</td>
              </tr>
              <tr>
                <td>Ultimate Yule Brownie Hot Chocolate</td>
                <td>£4.70</td>
                <td>higher</td>
                <td>check in store</td>
              </tr>
              <tr>
                <td><Link href="/menu/christmas/gingerbread-latte/">Gingerbread Latte</Link></td>
                <td>£4.55</td>
                <td>£5.25–£5.60</td>
                <td>221 kcal</td>
              </tr>
              <tr>
                <td><Link href="/menu/christmas/caramel-nutcracker-latte/">Caramel Nutcracker Latte</Link></td>
                <td>£4.55</td>
                <td>£5.40–£5.60</td>
                <td>251 kcal</td>
              </tr>
              <tr>
                <td><Link href="/menu/christmas/black-forest-hot-chocolate/">Black Forest Hot Chocolate</Link></td>
                <td>£4.70</td>
                <td>£5.65–£5.75</td>
                <td>check in store</td>
              </tr>
              <tr>
                <td>
                  <Link href="/menu/christmas/terrys-chocolate-orange-hot-chocolate/">
                    Terry&apos;s Chocolate Orange Hot Chocolate
                  </Link>
                </td>
                <td>£4.95</td>
                <td>£5.45–£6.00</td>
                <td>343 kcal</td>
              </tr>
            </tbody>
          </table>
        </div>
        <p>
          The Golden Hazel Latte with Ferrero Rocher is the headline new
          drink. The Gingerbread Iced Matcha is the other new launch, and it
          is the most expensive Christmas drink on delivery.
        </p>
        <p>
          Festive food includes the{" "}
          <Link href="/menu/christmas/festive-feast-toastie/">
            Festive Feast Toastie
          </Link>{" "}
          from £5.35, a new Festive Flatbread from £5.55, and a Pigs in
          Blankets &apos;Nduja Mac and Cheese from £7.50. A Brie, Bacon and
          Cranberry Panini starts at £5.50.
        </p>
        <p>
          For sweet treats, an{" "}
          <Link href="/menu/christmas/all-butter-mince-pie/">
            All Butter Mince Pie
          </Link>{" "}
          starts at £3.00 and a Terry&apos;s Chocolate Orange Muffin at £3.10.
          New bakes include a Chocolate Brownie Fudge Cake, a Dubai-style
          Speculoos Tiffin, a Toffee Apple Crumble and a Black Forest Yule
          Log.
        </p>
        <p>
          One warning: festive items sell out store by store. If a drink
          matters to you, order it in December rather than hoping it survives
          into January.
        </p>
      </div>


      {/* Doc sections, part 2 */}
      <div className="prose-guide mx-auto max-w-4xl px-4">
        <h2 id="breakfast">Costa Breakfast Menu</h2>
        <p>
          The{" "}
          <Link href="/costa-breakfast-menu/">Costa breakfast menu</Link> runs
          all day for most items, but breakfast deals and baps are tied to the
          morning, usually until 11am. A{" "}
          <Link href="/menu/breakfast/pork-sausage-bap/">pork sausage bap</Link>{" "}
          costs £4.70 to £5.00 on delivery and has 515 calories.
        </p>
        <p>
          A{" "}
          <Link href="/menu/breakfast/smoked-bacon-bap/">smoked bacon bap</Link>{" "}
          sits in the same £4.70 to £5.00 band with 343 calories. The{" "}
          <Link href="/menu/breakfast/egg-mushroom-bap/">
            egg and mushroom bap
          </Link>
          , at £4.70 to £4.80 and 339 calories, is the vegetarian option. An{" "}
          <Link href="/menu/breakfast/all-day-breakfast-wrap/">
            all day breakfast wrap
          </Link>{" "}
          costs £5.85 to £6.00.
        </p>
        <p>
          <Link href="/menu/breakfast/croissant/">Croissants</Link> and
          pastries cost £2.90 to £3.40. A{" "}
          <Link href="/menu/breakfast/tomato-cheddar-croissant/">
            tomato and mature cheddar croissant
          </Link>{" "}
          is £4.65 to £4.95.{" "}
          <Link href="/menu/breakfast/porridge/">Porridge</Link>, toast and a{" "}
          <Link href="/menu/breakfast/yoghurt-granola-pot/">
            yoghurt granola pot
          </Link>{" "}
          at about £3.60 round out the lighter choices.
        </p>
        <p>
          Breakfast deals change often and only run at participating stores.
          Costa has promoted a croissant or toast with coffee from £4.99, with
          a bap upgrade from £6.49. Delivery meal deals cost more, so compare
          before you tap order.
        </p>

        <h2>Toasties, Paninis, Sandwiches and Lunch</h2>
        <p>
          The <Link href="/costa-food-menu/">Costa food menu</Link> is built
          around <Link href="/menu/toasties-lunch/">toasties</Link>. A{" "}
          <Link href="/menu/toasties-lunch/ham-cheese-toastie/">
            ham and cheese toastie
          </Link>{" "}
          or a{" "}
          <Link href="/menu/toasties-lunch/heinz-beanz-cheese-toastie/">
            Heinz Beanz and cheese toastie
          </Link>{" "}
          costs £4.49 to £4.60 on delivery. The{" "}
          <Link href="/menu/toasties-lunch/vegan-ham-cheeze-toastie/">
            vegan ham and cheeze toastie
          </Link>{" "}
          sits in the same band at 335 calories.
        </p>
        <p>
          Premium toasties cost more. A{" "}
          <Link href="/menu/toasties-lunch/four-cheese-toastie/">
            four cheese toastie
          </Link>{" "}
          is about £5.65 to £6.05, a{" "}
          <Link href="/menu/toasties-lunch/nacho-chilli-cheese-chicken-toastie/">
            nacho chilli cheese and chicken toastie
          </Link>{" "}
          is £6.10 to £6.25, and a{" "}
          <Link href="/menu/toasties-lunch/philly-cheesesteak-toastie/">
            Philly cheesesteak toastie
          </Link>{" "}
          reaches £6.90 to £7.30.
        </p>
        <p>
          Paninis cost £5.70 to £6.15 and sandwiches £3.60 to £4.60. Wraps sit
          near £5.85.{" "}
          <Link href="/menu/toasties-lunch/mac-and-cheese/">Mac and cheese</Link>{" "}
          costs £6.49 to £6.70 with 567 calories, and a{" "}
          <Link href="/menu/toasties-lunch/pork-apple-sausage-roll/">
            sausage roll
          </Link>{" "}
          is about £4.10.
        </p>
        <p>
          Lunch deals pair a toastie with a coffee, promoted at £6.49 with
          crisps for £1 more at participating stores. On delivery, a lunch
          meal for one has been listed at £10. That gap shows why collecting
          in store saves real money.
        </p>

        <h2>Cakes, Muffins, Cookies and Snacks</h2>
        <p>
          <Link href="/menu/cakes-snacks/">Muffins</Link> cost £3.55 to £3.75
          and carry about 390 to 403 calories. Cookies are £3.15 to £3.35. A{" "}
          <Link href="/menu/cakes-snacks/carrot-walnut-cake/">
            carrot and walnut cake
          </Link>
          , at £4.49 to £4.80 and 497 calories, is one of the richest items in
          the cabinet.
        </p>
        <p>
          Loaf cakes cost £3.95 to £4.20, a{" "}
          <Link href="/menu/cakes-snacks/chocolate-brownie/">brownie</Link> is
          about £3.45, and an{" "}
          <Link href="/menu/cakes-snacks/oaty-flapjack/">oaty flapjack</Link>{" "}
          is £3.15 to £3.20 with 256 calories. Crisps and small snacks run
          from £1.65 to £2.65.
        </p>
        <p>
          An afternoon deal has paired cake with coffee from £5.49 between 2pm
          and 5pm at participating stores. If you only want something sweet
          with a tea, that bundle beats buying both at full price.
        </p>

        <h2 id="calories">Costa Calories and Menu Nutrition, Done Properly</h2>
        <p>
          Costa publishes full nutrition and allergen data for the UK, and the
          costa allergen menu information sits on its website and in a
          seasonal guide. In-store boards show{" "}
          <Link href="/costa-calories/">calories</Link> too. Adults need about
          2,000 calories a day.
        </p>
        <p>
          The number most pages get wrong is the{" "}
          <Link href="/menu/hot-drinks/latte/">latte</Link>. A medium latte
          with semi-skimmed milk has 146 calories, not 96. The 96 figure
          belongs to a smaller or skimmed-milk drink. A medium cappuccino has
          140 calories.
        </p>
        <p>
          Milk choice changes everything. The same medium latte has 105
          calories with skimmed milk, 146 with semi-skimmed, and 204 with
          whole milk. Size matters too: a small latte is 92 calories in store
          but 115 as a takeaway, because the cups hold different amounts.
        </p>
        <p>
          The lowest-calorie drinks are simple. An{" "}
          <Link href="/menu/hot-drinks/espresso/">espresso</Link> has 6
          calories, an Americano 18, an{" "}
          <Link href="/menu/iced-drinks/iced-cappuccino/">iced cappuccino</Link>{" "}
          79 and an{" "}
          <Link href="/menu/iced-drinks/iced-flat-white/">iced flat white</Link>{" "}
          65. The highest are the sweet ones: a{" "}
          <Link href="/menu/hot-drinks/mocha/">mocha</Link> at 279 calories and
          a{" "}
          <Link href="/menu/frappes/coffee-frappe/">coffee Frappé</Link> at
          269.
        </p>
        <p>
          Food calories add up fast. A{" "}
          <Link href="/menu/breakfast/pork-sausage-bap/">sausage bap</Link> has
          515 calories,{" "}
          <Link href="/menu/toasties-lunch/mac-and-cheese/">mac and cheese</Link>{" "}
          567, and a carrot cake slice 497. A{" "}
          <Link href="/menu/toasties-lunch/ham-cheese-toastie/">
            ham and cheese toastie
          </Link>{" "}
          at 358 calories is one of the lighter hot lunches.
        </p>
        <p>
          Shared equipment means Costa cannot promise any item is fully
          allergen-free. If your allergy is severe, check the official guide
          and tell the team before you order, every visit.
        </p>

        <h2>Vegan, Dairy-Free, Gluten-Free and Halal at Costa</h2>
        <p>
          Soya milk is free at Costa. Oat and coconut milk usually cost about
          45p extra. Some websites claim every plant milk is free. That is not
          true in December 2026, so check the till screen before you pay.
        </p>
        <p>
          Only one savoury item is fully{" "}
          <Link href="/costa-vegan-menu/">vegan</Link>: the{" "}
          <Link href="/menu/toasties-lunch/vegan-ham-cheeze-toastie/">
            vegan ham and cheeze toastie
          </Link>
          . Vegan sweet options include a{" "}
          <Link href="/menu/cakes-snacks/biscoff-cheezecake/">
            Biscoff cheezecake
          </Link>
          , gingernut loaf cake, toffee apple crumble, a{" "}
          <Link href="/menu/cakes-snacks/double-chocolate-cookie/">
            double chocolate cookie
          </Link>{" "}
          and an{" "}
          <Link href="/menu/cakes-snacks/oaty-flapjack/">oaty flapjack</Link>.
        </p>
        <p>
          Three drinks can never be made dairy-free: the{" "}
          <Link href="/menu/hot-drinks/mocha/">mocha</Link>, the{" "}
          <Link href="/menu/hot-drinks/hot-chocolate/">hot chocolate</Link> and
          the{" "}
          <Link href="/menu/hot-drinks/spanish-latte/">Spanish Latte</Link>.
          Their sauces contain milk before any milk is added. Light Whip is
          vegan, but normal whipped cream is not.
        </p>
        <p>
          Gluten-free choices are limited. Look for the gluten-free brownie,
          the gluten-free vegan mince tart at Christmas, and a gluten-free
          toastie in some stores. Costa is not{" "}
          <Link href="/is-costa-halal/">halal-certified</Link> in the UK, and
          pork items are on the menu.
        </p>

        <h2 id="costa-club">Costa Club, the App and How to Pay Less</h2>
        <p>
          <Link href="/costa-club/">Costa Club</Link> is free and works through
          the app. You earn 1 Bean for every handcrafted drink, whatever the
          size or price. 10 Beans earns a free drink, any size, with up to
          five customisations. Older pages that say 8 Beans are out of date;
          the rule changed in August 2023.
        </p>
        <p>
          Bring a reusable cup and you earn an extra Bean per drink. That means
          a free drink after five drinks instead of ten. Two Beans can also
          buy a Swap, such as a syrup, an extra shot or a dairy alternative.
        </p>
        <p>
          Free-drink rewards expire three months after they are issued. Beans
          expire after 12 months without activity.{" "}
          <Link href="/costa-express-menu/">Costa Express</Link> machine drinks
          earn Beans, but you cannot spend rewards at a machine.
        </p>
        <p>
          The app also lets you order ahead with Click and Collect at
          participating stores. That skips the queue and avoids{" "}
          <Link href="/costa-delivery/">delivery</Link> markups. App-only
          offers appear from time to time, so check before you order.
        </p>
        <p>
          The cheapest Costa coffee of all comes from a{" "}
          <Link href="/costa-express-menu/">Costa Express machine</Link>.
          Regular drinks cost £2.20 to £2.95 in petrol stations, supermarkets,
          hospitals and universities. It is the same Mocha Italia blend for
          roughly half the shop price.
        </p>
        <p>
          Put together, the cheapest order playbook is simple. Use Express
          machines for daily coffee, collect Beans with a reusable cup, order
          small instead of medium, and save the shop visit for drinks a
          machine cannot make.
        </p>

        <h2>Ordering Costa for Delivery</h2>
        <p>
          Costa delivers through Uber Eats, Deliveroo and Just Eat. The{" "}
          <Link href="/costa-delivery/">delivery menu</Link> is smaller than
          the in-store menu, and prices are higher before fees. Hot drinks can
          also arrive lukewarm, which is the most common complaint.
        </p>
        <p>
          Delivery makes sense for a group order or a rainy day. For one
          latte, the maths rarely works. A £4.45 counter drink can pass £6
          once the app markup, service fee and delivery fee are added.
        </p>
        <p>
          If you live near a store, Click and Collect in the Costa app is the
          middle path. You pay counter prices, skip the queue, and still earn
          Beans on every drink.
        </p>

        <h2>Costa Coffee in the UK</h2>
        <p>
          Costa started in London in 1971, founded by brothers Sergio and
          Bruno Costa. Today it has around 2,700 UK stores, more than any
          other coffee-shop chain, plus more than 10,000{" "}
          <Link href="/costa-express-menu/">Costa Express machines</Link>.
        </p>
        <p>
          The Coca-Cola Company owns Costa, having bought it from Whitbread in
          2019. Stores sit on high streets and retail parks, in drive-thrus,
          and inside places like Sainsbury&apos;s and Next, as well as stations
          and airports.
        </p>
        <p>
          That spread explains the price spread. A franchise store in an
          airport and a company store on a small-town high street sell the same
          latte at different prices, and both are &quot;Costa prices&quot;.
        </p>
      </div>

      <div id="faqs" className="mx-auto max-w-4xl px-4">
        <Faq faqs={FAQS} />
      </div>

      <div className="prose-guide mx-auto max-w-4xl px-4 pb-4">
        <h2>Final Words</h2>
        <p>
          The Costa menu is simple once you know which price you are looking
          at. In store, a medium latte is about £4.40. On delivery it is £4.55
          to £4.75 before fees. From an Express machine, a regular coffee can
          cost under £3.
        </p>
        <p>
          Use this page to check the drink, the food and the calories before
          you order. Then pick the channel that fits your day: machine for
          cheap and fast, store for the full menu, delivery only when
          convenience is worth the extra pounds.
        </p>
        <p>
          For seasonal launches and new drinks as they land, follow Costa
          Coffee&apos;s official Instagram page,{" "}
          <a
            href="https://www.instagram.com/costacoffee/"
            target="_blank"
            rel="noopener noreferrer"
          >
            @costacoffee on Instagram
          </a>
          .
        </p>
      </div>
    </>
  );
}

import Link from "next/link";
import { GuideShell, Faq, JsonLd, ItemCard } from "@/components/ui";
import { pageMeta, faqSchema, breadcrumbSchema } from "@/lib/seo";
import { itemsByCategory } from "@/data/menu";

export const metadata = pageMeta({
  title: "Costa Breakfast Menu UK 2026 | Baps, Deals & Prices",
  description:
    "Costa breakfast menu prices for December 2026: sausage and bacon baps from £4.70, croissants, breakfast deals until 11am, calories and the cheapest combo.",
  path: "/costa-breakfast-menu/",
});

const CRUMBS = [
  { name: "Home", href: "/" },
  { name: "Costa Breakfast Menu", href: "/costa-breakfast-menu/" },
];

const FAQS = [
  {
    q: "What time does Costa breakfast finish?",
    a: "Breakfast deals and bap offers usually run until 11am. Pastries and the all day breakfast wrap stay available later, while stocks last.",
  },
  {
    q: "How much is a Costa breakfast bap?",
    a: "Sausage, bacon and egg baps cost £4.70 to £5.00 on delivery apps, and about £4.70 in most stores. Travel locations charge more.",
  },
  {
    q: "Does Costa do a vegan breakfast?",
    a: "There is no vegan bap. Vegan choices at breakfast are limited to items like porridge made with a plant milk, toast, and some sweet bakes. Check the vegan filter on Costa's online menu.",
  },
  {
    q: "Is Costa breakfast halal?",
    a: "No. Costa is not halal-certified in the UK, and the sausage and bacon baps contain pork.",
  },
  {
    q: "What is the lowest-calorie Costa breakfast?",
    a: "The egg and mushroom bap at 339 calories is the lightest bap. Porridge, toast or a granola pot with an Americano or tea is lighter still.",
  },
];

export default function Page() {
  return (
    <GuideShell
      title="Costa Breakfast Menu With Prices in the UK (December 2026)"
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
        src="/images/cat-breakfast.webp"
        alt="Costa menus UK — breakfast baps and croissants"
        width={1200}
        height={800}
        className="mt-2 w-full rounded-2xl object-cover"
      />
      <p>
        A sausage or bacon bap on the Costa breakfast menu costs £4.70 to £5.00
        on delivery apps, and about £4.70 in most stores. Add a{" "}
        <Link href="/costa-latte-price/">medium latte</Link> and breakfast
        comes to roughly £9.10 at the counter. Order the same meal for delivery
        and fees can push it past £11.
      </p>
      <p>
        The catch most pages miss: Costa breakfast deals run in the morning
        only, usually until 11am. Turn up at noon expecting the deal price and
        you will pay full price for every item.
      </p>
      <p>
        This guide lists every breakfast item with prices and calories,
        explains the deals, and shows the cheapest filling combo. Prices were
        checked on 15 December 2026 and are labelled by where you buy, because
        Costa has no single national price list.
      </p>

      <h2>Costa Breakfast Items</h2>
      <div className="mt-4 grid gap-4 sm:grid-cols-2">
        {itemsByCategory("breakfast").map((item) => (
          <ItemCard key={item.slug} item={item} altContext="costa-breakfast-menu" />
        ))}
      </div>

      <h2>Costa Breakfast Menu Prices at a Glance</h2>
      <table>
        <thead>
          <tr>
            <th scope="col">Breakfast item</th>
            <th scope="col">Price</th>
            <th scope="col">Calories</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td>
              <Link href="/menu/breakfast/pork-sausage-bap/">
                Pork Sausage Bap
              </Link>
            </td>
            <td>£4.70–£5.00 delivery</td>
            <td>515 kcal</td>
          </tr>
          <tr>
            <td>
              <Link href="/menu/breakfast/smoked-bacon-bap/">
                Smoked Bacon Bap
              </Link>
            </td>
            <td>£4.70–£5.00 delivery</td>
            <td>343 kcal</td>
          </tr>
          <tr>
            <td>
              <Link href="/menu/breakfast/egg-mushroom-bap/">
                Egg &amp; Mushroom Bap
              </Link>
            </td>
            <td>£4.70–£4.80 delivery</td>
            <td>339 kcal</td>
          </tr>
          <tr>
            <td>
              <Link href="/menu/breakfast/all-day-breakfast-wrap/">
                All Day Breakfast Wrap
              </Link>
            </td>
            <td>£5.85–£6.00 delivery</td>
            <td>604 kcal</td>
          </tr>
          <tr>
            <td>
              <Link href="/menu/breakfast/tomato-cheddar-croissant/">
                Tomato &amp; Mature Cheddar Croissant
              </Link>
            </td>
            <td>£4.65–£4.95 delivery</td>
            <td>396 kcal</td>
          </tr>
          <tr>
            <td>
              <Link href="/menu/breakfast/croissant/">
                Plain Croissant and Pastries
              </Link>
            </td>
            <td>£2.90–£3.40</td>
            <td>varies</td>
          </tr>
          <tr>
            <td>
              <Link href="/menu/breakfast/yoghurt-granola-pot/">
                Yoghurt Granola Pot
              </Link>
            </td>
            <td>around £3.60</td>
            <td>check in store</td>
          </tr>
          <tr>
            <td>
              <Link href="/menu/breakfast/porridge/">Porridge and Toast</Link>
            </td>
            <td>store price varies</td>
            <td>check in store</td>
          </tr>
        </tbody>
      </table>


      <p>
        In-store prices are usually a little lower than delivery prices for the
        same item. London, stations, airports and motorway services sit at the
        top of every range.
      </p>

      <h2>The Baps: Sausage, Bacon and Egg</h2>
      <p>
        The{" "}
        <Link href="/menu/breakfast/pork-sausage-bap/">pork sausage bap</Link>{" "}
        is the biggest breakfast on the menu at 515 calories. It costs £4.70 to
        £5.00 on delivery. If you want a breakfast that keeps you full until
        lunch, this is the one.
      </p>
      <p>
        The{" "}
        <Link href="/menu/breakfast/smoked-bacon-bap/">smoked bacon bap</Link>{" "}
        costs the same but carries only 343 calories. Same price, much lighter.
        For most people it is the better everyday choice.
      </p>
      <p>
        The{" "}
        <Link href="/menu/breakfast/egg-mushroom-bap/">
          egg and mushroom bap
        </Link>{" "}
        is the vegetarian option at £4.70 to £4.80 and 339 calories. It is also
        the joint-lightest bap, which makes it a smart pick with a milky
        coffee.
      </p>
      <p>
        None of the baps is <Link href="/costa-vegan-menu/">vegan</Link>, and
        Costa is not <Link href="/is-costa-halal/">halal-certified</Link> in the
        UK. If either matters to you, the croissant, porridge, toast and
        granola pot are safer starting points. Always check the{" "}
        <Link href="/costa-allergen-menu/">allergen information</Link> in
        store.
      </p>

      <h2>Wraps, Croissants and Lighter Breakfasts</h2>
      <p>
        The{" "}
        <Link href="/menu/breakfast/all-day-breakfast-wrap/">
          all day breakfast wrap
        </Link>{" "}
        costs £5.85 to £6.00 on delivery and packs 604 calories. As the name
        says, it is not tied to the morning, so it is the fallback if you miss
        the 11am deal window.
      </p>
      <p>
        A{" "}
        <Link href="/menu/breakfast/tomato-cheddar-croissant/">
          tomato and mature cheddar croissant
        </Link>{" "}
        costs £4.65 to £4.95 with 396 calories.{" "}
        <Link href="/menu/breakfast/croissant/">Plain croissants</Link> and
        other pastries cost £2.90 to £3.40, which makes them the cheapest warm
        breakfast in the cabinet.
      </p>
      <p>
        For a lighter start, look at{" "}
        <Link href="/menu/breakfast/porridge/">porridge</Link>, toast, or the{" "}
        <Link href="/menu/breakfast/yoghurt-granola-pot/">
          yoghurt granola pot
        </Link>{" "}
        at about £3.60. Pair one with a{" "}
        <Link href="/menu/hot-drinks/english-breakfast-tea/">tea</Link> at
        about £3.50 and breakfast stays near £7 in store.
      </p>

      <h2>Costa Breakfast Deals and the 11am Rule</h2>
      <p>
        Costa has promoted a croissant or toast with a coffee from £4.99, with
        a bap upgrade from £6.49, at participating stores.{" "}
        <Link href="/costa-deals/">Deals</Link> rotate and not every store runs
        them, so check the board or the app before you order.
      </p>
      <p>
        Delivery breakfast deals cost more. A breakfast bap meal for one has
        been listed at £7.49 on delivery, and a bakery meal at £6.29. The same
        food collected in store is usually cheaper.
      </p>
      <p>
        The timing rule is the part people get wrong. Bap deals are a morning
        offer, usually until 11am. Pastries, toasties and cakes continue all
        day, but at normal prices.
      </p>
      <p>
        If you buy breakfast at Costa most days, the{" "}
        <Link href="/costa-club/">Costa Club app</Link> matters more than any
        single deal. You earn a Bean per drink, an extra Bean with a reusable
        cup, and a free drink at 10 Beans.
      </p>

      <h2>Breakfast Calories: Light to Heavy</h2>
      <p>
        The lightest bap breakfast is the{" "}
        <Link href="/menu/breakfast/egg-mushroom-bap/">
          egg and mushroom bap
        </Link>{" "}
        at 339 calories. Add a{" "}
        <Link href="/menu/hot-drinks/latte/">medium latte</Link> at 146{" "}
        <Link href="/costa-calories/">calories</Link> and the meal is 485
        calories. Swap the latte for an{" "}
        <Link href="/menu/hot-drinks/americano/">Americano</Link> at 18
        calories and it drops to 357.
      </p>
      <p>
        The heaviest is the{" "}
        <Link href="/menu/breakfast/all-day-breakfast-wrap/">
          all day breakfast wrap
        </Link>{" "}
        at 604 calories. With a{" "}
        <Link href="/menu/hot-drinks/mocha/">mocha</Link> at 279 calories, that
        single meal passes 880 calories. Fine as a treat, heavy as a daily
        habit.
      </p>
      <p>
        A bacon bap with a{" "}
        <Link href="/menu/hot-drinks/cappuccino/">cappuccino</Link> comes to
        about 483 calories. A sausage bap with a latte is about 661. Small
        swaps save more than skipping breakfast ever will.
      </p>

      <h2>The Cheapest Filling Costa Breakfast</h2>
      <p>
        In store, the best value is a{" "}
        <Link href="/menu/breakfast/croissant/">plain croissant</Link> at £2.90
        to £3.40 with a{" "}
        <Link href="/menu/hot-drinks/english-breakfast-tea/">tea</Link> at
        about £3.50. That is breakfast for roughly £6.40 to £6.90, with no
        delivery fees.
      </p>
      <p>
        Want protein? Take the{" "}
        <Link href="/menu/breakfast/egg-mushroom-bap/">
          egg and mushroom bap
        </Link>{" "}
        at about £4.70 and an{" "}
        <Link href="/menu/hot-drinks/americano/">Americano</Link> at £3.80 to
        £4.20. You get a hot, filling breakfast near £8.50, and it earns a Bean
        toward a free drink.
      </p>
      <p>
        The most expensive route is{" "}
        <Link href="/costa-delivery/">delivery</Link>. App prices are higher,
        then service and delivery fees land on top. For one person, collecting
        in store almost always wins.
      </p>


      <Faq faqs={FAQS} />

      <h2>Final Words</h2>
      <p>
        The Costa breakfast menu is good value if you play it right. Come
        before 11am for deals, collect in store instead of paying delivery
        fees, and use a reusable cup to earn free drinks twice as fast.
      </p>
      <p>
        Prices were checked on 15 December 2026. Costa can change prices at any time, and your
        store board is the final word. This is an independent guide and is not
        affiliated with Costa Coffee.
      </p>
      <p>
        See the <Link href="/">full Costa menu with prices</Link> for drinks,
        lunch and Christmas items, and check Costa&apos;s official menu for
        live allergen information.
      </p>
    </GuideShell>
  );
}

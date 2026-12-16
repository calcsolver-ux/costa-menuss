import Link from "next/link";
import { GuideShell, Faq, JsonLd, ItemCard } from "@/components/ui";
import { pageMeta, faqSchema, breadcrumbSchema } from "@/lib/seo";
import { ITEMS } from "@/data/menu";

export const metadata = pageMeta({
  title: "Costa Food Menu UK 2026 | Toasties, Cakes & Prices",
  description:
    "Costa food menu prices UK, checked Dec 2026: toasties from £4.49, paninis, cakes, lunch deals, vegan and gluten-free picks, plus delivery price warnings.",
  path: "/costa-food-menu/",
});

const CRUMBS = [
  { name: "Home", href: "/" },
  { name: "Costa Food Menu", href: "/costa-food-menu/" },
];

const FAQS = [
  {
    q: "Does Costa sell hot food all day?",
    a: "Yes. Toasties, paninis, mac & cheese and sausage rolls sell all day while stocks last. Only breakfast baps and breakfast deals are tied to the morning, usually until 11am.",
  },
  {
    q: "Can I get a Costa toastie heated for delivery?",
    a: "Stores heat toasties before handing them to riders, but they cool on the journey. Many customers find delivered toasties soft rather than crisp. Collecting in store gives a better result.",
  },
  {
    q: "Are Costa food prices the same in every store?",
    a: "No. Franchise stores and shops in stations, airports, motorway services and hospitals often charge more. Delivery apps add their own markup on top of store prices.",
  },
  {
    q: "What is the highest-calorie food at Costa?",
    a: "From the items checked here, the nacho chilli cheese and chicken toastie leads at 586 calories. Mac & cheese follows at 567 calories. A basic beanz toastie is far lighter at 324.",
  },
  {
    q: "Does Costa sell gift cards for food and drink?",
    a: "Yes, Costa sells gift cards that work across food and drink in Great Britain. Terms differ in Northern Ireland, so check before you buy one as a gift.",
  },
];

const CARD_SLUGS = [
  "ham-cheese-toastie",
  "heinz-beanz-cheese-toastie",
  "vegan-ham-cheeze-toastie",
  "philly-cheesesteak-toastie",
  "mac-and-cheese",
  "pork-apple-sausage-roll",
  "blueberry-muffin",
  "oaty-flapjack",
];

export default function Page() {
  const cards = CARD_SLUGS.map((slug) =>
    ITEMS.find((i) => i.slug === slug),
  ).filter((i) => i !== undefined);

  return (
    <GuideShell
      title="Costa Food Menu UK: Toasties, Cakes and Prices (December 2026)"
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
        src="/images/cat-toasties-lunch.webp"
        alt="Costa menu prices — toasties and lunch items"
        width={1200}
        height={800}
        className="mt-2 w-full rounded-2xl object-cover"
      />
      <p>
        A hot toastie on the Costa food menu starts at £4.49 on delivery apps,
        and a sandwich can cost as little as £3.60. But order the premium
        toastie on delivery and you can pay £7.30 for lunch before fees. This
        page shows every price tier, so you know what is worth it.
      </p>
      <p>
        Costa does not publish one national price list. Its website lists the
        food with no prices at all. So each price below says where it came
        from: in-store typical or delivery app, checked 15 December 2026.
      </p>
      <p>
        For drinks to go with your food, see our{" "}
        <Link href="/costa-drinks-menu/">Costa drinks menu</Link>. For the full
        picture, start at the <Link href="/">Costa menu with prices</Link>.
      </p>

      <h2>Costa Toasties, Lunch and Cakes</h2>
      <div className="mt-4 grid gap-4 sm:grid-cols-2">
        {cards.map((item) => (
          <ItemCard key={item.slug} item={item} altContext="costa-food-menu" />
        ))}
      </div>

      <h2>Costa Toasties: All Price Tiers</h2>
      <p>
        Toasties carry the lunch menu, and they split into three clear price
        tiers. The basic tier costs £4.49 to £4.60 on delivery apps. In store,
        expect a similar price on a normal high street.
      </p>
      <table>
        <thead>
          <tr>
            <th scope="col">Toastie</th>
            <th scope="col">Delivery app price</th>
            <th scope="col">Calories</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td>
              <Link href="/menu/toasties-lunch/ham-cheese-toastie/">
                Ham &amp; Cheese Toastie
              </Link>
            </td>
            <td>£4.49–£4.60</td>
            <td>358 kcal</td>
          </tr>
          <tr>
            <td>
              <Link href="/menu/toasties-lunch/heinz-beanz-cheese-toastie/">
                Heinz Beanz &amp; Cheese Toastie
              </Link>
            </td>
            <td>£4.49–£4.60</td>
            <td>324 kcal</td>
          </tr>
          <tr>
            <td>
              <Link href="/menu/toasties-lunch/vegan-ham-cheeze-toastie/">
                Vegan Ham &amp; Cheeze Toastie
              </Link>
            </td>
            <td>£4.49–£4.60</td>
            <td>335 kcal</td>
          </tr>
          <tr>
            <td>
              <Link href="/menu/toasties-lunch/four-cheese-toastie/">
                Four Cheese Toastie
              </Link>
            </td>
            <td>£5.65–£6.05</td>
            <td>473 kcal</td>
          </tr>
          <tr>
            <td>
              <Link href="/menu/toasties-lunch/nacho-chilli-cheese-chicken-toastie/">
                Nacho Chilli Cheese &amp; Chicken Toastie
              </Link>
            </td>
            <td>£6.10–£6.25</td>
            <td>586 kcal</td>
          </tr>
          <tr>
            <td>
              <Link href="/menu/toasties-lunch/philly-cheesesteak-toastie/">
                Philly Cheesesteak Toastie
              </Link>
            </td>
            <td>£6.90–£7.30</td>
            <td>508 kcal</td>
          </tr>
        </tbody>
      </table>


      <p>
        The jump from basic to premium is big. A{" "}
        <Link href="/menu/toasties-lunch/philly-cheesesteak-toastie/">
          Philly cheesesteak toastie
        </Link>{" "}
        costs about £2.50 more than a{" "}
        <Link href="/menu/toasties-lunch/ham-cheese-toastie/">
          ham and cheese
        </Link>{" "}
        one, for 150 extra calories. If you just want a hot, filling lunch, the
        basic tier wins.
      </p>
      <p>
        The{" "}
        <Link href="/menu/toasties-lunch/heinz-beanz-cheese-toastie/">
          Heinz Beanz &amp; Cheese toastie
        </Link>{" "}
        is the lightest hot lunch at 324 calories. It is also vegetarian. The{" "}
        <Link href="/menu/toasties-lunch/nacho-chilli-cheese-chicken-toastie/">
          nacho chilli chicken toastie
        </Link>{" "}
        is the heaviest at 586 calories, close to a full dinner.
      </p>
      <p>
        One short <Link href="/costa-christmas-menu/">Christmas</Link> note:
        festive toasties and bakes join the cabinet each winter while stocks
        last. Prices and dates change every year, so check the board in store.
      </p>

      <h2>Paninis, Sandwiches and Wraps</h2>
      <p>
        Paninis cost £5.70 to £6.15 on delivery apps. They sit between basic
        and premium toasties on price. Fillings rotate, so check the cabinet or
        the app for today&apos;s choice.
      </p>
      <p>
        Sandwiches are the cheapest cold lunch at £3.60 to £4.60 on delivery.
        That makes a sandwich plus a{" "}
        <Link href="/menu/hot-drinks/english-breakfast-tea/">tea</Link> one of
        the lowest-cost lunches in the shop. Wraps cost about £5.85 on
        delivery.
      </p>
      <p>
        Cold food also travels better than hot food. If you order on a{" "}
        <Link href="/costa-delivery/">delivery app</Link>, a sandwich arrives as
        it left. A toastie can arrive soft and lukewarm, which is a common
        complaint.
      </p>

      <h2>Mac &amp; Cheese and Sausage Roll</h2>
      <p>
        <Link href="/menu/toasties-lunch/mac-and-cheese/">Mac &amp; cheese</Link>{" "}
        costs £6.49 to £6.70 on delivery apps and carries 567 calories. It is
        warm, rich and filling. Treat it as a main meal, not a side.
      </p>
      <p>
        A{" "}
        <Link href="/menu/toasties-lunch/pork-apple-sausage-roll/">
          sausage roll
        </Link>{" "}
        costs about £4.10 on delivery with 384 calories. It is one of the
        cheapest hot items in the cabinet. Pair it with a tea and lunch stays
        under £8 even on an app.
      </p>
      <p>
        Both items contain pork or dairy, so neither suits{" "}
        <Link href="/costa-vegan-menu/">vegan</Link> or{" "}
        <Link href="/is-costa-halal/">halal</Link> diets. Costa is not
        halal-certified in the UK, and pork items sit across the menu.
      </p>

      <h2>Cakes, Muffins, Cookies and Snacks</h2>
      <p>
        The sweet cabinet starts lower than most people expect. Cookies cost
        £3.15 to £3.35 on delivery, and an{" "}
        <Link href="/menu/cakes-snacks/oaty-flapjack/">oaty flapjack</Link> is
        £3.15 to £3.20 with 256 calories.
      </p>
      <table>
        <thead>
          <tr>
            <th scope="col">Sweet item</th>
            <th scope="col">Delivery app price</th>
            <th scope="col">Calories</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td>
              <Link href="/menu/cakes-snacks/milk-chocolate-cookie/">
                Cookie
              </Link>
            </td>
            <td>£3.15–£3.35</td>
            <td>359–364 kcal</td>
          </tr>
          <tr>
            <td>
              <Link href="/menu/cakes-snacks/oaty-flapjack/">
                Oaty Flapjack
              </Link>
            </td>
            <td>£3.15–£3.20</td>
            <td>256 kcal</td>
          </tr>
          <tr>
            <td>
              <Link href="/menu/cakes-snacks/chocolate-brownie/">Brownie</Link>
            </td>
            <td>£3.45</td>
            <td>371 kcal</td>
          </tr>
          <tr>
            <td>
              <Link href="/menu/cakes-snacks/blueberry-muffin/">Muffin</Link>
            </td>
            <td>£3.55–£3.75</td>
            <td>390–403 kcal</td>
          </tr>
          <tr>
            <td>Loaf Cake</td>
            <td>£3.95–£4.20</td>
            <td>varies</td>
          </tr>
          <tr>
            <td>
              <Link href="/menu/cakes-snacks/carrot-walnut-cake/">
                Carrot &amp; Walnut Cake
              </Link>
            </td>
            <td>£4.49–£4.80</td>
            <td>497 kcal</td>
          </tr>
          <tr>
            <td>Crisps and small snacks</td>
            <td>£1.65–£2.65</td>
            <td>varies</td>
          </tr>
        </tbody>
      </table>
      <p>
        A{" "}
        <Link href="/menu/cakes-snacks/blueberry-muffin/">muffin</Link> at
        £3.55 to £3.75 carries about 400 calories. That is more than a{" "}
        <Link href="/menu/toasties-lunch/ham-cheese-toastie/">
          ham and cheese toastie
        </Link>
        . If you want cake and coffee together, the afternoon deal below beats
        buying both alone.
      </p>
      <p>
        The{" "}
        <Link href="/menu/cakes-snacks/carrot-walnut-cake/">
          carrot and walnut cake
        </Link>{" "}
        is the richest slice at 497 calories. The flapjack is the lightest
        sweet pick and one of the vegan options too.
      </p>

      <h2>Lunch Deals and the Afternoon Cake Deal</h2>
      <p>
        Costa has promoted a{" "}
        <Link href="/costa-deals/">lunch deal</Link> of a toastie plus coffee
        for £6.49, with crisps for £1 more, at participating stores. Bought
        alone, a basic toastie and a{" "}
        <Link href="/costa-latte-price/">medium latte</Link> would cost about
        £9. The deal saves real money.
      </p>
      <p>
        On delivery apps, a lunch meal for one has been listed at £10.00. That
        is £3.51 more than the in-store deal for a similar lunch, before
        delivery fees. Collecting in store is the cheaper habit.
      </p>
      <p>
        In the afternoon, Costa has promoted cake plus coffee from £5.49
        between 2pm and 5pm at participating stores. Deals rotate and stores
        opt in or out, so check the app or the counter board before you order.
      </p>
      <p>
        Breakfast has its own deals before 11am. We cover baps, pastries and
        morning bundles on the{" "}
        <Link href="/costa-breakfast-menu/">Costa breakfast menu</Link> page.
      </p>

      <h2>Vegan, Gluten-Free and Halal: The Honest Picture</h2>
      <p>
        Here is the truth most pages skip: Costa has only one{" "}
        <Link href="/costa-vegan-menu/">vegan</Link> savoury item, the{" "}
        <Link href="/menu/toasties-lunch/vegan-ham-cheeze-toastie/">
          vegan ham and cheeze toastie
        </Link>{" "}
        at 335 calories. If it sells out, lunch gets hard for vegan customers.
      </p>
      <p>
        Vegan sweet options are better. Look for the{" "}
        <Link href="/menu/cakes-snacks/biscoff-cheezecake/">
          Biscoff cheezecake
        </Link>
        , gingernut loaf cake, toffee apple crumble,{" "}
        <Link href="/menu/cakes-snacks/double-chocolate-cookie/">
          double chocolate cookie
        </Link>{" "}
        and{" "}
        <Link href="/menu/cakes-snacks/oaty-flapjack/">oaty flapjack</Link>.
        The official online menu has a vegan filter to help you check.
      </p>
      <p>
        Gluten-free choice is limited. Stores stock items like a gluten-free
        brownie, and some carry a gluten-free toastie. Shared ovens and tongs
        mean Costa cannot promise any item is fully{" "}
        <Link href="/costa-allergen-menu/">allergen-free</Link>.
      </p>
      <p>
        Costa is not <Link href="/is-costa-halal/">halal-certified</Link> in the
        UK. Sausage baps, bacon baps, ham toasties and sausage rolls are core
        menu items. Vegetarian choices, like the beanz toastie, are the safer
        route.
      </p>
      <p>
        For full numbers by item, see our{" "}
        <Link href="/costa-calories/">Costa calories</Link> page.
      </p>

      <h2>Cheapest Lunch Picks at Costa</h2>
      <p>
        You can eat lunch at Costa for under £5 if you choose well. These are
        the best-value picks from the prices above.
      </p>
      <ul>
        <li>
          Cheapest lunch: a sandwich at £3.60 to £4.60 on delivery, less in
          store.
        </li>
        <li>
          Cheapest hot lunch: a{" "}
          <Link href="/menu/toasties-lunch/pork-apple-sausage-roll/">
            sausage roll
          </Link>{" "}
          at about £4.10, or a basic toastie from £4.49.
        </li>
        <li>
          Cheapest lunch with coffee: the £6.49 toastie and coffee deal in
          store.
        </li>
        <li>
          Cheapest sweet treat: a cookie or flapjack from £3.15, or crisps
          from £1.65.
        </li>
        <li>
          Best afternoon value: cake plus coffee from £5.49 between 2pm and
          5pm.
        </li>
      </ul>
      <p>
        Skip delivery apps for a single lunch if you can. App prices run higher
        than counter prices, and fees stack on top. Order ahead in the{" "}
        <Link href="/costa-club/">Costa app</Link> and collect instead.
      </p>
      <p>
        For the hot lunch counter in detail, see our <Link href="/costa-toasties-menu/">Costa toasties and lunch menu</Link>,
        and for the sweet cabinet, the <Link href="/costa-cakes-menu/">Costa cakes and bakes menu</Link>.
      </p>


      <Faq faqs={FAQS} />

      <h2>Final Words</h2>
      <p>
        The Costa food menu rewards simple choices. A basic toastie from £4.49,
        a sandwich from £3.60, or the £6.49 lunch deal all beat the premium end
        of the cabinet. Save the £7 toasties for days when you really want
        them.
      </p>
      <p>
        Prices were checked on 15 December 2026 against delivery listings and Costa&apos;s own
        announcements. Your store board is always the final word. This is an
        independent guide and is not affiliated with Costa Coffee.
      </p>
      <p>Sources: Costa official menu and Costa delivery partners.</p>
    </GuideShell>
  );
}

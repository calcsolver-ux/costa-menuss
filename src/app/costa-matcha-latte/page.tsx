import Link from "next/link";
import { GuideShell, Faq, JsonLd, ItemCard } from "@/components/ui";
import { pageMeta, faqSchema, breadcrumbSchema } from "@/lib/seo";
import { ITEMS } from "@/data/menu";

export const metadata = pageMeta({
  title: "Costa Matcha Latte UK 2026 | Price, Iced & Calories",
  description:
    "Costa matcha latte price UK, checked Dec 2026: £4.95 in store, £5.15–£5.35 delivery, iced and strawberry coconut versions, calories and milk charges.",
  path: "/costa-matcha-latte/",
});

const FAQS = [
  {
    q: "How much is a matcha latte at Costa?",
    a: "£4.95 in most stores, and £5.15 to £5.35 on delivery apps. The price rose 20p in October 2026, so older pages showing £4.75 are out of date.",
  },
  {
    q: "Does Costa do an iced matcha latte?",
    a: "Yes. The iced matcha latte launched with the hot version in January 2026 and costs about the same, around £4.95 in store.",
  },
  {
    q: "How many calories are in a Costa matcha latte?",
    a: "Costa's official guide says 138 calories for a medium 340ml serving. Some trackers publish far higher figures, so check your size and milk on Costa's website before relying on any number.",
  },
  {
    q: "Is the Costa matcha latte vegan?",
    a: "It can be, if you choose a plant milk. Soya is free, while oat and coconut usually add about 45p. Tell the team about allergies, because shared equipment is used.",
  },
  {
    q: "Does the Costa matcha latte contain coffee?",
    a: "No. Matcha is powdered green tea, not coffee. It still contains caffeine from the tea, so it is not a caffeine-free drink.",
  },
  {
    q: "When did Costa start selling matcha?",
    a: "January 2026, in all UK stores. A Gingerbread Iced Matcha joined for Christmas, from £5.35 while stocks last.",
  },
];

const CRUMBS = [
  { name: "Home", href: "/" },
  { name: "Costa Matcha Latte", href: "/costa-matcha-latte/" },
];

const HIGHLIGHTS = [
  "matcha-latte",
  "iced-matcha-latte",
  "strawberry-coconut-matcha-iced-latte",
  "gingerbread-iced-matcha",
]
  .map((slug) => ITEMS.find((i) => i.slug === slug))
  .filter((i) => i !== undefined);

export default function Page() {
  return (
    <GuideShell
      title="Costa Matcha Latte Price in the UK (December 2026)"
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
        src="/images/items/matcha-latte.webp"
        alt="Costa coffee menu — matcha latte"
        width={1200}
        height={675}
        className="mt-4 aspect-[16/9] w-full rounded-2xl object-cover"
      />
      <p>
        A Costa <Link href="/menu/hot-drinks/matcha-latte/">matcha latte</Link>{" "}
        costs £4.95 in store in most UK towns. Order it on a delivery app and
        you will pay £5.15 to £5.35, before delivery fees. The iced version
        sits in the same price band.
      </p>
      <p>
        That £4.95 is new. Costa put the matcha price up by 20p in October
        2026, from £4.75. Any page still showing £4.75 is out of date, and
        there are plenty of them.
      </p>
      <p>
        This guide covers the hot and iced matcha, the strawberry coconut
        version, calories, and milk charges. Prices were checked on 15 December
        2026 and are labelled by where you buy.
      </p>

      <h2>Costa Matcha Drinks</h2>
      <div className="mt-4 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {HIGHLIGHTS.map((item) => (
          <ItemCard key={item.slug} item={item} altContext="costa-matcha-latte" />
        ))}
      </div>

      <h2>Costa Matcha Latte Prices at a Glance</h2>
      <table>
        <thead>
          <tr>
            <th>Matcha drink</th>
            <th>In store (typical)</th>
            <th>Delivery apps</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td>
              <Link href="/menu/hot-drinks/matcha-latte/">Matcha Latte (hot)</Link>
            </td>
            <td>£4.95</td>
            <td>£5.15–£5.35</td>
          </tr>
          <tr>
            <td>
              <Link href="/menu/iced-drinks/iced-matcha-latte/">
                Iced Matcha Latte
              </Link>
            </td>
            <td>around £4.95</td>
            <td>£5.15–£5.35</td>
          </tr>
          <tr>
            <td>
              <Link href="/menu/iced-drinks/strawberry-coconut-matcha-iced-latte/">
                Strawberry Coconut Matcha Iced Latte
              </Link>
            </td>
            <td>check in store</td>
            <td>£6.15–£6.35</td>
          </tr>
          <tr>
            <td>
              <Link href="/menu/christmas/gingerbread-iced-matcha/">
                Gingerbread Iced Matcha (Christmas)
              </Link>
            </td>
            <td>from £5.35</td>
            <td>£6.25–£6.45</td>
          </tr>
        </tbody>
      </table>


      <p>
        London, stations, airports and motorway services usually charge more
        than the in-store figure. Delivery prices also change by store, so your
        app total is the final word.
      </p>

      <h2>When Did Costa Launch the Matcha Latte?</h2>
      <p>
        Costa launched the matcha latte in January 2026, in all of its UK
        stores at once. Costa put the launch at more than 2,800 stores
        nationwide. Hot and iced versions arrived together.
      </p>
      <p>
        Matcha is powdered green tea whisked into steamed milk. It tastes
        earthy and slightly sweet, with no coffee in it at all. If you want a
        warm, milky drink without espresso, this is Costa&apos;s main option
        besides <Link href="/menu/hot-drinks/chai-latte/">chai</Link> and{" "}
        <Link href="/menu/hot-drinks/hot-chocolate/">hot chocolate</Link>.
      </p>

      <h2>Hot Matcha Latte: What You Get</h2>
      <p>
        The hot matcha latte is steamed milk blended with matcha powder, served
        like a latte with a light foam top. It comes in the usual Costa sizes:
        small, medium and large. Older menus call these Primo, Medio and
        Massimo.
      </p>
      <p>
        Going large usually adds about 35p on eligible drinks. That puts a
        large matcha near £5.30 in store. A small costs less, and it is a
        sensible first try if you have never had matcha.
      </p>
      <p>
        At £4.95, the matcha costs about 50p more than a medium{" "}
        <Link href="/costa-latte-price/">latte</Link> at £4.40 to £4.45. You
        are paying for the matcha powder, not extra milk. Whether it is worth
        it depends on how much you like the taste.
      </p>

      <h2>Iced Matcha and the Strawberry Coconut Version</h2>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src="/images/items/iced-matcha-latte.webp"
        alt="Costa menus — iced matcha latte"
        width={1200}
        height={675}
        loading="lazy"
        className="mt-4 aspect-[16/9] w-full rounded-2xl object-cover"
      />
      <p>
        The <Link href="/menu/iced-drinks/iced-matcha-latte/">iced matcha latte</Link>{" "}
        pours matcha and cold milk over ice. It costs about the same as the hot
        version, around £4.95 in store and £5.15 to £5.35 on delivery. Ice
        takes up space in the cup, so you get slightly less milk than the hot
        drink.
      </p>
      <p>
        The{" "}
        <Link href="/menu/iced-drinks/strawberry-coconut-matcha-iced-latte/">
          Strawberry Coconut Matcha Iced Latte
        </Link>{" "}
        is the premium version. It layers strawberry and coconut flavours with
        matcha and costs £6.15 to £6.35 on delivery. That is roughly £1.20 more
        than a plain iced matcha.
      </p>
      <p>
        At Christmas, Costa also sells a{" "}
        <Link href="/menu/christmas/gingerbread-iced-matcha/">
          Gingerbread Iced Matcha Latte
        </Link>{" "}
        from £5.35 in store, while stocks last. It is a seasonal drink, so do
        not expect it after early January.
      </p>

      <h2>Costa Matcha Latte Calories: Read This Carefully</h2>
      <p>
        Costa&apos;s official nutrition guide puts a medium matcha latte at 138{" "}
        <Link href="/costa-calories/">calories</Link> in a 340ml serving, made
        the standard way. That is a little less than a medium latte at 146
        calories.
      </p>
      <p>
        Here is the honest problem: some trackers publish much higher figures,
        with a size split of 227, 365 and 488 calories for small, medium and
        large made with whole milk. Those numbers do not match the official
        guide figure.
      </p>
      <p>
        The gap is too large to be rounding. It may come from a different
        recipe, a sweetened mix, or a tracker error. We could not verify which
        figure your store will match.
      </p>
      <p>
        So use 138 calories as the official guide number for a medium, and
        check the board or Costa&apos;s website for your exact size and milk.
        If calories matter for medical reasons, ask the team before you order.
      </p>
      <p>
        Milk choice moves the number either way. Skimmed milk lowers it, whole
        milk raises it, and syrups or whipped toppings add more. A smaller cup
        is the easiest way to cut calories without changing the drink.
      </p>

      <h2>Milk Choices and Extra Charges</h2>
      <p>
        Soya milk is free at Costa. Oat and coconut milk usually cost about 45p
        extra. Some websites claim every plant milk is free, but that is not
        true in December 2026.
      </p>
      <p>
        That charge matters more on matcha than on coffee. A £4.95 matcha with
        oat milk becomes about £5.40 in store. On delivery, the same drink can
        pass £5.80 before fees.
      </p>
      <p>
        If you want a dairy-free matcha at no extra cost, choose soya. If you
        prefer oat milk for the taste, accept the 45p or earn it back through{" "}
        <Link href="/costa-club/">Costa Club</Link> Swaps, where 2 Beans can
        cover a dairy alternative.
      </p>
      <p>
        Always tell the team about a milk allergy. Shared equipment means Costa
        cannot promise any drink is fully{" "}
        <Link href="/costa-allergen-menu/">allergen-free</Link>, even when the
        recipe itself contains no milk.
      </p>

      <h2>Is the Costa Matcha Latte Worth £4.95?</h2>
      <p>
        For matcha fans, yes, mainly because it is everywhere. With more than
        2,700 UK stores, Costa made matcha a normal high-street drink instead
        of a specialist cafe item. The taste is mild and sweet rather than
        strong or bitter.
      </p>
      <p>
        For coffee drinkers, the maths is harder. A latte costs about 50p less,
        and a <Link href="/menu/hot-drinks/flat-white/">flat white</Link> about
        60p less. If you only want a warm milky drink, those save money every
        visit.
      </p>
      <p>
        The smart way to try it is a small hot matcha in store, not a delivery
        order. You pay the lowest price, taste it fresh, and earn a Bean toward
        a free drink.
      </p>

      <h2>How to Pay Less for Costa Matcha</h2>
      <p>
        Order in store or through Click and Collect in the Costa app.{" "}
        <Link href="/costa-delivery/">Delivery</Link> adds 20p to 40p to the
        drink price, then service and delivery fees on top.
      </p>
      <p>
        Bring a reusable cup. You earn an extra Bean per drink, so a free drink
        comes after five drinks instead of ten. Use that free drink on a large
        matcha and the saving is worth more.
      </p>
      <p>
        Choose soya milk instead of oat or coconut and you skip the 45p charge.
        And skip the strawberry coconut version unless you really want the
        extra flavours.
      </p>


      <Faq faqs={FAQS} />

      <h2>Final Words</h2>
      <p>
        The Costa matcha latte is a £4.95 in-store drink, or £5.15 to £5.35 on
        delivery. The iced version costs about the same, and the strawberry
        coconut version is the expensive treat at over £6 on delivery.
      </p>
      <p>
        Try a small one in store first, pick soya milk to avoid extra charges,
        and collect Beans with a reusable cup. That is the cheapest way to make
        matcha a regular order.
      </p>
      <p>
        Prices were checked on 15 December 2026. Costa can change prices at any
        time, and your store board is the final word. This is an independent
        guide and is not affiliated with Costa Coffee.
      </p>
      <p>
        See the full <Link href="/">Costa menu with prices</Link> and the{" "}
        <Link href="/costa-drinks-menu/">Costa drinks menu</Link> for every
        other drink, and check Costa&apos;s official menu for live nutrition
        and allergen information.
      </p>
    </GuideShell>
  );
}

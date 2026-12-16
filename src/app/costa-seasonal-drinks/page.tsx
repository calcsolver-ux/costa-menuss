import Link from "next/link";
import { GuideShell, Faq, ItemCard, JsonLd } from "@/components/ui";
import { pageMeta, faqSchema, breadcrumbSchema, itemListSchema } from "@/lib/seo";
import { itemsByCategory } from "@/data/menu";

export const metadata = pageMeta({
  title: "Costa Seasonal Drinks 2026: Christmas, Autumn & Summer",
  description:
    "Costa seasonal drinks hub checked 16 Dec 2026: Christmas range from 22 Oct, autumn Maple Hazel, spring Sweet Ube and summer iced rotations, with prices.",
  path: "/costa-seasonal-drinks/",
});

const faqs = [
  { q: "What are the current Costa seasonal drinks?", a: "In December 2026 the seasonal range is the Christmas menu, launched on 22 October 2026: Golden Hazel Latte with Ferrero Rocher, Gingerbread Latte, Caramel Nutcracker Latte, Gingerbread Iced Matcha, Ultimate Yule Brownie drinks, and Black Forest and Terry's Chocolate Orange hot chocolates, while stocks last." },
  { q: "When does the Costa Christmas menu end?", a: "Costa sells the Christmas range while stocks last rather than to a fixed end date. It usually runs into early January, but individual items can sell out in individual stores during December, so order a favourite sooner rather than later." },
  { q: "What were the Costa autumn drinks in 2026?", a: "Autumn 2026 centred on a Maple Hazel range of five drinks, reported in October 2026. Our research did not verify every drink name and price in that range, so this hub does not invent them; by December the Christmas range had taken over the seasonal slot." },
  { q: "What did Costa sell in spring and summer 2026?", a: "Spring 2026, from 5 March, brought Sweet Ube Hot Chocolate and Frappé and a Cherry Vanilla Iced Matcha. Summer 2026, from 30 April, brought an Iced Oat Velvetino, Hazelnut Crème, a Sweet Ube iced range and refreshers. Not all of those items were still on the December menu." },
  { q: "Are Costa seasonal drinks more expensive?", a: "Usually, yes. Small Christmas lattes started at £4.55 in store in December 2026, already above a medium everyday latte at £4.40 to £4.45, and delivery listings ran roughly 70p to £1.10 above the small in-store from-price before fees." },
  { q: "Will spring or summer Costa drinks come back?", a: "We do not know. Our research checked on 16 December 2026 does not confirm return dates for the Sweet Ube, Cherry Vanilla or summer iced ranges, and seasonal items are sold while stocks last. This hub will be updated when a new rotation is announced." },
  { q: "Can seasonal drinks be made vegan or dairy-free?", a: "Some can, with a plant-milk swap — soya milk is free, while oat and coconut usually add about 45p. But chocolate-sauce drinks such as hot chocolates cannot be made dairy-free by swapping the milk, so check the recipe and allergen guide before ordering." },
];

const crumbs = [
  { name: "Home", href: "/" },
  { name: "Costa Seasonal Drinks", href: "/costa-seasonal-drinks/" },
];

export default function Page() {
  const items = itemsByCategory("christmas");
  return (
    <>
      <JsonLd data={faqSchema(faqs)} />
      <JsonLd data={breadcrumbSchema(crumbs.map((c) => ({ name: c.name, path: c.href })))} />
      <JsonLd
        data={itemListSchema(
          "Costa Christmas seasonal drinks and food",
          items.map((i) => ({ name: i.name, path: `/menu/${i.category}/${i.slug}/` })),
        )}
      />
      <GuideShell
        title="Costa Seasonal Drinks: Christmas, Autumn, Spring and Summer"
        intro="Costa seasonal drinks rotate through the year: a Christmas range from late October, autumn specials before it, and spring and summer iced ranges earlier in 2026. This hub is the parent page for each rotation — starting with the live Costa Christmas menu — and it is honest about which past ranges we can price and which we can only date. Checked 16 December 2026."
        crumbs={crumbs}
      >
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src="/images/cat-christmas.webp" alt="Costa menus — Costa seasonal drinks, from Christmas lattes to summer iced specials" width={1200} height={675} className="w-full rounded-2xl object-cover" />
        <h2>Seasonal items we track now: Christmas 2026</h2>
        <div className="mt-4 grid gap-4 sm:grid-cols-2">
          {items.map((item) => (
            <ItemCard key={item.slug} item={item} altContext="costa-seasonal-drinks" />
          ))}
        </div>

        <h2>Costa seasonal drinks rotation at a glance</h2>
        <p>
          Read this table as a calendar, not a promise. Costa sells seasonal ranges while stocks
          last, launch dates move, and an item that headlined spring may be gone by summer. The
          Christmas row is live and priced; the earlier 2026 rows are dated from our research
          checked on 16 December 2026, and where we could not verify a name or a price, the
          table says so instead of guessing. The live range has its own page: go down to the{" "}
          <Link href="/costa-christmas-menu/">Costa Christmas menu</Link> for festive prices,
          then come back up to this seasonal hub for the rest of the year.
        </p>
        <table>
          <thead>
            <tr><th>Season (2026)</th><th>Rotation from our research</th><th>Dates and status (checked 16 Dec 2026)</th><th>Prices (channel-labelled)</th></tr>
          </thead>
          <tbody>
            <tr><td>Christmas / winter</td><td>Golden Hazel Latte with Ferrero Rocher, Gingerbread Latte, Caramel Nutcracker Latte and Iced Latte, Gingerbread Iced Matcha, Ultimate Yule Brownie Latte and Hot Chocolate, Black Forest and Terry&apos;s Chocolate Orange hot chocolates, plus festive food</td><td>Launched 22 Oct 2026, UK and Ireland; while stocks last, usually into early January</td><td>Small lattes from £4.55 in store; Gingerbread Iced Matcha from £5.35 in store, £6.25–£6.45 on delivery (checked 15 Dec 2026)</td></tr>
            <tr><td>Autumn</td><td>Maple Hazel range of five drinks</td><td>Reported in Oct 2026; superseded in the seasonal slot by the Christmas range by December</td><td>Not verified drink by drink in our research — check in store if any remain</td></tr>
            <tr><td>Summer</td><td>Iced Oat Velvetino, Hazelnut Crème, Sweet Ube iced range and refreshers; a High Protein Latte trial followed in July 2026</td><td>Summer range from 30 Apr 2026; not all items were on the December menu</td><td>Past range — no current price claimed</td></tr>
            <tr><td>Spring</td><td>Sweet Ube Hot Chocolate, Sweet Ube Frappé and Cherry Vanilla Iced Matcha</td><td>Spring range from 5 Mar 2026; a January 2026 matcha range and Spanish Latte return preceded it</td><td>Past range — no current price claimed</td></tr>
          </tbody>
        </table>
        <p>
          That honesty matters because seasonal pages go stale fast. A guide still leading with
          autumn drinks in mid-December is describing a menu you probably cannot order. This hub
          therefore puts the live Christmas range first, archives each finished rotation with
          its dates, and only adds prices when we have checked them by channel. For the
          year-round range behind the specials, see the{" "}
          <Link href="/costa-drinks-menu/">Costa drinks menu</Link> and our{" "}
          <Link href="/">Costa menu with prices</Link> homepage.
        </p>


        <h2>Christmas: the live seasonal range</h2>
        <p>
          The Christmas menu launched on 22 October 2026 in the UK and Ireland and runs while
          stocks last. New drinks for 2026 are the Golden Hazel Latte with Ferrero Rocher (from
          £4.95 for a small in store, 273 kcal), the Gingerbread Iced Matcha Latte (from £5.35
          small, and £6.25 to £6.45 on delivery — the priciest festive drink we tracked), and
          Ultimate Yule Brownie versions of a latte (from £4.55) and a hot chocolate (from
          £4.70). Returning drinks are the Gingerbread Latte (from £4.55, 221 kcal), Caramel
          Nutcracker Latte (from £4.55, 251 kcal) and its iced version, plus Black Forest (from
          £4.70) and Terry&apos;s Chocolate Orange (from £4.95, 343 kcal) hot chocolates. Every
          price here is an in-store small from-price unless labelled delivery; a medium, a
          station store or an app order can cost more.
        </p>
        <p>
          Festive food follows the same pattern: a Festive Feast Toastie from £5.35 in store
          (£5.95 to £6.35 on delivery, 502 kcal), a Festive Flatbread from £5.55, a Brie, Bacon
          and Cranberry Panini from £5.50, Pigs in Blankets &apos;Nduja Mac and Cheese from
          £7.50, an All Butter Mince Pie from £3.00 and a Terry&apos;s Chocolate Orange Muffin
          from £3.10. Full tables, calories and delivery comparisons live on the child page of
          this hub, the <Link href="/costa-christmas-menu/">Costa Christmas menu 2026</Link> —
          and that page links readers back here for the wider seasonal calendar. If you are
          buying for someone else, our planned{" "}
          <Link href="/costa-gift-card/">Costa gift card guide</Link> will cover balance,
          expiry and where cards work; check the current official terms before buying.
        </p>

        <h2>Autumn: Maple Hazel, honestly archived</h2>
        <p>
          Autumn 2026 centred on a Maple Hazel range of five drinks, reported in October 2026
          with prices and calories checked at the time by other guides. Here is the honest
          limit of our research: we verified the range name, the five-drink size and the autumn
          timing, but not every drink name and price to the standard this site requires — dated,
          channel-labelled and sourced. So this hub does not print an invented Maple Hazel price
          list, and it does not promise that any autumn drink is still orderable in December,
          when the Christmas range occupies the seasonal slot.
        </p>
        <p>
          The same rule applies to the question every autumn brings: pumpkin spice. Our research
          did not establish a Costa pumpkin spice drink on the 2026 UK menu, so we will not list
          one. If a Maple Hazel or autumn special returns, this section will be updated with
          checked in-store and delivery prices, and the drink will join the tracked items above.
          Until then, the closest year-round alternatives are the flavoured lattes on the{" "}
          <Link href="/costa-drinks-menu/">drinks menu</Link> and the hot chocolates in our
          planned <Link href="/costa-hot-chocolate-menu/">Costa hot chocolate menu</Link>.
        </p>

        <h2>Spring and summer: Sweet Ube, matcha and iced ranges</h2>
        <p>
          The 2026 rotation started early. In January 2026 a matcha latte range reached every UK
          store alongside a Spanish Latte return — the{" "}
          <Link href="/costa-matcha-latte/">matcha latte</Link> has since become a core drink at
          £4.95 in store, and it even spawned a Christmas variant, the Gingerbread Iced Matcha.
          Spring followed on 5 March 2026 with a Sweet Ube Hot Chocolate, a Sweet Ube Frappé
          and a Cherry Vanilla Iced Matcha. Summer followed on 30 April 2026 with an Iced Oat
          Velvetino, a Hazelnut Crème, a Sweet Ube iced range and refreshers, and a High
          Protein Latte trial arrived in July 2026.
        </p>
        <p>
          Not all of those items survived to the December menu, and our research does not confirm
          which will return in 2027 or on what dates. What does survive year-round is the cold
          core: iced lattes at £4.40 to £4.45 in store, refreshers, coolers and frappés. Our
          planned <Link href="/costa-iced-drinks-menu/">Costa iced drinks menu</Link> will price
          that core range by channel, so next spring&apos;s specials can be judged against a
          real baseline instead of launch hype. Calorie counts for the core drinks are in our{" "}
          <Link href="/costa-calories/">calories guide</Link>; seasonal recipes change each
          year, so last year&apos;s figure is never a guarantee.
        </p>

        <h2>What seasonal drinks cost — and how to pay less</h2>
        <p>
          Seasonal drinks carry a premium in every channel. A small Gingerbread or Caramel
          Nutcracker latte from £4.55 already costs more than a medium everyday{" "}
          <Link href="/costa-latte-price/">latte at £4.40 to £4.45</Link>, and the Gingerbread
          Iced Matcha reached £6.25 to £6.45 on delivery. Delivery listings ran roughly 70p to
          £1.10 above the small in-store from-price before fees, so collecting beats ordering in
          — our <Link href="/costa-delivery/">delivery guide</Link> shows the maths. Ordering
          small is the simplest saving, which is why size names matter; our planned{" "}
          <Link href="/costa-cup-sizes/">Costa cup sizes guide</Link> will spell them out, and
          our planned <Link href="/cheapest-costa-drinks/">cheapest Costa drinks guide</Link>{" "}
          will rank the everyday alternatives when a special is not worth it.
        </p>
        <p>
          Loyalty still applies: handcrafted seasonal drinks earn{" "}
          <Link href="/costa-club/">Costa Club Beans</Link> in store, a reusable cup earns an
          extra Bean, and 10 Beans become a free drink. Check{" "}
          <Link href="/costa-deals/">Costa deals</Link> for afternoon bundles that can pair a
          mince pie with a coffee at participating stores. For dietary needs, read the{" "}
          <Link href="/costa-vegan-menu/">vegan menu guide</Link> before swapping milks —
          chocolate-sauce drinks cannot be made dairy-free — and the{" "}
          <Link href="/costa-allergen-menu/">allergen guide</Link> before ordering anything
          seasonal with an allergy. Readers comparing chains can use our planned{" "}
          <Link href="/costa-vs-starbucks-prices/">Costa vs Starbucks prices</Link> page, built
          on same-size, same-channel, dated prices.
        </p>

        <h2>How this hub is updated</h2>
        <p>
          Each rotation gets the same treatment: launch date, new versus returning items,
          in-store from-prices, delivery prices labelled as delivery, calories where sourced,
          and an honest end note when the range finishes. The{" "}
          <Link href="/costa-christmas-menu/">Christmas page</Link> is the model — when that
          range ends, it will say so and point back to this hub, and the spring range will take
          the top slot when it is announced. No return dates are promised here before Costa
          announces them, because &ldquo;while stocks last&rdquo; is the only end date seasonal
          ranges reliably have. Find your nearest store with our{" "}
          <Link href="/costa-coffee-near-me/">Costa near me guide</Link>, and check stock there:
          seasonal sell-outs happen store by store, not all at once.
        </p>

        <Faq faqs={faqs} />
        <p>
          Checked 16 December 2026; Christmas prices checked 15 December 2026 and labelled by
          channel. Seasonal ranges are sold while stocks last and prices vary by store. Confirm
          at the till or in the app, and see our <Link href="/faq/">FAQs</Link> and{" "}
          <Link href="/blog/">blog</Link> for updates.
        </p>
      </GuideShell>
    </>
  );
}

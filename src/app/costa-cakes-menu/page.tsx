import Link from "next/link";
import { GuideShell, Faq, ItemCard, JsonLd } from "@/components/ui";
import { pageMeta, faqSchema, breadcrumbSchema } from "@/lib/seo";
import { ITEMS } from "@/data/menu";

export const metadata = pageMeta({
  title: "Costa Cakes & Bakes Menu 2026: UK Prices & Calories",
  description:
    "Costa cakes menu checked 15 Dec 2026: cookies £3.15–£3.35 on delivery, muffins around £3.60 in store, carrot cake £4.49–£4.80, afternoon cake deal from £5.49.",
  path: "/costa-cakes-menu/",
});

const faqs = [
  { q: "How much is a Costa muffin?", a: "Blueberry and lemon muffins were around £3.60 in store and £3.55 to £3.75 on delivery listings checked 15 December 2026, with about 390 to 403 kcal each." },
  { q: "What is the cheapest cake at Costa?", a: "Cookies and the oaty flapjack are the cheapest sweet picks, from £3.15 on delivery in December 2026. Crisps and small snacks run from £1.65 if you only want something small with your coffee." },
  { q: "How many calories are in a Costa carrot cake?", a: "The Carrot & Walnut Cake has 497 kcal and cost £4.49 to £4.80 on delivery listings checked 15 December 2026, making it one of the richest slices in the cabinet." },
  { q: "Does Costa do an afternoon cake deal?", a: "Costa has promoted an afternoon deal pairing cake with coffee from £5.49 between 2pm and 5pm at participating stores. Deals rotate and stores opt in or out, so check the app or counter board." },
  { q: "What vegan cakes does Costa sell?", a: "Vegan sweet options have included a Biscoff Cheezecake, gingernut loaf cake, toffee apple crumble, double chocolate cookie and oaty flapjack. Recipes rotate, so check the cabinet label on the day." },
  { q: "How much is a Costa cookie?", a: "Double chocolate and milk chocolate cookies were £3.15 to £3.35 on delivery listings checked 15 December 2026, at roughly 359 to 364 kcal — big, chunky and properly filling." },
  { q: "Can I get a free cake on my birthday at Costa?", a: "Costa Club members have been offered a birthday cake treat through the app. Terms and eligibility change, so check your Costa Club account near your birthday rather than assuming it will appear." },
];

const crumbs = [
  { name: "Home", href: "/" },
  { name: "Costa Cakes Menu", href: "/costa-cakes-menu/" },
];

export default function Page() {
  const picks = ITEMS.filter((i) =>
    ["blueberry-muffin", "double-chocolate-cookie", "carrot-walnut-cake", "chocolate-brownie", "oaty-flapjack", "biscoff-cheezecake"].includes(i.slug),
  );
  return (
    <>
      <JsonLd data={faqSchema(faqs)} />
      <JsonLd data={breadcrumbSchema(crumbs.map((c) => ({ name: c.name, path: c.href })))} />
      <GuideShell
        title="Costa Cakes & Bakes Menu: Prices, Calories & Best Value"
        intro="The Costa cakes menu starts lower than most people expect — cookies and flapjacks from £3.15 on delivery — and climbs to a 497-calorie carrot and walnut cake at up to £4.80. This guide prices the whole sweet cabinet by channel, flags the vegan and lighter picks, and shows when the afternoon cake-and-coffee deal beats buying both separately. Checked 15 December 2026."
        crumbs={crumbs}
      >
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src="/images/items/blueberry-muffin.webp" alt="Costa menus UK — blueberry muffin from the Costa cakes and bakes menu with prices" width={1200} height={675} className="w-full rounded-2xl object-cover" />
        <h2>Cakes and bakes we track</h2>
        <div className="mt-4 grid gap-4 sm:grid-cols-2">
          {picks.map((item) => (
            <ItemCard key={item.slug} item={item} altContext="costa-cakes-menu" />
          ))}
        </div>

        <h2>The Costa cakes menu at a glance</h2>
        <p>
          The sweet cabinet is the easiest part of Costa to overspend in, because everything
          looks like a small add-on and several items carry more calories than a toastie. The
          good news is that the entry price is genuinely low: a cookie or flapjack from £3.15 on
          delivery is one of the cheapest things in the shop, and the afternoon deal can pair
          cake with coffee from £5.49 at participating stores. Costa does not publish one
          national price list, so each figure below is labelled in store or on delivery and was
          checked on 15 December 2026; franchise and travel-location stores can charge more, and
          the cabinet rotates with the seasons. For savoury food first, see the{" "}
          <Link href="/costa-toasties-menu/">Costa toasties menu</Link> and the wider{" "}
          <Link href="/costa-food-menu/">Costa food menu</Link>, or start from the{" "}
          <Link href="/">Costa menu with prices</Link> for everything at once.
        </p>
        <table>
          <thead>
            <tr><th>Cake / bake</th><th>Price (checked 15 Dec 2026)</th><th>Calories / notes</th></tr>
          </thead>
          <tbody>
            <tr><td>Double Chocolate Cookie</td><td>£3.15–£3.35 on delivery</td><td>About 359–364 kcal; vegan version exists</td></tr>
            <tr><td>Milk Chocolate Cookie</td><td>£3.15–£3.35 on delivery</td><td>The classic, Costa-sized</td></tr>
            <tr><td>Oaty Flapjack</td><td>£3.15–£3.20 on delivery</td><td>256 kcal; lightest sweet pick, vegan</td></tr>
            <tr><td>Chocolate Brownie</td><td>Around £3.45 in store</td><td>About 371 kcal; dense and fudgy</td></tr>
            <tr><td>Blueberry Muffin</td><td>Around £3.60 in store; £3.55–£3.75 on delivery</td><td>390–403 kcal; cabinet classic</td></tr>
            <tr><td>Lemon Muffin</td><td>Around £3.60 in store; £3.55–£3.75 on delivery</td><td>390–403 kcal; lemon icing</td></tr>
            <tr><td>Loaf cakes</td><td>£3.95–£4.20</td><td>Gingernut loaf about 409 kcal</td></tr>
            <tr><td>Carrot &amp; Walnut Cake</td><td>£4.49–£4.80 on delivery</td><td>497 kcal; richest tracked slice</td></tr>
            <tr><td>Biscoff Cheezecake</td><td>Check in store</td><td>Vegan cheesecake-style slice</td></tr>
            <tr><td>All Butter Mince Pie (Christmas)</td><td>From £3.00 in store</td><td>Seasonal, while stocks last</td></tr>
            <tr><td>Crisps and small snacks</td><td>£1.65–£2.65</td><td>Cheapest add-on of all</td></tr>
            <tr><td>Afternoon deal: cake + coffee</td><td>From £5.49 in store, 2pm–5pm</td><td>Participating stores only</td></tr>
          </tbody>
        </table>


        <h2>Cookies, flapjacks and brownies: the £3.15 tier</h2>
        <p>
          The bottom tier of the cabinet is also its best value. Double chocolate and milk
          chocolate cookies at £3.15 to £3.35 on delivery are big, chunky and properly filling
          at roughly 359 to 364 kcal, and the oaty flapjack at £3.15 to £3.20 is the lightest
          sweet pick we track at 256 kcal — vegan-friendly too, which makes it the safest
          grab-and-go option on this page. A chocolate brownie at around £3.45 in store and about
          371 kcal sits just above them: dense, fudgy and made for sharing, or not. If even that
          is more than you wanted, crisps and small snacks run from £1.65 to £2.65, the cheapest
          way to put something next to a coffee. Browse the tracked range in our{" "}
          <Link href="/menu/cakes-snacks/">cakes and snacks category</Link>, and pair a cookie
          with a drink from the <Link href="/cheapest-costa-drinks/">cheapest Costa drinks
          guide</Link> for the lowest total bill in the shop.
        </p>
        <p>
          One honest warning belongs here: a cookie at about 360 kcal is not a light snack, it is
          a small meal that happens to be sweet. Our <Link href="/costa-calories/">Costa
          calories guide</Link> puts the cabinet next to the drinks menu so you can see, for
          example, that a coffee frappé from the{" "}
          <Link href="/costa-iced-drinks-menu/">Costa iced drinks menu</Link> plus a cookie is
          a 600-calorie combination before lunch enters the picture. None of that is a reason to
          skip cake; it is a reason to order it on purpose.
        </p>

        <h2>Muffins, loaf cakes and the rich end of the cabinet</h2>
        <p>
          Muffins are the cabinet classic and the item most people picture with a Costa coffee.
          Blueberry and lemon muffins were around £3.60 in store and £3.55 to £3.75 on delivery
          in December 2026, carrying about 390 to 403 kcal — more than a ham and cheese toastie,
          which surprises almost everyone the first time they hear it. Loaf cakes sit a step
          higher at £3.95 to £4.20, with the gingernut loaf at about 409 kcal among the tracked
          examples, and seasonal loaves and bakes rotate through the year: a toffee apple
          crumble and festive bakes joined for winter, tracked in our{" "}
          <Link href="/costa-seasonal-drinks/">Costa seasonal guide</Link> alongside the drinks.
          At the top of the everyday cabinet, the carrot and walnut cake at £4.49 to £4.80 on
          delivery and 497 kcal is one of the richest slices Costa sells, and festive specials
          can go higher — a chocolate brownie fudge cake was listed at £4.49 to £5.00 on delivery
          with about 521 kcal during the Christmas range on the{" "}
          <Link href="/costa-christmas-menu/">Costa Christmas menu</Link>, where an all butter
          mince pie from £3.00 in store was, happily, one of the cheapest festive items of all.
        </p>
        <p>
          Croissants and pastries straddle breakfast and the cake cabinet: a plain croissant at
          £2.90 to £3.40 in store is cheaper than any muffin and is the pastry route into the
          morning deals on our <Link href="/costa-breakfast-menu/">Costa breakfast menu</Link>.
          If you are comparing the sweet cabinet with the other big chain before a regular
          cake-and-coffee habit sets in, <Link href="/costa-vs-starbucks-prices/">Costa vs
          Starbucks prices</Link> lines the two up, and our{" "}
          <Link href="/costa-price-increase/">Costa price increase tracker</Link> records how
          cabinet prices have moved so an old screenshot does not mislead you.
        </p>

        <h2>The afternoon deal and other ways to pay less for cake</h2>
        <p>
          The single best cake saving is timing. Costa has promoted an afternoon deal pairing
          cake with coffee from £5.49 between 2pm and 5pm at participating stores; bought
          separately, a muffin and a medium latte come to roughly £8, so the bundle beats buying
          both at full price by a wide margin. Deals rotate and stores opt in or out, so check
          the app or the counter board before you order, and see our{" "}
          <Link href="/costa-deals/">Costa deals guide</Link> for how the afternoon offer sits
          alongside the breakfast and lunch deals. The drink in the bundle still earns a{" "}
          <Link href="/costa-club/">Costa Club</Link> Bean, and Club members have also been
          offered a birthday cake treat through the app — check your account near your birthday,
          because eligibility and terms change. There is no standard{" "}
          <Link href="/costa-student-discount/">Costa student discount</Link> to stack on top, so
          the afternoon window is the student cake strategy too.
        </p>
        <p>
          Delivery is where cake value goes to die. App prices run above counter prices — muffins
          at £3.55 to £3.75 on delivery against around £3.60 in store is the gentle end, and
          fees stack on top of a single slice — so our{" "}
          <Link href="/costa-delivery/">Costa delivery guide</Link> recommends collecting, or at
          least ordering cake as part of a larger basket. A{" "}
          <Link href="/costa-gift-card/">Costa gift card</Link> covers the cabinet just as it
          covers drinks, which makes it a tidy small gift, and pairing a slice with a drink from
          the <Link href="/costa-hot-chocolate-menu/">Costa hot chocolate menu</Link> is the
          classic winter combination — just count the calories with open eyes.
        </p>

        <h2>Cake and coffee pairings that work</h2>
        <p>
          The cabinet rewards a little thought about what sits beside the slice. A blueberry
          muffin, sweet and soft at around £3.60 in store, wants a drink with some bite: a flat
          white or an Americano cuts through it better than a milky latte, and the pairing keeps
          the total nearer £8 than £9 before any afternoon deal. A chocolate brownie at around
          £3.45 goes the other way — it is rich enough that a plain tea or a black coffee is the
          right partner, and doubling down with a mocha or a hot chocolate turns a treat into a
          sugar load most people regret by the last bite. The lemon muffin is the natural match
          for iced drinks in summer, sharp against a cold latte, while the carrot and walnut
          cake at 497 kcal is honestly a meal with a coffee rather than a snack beside one, so
          order it instead of lunch, not after it. The oaty flapjack at 256 kcal is the
          commuter&apos;s friend: it travels well, needs no plate, and pairs with anything. If
          two of you are sharing, one rich slice and two drinks beats two slices almost every
          time, both for the bill and for how you feel afterwards — the cabinet portions are
          generous enough that half a carrot cake is still a proper portion of cake.
        </p>

        <h2>Vegan, gluten-free and allergen notes</h2>
        <p>
          Sweet options are where vegan customers do best at Costa. The Biscoff Cheezecake,
          gingernut loaf cake, toffee apple crumble, double chocolate cookie and oaty flapjack
          have all appeared as vegan bakes, a far wider choice than the single vegan savoury
          item on the lunch menu; our <Link href="/costa-vegan-menu/">Costa vegan menu</Link>{" "}
          covers the full picture including free soya milk for the drink alongside. We do not
          have a verified price for the Biscoff Cheezecake, so check in store rather than
          trusting a copied figure. Gluten-free choice is narrower — look for items such as a
          gluten-free brownie — and shared tongs and cabinets mean Costa cannot promise any item
          is fully allergen-free, so read the{" "}
          <Link href="/costa-allergen-menu/">Costa allergen guide</Link> and the cabinet labels
          if you have an allergy. For halal-conscious customers the sweet cabinet is generally
          the easier territory, with the position explained in our{" "}
          <Link href="/is-costa-halal/">is Costa halal</Link> guide.
        </p>
        <p>
          Finally, a practical note on freshness and timing: the cabinet is fullest in the
          morning, the afternoon deal window is when the remaining slices are best value, and by
          evening the popular muffins may simply be gone. Find a branch with our{" "}
          <Link href="/costa-coffee-near-me/">Costa near me guide</Link>, order ahead in the app
          if a specific bake matters to you, and check the{" "}
          <Link href="/costa-drinks-menu/">Costa drinks menu</Link> for the coffee, tea or
          matcha to sit beside it — the <Link href="/costa-matcha-latte/">Costa matcha
          latte</Link> at £4.95 in store pairs surprisingly well with the lemon muffin.
        </p>

        <Faq faqs={faqs} />
        <p>
          Checked 15 December 2026. Cabinet ranges rotate, prices vary by store and channel, and
          deals run at participating stores only — the cabinet label is always the final word.
          See our <Link href="/faq/">FAQs</Link> and <Link href="/blog/">blog</Link> for
          updates.
        </p>
      </GuideShell>
    </>
  );
}

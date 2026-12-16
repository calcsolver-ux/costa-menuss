import Link from "next/link";
import { GuideShell, Faq, ItemCard, JsonLd } from "@/components/ui";
import { pageMeta, faqSchema, breadcrumbSchema } from "@/lib/seo";
import { ITEMS } from "@/data/menu";

export const metadata = pageMeta({
  title: "Costa Toasties & Lunch Menu 2026: UK Prices",
  description:
    "Costa toastie menu checked 15 Dec 2026: ham & cheese £4.49–£4.60 on delivery, Philly cheesesteak up to £7.30, lunch deal £6.49, paninis, calories and vegan pick.",
  path: "/costa-toasties-menu/",
});

const faqs = [
  { q: "How much is a Costa ham and cheese toastie?", a: "The Ham & Cheese Toastie was around £4.50 in store and £4.49 to £4.60 on delivery listings checked 15 December 2026, with 358 kcal. It is the toastie the lunch menu is built around." },
  { q: "What is the cheapest toastie at Costa?", a: "The basic tier — ham and cheese, Heinz Beanz and cheese, and the vegan ham and cheeze toastie — all sat at £4.49 to £4.60 on delivery in December 2026. A sandwich at £3.60 to £4.60 on delivery is cheaper still." },
  { q: "What is the most expensive Costa toastie?", a: "The Philly Cheesesteak Toastie, at £6.90 to £7.30 on delivery listings checked 15 December 2026 with 508 kcal. That is about £2.50 more than a basic toastie." },
  { q: "Does Costa do a lunch deal with a toastie?", a: "Costa has promoted a lunch deal pairing a toastie with a coffee for £6.49, with crisps for £1 more, at participating stores. On delivery, a lunch meal for one has been listed at £10, so collecting in store is far cheaper." },
  { q: "Is there a vegan toastie at Costa?", a: "Yes. The Vegan Ham & Cheeze Toastie is the one fully vegan savoury item on the UK menu, at 335 kcal and £4.49 to £4.60 on delivery — the same band as the ham and cheese version, with no vegan surcharge." },
  { q: "Can I get a Costa toastie heated for delivery?", a: "Stores heat toasties before handing them to riders, but they cool on the journey and often arrive soft rather than crisp. Collecting in store, or eating in, gives a much better result." },
  { q: "How many calories are in Costa toasties?", a: "The Heinz Beanz & Cheese Toastie is the lightest hot lunch at about 324 kcal, the ham and cheese is 358 kcal, the four cheese is 473 kcal, and the nacho chilli cheese and chicken toastie is the heaviest at about 586 kcal." },
];

const crumbs = [
  { name: "Home", href: "/" },
  { name: "Costa Toasties Menu", href: "/costa-toasties-menu/" },
];

export default function Page() {
  const picks = ITEMS.filter((i) =>
    ["ham-cheese-toastie", "heinz-beanz-cheese-toastie", "vegan-ham-cheeze-toastie", "four-cheese-toastie", "philly-cheesesteak-toastie", "mac-and-cheese"].includes(i.slug),
  );
  return (
    <>
      <JsonLd data={faqSchema(faqs)} />
      <JsonLd data={breadcrumbSchema(crumbs.map((c) => ({ name: c.name, path: c.href })))} />
      <GuideShell
        title="Costa Toasties & Lunch Menu: Every Toastie, Priced"
        intro="The Costa toastie menu is the backbone of lunch in the shop, and it splits into three clear price tiers: a basic tier at £4.49 to £4.60 on delivery, a premium middle, and a Philly cheesesteak toastie that reaches £7.30 before fees. This costa toastie menu guide prices every tier, the paninis and sandwiches around them, and the £6.49 lunch deal that can undercut them all — checked 15 December 2026."
        crumbs={crumbs}
      >
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src="/images/items/ham-cheese-toastie.webp" alt="Costa menus — ham and cheese toastie from the Costa toasties and lunch menu with UK prices" width={1200} height={675} className="w-full rounded-2xl object-cover" />
        <h2>Toasties and lunch picks we track</h2>
        <div className="mt-4 grid gap-4 sm:grid-cols-2">
          {picks.map((item) => (
            <ItemCard key={item.slug} item={item} altContext="costa-toasties-menu" />
          ))}
        </div>

        <h2>The costa toastie menu at a glance</h2>
        <p>
          Start with the shape of the range. Three toasties share the basic tier and the same
          delivery price band, which makes choosing between them a matter of taste and diet
          rather than money. Above them, each step up the ladder buys a richer filling and
          noticeably more calories, until the top toastie costs about £2.50 more than the basic
          one. Costa does not publish one national price list and its website lists food with no
          prices at all, so every figure here says where it came from: a typical in-store price
          or a delivery app listing, checked on 15 December 2026. Franchise stores and shops in
          stations, airports and motorway services often charge more. For the wider cabinet see
          our <Link href="/costa-food-menu/">Costa food menu</Link>, and for drinks to go with
          lunch the <Link href="/costa-drinks-menu/">Costa drinks menu</Link> or the full{" "}
          <Link href="/">Costa menu with prices</Link>.
        </p>
        <table>
          <thead>
            <tr><th>Toastie / lunch item</th><th>Price (checked 15 Dec 2026)</th><th>Calories / notes</th></tr>
          </thead>
          <tbody>
            <tr><td>Ham &amp; Cheese Toastie</td><td>Around £4.50 in store; £4.49–£4.60 on delivery</td><td>358 kcal; the classic</td></tr>
            <tr><td>Heinz Beanz &amp; Cheese Toastie</td><td>£4.49–£4.60 on delivery</td><td>About 324 kcal; vegetarian, lightest</td></tr>
            <tr><td>Vegan Ham &amp; Cheeze Toastie</td><td>£4.49–£4.60 on delivery</td><td>335 kcal; only vegan savoury item</td></tr>
            <tr><td>Four Cheese Toastie</td><td>£5.65–£6.05 on delivery</td><td>473 kcal; premium cheese pick</td></tr>
            <tr><td>Nacho Chilli Cheese &amp; Chicken Toastie</td><td>£6.10–£6.25 on delivery</td><td>About 586 kcal; heaviest toastie</td></tr>
            <tr><td>Philly Cheesesteak Toastie</td><td>£6.90–£7.30 on delivery</td><td>508 kcal; priciest toastie</td></tr>
            <tr><td>Mac &amp; Cheese</td><td>£6.49–£6.70 on delivery</td><td>567 kcal; a main, not a side</td></tr>
            <tr><td>Pork &amp; Apple Sausage Roll</td><td>Around £4.10 in store</td><td>Cheapest hot cabinet item</td></tr>
            <tr><td>Paninis</td><td>£5.70–£6.15 on delivery</td><td>Fillings rotate; check cabinet</td></tr>
            <tr><td>Sandwiches</td><td>£3.60–£4.60 on delivery</td><td>Cheapest cold lunch</td></tr>
            <tr><td>Wraps</td><td>About £5.85 on delivery</td><td>Check the app for fillings</td></tr>
            <tr><td>Lunch deal: toastie + coffee</td><td>£6.49 in store at participating stores</td><td>Crisps £1 more; delivery bundle £10</td></tr>
          </tbody>
        </table>


        <h2>The three toastie price tiers, honestly compared</h2>
        <p>
          The basic tier is where the value lives. Ham and cheese at around £4.50 in store, the
          Heinz Beanz and cheese, and the vegan ham and cheeze all sat at £4.49 to £4.60 on
          delivery in December 2026, and in store you should expect a similar figure on a normal
          high street. The beanz toastie is the lightest hot lunch on the menu at about 324 kcal
          and it is vegetarian; the ham and cheese at 358 kcal is the one the food menu is built
          around; the vegan version at 335 kcal carries no surcharge for being vegan, which is
          welcome and still unusual. If you just want a hot, filling lunch, this tier wins, and
          our <Link href="/menu/toasties-lunch/">toasties and lunch category</Link> shows each
          one with its tracked price.
        </p>
        <p>
          The premium tiers need a reason. A four cheese toastie at £5.65 to £6.05 on delivery
          and 473 kcal is for serious cheese fans, and the nacho chilli cheese and chicken
          toastie at £6.10 to £6.25 and about 586 kcal is close to a full dinner in a sandwich.
          The Philly cheesesteak toastie tops the ladder at £6.90 to £7.30 on delivery with 508
          kcal — sliced beef, peppers and melted cheese, and about £2.50 more than the basic
          tier for roughly 150 extra calories over a ham and cheese. None of that makes the
          premium toasties bad; it makes them treats rather than defaults. Our{" "}
          <Link href="/costa-price-increase/">Costa price increase tracker</Link> shows how this
          ladder has moved, and <Link href="/costa-vs-starbucks-prices/">Costa vs Starbucks
          prices</Link> puts the same lunch in the other chain&apos;s cabinet for comparison.
          Seasonal toasties join each winter too: the Festive Feast Toastie on the{" "}
          <Link href="/costa-christmas-menu/">Costa Christmas menu</Link> started from £5.35 in
          store, and our <Link href="/costa-seasonal-drinks/">seasonal guide</Link> tracks the
          rotating range beyond December.
        </p>

        <h2>The £6.49 lunch deal: where the real saving is</h2>
        <p>
          Bought separately, a basic toastie and a medium latte cost about £9. Costa has promoted
          a lunch deal pairing a toastie with a coffee for £6.49 at participating stores, with
          crisps for £1 more, which saves real money on the exact lunch most people were going
          to buy anyway. The catch is participation and timing: deals rotate, stores opt in or
          out, and the board or app at your branch is the authority. Our{" "}
          <Link href="/costa-deals/">Costa deals guide</Link> separates the in-store deals from
          the delivery bundles, because rivals constantly conflate them — on delivery apps a
          lunch meal for one has been listed at £10, which is £3.51 more than the in-store deal
          for a similar lunch before delivery fees. That single gap is the best argument for
          collecting in store, and our <Link href="/costa-delivery/">Costa delivery guide</Link>{" "}
          works through the maths in full.
        </p>
        <p>
          Pair the deal with the right drink and it gets better. An iced latte from the{" "}
          <Link href="/costa-iced-drinks-menu/">Costa iced drinks menu</Link> costs the same as
          the hot version, and free soya milk keeps a dairy-free lunch at the headline price.
          Every drink in the bundle still earns a <Link href="/costa-club/">Costa Club</Link>{" "}
          Bean, and a reusable cup earns an extra one. There is no standard{" "}
          <Link href="/costa-student-discount/">Costa student discount</Link> on top, so for
          students the lunch deal plus Beans is the discount. Our{" "}
          <Link href="/cheapest-costa-drinks/">cheapest Costa drinks guide</Link> ranks the
          drinks side of the bundle if you want to squeeze the total further.
        </p>

        <h2>Paninis, sandwiches, wraps and the rest of lunch</h2>
        <p>
          Toasties carry the lunch menu, but they are not the whole of it. Paninis at £5.70 to
          £6.15 on delivery sit between the basic and premium toastie tiers, with fillings that
          rotate — brie, bacon and cranberry at Christmas, tuna melt and mozzarella with pesto
          among the regulars — so check the cabinet or the app for the day&apos;s choice rather
          than expecting a fixed list. Sandwiches are the cheapest cold lunch at £3.60 to £4.60
          on delivery, which makes a sandwich plus a tea one of the lowest-cost lunches in the
          shop, and wraps cost about £5.85 on delivery. Cold food also travels better than hot
          food: a sandwich arrives as it left, while a delivered toastie can arrive soft and
          lukewarm, a common and fair complaint.
        </p>
        <p>
          Two hot items sit outside the toastie ladder. Mac and cheese at £6.49 to £6.70 on
          delivery and 567 kcal is warm, rich and filling — treat it as a main meal, not a
          side, and note it costs about the same as the whole toastie-and-coffee lunch deal. The
          pork and apple sausage roll at around £4.10 in store is one of the cheapest hot items
          in the cabinet and pairs with a tea for a lunch that stays modest even on an app.
          Breakfast has its own territory before 11am; our{" "}
          <Link href="/costa-breakfast-menu/">Costa breakfast menu</Link> covers the baps and
          morning deals, while toasties, paninis and cakes run all day while stocks last. For
          something sweet afterwards, the <Link href="/costa-cakes-menu/">Costa cakes menu</Link>{" "}
          prices the cabinet from cookies at £3.15.
        </p>

        <h2>Vegan, vegetarian, gluten-free and halal notes</h2>
        <p>
          The honest picture, which many guides skip: there is exactly one fully vegan savoury
          item, the vegan ham and cheeze toastie, and if it sells out, lunch gets hard for vegan
          customers. Our <Link href="/costa-vegan-menu/">Costa vegan menu</Link> covers the sweet
          options and milk charges that complete a vegan order. Vegetarians are better served —
          the beanz toastie, the four cheese toastie and mac and cheese are all meat-free — and
          gluten-free choice is limited to items such as a gluten-free toastie in some stores,
          with shared ovens and tongs meaning no item is promised fully allergen-free. Read the{" "}
          <Link href="/costa-allergen-menu/">Costa allergen guide</Link> before relying on any
          of this with an allergy, and see <Link href="/costa-calories/">Costa calories</Link>{" "}
          for the full numbers by item.
        </p>
        <p>
          Costa is not halal-certified in the UK, and pork items — ham toasties, sausage rolls,
          bacon paninis — sit across the lunch menu, so vegetarian and vegan choices are the
          safer route for halal-conscious customers; our{" "}
          <Link href="/is-costa-halal/">is Costa halal</Link> guide explains the position in
          full. However you eat, lunch is easier to budget when someone else is paying: a{" "}
          <Link href="/costa-gift-card/">Costa gift card</Link> works across food and drink, and
          pairing a toastie with a drink from the{" "}
          <Link href="/costa-hot-chocolate-menu/">Costa hot chocolate menu</Link> on a cold day
          is the combination the cabinet seems designed for. Find a branch with our{" "}
          <Link href="/costa-coffee-near-me/">Costa near me guide</Link> and check the deal board
          before you order.
        </p>

        <Faq faqs={faqs} />
        <p>
          Checked 15 December 2026. Prices vary by store and channel, fillings rotate, and deals
          run at participating stores only — your store board is always the final word. See our{" "}
          <Link href="/faq/">FAQs</Link> and <Link href="/blog/">blog</Link> for updates.
        </p>
      </GuideShell>
    </>
  );
}

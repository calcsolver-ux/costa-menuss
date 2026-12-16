import Link from "next/link";
import { GuideShell, Faq, ItemCard, JsonLd } from "@/components/ui";
import { pageMeta, faqSchema, breadcrumbSchema } from "@/lib/seo";
import { ITEMS } from "@/data/menu";

export const metadata = pageMeta({
  title: "Costa Cup Sizes & Caffeine 2026: Primo, Medio, Massimo",
  description:
    "Costa cup sizes explained: Primo, Medio and Massimo, verified serving volumes like the 352ml medium latte, size prices, and honest caffeine guidance.",
  path: "/costa-cup-sizes/",
});

const faqs = [
  { q: "What do Primo, Medio and Massimo mean at Costa?", a: "They are the older Costa names for small, medium and large. Newer boards say small, medium and large, but they mean the same three cups. Most hot drinks come in those three sizes, while a flat white comes in one smaller size." },
  { q: "How many ml is a medium Costa latte?", a: "A medium Costa latte serving is listed at 352ml, with 146 calories using semi-skimmed milk. That is a serving volume for that recipe, not a universal Medio cup capacity: a medium cappuccino lists 332ml and a medium Americano 340ml." },
  { q: "How many ml are Primo and Massimo cups?", a: "We do not hold verified universal millilitre figures for the small (Primo) and large (Massimo) cups in our research, and third-party sites disagree. We publish only verified serving volumes and mark the rest check in store rather than inventing a capacity." },
  { q: "How much caffeine is in a Costa latte?", a: "We could not verify an official Costa caffeine figure in milligrams in our research, and websites quote conflicting exact numbers. Treat those as guesses. If caffeine matters to you, ask in store, choose a smaller size, or ask what decaf options are available that day." },
  { q: "Is a Costa flat white stronger than a latte?", a: "It tastes stronger because it is a smaller drink, about 241ml, with velvety microfoam and less milk diluting the coffee. Its exact caffeine in milligrams is unverified in our research, so stronger-tasting should not be read as a precise caffeine claim." },
  { q: "Why is a small Costa latte 92 calories in store but 115 as takeaway?", a: "The takeaway cup holds more, so more milk goes into the same small order. A small latte with semi-skimmed milk lists 92 calories when you drink in and 115 calories as a takeaway. Same name, different cup, different serving." },
  { q: "Which Costa size is best value?", a: "For a latte, small was £3.00 to £3.30, medium £4.40 to £4.45 and large about £4.75 to £4.80 in store in December 2026 checks. The small-to-medium jump adds over £1, while medium to large adds about 35p, so large is better value per sip if you will finish it." },
];

const crumbs = [
  { name: "Home", href: "/" },
  { name: "Costa Cup Sizes", href: "/costa-cup-sizes/" },
];

export default function Page() {
  const picks = ITEMS.filter((i) =>
    ["latte", "cappuccino", "flat-white", "americano", "iced-latte", "espresso"].includes(i.slug),
  );
  return (
    <>
      <JsonLd data={faqSchema(faqs)} />
      <JsonLd data={breadcrumbSchema(crumbs.map((c) => ({ name: c.name, path: c.href })))} />
      <GuideShell
        title="Costa Cup Sizes and Caffeine: Primo, Medio and Massimo Explained"
        intro="Costa cup sizes run small, medium and large — Primo, Medio and Massimo on older menus. Here are the serving volumes we can verify, the size price ladder, and an honest answer on caffeine in a Costa latte: no verified milligram figure exists in our research."
        crumbs={crumbs}
      >
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src="/images/items/flat-white.webp" alt="Costa menus — flat white in its single smaller cup size" width={1200} height={675} className="w-full rounded-2xl object-cover" />
        <h2>Costa cup sizes at a glance</h2>
        <p>
          Most Costa hot drinks come in three sizes: small, medium and large. Older Costa menus
          call the same three cups Primo, Medio and Massimo, which is why both sets of names
          still appear in searches, screenshots and older price lists. They are not six sizes;
          they are two vocabularies for one ladder. A few drinks sit outside the ladder
          altogether. A flat white comes in one smaller size, about 241ml. A cortado lists a
          100ml serving. An espresso is a single small serving with 6 calories. The table below
          separates what we can verify from what we cannot: our research and existing pages hold
          serving volumes for named drinks, checked against Costa nutrition information in
          December 2026, but no verified universal cup capacity in millilitres for Primo or
          Massimo. Where a figure is unverified, the table says check in store. That honesty
          matters, because third-party sites publish confident, conflicting millilitre figures
          for these cups, and copying one would simply launder a guess into a fact. For prices
          across the range, start with our <Link href="/">Costa menu with prices</Link> and the{" "}
          <Link href="/costa-drinks-menu/">Costa drinks menu</Link>.
        </p>
        <table>
          <thead>
            <tr><th>Size</th><th>Older name</th><th>Verified serving volume</th><th>Latte price (checked 15 Dec 2026)</th></tr>
          </thead>
          <tbody>
            <tr><td>Small</td><td>Primo</td><td>Check in store — no verified universal ml figure held</td><td>£3.00–£3.30 in store</td></tr>
            <tr><td>Medium</td><td>Medio</td><td>Depends on recipe: latte 352ml, cappuccino 332ml, Americano 340ml</td><td>£4.40–£4.45 in store; £4.55–£4.75 delivery</td></tr>
            <tr><td>Large</td><td>Massimo</td><td>Check in store — no verified universal ml figure held</td><td>About £4.75–£4.80 in store</td></tr>
            <tr><td>Flat white (one size)</td><td>—</td><td>About 241ml</td><td>£4.35 in store; £4.55–£4.75 delivery</td></tr>
            <tr><td>Cortado</td><td>—</td><td>100ml serving</td><td>Check in store</td></tr>
            <tr><td>Iced latte</td><td>—</td><td>380ml serving including ice space</td><td>£4.40–£4.45 in store; £4.55–£4.75 delivery</td></tr>
          </tbody>
        </table>
        <p>
          Read the medium row carefully, because it contains the whole lesson. There is no
          single Medio volume to quote: the medium latte lists 352ml, the medium cappuccino
          332ml, the medium Americano and matcha latte 340ml, the medium mocha 368ml and the hot
          chocolate 297ml. Foam, milk texture and recipe change the serving, so a page that
          declares one exact capacity for the cup and applies it to every drink is smoothing
          over the real data. Our <Link href="/costa-calories/">Costa calories guide</Link>{" "}
          lists the serving volume beside each drink for exactly this reason.
        </p>

        <h2>Size examples we track</h2>
        <div className="mt-4 grid gap-4 sm:grid-cols-2">
          {picks.map((item) => (
            <ItemCard key={item.slug} item={item} altContext="costa-cup-sizes" />
          ))}
        </div>

        <h2>What each size really changes: price, milk and calories</h2>
        <p>
          Size changes three things at once, and only one of them is the price. Using the latte
          as the reference drink, small cost £3.00 to £3.30 in store, medium £4.40 to £4.45 and
          large about £4.75 to £4.80 in checks dated 15 December 2026; going large usually adds
          about 35p across hot drinks. The jump that catches people out is small to medium,
          which adds over £1, while medium to large is comparatively cheap. If you will finish
          the drink, large is the better value per sip; if you often leave the last third, small
          is the honest bargain, and it still earns a full Costa Club Bean. Our{" "}
          <Link href="/costa-latte-price/">Costa latte price</Link> page and{" "}
          <Link href="/cheapest-costa-drinks/">cheapest Costa drinks</Link> guide run the full
          maths, including why a <Link href="/costa-express-menu/">Costa Express machine</Link>{" "}
          drink at £2.20 to £2.95 undercuts every cafe size. Watch the direction of travel too:
          the October 2026 rises added 5p to a latte and cappuccino, so size ladders quoted from
          older screenshots will be stale — see our{" "}
          <Link href="/costa-price-increase/">Costa price increase</Link> guide.
        </p>
        <p>
          The second change is milk, and with it calories. A small latte with semi-skimmed milk
          lists 92 calories when you drink in store and 115 calories as a takeaway, because the
          takeaway cup holds more and takes more milk. A medium latte with semi-skimmed milk
          lists 146 calories in its 352ml serving, 105 calories with skimmed milk and 204 with
          whole milk, alongside 14g of sugars and 11g of protein. So the same word, medium,
          covers a near-100-calorie spread depending on milk alone, before syrups, whipped
          toppings or chocolate sauces enter the picture. A cappuccino at 140 calories in a
          332ml medium serving sits just below the latte; a flat white lists 108 calories with
          semi-skimmed milk in store and 151 with whole milk in its smaller 241ml serving. The
          practical rule is simple: size sets the ceiling, milk decides where inside it you
          land. Readers tracking intake should pair this page with the{" "}
          <Link href="/costa-calories/">calories guide</Link> and the{" "}
          <Link href="/costa-allergen-menu/">allergen guide</Link>, and confirm the current
          recipe in store, because seasonal versions change the numbers again — festive drinks
          in our <Link href="/costa-seasonal-drinks/">Costa seasonal drinks</Link> guide and the{" "}
          <Link href="/costa-christmas-menu/">Costa Christmas menu</Link> carry their own
          servings and calorie counts.
        </p>

        <h2>Caffeine in a Costa latte: what we can and cannot verify</h2>
        <p>
          Here is the honest answer first. Our research files and existing pages contain no
          verified caffeine figure in milligrams for a Costa latte, a flat white or any other
          Costa drink, and our calories guide already records that we could not verify the exact
          milligram numbers quoted by websites against an official Costa caffeine table.
          Third-party caffeine figures for Costa drinks conflict wildly, which is exactly what
          you would expect when numbers are copied between sites without a dated source, a shot
          count or a stated size. Publishing one of those numbers here, dressed up as fact,
          would fail the same test we apply to prices. So the caffeine column below is blank
          where the evidence is blank, and the useful guidance is about how to order, not about
          a decimal point nobody can source. If Costa publishes an official caffeine table we
          can check, this page will carry those figures with the date attached; until then,
          check in store is the accurate entry.
        </p>
        <table>
          <thead>
            <tr><th>Drink</th><th>Verified caffeine (mg)</th><th>What we can say</th></tr>
          </thead>
          <tbody>
            <tr><td>Latte (small, medium, large)</td><td>Not verified — check in store</td><td>Medium serving 352ml, 146 kcal with semi-skimmed milk</td></tr>
            <tr><td>Cappuccino</td><td>Not verified — check in store</td><td>Medium serving 332ml, 140 kcal</td></tr>
            <tr><td>Flat white</td><td>Not verified — check in store</td><td>One smaller size, about 241ml; tastes stronger through less milk</td></tr>
            <tr><td>Americano</td><td>Not verified — check in store</td><td>Medium serving 340ml, 18 kcal</td></tr>
            <tr><td>Espresso</td><td>Not verified — check in store</td><td>Single serving, 6 kcal; cheapest coffee at £1.95–£2.45 in store</td></tr>
            <tr><td>Matcha latte</td><td>Not verified — check in store</td><td>Contains caffeine from the tea; it is not caffeine-free and not coffee</td></tr>
            <tr><td>Hot chocolate</td><td>Not verified — check in store</td><td>297ml serving, 252 kcal; sauce contains milk, so never dairy-free</td></tr>
            <tr><td>Teas and infusions</td><td>Not verified — check in store</td><td>Range includes English breakfast, Earl Grey, green, mint, fruit infusions and a decaf tea</td></tr>
          </tbody>
        </table>
        <p>
          A few ordering principles still hold without a milligram table. A larger milky drink
          is not automatically a stronger one in the way it tastes, because extra milk dilutes
          the coffee flavour even as the serving grows; the flat white proves the point from the
          other direction, tasting stronger than a latte largely because there is less milk in a
          smaller cup. An extra shot is a recognised customisation at Costa — Costa Club Swaps
          cover one customisation such as a syrup, an extra shot or a dairy alternative for two
          Beans — so strength can be adjusted deliberately rather than by upsizing and hoping.
          Matcha is powdered green tea, not coffee, but it still contains caffeine from the tea,
          so it is not a caffeine-free alternative; our{" "}
          <Link href="/costa-matcha-latte/">Costa matcha latte</Link> guide covers its sizes and
          its 138-calorie medium serving. A chai latte is built on black tea, spices and steamed
          milk rather than coffee, and the tea range includes a decaf tea alongside English
          breakfast, Earl Grey, green and mint teas and fruit infusions. A Milk Babyccino also
          appears on the official UK menu list we checked; ask in store what goes into it before
          assuming anything about its contents. If you are sensitive to caffeine, pregnant, or
          ordering for a child, do not rely on any website figure — including a future version
          of this page — without asking the team and checking the current official nutrition and
          allergen information for the exact drink and size.
        </p>

        <h2>Iced sizes, hot chocolate and choosing well</h2>
        <p>
          Cold drinks break the hot-size intuition because ice occupies cup space. An iced latte
          lists a 380ml serving and 120 calories, fewer than the 146 calories of the hot medium
          latte, precisely because part of that volume is ice rather than milk; it costs the
          same £4.40 to £4.45 in store. An iced flat white lists 65 calories and an iced
          cappuccino 79, making the iced range some of the lightest milky coffee on the menu —
          see our <Link href="/costa-iced-drinks-menu/">Costa iced drinks menu</Link> guide
          before assuming a bigger cold cup means a bigger intake. At the other end, a coffee
          Frappé lists a 442ml serving and 269 calories, a reminder that blended drinks are
          desserts in cup form. Hot chocolate sits in its own category again: a 297ml serving at
          252 calories, built on a sauce that already contains milk, so no size or milk swap
          makes it dairy-free; our <Link href="/costa-hot-chocolate-menu/">Costa hot chocolate
          menu</Link> guide explains the options honestly. The choosing-well summary is short.
          Order small when you want the coffee taste without the milk load or the £1-plus jump
          to medium. Order large only when you will finish it, because the roughly 35p upgrade
          is good value per sip and wasted money per abandoned cup. Treat flat white and cortado
          as the concentrated, smaller-serving choices. And treat every exact caffeine number
          you meet online with suspicion until it arrives with a source, a size and a date.
          Compare the whole range on the <Link href="/costa-drinks-menu/">Costa drinks
          menu</Link>, and find your nearest branch through our{" "}
          <Link href="/costa-coffee-near-me/">Costa near me guide</Link>.
        </p>

        <Faq faqs={faqs} />
        <p>
          Serving volumes and prices checked 15 December 2026 against our research and existing
          pages; universal Primo and Massimo cup capacities and all caffeine milligram figures
          remain unverified and are marked check in store. Recipes change, so confirm size,
          nutrition and allergen details in store. This is an independent guide and is not
          affiliated with Costa Coffee. See our <Link href="/faq/">FAQs</Link> and{" "}
          <Link href="/blog/">blog</Link> for updates.
        </p>
      </GuideShell>
    </>
  );
}

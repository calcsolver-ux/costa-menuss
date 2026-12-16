import Link from "next/link";
import { GuideShell, Faq, ItemCard, JsonLd } from "@/components/ui";
import { pageMeta, faqSchema, breadcrumbSchema } from "@/lib/seo";
import { ITEMS } from "@/data/menu";

export const metadata = pageMeta({
  title: "Costa Vegan Menu 2026: Food, Drinks & Milk Charges",
  description:
    "Costa vegan menu checked 15 Dec 2026: the one vegan savoury item, vegan cakes, free soya milk, 45p oat charge and drinks that cannot be dairy-free.",
  path: "/costa-vegan-menu/",
});

const faqs = [
  { q: "What vegan food does Costa sell?", a: "There is one fully vegan savoury item, the Vegan Ham & Cheeze Toastie at 335 kcal. Vegan sweet options have included a Biscoff Cheezecake, gingernut loaf cake, toffee apple crumble, double chocolate cookie and oaty flapjack." },
  { q: "Is soya milk free at Costa?", a: "Yes. Soya milk is free at Costa, which makes it the cheapest way to order a dairy-free latte, cappuccino or matcha. Check the till screen, as charges can vary by store." },
  { q: "How much is oat milk at Costa?", a: "Oat and coconut milk usually add about 45p per drink in December 2026. Websites claiming every plant milk is free at Costa are out of date." },
  { q: "Can Costa hot chocolate be made vegan?", a: "No. The chocolate sauce itself contains milk, so swapping the milk does not make a hot chocolate, mocha or Spanish Latte dairy-free. Choose a latte-style drink with soya milk instead." },
  { q: "Is Costa whipped cream vegan?", a: "Normal whipped cream is not vegan. Light Whip is vegan, so ask for that by name on drinks where a whipped topping is offered, and check the current recipe in store." },
  { q: "How much is the vegan toastie at Costa?", a: "The Vegan Ham & Cheeze Toastie was £4.49 to £4.60 on delivery listings checked 15 December 2026, in the same band as the ham and cheese toastie. In-store prices vary by branch." },
  { q: "Is a Costa matcha latte vegan?", a: "It can be, if you choose a plant milk. Soya is free, while oat and coconut usually add about 45p. Tell the team about any milk allergy, because shared equipment is used." },
];

const crumbs = [
  { name: "Home", href: "/" },
  { name: "Costa Vegan Menu", href: "/costa-vegan-menu/" },
];

export default function Page() {
  const picks = ITEMS.filter((i) =>
    ["vegan-ham-cheeze-toastie", "oaty-flapjack", "biscoff-cheezecake", "matcha-latte"].includes(i.slug),
  );
  return (
    <>
      <JsonLd data={faqSchema(faqs)} />
      <JsonLd data={breadcrumbSchema(crumbs.map((c) => ({ name: c.name, path: c.href })))} />
      <GuideShell
        title="Costa Vegan Menu 2026: Every Option, Honestly Labelled"
        intro="The Costa vegan menu is better for drinks than for lunch. Soya milk is free, oat and coconut usually cost about 45p, and there is exactly one fully vegan savoury item. Here is the full picture, checked 15 December 2026."
        crumbs={crumbs}
      >
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src="/images/items/vegan-ham-cheeze-toastie.webp" alt="Costa vegan menu — Vegan Ham & Cheeze Toastie" width={1200} height={675} className="w-full rounded-2xl object-cover" />
        <h2>Vegan at Costa at a glance</h2>
        <p>
          Start with the honest summary. Drinks are easy: most coffee and tea drinks can be made
          with soya milk at no extra cost. Food is thin: one vegan toastie, a handful of vegan
          cakes, and not much else savoury. And three popular drinks can never be made
          dairy-free, however you order them. Prices below were checked on 15 December 2026 and
          are labelled by channel, because a delivery price is not a counter price. For the
          whole range, see our <Link href="/">Costa menu with prices</Link> and the{" "}
          <Link href="/costa-food-menu/">Costa food menu</Link>.
        </p>
        <table>
          <thead>
            <tr><th>Vegan option</th><th>Price (checked 15 Dec 2026)</th><th>Notes</th></tr>
          </thead>
          <tbody>
            <tr><td>Vegan Ham &amp; Cheeze Toastie</td><td>£4.49–£4.60 on delivery</td><td>335 kcal; the one vegan savoury item</td></tr>
            <tr><td>Oaty Flapjack</td><td>£3.15–£3.20 on delivery</td><td>256 kcal; lightest vegan sweet pick</td></tr>
            <tr><td>Biscoff Cheezecake</td><td>Check in store</td><td>Vegan cheesecake-style slice</td></tr>
            <tr><td>Latte with soya milk</td><td>£4.40–£4.45 in store (medium)</td><td>Soya swap is free</td></tr>
            <tr><td>Latte with oat or coconut milk</td><td>Medium price plus about 45p</td><td>Charge varies by store</td></tr>
            <tr><td>Matcha Latte with soya milk</td><td>£4.95 in store</td><td>Oat or coconut adds about 45p</td></tr>
            <tr><td>Americano, espresso, teas</td><td>Espresso £1.95–£2.45 in store</td><td>Naturally dairy-free as served black</td></tr>
          </tbody>
        </table>

        <h2>Vegan picks we track</h2>
        <div className="mt-4 grid gap-4 sm:grid-cols-2">
          {picks.map((item) => (
            <ItemCard key={item.slug} item={item} altContext="costa-vegan-menu" />
          ))}
        </div>


        <h2>Plant milk charges: soya free, oat and coconut about 45p</h2>
        <p>
          This is the detail most guides get wrong. Soya milk is free at Costa. Oat and coconut
          milk usually cost about 45p extra per drink. Some websites still claim every plant
          milk is free; that was not true in December 2026, so glance at the till screen before
          you pay. Over a working week of daily coffees, choosing soya over oat saves roughly
          £2.25 — or you can cover the charge with{" "}
          <Link href="/costa-club/">Costa Club</Link> Swaps, where two Beans buy a
          customisation such as a dairy alternative. A reusable cup earns an extra Bean per
          drink, which makes those Swaps arrive twice as fast.
        </p>
        <p>Milk choice changes calories too; check our <Link href="/costa-calories/">calories guide</Link>. The free-soya rule applies across the <Link href="/costa-drinks-menu/">drinks menu</Link>, including the <Link href="/costa-matcha-latte/">matcha latte</Link> at £4.95 in store.</p>

        <h2>Drinks that can never be made dairy-free</h2>
        <p>
          Three drinks are out, however politely you ask. The mocha, the hot chocolate (including
          the white version) and the Spanish Latte are built on sauces that already contain
          milk — chocolate sauce in the first two, condensed milk in the Spanish Latte. Swapping
          the steamed milk for soya does not remove the dairy that is already in the cup. The
          same caution applies to festive chocolate drinks on the{" "}
          <Link href="/costa-christmas-menu/">Costa Christmas menu</Link>: check the recipe
          before assuming a soya swap makes a Terry&apos;s Chocolate Orange or Black Forest hot
          chocolate vegan. It almost certainly does not.
        </p>
        <p>Toppings need care too: normal whipped cream is dairy, Light Whip is vegan, and frappés come with a whipped topping by default. If allergy is the issue, read our <Link href="/costa-allergen-menu/">allergen guide</Link> — shared equipment means no drink is promised allergen-free.</p>

        <h2>Vegan food: one toastie and the sweet cabinet</h2>
        <p>
          The Vegan Ham &amp; Cheeze Toastie is the one fully vegan savoury item on the UK menu.
          At 335 kcal and £4.49 to £4.60 on delivery listings checked in December 2026, it sits
          in the same price band as the ham and cheese toastie — no vegan surcharge, which is
          welcome. It also appears in the <Link href="/menu/toasties-lunch/">toasties and
          lunch category</Link> and may qualify for the lunch bundle in our{" "}
          <Link href="/costa-deals/">Costa deals guide</Link> at participating stores. Breakfast
          is weaker: none of the baps is vegan, so the{" "}
          <Link href="/costa-breakfast-menu/">breakfast menu</Link> offers little beyond toast
          or porridge made your way — ask what the kitchen can do that day.
        </p>
        <p>Sweet options are better: Biscoff Cheezecake, gingernut loaf cake, toffee apple crumble, double chocolate cookie, oaty flapjack and, at Christmas, a gluten-free vegan mince tart. Recipes rotate, so check the cabinet label. Our <Link href="/costa-delivery/">delivery guide</Link> explains app pricing, and the vegan toastie is also a safer order for readers asking <Link href="/is-costa-halal/">is Costa halal</Link>.</p>

        <h2>A sensible vegan order, priced</h2>
        <p>
          In store, a medium soya latte at £4.40 to £4.45 plus the vegan toastie is a complete
          lunch for roughly the price of the £6.49 lunch deal if your store includes the toastie
          in the bundle. Swap soya for oat and add about 45p. On delivery, expect the toastie at
          £4.49 to £4.60 and the drink at £4.55 to £4.75 before fees — collecting is cheaper,
          and a <Link href="/costa-express-menu/">Costa Express machine</Link> drink at £2.20 to
          £2.95 is cheaper still, though machine milk options are limited, so check the screen.
          Students: there is no standard{" "}
          <Link href="/costa-student-discount/">student discount</Link> to soften the oat-milk
          charge, which makes free soya the vegan student&apos;s best friend. Find a store via
          our <Link href="/costa-coffee-near-me/">Costa near me guide</Link>.
        </p>


        <Faq faqs={faqs} />
        <p>
          Checked 15 December 2026. Recipes and charges change; confirm in store and check the
          official allergen information if you have an allergy. See our{" "}
          <Link href="/faq/">FAQs</Link> and <Link href="/blog/">blog</Link> for updates.
        </p>
      </GuideShell>
    </>
  );
}

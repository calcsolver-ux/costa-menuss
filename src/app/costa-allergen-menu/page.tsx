import Link from "next/link";
import { GuideShell, Faq, ItemCard, JsonLd } from "@/components/ui";
import { pageMeta, faqSchema, breadcrumbSchema } from "@/lib/seo";
import { ITEMS } from "@/data/menu";

export const metadata = pageMeta({
  title: "Costa Allergen Menu 2026: Milk, Gluten & Nut Guide",
  description:
    "Costa allergen menu explained, checked 15 Dec 2026: milk in sauces, oat milk and gluten, nut items, shared equipment and checking the official guide.",
  path: "/costa-allergen-menu/",
});

const faqs = [
  { q: "Where do I find Costa allergen information?", a: "Costa publishes nutrition and allergen data on its UK website, item by item, with a seasonal Nutrition and Allergen Guide covering the full range. In-store boards show calories, and teams can help in branch." },
  { q: "Is Costa oat milk gluten-free?", a: "Do not assume it is. Oat milk at Costa has been reported to contain gluten, so if you have coeliac disease or a gluten allergy, check the current official guide and ask in store before ordering." },
  { q: "Which Costa drinks contain milk even with soya?", a: "The mocha, hot chocolate including the white version, and the Spanish Latte are built on sauces that already contain milk. Swapping the steamed milk does not make them dairy-free." },
  { q: "Can Costa guarantee an allergen-free item?", a: "No. Shared equipment, ovens, tongs and steam wands mean Costa cannot promise any item is fully allergen-free. If your allergy is severe, tell the team before you order, every visit." },
  { q: "What gluten-free food does Costa sell?", a: "Choice is limited: a gluten-free brownie, a gluten-free vegan mince tart at Christmas, and a gluten-free toastie in some stores. Availability varies, and shared ovens still apply." },
  { q: "Which Costa items contain nuts?", a: "Watch carrot and walnut cake, almond croissants and Bakewell-style bakes, the Golden Hazel Latte with Ferrero Rocher, Caramel Nutcracker drinks and nut snack mixes. Always confirm against the official guide." },
  { q: "Should I tell Costa staff about my allergy?", a: "Yes, before ordering and on every visit. Recipes, suppliers and seasonal items change, so last month's safe order is not a guarantee today." },
];

const crumbs = [
  { name: "Home", href: "/" },
  { name: "Costa Allergen Menu", href: "/costa-allergen-menu/" },
];

export default function Page() {
  const picks = ITEMS.filter((i) =>
    ["chocolate-brownie", "carrot-walnut-cake", "latte", "vegan-ham-cheeze-toastie"].includes(i.slug),
  );
  return (
    <>
      <JsonLd data={faqSchema(faqs)} />
      <JsonLd data={breadcrumbSchema(crumbs.map((c) => ({ name: c.name, path: c.href })))} />
      <GuideShell
        title="Costa Allergen Menu 2026: Milk, Gluten, Nuts and Shared Kit"
        intro="Costa publishes full allergen data, but the official guide is hard work at the till. This plain-English version covers milk hidden in sauces, the oat milk gluten question, nut items and shared equipment. Checked 15 December 2026."
        crumbs={crumbs}
      >
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src="/images/items/chocolate-brownie.webp" alt="Costa allergen menu — chocolate brownie" width={1200} height={675} className="w-full rounded-2xl object-cover" />
        <h2>Read this first: no item is promised allergen-free</h2>
        <p>
          Costa teams use shared equipment for milk, syrups and food: the same steam wands,
          ovens, tongs and preparation areas handle everything from bacon baps to vegan
          toasties. Because of that, Costa cannot promise any item is fully allergen-free, even
          when the recipe itself contains none of your allergen. If your allergy is severe,
          check the official guide and tell the team before you order, on every visit. This page
          explains where allergens hide; it is not medical advice and it does not replace
          Costa&apos;s own information. For prices behind the items named here, see our{" "}
          <Link href="/">Costa menu with prices</Link>.
        </p>

        <h2>Items named in this guide</h2>
        <div className="mt-4 grid gap-4 sm:grid-cols-2">
          {picks.map((item) => (
            <ItemCard key={item.slug} item={item} altContext="costa-allergen-menu" />
          ))}
        </div>

        <h2>Where the big allergens hide</h2>
        <table>
          <thead>
            <tr><th>Allergen</th><th>Where it commonly appears at Costa</th><th>Watch out for</th></tr>
          </thead>
          <tbody>
            <tr><td>Milk</td><td>Steamed milk, whipped cream, cheese, butter pastries, chocolate and condensed-milk sauces</td><td>Mocha, hot chocolate and Spanish Latte stay dairy even with soya</td></tr>
            <tr><td>Gluten (wheat and other cereals)</td><td>Toasties, paninis, wraps, baps, croissants, cakes, cookies, flapjacks</td><td>Oat milk has been reported to contain gluten — verify</td></tr>
            <tr><td>Nuts</td><td>Carrot and walnut cake, almond bakes, hazelnut festive drinks, nut mixes</td><td>Golden Hazel Latte and Caramel Nutcracker range</td></tr>
            <tr><td>Soya</td><td>Soya milk, vegan cheese-style fillings, some bakes and sauces</td><td>The free milk swap is itself an allergen for some people</td></tr>
            <tr><td>Egg</td><td>Breakfast baps and wraps, egg mayo sandwiches, many cakes</td><td>Vegetarian does not mean egg-free</td></tr>
            <tr><td>Sesame and other seeds</td><td>Seeded breads and toast, some wraps and snacks</td><td>Check the specific bread in your item</td></tr>
          </tbody>
        </table>


        <p>
          The table is a map, not a matrix. Recipes rotate with the seasons — the{" "}
          <Link href="/costa-christmas-menu/">Christmas menu</Link> alone adds hazelnut, almond
          and spiced bakes — and suppliers change. The only product-level answer that counts is
          the current official guide for the exact item in front of you.
        </p>

        <h2>Milk: the sauce problem</h2>
        <p>
          Most drinks can be made with soya milk free, or oat and coconut milk for about 45p
          extra, as our <Link href="/costa-vegan-menu/">Costa vegan menu guide</Link> explains.
          But three drinks defeat the swap: the mocha, the hot chocolate (white included) and
          the Spanish Latte are built on sauces containing milk before any milk is added.
          Whipped toppings split the same way — normal whipped cream is dairy, Light Whip is
          vegan. Frappés arrive with a whipped topping by default, so order deliberately. And
          remember the steam wand: a soya latte is made on shared equipment, which matters far
          more for a milk allergy than for a dietary preference. The{" "}
          <Link href="/costa-drinks-menu/">drinks menu</Link> and{" "}
          <Link href="/costa-latte-price/">latte price guide</Link> cover the standard builds;
          allergen safety starts with telling the team.
        </p>

        <h2>Gluten and the oat milk question</h2>
        <p>Gluten fills the cabinet: toasties, wraps, baps, croissants and most cakes. Gluten-free choice is limited to a gluten-free brownie, a Christmas gluten-free vegan mince tart and a gluten-free toastie in some stores, with shared ovens still applying. Oat milk has been reported to contain gluten, so check the official guide rather than assuming any plant milk is safe. Our <Link href="/costa-matcha-latte/">matcha guide</Link> repeats that warning.</p>

        <h2>Nuts, soya and the rest of the cabinet</h2>
        <p>
          Nut items are easy to spot if you know the names: carrot and walnut cake at 497 kcal,
          almond croissants, Bakewell-style tarts, fruit and nut mixes, and festive drinks built
          around hazelnut such as the Golden Hazel Latte with Ferrero Rocher and the Caramel
          Nutcracker range. Soya hides in the free milk swap itself and in vegan cheese-style
          fillings, egg in breakfast baps and many cakes, sesame in seeded breads. None of this
          is a reason to avoid Costa; it is a reason to check the specific item rather than the
          category. The <Link href="/costa-food-menu/">food menu</Link>,{" "}
          <Link href="/costa-breakfast-menu/">breakfast menu</Link> and{" "}
          <Link href="/menu/cakes-snacks/">cakes and snacks category</Link> show what is in the
          cabinet, and our <Link href="/costa-calories/">calories guide</Link> explains the
          nutrition side, including the 2,000 kcal daily reference on in-store boards.
        </p>

        <h2>How to check properly, step by step</h2>
        <ul>
          <li>Open Costa&apos;s official UK menu and allergen information before you travel, and note the exact item name.</li>
          <li>Check the seasonal Nutrition and Allergen Guide for the current range, not a screenshot from last year.</li>
          <li>Tell the team about your allergy before ordering, every visit, and ask about shared equipment for your item.</li>
          <li>Be extra careful with seasonal specials, delivery orders and machine drinks, where labels are thinner.</li>
          <li>If anything is unclear, choose a simpler item — a black Americano or tea carries far fewer questions than a festive bake.</li>
        </ul>
        <p>Shared kitchens also matter for <Link href="/is-costa-halal/">halal observance</Link>, <Link href="/costa-delivery/">delivery</Link> and <Link href="/costa-express-menu/">Express machine</Link> drinks. A <Link href="/costa-deals/">deal</Link> or <Link href="/costa-club/">Club</Link> Swap needs the same checks as any order.</p>


        <Faq faqs={faqs} />
        <p>
          Checked 15 December 2026. Always confirm against Costa&apos;s current official
          allergen guide and in store. See our <Link href="/faq/">FAQs</Link>,{" "}
          <Link href="/blog/">blog</Link> and{" "}
          <Link href="/costa-student-discount/">student discount guide</Link> for related
          reading, or find a branch via <Link href="/costa-coffee-near-me/">Costa near me</Link>.
        </p>
      </GuideShell>
    </>
  );
}

import Link from "next/link";
import { GuideShell, Faq, ItemCard, JsonLd } from "@/components/ui";
import { pageMeta, faqSchema, breadcrumbSchema } from "@/lib/seo";
import { ITEMS } from "@/data/menu";

export const metadata = pageMeta({
  title: "Is Costa Halal? UK Answer & What to Order 2026",
  description:
    "Is Costa halal in the UK? No certification and pork is on the menu. What Muslim customers can order, cross-contact honesty, checked 15 Dec 2026.",
  path: "/is-costa-halal/",
});

const faqs = [
  { q: "Is Costa halal in the UK?", a: "No. Costa is not halal-certified in the UK, and its menu includes pork items such as sausage and bacon baps. There is no blanket halal certification covering UK stores." },
  { q: "Is Costa chicken halal?", a: "Do not assume so. Without UK halal certification, chicken, beef and other meat items should not be treated as halal unless Costa publishes certification for them. Ask in store, but expect the answer to be unconfirmed." },
  { q: "What can Muslim customers order at Costa?", a: "Vegetarian and vegan items are the straightforward choices: the egg and mushroom bap, cheese toasties, the vegan ham and cheeze toastie, porridge, croissants, cakes and coffee or tea drinks. Check ingredients for anything you avoid." },
  { q: "Does Costa sell pork?", a: "Yes. Pork sausage baps, smoked bacon baps, ham toasties, a pork and apple sausage roll and festive pigs in blankets items are all on the UK menu checked in December 2026." },
  { q: "Is Costa coffee itself halal?", a: "Plain coffee and tea drinks contain no meat, but Costa does not present them as halal-certified. If certification matters to you, that distinction is the answer; if ingredients are your test, check syrups and sauces." },
  { q: "What about cross-contact in Costa kitchens?", a: "Costa teams use shared equipment, ovens and tongs for meat, vegetarian and vegan food. Costa cannot promise any item is fully free of contact with other ingredients, so order with that in mind." },
  { q: "Are Costa stores in Muslim-majority countries different?", a: "Menus and sourcing differ by country and operator, so a store abroad tells you nothing about UK certification. This guide covers the UK only; check local information when travelling." },
];

const crumbs = [
  { name: "Home", href: "/" },
  { name: "Is Costa Halal?", href: "/is-costa-halal/" },
];

export default function Page() {
  const picks = ITEMS.filter((i) =>
    ["egg-mushroom-bap", "vegan-ham-cheeze-toastie", "heinz-beanz-cheese-toastie", "latte"].includes(i.slug),
  );
  return (
    <>
      <JsonLd data={faqSchema(faqs)} />
      <JsonLd data={breadcrumbSchema(crumbs.map((c) => ({ name: c.name, path: c.href })))} />
      <GuideShell
        title="Is Costa Halal? The Straight UK Answer"
        intro="No — Costa is not halal-certified in the UK, and pork is on the menu. That does not mean there is nothing to order. Here is what Muslim customers can choose with confidence, and where the honest limits are. Checked 15 December 2026."
        crumbs={crumbs}
      >
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src="/images/items/latte.webp" alt="Costa coffee menu — latte" width={1200} height={675} className="w-full rounded-2xl object-cover" />
        <h2>The short answer</h2>
        <p>
          Costa does not hold blanket halal certification for its UK stores, and we found no
          published UK certification covering its meat supply. Pork is sold openly: pork sausage
          baps, smoked bacon baps, ham and cheese toasties, a pork and apple sausage roll, and
          at Christmas, pigs in blankets items on the{" "}
          <Link href="/costa-christmas-menu/">Costa Christmas menu</Link>. Any page that implies
          Costa UK is a halal menu — including guides that quietly delete the pork items from
          their lists — is misleading you. Our <Link href="/">Costa menu with prices</Link>{" "}
          shows the full menu, pork included, so you can judge for yourself.
        </p>
        <p>
          The practical consequence is simple. Do not assume the chicken in a wrap, the beef in a
          Philly cheesesteak toastie or any other meat item is halal. Unless Costa publishes
          certification naming those products, treat all meat on the UK menu as not halal. Staff
          in store may not know the sourcing either, so a verbal assurance at the till is not a
          substitute for certification.
        </p>

        <h2>Meat-free picks we track</h2>
        <div className="mt-4 grid gap-4 sm:grid-cols-2">
          {picks.map((item) => (
            <ItemCard key={item.slug} item={item} altContext="is-costa-halal" />
          ))}
        </div>

        <h2>What you can order instead</h2>
        <p>
          Plenty of the menu contains no meat at all. The table below pulls together the most
          useful options with prices checked on 15 December 2026, labelled by channel. Whether
          vegetarian food meets your own standard is a personal and religious judgement — this
          guide gives you the facts, not a ruling.
        </p>
        <table>
          <thead>
            <tr><th>Option</th><th>Price (checked 15 Dec 2026)</th><th>Notes</th></tr>
          </thead>
          <tbody>
            <tr><td>Egg &amp; Mushroom Bap</td><td>£4.70–£4.80 on delivery</td><td>339 kcal; vegetarian breakfast bap</td></tr>
            <tr><td>Vegan Ham &amp; Cheeze Toastie</td><td>£4.49–£4.60 on delivery</td><td>335 kcal; fully vegan, no meat</td></tr>
            <tr><td>Heinz Beanz &amp; Cheese Toastie</td><td>£4.49–£4.60 on delivery</td><td>Vegetarian hot lunch</td></tr>
            <tr><td>Four Cheese Toastie</td><td>£5.65–£6.05 on delivery</td><td>473 kcal; premium vegetarian toastie</td></tr>
            <tr><td>Tomato &amp; Mature Cheddar Croissant</td><td>£4.65–£4.95 on delivery</td><td>Vegetarian filled croissant</td></tr>
            <tr><td>Porridge, toast, yoghurt granola pot</td><td>Yoghurt pot around £3.60 in store</td><td>Lighter meat-free breakfasts</td></tr>
            <tr><td>Latte, cappuccino, teas</td><td>Medium latte £4.40–£4.45 in store</td><td>No meat; check syrups if concerned</td></tr>
            <tr><td>Cakes, muffins, cookies</td><td>Muffins around £3.60 in store</td><td>Check ingredients item by item</td></tr>
          </tbody>
        </table>


        <p>
          For breakfast, the egg and mushroom bap is the natural swap for the sausage and bacon
          baps on the <Link href="/costa-breakfast-menu/">Costa breakfast menu</Link>. At lunch,
          cheese and bean toasties and the vegan toastie anchor the meat-free end of the{" "}
          <Link href="/costa-food-menu/">food menu</Link> and the{" "}
          <Link href="/menu/toasties-lunch/">toasties category</Link>. Our{" "}
          <Link href="/costa-vegan-menu/">Costa vegan menu guide</Link> lists the fully vegan
          choices, including sweet items such as the oaty flapjack and Biscoff cheezecake.
          Seafood items such as tuna melt and prawn mayo sandwiches are also on the menu; whether
          they suit you is again your call, but they are not halal-certified either.
        </p>

        <h2>Drinks, cakes and hidden ingredients</h2>
        <p>Coffee, tea and milk drinks contain no meat. Flavoured syrups, sauces and cakes can contain ingredients you may wish to avoid, so check official ingredient information rather than guessing. Our <Link href="/costa-allergen-menu/">allergen guide</Link> explains where Costa publishes it.</p>

        <h2>Cross-contact: the honest limit</h2>
        <p>
          Costa kitchens are small and shared. The same ovens, tongs and preparation areas handle
          bacon baps, cheese toasties and vegan items, and the same steam wands froth every kind
          of milk. Costa is open that shared equipment means it cannot promise any item is fully
          free of contact with other ingredients. For allergy that is a safety warning; for halal
          observance it means a vegetarian toastie may have been toasted in an oven also used for
          ham. Some customers accept that, some do not — but you should know it before ordering,
          not after. Ordering by <Link href="/costa-delivery/">delivery</Link> changes nothing
          about preparation; the food is made in the same store kitchen.
        </p>

        <h2>Making the visit work</h2>
        <ul>
          <li>Treat all UK Costa meat — pork, chicken, beef — as not halal unless Costa publishes certification.</li>
          <li>Build your order from vegetarian and vegan items, and check cake and syrup ingredients if that matters to you.</li>
          <li>Ask the team about preparation if cross-contact concerns you; they can explain how your store handles it.</li>
          <li>Use the <Link href="/costa-deals/">Costa deals</Link> bundles with a vegetarian toastie or croissant to keep lunch near £6.49 in store.</li>
          <li>Collect <Link href="/costa-club/">Costa Club Beans</Link> on drinks as usual — a reusable cup earns an extra Bean.</li>
        </ul>
        <p>
          If certified halal food is essential, Costa UK is not the place to find it, and no
          amount of menu filtering changes that. If meat-free food and coffee meet your needs,
          there is a workable order at almost every branch — find yours with our{" "}
          <Link href="/costa-coffee-near-me/">Costa near me guide</Link>, check calories on our{" "}
          <Link href="/costa-calories/">calories page</Link>, and see the{" "}
          <Link href="/costa-drinks-menu/">drinks menu</Link> for prices. Students should also
          read our <Link href="/costa-student-discount/">student discount guide</Link> before
          expecting money off.
        </p>


        <Faq faqs={faqs} />
        <p>
          Checked 15 December 2026 for the UK. Certification and menus can change; confirm with
          Costa directly if this decides your order. See our <Link href="/faq/">FAQs</Link> and{" "}
          <Link href="/blog/">blog</Link>.
        </p>
      </GuideShell>
    </>
  );
}

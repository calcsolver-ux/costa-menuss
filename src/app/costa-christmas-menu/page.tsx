import Link from "next/link";
import { GuideShell, Faq, ItemCard, JsonLd } from "@/components/ui";
import { pageMeta, faqSchema, breadcrumbSchema } from "@/lib/seo";
import { itemsByCategory } from "@/data/menu";

export const metadata = pageMeta({
  title: "Costa Christmas Menu 2026: Drinks, Food & Prices",
  description:
    "Costa Christmas menu 2026 checked 15 Dec: festive drink from-prices, delivery markups, toasties, mince pies, launch date, calories and when it ends.",
  path: "/costa-christmas-menu/",
});

const faqs = [
  { q: "When did the Costa Christmas menu 2026 launch?", a: "It launched on 22 October 2026 in the UK and Ireland. That is earlier than many people expect, so festive drinks were already on sale well before December." },
  { q: "When does the Costa Christmas menu end?", a: "Costa sells the range while stocks last rather than to a fixed end date. In practice that usually means into early January, but popular items can disappear from individual stores during December." },
  { q: "What is the cheapest Costa Christmas drink?", a: "On the in-store from-prices checked on 15 December 2026, the Gingerbread Latte, Caramel Nutcracker Latte and Ultimate Yule Brownie Latte all started at £4.55 for a small. Your store may charge more." },
  { q: "How much more is a Christmas drink on delivery?", a: "Delivery listings checked in December 2026 ran roughly 70p to £1.10 above the small in-store from-price, before delivery and service fees. The Gingerbread Iced Matcha reached £6.25 to £6.45 on delivery." },
  { q: "Which Christmas drinks are new for 2026?", a: "The new drinks are the Golden Hazel Latte with Ferrero Rocher, Gingerbread Iced Matcha Latte, Ultimate Yule Brownie Hot Chocolate and Ultimate Yule Brownie Latte. Gingerbread and Caramel Nutcracker lattes returned." },
  { q: "Are there vegan or gluten-free Christmas options?", a: "There is a gluten-free vegan mince tart in the festive range, and some sweet bakes may suit vegans, but recipes change. Check the official allergen guide and ask in store before ordering, especially with an allergy." },
  { q: "Can I earn Costa Club Beans on Christmas drinks?", a: "Yes. Handcrafted festive drinks earn Beans in store like other drinks, and a reusable cup earns an extra Bean. See our Costa Club guide for how 10 Beans become a free drink." },
];

const crumbs = [
  { name: "Home", href: "/" },
  { name: "Costa Christmas Menu", href: "/costa-christmas-menu/" },
];

export default function Page() {
  const items = itemsByCategory("christmas");
  return (
    <>
      <JsonLd data={faqSchema(faqs)} />
      <JsonLd data={breadcrumbSchema(crumbs.map((c) => ({ name: c.name, path: c.href })))} />
      <GuideShell
        title="Costa Christmas Menu 2026: Drinks, Food and Prices"
        intro="The Costa Christmas menu 2026 launched on 22 October 2026 and runs while stocks last. Below are the festive drinks with in-store from-prices, what delivery adds, and the food worth ordering before it sells out. Prices checked 15 December 2026."
        crumbs={crumbs}
      >
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src="/images/cat-christmas.webp" alt="Costa Christmas menu — festive drinks and bakes with prices" width={1200} height={675} className="w-full rounded-2xl object-cover" />
        <h2>Christmas items we track</h2>
        <div className="mt-4 grid gap-4 sm:grid-cols-2">
          {items.map((item) => (
            <ItemCard key={item.slug} item={item} altContext="costa-christmas-menu" />
          ))}
        </div>

        <h2>Christmas drinks and prices at a glance</h2>
        <p>
          Costa does not publish one national price list, so read the channel labels carefully.
          The in-store column is the official-style &ldquo;from&rdquo; price for a small drink;
          a medium, a London store or a station concession can cost more. The delivery column
          comes from December 2026 app listings and excludes delivery and service fees. For the
          everyday range behind these specials, see the{" "}
          <Link href="/costa-drinks-menu/">Costa drinks menu</Link> and our{" "}
          <Link href="/">Costa menu with prices</Link> homepage.
        </p>
        <table>
          <thead>
            <tr><th>Christmas drink</th><th>In store (from, small)</th><th>Delivery apps</th><th>Calories</th></tr>
          </thead>
          <tbody>
            <tr><td>Golden Hazel Latte with Ferrero Rocher</td><td>£4.95</td><td>Higher — check app</td><td>273 kcal</td></tr>
            <tr><td>Gingerbread Iced Matcha Latte</td><td>£5.35</td><td>£6.25–£6.45</td><td>Check in store</td></tr>
            <tr><td>Ultimate Yule Brownie Latte</td><td>£4.55</td><td>Higher — check app</td><td>Check in store</td></tr>
            <tr><td>Ultimate Yule Brownie Hot Chocolate</td><td>£4.70</td><td>Higher — check app</td><td>Check in store</td></tr>
            <tr><td>Gingerbread Latte</td><td>£4.55</td><td>£5.25–£5.60</td><td>221 kcal</td></tr>
            <tr><td>Caramel Nutcracker Latte</td><td>£4.55</td><td>£5.40–£5.60</td><td>251 kcal</td></tr>
            <tr><td>Caramel Nutcracker Iced Latte</td><td>Check in store</td><td>Check app</td><td>Check in store</td></tr>
            <tr><td>Black Forest Hot Chocolate</td><td>£4.70</td><td>£5.65–£5.75</td><td>Check in store</td></tr>
            <tr><td>Terry&apos;s Chocolate Orange Hot Chocolate</td><td>£4.95</td><td>£5.45–£6.00</td><td>343 kcal</td></tr>
          </tbody>
        </table>


        <p>
          Note the size trap: a small Gingerbread Latte from £4.55 sits close to a medium
          everyday <Link href="/costa-latte-price/">latte at £4.40 to £4.45</Link>. Delivery
          widens the gap — festive drinks on apps ran about 70p to £1.10 above the small
          in-store from-price before fees, so our{" "}
          <Link href="/costa-delivery/">delivery guide</Link> recommends collecting.
        </p>

        <h2>New for 2026 versus returning favourites</h2>
        <p>
          The headline launch is the Golden Hazel Latte with Ferrero Rocher, from £4.95 for a
          small in store. It is the drink Costa put at the front of the range, and the one most
          likely to sell through first in busy stores. The other new drinks lean into trends
          Costa pushed all year: a Gingerbread Iced Matcha Latte (from £5.35 small, and the
          priciest festive drink we saw on delivery) for the{" "}
          <Link href="/costa-matcha-latte/">matcha</Link> crowd, plus Ultimate Yule Brownie
          versions of both a latte (from £4.55) and a hot chocolate (from £4.70) for anyone who
          wants dessert in a cup.
        </p>
        <p>Returning drinks include Gingerbread Latte, Caramel Nutcracker Latte and its iced version, Black Forest and Terry&apos;s Chocolate Orange hot chocolates. Gingerbread is lightest at 221 kcal; Terry&apos;s is richest at 343 kcal. See our <Link href="/costa-calories/">calories guide</Link> for size and milk effects.</p>

        <h2>Festive food: toasties, flatbread and bakes</h2>
        <p>
          The savoury range is built for lunch. The Festive Feast Toastie starts from £5.35 in
          store (£5.95 to £6.35 on delivery, 502 kcal), the Festive Flatbread from £5.55, a
          Brie, Bacon and Cranberry Panini from £5.50, and the Pigs in Blankets &apos;Nduja Mac
          and Cheese from £7.50 — the most expensive festive main we found. A Pigs and Blankets
          Toastie also joined the cabinet. Compare those with the everyday{" "}
          <Link href="/costa-food-menu/">Costa food menu</Link>: a standard ham and cheese
          toastie is around £4.50 in store, so you are paying roughly £1 extra for the festive
          filling. Whether that is worth it depends on how much you like cranberry.
        </p>
        <table>
          <thead>
            <tr><th>Festive food</th><th>In store (from)</th><th>Delivery apps</th></tr>
          </thead>
          <tbody>
            <tr><td>Festive Feast Toastie</td><td>£5.35</td><td>£5.95–£6.35</td></tr>
            <tr><td>Festive Flatbread</td><td>£5.55</td><td>£6.15–£6.85</td></tr>
            <tr><td>Brie, Bacon &amp; Cranberry Panini</td><td>£5.50</td><td>Check app</td></tr>
            <tr><td>Pigs in Blankets &apos;Nduja Mac &amp; Cheese</td><td>£7.50</td><td>Around £8.00</td></tr>
            <tr><td>All Butter Mince Pie</td><td>£3.00</td><td>Check app</td></tr>
            <tr><td>Terry&apos;s Chocolate Orange Muffin</td><td>£3.10</td><td>Check app</td></tr>
          </tbody>
        </table>
        <p>Sweet picks include an All Butter Mince Pie from £3.00, a Terry&apos;s Chocolate Orange Muffin from £3.10, Chocolate Brownie Fudge Cake, Dubai-style Speculoos Tiffin, Toffee Apple Crumble, Black Forest Yule Log and a gluten-free vegan mince tart. See our <Link href="/costa-vegan-menu/">vegan menu</Link> and <Link href="/costa-allergen-menu/">allergen guide</Link> before ordering.</p>

        <h2>Dates, stock and how to pay less</h2>
        <p>
          The range launched on 22 October 2026 and is sold while stocks last, with no promised
          January end date. Stock is store by store, so order a favourite in December rather
          than gambling on January. Our{" "}
          <Link href="/costa-coffee-near-me/">Costa near me guide</Link> explains how to check
          your nearest store, and the <Link href="/menu/christmas/">Christmas category</Link>{" "}
          lists each item we track.
        </p>
        <p>
          To keep the bill down, order small, collect in store or use Click and Collect instead
          of delivery, and make sure festive drinks earn{" "}
          <Link href="/costa-club/">Costa Club Beans</Link> — with a reusable cup you earn two
          Beans per drink, so five festive drinks can earn a free one. Check{" "}
          <Link href="/costa-deals/">Costa deals</Link> too: an afternoon cake-and-coffee bundle
          can pair neatly with a mince pie at participating stores. Students should read our{" "}
          <Link href="/costa-student-discount/">student discount guide</Link> before assuming a
          percentage off exists, and anyone asking{" "}
          <Link href="/is-costa-halal/">is Costa halal</Link> should note the festive range
          includes pork items such as pigs in blankets.
        </p>


        <Faq faqs={faqs} />
        <p>
          Prices checked 15 December 2026 and labelled by channel; they vary by store and can
          change without notice. Confirm at the till or in the app, and see our{" "}
          <Link href="/faq/">FAQs</Link> and <Link href="/blog/">blog</Link> for updates.
        </p>
        <p>
          Christmas is one stop in the year-round rotation — see our{" "}
          <Link href="/costa-seasonal-drinks/">Costa seasonal drinks hub</Link> for autumn, spring and summer ranges too.
        </p>
      </GuideShell>
    </>
  );
}

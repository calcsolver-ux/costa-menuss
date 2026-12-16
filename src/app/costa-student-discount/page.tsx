import Link from "next/link";
import { GuideShell, Faq, ItemCard, JsonLd } from "@/components/ui";
import { pageMeta, faqSchema, breadcrumbSchema } from "@/lib/seo";
import { ITEMS } from "@/data/menu";

export const metadata = pageMeta({
  title: "Costa Student Discount 2026: The Honest UK Answer",
  description:
    "Costa student discount checked 15 Dec 2026: no standard student or NHS percentage off. What app offers, Beans and Express machines actually save you.",
  path: "/costa-student-discount/",
});

const faqs = [
  { q: "Does Costa do a student discount?", a: "There is no standard student discount at Costa in the UK. No standing percentage comes off at the till with a student card, whatever voucher sites claim." },
  { q: "Does Costa accept UNiDAYS or Student Beans?", a: "Student platforms have listed Costa Club-type offers and occasional promotions rather than a permanent percentage discount. Check the live listing before you travel, and expect app-based terms." },
  { q: "Is there an NHS or Blue Light discount at Costa?", a: "There is no standing NHS percentage off at the till. NHS and Blue Light offers have tended to arrive as gift-card-type or app promotions, so check current terms rather than assuming a discount." },
  { q: "Are Costa discount codes real?", a: "Costa does not run a till discount-code system for students. Codes promising a percentage off are usually stale or invented; pages still quoting 8 Beans for a free drink are using the pre-August 2023 rule." },
  { q: "What is the cheapest Costa drink for a student?", a: "An espresso at £1.95 to £2.45 in store, or a Costa Express machine drink at £2.20 to £2.95. Both still earn a full Costa Club Bean in the right channel." },
  { q: "How do Costa Club Beans save students money?", a: "Ten Beans earn a free drink of any size. A reusable cup earns an extra Bean per drink, so five drinks can earn the free one. Two Beans also buy a Swap such as a syrup or dairy alternative." },
  { q: "Do student offers appear in the Costa app?", a: "App-only offers and occasional student promotions appear from time to time. They are time-limited and store-dependent, so check the app rather than counting on one." },
];

const crumbs = [
  { name: "Home", href: "/" },
  { name: "Costa Student Discount", href: "/costa-student-discount/" },
];

export default function Page() {
  const picks = ITEMS.filter((i) =>
    ["espresso", "latte", "croissant", "ham-cheese-toastie"].includes(i.slug),
  );
  return (
    <>
      <JsonLd data={faqSchema(faqs)} />
      <JsonLd data={breadcrumbSchema(crumbs.map((c) => ({ name: c.name, path: c.href })))} />
      <GuideShell
        title="Costa Student Discount 2026: The Honest Answer"
        intro="There is no standard Costa student discount in the UK — no percentage off at the till with a student card. The real savings are Costa Club Beans, Express machines and in-store deals. Here is how they stack up, checked 15 December 2026."
        crumbs={crumbs}
      >
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src="/images/items/espresso.webp" alt="Costa menus UK — espresso, the cheapest drink" width={1200} height={675} className="w-full rounded-2xl object-cover" />
        <h2>The short answer, without the voucher-site fog</h2>
        <p>
          Search for a Costa student discount and you will find pages promising 10% off, discount
          codes and offers that expired years ago. Some still say eight Beans earn a free drink,
          a rule that changed in August 2023. The checked position on 15 December 2026 is
          simpler: Costa has no standing student percentage discount and no till code system.
          Student platforms such as Student Beans and TOTUM have listed Costa Club-type offers
          and occasional promotions, and app-only offers appear from time to time, but none of
          that is a permanent discount you can plan a budget around. For the prices you will
          actually pay, start with our <Link href="/">Costa menu with prices</Link>.
        </p>

        <h2>Budget picks we track</h2>
        <div className="mt-4 grid gap-4 sm:grid-cols-2">
          {picks.map((item) => (
            <ItemCard key={item.slug} item={item} altContext="costa-student-discount" />
          ))}
        </div>

        <h2>What students, NHS staff and Blue Light holders can check</h2>
        <table>
          <thead>
            <tr><th>Route</th><th>Standing discount?</th><th>What to do instead</th></tr>
          </thead>
          <tbody>
            <tr><td>Student card at the till</td><td>No</td><td>Use Beans, deals and Express machines</td></tr>
            <tr><td>UNiDAYS / Student Beans / TOTUM</td><td>No permanent percentage</td><td>Check live listings for Club-type offers</td></tr>
            <tr><td>NHS / Blue Light Card</td><td>No standing till discount</td><td>Watch for gift-card-type or app promotions</td></tr>
          </tbody>
        </table>


        <p>The NHS picture mirrors the student one: no everyday percentage off, with offers tending to be gift-card style or time-limited app promotions. Verify current terms before travelling to a store expecting money off.</p>

        <h2>Beans: the discount that actually exists</h2>
        <p>
          <Link href="/costa-club/">Costa Club</Link> is free through the app and works like a
          slow, reliable student discount. Every handcrafted drink earns one Bean whatever its
          size or price, and ten Beans earn a free drink of any size with up to five
          customisations. Bring a reusable cup and you earn an extra Bean per drink, so five
          drinks can earn the free one — effectively every sixth drink free if you redeem
          sensibly. Two Beans also buy a Swap, such as a syrup, an extra shot or a dairy
          alternative, which neatly cancels the roughly 45p oat-milk charge our{" "}
          <Link href="/costa-vegan-menu/">vegan menu guide</Link> warns about. Free-drink
          rewards expire three months after issue and Beans expire after twelve months without
          activity, so spend them rather than hoarding them through the holidays.
        </p>
        <p>
          The cheapest Bean is an espresso at £1.95 to £2.45 in store: it earns exactly the same
          Bean as a large frappé. A small <Link href="/costa-latte-price/">latte</Link> instead
          of a medium saves over £1 and still earns a full Bean. Order the drink you want, but
          know that size and price do not speed up the free one — frequency and a reusable cup
          do.
        </p>

        <h2>Express machines and deals: the student playbook</h2>
        <p>
          The biggest saving needs no student card at all. A{" "}
          <Link href="/costa-express-menu/">Costa Express machine</Link> drink costs £2.20 to
          £2.95 for a regular size in petrol stations, supermarkets, hospitals and universities
          — roughly half the £4.40 to £4.45 medium latte in store, using the same blend.
          Machine drinks earn Beans, though free-drink rewards can only be spent in shops, which
          suits a campus routine: earn cheaply all week, redeem in store. Check the machine menu
          for milk options if you need dairy-free, and see our{" "}
          <Link href="/costa-allergen-menu/">allergen guide</Link> for shared-equipment honesty.
        </p>
        <p>
          In store, the bundles in our <Link href="/costa-deals/">Costa deals guide</Link> beat
          any imaginary student percentage: breakfast from £4.99 until 11am, a £6.49 lunch
          toastie-and-coffee deal and an afternoon cake-and-coffee bundle from £5.49, all at
          participating stores. Pair those with the{" "}
          <Link href="/costa-breakfast-menu/">breakfast menu</Link> before a morning lecture or
          the <Link href="/costa-food-menu/">food menu</Link> at lunch. What does not save
          money is <Link href="/costa-delivery/">delivery</Link>: app markups and fees turn a
          £4.45 latte into a £6 order, student or not. Click and Collect at counter prices is
          the budget version of ordering ahead.
        </p>

        <h2>A realistic student week, priced</h2>
        <ul>
          <li>Daily Express machine coffee at £2.20 to £2.95 instead of a £4.40 shop latte saves roughly £7 to £11 across five days.</li>
          <li>A reusable cup in store doubles Bean earning, bringing the free drink forward from ten drinks to five.</li>
          <li>Soya milk is free; oat and coconut add about 45p, or two Beans as a Swap.</li>
          <li>One £6.49 lunch deal replaces a toastie and latte bought separately for about £8.90.</li>
          <li>Seasonal treats from the <Link href="/costa-christmas-menu/">Christmas menu</Link> start at £4.55 for a small — order small, earn the Bean, skip delivery.</li>
        </ul>
        <p>
          None of this requires proving you are a student, which is precisely the point. Costa
          rewards frequency and channel choice, not status. Check the app for occasional
          student promotions, keep the reusable cup in your bag, and let voucher sites keep
          their expired codes. Our <Link href="/costa-drinks-menu/">drinks menu</Link>,{" "}
          <Link href="/costa-calories/">calories guide</Link> and{" "}
          <Link href="/costa-coffee-near-me/">Costa near me guide</Link> cover the rest of the
          routine, and Muslim students should read{" "}
          <Link href="/is-costa-halal/">is Costa halal</Link> before ordering meat items.
        </p>


        <Faq faqs={faqs} />
        <p>
          Checked 15 December 2026. Offers change; confirm in the Costa app or in store. See our{" "}
          <Link href="/faq/">FAQs</Link> and <Link href="/blog/">blog</Link> for updates.
        </p>
      </GuideShell>
    </>
  );
}

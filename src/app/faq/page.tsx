import Link from "next/link";
import { GuideShell, Faq, JsonLd } from "@/components/ui";
import { pageMeta, faqSchema } from "@/lib/seo";

export const metadata = pageMeta({
  title: "Costa Menu FAQs UK 2026 | Prices, Beans, Halal, Vegan",
  description: "Answers to the most asked Costa questions: cheapest drink, latte price, Costa Club Beans, oat milk charges, breakfast times, Christmas menu and halal status.",
  path: "/faq/",
});

const FAQS = [
  { q: "What is the cheapest drink at Costa?", a: "An espresso at £1.95–£2.45. The cheapest Costa coffee overall is a Costa Express machine drink from about £2.20." },
  { q: "How much is a latte at Costa in the UK?", a: "A medium latte is £4.40–£4.45 in most stores and £4.55–£4.75 on delivery apps, checked December 2026. See the Costa latte price guide for sizes." },
  { q: "How many Beans do I need for a free Costa drink?", a: "Ten Beans. You earn one per handcrafted drink, plus an extra Bean with a reusable cup. The old eight-Bean rule ended in August 2023." },
  { q: "Is oat milk free at Costa?", a: "No. Soya milk is free; oat and coconut milk usually add about 45p." },
  { q: "What time does Costa breakfast end?", a: "Breakfast deals and baps are a morning offer, usually until 11am. Pastries, toasties and cakes run all day while stocks last." },
  { q: "When does the Costa Christmas menu end?", a: "While stocks last. The 2026 menu launched on 22 October 2026 and usually runs into early January." },
  { q: "Is Costa halal in the UK?", a: "No. Costa is not halal-certified in the UK and the menu includes pork items. See our Is Costa halal guide for what that means in practice." },
  { q: "Does Costa do a student discount?", a: "There is no standard student discount. Costa Club app offers and occasional student promotions appear from time to time." },
  { q: "Why does my Costa latte cost more in London?", a: "Stores set prices locally. Central London, stations, airports and motorway services sit at the top end; delivery apps add their own markup on top." },
  { q: "Is this the official Costa website?", a: "No. This is an independent price guide and is not affiliated with Costa Coffee. For official information use Costa's website and app." },
];

export default function Page() {
  return (
    <GuideShell title="Costa Menu FAQs" crumbs={[{ name: "Home", href: "/" }, { name: "FAQs", href: "/faq/" }]}>
      <JsonLd data={faqSchema(FAQS)} />
      <p>
        Quick answers first, detail in the guides:{" "}
        <Link href="/costa-latte-price/">latte price</Link>,{" "}
        <Link href="/costa-club/">Costa Club</Link>,{" "}
        <Link href="/costa-breakfast-menu/">breakfast</Link>,{" "}
        <Link href="/costa-christmas-menu/">Christmas menu</Link>,{" "}
        <Link href="/is-costa-halal/">halal</Link>.
      </p>
      <Faq faqs={FAQS} />
    </GuideShell>
  );
}

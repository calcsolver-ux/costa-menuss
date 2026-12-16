import { GuideShell } from "@/components/ui";
import { pageMeta } from "@/lib/seo";
import { SITE } from "@/data/site";

export const metadata = pageMeta({
  title: "Disclaimer | Costa Menu Guide",
  description: "Independent guide disclaimer: not affiliated with Costa Coffee; prices are dated examples and vary by store.",
  path: "/disclaimer/",
});

export default function Page() {
  return (
    <GuideShell title="Disclaimer" crumbs={[{ name: "Home", href: "/" }, { name: "Disclaimer", href: "/disclaimer/" }]}>
      <p>{SITE.disclaimer}</p>
      <h2>Prices and nutrition</h2>
      <p>
        Prices and calories are examples checked on the dates shown, gathered
        from store boards, delivery listings and official nutrition guides.
        Costa stores set prices locally, franchise and travel locations often
        charge more, and delivery apps add markups and fees. Always confirm
        the price and allergen information in store or in the app before
        ordering, especially if you have an allergy: shared equipment means
        no item can be guaranteed allergen-free.
      </p>
      <h2>Trademarks</h2>
      <p>
        Costa, Costa Coffee, Costa Club, Costa Express and product names such
        as Mocha Italia are trademarks of their respective owners. They are
        used here only to identify the menu items being discussed.
      </p>
    </GuideShell>
  );
}

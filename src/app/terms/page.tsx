import { GuideShell } from "@/components/ui";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta({
  title: "Terms of Use | Costa Menu Guide",
  description: "Terms for using this independent Costa menu price guide.",
  path: "/terms/",
});

export default function Page() {
  return (
    <GuideShell title="Terms of Use" crumbs={[{ name: "Home", href: "/" }, { name: "Terms", href: "/terms/" }]}>
      <p>Last updated: 16 December 2026.</p>
      <h2>Using this site</h2>
      <p>
        This site provides general information about Costa Coffee menu items
        and example UK prices. It is not financial, dietary or medical advice.
        You use the information at your own risk and should confirm prices,
        ingredients and allergens with Costa before ordering.
      </p>
      <h2>Content</h2>
      <p>
        Our original text, tables and images belong to this site. You may link
        to our pages and quote short extracts with attribution. You may not
        republish whole pages or scrape the site to build a competing price
        database.
      </p>
      <h2>Availability</h2>
      <p>
        We aim to keep prices current but cannot guarantee accuracy at any
        given store on any given day. Pages may change or be removed without
        notice.
      </p>
    </GuideShell>
  );
}

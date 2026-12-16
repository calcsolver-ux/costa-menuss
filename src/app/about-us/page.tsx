import Link from "next/link";
import { GuideShell } from "@/components/ui";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta({
  title: "About Us | Costa Menu Guide",
  description: "Who runs this independent Costa menu guide, how prices are checked, and why every price is labelled by channel.",
  path: "/about-us/",
});

export default function Page() {
  return (
    <GuideShell title="About Us" crumbs={[{ name: "Home", href: "/" }, { name: "About Us", href: "/about-us/" }]}>
      <p>
        Costa Menu Guide is an independent price guide for Costa Coffee in the
        UK. We started it because Costa does not publish one national price
        list, and most menu pages online print a single price with no date and
        no source. A latte can cost £4.40 in one town, £4.75 on a delivery app
        in London, and under £3 from an Express machine — all at the same time.
      </p>
      <h2>How we check prices</h2>
      <p>
        Every price on this site is labelled by where you buy it: in store, on
        delivery apps, or from a Costa Express machine, with the date it was
        checked. In-store figures are typical high-street prices; delivery
        figures come from app listings before fees. When we cannot verify a
        price, we leave it blank rather than guess.
      </p>
      <h2>Not affiliated with Costa</h2>
      <p>
        This site is not affiliated with, endorsed by, or connected to Costa
        Coffee or The Coca-Cola Company. Menu item names are used only to
        identify the products being priced. For official information, use
        Costa&apos;s own website and app. Start with our{" "}
        <Link href="/">Costa menu with prices guide</Link>.
      </p>
    </GuideShell>
  );
}

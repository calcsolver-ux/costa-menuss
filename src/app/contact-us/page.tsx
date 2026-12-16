import { GuideShell } from "@/components/ui";
import { pageMeta } from "@/lib/seo";
import { SITE } from "@/data/site";

export const metadata = pageMeta({
  title: "Contact Us | Costa Menu Guide",
  description: "Contact the Costa Menu Guide team about a price correction, a missing item, or anything else on the site.",
  path: "/contact-us/",
});

export default function Page() {
  return (
    <GuideShell title="Contact Us" crumbs={[{ name: "Home", href: "/" }, { name: "Contact Us", href: "/contact-us/" }]}>
      <p>
        Spotted a price that has changed, or an item we have missed? Tell us
        the item, the store or app you saw it in, and the date — that is
        exactly the detail that keeps this guide honest.
      </p>
      <p>
        Email: <a href={`mailto:${SITE.email}`}>{SITE.email}</a>
      </p>
      <p>
        Please note we are an independent guide, not Costa Coffee. For orders,
        refunds, Costa Club accounts or store complaints, contact Costa
        directly through its official website or app.
      </p>
    </GuideShell>
  );
}

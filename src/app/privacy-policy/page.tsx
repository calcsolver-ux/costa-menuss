import { GuideShell } from "@/components/ui";
import { pageMeta } from "@/lib/seo";
import { SITE } from "@/data/site";

export const metadata = pageMeta({
  title: "Privacy Policy | Costa Menu Guide",
  description: "How this independent Costa menu guide handles data: no accounts, minimal cookies, and what analytics may collect.",
  path: "/privacy-policy/",
});

export default function Page() {
  return (
    <GuideShell title="Privacy Policy" crumbs={[{ name: "Home", href: "/" }, { name: "Privacy Policy", href: "/privacy-policy/" }]}>
      <p>Last updated: 16 December 2026.</p>
      <h2>What we collect</h2>
      <p>
        This is a static information site. There are no accounts, no checkout
        and no forms that store your details on our servers. If you email us,
        we keep your message only to reply and to correct the guide.
      </p>
      <h2>Cookies and analytics</h2>
      <p>
        We may use privacy-respecting analytics to see which pages are read,
        and advertising or affiliate partners may set their own cookies if
        ads are shown. You can block cookies in your browser without losing
        access to any page.
      </p>
      <h2>Third-party links</h2>
      <p>
        Links to delivery apps, Costa&apos;s official pages and social media take
        you to sites with their own privacy policies. We are not responsible
        for their content or data practices.
      </p>
      <h2>Your rights</h2>
      <p>
        Under UK GDPR you can ask what personal data we hold about you (in
        practice, only emails you sent us) and ask us to delete it. Contact{" "}
        <a href={`mailto:${SITE.email}`}>{SITE.email}</a>.
      </p>
    </GuideShell>
  );
}

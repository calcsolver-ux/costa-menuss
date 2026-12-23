import type { Metadata } from "next";
import "./globals.css";
import { Header, Footer, DisclaimerBanner, JsonLd } from "@/components/ui";
import {
  AdTopBanner,
  AdSideRails,
  AdFooterBlock,
  AdStickyBottom,
  AdScripts,
} from "@/components/ads";
import { SITE } from "@/data/site";

export const metadata: Metadata = {
  metadataBase: new URL(SITE.baseUrl),
  verification: {
    google: "BNg52vimjcaHoAXtLiJ6d5Jae9CQVHvs4_ab3tAca9E",
  },
  title: "Costa Menu | UK Prices, Drinks & Food",
  description:
    "Costa menu prices in the UK checked December 2026: latte £4.40 in store, delivery and Express prices labelled, Christmas menu, breakfast, calories and Costa Club.",
  openGraph: {
    type: "website",
    siteName: SITE.brand,
    title: "Costa Menu With Prices in the UK (2026)",
    description:
      "Costa menu prices labelled by where you buy: in store, delivery apps, or Costa Express machines.",
    url: SITE.baseUrl,
    images: [{ url: `${SITE.baseUrl}/images/og-default.webp`, width: 1200, height: 630, alt: "Costa menus UK — croissant and toastie with menu prices" }],
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className="h-full antialiased">
      <body className="flex min-h-full flex-col bg-paper font-sans text-body">
        <JsonLd
          data={{
            "@context": "https://schema.org",
            "@type": "WebSite",
            name: SITE.brand,
            url: SITE.baseUrl,
          }}
        />
        <Header />
        <AdTopBanner />
        <main id="main-content" className="flex-1">
          {children}
        </main>
        <AdFooterBlock />
        <DisclaimerBanner />
        <Footer />
        <AdSideRails />
        <AdStickyBottom />
        <AdScripts />
      </body>
    </html>
  );
}

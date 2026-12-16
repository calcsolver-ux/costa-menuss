import Link from "next/link";
import { GuideShell, Faq, ItemCard, JsonLd } from "@/components/ui";
import { pageMeta, faqSchema, breadcrumbSchema } from "@/lib/seo";
import { ITEMS } from "@/data/menu";

export const metadata = pageMeta({
  title: "Costa Gift Card Balance, Expiry & Where It Works 2026",
  description:
    "Costa gift card balance guide checked 15 Dec 2026: online checker reported unavailable, check in store, £5–£75 cards, 12-month expiry and where cards work.",
  path: "/costa-gift-card/",
});

const faqs = [
  { q: "How do I check my Costa gift card balance?", a: "Use Costa's official channels only. Costa's gift card information and FAQ pages exist, but the online gift-card service was reported temporarily unavailable in December 2026, with balance check and top-up down, so the workaround is to ask in store. Never enter your card number into a third-party balance-checker website." },
  { q: "How much can I put on a Costa gift card?", a: "Reported denominations run from £5 to £75, per official FAQ reporting checked for this guide. We have not verified every step in between, or whether the same range applies to every format, so confirm the amount on Costa's official gift card page or in store before you buy." },
  { q: "Does a Costa gift card expire?", a: "Yes. Reporting of the official FAQ says a card expires after 12 months unused. We have not verified whether using or topping up a card resets that clock, so check the current terms through official channels and do not leave a card in a drawer for a year." },
  { q: "Where can I use a Costa gift card?", a: "At participating stores in England, Scotland and Wales, per official FAQ reporting, and gift cards work across food and drink in Great Britain. Arrangements in Northern Ireland differ and cards may not work there in the same way, so check before buying one as a gift for someone there." },
  { q: "Can I top up a Costa gift card online?", a: "Not while the online service is down. The online gift-card service, including balance check and top-up, was reported temporarily unavailable in December 2026. Check Costa's official gift card page for the current position, or ask in store what they can do." },
  { q: "Are there ever Costa gift card offers?", a: "Costa has run offers that add bonus value to a gift card, such as extra pounds on a £25 or £40 card, a few times a year. Offers rotate and the bonus amount is not something we have verified for December 2026, so check the app and Costa's official gift card page before loading money." },
  { q: "Can I use a Costa gift card on delivery apps or at Express machines?", a: "We have not verified that, so do not assume it. Check the current gift card terms through official channels, or ask in store, before relying on a card for a delivery order or a Costa Express machine drink." },
];

const crumbs = [
  { name: "Home", href: "/" },
  { name: "Costa Gift Card Guide", href: "/costa-gift-card/" },
];

export default function Page() {
  const picks = ITEMS.filter((i) =>
    ["latte", "ham-cheese-toastie", "blueberry-muffin", "matcha-latte"].includes(i.slug),
  );
  return (
    <>
      <JsonLd data={faqSchema(faqs)} />
      <JsonLd data={breadcrumbSchema(crumbs.map((c) => ({ name: c.name, path: c.href })))} />
      <GuideShell
        title="Costa Gift Card Balance, Expiry and Where It Works"
        intro="Checking a Costa gift card balance is the awkward part right now: Costa's online gift-card service was reported temporarily unavailable in December 2026, with balance check and top-up down, so asking in store is the workaround. Cards were reported at £5 to £75, expiring after 12 months unused, at participating stores in England, Scotland and Wales. Checked 15 December 2026."
        crumbs={crumbs}
      >
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src="/images/cat-hot-drinks.webp" alt="Costa menus — hot drinks and food a Costa gift card can be spent on" width={1200} height={675} className="w-full rounded-2xl object-cover" />
        <h2>What a gift card buys: items we track</h2>
        <div className="mt-4 grid gap-4 sm:grid-cols-2">
          {picks.map((item) => (
            <ItemCard key={item.slug} item={item} altContext="costa-gift-card" />
          ))}
        </div>

        <h2>Costa gift card facts at a glance</h2>
        <p>
          This guide sticks to what our December 2026 research actually found, and says so where
          it found nothing. Costa&apos;s official site has gift card information and FAQ pages,
          but the online gift-card service itself was reported temporarily unavailable, which is
          why so many people searching for a balance check land on unofficial websites. Do not
          use those: a balance checker that is not Costa&apos;s own is asking for your card
          number, and that is exactly the detail a scammer wants. The table below separates
          researched facts from unverified points, checked 15 December 2026. For what a card can
          buy, start with our <Link href="/">Costa menu with prices</Link>.
        </p>
        <table>
          <thead>
            <tr><th>Question</th><th>Researched position (checked 15 Dec 2026)</th><th>Channel</th></tr>
          </thead>
          <tbody>
            <tr><td>Check balance online</td><td>Online service reported temporarily unavailable; check in store</td><td>Official site / in store</td></tr>
            <tr><td>Top up online</td><td>Reported down with the same service; ask in store</td><td>Official site / in store</td></tr>
            <tr><td>Card amounts</td><td>£5–£75 reported; steps in between not verified</td><td>Official FAQ reporting</td></tr>
            <tr><td>Expiry</td><td>After 12 months unused, per official FAQ reporting</td><td>Official FAQ reporting</td></tr>
            <tr><td>Where it works</td><td>Participating stores in England, Scotland and Wales; food and drink</td><td>Official FAQ reporting</td></tr>
            <tr><td>Northern Ireland</td><td>Arrangements differ; may not work the same way — check first</td><td>Existing guides</td></tr>
            <tr><td>Bonus offers</td><td>Extra value on £25 or £40 cards has run a few times a year</td><td>App / official page</td></tr>
            <tr><td>Delivery apps, Express, refunds, lost cards</td><td>Not verified — check official terms</td><td>Official channels</td></tr>
          </tbody>
        </table>
        <p>
          Read the &ldquo;not verified&rdquo; row as the point of this page, not a gap in it.
          Gift card terms are exactly the kind of detail that menu websites copy from each other
          until nobody knows which year a rule came from. Where we could not verify a rule, this
          guide sends you to Costa&apos;s official gift card page, the app or a store team,
          because those are the only answers that will be honoured at a till.
        </p>


        <h2>Checking your Costa gift card balance safely</h2>
        <p>
          The safe route has two steps. First, go to Costa&apos;s official website yourself —
          type the address or use the app, rather than following a balance-check link from a
          search advert, a text message or a social post — and look for the gift cards
          information and FAQ pages. Second, if the online service is still showing as
          unavailable, take the card into a participating store and ask the team to check the
          balance. That in-store check is the workaround Costa&apos;s own FAQ reporting pointed
          to while balance check and top-up were down. We deliberately do not embed a
          balance-check form on this page, and you should be suspicious of any independent site
          that does: there is no reason for a menu guide to need your full card number.
        </p>
        <p>
          Keep the same discipline with offers. There is no discount-code box at Costa tills, and
          codes from coupon websites will not work in store, as our{" "}
          <Link href="/costa-club/">Costa Club guide</Link> explains. A message promising to
          double a gift card balance, or a site selling Costa codes at a steep discount, should
          be treated as a scam until Costa&apos;s official channels say otherwise. If a card
          shows a balance you do not recognise, or a card you bought will not work, only Costa
          through its official channels can investigate; a guide like this one cannot see your
          card, and neither can any comment section.
        </p>

        <h2>Amounts, expiry and where cards work</h2>
        <p>
          Reported card amounts run from £5 to £75. That range is wide enough to cover anything
          from a single coffee to a month of lunches, but we have not verified the exact steps
          in between, whether every amount is available in every format, or what formats are on
          sale at any given moment — physical card, e-gift card or both — so confirm on the
          official gift card page or in store before you buy, especially in December when ranges
          and designs can change. The same goes for buying routes: if a supermarket, employer
          scheme or cashback site offers a Costa card, check that the terms, expiry and
          participating-store rules match Costa&apos;s own before paying.
        </p>
        <p>
          Expiry is the rule people forget. Reporting of the official FAQ says a card expires
          after 12 months unused. We have not verified whether spending part of a balance or
          topping up resets that 12-month clock, what happens to a small leftover balance, or
          whether an expired card can be revived, so check the current terms through official
          channels rather than assuming. The practical advice needs no verification: spend the
          card, or at least check it, well inside a year. Where it works is clearer: participating
          stores in England, Scotland and Wales, across food and drink in Great Britain.
          &ldquo;Participating&rdquo; is doing real work in that sentence — franchise, station,
          airport and motorway stores often price differently and can sit out promotions, so if
          a particular store matters, ask there first. Northern Ireland is different again:
          arrangements differ and gift cards and rewards may not work there in the same way, so
          check before buying a card for someone there. Our{" "}
          <Link href="/costa-coffee-near-me/">Costa near me guide</Link> helps you find a store
          to ask.
        </p>

        <h2>What £5, £10 and £25 actually buy</h2>
        <p>
          A gift card is only as good as the menu behind it, so here is the basket maths using
          prices checked 15 December 2026 and labelled by channel. A £5 card covers a medium
          latte at £4.40 to £4.45 in store with a little to spare, or a tea at around £3.50 in
          store plus change towards a bake. A £10 card covers the promoted in-store lunch deal —
          toastie with coffee at £6.49 at participating stores — with room for crisps at £1 more,
          or a breakfast bundle from £4.99 and a cake later in the day. A £25 card covers five
          medium lattes at £4.40 in store (£22.00) with change, which matters because five
          drinks in a reusable cup earn 10 Costa Club Beans and a free drink, as our{" "}
          <Link href="/costa-club/">Club guide</Link> works through. Whether paying by gift card
          affects Bean earning is a terms detail we have not verified, so scan the app as usual
          and check your Bean balance afterwards.
        </p>
        <p>
          Two warnings on value. First, delivery eats a card fast: the same medium latte is
          £4.55 to £4.75 on delivery apps before fees, and a delivery lunch meal for one has been
          listed at £10 before fees, against the £6.49 in-store lunch deal in our{" "}
          <Link href="/costa-deals/">Costa deals guide</Link> — and whether a gift card can even
          be used on a delivery app is unverified, so check official terms first. Second, prices
          move: October 2026 rises took a latte up 5p, a flat white up 15p and a matcha up 20p in
          reported stores, so a card bought today buys slightly less next year, which our planned{" "}
          <Link href="/costa-price-increase/">Costa price increase tracker</Link> will log. For
          stretching a balance, our <Link href="/cheapest-costa-drinks/">cheapest Costa drinks
          guide</Link> ranks the espresso, tea and Express machine options, and the{" "}
          <Link href="/costa-toasties-menu/">toasties menu</Link> and{" "}
          <Link href="/costa-cakes-menu/">cakes menu</Link> show the food side. A £5 card spent
          on a small drink and a mince pie from £3.00 on the{" "}
          <Link href="/costa-christmas-menu/">Christmas menu</Link> is a better gift than £5
          lost to delivery fees.
        </p>

        <h2>Bonus offers, Blue Light and stacking savings</h2>
        <p>
          Regulars watch for gift card offers because Costa has run deals that add bonus value to
          a card — extra pounds on a £25 or £40 card — a few times a year. Stacked with
          reusable-cup Beans, a bonus card can cut the real cost of each drink noticeably. But
          the bonus amount, dates and eligibility rotate, and we have not verified a live offer
          for December 2026, so check the app and Costa&apos;s official gift card page before
          loading money, and read whether bonus value has its own expiry. Blue Light and NHS
          savings, where they exist, have also been reported through gift-card-type offers rather
          than a percentage off at the till; there is no standing NHS discount and no standard{" "}
          <Link href="/costa-student-discount/">student discount</Link>, so check official
          channels and your scheme provider for the current route instead of trusting a voucher
          site. Seasonal gifting cuts both ways: a card given with the{" "}
          <Link href="/costa-seasonal-drinks/">seasonal drinks</Link> range in mind is a nice
          December present, but the 12-month unused expiry means a forgotten card is money
          handed back. If you are comparing coffee chains as gifts, our planned{" "}
          <Link href="/costa-vs-starbucks-prices/">Costa vs Starbucks prices guide</Link> will
          compare baskets fairly; gift card terms themselves should still be checked with each
          chain officially.
        </p>
        <p>
          Finally, the unverified list, in one place: exact denominations and formats on sale
          today, top-up minimums, whether use or top-up resets expiry, partial-payment and
          leftover-balance rules, refunds, lost or stolen cards, use on delivery apps, at Costa
          Express machines or for Click and Collect, and Bean earning when paying by card. Every
          one of those is a check-official-channels answer, and any website stating them
          confidently without a date should be read with care. Browse the{" "}
          <Link href="/costa-drinks-menu/">drinks menu</Link> and{" "}
          <Link href="/costa-food-menu/">food menu</Link> for what to spend a balance on, and
          keep the card somewhere you will actually use it.
        </p>

        <Faq faqs={faqs} />
        <p>
          Gift card facts checked 15 December 2026 from official FAQ reporting and existing
          guides; terms, availability and the online service status can change without notice.
          Confirm through Costa&apos;s official gift card page, the app or in store before buying
          or relying on a balance, and see our <Link href="/faq/">FAQs</Link> and{" "}
          <Link href="/blog/">blog</Link> for updates. This is an independent guide and is not
          affiliated with Costa Coffee.
        </p>
      </GuideShell>
    </>
  );
}

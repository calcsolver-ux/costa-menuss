import Link from "next/link";
import { GuideShell, Faq, JsonLd, ItemCard } from "@/components/ui";
import { pageMeta, faqSchema, breadcrumbSchema } from "@/lib/seo";
import { ITEMS } from "@/data/menu";

export const metadata = pageMeta({
  title: "Costa Club Beans Guide UK 2026 | Free Drink Maths",
  description:
    "Costa Club explained Dec 2026: 10 Beans for a free drink, double Beans with a reusable cup, Swaps, Treat Drop, birthday treat and expiry rules.",
  path: "/costa-club/",
});

const FAQS = [
  { q: "Is Costa Club free to join?", a: "Yes. Download the app, create an account, and start scanning. You only pay for the drinks and food you order." },
  { q: "Do I earn Beans on food?", a: "Beans come from handcrafted drinks. Food on its own does not earn a Bean, so always pair a food order with a scanned drink if you want the reward." },
  { q: "Can I earn and spend Beans at Costa Express?", a: "You can earn Beans at Express machines, but you cannot redeem a free-drink reward there. Spend rewards in a Costa store instead." },
  { q: "What happens if I forget my reusable cup?", a: "You still earn 1 Bean for the drink. You just miss the extra Bean, so that free drink takes a little longer to reach." },
  { q: "Can I use a meal deal and a free-drink reward together?", a: "Guides report that meal deals and Club rewards cannot combine in one transaction. Pick whichever saving is bigger for that order." },
];

const CRUMBS = [
  { name: "Home", href: "/" },
  { name: "Costa Club", href: "/costa-club/" },
];

export default function Page() {
  const cards = ITEMS.filter((i) =>
    ["espresso", "latte", "coffee-frappe", "matcha-latte"].includes(i.slug),
  );
  return (
    <GuideShell title="Costa Club and Costa Beans Guide UK (December 2026)" crumbs={CRUMBS}>
      <JsonLd data={faqSchema(FAQS)} />
      <JsonLd
        data={breadcrumbSchema(CRUMBS.map((c) => ({ name: c.name, path: c.href })))}
      />
      <p>
        Buy five Costa drinks in a reusable cup and the sixth can be free. That is the Costa Club maths most people miss. You earn 1 Bean per handcrafted drink, plus 1 extra Bean for a reusable cup, and 10 Beans earns a free drink of any size.
      </p>
      <p>
        Without a reusable cup, the same free drink takes ten drinks. So the cup does not just save plastic. It cuts your wait for a free coffee in half.
      </p>
      <p>
        This guide explains how Costa Beans really work in December 2026, including Swaps, expiry dates, Treat Drop surprises and the mistakes that waste Beans. Details were checked on 15 December 2026.
      </p>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src="/images/items/latte.webp" alt="Costa menus UK — medium latte" width={1200} height={800} loading="lazy" className="mt-4 w-full rounded-2xl object-cover" />

      <h2>How Costa Beans Work</h2>
      <p>
        Costa Club is free and runs through the Costa app. Scan the app when you buy a handcrafted drink and you earn 1 Bean. Size does not matter. Price does not matter either.
      </p>
      <p>
        That rule creates a nice trick. A £1.95 <Link href="/menu/hot-drinks/espresso/">espresso</Link> earns the same Bean as a large <Link href="/menu/frappes/coffee-frappe/">Frappé</Link> costing more than £5. If you drink espresso anyway, your Beans cost far less to collect.
      </p>
      <p>
        At 10 Beans, the app gives you a free handcrafted drink reward. You can choose any size and add up to five customisations. So save the reward for your most expensive usual order, not a plain small coffee.
      </p>
      <p>
        Many websites still say 8 Beans earns a free drink. That rule ended in August 2023, when Costa raised the target to 10 Beans. If a page says 8, its other Costa Club facts may be old too.
      </p>

      <div className="mt-6 grid gap-4 sm:grid-cols-2">
        {cards.map((item) => (
          <ItemCard key={item.slug} item={item} altContext="costa-club" />
        ))}
      </div>

      <h2>The Free Drink Maths, Worked Out</h2>
      <table>
        <thead>
          <tr>
            <th>Your usual order</th>
            <th>Beans per drink</th>
            <th>Drinks to earn a free one</th>
            <th>Rough spend before the free drink</th>
          </tr>
        </thead>
        <tbody>
          <tr><td>Medium latte, paper cup (£4.40)</td><td>1</td><td>10</td><td>£44.00</td></tr>
          <tr><td>Medium latte, reusable cup (£4.40)</td><td>2</td><td>5</td><td>£22.00</td></tr>
          <tr><td>Espresso, paper cup (£1.95)</td><td>1</td><td>10</td><td>£19.50</td></tr>
          <tr><td>Espresso, reusable cup (£1.95)</td><td>2</td><td>5</td><td>£9.75</td></tr>
          <tr><td>Costa Express regular drink (£2.20–£2.95)</td><td>1</td><td>10</td><td>£22.00–£29.50</td></tr>
        </tbody>
      </table>
      <p>
        Prices are typical UK figures from our <Link href="/">Costa menu with prices</Link> guide, so your store may differ a little. The pattern stays the same everywhere.
      </p>
      <p>
        The reusable cup row is the winner for most people. Five medium <Link href="/costa-latte-price/">lattes</Link> cost about £22, then the free drink can be a large version of your favourite. That is a real saving, not a token discount.
      </p>
      <p>
        Express machine drinks earn Beans too, at roughly half the shop price. But you cannot spend a free-drink reward at a machine. Earn cheap at the machine, then redeem in a store. Our <Link href="/costa-express-menu/">Costa Express prices</Link> page shows where machines save most.
      </p>

      <h2>Swaps: Spend 2 Beans on Extras</h2>
      <p>
        You do not have to save every Bean for a free drink. Costa lets you spend 2 Beans on one Swap. A Swap covers one customisation, such as a syrup, an extra shot, cream, or a <Link href="/costa-vegan-menu/">dairy alternative</Link>.
      </p>
      <p>
        Swaps suit people who always customise. If oat milk adds about 45p to your drink, paying with 2 Beans can beat saving for a free drink you rarely claim. Soya milk is free anyway, so never waste a Swap on soya.
      </p>
      <p>
        Do the maths for your own order. A free large drink is usually worth more than five small extras. But Beans you never spend are worth nothing at all.
      </p>

      <h2>Expiry Dates People Forget</h2>
      <p>
        Beans expire after 12 months of inactivity on your account. One scanned drink resets that clock, so regular Costa drinkers rarely lose Beans this way.
      </p>
      <p>
        The free-drink reward has a shorter life. Once issued, it expires after 3 months. Check the reward date in the app and use it before it vanishes.
      </p>
      <p>
        Treat Drop and birthday rewards can have even shorter windows. When a surprise reward lands in the app, read its end date the same day. Screenshots do not extend it.
      </p>

      <h2>Treat Drop and Birthday Treats</h2>
      <p>
        Treat Drop is Costa Club&apos;s surprise reward scheme. It launched in August 2023, at the same time as the move from 8 to 10 Beans. Rewards appear in the app from time to time rather than on a fixed weekly schedule.
      </p>
      <p>
        Reported Treat Drop rewards include bonus Beans and money off items, such as a £1 <Link href="/menu/cakes-snacks/">cake</Link> offer. What you get can differ from what another member gets. Always check the app to see your own reward and its terms.
      </p>
      <p>
        There is also a birthday treat for members. Guides report a free sweet treat if you add your date of birth to your account and opt in to marketing. It is usually valid for about seven days, so add your details well before your birthday.
      </p>
      <p>
        Neither offer is guaranteed every year for every member. Costa can change rotating offers at any time. Treat them as a bonus on top of Beans, not a reason to join on their own.
      </p>

      <h2>Frappé Friday and Meal Deals</h2>
      <p>
        Frappé Friday has offered a special price on two medium <Link href="/menu/frappes/">Frappés</Link> through <Link href="/costa-delivery/">delivery apps</Link> on Fridays. It is a delivery offer, so fees can eat part of the saving. Check your delivery app on the day to see if it is running.
      </p>
      <p>
        <Link href="/costa-deals/">Meal deals</Link> and Club rewards generally cannot combine in one transaction, according to current guides. So choose the better saving before you pay. A <Link href="/costa-breakfast-menu/">breakfast</Link> bundle may beat spending Beans, or the free drink may win.
      </p>
      <p>
        There is no discount-code box at Costa tills. Rewards live in the app, so codes from coupon websites will not work in store. If a site sells you a Costa code, walk away.
      </p>

      <h2>Click &amp; Collect in the App</h2>
      <p>
        The app also lets you order ahead with Click &amp; Collect at participating stores. You pick your drink, pay in the app, and collect it without queueing at the till. Beans still land on your account.
      </p>
      <p>
        Click &amp; Collect also avoids delivery markups. A drink ordered for collection costs the store price, while the same drink on a delivery app usually costs more before fees.
      </p>
      <p>
        Pair it with the <Link href="/costa-breakfast-menu/">Costa breakfast menu</Link> on busy mornings. Order your bap and coffee on the way, scan, collect, and go. Just remember breakfast deals usually end at 11am.
      </p>

      <h2>Great Britain vs Northern Ireland</h2>
      <p>
        The Costa Club terms in this guide concern Great Britain. Arrangements in Northern Ireland differ, and guides report that gift cards and rewards are not usable there in the same way.
      </p>
      <p>
        If you live in Northern Ireland or travel there often, check the current terms in the app before you rely on a <Link href="/costa-coffee-near-me/">reward</Link>. Do not assume a Bean balance spends the same way everywhere.
      </p>

      <h2>Common Costa Club Mistakes</h2>
      <p>
        The biggest mistake is forgetting to scan. No scan means no Bean, and staff cannot always fix it later. Keep the app card in your phone wallet so it is one tap away.
      </p>
      <p>
        The second mistake is redeeming a free drink on a cheap order. The reward covers any size with up to five customisations. Use it on the drink you would never buy at full price.
      </p>
      <p>
        The third mistake is trusting old guides. Pages that say 8 Beans, or promise a fixed weekly Treat Drop, are out of date. Check the app for your live balance, rewards and end dates.
      </p>

      <h2>Gift Cards and Referral Beans</h2>
      <p>
        Forum users who buy Costa every week watch for gift card offers. Costa has run deals that add bonus value to a gift card, such as extra pounds on a £25 or £40 card, a few times a year.
      </p>
      <p>
        Stacked with reusable-cup Beans, a bonus gift card can cut the real cost of each drink a lot. Offers rotate, so check the app and Costa&apos;s gift card page before you load money.
      </p>
      <p>
        New members may also see a referral offer in the app, reported as bonus Beans for both people when a friend joins with a code. Check your own app, because referral terms change.
      </p>

      <Faq faqs={FAQS} />

      <h2>Final Words</h2>
      <p>
        Costa Club rewards people who scan every time and carry a reusable cup. Five drinks, ten Beans, one free drink of any size. That simple loop beats most coffee loyalty schemes on the high street.
      </p>
      <p>
        Add Treat Drop surprises, a possible birthday treat, and Click &amp; Collect, and the app earns its place on your phone. Just watch expiry dates, and never trust a guide that still says 8 Beans.
      </p>
      <p>
        Details were checked on 15 December 2026. Costa can change Club terms and rotating offers at any time, so the app is the final word. This is an independent guide and is not affiliated with Costa Coffee.
      </p>
      <p>
        See the <Link href="/costa-drinks-menu/">Costa drinks menu</Link> for what to spend your free drink on, and check Costa&apos;s official website for live Club terms.
      </p>
    </GuideShell>
  );
}

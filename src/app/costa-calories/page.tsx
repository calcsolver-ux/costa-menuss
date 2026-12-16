import Link from "next/link";
import { GuideShell, Faq, JsonLd, ItemCard } from "@/components/ui";
import { pageMeta, faqSchema, breadcrumbSchema } from "@/lib/seo";
import { ITEMS } from "@/data/menu";

export const metadata = pageMeta({
  title: "Costa Calories UK 2026 | Latte, Food & Allergen Menu",
  description:
    "Costa calories checked Dec 2026: medium latte 146 kcal, lowest-calorie drinks, food kcal, allergen menu, vegan and gluten-free options explained.",
  path: "/costa-calories/",
});

const CRUMBS = [
  { name: "Home", href: "/" },
  { name: "Costa Calories", href: "/costa-calories/" },
];

const FAQS = [
  {
    q: "How many calories are in a Costa flat white?",
    a: "It depends on the milk. A flat white with semi-skimmed milk in store has 108 calories. With whole milk it has 151. Always check which milk the figure assumes.",
  },
  {
    q: "Is a Costa matcha latte low in calories?",
    a: "The standard matcha latte lists 138 calories, close to a normal latte. But published figures conflict for whole-milk sizes, so confirm the number in your store before you rely on it.",
  },
  {
    q: "Which Costa drink has the most protein?",
    a: "A medium latte gives you 11g of protein from the milk. That makes it a better pick than a sweet drink if you want your coffee to keep you full.",
  },
  {
    q: "Can I get a dairy-free hot chocolate at Costa?",
    a: "No. The chocolate sauce contains milk, so no milk swap makes it dairy-free. The same rule covers the mocha and the Spanish Latte.",
  },
  {
    q: "Does Costa charge extra for plant milk?",
    a: "Soya milk is free. Oat and coconut milk usually add about 45p. Almond milk has been replaced by an Ultimate Blend in many stores, so availability varies.",
  },
  {
    q: "Where do I check allergens for a seasonal drink?",
    a: "Use Costa's seasonal Nutrition and Allergen Guide or the item page on the official menu. Seasonal recipes change each year, so last year's answer may not hold.",
  },
];

const CARD_SLUGS = [
  "espresso",
  "americano",
  "iced-flat-white",
  "iced-cappuccino",
  "flat-white",
  "iced-latte",
  "matcha-latte",
  "cappuccino",
];

export default function Page() {
  const cards = CARD_SLUGS.map((slug) =>
    ITEMS.find((i) => i.slug === slug),
  ).filter((i) => i !== undefined);

  return (
    <GuideShell
      title="Costa Calories in the UK: Latte, Food and Allergen Guide (December 2026)"
      crumbs={CRUMBS}
    >
      <JsonLd
        data={breadcrumbSchema(
          CRUMBS.map((c) => ({ name: c.name, path: c.href })),
        )}
      />
      <JsonLd data={faqSchema(FAQS)} />
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src="/images/cat-hot-drinks.webp"
        alt="Costa coffee menu — hot drinks including latte and cappuccino"
        width={1200}
        height={800}
        className="mt-2 w-full rounded-2xl object-cover"
      />
      <p>
        A <Link href="/costa-latte-price/">medium Costa latte</Link> has 146
        calories with semi-skimmed milk, not the 96 calories many websites
        claim. That wrong number belongs to a smaller drink. Pick the right
        size and milk, and the same Costa calories can drop to 92 or rise past
        200.
      </p>
      <p>
        This page gives you the real figures from Costa&apos;s official UK
        nutrition guide, checked on 15 December 2026. You will find drink calories by size and
        milk, food calories, the{" "}
        <Link href="/costa-allergen-menu/">costa allergen menu</Link> rules,
        and simple swaps that cut calories without ruining the taste.
      </p>

      <h2>Lowest-Calorie Costa Drinks</h2>
      <div className="mt-4 grid gap-4 sm:grid-cols-2">
        {cards.map((item) => (
          <ItemCard key={item.slug} item={item} altContext="costa-calories" />
        ))}
      </div>

      <h2>Costa Drink Calories Table</h2>
      <p>
        These figures are for a medium drink made with semi-skimmed milk,
        unless the row says otherwise. Costa also uses the names Primo, Medio
        and Massimo for small, medium and large.
      </p>
      <table>
        <thead>
          <tr>
            <th scope="col">Drink</th>
            <th scope="col">Size</th>
            <th scope="col">Calories</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td>
              <Link href="/menu/hot-drinks/espresso/">Espresso</Link>
            </td>
            <td>single</td>
            <td>6 kcal</td>
          </tr>
          <tr>
            <td>
              <Link href="/menu/hot-drinks/americano/">Americano</Link>
            </td>
            <td>medium, 340ml</td>
            <td>18 kcal</td>
          </tr>
          <tr>
            <td>Cortado</td>
            <td>100ml</td>
            <td>60 kcal</td>
          </tr>
          <tr>
            <td>
              <Link href="/menu/iced-drinks/iced-flat-white/">
                Iced Flat White
              </Link>
            </td>
            <td>standard</td>
            <td>65 kcal</td>
          </tr>
          <tr>
            <td>
              <Link href="/menu/iced-drinks/iced-cappuccino/">
                Iced Cappuccino
              </Link>
            </td>
            <td>standard</td>
            <td>79 kcal</td>
          </tr>
          <tr>
            <td>
              <Link href="/menu/hot-drinks/flat-white/">Flat White</Link>
            </td>
            <td>241ml, semi-skimmed, in store</td>
            <td>108 kcal</td>
          </tr>
          <tr>
            <td>
              <Link href="/menu/iced-drinks/iced-latte/">Iced Latte</Link>
            </td>
            <td>380ml</td>
            <td>120 kcal</td>
          </tr>
          <tr>
            <td>
              <Link href="/costa-matcha-latte/">Matcha Latte</Link>
            </td>
            <td>340ml</td>
            <td>138 kcal</td>
          </tr>
          <tr>
            <td>
              <Link href="/menu/hot-drinks/cappuccino/">Cappuccino</Link>
            </td>
            <td>medium, 332ml</td>
            <td>140 kcal</td>
          </tr>
          <tr>
            <td>
              <Link href="/menu/hot-drinks/latte/">Latte</Link>
            </td>
            <td>medium, 352ml</td>
            <td>146 kcal</td>
          </tr>
          <tr>
            <td>
              <Link href="/menu/hot-drinks/signature-latte/">
                Signature Latte
              </Link>
            </td>
            <td>medium</td>
            <td>150 kcal</td>
          </tr>
          <tr>
            <td>
              <Link href="/menu/hot-drinks/flat-white/">Flat White</Link>
            </td>
            <td>241ml, whole milk</td>
            <td>151 kcal</td>
          </tr>
          <tr>
            <td>
              <Link href="/menu/hot-drinks/chai-latte/">Chai Latte</Link>
            </td>
            <td>medium</td>
            <td>208 kcal</td>
          </tr>
          <tr>
            <td>
              <Link href="/menu/christmas/gingerbread-latte/">
                Gingerbread Latte
              </Link>
            </td>
            <td>seasonal</td>
            <td>221 kcal</td>
          </tr>
          <tr>
            <td>
              <Link href="/menu/christmas/caramel-nutcracker-latte/">
                Caramel Nutcracker Latte
              </Link>
            </td>
            <td>seasonal</td>
            <td>251 kcal</td>
          </tr>
          <tr>
            <td>
              <Link href="/menu/hot-drinks/hot-chocolate/">Hot Chocolate</Link>
            </td>
            <td>297ml</td>
            <td>252 kcal</td>
          </tr>
          <tr>
            <td>
              <Link href="/menu/hot-drinks/spanish-latte/">Spanish Latte</Link>
            </td>
            <td>medium</td>
            <td>262 kcal</td>
          </tr>
          <tr>
            <td>
              <Link href="/menu/frappes/coffee-frappe/">Coffee Frappé</Link>
            </td>
            <td>442ml</td>
            <td>269 kcal</td>
          </tr>
          <tr>
            <td>
              <Link href="/menu/hot-drinks/mocha/">Mocha</Link>
            </td>
            <td>medium, 368ml</td>
            <td>279 kcal</td>
          </tr>
        </tbody>
      </table>


      <p>
        Two rows need care. The flat white shows 108 calories with semi-skimmed
        milk in store, but 151 with whole milk. Same drink, same cup, different
        milk.
      </p>
      <p>
        The matcha latte figure also has a warning. Costa&apos;s guide gives
        138 calories for the standard drink, but one tracker lists much higher
        figures for whole-milk sizes. Those numbers do not match, so check the
        board in your store.
      </p>
      <p>
        The full <Link href="/costa-drinks-menu/">Costa drinks menu</Link> page
        lists prices for every drink in this table.
      </p>

      <h2>Why Size and Milk Change the Number So Much</h2>
      <p>
        Milk carries most of the calories in a milky coffee. The espresso
        itself adds almost nothing. That is why one swap changes the total so
        fast.
      </p>
      <p>
        Take the <Link href="/menu/hot-drinks/latte/">medium latte</Link>. With
        skimmed milk it has 105 calories. With semi-skimmed milk it has 146.
        With whole milk it jumps to 204. You save 99 calories just by choosing
        skimmed over whole.
      </p>
      <p>
        Size works the same way. A small latte in store has 92 calories. A
        medium has 146. Every step up adds more milk, and more milk means more
        calories and more sugar.
      </p>
      <p>
        Here is the detail almost no guide explains. A small latte is 92
        calories when you drink it in store, but 115 calories as a takeaway.
        The takeaway cup holds more, so Costa puts more milk in it.
      </p>

      <h2>Lowest and Highest Calorie Drinks at Costa</h2>
      <p>
        The lowest-calorie drinks are the plain ones. An{" "}
        <Link href="/menu/hot-drinks/espresso/">espresso</Link> has 6 calories,
        an <Link href="/menu/hot-drinks/americano/">Americano</Link> 18, an{" "}
        <Link href="/menu/iced-drinks/iced-flat-white/">iced flat white</Link>{" "}
        65 and an{" "}
        <Link href="/menu/iced-drinks/iced-cappuccino/">iced cappuccino</Link>{" "}
        79. Black tea and herbal infusions sit near zero before you add milk or
        sugar.
      </p>
      <p>
        If you want milk but keep calories low, order a small latte with
        skimmed milk at 92 calories in store. An{" "}
        <Link href="/menu/iced-drinks/iced-latte/">iced latte</Link> at 120
        calories also beats the hot version, because ice takes up space in the
        cup.
      </p>
      <p>
        The highest-calorie drinks are the sweet ones. A{" "}
        <Link href="/menu/hot-drinks/mocha/">mocha</Link> has 279 calories, a{" "}
        <Link href="/menu/frappes/coffee-frappe/">coffee Frappé</Link> 269, a{" "}
        <Link href="/menu/hot-drinks/spanish-latte/">Spanish Latte</Link> 262
        and a{" "}
        <Link href="/menu/hot-drinks/hot-chocolate/">hot chocolate</Link> 252.
        Seasonal drinks land in the same zone, with the{" "}
        <Link href="/menu/christmas/caramel-nutcracker-latte/">
          Caramel Nutcracker Latte
        </Link>{" "}
        at 251.
      </p>
      <p>
        One honest note on caffeine. Websites quote exact milligram figures
        for Costa drinks, but we could not verify them against an official
        Costa caffeine table. Treat those numbers as guesses, not facts.
      </p>

      <h2>Costa Food Calories</h2>
      <p>
        Food is where a light coffee turns into a heavy meal. A{" "}
        <Link href="/menu/breakfast/pork-sausage-bap/">pork sausage bap</Link>{" "}
        has 515 calories. A{" "}
        <Link href="/menu/breakfast/smoked-bacon-bap/">smoked bacon bap</Link>{" "}
        has 343, and an{" "}
        <Link href="/menu/breakfast/egg-mushroom-bap/">
          egg and mushroom bap
        </Link>{" "}
        has 339. The{" "}
        <Link href="/menu/breakfast/all-day-breakfast-wrap/">
          all day breakfast wrap
        </Link>{" "}
        reaches 604.
      </p>
      <p>
        Toasties vary a lot. A{" "}
        <Link href="/menu/toasties-lunch/heinz-beanz-cheese-toastie/">
          Heinz Beanz and cheese toastie
        </Link>{" "}
        has 324 calories and a{" "}
        <Link href="/menu/toasties-lunch/ham-cheese-toastie/">
          ham and cheese toastie
        </Link>{" "}
        358. A{" "}
        <Link href="/menu/toasties-lunch/four-cheese-toastie/">
          four cheese toastie
        </Link>{" "}
        has 473, and a{" "}
        <Link href="/menu/toasties-lunch/nacho-chilli-cheese-chicken-toastie/">
          nacho chilli cheese and chicken toastie
        </Link>{" "}
        has 586.
      </p>
      <p>
        <Link href="/menu/toasties-lunch/mac-and-cheese/">Mac and cheese</Link>{" "}
        has 567 calories. A{" "}
        <Link href="/menu/toasties-lunch/pork-apple-sausage-roll/">
          sausage roll
        </Link>{" "}
        has about 384. Among cakes, a{" "}
        <Link href="/menu/cakes-snacks/carrot-walnut-cake/">
          carrot and walnut slice
        </Link>{" "}
        has 497 calories, a{" "}
        <Link href="/menu/cakes-snacks/blueberry-muffin/">muffin</Link> about
        390 to 403, a{" "}
        <Link href="/menu/cakes-snacks/milk-chocolate-cookie/">cookie</Link>{" "}
        359 to 364, and an{" "}
        <Link href="/menu/cakes-snacks/oaty-flapjack/">oaty flapjack</Link>{" "}
        256.
      </p>
      <p>
        Pair smart and the meal stays light. An Americano at 18 calories with a
        beanz toastie at 324 gives you lunch for 342 calories. A mocha with a
        muffin passes 660 before you sit down.
      </p>
      <p>
        The <Link href="/costa-breakfast-menu/">Costa breakfast menu</Link> and{" "}
        <Link href="/costa-food-menu/">Costa food menu</Link> pages list every
        item with prices.
      </p>

      <h2>Costa Allergen Menu: What You Must Know</h2>
      <p>
        Costa publishes full nutrition and allergen data for the UK. Each item
        on the official Costa menu carries its own details, and a seasonal{" "}
        <Link href="/costa-allergen-menu/">
          Nutrition and Allergen Guide
        </Link>{" "}
        covers the full range. In-store boards show calories too.
      </p>
      <p>
        One warning matters most. Costa teams use shared equipment for milk,
        syrups and food. Because of that, Costa cannot promise any item is
        fully allergen-free. If your allergy is severe, tell the team before
        you order, on every visit.
      </p>

      <h2>Vegan, Dairy-Free, Gluten-Free and Halal</h2>
      <p>
        Soya milk is free at Costa. Oat and coconut milk usually cost about
        45p extra. Some websites claim every plant milk is free. That is not
        true , so check the till screen.
      </p>
      <p>
        Three drinks can never be made dairy-free: the{" "}
        <Link href="/menu/hot-drinks/mocha/">mocha</Link>, the{" "}
        <Link href="/menu/hot-drinks/hot-chocolate/">hot chocolate</Link> and
        the{" "}
        <Link href="/menu/hot-drinks/spanish-latte/">Spanish Latte</Link>.
        Their sauces contain milk before any milk goes in. Swapping the milk
        does not fix them.
      </p>
      <p>
        Only one savoury item is fully{" "}
        <Link href="/costa-vegan-menu/">vegan</Link>: the{" "}
        <Link href="/menu/toasties-lunch/vegan-ham-cheeze-toastie/">
          vegan ham and cheeze toastie
        </Link>
        , at 335 calories. Vegan sweet options include a{" "}
        <Link href="/menu/cakes-snacks/biscoff-cheezecake/">
          Biscoff cheezecake
        </Link>
        , gingernut loaf cake, toffee apple crumble, a{" "}
        <Link href="/menu/cakes-snacks/double-chocolate-cookie/">
          double chocolate cookie
        </Link>{" "}
        and an{" "}
        <Link href="/menu/cakes-snacks/oaty-flapjack/">oaty flapjack</Link>.
        Light Whip is vegan; normal whipped cream is not.
      </p>
      <p>
        Gluten-free choices stay limited. Look for the gluten-free brownie, the
        gluten-free vegan mince tart at Christmas, and a gluten-free toastie in
        some stores. Costa is not{" "}
        <Link href="/is-costa-halal/">halal-certified</Link> in the UK, and pork
        items sit on the menu.
      </p>

      <h2>How to Cut Calories Without Losing the Taste</h2>
      <p>
        Start with the milk. Skimmed milk in a{" "}
        <Link href="/menu/hot-drinks/latte/">medium latte</Link> saves 41
        calories against semi-skimmed and 99 against whole. Most people taste
        little difference once the espresso goes in.
      </p>
      <p>
        Drop one size. A small latte in store saves 54 calories against a
        medium, and it costs less too. Ask for it in a cup, not a takeaway cup,
        and you keep the smaller 92-calorie serving.
      </p>
      <p>
        Go iced. An{" "}
        <Link href="/menu/iced-drinks/iced-latte/">iced latte</Link> has 120
        calories against 146 for the hot medium. An{" "}
        <Link href="/menu/iced-drinks/iced-cappuccino/">iced cappuccino</Link>{" "}
        drops to 79. You keep the coffee and milk, and the ice does the rest.
      </p>
      <p>
        Skip the extras that add the most. Whipped cream, sweet syrups and
        chocolate sauces turn a 146-calorie latte into a dessert. A dusting of
        cocoa or cinnamon adds flavour for almost nothing.
      </p>


      <Faq faqs={FAQS} />

      <h2>Final Words</h2>
      <p>
        Costa calories are easy once you know the two levers: size and milk. A
        medium latte is 146 calories, a small skimmed one in store is 92, and a
        mocha climbs to 279. Small choices move the number a long way.
      </p>
      <p>
        Check the allergen guide before you order, tell the team about severe
        allergies, and use the{" "}
        <Link href="/">Costa menu with prices</Link> to plan the full order,
        drink and food together.
      </p>
      <p>
        Figures were checked on 15 December 2026 against Costa&apos;s official UK nutrition and
        allergen information. Recipes can change, and your store board is
        always the final word. This is an independent guide and is not
        affiliated with Costa Coffee.
      </p>
    </GuideShell>
  );
}

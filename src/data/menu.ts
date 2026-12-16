// Menu catalogue. Prices are examples checked 15 December 2026, labelled
// by channel (in store / delivery) as in the user's content doc and
// research notes. null = not verified; never invent a price.
export type Category = { slug: string; name: string; intro: string; image: string };
export type Item = { slug: string; name: string; category: string; inStore: string | null; delivery: string | null; calories: string | null; blurb: string; tags: string[] };

export const CATEGORIES: Category[] = [
  { slug: "hot-drinks", name: "Hot Drinks", intro: "Lattes, cappuccinos, hot chocolate, chai, matcha and tea — the core Costa drinks menu with in-store and delivery prices.", image: "/images/cat-hot-drinks.webp" },
  { slug: "iced-drinks", name: "Iced Drinks", intro: "Iced lattes, refreshers, coolers and iced teas for warmer days.", image: "/images/cat-iced-drinks.webp" },
  { slug: "frappes", name: "Frappés", intro: "Blended iced drinks with whipped toppings — coffee, chocolate, caramel, strawberry and mango.", image: "/images/cat-frappes.webp" },
  { slug: "breakfast", name: "Breakfast", intro: "Baps, wraps, croissants and porridge, plus the morning deals that run until 11am.", image: "/images/cat-breakfast.webp" },
  { slug: "toasties-lunch", name: "Toasties & Lunch", intro: "Toasties, paninis, wraps and hot lunch favourites with prices.", image: "/images/cat-toasties-lunch.webp" },
  { slug: "cakes-snacks", name: "Cakes & Snacks", intro: "Muffins, cookies, cakes and snacks from the cabinet.", image: "/images/cat-cakes-snacks.webp" },
  { slug: "christmas", name: "Christmas Menu", intro: "The Costa Christmas menu 2026: festive drinks and food, while stocks last.", image: "/images/cat-christmas.webp" },
];

export const ITEMS: Item[] = [
  { slug: "latte", name: "Latte", category: "hot-drinks", inStore: "£4.40–£4.45", delivery: "£4.55–£4.75", calories: "146 kcal", blurb: "The drink most people mean by a Costa coffee: espresso under steamed milk with a thin foam cap.", tags: ["popular"] },
  { slug: "cappuccino", name: "Cappuccino", category: "hot-drinks", inStore: "£4.40–£4.45", delivery: "£4.55–£4.75", calories: "140 kcal", blurb: "Same price as a latte, with a thicker foam cap and a dusting of chocolate.", tags: ["popular"] },
  { slug: "flat-white", name: "Flat White", category: "hot-drinks", inStore: "£4.35", delivery: "£4.55–£4.75", calories: "108–151 kcal", blurb: "One smaller size, velvety microfoam and a stronger coffee taste than a latte.", tags: [] },
  { slug: "americano", name: "Americano", category: "hot-drinks", inStore: "£3.80–£4.20", delivery: "£4.05–£4.25", calories: "18 kcal", blurb: "Espresso topped with hot water. The cheapest full-size coffee after an espresso.", tags: [] },
  { slug: "espresso", name: "Espresso", category: "hot-drinks", inStore: "£1.95–£2.45", delivery: "varies", calories: "6 kcal", blurb: "The cheapest drink on the menu — and it still earns a full Costa Club Bean.", tags: ["cheapest"] },
  { slug: "mocha", name: "Mocha", category: "hot-drinks", inStore: "around £4.90", delivery: "£4.90–£5.20", calories: "279 kcal", blurb: "Espresso, chocolate and steamed milk. Sweet, filling, and not dairy-free.", tags: [] },
  { slug: "spanish-latte", name: "Spanish Latte", category: "hot-drinks", inStore: null, delivery: "£5.35–£5.55", calories: "262 kcal", blurb: "A sweeter latte made with condensed milk; a Spanish Caramelo version joined in January 2026.", tags: [] },
  { slug: "signature-latte", name: "Signature Latte", category: "hot-drinks", inStore: null, delivery: null, calories: "150 kcal", blurb: "Costa's premium latte, made with a different roast and textured milk.", tags: [] },
  { slug: "hot-chocolate", name: "Hot Chocolate", category: "hot-drinks", inStore: null, delivery: "£4.70–£4.90", calories: "252 kcal", blurb: "A classic hot chocolate; the sauce contains milk, so it cannot be made dairy-free.", tags: [] },
  { slug: "chai-latte", name: "Chai Latte", category: "hot-drinks", inStore: null, delivery: "£4.55–£4.75", calories: "208 kcal", blurb: "Black tea, warm spices and steamed milk — warmth without coffee.", tags: [] },
  { slug: "matcha-latte", name: "Matcha Latte", category: "hot-drinks", inStore: "£4.95", delivery: "£5.15–£5.35", calories: "138 kcal", blurb: "Reached every UK store in January 2026; prices rose 20p in October 2026.", tags: ["popular", "new"] },
  { slug: "english-breakfast-tea", name: "English Breakfast Tea", category: "hot-drinks", inStore: "around £3.50", delivery: "£3.49–£3.70", calories: "low", blurb: "The quiet bargain of the drinks menu, alongside Earl Grey, green, mint and fruit infusions.", tags: [] },
  { slug: "iced-latte", name: "Iced Latte", category: "iced-drinks", inStore: "£4.40–£4.45", delivery: "£4.55–£4.75", calories: "120 kcal", blurb: "The hot latte's cold twin — fewer calories because ice takes up cup space.", tags: ["popular"] },
  { slug: "iced-cappuccino", name: "Iced Cappuccino", category: "iced-drinks", inStore: null, delivery: "£4.55–£4.75", calories: "79 kcal", blurb: "Iced coffee with a cold foam top and cocoa dusting.", tags: [] },
  { slug: "iced-flat-white", name: "Iced Flat White", category: "iced-drinks", inStore: null, delivery: "£4.55–£4.75", calories: "65 kcal", blurb: "One of the lowest-calorie milky drinks on the menu.", tags: [] },
  { slug: "iced-americano", name: "Iced Americano", category: "iced-drinks", inStore: null, delivery: null, calories: null, blurb: "Espresso over ice and cold water, black or with milk.", tags: [] },
  { slug: "iced-mocha", name: "Iced Mocha", category: "iced-drinks", inStore: null, delivery: null, calories: null, blurb: "Chocolate, espresso and cold milk over ice.", tags: [] },
  { slug: "iced-chai-latte", name: "Iced Chai Latte", category: "iced-drinks", inStore: null, delivery: null, calories: null, blurb: "Spiced chai and milk over ice, in the same price band as the hot version.", tags: [] },
  { slug: "iced-matcha-latte", name: "Iced Matcha Latte", category: "iced-drinks", inStore: null, delivery: null, calories: null, blurb: "Green matcha layered over milk and ice.", tags: [] },
  { slug: "strawberry-coconut-matcha-iced-latte", name: "Strawberry Coconut Matcha Iced Latte", category: "iced-drinks", inStore: null, delivery: "£6.15–£6.35", calories: null, blurb: "The premium end of the cold menu — pretty layers, about £1.70 more than a plain iced latte.", tags: ["premium"] },
  { slug: "strawberry-watermelon-mint-refresher", name: "Strawberry Watermelon & Mint Refresher", category: "iced-drinks", inStore: null, delivery: "£4.80–£5.10", calories: null, blurb: "A fruity refresher cooler for hot days.", tags: [] },
  { slug: "peach-iced-tea", name: "Peach Iced Tea", category: "iced-drinks", inStore: null, delivery: null, calories: null, blurb: "Usually the cheapest cold drink after bottled water.", tags: [] },
  { slug: "coffee-frappe", name: "Coffee Frappé", category: "frappes", inStore: "around £5.40", delivery: "£5.40–£5.60", calories: "269 kcal", blurb: "Blended iced coffee with a whipped topping — treat it as a dessert, not a coffee.", tags: ["popular"] },
  { slug: "chocolate-fudge-frappe", name: "Chocolate Fudge Frappé", category: "frappes", inStore: null, delivery: "£5.40–£5.60", calories: null, blurb: "Blended chocolate fudge iced drink with whipped topping.", tags: [] },
  { slug: "salted-caramel-frappe", name: "Salted Caramel Frappé", category: "frappes", inStore: null, delivery: "£5.40–£5.60", calories: null, blurb: "Sweet-salty caramel blended iced drink with whipped topping.", tags: [] },
  { slug: "strawberry-frappe", name: "Strawberry Frappé", category: "frappes", inStore: null, delivery: "£5.40–£5.60", calories: null, blurb: "Blended strawberry iced drink with whipped topping.", tags: [] },
  { slug: "tropical-mango-frappe", name: "Tropical Mango Frappé", category: "frappes", inStore: null, delivery: "£5.40–£5.60", calories: null, blurb: "Bright mango blended iced drink with whipped topping.", tags: [] },
  { slug: "pork-sausage-bap", name: "Pork Sausage Bap", category: "breakfast", inStore: "around £4.70", delivery: "£4.70–£5.00", calories: "515 kcal", blurb: "The classic Costa breakfast bap; breakfast deals usually run until 11am.", tags: ["popular"] },
  { slug: "smoked-bacon-bap", name: "Smoked Bacon Bap", category: "breakfast", inStore: "around £4.70", delivery: "£4.70–£5.00", calories: "343 kcal", blurb: "Smoked bacon in a soft bap — much lighter than the sausage version.", tags: [] },
  { slug: "egg-mushroom-bap", name: "Egg & Mushroom Bap", category: "breakfast", inStore: null, delivery: "£4.70–£4.80", calories: "339 kcal", blurb: "The vegetarian breakfast bap option.", tags: ["vegetarian"] },
  { slug: "all-day-breakfast-wrap", name: "All Day Breakfast Wrap", category: "breakfast", inStore: null, delivery: "£5.85–£6.00", calories: null, blurb: "Egg, bacon and sausage wrapped up, sold beyond the morning rush.", tags: [] },
  { slug: "croissant", name: "Croissant", category: "breakfast", inStore: "£2.90–£3.40", delivery: null, calories: null, blurb: "Golden, flaky and the cheapest pastry route into a breakfast deal.", tags: [] },
  { slug: "tomato-cheddar-croissant", name: "Tomato & Mature Cheddar Croissant", category: "breakfast", inStore: null, delivery: "£4.65–£4.95", calories: null, blurb: "A savoury filled croissant for a warmer breakfast.", tags: ["vegetarian"] },
  { slug: "porridge", name: "Porridge", category: "breakfast", inStore: null, delivery: null, calories: null, blurb: "Wholegrain oats, one of the lighter starts to the day.", tags: [] },
  { slug: "yoghurt-granola-pot", name: "Yoghurt & Granola Pot", category: "breakfast", inStore: "around £3.60", delivery: null, calories: null, blurb: "Greek-style yoghurt with berry compote and granola.", tags: [] },
  { slug: "ham-cheese-toastie", name: "Ham & Cheese Toastie", category: "toasties-lunch", inStore: "around £4.50", delivery: "£4.49–£4.60", calories: "358 kcal", blurb: "The toastie the food menu is built around — and a lighter hot lunch.", tags: ["popular"] },
  { slug: "heinz-beanz-cheese-toastie", name: "Heinz Beanz & Cheese Toastie", category: "toasties-lunch", inStore: null, delivery: "£4.49–£4.60", calories: null, blurb: "Baked beans and cheese in a toasted sandwich.", tags: ["vegetarian"] },
  { slug: "vegan-ham-cheeze-toastie", name: "Vegan Ham & Cheeze Toastie", category: "toasties-lunch", inStore: null, delivery: "£4.49–£4.60", calories: "335 kcal", blurb: "The one fully vegan savoury item on the menu.", tags: ["vegan"] },
  { slug: "four-cheese-toastie", name: "Four Cheese Toastie", category: "toasties-lunch", inStore: null, delivery: "£5.65–£6.05", calories: "473 kcal", blurb: "A premium toastie for serious cheese fans.", tags: ["vegetarian"] },
  { slug: "nacho-chilli-cheese-chicken-toastie", name: "Nacho Chilli Cheese & Chicken Toastie", category: "toasties-lunch", inStore: null, delivery: "£6.10–£6.25", calories: null, blurb: "Spicy, loaded and near the top of the toastie price ladder.", tags: [] },
  { slug: "philly-cheesesteak-toastie", name: "Philly Cheesesteak Toastie", category: "toasties-lunch", inStore: null, delivery: "£6.90–£7.30", calories: "508 kcal", blurb: "The priciest toastie: sliced beef, peppers and melted cheese.", tags: ["premium"] },
  { slug: "mac-and-cheese", name: "Mac & Cheese", category: "toasties-lunch", inStore: null, delivery: "£6.49–£6.70", calories: "567 kcal", blurb: "Baked macaroni cheese — comforting and calorie-dense.", tags: ["vegetarian"] },
  { slug: "pork-apple-sausage-roll", name: "Pork & Apple Sausage Roll", category: "toasties-lunch", inStore: "around £4.10", delivery: null, calories: null, blurb: "Flaky pastry, pork and apple filling.", tags: [] },
  { slug: "blueberry-muffin", name: "Blueberry Muffin", category: "cakes-snacks", inStore: "around £3.60", delivery: "£3.55–£3.75", calories: "390–403 kcal", blurb: "The cabinet classic; afternoon cake-and-coffee deals can cut the bill.", tags: ["popular"] },
  { slug: "lemon-muffin", name: "Lemon Muffin", category: "cakes-snacks", inStore: "around £3.60", delivery: "£3.55–£3.75", calories: "390–403 kcal", blurb: "A lighter-tasting muffin with lemon icing.", tags: [] },
  { slug: "double-chocolate-cookie", name: "Double Chocolate Cookie", category: "cakes-snacks", inStore: null, delivery: "£3.15–£3.35", calories: null, blurb: "Big, chunky and properly chocolatey; a vegan version is on the menu.", tags: [] },
  { slug: "milk-chocolate-cookie", name: "Milk Chocolate Cookie", category: "cakes-snacks", inStore: null, delivery: "£3.15–£3.35", calories: null, blurb: "The classic chocolate chip cookie, Costa-sized.", tags: [] },
  { slug: "carrot-walnut-cake", name: "Carrot & Walnut Cake", category: "cakes-snacks", inStore: null, delivery: "£4.49–£4.80", calories: "497 kcal", blurb: "One of the richest slices in the cabinet.", tags: [] },
  { slug: "chocolate-brownie", name: "Chocolate Brownie", category: "cakes-snacks", inStore: "around £3.45", delivery: null, calories: null, blurb: "Dense, fudgy and made for sharing — or not.", tags: [] },
  { slug: "oaty-flapjack", name: "Oaty Flapjack", category: "cakes-snacks", inStore: null, delivery: "£3.15–£3.20", calories: "256 kcal", blurb: "A vegan-friendly oaty bar, lighter than most cakes.", tags: ["vegan"] },
  { slug: "biscoff-cheezecake", name: "Biscoff Cheezecake", category: "cakes-snacks", inStore: null, delivery: null, calories: null, blurb: "A vegan cheesecake-style slice with caramelised biscuit topping.", tags: ["vegan"] },
  { slug: "golden-hazel-latte", name: "Golden Hazel Latte with Ferrero Rocher", category: "christmas", inStore: "from £4.95 (small)", delivery: "higher", calories: "273 kcal", blurb: "The headline new Christmas 2026 drink, launched 22 October 2026.", tags: ["seasonal", "new"] },
  { slug: "gingerbread-latte", name: "Gingerbread Latte", category: "christmas", inStore: "from £4.55 (small)", delivery: "£5.25–£5.60", calories: "221 kcal", blurb: "The returning festive favourite.", tags: ["seasonal", "popular"] },
  { slug: "caramel-nutcracker-latte", name: "Caramel Nutcracker Latte", category: "christmas", inStore: "from £4.55 (small)", delivery: "£5.40–£5.60", calories: "251 kcal", blurb: "Caramel and nut flavours in a festive latte.", tags: ["seasonal"] },
  { slug: "terrys-chocolate-orange-hot-chocolate", name: "Terry's Chocolate Orange Hot Chocolate", category: "christmas", inStore: "from £4.95 (small)", delivery: "£5.45–£6.00", calories: "343 kcal", blurb: "Chocolate-orange hot chocolate for the festive season.", tags: ["seasonal"] },
  { slug: "black-forest-hot-chocolate", name: "Black Forest Hot Chocolate", category: "christmas", inStore: "from £4.70 (small)", delivery: "£5.65–£5.75", calories: null, blurb: "Cherry and chocolate in hot-chocolate form.", tags: ["seasonal"] },
  { slug: "gingerbread-iced-matcha", name: "Gingerbread Iced Matcha Latte", category: "christmas", inStore: "from £5.35 (small)", delivery: "£6.25–£6.45", calories: null, blurb: "New for Christmas 2026 and the priciest festive drink on delivery.", tags: ["seasonal", "new"] },
  { slug: "festive-feast-toastie", name: "Festive Feast Toastie", category: "christmas", inStore: "from £5.35", delivery: "£5.95–£6.35", calories: "502 kcal", blurb: "Turkey, stuffing and cranberry in a toasted sandwich.", tags: ["seasonal"] },
  { slug: "all-butter-mince-pie", name: "All Butter Mince Pie", category: "christmas", inStore: "from £3.00", delivery: null, calories: null, blurb: "The classic festive bake, while stocks last.", tags: ["seasonal"] },
];


const ALT_PREFIXES = [
  "Costa menus UK",
  "Costa menu prices",
  "Costa coffee menu",
  "Costa menus",
] as const;

const altIndex = (seed: string) =>
  [...seed].reduce((sum, ch) => sum + ch.charCodeAt(0), 0) % ALT_PREFIXES.length;

/** Natural, varied keyword alt text for a menu item photo. */
export function itemAlt(item: Item, context = ""): string {
  const prefix = ALT_PREFIXES[altIndex(item.slug + context)];
  const category = CATEGORIES.find((c) => c.slug === item.category)?.name;
  return category
    ? `${prefix} — ${item.name} (${category.toLowerCase()})`
    : `${prefix} — ${item.name}`;
}

/** Natural, varied keyword alt text for a category photo. */
export function categoryAlt(category: Category): string {
  const prefix = ALT_PREFIXES[altIndex(category.slug)];
  return `${prefix} — ${category.name} with UK prices`;
}

export const itemImage = (slug: string) => `/images/items/${slug}.webp`;
export const itemsByCategory = (cat: string) => ITEMS.filter((i) => i.category === cat);
export const categoryBySlug = (slug: string) => CATEGORIES.find((c) => c.slug === slug);
export const itemBySlug = (cat: string, slug: string) => ITEMS.find((i) => i.category === cat && i.slug === slug);

// Site-wide constants. Domain is NOT bought yet — baseUrl is a placeholder.
// When the real domain is bought, change baseUrl (and cmsBaseUrl) here only;
// sitemap, canonicals, OG and schema all derive from these values.
export const SITE = {
  brand: "Costa Menu",
  baseUrl: "https://costa-menu.example.com",
  cmsBaseUrl: "https://cms.example.com",
  instagramOfficial: "https://www.instagram.com/costacoffee/",
  email: "hello@example.com", // TODO: real mailbox once domain is bought
  priceChecked: "15 December 2026",
  disclaimer:
    "Costa Menu is an independent website and is not affiliated with, endorsed by, or connected to Costa Coffee or The Coca-Cola Company. Prices are examples checked on the date shown and vary by store and channel — always confirm in store or in the app before ordering.",
};

export type NavEntry =
  | { label: string; href: string }
  | { label: string; children: { label: string; href: string }[] };

export const NAV: NavEntry[] = [
  {
    label: "Menu",
    children: [
      { label: "Drinks Menu", href: "/costa-drinks-menu/" },
      { label: "Iced Drinks & Frappé", href: "/costa-iced-drinks-menu/" },
      { label: "Hot Chocolate & Chai", href: "/costa-hot-chocolate-menu/" },
      { label: "Breakfast Menu", href: "/costa-breakfast-menu/" },
      { label: "Toasties & Lunch", href: "/costa-toasties-menu/" },
      { label: "Cakes & Bakes", href: "/costa-cakes-menu/" },
      { label: "Food Menu", href: "/costa-food-menu/" },
      { label: "Christmas Menu", href: "/costa-christmas-menu/" },
      { label: "Seasonal Drinks", href: "/costa-seasonal-drinks/" },
    ],
  },
  {
    label: "Prices & Deals",
    children: [
      { label: "Costa Deals", href: "/costa-deals/" },
      { label: "Cheapest Costa Drinks", href: "/cheapest-costa-drinks/" },
      { label: "Price Rises Tracker", href: "/costa-price-increase/" },
      { label: "Latte Price", href: "/costa-latte-price/" },
      { label: "Matcha Latte", href: "/costa-matcha-latte/" },
      { label: "Costa Club & Beans", href: "/costa-club/" },
      { label: "Student Discount", href: "/costa-student-discount/" },
      { label: "Gift Card Guide", href: "/costa-gift-card/" },
      { label: "Costa Express", href: "/costa-express-menu/" },
      { label: "Delivery Prices", href: "/costa-delivery/" },
    ],
  },
  {
    label: "Guides",
    children: [
      { label: "Calories", href: "/costa-calories/" },
      { label: "Allergen Menu", href: "/costa-allergen-menu/" },
      { label: "Vegan Menu", href: "/costa-vegan-menu/" },
      { label: "Is Costa Halal?", href: "/is-costa-halal/" },
      { label: "Costa vs Starbucks", href: "/costa-vs-starbucks-prices/" },
      { label: "Cup Sizes & Caffeine", href: "/costa-cup-sizes/" },
      { label: "Costa Near Me", href: "/costa-coffee-near-me/" },
      { label: "FAQs", href: "/faq/" },
    ],
  },
  { label: "Blog", href: "/blog/" },
  { label: "About", href: "/about-us/" },
];

// Site-wide constants. Domain is NOT bought yet — baseUrl is a placeholder.
// When the real domain is bought, change baseUrl (and cmsBaseUrl) here only;
// sitemap, canonicals, OG and schema all derive from these values.
export const SITE = {
  brand: "Costa Menu Guide",
  baseUrl: "https://costa-menu-guide.example.com",
  cmsBaseUrl: "https://cms.example.com",
  instagramOfficial: "https://www.instagram.com/costacoffee/",
  email: "hello@example.com", // TODO: real mailbox once domain is bought
  priceChecked: "15 December 2026",
  disclaimer:
    "Independent guide. This website is not affiliated with, endorsed by, or connected to Costa Coffee or The Coca-Cola Company. Prices are examples checked on the date shown and vary by store and channel — always confirm in store or in the app before ordering.",
};

export const NAV = [
  { label: "Drinks", href: "/costa-drinks-menu/" },
  { label: "Breakfast", href: "/costa-breakfast-menu/" },
  { label: "Food", href: "/costa-food-menu/" },
  { label: "Christmas", href: "/costa-christmas-menu/" },
  { label: "Calories", href: "/costa-calories/" },
  { label: "Costa Club", href: "/costa-club/" },
  { label: "Blog", href: "/blog/" },
];

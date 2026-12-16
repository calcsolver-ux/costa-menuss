# Competitor research — costa-menus.co.uk

Checked: **2026-12-16** (text fetch only, no live browser; homepage + sitemaps + representative pages fetched in full, remaining titles taken from their blog index / search snippets / slugs and marked as template-inferred). Structure/keyword facts only; no text copied. No search volumes claimed.

## 1. Site snapshot

- **Platform:** WordPress + Yoast SEO (`robots.txt` is the standard Yoast block, pointing to `sitemap_index.xml`; `/sitemap.xml` resolves to the same index). Sitemap last-modified dates cluster on 2026-10-17 (posts), 2026-11-15 (utility pages) and 2026-12-07 (homepage, locations, rewards, drive-thru, coffee menu, hot drinks, frappé, lunch, toasties, express).
- **Branding:** Site name "Costa Menu" / "Costa Menus" (used inconsistently), domain costa-menus.co.uk. Single named editor/author on every post: Asad Raza (author archive in sitemap). About page (updated Dec 2026) positions it as an independent UK guide with dated "reference prices", monthly review claim, no sponsored rankings.
- **Theme colours:** Not observable from text fetch (no CSS/hex retrieved) — **do not assume**; needs a visual/live check if exact hex matters. Image filenames suggest a custom illustrated look rather than Costa's official photography.
- **Disclaimer:** Strong and repeated. Homepage footer + About + per-post "Price & accuracy note": independent, not affiliated with/endorsed by Costa Coffee or The Coca-Cola Company; prices are dated references, not UK-wide guarantees; check the selected store's live menu for price/allergens/nutrition. This is the model to match or beat.
- **Blog:** Yes — `/blog/` index listing the category posts (they are WordPress posts under one category, `category/costa-menu/`). Displayed "Last updated" on most posts is 17 Oct 2026 (some 15 Nov 2026) even where sitemap lastmod is 7 Dec 2026, so visible freshness lags the December homepage title.
- **Schema hints:** Extracted page text ends with a rendered "Menu" section listing each section's items with GBP prices, plus "Additional Details" (name, published, updated) on posts — consistent with Menu/MenuItem + Article structured data; FAQ blocks on nearly every page suggest FAQ schema. Yoast handles the rest (breadcrumbs/OG assumed, not verified).

## 2. Full page list (from sitemaps, 2026-12-16)

**32 indexable URLs total:** 14 pages + 16 posts (incl. blog index) + 1 category + 1 author.

### Pages (page-sitemap.xml)
1. `/` — homepage
2. `/costa-coffee-menu/`
3. `/costa-breakfast-menu/`
4. `/costa-secret-menu/`
5. `/costa-student-discount/`
6. `/costa-opening-times/`
7. `/costa-coffee-locations/`
8. `/costa-rewards/`
9. `/costa-drive-thru/`
10. `/order-now/`
11. `/about-us/`
12. `/contact-us/`
13. `/terms-of-use/`
14. `/privacy-policy/`

### Posts (post-sitemap.xml, all under category "Costa Menu")
15. `/blog/` (index)
16. `/costa-latte-menu/`
17. `/tea-matcha-menu/`
18. `/costa-seasonal-drinks/`
19. `/iced-coffee-menu/`
20. `/cakes-pastries-menu/`
21. `/costa-sandwich-menu/`
22. `/snacks-menu/`
23. `/fruit-coolers-menu/`
24. `/costa-allergen-menu/`
25. `/costa-calories-menu/`
26. `/vegetarian-vegan-menu/`
27. `/hot-drinks-menu/`
28. `/frappe-menu/`
29. `/costa-lunch-menu/`
30. `/costa-toasties-panini-menu/`
31. `/costa-express-menu/`

### Taxonomy/author
32. `/category/costa-menu/`, `/author/asad-raza/`

No individual item/product pages, no city/location pages, no Christmas page, no delivery-price page — the whole site is ~28 content URLs.

## 3. Per-page keyword / structure table

Common templates first, then the table:

- **Post template (category guides):** H1 with keyword + "UK: Prices & Calories" → byline/date → intro with bolded target keyword → "at a glance" table (Product | Style | Calories (serving) | Price guide, every price suffixed "(reference price)") → per-item/group H2–H3 sections → "how to choose" (sizes/milk/sugar) → FAQ (~6–11 Qs, phrased as search queries: "How much is X at Costa?", "How many calories…?") → price/accuracy note + disclaimer + contact-for-corrections → sources line linking costa.co.uk (nofollow) → Menu schema list.
- **Page template (hub/utility guides):** eyebrow label ("UK guide · …"), intro, eyebrow+H2 sections, comparison tables, FAQ, "More Costa Menu Guides" internal-link block, disclaimer. Homepage/coffee/breakfast pages are much longer (breakfast ~640 extracted lines) with full nutrition tables per item.
- **Internal linking:** Hub-and-spoke. Homepage links to locations + express guides and a "More guides" block; category posts cross-link siblings (e.g. hot drinks → coffee menu; student → rewards/lunch/breakfast/coffee); utility pages link back to menu pages; every post links contact page; external links mainly to official costa.co.uk menu/store locator/allergen pages. No item-level linking because there are no item pages.

| URL | Title / H1 (as fetched) | Apparent target keyword | Structure notes | Prices / calories |
|---|---|---|---|---|
| `/` | Costa Menu with Prices UK (December 2026) | costa menu with prices uk | Menu cards (image-led, above the extracted text) + long-form sections: about, how prices compare, promotions, Costa Club, calories, dietary/halal, brand history, locations table, availability, 8 FAQs, more-guides, disclaimer | Reference prices on cards; £4.99 breakfast offer cited; calories with serving caveats |
| `/costa-coffee-menu/` | Costa Coffee Menu with Prices UK 2026 | costa coffee menu / costa coffee prices | Drinks hub: 7 category sections (coffee, other hot, frappé, iced, matcha, tea, coolers), each a 5-col table (style, kcal, serving ml, price), calorie-comparison section, 13 FAQs, Menu schema | Yes — full reference price + kcal + serving for ~50 drinks |
| `/costa-breakfast-menu/` | Costa Breakfast Menu with Prices UK 2026 | costa breakfast menu | At-a-glance table (12 items), then deep per-item sections with full nutrition tables (fat/saturates/carbs/protein/salt), deal info, FAQs | Yes; meat-free items only (see gaps) |
| `/costa-secret-menu/` | Costa Secret Menu UK 2026 | costa secret menu | Explainer + 4-step ordering guide + 8 fan drinks table (how to order / taste) + customisation toolkit table + tips + 6 FAQs | Deliberately no prices (base + extras logic only) |
| `/costa-student-discount/` | Costa Student Discount UK 2026: How Students Save | costa student discount | "No permanent discount" angle, UNiDAYS/Student Beans steps, savings-that-work, platform comparison table, methods table, 5 FAQs (incl. NHS) | No menu prices; 10% occasional offers |
| `/costa-opening-times/` | Costa Opening Times UK 2026 | costa opening times | Typical hours by store type table (high street/drive-thru/travel), bank holidays, how to check locator, FAQs. No branch-level hours | n/a |
| `/costa-coffee-locations/` | Find Your Nearest Costa Coffee — Locations & Times | costa near me / costa locations | Store-locator explainer, example branch address table (major cities, postcodes, map links), drive-thru section, facilities. Examples only, not a directory | n/a |
| `/costa-rewards/` | Costa Rewards UK 2026: Costa Club Beans & Free Drinks | costa rewards / costa club | Beans mechanics (10 = free, reusable cup = double), Treat Drops, exclusions (delivery platforms), student cross-link, FAQs | n/a |
| `/costa-drive-thru/` | (title not fetched; slug + locations-page cross-links) | costa drive thru near me | Template-inferred utility guide; locations page already covers drive-thru examples, so likely overlap/cannibalisation risk | n/a |
| `/order-now/` | Order Costa Online: Costa Delivery Options UK | costa delivery / order costa online | Thin link hub only: official site, Uber Eats, Deliveroo, Just Eat cards. No prices, fees, minimums or comparison | **No delivery prices at all** |
| `/about-us/`, `/contact-us/`, `/terms-of-use/`, `/privacy-policy/` | About Costa Menu: Independent UK Costa Coffee Guide (etc.) | — (trust/legal) | About covers independence, reference-price policy, named editor, monthly review claim, editorial standards | n/a |
| `/blog/` | Costa Menu Blog: Coffee Guides, News & Tips | — (index) | Post list with dates/author/excerpts; the category posts double as the "blog" | n/a |
| `/costa-latte-menu/` | Costa Latte Menu UK: Prices, Types & Calories (2026 Guide) | costa latte (price/calories) | Post template; 6 lattes; size/milk/syrup notes; 7 FAQs incl. medium/large price, vanilla latte | Yes; large size explicitly missing |
| `/tea-matcha-menu/` | (blog-listed; title template-inferred) | costa tea / costa matcha menu | Post template inferred | Yes (inferred) |
| `/costa-seasonal-drinks/` | Costa Autumn Drinks 2026: Maple Hazel Prices & Calories | costa autumn drinks / seasonal drinks | 5 Maple Hazel drinks table + per-drink H3s, spring Sweet Ube retrospective, seasonal-calendar explainer, 8 FAQs (pumpkin spice, gingerbread/Christmas) | Yes, checked Oct 2026 — **still autumn in mid-Dec** |
| `/iced-coffee-menu/` | (template-inferred) | costa iced coffee menu | Post template inferred | Yes (inferred) |
| `/cakes-pastries-menu/` | Costa Cakes & Pastries Menu UK: Prices, Calories & Bakery Items | costa cakes menu | Post template; whole bakery range in one table | Yes |
| `/costa-sandwich-menu/` | Costa Sandwiches UK: Prices, Calories & Menu Options | costa sandwiches | Post template; sandwiches/wraps/panini; honesty note re meat-free filter | Yes |
| `/snacks-menu/` | Costa Biscuits UK: Snack Prices, Calories & Menu Guide | costa biscuits / snacks | Post template; biscuits/flapjack/crisps/mixes; notes no brownie in reference | Yes |
| `/fruit-coolers-menu/` | Costa Coolers UK: Fruit Cooler Prices, Calories & Flavours | costa coolers / mango passionfruit cooler | Post template; 2 coolers + fruity infusions | Yes |
| `/costa-allergen-menu/` | Costa Allergen Menu UK: Allergen Info & Safety Guide | costa allergen menu | Where to find official info, 14-allergen table, cross-contact warning, 5-step ordering, 4 FAQs. **Explicitly no product-by-allergen matrix** | n/a |
| `/costa-calories-menu/` | Costa Calories: Drink Calories & Lower-Calorie Choices | costa calories | Thin: two small tables (hot coffee, frappé) + 3 FAQs. Far weaker than their category pages | Yes but inconsistent (see below) |
| `/vegetarian-vegan-menu/` | Costa Vegan Menu UK: Plant-Based Options & Prices (2026) | costa vegan menu | Very thin: 4-row table, short drinks section, 4 FAQs. Only 1 explicitly vegan food item listed | Yes |
| `/hot-drinks-menu/` | Costa Hot Chocolate Prices & Calories UK Guide 2026 | costa hot chocolate price | Post template but scoped to hot chocolates only (4 drinks) despite "hot drinks" slug; 11 FAQs incl. tea/chai/cheapest | Yes |
| `/frappe-menu/` | Costa Frappé Menu UK: All Flavours, Prices & Calories | costa frappe menu | Post template; 7–8 flavours | Yes |
| `/costa-lunch-menu/` | Costa Lunch Menu UK: Lunch Options, Prices & Calories | costa lunch menu | Hub post pulling sandwiches/wraps/toasties/panini/savoury bakery | Yes |
| `/costa-toasties-panini-menu/` | Costa Toasties & Panini Menu UK: Prices & Calories | costa toasties | Post template; 4 toasties + panini, vegan/GF notes | Yes |
| `/costa-express-menu/` | Costa Express Menu UK: Machine Drinks, Prices & Guide | costa express menu / machine prices | "No national price list, host sets prices" angle; typical machine drinks table reusing café reference prices; FAQs | Reference examples only |

### Price/calorie freshness & consistency (observed 2026-12-16)
- Prices are uniformly labelled "reference price" with serving size paired to calories — good practice, but the underlying reference is dated **October 2026** on most posts (15 Nov on utility pages); only the homepage title says December 2026.
- Seasonal page is stale for December: still autumn Maple Hazel, FAQ says Christmas/gingerbread items not yet confirmed.
- Internal inconsistencies exist: espresso appears as 6 kcal/£1.95 (coffee menu), 3 kcal/£3.10 (calories page), 3 kcal/£1.95 (vegan page); plant-milk charging is "free" on student/secret pages but "~45p surcharge" on the vegan page; vegan toastie 333 kcal vs 335 kcal elsewhere in the market. A single-source-of-truth data model beats this.
- Catalogue is **meat-free/halal-conscious filtered**: homepage FAQ admits pork and unverified meat/seafood items are omitted. Breakfast/lunch/sandwich pages therefore miss bacon baps, ham & cheese toastie, chicken items etc. that most searchers expect.

## 4. Image situation (the reported gap — confirmed)

- Homepage hero alt text literally calls the image an **illustration**; its file is `Costa_menu_editorial_illustration_20261013114812.jpg`.
- Page-sitemap image entries (~110 images on the homepage alone) are per-item files with generated/illustration naming: `Latte_20261011153209.jpg`, `Egg_mayo_sandwich_illustration_…`, `Cookie_sandwich_vector_illustration_…`, `Berry_crumble_slice_vector_illus…`, plus `media-generation-costa-…webp` files (breakfast, storefront, interior, flat white, iced coffee/frappé) — i.e. AI-generated/illustrated imagery, not real menu photography, and not Costa's official product shots.
- Category posts carry a single `featured-…-menu.webp` image; fetched post bodies (hot drinks, latte, seasonal, allergen, calories, vegan) contained **no in-body item images at all** — tables and text only. Item visuals exist only as homepage cards.
- **Edge for us:** realistic per-item photos on every category page (and item pages), consistent style, descriptive alt text with item + price/calorie keywords. They have no visual answer to "what does X look like" beyond illustrated homepage cards.

## 5. Gaps — what a Costa searcher wants that they don't cover

1. **Christmas / festive menu (biggest, time-sensitive):** No Christmas page; seasonal page still autumn Maple Hazel in mid-December, gingerbread/Christmas FAQ unanswered. A dedicated Costa Christmas menu 2026 page (festive drinks + food, prices, calories, dates) is wide open right now.
2. **Individual item pages:** None. No "Costa latte price", "flat white calories", "hot chocolate price" landing pages — those intents are buried in category tables/FAQs. Item pages with photo, sizes, price, calories, allergens, customisation = large long-tail surface they can't match without rebuilding.
3. **Full menu incl. meat:** Their meat-free/halal-conscious filter omits bacon/ham/chicken/prawn items across breakfast, lunch, sandwiches and toasties. A complete menu is a direct differentiator (keep a halal/vegan filter as a feature, not a catalogue limit).
4. **Delivery prices:** `/order-now/` is just outbound links. No Uber Eats/Deliveroo/Just Eat price comparison, fees, minimum order, or "why delivery costs more" guide.
5. **Sizes & extras pricing:** Large (Massimo) prices/calories explicitly missing on latte page; no syrup/extra-shot/whipped-cream price list; secret-menu page lists no prices at all. A sizes-and-extras price table answers high-intent queries.
6. **Allergen matrix:** Allergen page explains policy but lists no product-level allergens. A searchable item × allergen table (with official-source caveats) fills a real need.
7. **Calories depth:** Calories page is two small tables; no full sortable calories table, no protein/sugar/fat, no "lowest calorie lunch/breakfast", no skinny/milk-swap calorie deltas. Nutrition beyond kcal is only on breakfast page.
8. **Vegan depth:** Vegan page lists one vegan food item and contradicts itself on milk charges. Full vegan food + drink list with prices/photos is an easy win; likewise gluten-free and halal get sections, not pages.
9. **Near-me / city pages:** Locations page is examples + locator link; no city pages, no "Costa near me" tooling, opening-times page has no branch data, drive-thru page overlaps locations. (Build carefully — thin location pages are risky; a locator-style tool + a few major-city guides is safer.)
10. **Deals/offers freshness:** Promotions live as homepage sections (breakfast bundle, meal deals, Treat Drops) with no dedicated, dated offers page; student page exists but no NHS/Blue Light, gift card, or Costa Club vs competitors page beyond rewards basics.
11. **Freshness/consistency:** Oct-dated references, contradictory espresso/milk figures, autumn content in December. Dated "checked on" stamps per page + one data source + seasonal updates beat them on trust.
12. **Other uncovered topics:** Costa Express locations/prices by host type (petrol station vs supermarket), Costa at home (beans/pods/Tassimo prices), gift cards, jobs/careers (probably out of scope), nutrition PDF-style downloads, price history/"has Costa put prices up", comparison vs Starbucks/Caffè Nero prices.

## 6. What to copy structurally (not textually)
- "Menu with prices UK (Month Year)" title pattern; at-a-glance table high on page; price + kcal + serving size always together; FAQ phrased as real queries; reference-price labelling + non-affiliation disclaimer on every page; Menu/FAQ/Article schema; hub-and-spoke internal linking; named author + about/editorial page for E-E-A-T.

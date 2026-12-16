# Costa Coffee Menu Guide (UK) — Keyword Research

**Date:** 2026-12-16
**Audience / market:** UK
**Existing user pages (10):** homepage "Costa menu with prices in the UK", Costa drinks menu, Costa latte price, Costa matcha latte, Costa breakfast menu, Costa food menu, Costa calories, Costa Express menu, Costa Club, Costa coffee near me
**Competitor named in brief:** costa-menus.co.uk
**Official:** costa.co.uk (UK). Note: costacoffee.pk / costacoffeepk.com surfaced in search as a Pakistan operation — it is **not** a UK ranking competitor and should not be used as a UK price/menu source.

---

## 1. Method (claude-seo plugin, free sources only)

Read and followed where practical:

- `~/workspace/tools/claude-seo/skills/seo-cluster/SKILL.md` — Audit Mode: seed expansion → intent grouping → hub-and-spoke architecture → cannibalisation check → competitor gap matrix. Its zero-paid-tool rule is adopted verbatim in spirit: **search volume, difficulty score and current position = `null` / unmeasured; never invented.** Qualitative opportunity is inferred from observed SERP crowding only.
- `~/workspace/tools/claude-seo/skills/seo-plan/SKILL.md` — competitive analysis, architecture, phased roadmap (mapped here to P1/P2/P3).
- `~/workspace/tools/claude-seo/skills/seo-competitor-pages/SKILL.md` — used only for the "Costa vs Starbucks" cluster (comparison intent, fairness/accuracy rules).
- `scripts/keyword_discover.py` — run 2026-12-16 with seeds "costa menu, costa coffee price, costa christmas menu, costa club, costa vegan" + `--autocomplete`. Result: `autocomplete_status: "unavailable"`, zero keywords returned (no crawl summary supplied; autocomplete endpoint gave nothing in this environment). **So no autocomplete data is claimed in this report.** Expansion instead came from web-search result titles, related/PAA-style question patterns visible in snippets, and competitor/official page titles.

**Evidence base (all observed 2026-12-16, free web search):** 15 searches covering head terms, `site:costa-menus.co.uk`, `site:costa.co.uk`, drink prices, Christmas, calories/allergen/vegan/halal, Club/student/gift card, near me/opening hours/delivery, toasties/cakes/meal deals, price increases, iced/frappé/hot chocolate/chai, deals, gift card balance, jobs, sizes/caffeine, Costa vs Starbucks, cheapest drink/Babyccino. Plus a direct fetch of the costa-menus.co.uk homepage.

**Labelling rules used throughout:**

- "Observed" = seen in a search result title/snippet or fetched page on 2026-12-16. It is **not** a ranking claim and not proof a page does/doesn't exist if marked "not observed".
- Demand signal (High/Med/Low) is a **qualitative estimate by the author, 2026-12-16**, based on how many independent sites publish a dedicated page/section for the term and how current those pages are. It is not search volume.
- No search volumes, keyword difficulty numbers, or traffic estimates appear anywhere in this file, because none were measured.

---

## 2. What the SERP actually looks like (observed 2026-12-16)

1. **The head term is crowded with near-identical independent menu sites**, all updated Nov–Dec 2026: highstreetmenus.co.uk, themenuhub.co.uk, menutable.uk, costamenus.uk, fastfoodsmenu.com, cmenu.co.uk, costacoffemenu.co.uk, menushub.co.uk, menupricesuk.online, costamenupricesuk.vercel.app, grubmenus.co.uk, little-ox-coffee.com, costacoffeemenuuk.com — plus the named competitor costa-menus.co.uk. Almost all use the same formula: one big price+calorie table sourced from a named delivery listing (Just Eat / Deliveroo / Uber Eats branch) or a "reference price".
2. **Official costa.co.uk does not publish a national price list** — its menu shows items/nutrition without prices (stated consistently across independent guides and consistent with the user's own content). This is the structural reason the whole third-party niche exists, and the user's strongest angle: *label every price by channel (in store / delivery / Express machine)*. Almost no competitor does the three-channel split cleanly; most publish one delivery price and call it "the price".
3. **Competitor costa-menus.co.uk — pages observed:** homepage ("Costa Menu with Prices UK (December 2026)"), `/costa-coffee-menu/` (drinks, incl. frappé/iced/matcha/hot chocolate sections), `/costa-breakfast-menu/`, `/costa-seasonal-drinks/` (autumn/Maple Hazel), `/frappe-menu/`, `/costa-express-menu/`, and a locations guide (linked from homepage). Its homepage also carries sections on promotions, Costa Club, calories, and "vegetarian, vegan and halal considerations" — notably it runs a **meat-free/halal-conscious filtered catalogue** (pork and unverified-meat items omitted) while explicitly saying this is *not* halal certification. No dedicated Christmas, vegan, halal, deals, student-discount, gift-card or delivery page on costa-menus.co.uk was **observed** in these searches (not proof of absence).
4. **Official costa.co.uk — pages observed:** menu / "Our coffees", Costa Club + how-to guides (beans, swaps, birthday cake, reusable cup), store locator + individual store pages with hours, gift cards information + FAQ (which currently says the online gift-card service is **temporarily unavailable** — balance check/top-up down, check in store), FAQs. Careers sit on a separate domain (costacareers.co.uk).
5. **Seasonality is live right now:** Costa Christmas menu 2026 launched 22 Oct 2026 (Gingerbread Latte, Caramel Nutcracker, Golden Hazel Latte with Ferrero Rocher, Ultimate Yule Brownie, Gingerbread Iced Matcha, Terry's Chocolate Orange / Black Forest hot chocolates, Festive Feast Toastie, Pigs & Blankets Toastie, etc.), expected to run to early January. Multiple rivals already have dedicated, December-updated Christmas pages. The user's 10 pages mention Christmas inside the homepage content but have **no dedicated Christmas page** — the single biggest launch-window miss.
6. **Price-rise news is a real, dated story:** October 2026 rises reported by The Sun / Telegraph (matcha +20p to £4.95, flat white +15p to £4.35 in a Sevenoaks example, americano +10p, latte/cappuccino +5p; regular latte £4.40 vs £2.90 five years ago). Rivals mostly bury this in menu pages; nobody observed runs a clean dated price-history/tracker page.
7. **Deals are fragmented and contradictory across rivals** (breakfast deal quoted from £4.99, £6.29/£7.49 delivery bundles, and £7.74 in-store; lunch deal £6.49 in-store 11am–2pm vs £10/£11 delivery "Lunch Meal for 1"; afternoon deal £5.49/£7.49; Kids Meal Deal £3.99). That confusion is itself a keyword opportunity: one page that separates in-store deals from delivery bundles with times and eligibility.

---

## 3. Keyword map

Intent key: **Info** = informational, **Trans** = transactional/price-check before buying, **Nav** = navigational, **Local** = local intent, **Comm** = commercial comparison.
Page key: **Existing** = one of the user's 10 pages; **NEW** = recommended new page; **Section** = H2/FAQ block inside an existing/new page (do not spin up a thin page yet).
Priority: **P1** launch, **P2** soon after, **P3** later/optional.
Targeting columns: ● = dedicated page/section observed 2026-12-16; ◐ = covered inside a broader page/section; ○ = not observed; — = not applicable. Observed ≠ ranking.

### 3a. Head terms & core menu

| # | Keyword cluster (primary + variants) | Intent | Demand signal (est.) | Suggested page | Priority | costa-menus.co.uk | costa.co.uk official | Notes |
|---|---|---|---|---|---|---|---|---|
| 1 | costa menu with prices uk / costa coffee menu prices / costa menu uk 2026 / costa price list | Trans/Info | High | Existing: homepage | P1 (exists) | ● homepage | ◐ menu, no prices | Most crowded SERP in the niche; win on channel-labelled prices + checked-date, not more rows. |
| 2 | costa drinks menu / costa coffee menu / costa hot drinks menu | Trans/Info | High | Existing: drinks menu | P1 (exists) | ● /costa-coffee-menu/ | ● Our coffees / menu | Hub page; every drink cluster below links up to it. |
| 3 | costa food menu / costa lunch menu | Trans/Info | High | Existing: food menu | P1 (exists) | ◐ homepage catalogue | ◐ menu | Split toasties/cakes out later (clusters 13–14) once food page ranks. |
| 4 | costa breakfast menu / costa breakfast deal / what time does costa stop serving breakfast | Trans/Info | High | Existing: breakfast menu (+ deal section) | P1 (exists) | ● /costa-breakfast-menu/ | ◐ deal terms | "Until 11am" is the PAA-style answer every rival repeats; keep it prominent. Deal maths also belongs on new Deals page — cross-link, don't duplicate tables. |
| 5 | costa new menu / costa menu changes / what's new at costa | Info | Med (spikes at seasonal launches) | Section on homepage + seasonal hub (cluster 15) | P2 | ◐ seasonal page | ● menu | Freshness query; date-stamp it or don't target it. |

### 3b. Drink-specific price terms

Recommendation up front: **do not launch a page per drink.** Rivals answer these from big tables; the user's latte + matcha pages already prove the format. Give each drink below a named H2 + FAQ answer on the drinks page (exact-match heading "How much is a Costa cappuccino?" etc.), and only promote a drink to its own page if Search Console later shows sustained impressions. Exceptions: iced/frappé and hot chocolate/chai are category-sized (clusters 11–12).

| # | Keyword cluster | Intent | Demand signal (est.) | Suggested page | Priority | Competitor | Official | Notes |
|---|---|---|---|---|---|---|---|---|
| 6 | costa latte price / how much is a latte at costa | Trans | High | Existing: latte price | P1 (exists) | ◐ drinks table | ○ no price | Anchor drink for price-rise story (£4.40 vs £2.90 five years ago, reported Oct 2026). |
| 7 | costa matcha latte / iced matcha latte price / strawberry matcha costa | Trans/Info | High (rising; rivals have dedicated matcha pages) | Existing: matcha latte | P1 (exists) | ◐ matcha section | ◐ menu item | Matcha took the biggest Oct 2026 rise (+20p); gingerbread iced matcha is a Christmas hook — link both ways. |
| 8 | costa cappuccino price / flat white price / americano price / mocha price / espresso price / cortado price | Trans | High collectively, Med each | Section ×6 on drinks page (FAQ answers) | P1 sections; P3 standalone pages | ◐ drinks table | ○ no prices | Flat white has its own news hook (+15p Oct 2026). Espresso = "cheapest drink" answer. |
| 9 | costa spanish latte / signature latte / caramel latte / flavoured latte price | Trans | Med | Section on drinks page | P2 | ◐ drinks table | ◐ menu item | Spanish Latte cannot be made dairy-free — useful vegan-page cross-link. |
| 10 | costa tea menu / english breakfast tea price / green tea / infusions | Trans | Low–Med | Section on drinks page | P3 | ◐ drinks table | ◐ menu | Tea is the cheapest hot drink angle for the value page (cluster 31). |
| 11 | costa iced drinks menu / iced latte price / iced cappuccino / iced flat white / iced mocha / iced chai / refreshers / peach iced tea | Trans/Info | High in summer, Med now | NEW: Costa iced drinks menu (incl. frappé or split — see 12) | P1/P2 (launch before spring at latest) | ◐ iced section on drinks page | ◐ menu | User has no iced page; rivals cover iced inside drinks tables. Seasonal demand — build in winter, rank by summer. |
| 12 | costa frappe menu / coffee frappe price / salted caramel frappe / chocolate fudge frappe / strawberry drizzle frappe | Trans | Med–High | NEW: Costa frappé menu (or merged into 11) | P2 | ● /frappe-menu/ | ◐ menu | Competitor's clearest category page beyond the user's 10. Frappé Friday-type deals tie into Deals page. |
| 13 | costa hot chocolate price / white hot chocolate / chai latte price / iced chai latte | Trans | Med–High (winter peak) | NEW: Costa hot chocolate & chai (or strong section on drinks) | P2 (P1 if launching in winter) | ◐ other-hot-drinks section | ◐ menu | Terry's/Black Forest variants are Christmas-page material; core hot chocolate/chai is evergreen. "Can't be made dairy-free" caveat is a differentiator. |

### 3c. Food terms

| # | Keyword cluster | Intent | Demand signal (est.) | Suggested page | Priority | Competitor | Official | Notes |
|---|---|---|---|---|---|---|---|---|
| 14 | costa toastie menu / ham and cheese toastie price / four cheese toastie / philly cheesesteak toastie / panini menu | Trans | High | NEW: Costa toasties & lunch menu (split from food page) | P1/P2 | ◐ homepage catalogue | ◐ menu | Toasties are the lunch-deal core; rivals list them inside food tables, few dedicated pages observed — good split candidate. |
| 15 | costa cakes menu / muffin price / carrot cake / brownie / cookies / pastries / croissant price | Trans | Med–High | NEW: Costa cakes & bakes menu (split from food page) | P2 | ◐ homepage catalogue | ◐ menu | Birthday free-cake (Club) and afternoon deal cross-links. Vegan/GF cakes feed cluster 19. |
| 16 | costa sandwich menu / wraps / mac and cheese / soup / snacks crisps | Trans | Med | Section on food page | P3 | ◐ catalogue | ◐ menu | Keep inside food page; thin standalone risk. |
| 17 | costa kids menu / babyccino price / kids meal deal costa | Trans/Info | Med | Section on food + Deals pages | P2 section | ○ not observed | ◐ Babyccino on menu | Kids Meal Deal £3.99 (with adult purchase, per rivals) is deal-page material; Babyccino price reports conflict (£1–£3.70) — verify before publishing. |

### 3d. Seasonal

| # | Keyword cluster | Intent | Demand signal (est.) | Suggested page | Priority | Competitor | Official | Notes |
|---|---|---|---|---|---|---|---|---|
| 18 | costa christmas menu 2026 / costa festive menu / gingerbread latte price / caramel nutcracker latte / golden hazel latte / terry's chocolate orange hot chocolate / festive toastie | Trans/Info | High **right now** (Dec), drops in Jan | NEW: Costa Christmas menu (evergreen URL, year in title) | **P1 — urgent** | ○ no dedicated page observed (autumn page only) | ◐ menu range, no prices | Biggest immediate gap vs the wider SERP: highstreetmenus, menupricesuk, costacoffeemenu etc. all have Dec-updated Christmas pages. Include launch/end dates, new vs returning, vegan/GF/halal notes. Reuse URL every year. |
| 19 | costa seasonal drinks / autumn drinks / maple hazel / spring menu / summer menu / sweet ube | Info/Trans | Med, spiky | NEW: Costa seasonal drinks hub (parent of Christmas page) | P2 | ● /costa-seasonal-drinks/ (autumn) | ◐ menu | Competitor already has this hub; match it, then beat it by actually covering Christmas + spring/summer rotations. |

### 3e. Nutrition, allergens, dietary

| # | Keyword cluster | Intent | Demand signal (est.) | Suggested page | Priority | Competitor | Official | Notes |
|---|---|---|---|---|---|---|---|---|
| 20 | costa calories / how many calories in a costa latte / lowest calorie costa drink | Info | High | Existing: calories | P1 (exists) | ◐ per-item kcal | ● nutrition info | Add ranked lowest/highest tables (costamenus.uk does "every item ranked" — match format, own data). |
| 21 | costa allergen menu / costa nutrition guide / gluten free costa / coeliac costa / oat milk gluten | Info | Med–High | NEW: Costa allergens & gluten-free guide (split from calories) | P1/P2 | ◐ homepage allergen notes | ● nutrition/allergen docs (PDF-style) | Official data exists but is hard to read; plain-English version + cross-contact warning + "oat milk contains gluten" is a genuine service gap. Health-adjacent: date it, cite official guide, no medical claims. |
| 22 | costa vegan menu / vegan options at costa / vegan toastie / is costa hot chocolate vegan / dairy free costa | Info/Trans | High | NEW: Costa vegan menu | **P1** | ◐ homepage section + filtered catalogue | ◐ vegan filter on menu | Dedicated vegan guides exist (isitvegan, yourvegancustomer) but menu sites mostly do a paragraph. Honest angle: only ONE vegan savoury item (Vegan Ham & Cheeze Toastie) + vegan cakes + milk swaps + drinks that can't be made dairy-free. |
| 23 | is costa halal / costa halal menu / halal options costa uk | Info | Med–High | NEW: Is Costa halal? (short, definitive page; can sit under vegan/dietary hub) | **P1** | ◐ homepage halal-conscious filter + FAQ (explicitly not certification) | ○ no blanket certification observed | Clear-answer gap: no UK-wide halal certification, pork items on menu, don't assume chicken items are halal. Competitor's filtered catalogue is confusing on exactly this point — a straight answer wins trust (and likely the featured snippet). |
| 24 | costa vegetarian options / high protein costa / costa protein iced latte | Info | Med | Section on vegan/food pages | P3 | ◐ catalogue | ◐ menu labels | Protein angle appears in rival nutrition sections; section-level for now. |
| 25 | costa caffeine content / how much caffeine in a costa latte / flat white caffeine / decaf costa | Info | Med | Section on calories page → NEW page if it pulls | P2 section | ○ not observed | ○ not observed in menu snippets | Third-party caffeine figures conflict wildly; official figures hard to find. Publish only sourced numbers with shot counts, or explain why figures vary. |
| 26 | costa cup sizes / primo medio massimo ml / costa small medium large sizes / how many shots in a costa latte | Info | Med | Section on drinks/latte pages → possible NEW sizes guide | P2 section | ○ not observed | ○ not observed | Size naming confusion is real (Primo/Medio/Massimo vs small/medium/large; ml figures conflict across sites). Ties into price-per-size value maths. Verify ml from official nutrition servings before publishing. |

### 3f. Loyalty, discounts, value

| # | Keyword cluster | Intent | Demand signal (est.) | Suggested page | Priority | Competitor | Official | Notes |
|---|---|---|---|---|---|---|---|---|
| 27 | costa club / costa beans / how many beans for a free drink / costa swaps / birthday free cake / reusable cup extra bean / treat drops | Info/Trans | High | Existing: Costa Club | P1 (exists) | ◐ homepage section | ● Club + how-to guides | Cover expiry rules (reward 3 months; beans expire after 12 months inactivity — per Club terms reporting) and Express earn-but-can't-redeem. |
| 28 | costa deals / costa offers / costa lunch deal / afternoon deal / breakfast deal times / meal deal costa / frappe friday | Trans | High | NEW: Costa deals & meal deals | **P1** | ◐ homepage promotions section | ◐ deal terms | Separate in-store deals (times, eligibility) from delivery bundles (£10/£11 Lunch Meal for 1) — rivals conflate them. Include "is the deal actually cheaper?" maths. Needs a maintenance cadence; date every deal. |
| 29 | costa student discount / does costa do student discount / nhs discount costa / blue light card costa / costa discount code / voucher codes | Trans/Info | High | NEW: Costa student & NHS discount (honest-answer page) | P1/P2 | ○ not observed | ○ no standing discount observed | Observed consensus: **no standing student % discount and no till discount codes**; Student Beans/TOTUM list Club-type offers; Blue Light/NHS via gift-card-type offers. Voucher sites rank here with stale claims (one still says 8 beans / 10% student) — an accurate, dated page is a clean gap. Do not publish fake codes. |
| 30 | costa gift card / check costa gift card balance / buy costa egift card / gift card expiry / where can i use costa gift card | Trans/Nav | Med–High (Dec peak) | NEW: Costa gift card guide | P2 (P1 in Dec) | ○ not observed | ● gift cards info + FAQ (service currently unavailable) | Live hook: official online balance-check/top-up reported temporarily unavailable; in-store check is the workaround. £5–£75, expiry after 12 months unused, England/Scotland/Wales participating stores (per official FAQ reporting). Never embed a balance-check form; link to official only. |
| 31 | cheapest drink at costa / cheapest food at costa / best value costa / how to save money at costa | Info/Trans | Med | NEW: Cheapest Costa drinks & food / save-money guide | P2 | ○ not observed as dedicated page | — | menupricesuk has a "cheapest food" page; menu-site rivals mostly don't. Natural home for Express-vs-shop, Primo-vs-Medio, reusable-cup and deal maths. Strong internal-link hub. |
| 32 | costa app / costa club app download / order ahead costa / click and collect | Nav/Info | Med | Section on Club page (not standalone) | P3 section | ○ | ● app/Club pages | Navigational intent belongs to official app stores; a guide section suffices. Avoid impersonating the app. |

### 3g. Channels: Express, delivery, locations

| # | Keyword cluster | Intent | Demand signal (est.) | Suggested page | Priority | Competitor | Official | Notes |
|---|---|---|---|---|---|---|---|---|
| 33 | costa express menu / costa express prices / costa machine near me / costa express latte price | Trans/Local | High | Existing: Costa Express menu | P1 (exists) | ● /costa-express-menu/ | ◐ machine info | Competitor's Express page lists shop-like reference prices; user's angle (machine drinks £2.20–£2.95 regular, host-set pricing) is the differentiator — make the shop-vs-machine comparison explicit. Beans: earn at Express, redeem in store. |
| 34 | costa delivery / costa just eat / costa uber eats / costa deliveroo / costa delivery prices / why is costa more expensive on delivery apps | Trans | High | NEW: Costa delivery guide (apps, markup, fees, limited menu) | **P1** | ◐ homepage delivery notes | ◐ participating stores | Nobody observed owns the "same drink, three prices" comparison (counter vs each app vs Express). This is the user's homepage thesis turned into a page. Per-app sections; prices dated + branch-named. |
| 35 | costa coffee near me / costa opening hours / what time does costa open/close / costa drive thru / costa near me open now | Local/Nav | High | Existing: near me | P1 (exists) | ◐ locations guide + link to official locator | ● store locator + store pages | Do NOT build thousands of thin town pages. One strong guide: typical hours by format (high street vs drive-thru vs station/services), holiday hours, how to check your store, link to official locator. Competitor does exactly this — match and out-detail. |
| 36 | costa opening hours christmas / is costa open christmas day / boxing day / new year's day | Local/Info | Med (Dec spike) | Section on near-me page, updated each Dec | P2 section | ○ not observed | ◐ store pages | Seasonal local spike; cheap to add, must be refreshed annually or removed. |

### 3h. News, comparison, off-topic

| # | Keyword cluster | Intent | Demand signal (est.) | Suggested page | Priority | Competitor | Official | Notes |
|---|---|---|---|---|---|---|---|---|
| 37 | costa price increase / costa prices going up / why is costa so expensive / costa latte price history | Info (news) | Med, spiky at each rise | NEW: Costa price rises tracker (dated log) | P2 (P1 at next rise) | ○ not observed | ○ | Oct 2026 rise is documented (Sun/Telegraph); a maintained tracker with before/after per drink + "what to order instead" has no observed menu-site owner. News sites rank today; a tracker page can accumulate authority between spikes. |
| 38 | costa vs starbucks / is costa cheaper than starbucks / costa vs caffe nero / costa vs greggs price | Comm | Med | NEW: Costa vs Starbucks prices (later vs Nero/Greggs) | P2/P3 | ○ not observed on costa-menus.co.uk | — | Comparison pages observed on starbucks-menus.co.uk and menupricesuk (basket method, dated, branch-named). Follow seo-competitor-pages fairness rules: same size stated, dated prices, balanced verdict. |
| 39 | costa jobs / costa careers / barista jobs costa / costa pay per hour | Nav/Trans (jobs) | High volume, **off-topic** | Do not build (at most a one-line signpost to costacareers.co.uk in footer/FAQ) | — skip | ○ | ● costacareers.co.uk + job boards | Job intent will not convert to menu-guide readers and risks topical dilution. Observed pay £13.12–£14.12/hr in current listings — not our content to maintain. |
| 40 | costa secret menu / costa hacks / costa syrups menu / extra shot price / milk alternative charge | Info/Trans | Low–Med | Section on drinks/deals pages | P3 section | ○ not observed | ◐ customisation in app/menu | Add-on pricing (syrup/extra shot/alt-milk) is genuinely hard to find officially — a small verified table inside drinks page is enough. No invented "secret menu" items. |

---

## 4. Question / PAA-style queries to answer (FAQ blocks)

Source type: **inferred_question / snippet-observed** — these mirror question phrasing seen in rival FAQ sections and headlines on 2026-12-16; live Google PAA boxes were not directly visible in this search tool, so none are claimed as live PAA.

- How much is a latte / cappuccino / flat white / matcha at Costa? → latte page, drinks page (cluster 6–8)
- Why do Costa prices vary by store? / Why is Costa more expensive on Just Eat/Uber Eats? → homepage + delivery page (34)
- What time does Costa stop serving breakfast? (11am) → breakfast page (4)
- When does the Costa Christmas menu start/end? → Christmas page (18)
- How many Costa beans for a free drink? Do beans expire? Can I redeem at Costa Express? → Club page (27)
- Does Costa do a student discount? NHS/Blue Light discount? → discount page (29) — answer: no standing % discount observed
- Is Costa halal? → halal page (23) — answer: no blanket UK certification observed
- Does Costa have vegan food? Which drinks can't be made dairy-free? → vegan page (22)
- Is Costa oat milk gluten-free? → allergen page (21) — reported: no, contains gluten; verify against current official guide
- How do I check my Costa gift card balance? → gift card page (30) — note current official service outage reporting
- What is the cheapest drink/food at Costa? → value page (31)
- Is Costa cheaper than Starbucks? → comparison page (38)
- What are Primo/Medio/Massimo in ml? How many shots? → sizes section (26)
- How much caffeine is in a Costa latte/flat white? → caffeine section (25)

---

## 5. GAP keywords — poorly covered by both competitor and official (observed 2026-12-16)

Ranked by opportunity (author's judgement, not measured volume):

1. **Three-channel price comparison** — "costa delivery prices vs in store", "why is costa more expensive on just eat", "costa express vs costa shop price". Official publishes no prices; competitor publishes single reference prices. The user's channel-labelled model is unclaimed territory and should be the site's signature. → Delivery page (34) + Express page upgrade (33).
2. **Costa Christmas menu with prices** — competitor has autumn/seasonal but no dedicated Christmas page observed; official shows range without prices. Wider SERP rivals *do* cover it, so this is a gap vs the named competitor, not vs the whole market — still P1 because demand is live now. → Cluster 18.
3. **Costa deals, separated by channel with times/eligibility + worth-it maths** — competitor: homepage paragraph; official: terms fragments; rivals contradict each other (£4.99/£6.29/£7.49/£7.74 breakfast figures all circulating). → Cluster 28.
4. **"Is Costa halal?" straight answer** — competitor's meat-free filter + disclaimer actively confuses; official silent on blanket certification. → Cluster 23.
5. **Costa vegan menu as a real page** (one savoury item honesty, can't-make-dairy-free list, milk-swap charges) — competitor/official: filter + paragraph. → Cluster 22.
6. **Student/NHS discount honest answer** — voucher sites with stale/wrong claims (8-bean threshold, 10% student) are the observed competition; accuracy + date wins. → Cluster 29.
7. **Price-rise tracker / price history** — news sites own each spike, nobody maintains the log. → Cluster 37.
8. **Allergen & gluten-free plain-English guide** — official data is document-style; competitor summarises briefly. Includes oat-milk-gluten and cross-contact. → Cluster 21.
9. **Gift card balance/expiry/where-accepted, incl. current official outage workaround** — competitor: not observed; official FAQ exists but is the thing that's broken. → Cluster 30.
10. **Cheapest Costa / best-value ordering guide** — only one rival page observed (menupricesuk cheapest food). → Cluster 31.
11. **Cup sizes + shots + caffeine explained** — conflicting third-party figures, no official/competitor page observed. Only publish with verified sourcing. → Clusters 25–26.
12. **Costa vs Starbucks basket comparison** — exists on other domains, not on the named competitor; fits the price-guide brand. → Cluster 38.

---

## 6. Recommended extra pages beyond the user's 10

### P1 — launch (in build order)

| Order | New page (working title) | Primary keyword | Why now |
|---|---|---|---|
| 1 | Costa Christmas Menu 2026: Drinks, Food & Prices | costa christmas menu | Live seasonal demand; competitor gap; evergreen URL reused yearly. If launch slips past early Jan, publish anyway as "what was on / when it returns" and it becomes next Oct's head start. |
| 2 | Costa Deals & Meal Deals: Breakfast, Lunch & Afternoon (Times & Prices) | costa deals / costa lunch deal | High intent, contradictory rival data, ties breakfast/food/Club together. |
| 3 | Costa Vegan Menu: Every Vegan Item, Drink Swaps & Prices | costa vegan menu | Dedicated-page gap; evergreen; strong FAQ potential. |
| 4 | Is Costa Halal? What UK Muslims Need to Know | is costa halal | Short page, clear-answer gap, high trust value. Can launch as part of a dietary hub with #3. |
| 5 | Costa Delivery: Just Eat, Uber Eats & Deliveroo Prices vs In Store | costa delivery | Owns the channel-price thesis; supports homepage differentiation. |

### P2 — soon after launch

| New page | Primary keyword | Notes |
|---|---|---|
| Costa Iced Drinks & Frappé Menu | costa iced drinks menu / costa frappe menu | One page or two (competitor splits frappé). Must be live well before spring/summer. |
| Costa Toasties & Lunch Menu | costa toastie menu | Split from food page; lunch-deal cross-links. |
| Costa Cakes & Bakes Menu | costa cakes menu | Split from food page; birthday-cake/afternoon-deal cross-links. |
| Costa Hot Chocolate & Chai Menu | costa hot chocolate price | Winter-weighted; or keep as drinks-page section until impressions prove it. |
| Costa Allergens & Gluten-Free Guide | costa allergen menu | Split from calories; cite official guide edition + date. |
| Costa Student & NHS Discount: The Honest Answer | costa student discount | Accuracy play vs voucher sites. |
| Costa Gift Card: Balance, Expiry & Where It Works | costa gift card balance | December-weighted; link official checker only. |
| Cheapest Costa Drinks & Food (Best Value Guide) | cheapest drink at costa | Value hub; internal-link magnet. |
| Costa Price Rises: Dated Tracker | costa price increase | Publish with Oct 2026 rise as first entry; update at each rise. |
| Costa Seasonal Drinks Hub | costa seasonal drinks | Parent for Christmas/autumn/spring/summer; matches competitor hub. |

### P3 — later / only if data supports

- Costa vs Starbucks (then vs Caffè Nero / Greggs) price comparison
- Individual drink pages (cappuccino, flat white, americano, mocha) — only on Search Console evidence
- Costa sizes & caffeine guide (standalone; sections first)
- Costa tea menu, sandwich/snacks split, kids menu page (sections first)

### Do not build

- **Costa jobs/careers pages** — off-topic, official careers site + job boards own it, dilutes topical focus.
- **Thin town/location pages** ("Costa in [town]") — official locator owns local intent; one strong near-me/opening-hours guide instead.
- **Discount-code pages with invented codes** — no till code system observed; fake codes destroy the trust angle.
- **A page per drink at launch** — cannibalisation + thin content; sections + FAQ answers first.

---

## 7. Architecture & internal linking (hub-and-spoke, per seo-cluster)

- **Pillar:** homepage (costa menu with prices uk). Every page links back to it with a price-guide anchor; homepage links out to each cluster hub.
- **Hubs:** drinks menu (latte, matcha, iced/frappé, hot chocolate/chai, sizes/caffeine sections), food menu (breakfast, toasties, cakes, vegan), value hub (deals, Club, student/NHS, gift card, cheapest, delivery, Express), dietary hub (calories, allergens, vegan, halal), seasonal hub (Christmas + rotations), local (near me/opening hours).
- **Cannibalisation guards:** homepage owns "menu with prices"; drinks page owns category terms, drink sections own "how much is a [drink]"; breakfast page owns breakfast items, deals page owns deal times/prices (link, don't duplicate tables); calories owns kcal, allergens owns allergen/GF; Club owns beans, discount page owns student/NHS, gift-card page owns balance/expiry.
- Every spoke: ≥3 incoming internal links, anchor = target keyword or close variant, in-body placement.
- Every price table: channel label (in store / delivery app + branch / Express), checked date, "prices vary by store" note, non-affiliation disclaimer. This is both the SEO differentiator and the accuracy shield.

## 8. Maintenance calendar (keyword-driven)

- **Oct:** Christmas page refresh at launch announcement; autumn page archived into seasonal hub.
- **Jan:** Christmas page → "ended / what replaced it"; spring range watch.
- **Each price rise:** tracker entry + homepage/drink price re-check + date bumps (only when actually re-checked).
- **Monthly:** deals page re-check (times/prices/eligibility), Club terms check.
- **Dec:** gift-card + Christmas opening-hours sections refresh.

## 9. Sources observed (2026-12-16, free search)

Competitor: costa-menus.co.uk homepage (fetched), /costa-coffee-menu/, /costa-breakfast-menu/, /costa-seasonal-drinks/, /frappe-menu/, /costa-express-menu/ (search-result titles/snippets).
Official: costa.co.uk Our coffees, Costa Club how-to guides, store pages/locator, gift cards information + FAQs; costacareers.co.uk listings.
Wider SERP (for crowding/gap judgement): highstreetmenus.co.uk, themenuhub.co.uk, menutable.uk, costamenus.uk, fastfoodsmenu.com, cmenu.co.uk, costacoffemenu.co.uk, menushub.co.uk, menupricesuk.online, costamenupricesuk.vercel.app, grubmenus.co.uk, little-ox-coffee.com, costacoffeemenuuk.com, isitvegan.co.uk, yourvegancustomer.com, vouchercodes.co.uk, menushub Costa Club beans page, starbucks-menus.co.uk comparison, ukmenuguide.co.uk, The Sun / Scottish Sun and Telegraph reporting via search snippets (Oct 2026 price rises; Christmas launch 22 Oct 2026).

*All competitor/official targeting statements are observations from search results on 2026-12-16, not ranking data. No search volumes or difficulty scores were measured or are claimed. Demand signals are the author's qualitative estimates from SERP crowding, dated 2026-12-16.*

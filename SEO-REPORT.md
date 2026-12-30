# SEO report: hotncool.ae

30 December 2026. **Everything in this report is live on https://hotncool.ae.** Results come from the production build on a local server that behaves like GitHub Pages, unless stated otherwise.

This work helps Google read the site and match it to more searches. It does not show how the site ranks. Search Console will show that in the weeks after launch.

## Do these first

1. **Review the new wording.** The answers on `/faq/`, the category introductions, the tips under "Before you order" and the "Getting here" text on branch pages are new. They use only the menu, the approved branch details and map distances, plus general descriptions of karak, zafran and falooda. Please have someone from the restaurant read them.
2. **Submit the sitemap again** in Google Search Console and request indexing (section 9).
3. **Point each Google Business Profile at its own page** (section 10).

## 1. Already in place and kept

- HTTPS everywhere: `http://hotncool.ae/` moves permanently (301) to `https://hotncool.ae/`. Checked on the live site on 30 December
- A complete HTML file for every page, so nothing depends on JavaScript to be read
- Canonical addresses, unique titles and descriptions, share tags, one H1 per page
- Organization, WebSite, Restaurant and breadcrumb data
- Branch pages with street maps and nearby places. All addresses, Place IDs, coordinates, phone numbers and hours are unchanged
- AVIF and WebP photos in several sizes, lazy loading, fixed dimensions, a trimmed font
- `robots.txt`, automatic sitemap, 404 page, `www` redirect, Search Console DNS record
- Google Analytics, built but switched off, with a consent question
- Every existing address, and menu links such as `/menu/#burgers`

## 2. Found and fixed

| Issue | Result |
| --- | --- |
| Menu categories had no pages of their own to appear in search | 11 category pages |
| The home page H1 was only the tagline | H1 is now "Hot N Cool Restaurant & Cafeteria UAE". The tagline looks the same as before |
| Order buttons outside branch pages always rang the main line, which is the Sharjah branch and is closed from 2 AM to 10 AM | They now ask which branch to call, showing hours and numbers. The main line is still offered |
| Searching the menu for "biryani" found nothing | It now finds biriyani, and other common spellings |
| Opening hours were missing from the Locations, Home and Contact pages | Shown for every branch |
| Branch pages shared the same order text | Each has its own directions and ordering advice, and lists other branches by distance |
| Many phones (412 px wide) downloaded a main photo one size too large | Fixed on the home page and category pages. The home photo went from 41 KB to 22 KB on those phones |
| The footer year would have caused a script error for visitors after New Year | Fixed |
| Offers could not show a price, branch or dates | They can now, and disappear after their last day |
| The gallery did not say its photos are not of the branches | It now does |

## 3. Files changed

- **Content:** `src/data/categories.ts` (new), `branches.ts`, `menu.ts` (search spellings only; no dish or price changed), `offers.ts`, `gallery.ts`
- **Pages:** `src/pages/CategoryPage.tsx` (new), `MenuPage`, `BranchPage`, `Locations`, `Offers`, `Gallery`, `src/config/pages.ts`
- **Ordering:** `src/components/OrderDialog.tsx` and `OrderBranches.tsx` (new), `OrderButton.tsx`, `src/lib/ordering.ts`
- **Shared parts:** `Dish.tsx`, `Breadcrumb.tsx`, `src/lib/hours.ts`, `src/lib/today.ts` (new), `Photo`, `BranchHours`, `BranchDirectory`, `Hero`, `Campaigns`, `ExploreMenu`, `VisitUs`, `Footer`, `Layout`
- **Search data, analytics and checks:** `src/entry-server.tsx`, `src/lib/analytics.ts`, `scripts/check.mjs`, `vite.config.ts`

## 4. Pages and titles

The 11 pages under `/menu/` are new. With `/faq/` (section 11), the sitemap lists 25.

| Page | Title |
| --- | --- |
| `/` | Hot N Cool UAE \| Restaurants in Dubai, Sharjah & Ajman |
| `/menu/` | Hot N Cool Menu & Prices \| Burgers, Shawarma, Biriyani, Juices |
| `/about/` | About Hot N Cool \| Grill, Burgers & Fresh Juices in the UAE |
| `/offers/` | Offers & Specials \| Hot N Cool UAE |
| `/locations/` | Hot N Cool Locations \| Dubai, Sharjah & Ajman |
| `/gallery/` | Food Gallery \| Hot N Cool UAE |
| `/contact/` | Contact Hot N Cool \| Phone Numbers & Ordering |
| `/faq/` | Common Questions: Hours, Prices & Orders \| Hot N Cool UAE |
| `/privacy-policy/` | Privacy Policy \| Hot N Cool UAE |
| `/locations/gold-souk-extension/` | Hot N Cool Gold Souk Extension \| Cafeteria in Deira, Dubai |
| `/locations/baniyas/` | Hot N Cool Baniyas \| 24-Hour Restaurant in Deira, Dubai |
| `/locations/muweilah/` | Hot N Cool Muweilah \| Cafeteria in Muwaileh, Sharjah |
| `/locations/al-taawun/` | Hot N Cool Al Taawun \| 24-Hour Restaurant in Sharjah |
| `/locations/al-jurf/` | Hot N Cool Al Jurf \| 24-Hour Restaurant in Ajman |
| `/menu/burgers/` | Zinger, Chicken & Angus Burgers \| Hot N Cool UAE |
| `/menu/sandwiches/` | Club Sandwiches & Chicken Wraps \| Hot N Cool UAE |
| `/menu/charcoal-grill/` | Charcoal Grilled Chicken & Mixed Grill \| Hot N Cool UAE |
| `/menu/shawarma/` | Shawarma & Filled Paratha \| Hot N Cool UAE |
| `/menu/broasted-chicken/` | Broasted Chicken Meals \| Hot N Cool UAE |
| `/menu/pizza/` | Pizza Menu & Prices \| Hot N Cool UAE |
| `/menu/biriyani/` | Chicken & Mutton Biriyani (Biryani) \| Hot N Cool UAE |
| `/menu/tea-coffee/` | Karak Tea, Zafran Tea & Coffee \| Hot N Cool UAE |
| `/menu/fresh-juices/` | Fresh Fruit Juices \| Hot N Cool UAE |
| `/menu/milkshakes/` | Milkshakes: Oreo, Lotus & Chocolate \| Hot N Cool UAE |
| `/menu/desserts/` | Falooda, Crepes & Desserts \| Hot N Cool UAE |

Each category page has an introduction, dishes and prices, photos, tips, every branch with its number, related categories and breadcrumbs. Dishes and prices come from `src/data/menu.ts` only.

## 5. Structured data

- **Menu page:** Menu, with 11 sections and 66 dishes with prices in AED
- **Category pages:** MenuSection and BreadcrumbList
- **Branch pages and Locations:** Restaurant, with the same ID in both places
- Nothing about ratings, reviews or price ranges
- The Schema Markup Validator found 0 errors and 0 warnings on five pages: Home, Menu, Burgers, Locations and Muweilah
- **Not done:** Google's Rich Results Test, which can be run now that the pages are live. Of this data, Google shows breadcrumbs and restaurant details in results. Menu data helps it understand the page but has no special display.

## 6. Performance

Lighthouse on a simulated mid-range phone with slow 4G. Typical of two or three runs each.

| Page | Score before | Score after | LCP before | LCP after |
| --- | --- | --- | --- | --- |
| Home | 97 | 97 | 2.6 s | **2.6 s** |
| Menu | 99 | 99 | 2.1 s | 2.2 s |
| Muweilah branch | 100 | 99 | 1.9 s | 2.1 s |
| Locations | not measured | 99 to 100 | not measured | 2.0 s |
| Burgers | new | 99 | new | 2.1 s |
| Biriyani | new | 98 to 99 | new | 2.3 s |

- Accessibility, best practices and SEO scored 100 on every page. Layout shift was 0.
- **Home misses the 2.5 s LCP target by about 0.1 s in this simulation.** The cause is the JavaScript. Two ways of loading it later were tried, gave no reliable gain, and were removed.
- The script grew from 98 KB to 103 KB compressed, for the new pages and the branch chooser.
- INP can only be measured with real visitors.

Also tested in Chrome: 24 pages at four screen widths, with no errors, broken images or sideways scrolling, and no automated accessibility faults at the two widths checked. The branch chooser, old menu links, menu search, the 404 page and reading without JavaScript all work. Safari and Firefox were not tested this time.

## 7. Needed from the business

| What | Why |
| --- | --- |
| **Real photos** of the food and restaurants | Every photo is a licensed stand-in, including those on the new pages |
| Whether every branch serves the whole menu | Pages tell customers to ask what is ready |
| Whether the shawarma is chicken | The menu does not say, so the page does not claim it |
| WhatsApp numbers for the other four branches | Only Al Jurf is confirmed |
| Real offers, with price, branch and dates | Only the general combo message is live |
| Google Analytics measurement ID | Goes in `analyticsId` in `src/config/site.ts`. The consent question and Privacy Policy text then appear by themselves |
| Social profiles, email, ordering link | Left out until supplied |
| **Arabic translation** | No Arabic pages were published, because no approved translation exists. They need checked text, Arabic dish names from the printed menu and an Arabic typeface. Language tags (`hreflang`) come with them |

## 8. Deploying future changes

1. Run `npm run build && npm run preview` and review the site at http://localhost:4173.
2. Commit, then push to `main`. GitHub Actions builds, checks and publishes it. A failed check stops the deployment.
3. Open the changed page on https://hotncool.ae to confirm that it is live.

## 9. Google Search Console

1. The domain already has a Google verification record in its DNS. Leave it there.
2. Under **Sitemaps**, submit `https://hotncool.ae/sitemap.xml` again.
3. Use **URL inspection → Request indexing** for Home, Menu, `/faq/`, `/about/`, the five branch pages and the main category pages. There is a daily limit, so spread them over a few days.
4. Test a branch page and a category page at https://search.google.com/test/rich-results.
5. After two to four weeks, check **Pages** for indexing problems and **Performance** for the searches that bring visitors.

## 10. Google Business Profile

For local searches this matters more than anything on the website. Set the menu link on every listing to `https://hotncool.ae/menu/`.

| Listing | Website |
| --- | --- |
| HOT N COOL RESTAURANT - GOLD SOUK EXTENSION | https://hotncool.ae/locations/gold-souk-extension/ |
| HOT N COOL Baniyas Br | https://hotncool.ae/locations/baniyas/ |
| Hot N Cool Restaurant Muweilah | https://hotncool.ae/locations/muweilah/ |
| Hot N Cool Al Taawun | https://hotncool.ae/locations/al-taawun/ |
| HOT N COOL - Jurf, Ajman | https://hotncool.ae/locations/al-jurf/ |

The listings were not checked again for this report. From the earlier review:

1. Make the name, address and phone match the website exactly. Listing names currently vary: "HOT N COOL Baniyas Br", "HOT N COOL - Jurf, Ajman", "Hot N Cool Al Taawun".
2. Add the Gold Souk landline, or remove it from the website if it is not in use.
3. **The corporate office is listed as a restaurant.** Change its category to Corporate office so customers do not go there to eat.
4. Check whether these listings belong to the company, and claim or report them: "Hot N Cool Corner Restaurant" (1st St), "Hot N Cool Restaurant" (Khalid Bin Al Waleed Road), "Hot n Cool Near Baniyas Metro station and Hayat place hotel" (Baniyas Road).
5. Oud Metha and Al Ras are closed. If either still has a listing, mark it **Permanently closed**. "Hot N Cool Corner Restaurant" may be the Oud Metha one, and Google shows it as open 24 hours.
6. Keep opening hours the same as on the website: Muweilah 10 AM to 2 AM, the other four open 24 hours. Add real photos and reply to reviews.

## 11. Answers for search and AI assistants (AEO)

This makes facts easy to quote. It does not guarantee that Google, ChatGPT or others will quote them.

- **New page, `/faq/`:** "Common Questions: Hours, Prices & Orders | Hot N Cool UAE". It is linked from the footer, Contact and every branch page.
- **Branch pages:** three questions each, on opening hours, a nearby landmark and how to order.
- **About and Home:** both now say how many branches there are, where they are and when they open.
- **Confirmed by the business on 30 December 2026 and now stated:** the food is halal, it has been open since 1991, and every branch does dine-in, takeaway and delivery.
- Hours, phone numbers, distances and prices in the answers come from `branches.ts` and `menu.ts`, so they change with them. The wording is in `src/data/faq.ts`.
- **Left out on purpose:** `llms.txt`, which Google says its search does not need, and FAQ structured data, which is unlikely to bring a special display.

Needed from the business before these can be answered:

| Question | Why it is missing |
| --- | --- |
| Which delivery apps, with links | Not supplied |
| Parking and family seating | Not confirmed |
| Social profiles | They would also link the company to its official accounts in the structured data |

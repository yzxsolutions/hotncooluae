# SEO report: hotncool.ae

21 December 2026. Results are from the production build tested on a local server that behaves like GitHub Pages, unless stated otherwise.

This work makes the site ready to be crawled and indexed. It does not show that Google has indexed the site or ranks it for anything; Search Console will show that after launch.

The site moved to hotncool.ae in December 2026. The live-site results below were measured on the previous domain.

- Sitemap: https://hotncool.ae/sitemap.xml
- Robots: https://hotncool.ae/robots.txt

## Needs a decision or information from the business

| What | Why it matters | Where it goes |
| --- | --- | --- |
| **Photos of the restaurants and food** | Every food photo is a licensed stand-in. Branch pages have street maps, not photos | README, "Replacing photos" |
| **Gold Souk landline**, +971 4 223 3394 | Approved by management, but Google lists only +971 56 393 3394. The two should match | Google Business Profile |
| **Al Taawun phone**: +971 54 588 8322 (approved, and on Google) and +971 6 555 6663 (printed menu) | Both are shown. Call Now uses the first | `phones` in `src/data/branches.ts` |
| Social profiles, email, WhatsApp for the other branches, ordering link | Not supplied, so left out | `src/config/site.ts` |
| Google Analytics measurement ID | Analytics is built but switched off | `analyticsId` in `src/config/site.ts` |

## What the audit found

| Issue | Result |
| --- | --- |
| Branches had no pages, only `/locations/#…` links, which Google does not index separately | Five branch pages added |
| "Call to Order" would ring the Sharjah branch from any page | On a branch's page it now rings that branch. Elsewhere it still rings 06 522 2866 |
| Sitemap dates were the build date, not the date a page changed | Dates removed. Google ignores dates it finds unreliable |
| Structured data listed dishes (Burgers, Shawarma) as cuisines, and described every branch on pages that did not need it | Corrected; each page describes only what it shows |
| No WebSite or breadcrumb data | Added |
| X/Twitter titles, descriptions and images were left to fall back | Written out on every page |
| Some titles did not lead with the name people search for | Titles rewritten |
| The font included weights and widths the site never uses | 90 KB reduced to 52 KB |
| Menu photos downloaded one size too large on phones | Fixed |

Already correct, and left alone: a real HTML file for every page, canonical addresses, language attributes, one H1 per page, alt text, image dimensions, AVIF and WebP images, lazy loading, favicon, `robots.txt`, `CNAME`, no `noindex` except on the 404 page. On the live site: unknown addresses return a real 404, `/menu` redirects to `/menu/`, and `http`, `www` and the old `yzxsolutions.github.io/hotncooluae/` address all redirect to https://hotncool.ae.

## What was added

- **Branch pages** at `/locations/<branch>/`: address, phone numbers, directions, a paragraph written for that branch, a street map, nearby places with distances, menu links, other branches and breadcrumbs. Landmarks and streets come from OpenStreetMap. There are no pages for areas without a branch. Oud Metha and Al Ras are closed, confirmed by the business in December 2026, so they are left out.
- **Opening hours support**: once `hours` is filled in, the page and the structured data both show them.
- **Google Analytics 4, switched off.** With a measurement ID it asks for consent first and loads nothing from Google until the visitor accepts. Events: `call_now`, `whatsapp_click`, `order_now`, `get_directions`, `view_menu`, `view_branch`. They carry a page address and branch name, never customer details. The Privacy Policy changes to match.
- **`npm run check`**: checks titles, descriptions, canonicals, headings, alt text, internal links, structured data syntax, sitemap and robots. It runs before every deployment and stops it if something is wrong.

## Page titles and descriptions

| Page | Title | Description |
| --- | --- | --- |
| `/` | Hot N Cool UAE \| Restaurant in Dubai, Sharjah & Ajman | Hot N Cool serves Kerala-style biriyani, shawarma, burgers, grilled chicken and fresh juices in Dubai, Sharjah and Ajman. See the menu and find your nearest branch. |
| `/menu/` | Hot N Cool Menu \| Biriyani, Shawarma, Burgers & Juices | Browse the Hot N Cool menu: biriyani, shawarma, burgers, charcoal grill, broasted chicken, pizza, fresh juices, shakes, falooda and karak tea, with prices in AED. |
| `/offers/` | Offers & Specials \| Hot N Cool UAE | See the current specials at Hot N Cool UAE, including combos with something crispy, a side and a cold drink. Call to hear what is on today. |
| `/locations/` | Hot N Cool Locations \| Dubai, Sharjah & Ajman | Find your nearest Hot N Cool restaurant in Dubai, Sharjah or Ajman. Addresses, phone numbers and directions for every branch. |
| `/locations/gold-souk-extension/` | Hot N Cool Gold Souk Extension, Dubai \| Phone & Directions | Hot N Cool Gold Souk Extension is opposite RAK Bank in Deira, Dubai, near the Gold Souk. Address, phone numbers, street map and directions. |
| `/locations/baniyas/` | Hot N Cool Baniyas, Dubai \| Phone & Directions | Find Hot N Cool Baniyas on Baniyas Square Road, Al Rigga, Deira, close to Baniyas Square metro station. Phone number, street map and directions. |
| `/locations/muweilah/` | Hot N Cool Muweilah, Sharjah \| Phone & Directions | Hot N Cool Muweilah is in Muwaileh Commercial, Sharjah, near Muwaileh Park. Call +971 6 522 2866 to order, or get directions to the restaurant. |
| `/locations/al-taawun/` | Hot N Cool Al Taawun, Sharjah \| Phone & Directions | Hot N Cool Al Taawun is on Al Taawun Street, Al Khalidiya District, Sharjah, near Al Arab Mall and Ansar Mall. Phone number and directions. |
| `/locations/al-jurf/` | Hot N Cool Al Jurf, Ajman \| Phone & Directions | Hot N Cool Al Jurf is opposite Ajman Court in Ajman, near Ajman University, and open 24 hours. Phone, WhatsApp, street map and directions. |
| `/about/` | About Hot N Cool \| Hot Meals & Fresh Juices in the UAE | Hot N Cool is a UAE restaurant and cafeteria serving hot meals and cold drinks under one roof. Read about what we cook and how we like to serve it. |
| `/gallery/` | Food Gallery \| Hot N Cool UAE | Biriyani, burgers, shawarma, grilled chicken, juices and desserts: a look at the food behind Hot N Cool UAE. |
| `/contact/` | Contact Hot N Cool \| Phone Numbers & Ordering | Call Hot N Cool UAE on +971 6 522 2866 to order, ask about today’s menu, or find the phone number of your nearest branch. |
| `/privacy-policy/` | Privacy Policy \| Hot N Cool UAE | How the Hot N Cool UAE website handles information about its visitors. |

## Structured data (JSON-LD)

| Page | Types |
| --- | --- |
| Every page except 404 | Organization |
| Home | also WebSite |
| Locations | also Restaurant, for each branch |
| Branch pages | also Restaurant and BreadcrumbList |

Each Restaurant has a name, address, phone, coordinates, map link, menu link and cuisines. Muweilah is marked as open 10 AM to 2 AM, the others as open 24 hours. There are no ratings, reviews or prices. The image is the brand's share image, because there are no branch photos yet.

## Test results

Lighthouse, one run per page. The mobile test simulates a mid-range phone on slow 4G.

| Page | Performance | Accessibility | Best practices | SEO | LCP | CLS | Blocking time |
| --- | --- | --- | --- | --- | --- | --- | --- |
| Home, mobile | 97 | 100 | 100 | 100 | **2.7 s** | 0 | 40 ms |
| Menu, mobile | 98 | 100 | 100 | 100 | 2.4 s | 0 | 0 ms |
| Locations, mobile | 100 | 100 | 100 | 100 | 1.9 s | 0 | 0 ms |
| Muweilah branch, mobile | 100 | 100 | 100 | 100 | 1.9 s | 0 | 0 ms |

- **The home page misses the 2.5 s LCP target by 0.2 s** in this simulation.
- Before the font, script and photo changes, Home measured 2.8 s and Menu 2.9 s. Those runs shared the machine with other tests, so treat them as approximate.
- INP can only be measured with real visitors. Blocking time is the closest lab figure.
- `npm run check`: 14 pages, no problems.
- Chrome, Safari's engine (WebKit) and Firefox: 832 checks passed, none failed. They cover direct loading, refresh, console errors, images, overflow, menus and filters. Chrome also covers widths from 320 to 1920 px, every internal link and automated accessibility tests.
- Structured data was checked for valid syntax, not with Google's Rich Results Test, which needs the pages to be live.

## Remaining limits

- Image files keep short descriptive names such as `biriyani-claypot`. Names like `hot-n-cool-chicken-shawarma` should wait for real photos, since these are not photos of Hot N Cool's food.
- The site is in English only. The layout supports right-to-left, but there are no Arabic pages or `hreflang` tags until there is a full translation.
- React makes up most of the JavaScript (97 KB compressed). It loads at low priority and the pages can be read without it.

## Google Search Console

1. Open https://search.google.com/search-console and choose **Add property → Domain**, then enter `hotncool.ae`.
2. Copy the TXT record it gives you. In Hostinger, open the domain's DNS records, choose TXT, name `@`, and paste it. Leave the other records alone.
3. Back in Search Console, choose **Verify**. It can take a few hours.
4. Under **Sitemaps**, submit `https://hotncool.ae/sitemap.xml`.
5. Use **URL inspection → Request indexing** for the home page, the menu, Locations and each branch page.
6. Test a branch page at https://search.google.com/test/rich-results.
7. After a few weeks, check **Pages** for indexing problems and **Performance** for searches.

## Google Business Profile

For local searches this matters more than anything on the website.

1. Sign in at https://business.google.com with the company account and claim every branch listing.
2. Set each listing's **website** to that branch's own page, for example `https://hotncool.ae/locations/muweilah/`, and its menu link to `https://hotncool.ae/menu/`.
3. Make the name, address and phone match the website exactly. Listing names currently vary: "HOT N COOL Baniyas Br", "HOT N COOL - Jurf, Ajman", "Hot N Cool Al Taawun".
4. Add the Gold Souk landline, or remove it from the website if it is not in use.
5. **The corporate office is listed as a restaurant.** Change its category to Corporate office so customers do not go there to eat.
6. Check whether these listings belong to the company, and claim or report them: "Hot N Cool Corner Restaurant" (1st St), "Hot N Cool Restaurant" (Khalid Bin Al Waleed Road), "Hot n Cool Near Baniyas Metro station and Hayat place hotel" (Baniyas Road).
7. Oud Metha and Al Ras are closed. If either still has a listing, mark it **Permanently closed**. "Hot N Cool Corner Restaurant" may be the Oud Metha one, and Google shows it as open 24 hours.
8. Keep opening hours the same as on the website: Muweilah 10 AM to 2 AM, the other four open 24 hours. Add real photos and reply to reviews.

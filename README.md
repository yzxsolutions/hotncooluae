# Hot N Cool UAE website

The official website for Hot N Cool UAE, served at **https://hotncool.ae**.
It is a static site: React, Vite, TypeScript and Tailwind CSS, written out as plain HTML pages and hosted on GitHub Pages. There is no server, database or checkout.

## Before launch: details to confirm

The site is complete, but these facts were not supplied. Nothing has been invented to fill the gaps: missing details are hidden, and the site offers the phone number instead. `npm run build` prints this list until it is empty.

| To confirm | Where to add it | Until then |
| --- | --- | --- |
| Which other branch numbers use WhatsApp (Al Jurf is confirmed) | `whatsapp` on each branch in `src/data/branches.ts` | No WhatsApp button on that branch |
| Google Analytics measurement ID | `analyticsId` in `src/config/site.ts` | Nothing is measured and no consent banner is shown |
| Main WhatsApp number | `whatsapp` in `src/config/site.ts` | WhatsApp buttons are hidden |
| Online ordering link | `orderUrl` in `src/config/site.ts` | Order buttons ask which branch to call |
| Social profiles. The logo artwork shows the handle `hotncool.uae` | `social` in `src/config/site.ts` | Links are hidden |
| Email address | `email` in `src/config/site.ts` | Hidden |
| Offer wording and days, including combos | `src/data/offers.ts` | Shown as written |
| Restaurant photographs | See [Replacing photos](#replacing-photos) | Licensed stand-in food photos |
| Privacy Policy wording | `src/pages/Privacy.tsx` | Describes the site as built; have the owner approve it |

## Working on the site

You need [Node.js](https://nodejs.org) 20.19 or newer.

```bash
npm install        # once
npm run dev        # local site with live updates, http://localhost:5173
npm run lint       # code checks
npm run build      # production site in dist/
npm run preview    # view the production build, http://localhost:4173
npm run preview:unconfirmed    # same, including branches awaiting confirmation
npm run check      # SEO checks on the build in dist/
npm run images     # after adding or replacing a photo
npm run maps       # after adding or moving a branch
```

`npm run build` creates a real HTML file for each page (`dist/menu/index.html` and so on), so every address opens directly and survives a refresh. It also writes `sitemap.xml` and `404.html`.

## Changing content

| To change | Edit |
| --- | --- |
| Phone, WhatsApp, ordering link, email, social links | `src/config/site.ts` |
| Page addresses, titles and search descriptions | `src/config/pages.ts` |
| Menu categories, dishes, prices, favourites | `src/data/menu.ts` |
| Words on each category's own page, such as `/menu/burgers/` | `src/data/categories.ts` |
| Common questions, on `/faq/` and the branch pages | `src/data/faq.ts` |
| Home page banners and offers | `src/data/offers.ts` |
| Branches and corporate office | `src/data/branches.ts` |
| Gallery | `src/data/gallery.ts` |
| Colours, type sizes, spacing | top of `src/styles/index.css` |

### Menu items

The website shows a selection from the printed menu (491 items, December 2026). Keep names and prices the same as the printed one.

```ts
{
  id: 'chicken-shawarma',              // unique, no spaces
  name: 'Chicken Shawarma',
  description: 'Shaved chicken, garlic sauce and pickles.',
  price: 8,                            // optional, AED. Several prices: [12, 15]
  availability: 'sold-out',            // optional: 'available', 'sold-out' or 'sundays'
  featured: true,                      // optional: show under Customer Favourites
  photo: 'shawarma',                   // needed when featured
}
```

(The price above only shows the format.) Each category has `side: 'hot'` or `side: 'cool'`, which decides its half of the home page. `alsoKnownAs` lists other spellings the menu search should find, such as biryani.

Every category has its own page. The dishes and prices on it, and in the data search engines read, come from `menu.ts`, so change them only there. Its address, title, introduction and tips are in `src/data/categories.ts`. Do not change a category `id` or `slug` once published: links to `/menu/#id` and `/menu/slug/` would stop working.

### Ordering

"Call to Order" opens a list of the branches with their hours and numbers. On a branch's own page it rings that branch directly. The main line, 06 522 2866, stays available everywhere; it is Muweilah’s number, and that branch is closed from 2 AM to 10 AM.

### Branches

`src/data/branches.ts` gives each branch its own page, such as `/locations/baniyas/`, and feeds the Locations page, the home page section, the Contact page, the footer and the data search engines read.

**A place is published only when it has `confirmed: true`.** To approve one:

1. Run `npm run preview:unconfirmed`, open http://localhost:4173/locations/ and check the details with management.
2. Set `confirmed: true` on that place, then push to `main`.

All five branches and the corporate office were approved in December 2026. If no branch is confirmed, the Locations page and its menu link disappear. A normal build leaves unconfirmed places out of the website's files, but this source file can be read by anyone while the repository is public.

- `google` holds the branch's own Google Maps listing. Its `placeId` makes Get Directions open that exact branch. Find an ID with Google's [Place ID Finder](https://developers.google.com/maps/documentation/places/web-service/place-id).
- `id` is the page address. Do not change it once the page is published.
- `about`, `gettingHere`, `ordering`, `title`, `description` and `nearby` must be specific to the branch. Copying them between branches harms search results.
- `landmarks` is the "Is it near …?" question on the branch page. Its places must also be in `nearby`.
- `hours` stays `null` until management confirms them. Then, for example: `hours: [{ days: ['Saturday', 'Sunday'], opens: '10:00', closes: '02:00' }]`.
- After adding a branch, run `npm run maps -- its-id` to draw its street map.
- `whatsapp` stays `null` until the number is confirmed to use WhatsApp. Then enter digits only, with the country code.
- `position` places the marker on the map drawing, which covers Dubai to Ajman. A branch outside that area needs a new `src/data/coastline.json`.

The coastline and street maps come from OpenStreetMap. Its licence requires the credit shown on each map, so keep it.

### Banners and offers

In `src/data/offers.ts`, `heroSlides` holds the home page banners and `offers` holds the promotions. Change the words, photo or order freely; the layout adapts. Use `active: false` to take an offer down and keep it for later. An offer can also have a `price`, the `branches` it applies to, and `from` and `until` dates. After its last day it disappears by itself for visitors; run the deployment again to remove it from the page search engines read. Weekend, Ramadan and seasonal offers are already there, switched off.

### Replacing photos

Every photo is a temporary, licensed stand-in. No photo shows the actual restaurant, so the gallery has no interior or team pictures yet.

1. Save the new photo over the old one in `assets/photos/`, **keeping the file name**. Use a JPG at least 2,000px wide.
2. Run `npm run images`.
3. In `src/data/photos.ts`, update the `alt` description, set `temporary: false` and change the credit.

To add a photo, save it in `assets/photos/gallery/`, run `npm run images`, describe it in `src/data/photos.ts` and list it in `src/data/gallery.ts`.

Replace these first:

- `biriyani-claypot` and `biriyani-claypot-tall`: the main banner and the Biriyani category.
- Add interior, dining-area and kitchen photos to the gallery with `group: 'Restaurant'`.

Most stand-ins are from Pexels (free for commercial use, no credit required). 

### Logo

`public/images/brand/` holds the original vector artwork from the supplied PDF, cropped into the full logo, the round emblem and the wordmark. Shapes and colours are unchanged.

## Deploying

### 1. Create the GitHub repository

Run these **inside this folder**:

```bash
git init -b main
git add .
git commit -m "Hot N Cool UAE website"
git remote add origin https://github.com/YOUR-ACCOUNT/hotncool-uae.git
git push -u origin main
```

On a free GitHub plan, Pages needs the repository to be public.

### 2. Turn on GitHub Pages

In the repository, open **Settings → Pages** and set **Source** to **GitHub Actions**. Then open **Actions**, choose the latest run and select **Re-run all jobs** if the first run failed because Pages was off.

From now on, every push to `main` runs `.github/workflows/deploy.yml`: install, lint, build, SEO check, deploy.

### 3. Connect hotncool.ae

> The domain is managed at Hostinger. Until its DNS records are changed it shows a Hostinger parking page.

First, in **Settings → Pages → Custom domain**, enter `hotncool.ae` and save. This setting is what connects the domain; with GitHub Actions the `CNAME` file alone does not.

Then in Hostinger, open **Domains → hotncool.ae → DNS / Nameservers**:

1. Delete the existing `A` record for `@` (2.57.91.91) and the `CNAME` record for `www`.
2. Turn off any domain forwarding.
3. Add these records:

| Type | Name | Value |
| --- | --- | --- |
| A | @ | 185.199.108.153 |
| A | @ | 185.199.109.153 |
| A | @ | 185.199.110.153 |
| A | @ | 185.199.111.153 |
| AAAA | @ | 2606:50c0:8000::153 |
| AAAA | @ | 2606:50c0:8001::153 |
| AAAA | @ | 2606:50c0:8002::153 |
| AAAA | @ | 2606:50c0:8003::153 |
| CNAME | www | yzxsolutions.github.io |

Changes usually appear within an hour but can take up to 48.

### 4. Turn on HTTPS

When the DNS check in **Settings → Pages** passes, tick **Enforce HTTPS**. The certificate can take up to 24 hours to become available.

### 5. After launch

Add the domain to [Google Search Console](https://search.google.com/search-console) and submit `https://hotncool.ae/sitemap.xml`. Create or claim the branch's Google Business Profile, which matters most for local searches.

See [SEO-REPORT.md](SEO-REPORT.md) for the full steps, page titles, test results and what is still open.

## Arabic, later

Spacing and alignment use start/end rather than left/right, so the layout mirrors when `dir` is `rtl`. An Arabic edition needs translated text in `src/data`, `src/config` and the page files, pages under `/ar/`, `hreflang` links, and a typeface with Arabic letters: Archivo has none.

## Project structure

```
assets/photos/     original photos (not published)
public/            files published as they are: logo, generated images, CNAME, robots.txt
scripts/           image conversion and static page generation
src/config/        business details and page list
src/lib/           ordering links, published branches and map links
src/data/          menu, category pages, offers, branches, gallery, photo descriptions
src/components/    small shared parts
src/sections/      home page sections
src/layouts/       header, footer, page frame
src/pages/         one file per page
```

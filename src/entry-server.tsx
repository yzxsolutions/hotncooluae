/** Used once per page by scripts/prerender.mjs to write the static HTML files. */
import { renderToString } from 'react-dom/server'
import { App } from './App'
import { pages, type PageId } from './config/pages'
import { site } from './config/site'
import { branches } from './data/branches'
import { photoSrcSet } from './components/Photo'
import { heroSlides } from './data/offers'
import { menu } from './data/menu'

export { pages, site }

export const renderPage = (id: PageId) => renderToString(<App path={pages[id].path} />)

/** What still needs confirming before launch. Printed at the end of every build. */
export function openQuestions() {
  const missing: string[] = []
  if (!site.menuVerified) missing.push('Menu not yet checked against the restaurant (src/data/menu.ts)')
  if (!site.orderUrl) missing.push('No online ordering link (src/config/site.ts)')
  if (!site.whatsapp) missing.push('No confirmed WhatsApp number (src/config/site.ts)')
  if (!site.email) missing.push('No email address (src/config/site.ts)')
  if (site.social.length === 0) missing.push('No verified social profiles (src/config/site.ts)')
  for (const branch of branches) {
    const gaps = (['address', 'hours', 'mapsUrl'] as const).filter((key) => !branch[key])
    if (gaps.length) missing.push(`Branch "${branch.id}" has no ${gaps.join(', ')} (src/data/branches.ts)`)
  }
  return missing
}

export function headTags(id: PageId) {
  const page = pages[id]
  const url = site.url + page.path
  const image = `${site.url}/images/brand/share.jpg`
  const tags = [
    `<title>${escape(page.title)}</title>`,
    `<meta name="description" content="${escape(page.description)}">`,
  ]
  if (id === 'notFound') return [...tags, '<meta name="robots" content="noindex">'].join('\n    ')

  tags.push(
    `<link rel="canonical" href="${url}">`,
    `<meta property="og:type" content="website">`,
    `<meta property="og:site_name" content="${site.name}">`,
    `<meta property="og:locale" content="en_AE">`,
    `<meta property="og:title" content="${escape(page.title)}">`,
    `<meta property="og:description" content="${escape(page.description)}">`,
    `<meta property="og:url" content="${url}">`,
    `<meta property="og:image" content="${image}">`,
    `<meta property="og:image:width" content="1200">`,
    `<meta property="og:image:height" content="630">`,
    `<meta property="og:image:alt" content="Hot N Cool logo beside a clay pot of Kerala biriyani">`,
    `<meta name="twitter:card" content="summary_large_image">`,
  )
  if (id === 'home') {
    tags.push(
      `<link rel="preload" as="image" type="image/avif" fetchpriority="high" imagesizes="(width >= 64rem) 56vw, 100vw" imagesrcset="${photoSrcSet(heroSlides[0].photo, 'avif')}">`,
    )
  }
  if (id === 'home' || id === 'menu' || id === 'contact') {
    // "<" is escaped so that no text in the data can close the script element.
    tags.push(`<script type="application/ld+json">${JSON.stringify(structuredData()).replace(/</g, '\\u003c')}</script>`)
  }
  return tags.join('\n    ')
}

/** Restaurant details for search engines. Unconfirmed fields are left out. */
function structuredData() {
  return {
    '@context': 'https://schema.org',
    '@graph': branches.map((branch) => ({
      '@type': 'Restaurant',
      '@id': `${site.url}/#${branch.id}`,
      name: branch.name,
      url: site.url,
      logo: `${site.url}/images/brand/hotncool-logo.svg`,
      image: `${site.url}/images/brand/share.jpg`,
      telephone: branch.phone.href.replace('tel:', ''),
      hasMenu: site.url + pages.menu.path,
      servesCuisine: menu.map((category) => category.name).slice(0, 5),
      areaServed: { '@type': 'Country', name: 'United Arab Emirates' },
      currenciesAccepted: 'AED',
      ...(branch.address && {
        address: {
          '@type': 'PostalAddress',
          streetAddress: branch.address.street,
          addressLocality: branch.address.city,
          addressRegion: branch.address.region,
          addressCountry: 'AE',
        },
      }),
      ...(branch.openingHoursSchema && { openingHours: branch.openingHoursSchema }),
      ...(branch.mapsUrl && { hasMap: branch.mapsUrl }),
      ...(site.social.length > 0 && { sameAs: site.social.map((profile) => profile.url) }),
    })),
  }
}

function escape(text: string) {
  return text.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;')
}

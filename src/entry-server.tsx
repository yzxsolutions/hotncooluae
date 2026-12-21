/** Used once per page by scripts/prerender.mjs to write the static HTML files. */
import { renderToString } from 'react-dom/server'
import { App } from './App'
import { pages, type PageId } from './config/pages'
import { site } from './config/site'
import { allBranches, corporateOffice, type Branch } from './data/branches'
import { branches, directionsUrl, office, placeUrl } from './lib/locations'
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
  const waiting = [...allBranches, corporateOffice].filter((place) => !place.confirmed)
  if (waiting.length) {
    missing.push(`Not confirmed by management, so ${branches.length === allBranches.length ? 'shown in THIS PREVIEW ONLY' : 'hidden'}: ${waiting.map((place) => place.name).join(', ')} (src/data/branches.ts)`)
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
  if (id === 'home' || id === 'menu' || id === 'contact' || id === 'locations') {
    // "<" is escaped so that no text in the data can close the script element.
    tags.push(`<script type="application/ld+json">${JSON.stringify(structuredData()).replace(/</g, '\\u003c')}</script>`)
  }
  return tags.join('\n    ')
}

/** Company and branch details for search engines. Only confirmed facts are included. */
function structuredData() {
  const company = {
    '@type': 'Organization',
    '@id': `${site.url}/#organization`,
    name: site.legalName,
    url: site.url,
    logo: `${site.url}/images/brand/hotncool-logo.svg`,
    ...(site.social.length > 0 && { sameAs: site.social.map((profile) => profile.url) }),
    ...(office && {
      address: postalAddress(office),
      contactPoint: { '@type': 'ContactPoint', contactType: 'Corporate office', telephone: office.phones[0].tel },
    }),
  }
  const restaurant = {
    url: site.url,
    image: `${site.url}/images/brand/share.jpg`,
    hasMenu: site.url + pages.menu.path,
    servesCuisine: menu.map((category) => category.name).slice(0, 5),
    currenciesAccepted: 'AED',
    parentOrganization: { '@id': company['@id'] },
  }
  const places = branches.map((branch) => ({
    ...restaurant,
    '@type': ['Restaurant', 'LocalBusiness'],
    '@id': `${site.url}${pages.locations.path}#${branch.id}`,
    name: `${site.name}, ${branch.name}`,
    url: `${site.url}${pages.locations.path}#${branch.id}`,
    telephone: branch.phones.map((phone) => phone.tel),
    address: postalAddress(branch),
    geo: { '@type': 'GeoCoordinates', latitude: branch.position.lat, longitude: branch.position.lng },
    hasMap: placeUrl(branch),
    potentialAction: { '@type': 'TravelAction', target: directionsUrl(branch) },
  }))
  // Until a branch is confirmed, describe the restaurant without an address.
  const general = { ...restaurant, '@type': 'Restaurant', '@id': `${site.url}/#restaurant`, name: site.legalName, telephone: site.phone.href.replace('tel:', '') }
  return { '@context': 'https://schema.org', '@graph': [company, ...(places.length > 0 ? places : [general])] }
}

function postalAddress(place: Pick<Branch, 'street' | 'area' | 'emirate'>) {
  return {
    '@type': 'PostalAddress',
    streetAddress: [place.street, place.area].filter(Boolean).join(', '),
    addressLocality: place.emirate,
    addressRegion: place.emirate,
    addressCountry: 'AE',
  }
}

function escape(text: string) {
  return text.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;')
}

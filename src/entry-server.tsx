/** Used once per page by scripts/prerender.mjs to write the static HTML files. */
import { renderToString } from 'react-dom/server'
import { App } from './App'
import { categoryPath, pages, routes, type Route } from './config/pages'
import { site } from './config/site'
import { allBranches, corporateOffice, type Branch } from './data/branches'
import { categoryPages } from './data/categories'
import { menu, type MenuCategory, type MenuItem } from './data/menu'
import { branches, branchPath, branchTitle, office, placeUrl } from './lib/locations'
import { HERO_SIZES, photoSrcSet } from './components/Photo'
import { heroSlides } from './data/offers'

export { routes, site }

export const renderPage = (route: Route) => renderToString(<App path={route.path} />)

/** What still needs confirming before launch. Printed at the end of every build. */
export function openQuestions() {
  const missing: string[] = []
  if (!site.menuVerified) missing.push('Menu not yet checked against the restaurant (src/data/menu.ts)')
  if (!site.orderUrl) missing.push('No online ordering link (src/config/site.ts)')
  if (!site.whatsapp) missing.push('No confirmed WhatsApp number (src/config/site.ts)')
  if (!site.email) missing.push('No email address (src/config/site.ts)')
  if (site.social.length === 0) missing.push('No verified social profiles (src/config/site.ts)')
  const noHours = branches.filter((branch) => !branch.hours)
  if (noHours.length) missing.push(`No opening hours: ${noHours.map((branch) => branch.name).join(', ')} (src/data/branches.ts)`)
  if (!site.analyticsId) missing.push('Google Analytics is off: no measurement ID (src/config/site.ts)')
  const waiting = [...allBranches, corporateOffice].filter((place) => !place.confirmed)
  if (waiting.length) {
    missing.push(`Not confirmed by management, so ${branches.length === allBranches.length ? 'shown in THIS PREVIEW ONLY' : 'hidden'}: ${waiting.map((place) => place.name).join(', ')} (src/data/branches.ts)`)
  }
  return missing
}

export function headTags(page: Route) {
  const { id } = page
  const url = site.url + page.path
  const image = `${site.url}/images/brand/share.jpg`
  const tags = [
    `<title>${escape(page.title)}</title>`,
    `<meta name="description" content="${escape(page.description)}">`,
  ]
  if (id === 'notFound') return [...tags, '<meta name="robots" content="noindex">'].join('\n    ')

  tags.push(
    '<meta name="robots" content="max-image-preview:large">',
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
    `<meta property="og:image:alt" content="Hot N Cool logo beside a crispy chicken burger, chicken wings and fries">`,
    `<meta name="twitter:card" content="summary_large_image">`,
    `<meta name="twitter:title" content="${escape(page.title)}">`,
    `<meta name="twitter:description" content="${escape(page.description)}">`,
    `<meta name="twitter:image" content="${image}">`,
  )
  if (id === 'home') {
    tags.push(
      `<link rel="preload" as="image" type="image/avif" fetchpriority="high" imagesizes="${HERO_SIZES}" imagesrcset="${photoSrcSet(heroSlides[0].photo, 'avif')}">`,
    )
  }
  // "<" is escaped so that no text in the data can close the script element.
  tags.push(`<script type="application/ld+json">${JSON.stringify({ '@context': 'https://schema.org', '@graph': structuredData(page) }).replace(/</g, '\\u003c')}</script>`)
  return tags.join('\n    ')
}

const organizationId = `${site.url}/#organization`
const menuId = `${site.url}${pages.menu.path}#menu`

/**
 * Facts for search engines. Each page describes only what a visitor can see on
 * it, and only confirmed details are included.
 */
function structuredData({ id, branch, category }: Route) {
  const graph: object[] = [organization()]
  if (id === 'home') {
    graph.push({ '@type': 'WebSite', '@id': `${site.url}/#website`, name: site.legalName, alternateName: [site.name, 'Hot N Cool Cafe'], url: `${site.url}/`, inLanguage: site.lang, publisher: { '@id': organizationId } })
  }
  if (id === 'menu') {
    graph.push({
      '@type': 'Menu',
      '@id': menuId,
      name: `${site.name} menu`,
      url: site.url + pages.menu.path,
      inLanguage: site.lang,
      publisher: { '@id': organizationId },
      hasMenuSection: menu.map(menuSection),
    })
  }
  if (category) {
    graph.push({ ...menuSection(category), isPartOf: { '@id': menuId } }, breadcrumbs([
      ['Home', pages.home.path],
      ['Menu', pages.menu.path],
      [category.name, categoryPath(category.id)],
    ]))
  }
  if (id === 'locations') graph.push(...branches.map(restaurant))
  if (branch) {
    graph.push(restaurant(branch), breadcrumbs([
      ['Home', pages.home.path],
      ['Locations', pages.locations.path],
      [branch.name, branchPath(branch)],
    ]))
  }
  return graph
}

function organization() {
  return {
    '@type': 'Organization',
    '@id': organizationId,
    name: site.legalName,
    url: `${site.url}/`,
    logo: `${site.url}/images/brand/hotncool-logo.svg`,
    telephone: site.phone.href.replace('tel:', ''),
    foundingDate: String(site.founded),
    ...(site.email && { email: site.email }),
    ...(site.social.length > 0 && { sameAs: site.social.map((profile) => profile.url) }),
    ...(office && { address: postalAddress(office) }),
  }
}

function restaurant(branch: Branch) {
  const url = site.url + branchPath(branch)
  return {
    '@type': ['Restaurant', 'LocalBusiness'],
    '@id': `${url}#restaurant`,
    name: branchTitle(branch),
    url,
    image: `${site.url}/images/brand/share.jpg`,
    logo: `${site.url}/images/brand/hotncool-logo.svg`,
    telephone: branch.phones.map((phone) => phone.tel),
    address: postalAddress(branch),
    geo: { '@type': 'GeoCoordinates', latitude: branch.position.lat, longitude: branch.position.lng },
    hasMap: placeUrl(branch),
    hasMenu: site.url + pages.menu.path,
    servesCuisine: site.cuisines,
    ...(branch.hours && {
      openingHoursSpecification: branch.hours.map(({ days, opens, closes }) => ({ '@type': 'OpeningHoursSpecification', dayOfWeek: days, opens, closes })),
    }),
    parentOrganization: { '@id': organizationId },
  }
}

/** The same section, with the same @id, on the menu page and on its own page. */
function menuSection(category: MenuCategory) {
  const url = site.url + categoryPath(category.id)
  return {
    '@type': 'MenuSection',
    '@id': `${url}#section`,
    name: category.name,
    description: categoryPages[category.id].description,
    url,
    hasMenuItem: category.items.map(menuItem),
  }
}

function menuItem(item: MenuItem) {
  const offers = item.price === undefined ? [] : [item.price].flat().map((price) => ({ '@type': 'Offer', price, priceCurrency: 'AED' }))
  return {
    '@type': 'MenuItem',
    name: item.name,
    ...(item.description && { description: item.description }),
    ...(offers.length > 0 && { offers: offers.length === 1 ? offers[0] : offers }),
  }
}

function breadcrumbs(trail: [name: string, path: string][]) {
  return {
    '@type': 'BreadcrumbList',
    itemListElement: trail.map(([name, path], i) => ({ '@type': 'ListItem', position: i + 1, name, item: site.url + path })),
  }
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

import type { Branch } from '../data/branches'
import { branches, branchPath, branchTitle } from '../lib/locations'

/** Every public page: its address, its place in the menu and its search listing. */
export type PageId =
  | 'home' | 'menu' | 'about' | 'offers' | 'locations' | 'gallery' | 'contact' | 'privacy' | 'notFound'

export interface PageMeta {
  path: string
  title: string
  description: string
  /** Label in the header navigation. Pages without one are not listed there. */
  nav?: string
  /** Left out of the site: no file, no links, not in the sitemap */
  hidden?: boolean
}

export const pages: Record<PageId, PageMeta> = {
  home: {
    path: '/',
    nav: 'Home',
    title: 'Hot N Cool | Sandwiches, Burgers & Grill in Dubai, Sharjah, Ajman',
    description:
      'Club sandwiches, burgers, charcoal grill and fresh juices in Dubai, Sharjah and Ajman, with branches open 24 hours. Find your nearest Hot N Cool.',
  },
  menu: {
    path: '/menu/',
    nav: 'Menu',
    title: 'Hot N Cool Menu | Sandwiches, Burgers, Charcoal Grill & Juices',
    description:
      'The Hot N Cool menu: club sandwiches, Zinger and Angus burgers, charcoal grill, peri peri, shawarma, fresh juices and karak tea, with prices in AED.',
  },
  about: {
    path: '/about/',
    nav: 'About Us',
    title: 'About Hot N Cool | Grill, Burgers & Fresh Juices in the UAE',
    description:
      'Hot N Cool is a UAE cafeteria serving sandwiches, burgers, charcoal grill and fresh juices to everyone, from Kerala and India to Europe and Africa.',
  },
  offers: {
    path: '/offers/',
    nav: 'Offers',
    title: 'Offers & Specials | Hot N Cool UAE',
    description:
      'See the current specials at Hot N Cool UAE, including combos with something crispy, a side and a cold drink. Call to hear what is on today.',
  },
  locations: {
    path: '/locations/',
    nav: 'Locations',
    title: 'Hot N Cool Locations | Dubai, Sharjah & Ajman',
    description:
      'Find your nearest Hot N Cool restaurant in Dubai, Sharjah or Ajman. Addresses, phone numbers and directions for every branch.',
    // The page appears once at least one branch is confirmed.
    hidden: branches.length === 0,
  },
  gallery: {
    path: '/gallery/',
    nav: 'Gallery',
    title: 'Food Gallery | Hot N Cool UAE',
    description:
      'Club sandwiches, burgers, charcoal-grilled chicken, fresh juices and desserts: a look at the food behind Hot N Cool UAE.',
  },
  contact: {
    path: '/contact/',
    nav: 'Contact',
    title: 'Contact Hot N Cool | Phone Numbers & Ordering',
    description:
      'Call Hot N Cool UAE on +971 6 522 2866 to order, ask about today’s menu, or find the phone number of your nearest branch.',
  },
  privacy: {
    path: '/privacy-policy/',
    title: 'Privacy Policy | Hot N Cool UAE',
    description: 'How the Hot N Cool UAE website handles information about its visitors.',
  },
  notFound: {
    path: '/404.html',
    title: 'Page not found | Hot N Cool UAE',
    description: 'This page does not exist.',
  },
}

export const navPages = Object.values(pages).filter((page) => page.nav && !page.hidden)

/** One page of the website. Branches have a page each, built from src/data/branches.ts. */
export interface Route extends PageMeta {
  id: PageId | 'branch'
  branch?: Branch
}

/** Every page that gets published. */
export const routes: Route[] = [
  ...(Object.keys(pages) as PageId[]).filter((id) => !pages[id].hidden).map((id) => ({ id, ...pages[id] })),
  ...branches.map((branch) => ({
    id: 'branch' as const,
    branch,
    path: branchPath(branch),
    title: `${branchTitle(branch)}, ${branch.emirate} | Phone & Directions`,
    description: branch.description,
  })),
]

export function routeFromPath(pathname: string): Route {
  const clean = pathname.replace(/index\.html$/, '').replace(/\/?$/, '/')
  return routes.find((route) => route.path === clean) ?? { id: 'notFound', ...pages.notFound }
}

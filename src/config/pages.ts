import { branches } from '../lib/locations'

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
    title: 'Hot N Cool UAE | Restaurant, Biriyani, Burgers & Fresh Juices',
    description:
      "Explore Hot N Cool UAE's delicious menu featuring biriyani, burgers, shawarma, sandwiches, fresh juices and more. Discover our latest specials and ordering options.",
  },
  menu: {
    path: '/menu/',
    nav: 'Menu',
    title: 'Our Menu | Biriyani, Shawarma, Burgers & Juices | Hot N Cool UAE',
    description:
      'Browse the Hot N Cool UAE menu: dum biriyani, shawarma, grilled and fried chicken, burgers, sandwiches, wraps, fresh juices, milkshakes, tea and desserts.',
  },
  about: {
    path: '/about/',
    nav: 'About Us',
    title: 'About Us | Hot N Cool UAE',
    description:
      'Hot N Cool is a UAE restaurant and cafeteria serving hot meals and cold drinks under one roof. Read about what we cook and how we like to serve it.',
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
    title: 'Our Locations in Dubai, Sharjah & Ajman | Hot N Cool UAE',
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
      'Biriyani, burgers, shawarma, grilled chicken, juices and desserts: a look at the food behind Hot N Cool UAE.',
  },
  contact: {
    path: '/contact/',
    nav: 'Contact',
    title: 'Contact & Ordering | Hot N Cool UAE',
    description:
      'Call Hot N Cool UAE on +971 6 522 2866 to order, ask about today’s menu, or get directions to the restaurant.',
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

export function pageIdFromPath(pathname: string): PageId {
  const clean = pathname.replace(/index\.html$/, '').replace(/\/?$/, '/')
  const match = (Object.keys(pages) as PageId[]).find((id) => pages[id].path === clean && !pages[id].hidden)
  return match ?? 'notFound'
}

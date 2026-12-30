import type { Branch } from '../data/branches'
import { categoryPages } from '../data/categories'
import { menu, type CategoryId, type MenuCategory } from '../data/menu'
import { branches, branchPath } from '../lib/locations'

/** Every public page: its address, its place in the menu and its search listing. */
export type PageId =
  | 'home' | 'menu' | 'about' | 'offers' | 'locations' | 'gallery' | 'contact' | 'faq' | 'privacy' | 'notFound'

export interface PageMeta {
  path: string
  title: string
  description: string
  /** Label in the header navigation. Pages without one are not listed there. */
  nav?: string
  /** Label in the footer, for pages that are not in the header */
  footer?: string
  /** Left out of the site: no file, no links, not in the sitemap */
  hidden?: boolean
}

export const pages: Record<PageId, PageMeta> = {
  home: {
    path: '/',
    nav: 'Home',
    title: 'Hot N Cool UAE | Restaurants in Dubai, Sharjah & Ajman',
    description:
      'Explore Hot N Cool UAE for burgers, shawarma, biriyani, charcoal grill and fresh juices. View our menu, find your nearest branch and call to order.',
  },
  menu: {
    path: '/menu/',
    nav: 'Menu',
    title: 'Hot N Cool Menu & Prices | Burgers, Shawarma, Biriyani, Juices',
    description:
      'The Hot N Cool menu with prices in AED: Zinger burgers, club sandwiches, charcoal grill, shawarma, biriyani, broasted chicken, juices and karak tea.',
  },
  about: {
    path: '/about/',
    nav: 'About Us',
    title: 'About Hot N Cool | Grill, Burgers & Fresh Juices in the UAE',
    description:
      'Hot N Cool is a UAE restaurant and cafeteria serving sandwiches, burgers, charcoal grill and fresh juices to everyone, from Kerala and India to Europe and Africa.',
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
      'Find your nearest Hot N Cool: Gold Souk Extension and Baniyas in Dubai, Muweilah and Al Taawun in Sharjah, Al Jurf in Ajman. Hours, phones, directions.',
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
  faq: {
    path: '/faq/',
    footer: 'Common questions',
    title: 'Common Questions: Hours, Prices & Orders | Hot N Cool UAE',
    description:
      'Which Hot N Cool branches are open 24 hours, whether the food is halal, what a biriyani costs, and how to order for delivery in Dubai, Sharjah and Ajman.',
  },
  privacy: {
    path: '/privacy-policy/',
    footer: 'Privacy Policy',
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

export const footerPages = Object.values(pages).filter((page) => (page.nav || page.footer) && !page.hidden)

export const categoryPath = (id: CategoryId) => `${pages.menu.path}${categoryPages[id].slug}/`

/** One page of the website. Branches and menu categories have a page each, built from src/data. */
export interface Route extends PageMeta {
  id: PageId | 'branch' | 'category'
  branch?: Branch
  category?: MenuCategory
}

/** Every page that gets published. */
export const routes: Route[] = [
  ...(Object.keys(pages) as PageId[]).filter((id) => !pages[id].hidden).map((id) => ({ id, ...pages[id] })),
  ...branches.map((branch) => ({
    id: 'branch' as const,
    branch,
    path: branchPath(branch),
    title: branch.title,
    description: branch.description,
  })),
  ...menu.map((category) => ({
    id: 'category' as const,
    category,
    path: categoryPath(category.id),
    title: categoryPages[category.id].title,
    description: categoryPages[category.id].description,
  })),
]

export function routeFromPath(pathname: string): Route {
  const clean = pathname.replace(/index\.html$/, '').replace(/\/?$/, '/')
  return routes.find((route) => route.path === clean) ?? { id: 'notFound', ...pages.notFound }
}

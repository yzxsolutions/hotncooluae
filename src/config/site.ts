/**
 * Business information for the whole website lives here.
 * Anything set to `null` is unconfirmed: the site hides it and falls back to
 * something that works. Fill it in once the restaurant has confirmed it.
 */
export type SocialNetwork = 'Instagram' | 'Facebook' | 'Snapchat' | 'X'

interface SiteConfig {
  name: string
  legalName: string
  url: string
  description: string
  lang: string
  dir: 'ltr' | 'rtl'
  phone: { display: string; international: string; href: string }
  whatsapp: string | null
  orderUrl: string | null
  email: string | null
  menuVerified: boolean
  founded: number
  halal: boolean
  cuisines: string[]
  analyticsId: string | null
  social: { network: SocialNetwork; handle: string; url: string }[]
  developer: { name: string; url: string }
}

export const site: SiteConfig = {
  name: 'Hot N Cool',
  legalName: 'Hot N Cool UAE',
  url: 'https://hotncool.ae',
  description:
    'Sandwiches, burgers, charcoal grill and fresh juices, made to order in the UAE.',

  // For a future Arabic edition: 'ar' and 'rtl'. The layout uses logical
  // (start/end) spacing, so it mirrors by itself.
  lang: 'en',
  dir: 'ltr',

  phone: {
    display: '06 522 2866',
    international: '+971 6 522 2866',
    href: 'tel:+97165222866',
  },

  // TO CONFIRM. Digits only with country code, e.g. '97165222866'.
  // Setting this turns on every WhatsApp button on the site.
  whatsapp: null,

  // TO CONFIRM. Official UAE ordering page, e.g. 'https://…'.
  // When set, every "Order" button goes here instead of the phone.
  orderUrl: null,

  // TO CONFIRM.
  email: null,

  // Set to true once src/data/menu.ts matches the menu in the restaurant.
  menuVerified: true,

  // The next two were confirmed by the restaurant in December 2026. The year is also in the logo.
  founded: 1991,
  halal: true,

  // Kinds of food, for search engines, taken from the menu.
  cuisines: ['Sandwiches', 'Burgers', 'Grill', 'Juices', 'Fast food', 'Kerala', 'Indian', 'Middle Eastern'],

  // Google Analytics 4 measurement ID, e.g. 'G-XXXXXXXXXX'. While this is null
  // nothing is measured and no consent banner is shown.
  analyticsId: null,

  // TO CONFIRM. The supplied logo artwork shows the handle "hotncool.uae" next
  // to Instagram, Facebook, Snapchat and Twitter icons, but the live profile
  // addresses have not been checked. Example:
  // { network: 'Instagram', handle: 'hotncool.uae', url: 'https://www.instagram.com/hotncool.uae/' },
  social: [],

  developer: { name: 'Codeteak Technologies', url: 'https://www.codeteak.com' },
}

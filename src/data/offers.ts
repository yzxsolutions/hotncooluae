/**
 * Promotions. The banners are plain data: change the words, the photo or the
 * order here and the Home and Offers pages follow. Set `active: false` to take
 * an offer down without deleting it.
 *
 * tone: 'hot' = red, 'cool' = navy, 'paper' = light
 */
import type { PhotoName } from './photos'

export type Tone = 'hot' | 'cool' | 'paper'

export interface HeroSlide {
  id: string
  /** Short name used on the carousel controls */
  label: string
  headline: string[]
  text: string
  photo: PhotoName
  /** Which part of the photo to keep in view, e.g. '50% 70%' */
  focus?: string
  tone: Tone
  primary: { label: string; href: string }
}

export const heroSlides: HeroSlide[] = [
  {
    id: 'welcome',
    label: 'Welcome',
    headline: ['Good Food.', 'Great Moments.'],
    text: 'Freshly prepared burgers, club sandwiches, shawarma, biriyani, charcoal-grilled chicken and fresh juices, across Dubai, Sharjah and Ajman.',
    photo: 'grill-smoke',
    focus: '60% 70%',
    tone: 'hot',
    primary: { label: 'Explore Our Menu', href: '/menu/' },
  },
  {
    id: 'burgers',
    label: 'Burgers',
    headline: ['Crisp outside.', 'Juicy inside.'],
    text: 'Zinger and Angus burgers, club sandwiches and wraps, stacked with crunch and sauce and served hot.',
    photo: 'burger-crispy',
    focus: '50% 60%',
    tone: 'cool',
    primary: { label: 'See the Burgers', href: '/menu/burgers/' },
  },
  {
    id: 'juices',
    label: 'Fresh juices',
    headline: ['And now,', 'the cool part.'],
    text: 'Fresh fruit juices and thick milkshakes, for the other half of our name.',
    photo: 'juices-plate',
    focus: '50% 55%',
    tone: 'paper',
    primary: { label: 'See the Juices', href: '/menu/fresh-juices/' },
  },
]

export interface Offer {
  id: string
  active: boolean
  title: string
  when: string
  text: string
  dishes?: string[]
  /** AED. Only a price the restaurant has confirmed */
  price?: number
  /** Branch ids from src/data/branches.ts, e.g. ['baniyas']. Leave out when every branch has the offer. */
  branches?: string[]
  /** First and last day, e.g. '2027-02-01'. Shown with the offer, which disappears by itself after the last day. */
  from?: string
  until?: string
  photo: PhotoName
  tone: Tone
  /** Shown on the Home page as well as the Offers page */
  onHome: boolean
}

// TO CONFIRM: check wording, days and dishes with the restaurant.
export const offers: Offer[] = [
  {
    id: 'combo',
    active: true,
    title: 'Make it a combo',
    when: 'Ask when you order',
    text: 'Something crispy, something on the side and something cold. Call to hear today’s combos.',
    photo: 'fried-chicken-red',
    tone: 'hot',
    onHome: true,
  },
  {
    id: 'weekend',
    active: false,
    title: 'Weekend Special',
    when: 'Saturday and Sunday',
    text: 'Describe the weekend offer here.',
    photo: 'combo-burger-wings',
    tone: 'cool',
    onHome: false,
  },
  {
    id: 'ramadan',
    active: false,
    title: 'Ramadan Special',
    when: 'Through the holy month',
    text: 'Describe the iftar or suhoor offer here.',
    photo: 'biriyani-platter',
    tone: 'cool',
    onHome: false,
  },
  {
    id: 'seasonal',
    active: false,
    title: 'Seasonal campaign',
    when: 'For a limited time',
    text: 'Describe the seasonal offer here.',
    photo: 'juices-plate',
    tone: 'paper',
    onHome: false,
  },
]

/** Dates are compared as text, which works because they are written year first. */
export const offersOn = (day: string) =>
  offers.filter((offer) => offer.active && (!offer.from || offer.from <= day) && (!offer.until || day <= offer.until))

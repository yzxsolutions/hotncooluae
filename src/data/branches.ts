/**
 * Restaurant branches. Add one object per branch; the Visit Us section, the
 * Contact page and the search-engine data all read from this list.
 * Leave a field as `null` until it is confirmed. Never publish a guess.
 */
export interface Branch {
  id: string
  name: string
  phone: { display: string; href: string }
  address: {
    street: string
    city: string
    /** Emirate */
    region: string
  } | null
  hours: { days: string; time: string }[] | null
  /** Same hours for Google, e.g. ['Mo-Su 08:00-23:30'] */
  openingHoursSchema: string[] | null
  /** The "Share" link from the branch's Google Maps listing */
  mapsUrl: string | null
}

export const branches: Branch[] = [
  {
    id: 'main',
    name: 'Hot N Cool UAE',
    phone: { display: '06 522 2866', href: 'tel:+97165222866' },
    address: null, // TO CONFIRM
    hours: null, // TO CONFIRM
    openingHoursSchema: null, // TO CONFIRM
    mapsUrl: null, // TO CONFIRM
  },
]

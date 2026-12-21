/**
 * Restaurant branches and the corporate office.
 *
 * NOTHING HERE IS PUBLISHED UNTIL `confirmed: true`.
 * Unconfirmed places are visible in `npm run dev` and `npm run preview:unconfirmed`,
 * and vite.config.ts leaves them out of the live site's files completely. Set `confirmed: true` only after
 * management has approved the name, address and phone numbers of that place.
 *
 * The Home, Locations and Contact pages, the footer and the search-engine data
 * all read from this file.
 */
export type Emirate = 'Dubai' | 'Sharjah' | 'Ajman'

export interface PhoneNumber {
  /** Shown to visitors */
  display: string
  /** Dialled: + and digits only */
  tel: string
  type: 'Phone' | 'Mobile'
}

export interface Place {
  /** Used in links, e.g. /locations/#baniyas. Keep it stable. */
  id: string
  confirmed: boolean
  name: string
  emirate: Emirate
  street: string
  area?: string
  phones: PhoneNumber[]
  /**
   * The place's own Google Maps listing. `placeId` makes "Get Directions" open
   * exactly this branch, never another one with a similar name.
   */
  google: { name: string; placeId: string }
}

export interface Branch extends Place {
  position: { lat: number; lng: number }
  /** Digits only with country code, e.g. '971500000000'. Only for a number confirmed to use WhatsApp. */
  whatsapp: string | null
}

const phone = (display: string, type: PhoneNumber['type'] = 'Phone'): PhoneNumber => ({
  display,
  tel: display.replace(/\s/g, ''),
  type,
})

export const allBranches: Branch[] = [
  {
    id: 'gold-souk-extension',
    confirmed: true,
    name: 'Gold Souk Extension',
    emirate: 'Dubai',
    street: 'Opposite RAK Bank, Gold Souk Extension',
    area: 'Deira',
    // The landline is not on the branch's Google listing. Approved by management, December 2026.
    phones: [phone('+971 4 223 3394'), phone('+971 56 393 3394', 'Mobile')],
    whatsapp: null,
    google: { name: 'HOT N COOL RESTAURANT - GOLD SOUK EXTENSION', placeId: 'ChIJXVMTM4xDXz4RtNja3R3-g6g' },
    position: { lat: 25.2729784, lng: 55.2975296 },
  },
  {
    id: 'baniyas',
    confirmed: true,
    name: 'Baniyas',
    emirate: 'Dubai',
    street: 'Baniyas Square Road, Al Rigga',
    area: 'Deira',
    phones: [phone('+971 4 222 2376')],
    whatsapp: null,
    google: { name: 'HOT N COOL Baniyas Br', placeId: 'ChIJZSdJM_lDXz4RQWoLtZTSCWw' },
    position: { lat: 25.2688292, lng: 55.3050608 },
  },
  {
    id: 'muweilah',
    confirmed: true,
    name: 'Muweilah',
    emirate: 'Sharjah',
    street: 'Muwaileh Commercial',
    phones: [phone('+971 6 522 2866')],
    whatsapp: null,
    google: { name: 'Hot N Cool Restaurant Muweilah', placeId: 'ChIJv7c3JABfXz4Rka19EZ20YQw' },
    position: { lat: 25.3097974, lng: 55.4545537 },
  },
  {
    id: 'al-taawun',
    confirmed: true,
    name: 'Al Taawun',
    emirate: 'Sharjah',
    street: 'Al Taawun Street',
    area: 'Al Khalidiya District',
    phones: [phone('+971 54 588 8322', 'Mobile')],
    whatsapp: null,
    google: { name: 'Hot N Cool Al Taawun', placeId: 'ChIJQ-ldAABbXz4RVfQS0dfxoCM' },
    position: { lat: 25.3060491, lng: 55.3648361 },
  },
  {
    id: 'al-jurf',
    confirmed: true,
    name: 'Al Jurf',
    emirate: 'Ajman',
    street: 'Al Hamidiya 1',
    area: 'Al Jurf',
    phones: [phone('+971 6 556 7777')],
    whatsapp: null,
    google: { name: 'HOT N COOL - Jurf, Ajman', placeId: 'ChIJX86CwrD39T4Rb6OINKtlWXc' },
    position: { lat: 25.4079345, lng: 55.508501 },
  },
]

export const corporateOffice: Place = {
  id: 'corporate-office',
  confirmed: true,
  name: 'Corporate office',
  emirate: 'Dubai',
  street: 'Room No. 4, Al Sabkha Road, Al Daghaya',
  area: 'Deira',
  phones: [phone('+971 56 548 8015', 'Mobile')],
  google: { name: 'HOT N COOL CORPORATE OFFICE', placeId: 'ChIJXdPwx5NDXz4R2Q7mZiu61OM' },
}

/**
 * Restaurant branches and the corporate office.
 *
 * NOTHING HERE IS PUBLISHED UNTIL `confirmed: true`.
 * Unconfirmed places are visible in `npm run dev` and `npm run preview:unconfirmed`,
 * and vite.config.ts leaves them out of the live site's files completely. Set `confirmed: true` only after
 * management has approved the name, address and phone numbers of that place.
 *
 * Each branch gets its own page. The Home, Locations and Contact pages, the footer and the search-engine data
 * all read from this file.
 */
import type { Position } from '../lib/geo'

export type Emirate = 'Dubai' | 'Sharjah' | 'Ajman'

export interface PhoneNumber {
  /** Shown to visitors */
  display: string
  /** Dialled: + and digits only */
  tel: string
  type: 'Phone' | 'Mobile'
}

export interface Place {
  /** The branch's page address, e.g. /locations/baniyas/. Never change it once published. */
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

export type Day = 'Monday' | 'Tuesday' | 'Wednesday' | 'Thursday' | 'Friday' | 'Saturday' | 'Sunday'

/** Times are 24-hour, e.g. '10:00' to '02:00'. For a branch that never closes use '00:00' to '23:59'. */
export interface OpeningHours { days: Day[]; opens: string; closes: string }

export interface Branch extends Place {
  position: Position
  /** `null` until management confirms them. The page and the search data then show them. */
  hours: OpeningHours[] | null
  /** Written for this branch only. Repeating the same text on each page works against it in search. */
  about: string
  /** Search result text, up to about 155 characters */
  description: string
  /** Well-known places within 900 metres, from OpenStreetMap. Numbered on the branch's street map. */
  nearby: (Position & { name: string })[]
  /** Digits only with country code, e.g. '971500000000'. Only for a number confirmed to use WhatsApp. */
  whatsapp: string | null
}

const phone = (display: string, type: PhoneNumber['type'] = 'Phone'): PhoneNumber => ({
  display,
  tel: display.replace(/\s/g, ''),
  type,
})

const everyDay: Day[] = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday']
const open24Hours: OpeningHours[] = [{ days: everyDay, opens: '00:00', closes: '23:59' }]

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
    hours: open24Hours,
    about: 'Opposite RAK Bank on the Gold Souk Extension, a short walk from the Deira Gold Souk. A good place to stop for a juice or a shawarma between shops.',
    description: 'Hot N Cool Gold Souk Extension is opposite RAK Bank in Deira, Dubai, near the Gold Souk. Address, phone numbers, street map and directions.',
    nearby: [
      { name: 'Women’s Museum', lat: 25.27182, lng: 55.2987 },
      { name: 'Deira Gold Souk', lat: 25.27005, lng: 55.29808 },
      { name: 'Gold Souq metro station', lat: 25.27614, lng: 55.30168 },
      { name: 'Spice Souk', lat: 25.26756, lng: 55.29715 },
    ],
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
    hours: open24Hours,
    about: 'On Baniyas Square Road in Al Rigga, close to both the Baniyas Square metro station and the abra station at Al Sabkha.',
    description: 'Find Hot N Cool Baniyas on Baniyas Square Road, Al Rigga, Deira, close to Baniyas Square metro station. Phone number, street map and directions.',
    nearby: [
      { name: 'Baniyas Square metro station', lat: 25.26917, lng: 55.30761 },
      { name: 'Al Sabkha abra station', lat: 25.26708, lng: 55.30354 },
      { name: 'Naif Souq', lat: 25.27153, lng: 55.30511 },
    ],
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
    hours: [{ days: everyDay, opens: '10:00', closes: '02:00' }],
    about: 'In Muwaileh Commercial, a couple of minutes from Sharjah Coop and Muwaileh Park. This is also where our main order line rings.',
    description: 'Hot N Cool Muweilah is in Muwaileh Commercial, Sharjah, near Muwaileh Park. Call +971 6 522 2866 to order, or get directions to the restaurant.',
    nearby: [
      { name: 'Sharjah Coop', lat: 25.31032, lng: 55.4559 },
      { name: 'Muwaileh Park', lat: 25.30885, lng: 55.45713 },
      { name: 'Lulu Hypermarket', lat: 25.30451, lng: 55.45006 },
      { name: 'City Centre Al Zahia', lat: 25.31687, lng: 55.45558 },
    ],
  },
  {
    id: 'al-taawun',
    confirmed: true,
    name: 'Al Taawun',
    emirate: 'Sharjah',
    street: 'Al Taawun Street',
    area: 'Al Khalidiya District',
    // The mobile matches the Google listing; the landline is from the printed menu.
    phones: [phone('+971 54 588 8322', 'Mobile'), phone('+971 6 555 6663')],
    whatsapp: null,
    google: { name: 'Hot N Cool Al Taawun', placeId: 'ChIJQ-ldAABbXz4RVfQS0dfxoCM' },
    position: { lat: 25.3060491, lng: 55.3648361 },
    hours: open24Hours,
    about: 'On Al Taawun Street in Al Khalidiya District, with Al Arab Mall and Ansar Mall both nearby.',
    description: 'Hot N Cool Al Taawun is on Al Taawun Street, Al Khalidiya District, Sharjah, near Al Arab Mall and Ansar Mall. Phone number and directions.',
    nearby: [
      { name: 'Al Arab Mall', lat: 25.30895, lng: 55.36897 },
      { name: 'Ansar Mall', lat: 25.30257, lng: 55.36901 },
      { name: 'Al Taawun bus station', lat: 25.30742, lng: 55.37149 },
    ],
  },
  {
    id: 'al-jurf',
    confirmed: true,
    name: 'Al Jurf',
    emirate: 'Ajman',
    street: 'Opposite Ajman Court, Al Hamidiya 1',
    area: 'Al Jurf',
    phones: [phone('+971 6 556 7777'), phone('+971 56 525 4055', 'Mobile')],
    whatsapp: '971565254055',
    google: { name: 'HOT N COOL - Jurf, Ajman', placeId: 'ChIJX86CwrD39T4Rb6OINKtlWXc' },
    position: { lat: 25.4079345, lng: 55.508501 },
    hours: open24Hours,
    about: 'Opposite Ajman Court, just off Sheikh Ammar Bin Humaid Street and close to Ajman University. Open day and night.',
    description: 'Hot N Cool Al Jurf is opposite Ajman Court in Ajman, near Ajman University, and open 24 hours. Phone, WhatsApp, street map and directions.',
    nearby: [
      { name: 'Hani Mall', lat: 25.40505, lng: 55.50783 },
      { name: 'Ajman University', lat: 25.41253, lng: 55.50663 },
    ],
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

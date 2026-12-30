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
  /** Completes "Restaurant & cafeteria in …" in the page heading */
  locality: string
  /** Written for this branch only. Repeating the same text on each page works against it in search. */
  about: string
  /** How to find it. Distances match `nearby`. */
  gettingHere: string
  /** What to know before ordering from this branch */
  ordering: string
  /** Search result title, up to 65 characters. Say "24-hour" only where `hours` does. */
  title: string
  /** Search result text, up to about 155 characters */
  description: string
  /** Well-known places within 900 metres, from OpenStreetMap. Numbered on the branch's street map. */
  nearby: (Position & { name: string })[]
  /** What people near this branch ask: the names must be in `nearby`, which gives the distances. */
  landmarks: { question: string; places: string[] }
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
    locality: 'Deira, Dubai',
    about: 'Opposite RAK Bank on the Gold Souk Extension, a short walk from the Deira Gold Souk. A good place to stop for a juice or a shawarma between shops.',
    gettingHere: 'From the Deira Gold Souk, the restaurant is about 350 metres to the north. Coming by metro, Gold Souq station is about 550 metres away. Look for RAK Bank: we are on the other side of the road.',
    ordering: 'This branch has a landline and a mobile, and is open day and night. If you are shopping in the souk, call first and collect your order on the way out.',
    title: 'Hot N Cool Gold Souk Extension | Cafeteria in Deira, Dubai',
    description: 'Hot N Cool Gold Souk Extension is a 24-hour cafeteria opposite RAK Bank in Deira, Dubai, near the Gold Souk. Phone numbers, menu, map and directions.',
    landmarks: { question: 'Is it near the Deira Gold Souk?', places: ['Deira Gold Souk', 'Gold Souq metro station'] },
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
    locality: 'Al Rigga, Deira, Dubai',
    about: 'On Baniyas Square Road in Al Rigga, close to both the Baniyas Square metro station and the abra station at Al Sabkha.',
    gettingHere: 'Baniyas Square metro station is about 250 metres to the east. The Al Sabkha abra station is about as far on the other side, so you can also come across the Creek by boat. Naif Souq is about 300 metres north.',
    ordering: 'We are open day and night, so an early breakfast tea and a late burger are both fine. Our Gold Souk Extension branch is less than a kilometre away if it suits you better.',
    title: 'Hot N Cool Baniyas | 24-Hour Restaurant in Deira, Dubai',
    description: 'Hot N Cool Baniyas is a 24-hour restaurant on Baniyas Square Road, Al Rigga, Deira, near Baniyas Square metro station. Phone number, menu and directions.',
    landmarks: { question: 'Is there a metro station nearby?', places: ['Baniyas Square metro station'] },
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
    locality: 'Muwaileh Commercial, Sharjah',
    about: 'In Muwaileh Commercial, a couple of minutes from Sharjah Coop and Muwaileh Park. This is also where our main order line rings.',
    gettingHere: 'Sharjah Coop is about 150 metres away and Muwaileh Park about 300 metres. If you are coming from City Centre Al Zahia or Lulu Hypermarket, both are within a kilometre.',
    ordering: 'The kitchen is open from 10 AM to 2 AM every day. Outside those hours, the nearest Hot N Cool that is open is Al Taawun, which does not close.',
    title: 'Hot N Cool Muweilah | Cafeteria in Muwaileh, Sharjah',
    description: 'Hot N Cool Muweilah is in Muwaileh Commercial, Sharjah, near Muwaileh Park. Open 10 AM to 2 AM. Call +971 6 522 2866 to order, or get directions.',
    landmarks: { question: 'Is it near City Centre Al Zahia?', places: ['City Centre Al Zahia', 'Lulu Hypermarket'] },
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
    locality: 'Al Taawun, Sharjah',
    about: 'On Al Taawun Street in Al Khalidiya District, with Al Arab Mall and Ansar Mall both nearby.',
    gettingHere: 'Al Arab Mall and Ansar Mall are each about 550 metres away, one to the north-east and one to the south-east. By bus, Al Taawun station is about 700 metres to the east.',
    ordering: 'This is our 24-hour branch in Sharjah, so it is the one to call after Muweilah closes at 2 AM. Use the mobile number or the landline.',
    title: 'Hot N Cool Al Taawun | 24-Hour Restaurant in Sharjah',
    description: 'Hot N Cool Al Taawun is a 24-hour restaurant on Al Taawun Street, Sharjah, near Al Arab Mall and Ansar Mall. Phone numbers, menu and directions.',
    landmarks: { question: 'Is it near Al Arab Mall?', places: ['Al Arab Mall', 'Ansar Mall'] },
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
    locality: 'Al Jurf, Ajman',
    about: 'Opposite Ajman Court, just off Sheikh Ammar Bin Humaid Street and close to Ajman University. Open day and night.',
    gettingHere: 'Find Ajman Court and you have found us. Hani Mall is about 350 metres to the south, and Ajman University about 550 metres to the north.',
    ordering: 'This branch takes orders on WhatsApp as well as by phone, at any hour.',
    title: 'Hot N Cool Al Jurf | 24-Hour Restaurant in Ajman',
    description: 'Hot N Cool Al Jurf is a 24-hour restaurant opposite Ajman Court, near Ajman University. Order by phone or WhatsApp, see the menu and get directions.',
    landmarks: { question: 'Is it near Ajman University?', places: ['Ajman University', 'Hani Mall'] },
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

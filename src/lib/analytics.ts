/**
 * Google Analytics 4. Loaded only when `analyticsId` is set, and it contacts
 * Google only after the visitor accepts. Events carry a page address, a branch
 * with its city, or a menu category, never a phone number or anything about the visitor.
 */
import { routeFromPath } from '../config/pages'
import { site } from '../config/site'
import { branches } from './locations'
import { getConsent, onConsentChange } from './consent'

type Params = Record<string, string>
declare global {
  interface Window { dataLayer?: unknown[] }
}

let loaded = false

// eslint-disable-next-line @typescript-eslint/no-unused-vars
function gtag(..._args: unknown[]) {
  // Google's script reads the `arguments` object itself, not an array.
  // eslint-disable-next-line prefer-rest-params
  window.dataLayer!.push(arguments)
}

const track = (event: string, params: Params) => {
  if (loaded && getConsent() === 'granted') gtag('event', event, params)
}

function load() {
  if (loaded) return
  loaded = true
  window.dataLayer = window.dataLayer ?? []
  gtag('consent', 'default', { ad_storage: 'denied', ad_user_data: 'denied', ad_personalization: 'denied', analytics_storage: 'granted' })
  gtag('js', new Date())
  gtag('config', site.analyticsId, { allow_google_signals: false, allow_ad_personalization_signals: false })
  const script = document.createElement('script')
  script.async = true
  script.src = `https://www.googletagmanager.com/gtag/js?id=${site.analyticsId}`
  document.head.append(script)

  const route = routeFromPath(window.location.pathname)
  if (route.id === 'menu') track('menu_view', {})
  if (route.branch) track('branch_view', place(route.branch))
  if (route.category) track('category_view', { menu_category: route.category.name })
}

type Branch = (typeof branches)[number]
const place = (branch: Branch) => ({ branch: branch.name, city: branch.emirate })

/**
 * Which event a link stands for, worked out from where it goes. The main order
 * line is Muweilah's own number, so calls to it count for that branch.
 */
function eventFor(link: HTMLAnchorElement): [string, Params] | null {
  const href = link.href
  const category = link.closest<HTMLElement>('[data-category]')?.dataset.category ?? routeFromPath(window.location.pathname).category?.name
  const params = (match?: (branch: Branch) => boolean): Params => {
    const branch = match && branches.find(match)
    return { page: window.location.pathname, ...(category && { menu_category: category }), ...(branch && place(branch)) }
  }
  // An order button that asks for a branch first. The call that follows is counted separately.
  if (link.getAttribute('aria-haspopup') === 'dialog') return ['order_click', params()]
  if (site.orderUrl && href.startsWith(site.orderUrl)) return ['order_click', params()]
  if (href.startsWith('tel:')) return ['call_click', params((b) => b.phones.some((phone) => href === `tel:${phone.tel}`))]
  if (href.startsWith('https://wa.me/')) return ['whatsapp_click', params((b) => b.whatsapp !== null && href.includes(b.whatsapp))]
  if (href.startsWith('https://www.google.com/maps/dir/')) return ['directions_click', params((b) => href.includes(b.google.placeId))]
  return null
}

export function startAnalytics() {
  const apply = () => {
    if (getConsent() === 'granted') load()
    else if (loaded) window.location.reload() // Withdrawn: start again without Google's script.
  }
  apply()
  onConsentChange(apply)
  document.addEventListener('click', (event) => {
    const link = (event.target as Element).closest?.('a')
    const found = link && eventFor(link)
    if (found) track(...found)
  })
}

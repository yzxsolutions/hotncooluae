/**
 * Google Analytics 4. Loaded only when `analyticsId` is set, and it contacts
 * Google only after the visitor accepts. Events carry a page address, a branch
 * id or a dish category, never anything about the visitor.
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
  if (route.id === 'menu') track('view_menu', {})
  if (route.branch) track('view_branch', { branch: route.branch.id })
}

/** Which event a link stands for, worked out from where it goes. */
function eventFor(link: HTMLAnchorElement): [string, Params] | null {
  const href = link.href
  const page = window.location.pathname
  const branchBy = (match: (branch: (typeof branches)[number]) => boolean) => branches.find(match)?.id ?? 'main'
  if (href.startsWith('tel:')) return ['call_now', { page, branch: branchBy((b) => b.phones.some((phone) => href === `tel:${phone.tel}`)) }]
  if (href.startsWith('https://wa.me/')) return ['whatsapp_click', { page, branch: branchBy((b) => b.whatsapp !== null && href.includes(b.whatsapp)) }]
  if (site.orderUrl && href.startsWith(site.orderUrl)) return ['order_now', { page }]
  if (href.startsWith('https://www.google.com/maps/dir/')) return ['get_directions', { page, branch: branchBy((b) => href.includes(b.google.placeId)) }]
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

import { site } from '../config/site'

/** The best confirmed way to order: ordering page, then WhatsApp, then a phone call. */
export function orderAction(dish?: string) {
  if (site.orderUrl) return { kind: 'web' as const, label: 'Order Now', href: site.orderUrl }
  if (site.whatsapp) return { kind: 'whatsapp' as const, label: 'Order on WhatsApp', href: whatsappLink(dish)! }
  return { kind: 'phone' as const, label: 'Call to Order', href: site.phone.href }
}

export function whatsappLink(dish?: string) {
  if (!site.whatsapp) return null
  const text = dish ? `Hello Hot N Cool, I would like to order: ${dish}` : 'Hello Hot N Cool, I would like to order.'
  return `https://wa.me/${site.whatsapp}?text=${encodeURIComponent(text)}`
}

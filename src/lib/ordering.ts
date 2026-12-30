import { createContext } from 'react'
import { site } from '../config/site'
import type { Branch } from '../data/branches'

/** Set on a branch's own page, so that "Call to Order" rings that branch. */
export const CurrentBranch = createContext<Branch | undefined>(undefined)

/** Opens the list of branches to order from. Filled in by OrderDialog. */
export const ChooseBranch = createContext<((dish?: string) => void) | null>(null)

/** The best confirmed way to order: ordering page, then WhatsApp, then a phone call. */
export function orderAction(dish?: string, branch?: Branch) {
  if (site.orderUrl) return { kind: 'web' as const, label: 'Order Now', href: site.orderUrl }
  if (site.whatsapp) return { kind: 'whatsapp' as const, label: 'Order on WhatsApp', href: whatsappLink(site.whatsapp, dish) }
  return { kind: 'phone' as const, label: 'Call to Order', href: branch ? `tel:${branch.phones[0].tel}` : site.phone.href }
}

/** A WhatsApp chat with the order already started. */
export function whatsappLink(number: string, dish?: string) {
  const text = dish ? `Hello Hot N Cool, I would like to order: ${dish}` : 'Hello Hot N Cool, I would like to order.'
  return `https://wa.me/${number}?text=${encodeURIComponent(text)}`
}

import { UtensilsCrossed } from 'lucide-react'
import type { ReactNode } from 'react'
import { ConsentBanner } from '../components/ConsentBanner'
import { OrderButton } from '../components/OrderButton'
import { OrderDialog } from '../components/OrderDialog'
import { pages } from '../config/pages'
import { Footer } from './Footer'
import { Header } from './Header'

export function Layout({ path, children }: { path: string; children: ReactNode }) {
  return (
    <OrderDialog>
      <a href="#main" className="btn fixed start-4 top-4 z-50 -translate-y-24 focus:translate-y-0">Skip to content</a>
      <Header path={path} />
      <main id="main" tabIndex={-1} className="outline-none">{children}</main>
      <Footer />
      <ConsentBanner />
      <nav aria-label="Quick actions" className="fixed inset-x-0 bottom-0 z-20 grid grid-cols-2 bg-white pb-[env(safe-area-inset-bottom)] md:hidden">
        <a href={pages.menu.path} className="flex h-15 items-center justify-center gap-2.5 border-t border-navy/20 font-semibold">
          <UtensilsCrossed size={18} aria-hidden /> View Menu
        </a>
        <OrderButton className="flex h-15 items-center justify-center gap-2.5 bg-red font-semibold text-white" />
      </nav>
    </OrderDialog>
  )
}

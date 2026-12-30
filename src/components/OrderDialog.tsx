import { Phone, X } from 'lucide-react'
import { useCallback, useEffect, useRef, useState, type ReactNode } from 'react'
import { site } from '../config/site'
import { branchesByEmirate } from '../lib/locations'
import { ChooseBranch } from '../lib/ordering'
import { OrderBranch } from './OrderBranches'

/** Asks which branch to order from, so that the call reaches the kitchen that will cook it. */
export function OrderDialog({ children }: { children: ReactNode }) {
  const dialog = useRef<HTMLDialogElement>(null)
  const [order, setOrder] = useState<{ dish?: string } | null>(null)
  const choose = useCallback((dish?: string) => setOrder({ dish }), [])

  useEffect(() => {
    if (order && !dialog.current?.open) dialog.current?.showModal()
  }, [order])

  return (
    <ChooseBranch value={branchesByEmirate.length > 0 ? choose : null}>
      {children}
      {/* eslint-disable-next-line jsx-a11y/no-noninteractive-element-interactions, jsx-a11y/click-events-have-key-events -- the backdrop click is a shortcut; Escape and the close button do the same */}
      <dialog
        ref={dialog}
        aria-label="Choose a branch to order from"
        onClose={() => setOrder(null)}
        onClick={(event) => event.target === event.currentTarget && dialog.current?.close()}
        className="drawer field-cool ms-auto me-0 h-dvh w-[min(28rem,100vw)] overflow-y-auto"
      >
        {order && (
          <div className="px-(--gutter) pt-4 pb-10 sm:px-8">
            <div className="flex items-start justify-between gap-4">
              <h2 className="display pt-2 text-heading">Choose your branch</h2>
              <button type="button" aria-label="Close" onClick={() => dialog.current?.close()} className="-me-3 grid size-12 shrink-0 place-items-center hover:bg-(--line)">
                <X size={26} aria-hidden />
              </button>
            </div>
            <p className="mt-3 text-(--muted)">{order.dish ? `Order ${order.dish} from the kitchen nearest to you.` : 'Order from the kitchen nearest to you.'}</p>
            {branchesByEmirate.map((group) => (
              <section key={group.emirate} aria-label={group.emirate} className="mt-7">
                <h3 className="font-semibold">{group.emirate}</h3>
                <ul className="mt-2">
                  {group.branches.map((branch) => <li key={branch.id} className="rule border-t py-4"><OrderBranch branch={branch} dish={order.dish} /></li>)}
                </ul>
              </section>
            ))}
            <div className="rule mt-3 border-t pt-5">
              <p>Not sure which one? Call our main order line.</p>
              <a href={site.phone.href} className="btn btn-line mt-3 tabular-nums"><Phone size={18} aria-hidden /> {site.phone.display}</a>
            </div>
          </div>
        )}
      </dialog>
    </ChooseBranch>
  )
}

import { MessageCircle, Phone } from 'lucide-react'
import { site } from '../config/site'
import type { Branch } from '../data/branches'
import { branchesByEmirate, branchPath } from '../lib/locations'
import { whatsappLink } from '../lib/ordering'
import { BranchHours } from './BranchHours'

/** One branch to order from: when it is open, its number, and WhatsApp where that is confirmed. */
export function OrderBranch({ branch, dish }: { branch: Branch; dish?: string }) {
  const phone = branch.phones[0]
  return (
    <>
      <a href={branchPath(branch)} className="dish text-item decoration-3 underline-offset-6 hover:underline">{branch.name}</a>
      <BranchHours hours={branch.hours} className="mt-1 text-[0.9375rem]" />
      <div className="mt-3 flex flex-wrap gap-2.5">
        <a href={`tel:${phone.tel}`} aria-label={`Call ${branch.name}: ${phone.display}`} className="btn whitespace-nowrap tabular-nums">
          <Phone size={18} aria-hidden /> {phone.display}
        </a>
        {branch.whatsapp && (
          <a href={whatsappLink(branch.whatsapp, dish)} target="_blank" rel="noopener" aria-label={`WhatsApp: ${branch.name}`} className="btn btn-line">
            <MessageCircle size={18} aria-hidden /> WhatsApp
          </a>
        )}
      </div>
    </>
  )
}

/** The last thing on the menu pages: every branch with its own number. */
export function OrderFrom({ title, text }: { title: string; text: string }) {
  return (
    <section aria-labelledby="order-from" className="field-hot">
      <div className="wrap section-y">
        <h2 id="order-from" className="display text-title">{title}</h2>
        <p className="mt-5 max-w-xl text-lead">{text}</p>
        <div className="mt-10 grid gap-x-10 gap-y-10 md:grid-cols-3">
          {branchesByEmirate.map((group) => (
            <section key={group.emirate} aria-labelledby={`order-${group.emirate}`}>
              <h3 id={`order-${group.emirate}`} className="font-semibold">{group.emirate}</h3>
              <ul className="mt-3">
                {group.branches.map((branch) => <li key={branch.id} className="rule border-t py-5"><OrderBranch branch={branch} /></li>)}
              </ul>
            </section>
          ))}
        </div>
        <p className="rule border-t pt-5">
          Not sure which one? Our main order line is <a href={site.phone.href} className="link font-semibold whitespace-nowrap">{site.phone.display}</a>.
        </p>
      </div>
    </section>
  )
}

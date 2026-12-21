import { MapPin, MessageCircle, Phone } from 'lucide-react'
import { site } from '../config/site'
import { branches, type Branch } from '../data/branches'
import { whatsappLink } from '../lib/ordering'

/** Branch details. Only confirmed facts are shown; the phone fills any gap. */
export function VisitUs({ heading: Heading = 'h2', title = 'Visit us' }: { heading?: 'h1' | 'h2'; title?: string }) {
  return (
    <section aria-labelledby="visit-title" className="section-y field-paper">
      <div className="wrap">
        <Heading id="visit-title" className="display text-title">{title}</Heading>
        <ul className="mt-10 space-y-16 lg:mt-14">
          {branches.map((branch) => <BranchDetails key={branch.id} branch={branch} heading={Heading === 'h1' ? 'h2' : 'h3'} />)}
        </ul>
      </div>
    </section>
  )
}

function BranchDetails({ branch, heading: Heading }: { branch: Branch; heading: 'h2' | 'h3' }) {
  const whatsapp = whatsappLink()
  return (
    <li className="rule grid gap-x-10 gap-y-8 border-t pt-8 lg:grid-cols-12">
      <div className="lg:col-span-7">
        <Heading className="font-semibold">{branch.name}</Heading>
        <a href={branch.phone.href} className="display mt-3 block text-[clamp(3.25rem,1rem+10.5vw,10rem)] whitespace-nowrap transition-colors hover:text-red">
          {branch.phone.display}
        </a>
      </div>
      <div className="lg:col-span-4 lg:col-start-9">
        {branch.address && (
          <address className="mb-5 text-lead">
            {branch.address.street}<br />{branch.address.city}, {branch.address.region}
          </address>
        )}
        {branch.hours && (
          <dl className="mb-5 grid grid-cols-[auto_1fr] gap-x-6 gap-y-1">
            {branch.hours.map((row) => (
              <div key={row.days} className="contents"><dt>{row.days}</dt><dd className="font-semibold tabular-nums">{row.time}</dd></div>
            ))}
          </dl>
        )}
        {(!branch.address || !branch.hours) && (
          <p className="text-lead">
            Call us for {[!branch.address && 'directions', !branch.hours && 'today’s opening hours'].filter(Boolean).join(' and ')}, or to have your order ready when you arrive.
          </p>
        )}
        <div className="mt-7 flex flex-wrap gap-3">
          <a href={branch.phone.href} className="btn"><Phone size={18} aria-hidden /> Call Now</a>
          {whatsapp && <a href={whatsapp} target="_blank" rel="noopener" className="btn btn-line"><MessageCircle size={18} aria-hidden /> WhatsApp</a>}
          {branch.mapsUrl && <a href={branch.mapsUrl} target="_blank" rel="noopener" className="btn btn-line"><MapPin size={18} aria-hidden /> Get Directions</a>}
        </div>
        <p className="mt-5 text-sm text-(--muted)">Calling from outside the UAE? Dial {site.phone.international}.</p>
      </div>
    </li>
  )
}

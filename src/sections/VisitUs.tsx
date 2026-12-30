import { MessageCircle, Phone } from 'lucide-react'
import { site } from '../config/site'
import { branches } from '../lib/locations'
import { whatsappLink } from '../lib/ordering'

/** The main phone number, set large. */
export function VisitUs({ heading: Heading = 'h2', title = 'Visit us' }: { heading?: 'h1' | 'h2'; title?: string }) {
  const whatsapp = site.whatsapp && whatsappLink(site.whatsapp)
  return (
    <section aria-labelledby="visit-title" className="section-y field-paper">
      <div className="wrap">
        <Heading id="visit-title" className="display text-title">{title}</Heading>
        <div className="rule mt-10 grid gap-x-10 gap-y-8 border-t pt-8 lg:mt-14 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <p className="font-semibold">{site.legalName}</p>
            <a href={site.phone.href} className="display mt-3 block text-[clamp(3.25rem,1rem+10.5vw,10rem)] whitespace-nowrap transition-colors hover:text-red">
              {site.phone.display}
            </a>
          </div>
          <div className="lg:col-span-4 lg:col-start-9">
            <p className="text-lead">
              {branches.length > 0
                ? 'Call us, or ring your nearest branch directly. We can have your order ready when you arrive.'
                : 'Call us for directions and today’s opening hours, or to have your order ready when you arrive.'}
            </p>
            <div className="mt-7 flex flex-wrap gap-3">
              <a href={site.phone.href} className="btn"><Phone size={18} aria-hidden /> Call Now</a>
              {whatsapp && <a href={whatsapp} target="_blank" rel="noopener" className="btn btn-line"><MessageCircle size={18} aria-hidden /> WhatsApp</a>}
            </div>
            <p className="mt-5 text-sm text-(--muted)">Calling from outside the UAE? Dial {site.phone.international}.</p>
          </div>
        </div>
      </div>
    </section>
  )
}

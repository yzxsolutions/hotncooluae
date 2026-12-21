import { directionsUrl, office } from '../lib/locations'
import { PhoneNumbers } from './BranchActions'

/** Kept apart from the restaurants so that nobody goes there to eat. */
export function CorporateOffice() {
  if (!office) return null
  return (
    <section aria-labelledby="office-title" className="field-paper">
      <div className="wrap grid gap-x-10 gap-y-5 py-12 md:grid-cols-12 lg:py-16">
        <div className="md:col-span-5">
          <h2 id="office-title" className="dish text-heading">Corporate office</h2>
          <p className="mt-2 text-(--muted)">For business enquiries. This is not a restaurant.</p>
        </div>
        <address className="md:col-span-4">
          {office.street}<br />{office.area}, {office.emirate}
        </address>
        <div className="md:col-span-3">
          <PhoneNumbers place={office} />
          <a href={directionsUrl(office)} target="_blank" rel="noopener" className="link mt-2 inline-block py-1" aria-label="Get Directions: Corporate office">
            Get Directions
          </a>
        </div>
      </div>
    </section>
  )
}

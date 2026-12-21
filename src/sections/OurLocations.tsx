import { BranchDirectory } from '../components/BranchDirectory'
import { pages } from '../config/pages'
import { branches } from '../lib/locations'
import { VisitUs } from './VisitUs'

/** Home page branches. Falls back to the phone number until one is confirmed. */
export function OurLocations() {
  if (branches.length === 0) return <VisitUs />
  return (
    <section aria-labelledby="locations-title" className="section-y field-paper">
      <div className="wrap">
        <div className="mb-10 flex flex-wrap items-end justify-between gap-4 lg:mb-14">
          <h2 id="locations-title" className="display text-title">Our locations</h2>
          <a href={pages.locations.path} className="link font-semibold">See them on the map</a>
        </div>
        <BranchDirectory />
      </div>
    </section>
  )
}

import { OrderButton } from '../components/OrderButton'
import { Photo } from '../components/Photo'
import { pages } from '../config/pages'
import { offersOn, type Offer } from '../data/offers'
import { branches, branchPath } from '../lib/locations'
import { CurrentBranch } from '../lib/ordering'
import { useToday } from '../lib/today'
import { Price } from '../components/Price'

/** Home page promotions, laid out like a pair of posters. */
export function Campaigns() {
  const [lead, ...others] = offersOn(useToday()).filter((offer) => offer.onHome)
  if (!lead) return null
  return (
    <section aria-label="Offers and specials" className={`grid grid-cols-1 ${others.length ? 'lg:grid-cols-[minmax(0,2fr)_minmax(0,1fr)]' : ''}`}>
      <WidePoster offer={lead} />
      {others.slice(0, 1).map((offer) => <TallPoster key={offer.id} offer={offer} />)}
    </section>
  )
}

const fields = { hot: 'field-hot', cool: 'field-cool', paper: 'field-paper' }

const day = (date: string) => new Date(date).toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' })

function OfferTerms({ offer }: { offer: Offer }) {
  const where = branches.filter((branch) => offer.branches?.includes(branch.id))
  const dates = [offer.from && `from ${day(offer.from)}`, offer.until && `until ${day(offer.until)}`].filter(Boolean).join(' ')
  return (
    <>
      {offer.price !== undefined && <p className="mt-4 text-heading"><Price value={offer.price} /></p>}
      {where.length > 0 && (
        <p className="mt-3">
          Only at {where.map((branch, i) => <span key={branch.id}>{i > 0 && ', '}<a href={branchPath(branch)} className="link">{branch.name}</a></span>)}.
        </p>
      )}
      {dates && <p className="mt-1">Valid {dates}.</p>}
    </>
  )
}

/** Lettering on a colour field, with the photo running off the edge. */
export function WidePoster({ offer, flip, heading: Heading = 'h2' }: { offer: Offer; flip?: boolean; heading?: 'h2' | 'h3' }) {
  const onlyBranch = offer.branches?.length === 1 ? branches.find((branch) => branch.id === offer.branches![0]) : undefined
  return (
    <article className={`${fields[offer.tone]} grid grid-cols-1 md:min-h-[42rem] md:grid-cols-2`}>
      <div className={`flex flex-col justify-between gap-12 px-(--gutter) py-12 lg:py-16 ${flip ? 'md:order-2' : ''}`}>
        <div>
          <p className="text-lead font-semibold">{offer.when}</p>
          <Heading className="display mt-3 text-hero">{offer.title}</Heading>
        </div>
        <div>
          {offer.dishes && (
            <ul className="rule mb-6 border-t">
              {offer.dishes.map((dish) => <li key={dish} className="dish rule border-b py-3 text-item">{dish}</li>)}
            </ul>
          )}
          <p className="max-w-md text-(--muted)">{offer.text}</p>
          <OfferTerms offer={offer} />
          <div className="mt-7 flex flex-wrap items-center gap-x-6 gap-y-4">
            <CurrentBranch value={onlyBranch}>
              <OrderButton />
            </CurrentBranch>
          </div>
        </div>
      </div>
      <div className="settle relative min-h-96 overflow-hidden">
        <Photo name={offer.photo} sizes="(width >= 48rem) 50vw, 100vw" className="absolute inset-0 size-full object-cover" />
      </div>
    </article>
  )
}

/** One photo, edge to edge, with the message set in its empty space. */
function TallPoster({ offer }: { offer: Offer }) {
  return (
    <article className="field-hot relative flex min-h-[40rem] flex-col justify-between overflow-hidden">
      <Photo name={offer.photo} focus="50% 100%" sizes="(width >= 64rem) 34vw, 100vw" className="absolute inset-0 size-full object-cover" />
      <div className="relative px-(--gutter) pt-12 lg:px-10 lg:pt-16">
        <p className="text-lead font-semibold">{offer.when}</p>
        <h2 className="display mt-3 text-title">{offer.title}</h2>
      </div>
      <div className="relative px-(--gutter) pb-10 lg:px-10">
        <a href={pages.offers.path} className="btn">See all offers</a>
      </div>
    </article>
  )
}

import { OrderButton } from '../components/OrderButton'
import { Photo } from '../components/Photo'
import { pages } from '../config/pages'
import { activeOffers, type Offer } from '../data/offers'

/** Home page promotions, laid out like a pair of posters. */
export function Campaigns() {
  const [lead, ...others] = activeOffers.filter((offer) => offer.onHome)
  if (!lead) return null
  return (
    <section aria-label="Offers and specials" className={`grid grid-cols-1 ${others.length ? 'lg:grid-cols-[minmax(0,2fr)_minmax(0,1fr)]' : ''}`}>
      <WidePoster offer={lead} />
      {others.slice(0, 1).map((offer) => <TallPoster key={offer.id} offer={offer} />)}
    </section>
  )
}

const fields = { hot: 'field-hot', cool: 'field-cool', paper: 'field-paper' }

/** Lettering on a colour field, with the photo running off the edge. */
export function WidePoster({ offer, flip, heading: Heading = 'h2' }: { offer: Offer; flip?: boolean; heading?: 'h2' | 'h3' }) {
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
          <div className="mt-7 flex flex-wrap items-center gap-x-6 gap-y-4">
            <OrderButton />
          </div>
        </div>
      </div>
      <div className="settle relative min-h-96 overflow-hidden">
        <Photo name={offer.photo} sizes="(width >= 64rem) 34vw, (width >= 48rem) 50vw, 100vw" className="absolute inset-0 size-full object-cover" />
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

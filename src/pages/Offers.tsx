import { offersOn } from '../data/offers'
import { useToday } from '../lib/today'
import { WidePoster } from '../sections/Campaigns'

export function Offers() {
  const activeOffers = offersOn(useToday())
  return (
    <>
      <div className="wrap pt-12 pb-12 lg:pt-20 lg:pb-16">
        <h1 className="display text-hero">Offers & specials</h1>
        <p className="mt-5 max-w-xl text-lead text-ink-soft">
          {activeOffers.length > 0
            ? 'What is on at Hot N Cool right now. Call before you set out and we will tell you what is ready.'
            : 'There is nothing special running today. The rest of the menu is still very good.'}
        </p>
      </div>
      {activeOffers.map((offer, i) => <WidePoster key={offer.id} offer={offer} flip={i % 2 === 1} />)}
    </>
  )
}

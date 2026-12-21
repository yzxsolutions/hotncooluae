import { useState } from 'react'
import { OrderButton } from '../components/OrderButton'
import { Photo } from '../components/Photo'
import { Price } from '../components/Price'
import { favourites } from '../data/menu'

/** A printed-menu list beside one large photo that follows the dish you point at. */
export function Favourites() {
  const [active, setActive] = useState(0)

  return (
    <section aria-labelledby="favourites-title" className="bg-white lg:grid lg:grid-cols-2">
      <div className="hidden bg-navy-deep lg:block">
        <div className="sticky top-(--header-h) h-[calc(100svh-var(--header-h))] overflow-hidden">
          <Photo
            key={favourites[active].id}
            name={favourites[active].photo}
            sizes="50vw"
            className="fade-in size-full object-cover"
          />
        </div>
      </div>

      <div className="section-y px-(--gutter)">
        <h2 id="favourites-title" className="display text-title">Customer favourites</h2>
        <ul className="mt-8 lg:mt-12">
          {favourites.map((item, i) => (
            <li
              key={item.id}
              onMouseEnter={() => setActive(i)}
              onFocus={() => setActive(i)}
              className="rule grid grid-cols-[6.5rem_minmax(0,1fr)] gap-x-5 border-t py-5 last:border-b lg:grid-cols-1 lg:py-6"
            >
              <Photo name={item.photo} decorative sizes="104px" className="aspect-square w-full object-cover lg:hidden" />
              <div className="flex items-start justify-between gap-4">
                <div>
                  <h3 className={`dish text-item transition-colors ${i === active ? 'lg:text-red' : ''}`}>{item.name}</h3>
                  {item.description && <p className="mt-1.5 max-w-md text-[0.9375rem] leading-normal text-ink-soft">{item.description}</p>}
                  <Price value={item.price} />
                </div>
                <OrderButton
                  dish={item.name}
                  iconOnly
                  className="grid size-12 shrink-0 place-items-center border border-navy/30 transition-colors hover:border-red hover:bg-red hover:text-white"
                />
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}

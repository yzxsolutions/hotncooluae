import type { MenuItem } from '../data/menu'
import { OrderButton } from './OrderButton'
import { Price } from './Price'

/** One line of the menu. */
export function Dish({ item }: { item: MenuItem }) {
  const soldOut = item.availability === 'sold-out'
  return (
    <li className="rule flex items-center justify-between gap-5 border-t py-5">
      <div className={soldOut ? 'opacity-70' : ''}>
        <h3 className="dish text-item">{item.name}</h3>
        {item.description && <p className="mt-1 max-w-xl text-[0.9375rem] leading-normal text-ink-soft">{item.description}</p>}
        {item.availability === 'sundays' && <p className="mt-1 text-sm font-semibold">Sundays only</p>}
        {soldOut && <p className="mt-1 text-sm font-semibold">Sold out today</p>}
      </div>
      <div className="flex shrink-0 items-center gap-5">
        <Price value={item.price} />
        {!soldOut && (
          <OrderButton
            dish={item.name}
            iconOnly
            className="grid size-12 place-items-center border border-navy/30 transition-colors hover:border-red hover:bg-red hover:text-white"
          />
        )}
      </div>
    </li>
  )
}

export function PriceNote({ className = '' }: { className?: string }) {
  return (
    <p className={`text-[0.9375rem] text-ink-soft ${className}`}>
      Prices are in AED. Two prices are for two sizes or options. Takeaway and delivery charges are extra.
    </p>
  )
}

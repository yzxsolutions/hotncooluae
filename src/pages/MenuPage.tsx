import { Search, X } from 'lucide-react'
import { useEffect, useRef, useState } from 'react'
import { OrderButton } from '../components/OrderButton'
import { Photo } from '../components/Photo'
import { Price } from '../components/Price'
import { site } from '../config/site'
import { menu, type MenuCategory, type MenuItem } from '../data/menu'

const ALL = 'all'
const sideText = { hot: 'text-red', cool: 'text-navy' }

function matches(item: MenuItem, category: MenuCategory, words: string[]) {
  const text = `${item.name} ${item.description ?? ''} ${category.name}`.toLowerCase()
  return words.every((word) => text.includes(word))
}

export function MenuPage() {
  const [selected, setSelected] = useState(ALL)
  const [query, setQuery] = useState('')
  const list = useRef<HTMLDivElement>(null)
  const tabs = useRef<HTMLDivElement>(null)

  // Links such as /menu/#burgers open that category, including while already here.
  useEffect(() => {
    const readHash = () => {
      const id = window.location.hash.slice(1)
      if (menu.some((category) => category.id === id)) {
        setSelected(id)
        setQuery('')
        list.current?.scrollIntoView()
      }
    }
    readHash()
    window.addEventListener('hashchange', readHash)
    return () => window.removeEventListener('hashchange', readHash)
  }, [])

  // Keep the chosen category in view on the scrolling mobile bar.
  useEffect(() => {
    const bar = tabs.current
    const tab = bar?.querySelector<HTMLElement>('[aria-pressed="true"]')
    if (bar && tab) bar.scrollTo({ left: tab.offsetLeft - bar.clientWidth / 2 + tab.offsetWidth / 2 })
  }, [selected])

  const choose = (id: string) => {
    setSelected(id)
    setQuery('')
    history.replaceState(null, '', id === ALL ? window.location.pathname : `#${id}`)
    if (list.current && list.current.getBoundingClientRect().top < 0) list.current.scrollIntoView()
  }

  // Searching looks through the whole menu, whichever category is selected.
  const words = query.toLowerCase().split(/\s+/).filter(Boolean)
  const results = menu
    .filter((category) => words.length > 0 || selected === ALL || category.id === selected)
    .map((category) => ({ ...category, items: category.items.filter((item) => matches(item, category, words)) }))
    .filter((category) => category.items.length > 0)

  const count = results.reduce((total, category) => total + category.items.length, 0)
  const searching = query.trim() !== ''

  return (
    <>
      <div className="wrap flex flex-col gap-8 pt-12 pb-10 md:flex-row md:items-end md:justify-between lg:pt-20 lg:pb-14">
        <div>
          <h1 className="display text-hero">Our menu</h1>
          <p className="mt-5 max-w-lg text-lead text-ink-soft">
            {site.menuVerified
              ? 'A selection from our full menu. Ask your branch for the rest.'
              : 'Hot plates, cold glasses, all made to order. The selection changes, so call for today’s dishes and prices.'}
          </p>
        </div>
        <div className="relative w-full md:w-80">
          <label htmlFor="menu-search" className="mb-2 block font-semibold">Search the menu</label>
          <Search size={20} aria-hidden className="pointer-events-none absolute start-4 bottom-4 text-ink-soft" />
          <input
            id="menu-search"
            type="text"
            inputMode="search"
            enterKeyHint="search"
            autoComplete="off"
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder="Biriyani, juice, burger…"
            className="h-13 w-full border border-navy/50 bg-white ps-12 pe-12 placeholder:text-ink-soft"
          />
          {query && (
            <button type="button" aria-label="Clear search" onClick={() => setQuery('')} className="absolute end-0 bottom-0 grid size-13 place-items-center">
              <X size={20} aria-hidden />
            </button>
          )}
        </div>
      </div>

      <div className="sticky top-(--header-h) z-10 border-y border-navy/20 bg-paper">
        <div ref={tabs} role="group" aria-label="Filter by category" className="scroller wrap relative gap-6">
          {[{ id: ALL, name: 'All' }, ...menu].map((category) => (
            <button
              key={category.id}
              type="button"
              aria-pressed={!searching && selected === category.id}
              onClick={() => choose(category.id)}
              className="h-14 shrink-0 border-b-3 border-transparent whitespace-nowrap hover:border-steel aria-pressed:border-red aria-pressed:font-semibold"
            >
              {category.name}
            </button>
          ))}
        </div>
      </div>

      <div ref={list} className="scroll-mt-[calc(var(--header-h)+3.5rem)]">
        <p role="status" className={searching ? 'wrap pt-8 text-ink-soft' : 'sr-only'}>
          {count === 1 ? '1 dish' : `${count} dishes`} {searching ? `for “${query.trim()}”` : 'shown'}
        </p>

        {results.map((category, i) => <Category key={category.id} category={category} first={i === 0} />)}

        {count > 0 && (
          <p className="wrap pb-14 text-[0.9375rem] text-ink-soft">
            Prices are in AED. Two prices are for two sizes or options. Takeaway and delivery charges are extra.
          </p>
        )}

        {count === 0 && (
          <div className="wrap pt-6 pb-24">
            <p className="display text-heading">Nothing by that name</p>
            <p className="mt-3 max-w-md text-ink-soft">Try a shorter word, or call us. If the kitchen can make it, we will tell you.</p>
            <button type="button" onClick={() => setQuery('')} className="btn mt-6">Show the whole menu</button>
          </div>
        )}
      </div>

      <section className="field-hot">
        <div className="wrap flex flex-col items-start justify-between gap-6 py-14 md:flex-row md:items-center">
          <h2 className="display text-title">Decided?</h2>
          <OrderButton />
        </div>
      </section>
    </>
  )
}

function Category({ category, first }: { category: MenuCategory; first: boolean }) {
  return (
    <section id={category.id} aria-labelledby={`${category.id}-title`} className="wrap scroll-mt-40 py-10 lg:py-14">
      <div className="grid gap-x-10 gap-y-6 md:grid-cols-12">
        <div className="settle aspect-3/2 overflow-hidden bg-navy-deep md:col-span-4 md:aspect-4/3 md:self-start">
          <Photo name={category.photo} focus={category.focus} priority={first} sizes="(width >= 48rem) 32vw, calc(100vw - 2.5rem)" className="size-full object-cover" />
        </div>
        <div className="md:col-span-8">
          <h2 id={`${category.id}-title`} className={`display text-title ${sideText[category.side]}`}>{category.name}</h2>
          <ul className="mt-6">
            {category.items.map((item) => <Dish key={item.id} item={item} />)}
          </ul>
        </div>
      </div>
    </section>
  )
}

function Dish({ item }: { item: MenuItem }) {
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

import { Photo } from '../components/Photo'
import { categoryPath, pages } from '../config/pages'
import { menu, type MenuCategory, type Side } from '../data/menu'

/** The menu, divided the way the name is: a Hot half and a Cool half. */
export function ExploreMenu() {
  return (
    <section aria-labelledby="explore-title" className="section-y">
      <div className="wrap flex flex-wrap items-end justify-between gap-x-10 gap-y-4">
        <h2 id="explore-title" className="text-lead max-w-md">
          Explore our menu. It comes in two temperatures.
        </h2>
        <a href={pages.menu.path} className="link font-semibold">See the menu</a>
      </div>
      <Half side="hot" word="Hot" text="From the charcoal grill, the fryer and the sandwich press, straight to the table." />
      <Half side="cool" word="Cool" text="Blended, poured and served cold, whatever the weather is doing." />
    </section>
  )
}

function Half({ side, word, text }: { side: Side; word: string; text: string }) {
  const categories = menu.filter((category) => category.side === side)
  const hot = side === 'hot'
  return (
    <div className={`mt-8 lg:mt-12 lg:grid lg:gap-10 lg:px-(--gutter) 3xl:wrap ${hot ? 'lg:grid-cols-[minmax(0,3fr)_minmax(0,9fr)]' : 'lg:mt-20 lg:grid-cols-[minmax(0,9fr)_minmax(0,3fr)]'}`}>
      <div className={`px-(--gutter) lg:px-0 ${hot ? '' : 'lg:order-2'}`}>
        <h3 className={`display text-[clamp(5.5rem,14vw,16rem)] leading-[0.8] ${hot ? 'text-red' : 'text-navy'}`}>{word}</h3>
        <p className="mt-4 max-w-60 text-ink-soft lg:mt-8">{text}</p>
      </div>
      <ul
        className={`scroller mt-6 scroll-px-(--gutter) gap-3 px-(--gutter) lg:mt-0 lg:grid lg:gap-x-5 lg:gap-y-9 lg:overflow-visible lg:px-0 ${hot ? 'lg:grid-cols-4' : 'lg:grid-cols-3'}`}
      >
        {categories.map((category) => <Tile key={category.id} category={category} large={!hot} />)}
      </ul>
    </div>
  )
}

function Tile({ category, large }: { category: MenuCategory; large: boolean }) {
  return (
    <li className="w-[44vw] max-w-56 shrink-0 snap-start lg:w-auto lg:max-w-none">
      <a href={categoryPath(category.id)} className="group block">
        <span className="photo-hover block aspect-4/5 bg-navy-deep">
          <Photo
            name={category.photo}
            focus={category.focus}
            decorative
            sizes={large ? '(width >= 64rem) 24vw, 44vw' : '(width >= 64rem) 18vw, 44vw'}
            className="size-full object-cover"
          />
        </span>
        <span className="dish mt-3 block text-item decoration-red decoration-3 underline-offset-6 group-hover:underline">{category.name}</span>
      </a>
    </li>
  )
}

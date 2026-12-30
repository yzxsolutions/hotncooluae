import { Breadcrumb } from '../components/Breadcrumb'
import { Dish, PriceNote } from '../components/Dish'
import { OrderButton } from '../components/OrderButton'
import { OrderFrom } from '../components/OrderBranches'
import { FULL_WIDTH, Photo } from '../components/Photo'
import { categoryPath, pages } from '../config/pages'
import { categoryPages } from '../data/categories'
import { menu, type MenuCategory } from '../data/menu'

/** One part of the menu: /menu/burgers/ and so on. */
export function CategoryPage({ category }: { category: MenuCategory }) {
  const page = categoryPages[category.id]
  const related = page.related.map((id) => menu.find((other) => other.id === id)!)

  return (
    <>
      <div className="grid grid-cols-1 lg:grid-cols-2">
        <div className="flex flex-col px-(--gutter) pt-6 pb-12 lg:pt-8 lg:pb-16">
          <Breadcrumb parents={[pages.home, pages.menu]} current={category.name} />
          <div className="my-auto pt-8 lg:pt-12">
            <h1 className={`display text-hero lg:text-[clamp(4rem,7vw,8.5rem)] ${category.side === 'hot' ? 'text-red' : 'text-navy'}`}>{page.heading}</h1>
            <p className="mt-6 max-w-xl text-lead text-ink-soft">{page.intro}</p>
            <div className="mt-8 flex flex-wrap gap-3">
              <OrderButton />
              <a href={pages.menu.path} className="btn btn-line">See the whole menu</a>
            </div>
          </div>
        </div>
        <div className="aspect-3/2 overflow-hidden bg-navy-deep lg:aspect-auto lg:h-[clamp(32rem,calc(100svh-var(--header-h)),52rem)]">
          <Photo name={category.photo} focus={category.focus} priority sizes={`(width >= 64rem) 50vw, ${FULL_WIDTH}`} className="size-full object-cover" />
        </div>
      </div>

      <section aria-labelledby="dishes" className="bg-white">
        <div className="wrap section-y">
          <h2 id="dishes" className="display text-title">Menu and prices</h2>
          <ul className="mt-8 gap-x-14 lg:mt-10 lg:grid lg:grid-cols-2">
            {category.items.map((item) => <Dish key={item.id} item={item} />)}
          </ul>
          <PriceNote className="rule border-t pt-5" />
          <p className="mt-2 text-[0.9375rem] text-ink-soft">This is a selection. Ask your branch for the rest.</p>
        </div>
      </section>

      <section aria-labelledby="notes" className={page.photo ? 'lg:grid lg:grid-cols-2' : ''}>
        {page.photo && (
          <div className="settle aspect-3/2 overflow-hidden bg-navy-deep lg:aspect-auto lg:h-full lg:max-h-[44rem]">
            <Photo name={page.photo} sizes="(width >= 64rem) 50vw, 100vw" className="size-full object-cover" />
          </div>
        )}
        <div className={page.photo ? 'flex flex-col justify-center px-(--gutter) py-16' : 'wrap section-y'}>
          <h2 id="notes" className="display text-title">Before you order</h2>
          <div className={`mt-8 grid gap-x-10 gap-y-7 ${page.photo ? 'max-w-xl' : 'md:grid-cols-3'}`}>
            {page.notes.map((note) => (
              <div key={note.title} className="rule border-t pt-5">
                <h3 className="dish text-item">{note.title}</h3>
                <p className="mt-2 text-ink-soft">{note.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <OrderFrom title="Order from your branch" text="Call the restaurant nearest to you. Whoever answers can tell you what is ready and how long it will take." />

      <section aria-labelledby="related" className="wrap section-y">
        <h2 id="related" className="display text-title">Goes well with</h2>
        <ul className="mt-8 grid grid-cols-2 gap-x-4 gap-y-8 md:grid-cols-3 lg:gap-x-6">
          {related.map((other) => (
            <li key={other.id} className="last:max-md:hidden">
              <a href={categoryPath(other.id)} className="group block">
                <span className="photo-hover block aspect-4/3 bg-navy-deep">
                  <Photo name={other.photo} focus={other.focus} decorative sizes="(width >= 48rem) 31vw, 46vw" className="size-full object-cover" />
                </span>
                <span className="dish mt-3 block text-item decoration-red decoration-3 underline-offset-6 group-hover:underline">{other.name}</span>
              </a>
            </li>
          ))}
        </ul>
        <a href={pages.menu.path} className="link mt-8 inline-block py-1 font-semibold">See the whole menu</a>
      </section>
    </>
  )
}

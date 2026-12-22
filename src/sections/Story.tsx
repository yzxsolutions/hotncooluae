import { Handshake, Flame, Leaf, Wheat } from 'lucide-react'
import { Photo } from '../components/Photo'
import { pages } from '../config/pages'

export function Story() {
  return (
    <section aria-labelledby="story-title" className="section-y overflow-hidden">
      <div className="wrap grid gap-x-10 gap-y-10 lg:grid-cols-12">
        <div className="lg:col-span-5 lg:pt-10">
          <h2 id="story-title" className="display text-title">More Than Just a Meal.</h2>
          <div className="mt-8 max-w-lg space-y-5">
            <p className="text-lead">
              Some days call for a club sandwich and a cold juice. Others, a mixed grill off the charcoal and a full table.
            </p>
            <p className="text-ink-soft">
              Hot N Cool is built for both, and for everyone who calls the UAE home, from Kerala and the rest of India to Europe and Africa. We cook to order, season with a generous hand and keep the kitchen honest: good ingredients, high heat, and people who are glad you came in.
            </p>
            <p><a href={pages.about.path} className="link font-semibold">Read more about us</a></p>
          </div>
        </div>
        <div className="grid grid-cols-6 items-end gap-3 lg:col-span-7 lg:-me-(--gutter) lg:gap-5">
          <div className="settle col-span-6 aspect-3/2 overflow-hidden sm:col-span-4">
            <Photo name="grilled-chicken" sizes="(width >= 64rem) 40vw, (width >= 40rem) 66vw, 100vw" className="size-full object-cover" />
          </div>
          <div className="settle col-span-2 hidden aspect-2/3 overflow-hidden sm:block">
            <Photo name="grill-hands" sizes="20vw" className="size-full object-cover" />
          </div>
        </div>
      </div>
      <Values />
    </section>
  )
}

const values = [
  { Icon: Flame, title: 'Freshly Prepared', text: 'Cooked when you order it, and sent out hot.' },
  { Icon: Wheat, title: 'Authentic Flavours', text: 'Burgers, sandwiches and charcoal-grilled chicken made the way they should be.' },
  { Icon: Leaf, title: 'Quality Ingredients', text: 'Fresh fruit in the juice, real charcoal under the grill.' },
  { Icon: Handshake, title: 'Friendly Service', text: 'Tell us how you like it. We are listening.' },
]

export function Values() {
  return (
    <div className="wrap mt-(--section)">
      <ul className="rule grid gap-x-10 border-t sm:grid-cols-2 lg:grid-cols-4">
        {values.map(({ Icon, title, text }) => (
          <li key={title} className="rule flex gap-4 border-b py-6 sm:border-b-0">
            <Icon size={26} strokeWidth={1.6} aria-hidden className="mt-0.5 shrink-0 text-red" />
            <div>
              <h3 className="font-semibold">{title}</h3>
              <p className="mt-1 text-[0.9375rem] leading-normal text-ink-soft">{text}</p>
            </div>
          </li>
        ))}
      </ul>
    </div>
  )
}
